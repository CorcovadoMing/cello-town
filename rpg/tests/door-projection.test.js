import test from 'node:test';import assert from 'node:assert/strict';
import {doorSection,projectDoorEdge,doorLeafOpacity} from '../target-door-projection.js';
test('closed door fills opening, opening pivots on fixed left hinge and has non-uniform depth',()=>{
 const {left,right,top,bottom}=doorSection;
 assert.deepEqual(projectDoorEdge(1,0),{x:right,top,bottom});
 for(let i=0;i<101;i++){
  const a=i*.01, fixed=projectDoorEdge(0,a),far=projectDoorEdge(1,a);
  assert.deepEqual(fixed,{x:left,top,bottom});
  assert.ok(far.x>left&&far.x<=right);
  assert.ok(far.bottom<=bottom);
 }
 assert.ok(projectDoorEdge(1,.65).x<projectDoorEdge(1,.22).x);
 assert.ok(projectDoorEdge(1,.70).bottom<projectDoorEdge(.5,.70).bottom);
 assert.equal(doorLeafOpacity(0),1);assert.equal(doorLeafOpacity(.8),1);assert.equal(doorLeafOpacity(1),0);
});

import {projectExteriorOakColumn,projectExteriorOakPoint,projectExteriorLeafEnd,exteriorLeafDepth,exteriorOakTop} from '../target-door-projection.js';
test('open exterior oak projects the two parallel faces and continuous arch from one door hinge',()=>{
 assert.ok(exteriorOakTop(0)>.3&&exteriorOakTop(.45)<.04&&exteriorOakTop(1)>.27);
 const source = doorSection;
 for(let i=0;i<=100;i++){
  const p=i/100,theta=p*Math.PI*.475,s=Math.sin(theta),c=Math.cos(theta);
  const old=(u)=>{
   const depth=s*u,scale=1/(1+.59*depth);
   return {x:source.left+(source.right-source.left)*u*c*scale,
    top:source.top+(source.bottom-source.top)*.365*(1-scale)-depth*2.8,
    bottom:source.bottom-(source.bottom-source.top)*.32*(1-scale)-depth*2.8};
  };
  for(let j=0;j<=8;j++)assert.deepEqual(projectDoorEdge(j/8,p),old(j/8));
  const [a,b]=[0,exteriorLeafDepth].map(z=>projectExteriorOakColumn(1,p,z));
  const e=projectExteriorLeafEnd(p);
  assert.deepEqual(e,{front:a,back:b});
  assert.ok(b.x>a.x&&b.bottom>=a.bottom);
  const point=projectExteriorOakPoint(1,1,p,exteriorLeafDepth);
  assert.equal(point.x,b.x);assert.equal(point.y,b.bottom);
 }
});
