import test from 'node:test';
import assert from 'node:assert/strict';
import {cottageActorOccluders,cottageFlowerPins} from '../target-batch-cottage-flowers.js';

test('the exterior barrel plant pivots at the rim but sorts at the barrel foot',()=>{
 const p=cottageFlowerPins.find(pin=>pin.asset==='barrelFlower');
 assert.equal(p.y,396);
 const flower={id:p.id,x:1335,y:325,w:86,h:77,depth:p.y};
 const window={id:'window-pot-and-blossoms',x:1335,y:325,w:86,h:77,depth:441};
 const actor={x:1259,y:229,w:148,h:224};
 assert.deepEqual(cottageActorOccluders([flower,window],435,actor),[flower]);
 assert.deepEqual(cottageActorOccluders([flower,window],441,actor),[]);
 assert.deepEqual(cottageActorOccluders([flower,window],449,actor),[]);
 assert.deepEqual(cottageActorOccluders([flower,window],435,{...actor,x:1100}),[]);
});
