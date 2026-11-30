import test from 'node:test';
import assert from 'node:assert/strict';
import {source,parts,knockout} from '../target-batch-01-oak-fork-native.js';
test('six native fork plates keep same stage bounds and separate attachment points',()=>{
 const png=Buffer.from(source.split(',')[1],'base64');
 assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20),png[25]],[1092,112,6]);
 assert.equal(parts.length,6);
 assert.equal(new Set(parts.map(p=>p.ax+','+p.ay)).size,6);
 assert.deepEqual(parts.map((p,i)=>[p.x,p.y,p.w,p.h,p.sx]),Array.from({length:6},(_,i)=>[220,125,182,112,182*i]));
 assert.equal(parts.reduce((sum,p)=>sum+p.opaque,0),4127);
 assert.ok(knockout.every(([x,y])=>x>=215&&x<405&&y>=135&&y<240));
});
