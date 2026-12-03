// Snapshot the precise world draw origin of a native ground stretch, only
// when that pose actually won the renderer's competing cat pose choices.
export function paintedStandingStretch(actor,pose,stretchPoses,support,zoom){
 if(!pose||actor.placeAboveBench||actor.standingStretchCel<0||
    pose!==stretchPoses?.[actor.standingStretchCel]||!(zoom>0))return null;
 return {
  pose,zoom,
  root:{x:actor.x+support,y:actor.y+(pose.yRise??0)*zoom},
 };
}
