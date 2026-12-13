import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

test('meadow keyboard guard preserves one cat call per deliberate Enter',()=>{
  const engine=readFileSync(new URL('../district-engine.js',import.meta.url),'utf8');
  const start=engine.indexOf("// A held Enter may generate repeated native clicks.");
  assert.ok(start>=0);
  const block=engine.slice(start,engine.indexOf("},true);",start)+8);
  const nodes=['viewSign','benchControl','signEl','meadowCallButton','other'];
  const named=Object.fromEntries(nodes.map(key=>[key,{}]));
  let handler;
  runInNewContext(block,{...named,observationDock:{addEventListener(event,fn,capture){
    assert.equal(event,'keydown');assert.equal(capture,true);handler=fn;
  }}});
  assert.equal(typeof handler,'function');
  for(const target of nodes)for(const key of ['Enter',' ','Escape'])for(const repeat of [false,true]){
    let count=0;handler({repeat,key,target:named[target],preventDefault(){count++;}});
    assert.equal(count,Number(repeat&&key==='Enter'&&target!=='other'),[target,key,repeat].join(' / '));
  }
});
