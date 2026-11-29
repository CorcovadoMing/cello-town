import test from 'node:test';
import assert from 'node:assert/strict';
import {roadDappleWeight,oldRoadShade,makeRoadDapple} from '../target-road-dapple.js';

const pathRGB=[143,112,77],S=1672/820;
test('treatment belongs to the left path, not water, grass, stone or cottage',()=>{
 assert.ok(roadDappleWeight(232*S,277*S,...pathRGB)>.9);
 for(const p of [[22,315],[140,230],[612,215],[351,363],[485,275]])assert.equal(roadDappleWeight(p[0]*S,p[1]*S,...pathRGB),0);
 assert.equal(roadDappleWeight(232*S,277*S,86,106,41),0);
 assert.equal(roadDappleWeight(232*S,277*S,102,99,90),0);
 assert.ok(oldRoadShade(133,100,65)>oldRoadShade(191,156,108));
});
test('branch pose changes road luminance without shifting the road mask',()=>{
 let pixels,output;
 const canvas=(w,h)=>({getContext:()=>({drawImage(){},
  getImageData(){pixels=new Uint8ClampedArray(w*h*4);for(let n=0;n<w*h;n++){
   const shift=(n%w)%29<14?0:75,k=n*4;
   pixels.set([130+shift,99+shift,67+shift,255],k);
  }return {data:pixels};},createImageData:()=>({data:new Uint8ClampedArray(w*h*4)}),putImageData(p){output=p.data.slice();}
 })});
 let drift=0;const p=makeRoadDapple({},canvas,()=>({draw(t,branches){drift=branches[0][0];},alpha(x,y){return .5+.4*Math.sin((x-drift)*.23+y*.12);}}));
 assert.ok(p.active>1000);
 p.render(0,null);const a=output;
 const pose=x=>({left:[x,2],middle:[x*1.2,4],right:[-x,1]});
 p.render(430,pose(7));const b=output;
 p.render(740,pose(-8));const c=output;
 let delta=0,sameMask=true,lifted=0;
 for(let i=0;i<a.length;i+=4){
  sameMask&&=a[i+3]===b[i+3]&&b[i+3]===c[i+3];
  if(a[i+3]>0){if(b[i]!==c[i])delta++;if(a[i]>pixels[i])lifted++;}
 }
 assert.ok(sameMask&&delta>200&&lifted>1000);
});
