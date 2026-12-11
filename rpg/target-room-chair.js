// The front music chair is a projected four-legged model, not its tap hull.
// Each wooden member has its own exact silhouette, contact depth and texture.
const members=[
 ['far-leg',687,[[1197,598],[1207,599],[1204,620],[1203,653],[1198,676],[1195,684],[1190,685],[1189,681],[1195,650]]],
 ['lower-stretcher',694,[[1109,645],[1121,650],[1136,662],[1158,675],[1164,677],[1165,682],[1158,684],[1132,673],[1107,660]]],
 ['cross-stretcher',696,[[1162,685],[1165,678],[1193,668],[1223,657],[1244,649],[1250,652],[1246,657],[1227,660],[1197,672],[1174,683]]],
 ['left-carved-stile',699,[[1092,466],[1096,461],[1104,463],[1108,468],[1101,478],[1102,490],[1109,510],[1116,544],[1123,580],[1127,596],[1119,603],[1113,598],[1110,572],[1104,542],[1098,514],[1091,485],[1090,474]]],
 ['back-crest',701,[[1094,465],[1100,458],[1109,455],[1120,454],[1135,457],[1144,461],[1154,463],[1163,469],[1170,479],[1174,489],[1174,498],[1165,500],[1161,484],[1156,477],[1146,473],[1137,473],[1131,477],[1122,473],[1111,469],[1102,473]]],
 ['right-carved-stile',704,[[1161,476],[1167,477],[1173,489],[1174,502],[1173,526],[1174,554],[1175,582],[1175,594],[1168,600],[1161,586],[1163,565],[1163,533],[1163,504],[1160,485]]],
 ['carved-splat',705,[[1115,463],[1127,462],[1140,466],[1139,477],[1135,481],[1141,488],[1139,496],[1136,507],[1140,518],[1144,543],[1147,558],[1141,575],[1134,573],[1130,560],[1129,547],[1125,532],[1120,515],[1120,505],[1116,498],[1118,488],[1112,478]]],
 ['back-lower-rail',704,[[1112,553],[1121,552],[1134,560],[1148,565],[1169,566],[1174,571],[1170,577],[1150,577],[1133,571],[1118,565]]],
 ['near-left-leg',699,[[1115,590],[1127,593],[1128,606],[1125,624],[1121,655],[1114,680],[1110,696],[1105,699],[1100,697],[1101,688],[1107,670],[1111,644],[1114,617]]],
 ['near-right-leg',725,[[1159,595],[1173,594],[1177,604],[1176,625],[1171,649],[1169,681],[1166,708],[1165,722],[1161,726],[1155,722],[1157,706],[1159,680],[1161,651],[1164,627],[1164,608]]],
 ['window-side-leg',715,[[1247,590],[1259,592],[1264,601],[1263,617],[1258,637],[1257,651],[1262,668],[1266,682],[1265,697],[1262,714],[1256,712],[1257,693],[1255,680],[1251,668],[1247,655],[1247,641],[1251,620],[1251,606]]],
 ['seat-upholstery-and-apron',709,[[1120,576],[1134,579],[1150,574],[1163,568],[1179,562],[1191,563],[1202,565],[1219,568],[1236,573],[1250,579],[1260,583],[1264,589],[1263,597],[1255,605],[1242,607],[1219,611],[1196,617],[1181,621],[1168,623],[1151,618],[1134,612],[1121,604],[1115,595],[1116,586]]],
];
export const musicChairParts=Object.freeze(members.map(([id,depth,outline])=>Object.freeze({
 id,depth,outline:Object.freeze(outline.map(([x,y])=>Object.freeze({x,y}))),
})));
const contains=(p,x,y)=>{let inside=false;for(let i=0,j=p.length-1;i<p.length;j=i++){
 const a=p[i],b=p[j];
 if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)inside=!inside;
}return inside;};
export function musicChairAt(x,y){return musicChairParts.some(p=>contains(p.outline,x,y));}
export function musicChairFrontAt(x,y,actorFootY){return musicChairParts.some(p=>actorFootY<p.depth&&contains(p.outline,x,y));}

export function makeMusicChair(plate,buffer){return makeProjectedRoomParts(musicChairParts,plate,buffer);}

export function makeProjectedRoomParts(parts,plate,buffer,finishPiece){
 // Cache distinct transparent geometry layers once; only registered chair
 // wood/fabric pixels can be put over an actor. Rug/floor show through.
 const pieces=parts.map(({id,depth,outline})=>{
  const x=Math.min(...outline.map(p=>p.x))-1,y=Math.min(...outline.map(p=>p.y))-1;
  const w=Math.max(...outline.map(p=>p.x))-x+2,h=Math.max(...outline.map(p=>p.y))-y+2;
  const a=buffer(w,h),g=a.getContext('2d');
  g.beginPath();outline.forEach((p,i)=>i?g.lineTo(p.x-x,p.y-y):g.moveTo(p.x-x,p.y-y));g.closePath();g.clip();
  g.drawImage(plate,-x,-y);
  finishPiece?.(g,id,x,y);
  return {id,depth,a,x,y,w};
 });
 return {paintOver(g,actor){
  for(const p of pieces)if(actor.y<p.depth&&actor.x+100>=p.x&&actor.x-100<=p.x+p.w)g.drawImage(p.a,p.x,p.y);
 }};
}
