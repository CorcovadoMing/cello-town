import {deflateSync,inflateSync} from 'node:zlib';
const signature=Buffer.from([137,80,78,71,13,10,26,10]);
const table=Uint32Array.from({length:256},(_,i)=>{
 for(let j=0;j<8;j++)i=i&1?(i>>>1)^0xedb88320:i>>>1;
 return i>>>0;
});
const crc=buf=>((buf.reduce((c,b)=>(c>>>8)^table[(c^b)&255],0xffffffff))^0xffffffff)>>>0;
function parse(buf,verify=false){
 if(buf.length<33||!buf.subarray(0,8).equals(signature)||buf.toString('ascii',12,16)!=='IHDR'||buf.readUInt32BE(8)!==13)throw Error('Invalid PNG header');
 const width=buf.readUInt32BE(16),height=buf.readUInt32BE(20),depth=buf[24],color=buf[25],interlace=buf[28];
 if(width<1||height<1||width*height>20000000||buf[26]||buf[27])throw Error('Unsupported PNG dimensions or compression');
 const info={width,height,depth,color,interlace};
 if(!verify)return info;
 const parts=[];
 let p=8,ended=false,seenData=false;
 while(p+12<=buf.length){
  const n=buf.readUInt32BE(p),end=p+12+n;
  if(end>buf.length)throw Error('Truncated PNG chunk');
  const name=buf.toString('ascii',p+4,p+8), body=buf.subarray(p+8,p+8+n);
  if(crc(buf.subarray(p+4,p+8+n))!==buf.readUInt32BE(p+8+n))throw Error('Corrupt PNG '+name);
  if(name==='IDAT') {parts.push(body);seenData=true;}
  if(name==='IEND'){ended=n===0&&end===buf.length;break;}
  // Keep exact interpretation of the decoded transparent sprites.
  if(name==='tRNS'||(name==='IHDR'&&p!==8))throw Error('Unsupported PNG transparency or header');
  p=end;
 }
 if(!ended||!seenData||depth!==8||interlace||![2,6].includes(color))throw Error('Need a complete non-interlaced 8-bit RGB or RGBA PNG');
 return {...info,parts};
}
export const pngInfo=buf=>parse(buf);
const paeth=(a,b,c)=>{const p=a+b-c,da=Math.abs(p-a),db=Math.abs(p-b),dc=Math.abs(p-c);return da<=db&&da<=dc?a:db<=dc?b:c;};
export function decodePng(buf){
 const {width,height,color,parts}=parse(buf,true),bpp=color===6?4:3,row=wbytes(width,bpp),expected=(row+1)*height;
 const zip=inflateSync(Buffer.concat(parts),{maxOutputLength:expected});
 if(zip.length!==expected)throw Error('PNG scanline size mismatch');
 const out=Buffer.alloc(row*height); let transparent=0,visible=0;
 for(let y=0;y<height;y++){
  const i=y*row,j=y*(row+1),mode=zip[j];
  if(mode>4)throw Error('Invalid PNG filter');
  for(let x=0;x<row;x++){
   const a=x>=bpp?out[i+x-bpp]:0,b=y?out[i+x-row]:0,c=x>=bpp&&y?out[i+x-row-bpp]:0;
   out[i+x]=zip[j+1+x]+(mode===0?0:mode===1?a:mode===2?b:mode===3?(a+b)>>>1:paeth(a,b,c));
   if(bpp===4&&x%4===3){if(out[i+x]===0)transparent++;if(out[i+x]>0)visible++;}
  }
 }
 return {width,height,bpp,pixels:out,transparent,visible:bpp===3?width*height:visible};
}
const wbytes=(w,bpp)=>w*bpp;
function chunk(type,data){
 const name=Buffer.from(type),head=Buffer.alloc(4),tail=Buffer.alloc(4),body=Buffer.concat([name,data]);
 head.writeUInt32BE(data.length);tail.writeUInt32BE(crc(body));return Buffer.concat([head,body,tail]);
}
export function cropPng(buf,rect,options){
 const {width,height,bpp,pixels}=decodePng(buf),{sx,sy,w,h}=rect;
 if(![sx,sy,w,h].every(Number.isInteger)||sx<0||sy<0||w<1||h<1||sx+w>width||sy+h>height)throw Error('Atlas rectangle outside source PNG');
 const tile=Buffer.alloc(w*h*bpp);
 for(let y=0;y<h;y++){
  const start=((sy+y)*width+sx)*bpp;pixels.copy(tile,y*w*bpp,start,start+w*bpp);
 }
 return encodePng({width:w,height:h,bpp,pixels:tile},buf,options);
}
export function encodePng({width:w,height:h,bpp,pixels},buf,{adaptive=false}={}){
 if(![3,4].includes(bpp)||pixels.length!==w*h*bpp)throw Error('Invalid PNG encoder byte count');
 const header=Buffer.alloc(13);header.writeUInt32BE(w);header.writeUInt32BE(h,4);header[8]=8;header[9]=bpp===4?6:2;
 const stride=w*bpp,raw=Buffer.alloc((stride+1)*h);
 if(!adaptive){
  for(let y=0;y<h;y++)pixels.copy(raw,y*(stride+1)+1,y*stride,(y+1)*stride);
 }else{
  const candidates=Array.from({length:5},()=>Buffer.allocUnsafe(stride));
  for(let y=0;y<h;y++){
   const start=y*stride, scores=[0,0,0,0,0];
   for(let i=0;i<stride;i++){
    const here=pixels[start+i],a=i>=bpp?pixels[start+i-bpp]:0,b=y?pixels[start+i-stride]:0,c=y&&i>=bpp?pixels[start+i-stride-bpp]:0;
    const n0=here,n1=(here-a)&255,n2=(here-b)&255,n3=(here-((a+b)>>>1))&255,n4=(here-paeth(a,b,c))&255;
    candidates[0][i]=n0; scores[0]+=Math.min(n0,256-n0);
    candidates[1][i]=n1; scores[1]+=Math.min(n1,256-n1);
    candidates[2][i]=n2; scores[2]+=Math.min(n2,256-n2);
    candidates[3][i]=n3; scores[3]+=Math.min(n3,256-n3);
    candidates[4][i]=n4; scores[4]+=Math.min(n4,256-n4);
   }
   const filter=scores.indexOf(Math.min(...scores)),index=y*(stride+1);
   raw[index]=filter;candidates[filter].copy(raw,index+1);
  }
 }
 // Carry the source PNG color profile/resolution when it declares one.
 const retained=[];
 for(let p=8;p+12<=buf.length;){
  const n=buf.readUInt32BE(p),name=buf.toString('ascii',p+4,p+8),end=p+n+12;
  if(['sRGB','gAMA','cHRM','iCCP','pHYs','cICP'].includes(name))retained.push(buf.subarray(p,end));
  if(name==='IDAT')break;
  p=end;
 }
 return Buffer.concat([signature,chunk('IHDR',header),...retained,chunk('IDAT',deflateSync(raw,adaptive?{level:9}:undefined)),chunk('IEND',Buffer.alloc(0))]);
}
