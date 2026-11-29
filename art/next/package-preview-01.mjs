// Runtime modules carry the original PNG bytes: the trusted Pages builder
// already packages JS modules for every branch, and the baseline never imports them.
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
for (const [asset,module] of [['outdoor-backplate','plate'],['hosta-east','plant']]){
 const input=new URL('./source/preview-01/'+asset+'.png',import.meta.url);
 const output=new URL('../../rpg/target-batch-01-'+module+'.js',import.meta.url);
 const line="export const source = 'data:image/png;base64,"+fs.readFileSync(input).toString('base64')+"';\n";
 if(process.argv.includes('--check')){
  if(fs.readFileSync(output,'utf8')!==line)throw Error('Stale source module: '+fileURLToPath(output));
 }else fs.writeFileSync(output,line);
}
