import test from 'node:test';
import assert from 'node:assert/strict';
import {gardenPatches,meadowLeavesInFront} from '../target-batch-garden.js';
import {createTargetNavigation} from '../target-ground.js';
test('west garden leaf layer crosses actors only behind its rooted plane',()=>{
 const plant=gardenPatches.find(p=>p.id==='broadleaf-heart-aligned');
 const surface={x:plant.x-plant.w/2,y:plant.y-plant.h,w:plant.w,h:plant.h,depth:plant.depth};
 const back={x:689-74,y:752-206,w:148,h:224};
 const front={x:713-74,y:800-206,w:148,h:224};
 assert.equal(meadowLeavesInFront(surface,752,back),true);
 assert.equal(meadowLeavesInFront(surface,800,front),false);
 assert.equal(meadowLeavesInFront(surface,752,{...back,x:400}),false);
 const nav=createTargetNavigation();
 assert.equal(nav.isWalkable(689,752),true);
 assert.equal(nav.isWalkable(713,800),true);
 assert.equal(nav.isWalkable(731,778),false);
});
