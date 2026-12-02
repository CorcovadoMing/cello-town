import {makeProjectedRoomParts} from './target-room-chair.js?v=282-projected-members';

// Native projection in the approved 1672x941 plate, not the interaction
// hull. Walnut cradle, instrument and cloth are separately textured parts.
const members=[
 ['left-endpin-cradle-leg',699,[[1372,643],[1380,644],[1384,651],[1381,659],[1376,672],[1372,686],[1369,695],[1363,697],[1361,695],[1364,680],[1367,662]]],
 ['cello-support-crossbar',700,[[1373,660],[1386,663],[1406,666],[1420,668],[1438,670],[1455,674],[1465,676],[1468,682],[1463,685],[1447,681],[1431,677],[1403,675],[1386,672],[1371,669]]],
 ['body-and-tailpiece',673,[[1428,464],[1440,457],[1452,453],[1468,454],[1479,460],[1484,469],[1489,488],[1492,507],[1492,525],[1488,548],[1486,563],[1485,590],[1481,615],[1478,633],[1465,647],[1453,657],[1441,664],[1426,666],[1406,665],[1389,660],[1378,652],[1373,646],[1372,639],[1373,626],[1378,612],[1385,600],[1397,582],[1402,573],[1402,566],[1407,562],[1411,553],[1416,544],[1423,529],[1425,519],[1420,519],[1416,515],[1416,507],[1418,498],[1422,488],[1427,478]]],
 ['neck-and-pegbox',673,[[1429,496],[1439,475],[1452,453],[1466,428],[1481,405],[1490,389],[1494,381],[1496,372],[1501,363],[1510,359],[1519,360],[1524,365],[1526,372],[1525,380],[1520,383],[1518,388],[1521,392],[1518,397],[1512,398],[1512,402],[1505,405],[1501,404],[1496,410],[1485,429],[1476,445],[1464,465],[1454,484],[1447,499],[1437,502]]],
 ['endpin',678,[[1408,631],[1412,632],[1407,654],[1404,667],[1405,670],[1401,672],[1396,669],[1398,663],[1403,646]]],
 ['front-angled-cradle-leg',719,[[1477,575],[1485,573],[1491,579],[1490,589],[1486,605],[1481,623],[1478,640],[1475,659],[1471,676],[1468,693],[1467,708],[1464,716],[1458,718],[1456,714],[1457,705],[1459,690],[1462,675],[1466,653],[1470,631],[1473,610],[1477,592]]],
 ['draped-textile',709,[[1472,450],[1489,451],[1505,456],[1520,465],[1527,474],[1533,484],[1540,499],[1544,514],[1546,530],[1553,544],[1559,553],[1555,563],[1555,576],[1550,586],[1555,603],[1559,623],[1557,640],[1562,657],[1565,674],[1560,699],[1553,702],[1545,704],[1535,697],[1524,695],[1512,687],[1500,675],[1491,661],[1481,644],[1478,625],[1478,603],[1474,584],[1470,577],[1470,562],[1474,548],[1476,532],[1475,510],[1472,494],[1468,475]]],
];
export const roomCelloParts=Object.freeze(members.map(([id,depth,outline])=>Object.freeze({
 id,depth,outline:Object.freeze(outline.map(([x,y])=>Object.freeze({x,y}))),
})));
const contains=(p,x,y)=>{let inside=false;for(let i=0,j=p.length-1;i<p.length;j=i++){
 const a=p[i],b=p[j];
 if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)inside=!inside;
}return inside;};
export function roomCelloAt(x,y){return roomCelloParts.some(p=>contains(p.outline,x,y));}
export function roomCelloFrontAt(x,y,feet){return roomCelloParts.some(p=>feet<p.depth&&contains(p.outline,x,y));}
export const makeRoomCello=(plate,buffer)=>makeProjectedRoomParts(roomCelloParts,plate,buffer);

// The instrument and bag still occupy the existing solid volume. Its front
// ground edge follows the splayed left and right cradle feet, not the old
// extra wedge on the rug. Keep the right/rear limits near the chest intact.
export function physicalCelloFoot(points){
 const left=roomCelloParts.find(p=>p.id==='left-endpin-cradle-leg').depth;
 const right=roomCelloParts.find(p=>p.id==='front-angled-cradle-leg').depth;
 const front=[[1494,right+5],[1458,right+3],[1426,right-5],[1384,left+7],[1370,left+3]];
 return [...points.slice(0,4),...front.map(([x,y])=>({x,y})),points[points.length-1]];
}
