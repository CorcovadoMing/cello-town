import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {createHash} from 'node:crypto';
const page=fs.readFileSync(new URL('../visual-target.html',import.meta.url),'utf8');
test('experimental art preview ships the uncropped original generated PNG byte-for-byte',()=>{
 const data=page.match(/src="data:image\/png;base64,([A-Za-z0-9+/=]+)"/);assert.ok(data);
 const content=Buffer.from(data[1],'base64');
 assert.equal(content.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 assert.equal(content.readUInt32BE(16),1672);assert.equal(content.readUInt32BE(20),941);
 assert.equal(createHash('sha256').update(content).digest('hex'),'86b7fa34c175c8111fd39b7548735aea2b7daa9a79e1299dbafb2f2b4f52207a');
 assert.match(page,/<div id="pins" class="pin-map" hidden aria-hidden="true">/);
 assert.match(page,/object-fit:contain/);
});
test('the regular game links to the separate optional preview and does not preload its image',()=>{
 const main=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
 assert.match(main,/href="visual-target\.html"/);
 assert.doesNotMatch(main,/data:image\/png|<link[^>]+visual-target/);
});
