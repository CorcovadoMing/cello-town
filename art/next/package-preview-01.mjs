// Runtime modules carry the original PNG bytes: the trusted Pages builder
// already packages JS modules for every branch, and the baseline never imports them.
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
for (const [dir,asset,module,tier="source"] of [['preview-01','outdoor-backplate','plate'],['preview-01','hosta-east','plant'],['drafts','hosta-east-reference-pass','plant-ref'],['furniture-trial-01','patio-table','table'],['furniture-trial-01','patio-chair-west','chair-west'],['furniture-trial-01','patio-chair-east','chair-east'],...['oak-trunk','oak-spray','oak-leaf','hosta-leaf'].map(key=>['wind-trial-01',key,key]),...['pad-veined','petal-star'].map(key=>['lilies-reference-01',key,key,'export']),...['pink-lily','round-pad','shore-reed','shore-daisies'].map(key=>['shoreline-trial-01',key,key]),...['outdoor-no-far-trees','far-tree-a','far-tree-b'].map(key=>['far-woodland-01',key,key]),...['far-warm-low','far-cool-tall','far-amber-loma'].map(key=>['far-woodland-02',key,key]),...['garden-pink','garden-pink-bank','garden-pink-tail','garden-gold','garden-gold-west','garden-gold-rim','garden-cosmos','garden-single-cosmos','fence-ivy','patio-table-rustic','patio-seat-rustic','garden-daisy','garden-daisy-front','garden-daisy-middle','garden-leaf','blue-hydrangea','lupin','window-flower','right-trunk','right-leaves','edge-plant','edge-oak-understory','edge-corner-groundcover','fence-coral-understory','fence-star-understory','oak-fork-west-large','oak-edge-east-large'].map(key=>['registered-outdoors-01',key,key,'export']),...['oak-trunk-redrawn','right-trunk-redrawn','right-trunk-forked'].map(key=>['trunk-redraw-01',key,key,'export']),...['edge-left-thicket-redrawn','edge-right-thicket-redrawn'].map(key=>['understory-redraw-01',key,key,'export']),...['oak-trunk-registered','oak-spray-left','oak-spray-right','oak-leaf-registered'].map(key=>['wind-trial-02',key,key])]){
 const input=new URL('./'+tier+'/'+dir+'/'+asset+'.png',import.meta.url);
 const output=new URL('../../rpg/target-batch-01-'+module+'.js',import.meta.url);
 const line="export const source = 'data:image/png;base64,"+fs.readFileSync(input).toString('base64')+"';\n";
 if(process.argv.includes('--check')){
  if(fs.readFileSync(output,'utf8')!==line)throw Error('Stale source module: '+fileURLToPath(output));
 }else fs.writeFileSync(output,line);
}
