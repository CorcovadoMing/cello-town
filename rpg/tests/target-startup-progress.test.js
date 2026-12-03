import {test} from 'node:test';
import assert from 'node:assert/strict';
import {startupTransferSummary,formatTransferred} from '../target-startup.js';
const origin='https://town.example/next/rpg/';
const line=(path,attrs)=>({name:new URL(path,origin).href,responseEnd:15,encodedBodySize:10,...attrs});

test('counts completed same-directory network bytes even when no total is known',()=>{
 const rows=[
  line('target-motion.js?v=311',{transferSize:2000}),
  line('visual-target.html?v=5',{transferSize:6000}),
  line('target-startup.js',{transferSize:0,deliveryType:'cache'}),
  line('target-room.js',{transferSize:650,responseEnd:31}),
  line('target-pond.js',{transferSize:0}),
  line('other.js',{transferSize:800}),
  line('navigation.js?v=283-room-raster',{transferSize:3900}),
  line('navigation.js?v=51',{transferSize:0,deliveryType:'cache'}),
  line('https://somewhere.example/target-secret.js',{transferSize:800}),
  line('target-empty.js',{transferSize:0,deliveryType:'cache',encodedBodySize:0})
 ];
 assert.deepEqual(startupTransferSummary(rows,origin+'visual-walk.html',30),{network:3,bytes:11900,reused:2});
 assert.deepEqual(startupTransferSummary(rows,origin+'visual-walk.html',31),{network:4,bytes:12550,reused:2});
 assert.equal(formatTransferred(1_657_364),'1.66 MB');
});
