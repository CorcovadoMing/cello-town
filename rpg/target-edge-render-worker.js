import {deformEdge} from './target-edge-deformation.js?v=180-veil';
const jobs=new Map();
self.onmessage=({data:m})=>{
 if(m.type==='init'){jobs.set(m.key,m);return;}
 const job=jobs.get(m.key);if(!job)return;
 const {tick,gust}=m;
 const data=deformEdge(job,new Uint8ClampedArray(job.ink.length),tick,gust).buffer;
 self.postMessage({key:m.key,tick,gust,data},[data]);
};
