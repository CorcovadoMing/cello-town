import test from 'node:test';
import assert from 'node:assert/strict';
import {source,parts} from '../target-batch-01-pond-lilies-native.js';
import {makeBatchLilies} from '../target-batch-lilies.js';

test('15 isolated native pads and one flower have valid distinct atlas regions, no scaled water sprite',()=>{
 const png=Buffer.from(source.split(',')[1],'base64'),w=png.readUInt32BE(16),h=png.readUInt32BE(20);
 assert.equal(png[25],6);
 assert.equal(parts.length,16);
 assert.equal(new Set(parts.map(p=>p.id)).size,16);
 assert.ok(parts.every(p=>p.sx+p.w<=w&&p.sy+p.h<=h&&p.x>=0&&p.y>=712&&p.x+p.w<=184&&p.y+p.h<890));
 const lily=makeBatchLilies({native:{image:{},parts}});
 assert.deepEqual(lily.stats(),{pads:15,blossoms:1});
 const pads=[],draws=[];
 const g={save(){},restore(){},rotate(){},scale(){},translate(...xy){pads.push(xy);},drawImage(...a){draws.push({a,count:pads.length});}};
 lily.paint(g,2420);
 assert.equal(draws.length,16);
 const i=parts.findIndex(x=>x.id==='flower-pad');
 assert.equal(draws[i].count,draws[i+1].count,'bloom must stay on its own moving pad');
});
