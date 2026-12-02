// Stage 1672×941 uses x horizontally, y=depth on the ground, and a vertical
// billboard whose screenY = depth - 0.8 * altitude. These helpers trace
// direct rays through this proxy geometry; they are not a path tracer.
export const BATCH_ELEVATION_SCALE=.8;
const close=1e-8;
const v=(x,y,z)=>({x,y,z});
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
const minus=(a,b)=>v(a.x-b.x,a.y-b.y,a.z-b.z);
const advance=(p,d,t)=>v(p.x+d.x*t,p.y+d.y*t,p.z+d.z*t);
const inv=a=>v(-a.x,-a.y,-a.z);
const norm=a=>{
 const length=Math.hypot(a.x,a.y,a.z);
 if(!(length>close))return null;
 return v(a.x/length,a.y/length,a.z/length);
};
const up=v(0,0,1);
// A distant sun toward upper-left and behind the frame. x,y,z is the
// direction *toward* the sun. Arrival rays travel opposite this vector.
export const BATCH_SUN=Object.freeze(norm(v(-.58,-.27,1)));
export const BATCH_CAMERA_RAY=Object.freeze(norm(v(0,BATCH_ELEVATION_SCALE,1)));
export const BATCH_OFFSCREEN_SUN=Object.freeze({position:Object.freeze(v(-540,180,1550))});
export function projectBatchWorld(point){
 return {x:point.x,y:point.y-BATCH_ELEVATION_SCALE*point.z};
}
export function billboardPoint(screenX,screenY,depth){
 return v(screenX,depth,(depth-screenY)/BATCH_ELEVATION_SCALE);
}
export function traceGroundRay(origin,direction,groundZ=0){
 if(Math.abs(direction.z)<=close)return null;
 const t=(groundZ-origin.z)/direction.z;
 if(t<0)return null;
 return {t,point:advance(origin,direction,t)};
}
export function rayToSun(origin,sun=BATCH_SUN){
 const d=sun.position?minus(sun.position,origin):sun;
 const direction=norm(d);
 if(!direction)return null;
 return {direction,distance:sun.position?Math.hypot(d.x,d.y,d.z):Infinity};
}
export function traceSunToGround(pointOnSprite,sun=BATCH_SUN,groundZ=0){
 const ray=rayToSun(pointOnSprite,sun);
 return ray&&ray.direction.z>close?traceGroundRay(pointOnSprite,inv(ray.direction),groundZ):null;
}
export function groundShadowTransform(depth,sun=BATCH_SUN){
 if(sun.position)throw new TypeError('Finite sun projection must trace each point');
 if(!(sun.z>close))throw new RangeError('Sun must be above the ground');
 // Ground rays in a distant (parallel) light field, simplified to the
 // affine transform of the sprite's actual per-frame alpha.
 const c=sun.x/(BATCH_ELEVATION_SCALE*sun.z),d=sun.y/(BATCH_ELEVATION_SCALE*sun.z);
 return [1,0,c,d,-depth*c,depth*(1-d)];
}
export function reflectBatchRay(incident,normal=up){
 const d=norm(incident),n=norm(normal);
 if(!d||!n)return null;
 const k=2*dot(d,n);
 return v(d.x-k*n.x,d.y-k*n.y,d.z-k*n.z);
}
export function traceWaterReflection(waterPoint,depth,bounds=null,viewer=BATCH_CAMERA_RAY,normal=up){
 // Launch from the water towards the scene, after reflecting the
 // orthographic ray that arrives from the viewer at the water surface.
 const direction=reflectBatchRay(inv(viewer),normal);
 if(!direction||direction.z<=close||Math.abs(direction.y)<close)return null;
 const t=(depth-waterPoint.y)/direction.y;
 if(!(t>close))return null;
 const point=advance(waterPoint,direction,t),screen=projectBatchWorld(point);
 if(bounds&&(screen.x<bounds.x||screen.x>bounds.x+bounds.width||screen.y<bounds.y||screen.y>bounds.y+bounds.height))return null;
 return {t,point,screen,direction};
}
export function waterReflectionTransform(depth){
 // The default flat-water view ray meets vertical billboards at a point
 // mirrored by their ground depth. Clip to lake and fade in the renderer.
 return [1,0,0,-1,0,2*depth];
}
export function traceSunBox(origin,direction,box,maxDistance=Infinity){
 let near=0,far=maxDistance;
 for(const axis of ['x','y','z']){
  const n=direction[axis],o=origin[axis],lo=box.min[axis],hi=box.max[axis];
  if(Math.abs(n)<close){
   if(o<lo||o>hi)return null;
   continue;
  }
  let a=(lo-o)/n,b=(hi-o)/n;
  if(a>b)[a,b]=[b,a];
  near=Math.max(near,a);far=Math.min(far,b);
  if(near>far)return null;
 }
 return far>close&&near<maxDistance?{near,far}:null;
}
export function sunVisibility(origin,blockers=[],sun=BATCH_SUN){
 return sunRayVisible(origin,blockers,rayToSun(origin,sun));
}
export function sunRayVisible(origin,blockers,ray){
 if(!ray||ray.direction.z<=close)return false;
 const eye=advance(origin,ray.direction,.05);
 return !blockers.some(box=>traceSunBox(eye,ray.direction,box,ray.distance-.05));
}
