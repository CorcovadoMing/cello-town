// Canonical front eyes are asymmetrical in the actual fixed camera. Explicit
// eyelid bands describe each near-eye contour without flipping or scaling.
const southLids=[
 {x:61,cheek:86,top:[78,76,75,75,75,75,75,75,75,75,75,76,77,78],bottom:[80,82,83,84,84,84,83,83,83,83,82,82,81,80],arc:[79,80,81,81,82,82,82,82,82,81,81,81,80,79]},
 {x:84,cheek:85,top:[78,76,75,75,74,74,74,75,75,75,76,77],bottom:[81,82,83,83,83,83,84,84,84,83,82,81],arc:[79,80,80,81,81,81,82,82,82,81,80,79]},
];
export function drawSouthBlink(pixels,at,dx,dy,closed){
 for(const {x,cheek,top,bottom,arc} of southLids)for(let k=0;k<arc.length;k++){
  const u=x+k+dx,j=at(u,cheek+dy),base=[...pixels.subarray(j,j+3)],edge=Math.min(k,arc.length-1-k);
  const weight=edge>=2?1:edge===1?.74:.38,cut=arc[k]-(closed?0:3);
  for(let v=top[k];v<=bottom[k];v++){
   if(!closed&&v>cut)continue;
   const p=at(u,v+dy);
   if(pixels[p+3]<250)continue;
   const ink=v===cut,blend=weight*(v===top[k]&&!ink?.72:1);
   for(let c=0;c<3;c++){
    const color=ink?[96,55,42][c]:base[c]+Math.max(-14,Math.min(1,(v-cheek)*1.26))-(v===cut+1?8:0);
    pixels[p+c]=Math.round(pixels[p+c]+blend*(color-pixels[p+c]));
   }
  }
 }
}
