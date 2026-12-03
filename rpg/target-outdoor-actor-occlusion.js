// Hide only actor pixels behind authored outdoor silhouettes: a replay of
// the bare scenery plate would erase grass and separately drawn flowers.
export function behindOutdoorSilhouette(actor,{depth,minX,maxX}){
 return actor.y<depth&&actor.x+65>=minX&&actor.x-65<=maxX;
}
export function outdoorActorOutsidePath(outline,width,height,Path=Path2D){
 const outside=new Path();
 outside.rect(0,0,width,height);
 outside.addPath(outline);
 return outside;
}
export function outsideWithDoorway(outside,opening,Path=Path2D){
 const visible=new Path(outside);
 visible.addPath(opening);
 return visible;
}
