import {groundShadowTransform} from './target-batch-sun-rays.js';
// World-anchored receiver patch. The two integer mask channels are the
// visible moving oak and its rest pose. Only their difference affects light.
const w=162,h=42,ox=245,oy=494,src={x:56,y:91,w:190,h:104,stride:512};
const [, ,sx,sy,tx,ty]=groundShadowTransform(438),B=[2/sy,-2*sx/sy,(oy-ty)/sy-src.y,(ox-tx-sx*((oy-ty)/sy))-src.x].map((x,i)=>Math.fround(x/2));
const cap=x=>Math.max(0,Math.min(1,x));
const receiver=new Uint32Array(w*h);
for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++,k++){
 const u=Math.floor(x+y*B[1]+B[3]+.5),v=Math.floor(y*B[0]+B[2]+.5);
 const xr=(x-84)/78,yr=(y-21)/20,fall=(1-cap((xr*xr+yr*yr-.37)/.63))*cap(Math.min(u,v,src.w-1-u,src.h-1-v)/6);
 receiver[k]=Math.floor(fall*255+.5)>0?(Math.floor(fall*255+.5)<<16)|(v<<8)|u:0;
}
const wgsl=`
@group(0) @binding(0) var masks:texture_2d<u32>;
@group(0) @binding(1) var<storage,read> cells:array<u32>;
@vertex fn v(@builtin(vertex_index) i:u32)->@builtin(position) vec4f {
 var p=vec2f(-1.,-1.);if i==1u {p=vec2f(3.,-1.);}if i==2u {p=vec2f(-1.,3.);}return vec4f(p,0.,1.);
}
fn a(p:vec2i)->vec2i {
 if any(p<vec2i(0)) || any(p>=vec2i(textureDimensions(masks))){return vec2i(0);}
 return vec2i(textureLoad(masks,p,0).rg);
}
@fragment fn f(@builtin(position) p:vec4f)->@location(0) vec4f {
 let i=vec2u(p.xy);let c=cells[i.y*162u+i.x];
 let fade=c>>16u;if fade==0u {return vec4f(0.);}
 let q=vec2i(i32(c&255u),i32((c>>8u)&255u));
 let sums=a(q)*4+a(q+vec2i(-2,0))+a(q+vec2i(2,0))+a(q+vec2i(0,-3))+a(q+vec2i(0,3));
 let change=sums.y-sums.x;
 let base=min(43u,(u32(abs(change))*95u+500u)/1000u);
 let alpha=(base*fade+127u)/255u;
 var rgb=vec3u(66,72,45);if change>=0 {rgb=vec3u(255,221,155);}
 return vec4f(vec3f((rgb*alpha+127u)/255u),f32(alpha))/255.;
}`;
export function makeOakPenumbra(buffer,oak,mode,{sunlight=false}={}){
 const pixels=new Uint8Array(src.stride*src.h),cpu=buffer(w,h),g=cpu.getContext('2d'),output=g.createImageData(w,h);
 let draw=null,stamp=null,sourceStamp=null,backend=false,source=cpu;
 if(mode==='gpu')void(async()=>{try{
  const webgpu=globalThis.navigator?.gpu;
  const adapter=await webgpu?.requestAdapter();if(!adapter)return;
  const d=await adapter.requestDevice(),gpu=buffer(w,h),ctx=gpu.getContext('webgpu');
  if(!ctx){d.destroy();return;}
  const format=webgpu.getPreferredCanvasFormat();ctx.configure({device:d,format,alphaMode:'premultiplied'});
  let lost=false;
  d.lost.then(()=>{lost=true;draw=null;});
  const tex=d.createTexture({size:[src.w,src.h],format:'rg8uint',usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});
  const u=d.createBuffer({size:receiver.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});d.queue.writeBuffer(u,0,receiver);
  const shader=sunlight?wgsl.replace(
   'let base=min(43u,(u32(abs(change))*95u+500u)/1000u);',
   'let base=select(min(43u,(u32(abs(change))*95u+500u)/1000u),min(133u,(u32(max(change,0))*265u+500u)/1000u),change>=0);'
  ):wgsl;
  const module=d.createShaderModule({code:shader}),p=await d.createRenderPipelineAsync({layout:'auto',vertex:{module,entryPoint:'v'},fragment:{module,entryPoint:'f',targets:[{format}]}});
  const bind=d.createBindGroup({layout:p.getBindGroupLayout(0),entries:[{binding:0,resource:tex.createView()},{binding:1,resource:{buffer:u}}]});
  if(lost)return;
  draw=()=>{d.queue.writeTexture({texture:tex},pixels,{bytesPerRow:src.stride},[src.w,src.h]);
   const encoder=d.createCommandEncoder(),pass=encoder.beginRenderPass({colorAttachments:[{view:ctx.getCurrentTexture().createView(),clearValue:[0,0,0,0],loadOp:'clear',storeOp:'store'}]});
   pass.setPipeline(p);pass.setBindGroup(0,bind);pass.draw(3);pass.end();d.queue.submit([encoder.finish()]);return gpu;};
 }catch{draw=null;}})();
 function a(x,y,c){return x<0||y<0||x>=src.w||y>=src.h?0:pixels[y*src.stride+x*2+c];}
 const lookup=new Int16Array(w*h),UNKNOWN=-32768;
 lookup.fill(UNKNOWN);
 function responseRaw(index){
  const slot=receiver[index],fade=slot>>>16;
  if(!fade)return 0;
  const x=slot&255,y=(slot>>>8)&255;
  const m=c=>4*a(x,y,c)+a(x-2,y,c)+a(x+2,y,c)+a(x,y-3,c)+a(x,y+3,c);
  const change=m(1)-m(0),bright=sunlight&&change>0;
  const b=Math.min(bright?133:43,Math.floor((Math.abs(change)*(bright?265:95)+500)/1000));
  return (change<0?-1:1)*Math.floor((b*fade+127)/255);
 }
 function response(index){
  const q=lookup[index];return q!==UNKNOWN?q:(lookup[index]=responseRaw(index));
 }
 const cell=(i,j)=>i<0||i>=w||j<0||j>=h?0:Math.max(0,response(j*w+i));
 return {actorExposure(x,y){
   if(!sunlight||sourceStamp==null)return 0;
   const sx=(x-ox)/2,sy=(y-oy)/2,x0=Math.floor(sx),y0=Math.floor(sy);
   if(x0< -2||x0>=w+1||y0< -2||y0>=h+1)return 0;
   const ax=sx-x0,ay=sy-y0;
   let level=0;
   for(const by of [-1,0,1])for(const bx of [-1,0,1]){
    const i=x0+bx,j=y0+by;
    const upper=cell(i,j)*(1-ax)+cell(i+1,j)*ax;
    const lower=cell(i,j+1)*(1-ax)+cell(i+1,j+1)*ax;
    level+=upper*(1-ay)+lower*ay;
   }
   return level/(9*133);
  },
  paint(ctx,ms){
   if(!(ms>0))return;
   const phase=oak.casterRevision(ms);
   if(sourceStamp!==phase){if(!oak.copyLocalAlpha(pixels,src,ms))return;sourceStamp=phase;lookup.fill(UNKNOWN);}
   if(stamp!==phase||backend!==!!draw){
    if(draw)try{source=draw();}catch{draw=null;}
    if(!draw){const d=output.data;
     for(let i=0,k=0;i<receiver.length;i++,k+=4){
      const q=response(i);
      d[k]=q<0?66:255;d[k+1]=q<0?72:221;d[k+2]=q<0?45:155;d[k+3]=Math.abs(q);
     }
     g.putImageData(output,0,0);source=cpu;
    }
    stamp=phase;backend=!!draw;
   }
   ctx.drawImage(source,ox,oy,w*2,h*2);
 }};
}
