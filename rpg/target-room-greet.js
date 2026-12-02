import {headingFor} from './target-directions.js';
import {heroNoticeTarget} from './target-hero-notice.js';

// Only the qualified pair of accepted full East hero and full West cat
// sequences can exchange this glance. Do not mirror the character art.
export function roomGreetTarget(hero,cat,{clear=()=>true,visible=()=>true}={}){
 if(cat?.heading!==6||cat.walking)return null;
 const target=heroNoticeTarget(hero,cat);
 if(target?.heading!==2)return null;
 const dx=hero.x-cat.x,dy=hero.y-cat.y,d=Math.hypot(dx,dy);
 return d>=40&&d<=95&&headingFor(dx,dy,6)===6&&clear(cat,hero)&&visible(hero,cat)?target:null;
}
