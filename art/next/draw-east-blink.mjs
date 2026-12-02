// Offline authored East eyelid contour. dx/dy register the original eye, never resample it.
export function drawEastBlink(pixels,at,dx,dy,closed){
 for(let i=0;i<11;i++){
  const x=99+i+dx; const [top,low]=[[78,81],[76,82],[75,83],[74,83],[74,83],[74,83],[74,82],[75,82],[76,81],[77,81],[78,80]][i];
  const arc=[79,80,80,81,81,81,81,80,80,79,79][i]-(closed?0:3);
  const qw=at(x,85+dy),skin=[...pixels.subarray(qw,qw+3)];
  const ink=[96,54,42],mix=i===0||i===10?.43:i===1||i===9?.75:1;
  for(let y=top;y<=low;y++){
   if(!closed&&y>arc)continue;
   const j=at(x,y+dy),a=pixels[j+3];
   if(a<250)continue;
   const edge=y===arc,under=y===arc+1,level=Math.max(-10,Math.min(7,(y-83)*1.6));
   for(let k=0;k<3;k++){
    const target=edge?ink[k]:skin[k]+level-(under?12:0);
    const blend=mix*(y===top&&!edge?.65:1);
    pixels[j+k]=Math.round(pixels[j+k]+(target-pixels[j+k])*blend);
   }
  }
 }
}
