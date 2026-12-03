import fs from 'node:fs';
import {inflateSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const asset=new URL('../target-authored-actor-assets.js',import.meta.url);
const marker='\n// Generated quiet-standing alpha; regenerate with scripts/quiet-face-alpha.mjs.\n';
const source=fs.readFileSync(asset,'utf8'),plain=source.split(marker)[0].trimEnd();
function maskSet(name,indices){
 const line=plain.split('\n').find(s=>s.startsWith('export const '+name+' = '));
 if(!line)throw Error('No such authored atlas: '+name);
 const {source,frames}=JSON.parse(line.slice(line.indexOf(' = ')+3).replace(/;$/,''));
 if(!source.startsWith('data:image/png;base64,'))throw Error('Expected embedded PNG');
 const png=Buffer.from(source.slice(22),'base64'),compressed=[];let w,h;
 if(!png.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))throw Error('PNG signature');
 for(let p=8;p+12<=png.length;){
  const n=png.readUInt32BE(p),k=png.toString('ascii',p+4,p+8),start=p+8;
  if(k==='IHDR'){
   w=png.readUInt32BE(start);h=png.readUInt32BE(start+4);
   if(!png.subarray(start+8,start+13).equals(Buffer.from([8,6,0,0,0]))||w*h>4000000)throw Error('Alpha mask expects bounded noninterlaced RGBA8');
  }else if(k==='IDAT')compressed.push(png.subarray(start,start+n));
  p=start+n+4;
 }
 if(!w||!h||!compressed.length)throw Error('Empty RGBA atlas');
 const data=inflateSync(Buffer.concat(compressed),{maxOutputLength:(w*4+1)*h}),row=w*4,bytes=Buffer.alloc(w*h*4);
 if(data.length!==(row+1)*h)throw Error('Invalid atlas row length');
 for(let y=0;y<h;y++){
  const type=data[y*(row+1)],base=y*row;
  if(type>4)throw Error('Invalid PNG filter');
  for(let x=0;x<row;x++){
   const d=base+x,l=x>=4?bytes[d-4]:0,u=y?bytes[d-row]:0,ul=y&&x>=4?bytes[d-row-4]:0;
   let add=0;
   if(type===1)add=l;else if(type===2)add=u;else if(type===3)add=(l+u)>>1;
   else if(type===4){const p=l+u-ul,a=Math.abs(p-l),b=Math.abs(p-u),c=Math.abs(p-ul);add=a<=b&&a<=c?l:b<=c?u:ul;}
   bytes[d]=data[y*(row+1)+1+x]+add;
  }
 }
 return {hash:createHash('sha256').update(png).digest('hex'),frames:indices.map((i)=>{
  const {rect,foot}=frames[i],[sx,sy,ww,hh]=rect;
  if(![...rect,foot].every(Number.isInteger)||sx<0||sy<0||sx+ww>w||sy+hh>h)throw Error('Invalid cel');
  const bits=Buffer.alloc(Math.ceil(ww*hh/8));
  for(let y=0;y<hh;y++)for(let x=0;x<ww;x++)if(bytes[((y+sy)*w+x+sx)*4+3]>=112){
   const bit=y*ww+x;bits[bit>>3]|=1<<(bit&7);
  }
  return {i,rect,foot,mask:bits.toString('base64')};
 })};
}
const output=plain+marker+'export const quietFaceAlpha = '+JSON.stringify({hero:maskSet('heroAuthored',[0,1,2,3,4,5,6,7]),cat:maskSet('catAuthored',[2])})+';\n';
if(process.argv.includes('--check')){if(output!==source)throw Error('The quiet alpha does not match the authored atlas; regenerate it.');}
else fs.writeFileSync(asset,output);
