import test from 'node:test';
import assert from 'node:assert/strict';
import {createDoorWaitHint} from '../target-door-wait-hint.js';
function clock(){
 const waits=[];
 return {waits,queue(fn,delay){waits.push([fn,delay]);return waits.length-1;},drop(){}};
}
test('only prolonged live door intent is visible, no hint on fast opening',()=>{
 const c=clock(),node={hidden:true},hint=createDoorWaitHint(node,c);
 hint.showWhile(()=>true);assert.equal(node.hidden,true);assert.equal(c.waits[0][1],320);
 hint.hide();c.waits[0][0]();assert.equal(node.hidden,true);
 hint.showWhile(()=>true);c.waits[1][0]();assert.equal(node.hidden,false);
 hint.hide();assert.equal(node.hidden,true);
});
test('stale intent cannot overwrite a newer wait or show after departing',()=>{
 const c=clock(),node={hidden:true},hint=createDoorWaitHint(node,c);
 hint.showWhile(()=>true);hint.showWhile(()=>false);
 c.waits[0][0]();c.waits[1][0]();assert.equal(node.hidden,true);
});
