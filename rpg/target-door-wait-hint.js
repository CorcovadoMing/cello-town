// A short, non-interactive notice while an accepted door intent waits for its
// artwork. The normal live region announces the same state only once.
export function createDoorWaitHint(node,{delay=320,queue=setTimeout,drop=clearTimeout}={}){
 let timer=null,epoch=0;
 function hide(){
  epoch++;
  if(timer!==null)drop(timer);
  timer=null;
  if(node)node.hidden=true;
 }
 function showWhile(isWaiting){
  hide();
  if(!node)return;
  const current=epoch;
  timer=queue(()=>{
   if(current!==epoch)return;
   timer=null;
   if(isWaiting())node.hidden=false;
  },delay);
 }
 return {showWhile,hide};
}
