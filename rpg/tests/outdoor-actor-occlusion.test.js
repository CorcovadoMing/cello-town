import test from 'node:test';
import assert from 'node:assert/strict';
import {behindOutdoorSilhouette,outdoorActorOutsidePath,outsideWithDoorway} from '../target-outdoor-actor-occlusion.js';
class RectPath {
 constructor(source){this.regions=source?[...source.regions]:[];}
 rect(x,y,w,h){this.regions.push({x,y,w,h});}
 addPath(path){this.regions.push(...path.regions);}
 contains(x,y){return this.regions.filter(r=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h).length%2===1;}
}
const rect=(x,y,w,h)=>{const path=new RectPath();path.rect(x,y,w,h);return path;};
test('only actors crossing the front plane and horizontally near the prop are clipped',()=>{
 const cottage={depth:413,minX:1042,maxX:1630};
 assert.equal(behindOutdoorSilhouette({x:1263,y:412},cottage),true);
 assert.equal(behindOutdoorSilhouette({x:1263,y:413},cottage),false);
 assert.equal(behindOutdoorSilhouette({x:976,y:412},cottage),false);
 assert.equal(behindOutdoorSilhouette({x:977,y:412},cottage),true);
});
test('visibility keeps foreground and hides the body outside the entry aperture without mutating the rest path',()=>{
 const outside=outdoorActorOutsidePath(rect(100,30,200,180),500,300,RectPath);
 const crossing=outsideWithDoorway(outside,rect(155,120,35,89),RectPath);
 assert.equal(outside.contains(162,180),false);
 assert.equal(crossing.contains(162,180),true);
 assert.equal(crossing.contains(150,180),false);
 assert.equal(crossing.contains(210,180),false);
 assert.equal(crossing.contains(162,210),true);
 assert.equal(outside.contains(162,180),false);
});
