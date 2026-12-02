import test from 'node:test';
import assert from 'node:assert/strict';
import {gradeCanopyInk} from '../target-canopy-palette.js';
test('canopy darkens moss midtones more than sunlit leaf tips without changing bark or alpha',()=>{
 const shaded=[84,113,43,173],sunlit=[178,205,75,254],wood=[120,75,41,148],clear=[70,100,32,0];
 const result=[...gradeCanopyInk(new Uint8ClampedArray([...shaded,...sunlit,...wood,...clear]))];
 assert.ok(result[1]<100 && result[1]-result[0]>shaded[1]-shaded[0]);
 assert.ok(sunlit[1]-result[5]<shaded[1]-result[1]);
 assert.equal(result[3],173);assert.equal(result[7],254);
 assert.deepEqual(result.slice(8,12),wood);assert.deepEqual(result.slice(12,16),clear);
});

test('integer RGBA lookup matches the original smoothstep byte-for-byte',()=>{
 const oldSmooth=(lo,hi,x)=>{const t=Math.max(0,Math.min(1,(x-lo)/(hi-lo)));return t*t*(3-2*t);};
 const source=new Uint8ClampedArray(1<<19);let seed=0xa7cd;
 for(let i=0;i<source.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;source[i]=seed>>>24;}
 for(const weight of [.83,1,1.16]){
  const expected=source.slice(),found=source.slice();
  for(let k=0;k<expected.length;k+=4){
   if(!expected[k+3])continue;
   const [r,g,b]=expected.subarray(k,k+3);
   const leaf=oldSmooth(-7,9,g-r)*oldSmooth(8,29,g-b);
   const sun=oldSmooth(119,202,g)*oldSmooth(0,49,b),mix=leaf*weight*(1-sun*.88);
   expected[k]=r*(1-.30*mix);expected[k+1]=g*(1-.19*mix);expected[k+2]=b*(1-.10*mix);
  }
  gradeCanopyInk(found,weight);
  assert.deepEqual(found,expected);
 }
});
