import test from 'node:test';import assert from 'node:assert/strict';
import {rightCrownPatch,rightSprigs,rightTreeGust} from '../target-right-tree-wind.js';
test('the tree has its own local crown and grounded branches',()=>{
 assert.equal(rightCrownPatch.x+rightCrownPatch.width,1672);
 assert.ok(rightCrownPatch.x>1490&&rightCrownPatch.y+rightCrownPatch.height<445);
 assert.ok(rightSprigs.length>=16);
 for(const [ax,ay,bx,by,r] of rightSprigs)assert.ok(Math.hypot(ax-bx,ay-by)>r);
});
test('separate sprigs respond to the same garden breeze with a local time lag',()=>{
 for(let i=0;i<rightSprigs.length;i++)assert.deepEqual(rightTreeGust(0,.8,i),{x:0,y:0,roll:0});
 const a=rightTreeGust(2334,.38,1),b=rightTreeGust(2334,.38,4);
 assert.notDeepEqual(a,b);assert.notDeepEqual(a,rightTreeGust(2354,.38,1));
 assert.ok(rightTreeGust(2334,.77,1).x>a.x);
});
