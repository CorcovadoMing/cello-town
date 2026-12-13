import test from 'node:test';
import assert from 'node:assert/strict';
import {curtainBreeze,curtainWeight,makeRoomCurtains} from '../target-room-curtain.js';
test('room fabric responds after entry, then settles into a quieter draft',()=>{
 assert.equal(curtainBreeze(0,1),0);
 assert.ok(Math.abs(curtainBreeze(1550,1))>Math.abs(curtainBreeze(25020,1)));
 assert.notEqual(curtainBreeze(3100,1),curtainBreeze(3100,-1));
});
test('cloth moves without shifting tiebacks, window glass or stone',()=>{
 assert.equal(curtainWeight(0,1350,348),0);
 assert.equal(curtainWeight(1,1642,355),0);
 assert.equal(curtainWeight(0,1387,261),0);
 assert.equal(curtainWeight(1,1559,262),0);
 assert.ok(curtainWeight(1,1646,273)>.3);
 assert.ok(curtainWeight(0,1352,250)>.3);
});

test('flutter uploads only the approved active rectangle and skips a repeated phase',()=>{
 const calls=[],uploads=[];
 const buffer=(w,h)=>{
  const c={width:w,height:h};const alloc=()=>({data:new Uint8ClampedArray(w*h*4)});
  c.getContext=()=>({
   drawImage(...args){calls.push(args);},getImageData:alloc,createImageData:alloc,
   putImageData(frame,x,y,l,t,dw,dh){uploads.push({w,h,l,t,dw,dh,frame});},
  });
  return c;
 };
 const visible=[], target={drawImage(...args){visible.push(args);}};
 const curtains=makeRoomCurtains({},buffer);
 assert.equal(calls.length,2);
 curtains.paint(target,0,false);curtains.paint(target,1550,true);
 assert.equal(uploads.length,0);assert.equal(visible.length,0);
 curtains.paint(target,1550,false);assert.equal(uploads.length,2);
 const origins=[[1339,158],[1580,119]];
 for(const [j,q] of uploads.entries()){
  const {l,t,dw,dh,w,h,frame}=q;
  assert.ok(l>0&&t>0&&dw*dh<w*h);
  assert.ok(frame.data.some((x,i)=>i%4===3&&x===255));
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(frame.data[(y*w+x)*4+3]){
   assert.ok(x>=l&&x<l+dw&&y>=t&&y<t+dh);
   assert.ok(curtainWeight(j,x+origins[j][0],y+origins[j][1])>.012);
  }
 }
 curtains.paint(target,1551,false);assert.equal(uploads.length,2);
 curtains.paint(target,1650,false);assert.equal(uploads.length,4);
 assert.equal(visible.length,6);
});
