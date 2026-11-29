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
