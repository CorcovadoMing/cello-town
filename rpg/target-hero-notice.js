const natural=[[0,95],[1,100],[2,104],[3,112],[4,132],[5,220],[6,370],[7,142],[8,142],[9,134],[10,165]];
function celAt(sequence,ms){
 for(const [cel,hold] of sequence){if(ms<hold)return cel;ms-=hold;}
 return -1;
}
export function heroNoticeTarget(hero,cat){
 if(!hero||!cat||hero.heading!==1||cat.walking||cat.placeAboveBench)return 0;
 const x=cat.x-hero.x,y=cat.y-hero.y,d=Math.hypot(x,y);
 return d>=34&&d<=104&&y>=-33&&y<=65?(x>=0?1:-1):0;
}
export function createHeroNotice({quiet=1450,cooldown=26500}={}){
 let phase='idle',at=null,next=0,side=0,cel=-1,release=null;
 const reset=()=>{phase='idle';at=null;side=0;cel=-1;release=null;};
 const pose=()=>({action:'notice',frame:(side>0?0:11)+cel,key:'notice:'+side+':'+cel});
 const end=now=>{reset();next=now+cooldown;return null;};
 return {
  reset(){reset();next=0;},active:()=>phase!=='idle',
  recover(now,{requested=false,snap=false}={}){
   if(snap)return phase!=='idle'?end(now):null;
   if(requested&&phase==='notice'){
    if(cel<2)return end(now);
    // The newest touch keeps its route. Unload the visual neck bend
    // quickly and never commit to a direction while holding its pose.
    release=cel>=4&&cel<8?[[8,68],[9,48],[10,22]]:[[9,53],[10,22]];
    phase='release';at=now;
   }
   if(phase!=='release')return null;
   cel=celAt(release,now-at);
   return cel<0?end(now):pose();
  },
  sample(now,{enabled,target}={}){
   if(!enabled||!target){
    if(phase==='notice')return this.recover(now,{requested:true});
    if(phase==='idle')at=null;
    return null;
   }
   if(phase==='release')return this.recover(now);
   if(phase==='idle'){
    if(at===null||target!==side){at=now;side=target;}
    if(now<next||now-at<quiet)return null;
    phase='notice';at=now;
   }
   cel=celAt(natural,now-at);
   return cel<0?end(now):pose();
  }
 };
}
