import assert from 'node:assert/strict';
import test from 'node:test';
import {decodePng,encodePng,cropPng} from '../../art/next/scene-png.mjs';

test('adaptive PNG cropping preserves every RGBA color including transparent edge pixels',()=>{
 const width=40,height=30,bpp=4,pixels=Buffer.alloc(width*height*bpp);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const i=(y*width+x)*4;
  pixels[i]=(x*6+y*2)&255;
  pixels[i+1]=(x*3+y*8)&255;
  pixels[i+2]=(x*7+y*4)&255;
  pixels[i+3]=y<4||x<4?0:((204+x+y)&255);
 }
 const full=encodePng({width,height,bpp,pixels},Buffer.alloc(0));
 const rect={sx:2,sy:2,w:35,h:25};
 const a=cropPng(full,rect,{adaptive:true});
 const b=cropPng(full,rect,{adaptive:true});
 assert.deepEqual(a,b);
 const decoded=decodePng(a),expected=[];
 for(let y=rect.sy;y<rect.sy+rect.h;y++){
  expected.push(pixels.subarray((y*width+rect.sx)*4,(y*width+rect.sx+rect.w)*4));
 }
 assert.deepEqual([decoded.width,decoded.height],[rect.w,rect.h]);
 assert.deepEqual(decoded.pixels,Buffer.concat(expected));
});
