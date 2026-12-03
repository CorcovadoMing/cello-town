import fs from 'node:fs';
import {buildRoomNavigationMask,roomNavGeometryKey} from '../target-room.js';
const url=new URL('../target-room-navigation-mask.js',import.meta.url);
const marker='// Generated occupancy; rerun scripts/room-navigation-mask.mjs after changing the floor or footprints.';
const head=fs.readFileSync(url,'utf8');
function mask(ignoreOldDoorLeaf){
 const cells=buildRoomNavigationMask(10,{ignoreOldDoorLeaf}),bytes=Buffer.alloc(Math.ceil(cells.length/8));
 for(let i=0;i<cells.length;i++)bytes[i>>3]|=cells[i]<<(i&7);
 return bytes.toString('base64');
}
const data={key:roomNavGeometryKey(),standard:mask(false),withoutLeaf:mask(true)};
const body=marker+'\nexport const roomNavigationMasks='+JSON.stringify(data)+';\n'+head.replace(/^.*export const roomNavigationMasks[^\n]*\n/m,'').replace(marker+'\n','');
if(process.argv.includes('--check')){if(head!==body)throw Error('Room occupancy is out of date');}
else fs.writeFileSync(url,body);
