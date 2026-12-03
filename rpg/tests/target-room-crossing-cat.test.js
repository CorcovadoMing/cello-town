import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomNavigation} from '../target-room.js';
import {companionYieldPoint,companionSegmentClear} from '../target-companion-clearance.js';

test('actual oblique room encounter has a safe foreground side before original late gate',()=>{
 const nav=createRoomNavigation(),player={x:651,y:799.3,walking:true,walkDirection:{x:.9546,y:.298}},cat={x:755,y:786};
 const opts={visibleOnly:true,aheadLimit:150,sideLimit:58};
 assert.equal(companionYieldPoint(nav,cat,player),null);
 const goal=companionYieldPoint(nav,cat,player,opts);
 assert.ok(goal&&goal.y>cat.y+80);
 assert.ok(nav.isWalkable(goal.x,goal.y)&&nav.lineClear(cat,goal)&&companionSegmentClear(cat,goal,player,21));
 assert.deepEqual(companionYieldPoint(nav,cat,player,{...opts,preferSide:1}),goal);
 assert.equal(companionYieldPoint(nav,cat,player,{...opts,preferSide:-1}),null);
});
test('early visible room preference never moves a cat closer to the lane it has already cleared',()=>{
 const nav={lineClear:()=>true,isWalkable:()=>true};
 const player={x:500,y:700,walking:true,walkDirection:{x:1,y:0}};
 const opts={visibleOnly:true,aheadLimit:150,sideLimit:58,preferSide:1};
 assert.equal(companionYieldPoint(nav,{x:570,y:752},player,opts),null);
 assert.equal(companionYieldPoint(nav,{x:570,y:720},{...player,walking:false},opts),null);
 assert.equal(companionYieldPoint(nav,{x:458,y:710},player,opts),null);
});
