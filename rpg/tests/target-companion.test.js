import test from 'node:test';import assert from 'node:assert/strict';
import {createCompanion} from '../target-companion.js';
import {createNavigation} from '../navigation.js';
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
test('the original companion pose stays put near the player; walking keeps an independent cat',()=>{
  const navigation=createNavigation({width:600,height:400,tileSize:10});
  const c=createCompanion({navigation,initial:{x:180,y:125},gap:42});
  assert.deepEqual(c.follow({x:155,y:125},.016),{x:180,y:125,facing:'right',walking:false,travel:0});
  let last=c.view(), walked=0;
  for(let i=0;i<140;i++){
   const p={x:155+i*1.9,y:125};const q=c.follow(p,1/60);
   assert.ok(dist(last,q)<4);last=q;if(q.walking)walked++;
  }
  for(let i=0;i<120;i++)c.follow({x:420,y:125},1/60);
  assert.ok(walked>50);
  assert.ok(dist(c.view(),{x:420,y:125})>=25&&dist(c.view(),{x:420,y:125})<58);
});
test('a companion follows around a flower bed, stays on land, and does not teleport',()=>{
  const wall=(x,y)=>x>160&&x<365&&y>130&&y<290;
  const navigation=createNavigation({width:520,height:430,tileSize:10,blocked:wall});
  const player={x:120,y:320};
  const c=createCompanion({navigation,initial:{x:107,y:330},gap:33});
  for(const target of [{x:120,y:100},{x:405,y:100},{x:405,y:252}]){
   while(dist(player,target)>1){
    const len=dist(player,target);const k=Math.min(1,1.25/len);
    player.x+=(target.x-player.x)*k;player.y+=(target.y-player.y)*k;
    const prev=c.view(),state=c.follow(player,1/60);
    assert.ok(!wall(state.x,state.y));assert.ok(dist(state,prev)<3.5);
   }
  }
  for(let i=0;i<150;i++)c.follow(player,1/60);
  assert.ok(dist(c.view(),player)<50);
  assert.ok(c.view().travel>450);
});

test('the companion goes round the actual bench rather than settling nearby on its far side',async()=>{
 const {createTargetNavigation}=await import('../target-ground.js');
 const navigation=createTargetNavigation(),initial={x:1566,y:435},player={x:1566,y:495};
 assert.equal(navigation.lineClear(initial,player),false);
 assert.ok(dist(initial,player)<62);
 assert.ok(navigation.findPath(initial,player)?.length>1);
 const cat=createCompanion({navigation,initial,gap:62,pace:230,catchUp:315});
 let prev=cat.view(), steps=0;
 for(let i=0;i<350;i++){
  const pos=cat.follow(player,.02);
  assert.ok(navigation.isWalkable(pos.x,pos.y));
  assert.ok(navigation.lineClear(prev,pos));
  assert.ok(dist(prev,pos)<=4.6+1e-5);
  if(pos.walking)steps++;
  prev=pos;
 }
 assert.ok(steps>2,'the cat must follow, not get stuck across the solid bench');
 assert.ok(navigation.lineClear(cat.view(),player),'the cat must reach the player’s accessible side');
 assert.ok(dist(cat.view(),player)<62);
 assert.equal(cat.follow(player,.02).walking,false);
});
test('companion matches a steadily walking leader without alternating stop ticks',async()=>{
 const {createTargetNavigation}=await import('../target-ground.js');
 const nav=createTargetNavigation(),cat=createCompanion({navigation:nav,initial:{x:737,y:555},gap:62,pace:230,catchUp:315});
 const trail=[];
 for(let i=1;i<=92;i++)trail.push(cat.follow({x:643-185*i/60,y:569,walking:true},1/60));
 const steady=trail.slice(24,75);
 assert.ok(steady.every(p=>p.walking&&nav.isWalkable(p.x,p.y)));
 for(const [i,p] of steady.slice(1).entries()){
  assert.ok(p.travel>steady[i].travel);
  assert.ok(nav.lineClear(steady[i],p));
 }
 for(let i=0;i<120;i++)cat.follow({x:359,y:569,walking:false},1/60);
 assert.equal(cat.view().walking,false);
});
