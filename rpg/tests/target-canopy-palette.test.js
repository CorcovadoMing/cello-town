import test from 'node:test';
import assert from 'node:assert/strict';
import {gradeCanopyInk} from '../target-canopy-palette.js';
test('canopy darkens moss midtones more than sunlit leaf tips without changing bark or alpha',()=>{
 const shaded=[84,113,43,173],sunlit=[178,205,75,254],wood=[120,75,41,148],clear=[70,100,32,0];
 const result=[...gradeCanopyInk(new Uint8ClampedArray([...shaded,...sunlit,...wood,...clear]))];
 assert.ok(result[1]<100 && result[1]-result[0]>shaded[1]-shaded[0]);
 assert.ok(sunlit[1]-result[5]<shaded[1]-result[1]);
 assert.equal(result[3],173);assert.equal(result[7],254);
 assert.deepEqual(result.slice(8,12),wood);assert.deepEqual(result.slice(12,16),clear);
});
