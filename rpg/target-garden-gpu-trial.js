let sharedGeneration=-1,sharedAtlas=null;
export function trialGardenAtlas(generation){
 if(sharedGeneration===generation)return sharedAtlas;
 const old=sharedAtlas;sharedAtlas=null;sharedGeneration=generation;
 if(old?.g&&!old.g.isContextLost())old.g.getExtension('WEBGL_lose_context')?.loseContext();
 try{
  const canvas=new OffscreenCanvas(1024,1024);
  const g=canvas.getContext('webgl2',{premultipliedAlpha:false,antialias:false,preserveDrawingBuffer:true});
  if(!g)return null;
  let x=0,y=0,row=0;
  return sharedAtlas={canvas,g,allocate(w,h){
   if(w>canvas.width||h>canvas.height)return null;
   if(x+w>canvas.width){x=0;y+=row;row=0;}
   if(y+h>canvas.height)return null;
   const tile={surface:canvas,x,y,w,h,gardenTile:true};x+=w;row=Math.max(row,h);return tile;
  }};
 }catch{return null;}
}
export function drawGardenSurface(ctx,source,x,y,w,h){
 if(source?.gardenTile)ctx.drawImage(source.surface,source.x,source.y,source.w,source.h,x,y,w??source.w,h??source.h);
 else if(w==null)ctx.drawImage(source,x,y);
 else ctx.drawImage(source,x,y,w,h);
}
export function makeTrialGardenGPU(w,h,rgba,field,where,atlas=null){
 try{
 const canvas=atlas?.canvas??new OffscreenCanvas(w,h),g=atlas?.g??canvas.getContext('webgl2',{premultipliedAlpha:false,antialias:false,preserveDrawingBuffer:true});
 const tile=atlas?.allocate(w,h);if(atlas&&!tile)return null;
 const left=tile?.x??0,bottom=tile?canvas.height-tile.y-h:0;
 if(!g)return null;
 const sh=(typ,src)=>{const s=g.createShader(typ);g.shaderSource(s,src);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(s));return s};
 const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,`#version 300 es
 void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`));
 g.attachShader(p,sh(g.FRAGMENT_SHADER,`#version 300 es
 precision highp float;uniform sampler2D img;uniform sampler2D fx;uniform sampler2D fy;uniform vec2 size;uniform vec2 origin;uniform vec4 wind;out vec4 outC;
 vec4 px(ivec2 a){vec4 c=texelFetch(img,a,0);return vec4(c.rgb*c.a,c.a);}
 void main(){vec2 p=gl_FragCoord.xy-origin;vec2 q=vec2(p.x-.5,size.y-p.y-.5);
 vec2 d=vec2(dot(texelFetch(fx,ivec2(q),0),wind),dot(texelFetch(fy,ivec2(q),0),wind));
 vec2 v=clamp(q-d,vec2(0),size-1.001),f=fract(v);ivec2 i=ivec2(v);
 vec4 c=mix(mix(px(i),px(i+ivec2(1,0)),f.x),mix(px(i+ivec2(0,1)),px(i+ivec2(1,1)),f.x),f.y);
 outC=c.a>0.000039?vec4(c.rgb/c.a,c.a):vec4(0,0,0,c.a);
 }`));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return null;g.useProgram(p);
 const X=new Float32Array(w*h*4),Y=new Float32Array(w*h*4);
 for(let k=0;k<where.length;k+=2){const dst=where[k],src=k*4;for(let j=0;j<4;j++){X[dst+j]=field[src+j];Y[dst+j]=field[src+4+j]}}
 const textures=[];const texture=(name,u,type,internal,d)=>{g.activeTexture(g.TEXTURE0+u);const tex=g.createTexture();textures.push(tex);g.bindTexture(g.TEXTURE_2D,tex);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);g.texImage2D(g.TEXTURE_2D,0,internal,w,h,0,g.RGBA,type,d);g.uniform1i(g.getUniformLocation(p,name),u);};
 texture('img',0,g.UNSIGNED_BYTE,g.RGBA8,rgba);texture('fx',1,g.FLOAT,g.RGBA32F,X);texture('fy',2,g.FLOAT,g.RGBA32F,Y);
 g.uniform2f(g.getUniformLocation(p,'size'),w,h);g.uniform2f(g.getUniformLocation(p,'origin'),left,bottom);const wind=g.getUniformLocation(p,'wind');
 if(g.getError()!==g.NO_ERROR)return null;
 const draw=(a,b,c,d)=>{if(g.isContextLost())return null;g.useProgram(p);if(atlas){g.viewport(left,bottom,w,h);textures.forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);});}g.uniform4f(wind,a,b,c,d);g.drawArrays(g.TRIANGLES,0,3);return tile??canvas;};
 draw.lost=()=>g.isContextLost();return draw;
 }catch{return null;}
}
