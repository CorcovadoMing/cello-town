// A short, non-interactive notice while an accepted door intent waits for its
// artwork. The normal live region announces the same state only once.
export function createDoorWaitHint(node,{delay=320,queue=setTimeout,drop=clearTimeout}={}){
 let timer=null,epoch=0;
 const defaultText=node?.textContent??'';
 function hide(){
  epoch++;
  if(timer!==null)drop(timer);
  timer=null;
  if(node){node.hidden=true;node.classList?.remove('town-door-wait--retry');}
 }
 function showWhile(isWaiting){
  hide();
  if(!node)return;
  node.textContent=defaultText;
  const current=epoch;
  timer=queue(()=>{
   if(current!==epoch)return;
   timer=null;
   if(isWaiting())node.hidden=false;
  },delay);
 }
 function show(message){
  hide();
  if(!node)return;
  node.textContent=message;node.classList?.add('town-door-wait--retry');node.hidden=false;
 }
 return {showWhile,show,hide};
}
