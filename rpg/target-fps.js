// "FPS" measures the game loop's animation callbacks, not panel refresh or
// compositor presentation. Canvas draws and actual walking-pose changes
// are independently counted; both may deliberately be lower than FPS.
export function makeTownFps({interval=800,onSample=()=>{}}={}){
 let start=null,last=null,scene=null,backend=null,lastPose=null,frames=0,draws=0,steps=0,activeMs=0;
 let sample=null;
 const delta=[];
 function reset(){
  start=last=scene=backend=lastPose=null;frames=draws=steps=activeMs=0;delta.length=0;sample=null;
 }
 function mark(t,drew,pose=null,location='outdoor',renderEpoch=null){
  if(!Number.isFinite(t))return;
  if(scene!==location||backend!==renderEpoch){reset();scene=location;backend=renderEpoch;}
  if(last===null){start=last=t;lastPose=pose;return;}
  const dt=t-last;
  if(dt<=0)return;
  last=t;frames++;draws+=drew?1:0;delta.push(dt);
  if(lastPose!==null&&pose!==null&&drew&&pose!==lastPose)steps++;
  if(lastPose!==null&&pose!==null)activeMs+=dt;
  // Only an actually painted pose qualifies. Keep the previous pose when
  // the renderer deliberately reuses the preceding canvas frame.
  if(drew||pose===null)lastPose=pose;
  const elapsed=t-start;
  if(elapsed<interval)return;
  delta.sort((a,b)=>a-b);
  sample={scene:location,fps:1000*frames/elapsed,canvas:1000*draws/elapsed,
   steps:activeMs<150?null:1000*steps/activeMs,slowMs:delta[Math.ceil(delta.length*.95)-1]};
  onSample(sample);start=t;frames=draws=steps=activeMs=0;delta.length=0;
 }
 return {mark,reset,view:()=>sample};
}
