import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const code=fs.readFileSync(new URL('../target-room.js',import.meta.url),'utf8');
const p=code.indexOf('  if(pendingPetTouch){');
const src=code.slice(p,code.indexOf('  const petClear=',p));
const simulate=(override={})=>{
 const original={x:750,y:700};
 const result=[];
 const status={textContent:'等橘白貓站穩…'};
 const q={t:100,cat:{x:749,y:731,walking:false},actor:{walking:false},route:[],keys:new Set(),pending:null,root:null,
  catSupport:{offset:0},pendingPetTouch:{x:749,y:731,point:original,until:240},
  inputLocked:()=>false,document:{hidden:false},media:{matches:false},status,
  tryPet:t=>{result.push(['pet',t]);return false;},
  acknowledgeCat:(point,z,t)=>{result.push(['ack',point,z,t]);return true;},
  cameraScale:()=>1.09,setStatus:s=>{status.textContent=s;},...override};
 vm.runInNewContext(src,q);return {q,result,status,original};
};
test('a formerly queued and now settled fur tap can acknowledge only after pet fallback fails',()=>{
 const v=simulate();assert.equal(v.q.pendingPetTouch,null);assert.deepEqual(v.result,[['pet',100],['ack',v.original,1.09,100]]);
 const tries=[];assert.deepEqual(simulate({tryPet:t=>(tries.push(t),true)}).result,[]);assert.deepEqual(tries,[100]);
 const hold=simulate({catSupport:{offset:.3}});assert.ok(hold.q.pendingPetTouch);assert.deepEqual(hold.result,[]);
});
test('fresh movement, reduced motion, and a changed cat root never announce a stale touch',()=>{
 for(const mode of [{actor:{walking:true}},{route:[{x:642,y:712}]},{media:{matches:true}},{cat:{x:756,y:731,walking:false}}]){
  const z=simulate(mode);assert.equal(z.q.pendingPetTouch,null);assert.deepEqual(z.result,[]);
 }
 const expires=simulate({t:241,catSupport:{offset:.3}});
 assert.equal(expires.q.pendingPetTouch,null);assert.deepEqual(expires.result,[]);assert.match(expires.status.textContent,/還沒站穩/);
});
