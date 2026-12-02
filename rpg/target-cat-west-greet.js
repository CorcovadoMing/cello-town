import {headingFor} from './target-directions.js';
// The cat follows the existing human dip, not a second autonomous timer.
// It starts a little later than the heroine and releases with her. A brief
// optional reaction has no route, contact or input ownership of its own.
const rise=[0,0,1,2,3,4,4,3,2,1,0];
export function catWestGreetPose(notice,hero,cat,canSee){
 if(notice?.action!=='notice'||notice.heading!==2||!Number.isInteger(notice.frame)||
    !['look','release'].includes(notice.phase)||cat?.heading!==6||cat.walking||
    [cat.groomCel,cat.loafCel,cat.alertCel,cat.standingStretchCel].some(v=>v>=0)||
    (cat.body?.action&&!['ear','tail'].includes(cat.body.action)))return null;
 const dx=hero.x-cat.x,dy=hero.y-cat.y;
 if(Math.hypot(dx,dy)<40||Math.hypot(dx,dy)>95||headingFor(dx,dy,6)!==6||!canSee(cat,hero))return null;
 const cel=rise[notice.frame];
 return cel>0?{action:'look-up',cel,key:'cat-look-up:'+cel}:null;
}
