import {test} from 'node:test';
import assert from 'node:assert/strict';
import {legacyShorePatches} from '../target-batch-shore.js';
const kinds=placements=>[...new Set(legacyShorePatches(placements).map(p=>p.kind))].sort();
test('native shore does not request unused legacy sprites',()=>{
 assert.deepEqual(kinds([{name:'shore-sedge-shoulder-native'}]),[]);
 assert.deepEqual(kinds([{name:'shore-daisy'}]),['reed']);
 assert.deepEqual(kinds([]),['flowers','reed']);
 assert.deepEqual(legacyShorePatches([],false),[]);
});
