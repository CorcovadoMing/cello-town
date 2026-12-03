// Runtime modules carry the original PNG bytes: the trusted Pages builder
// already packages JS modules for every branch, and the baseline never imports them.
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {cropPng,decodePng,encodePng} from './scene-png.mjs';
// At runtime the far-tree atlas already crops on this alpha threshold.
// Retain four source pixels beyond it for resampling; never lower resolution.
const losslessRefilter=new Set(['plate','outdoor-no-far-trees']);
const maskOakMargins=new Set(['oak-leaf-registered','oak-fork-west-large']);
function maskUntappedOakMargin(bytes){
 const spec=decodePng(bytes),{width,height,bpp,pixels}=spec;
 if(bpp!==4)throw Error('Oak sprite must carry alpha');
 let l=width,t=height,r=-1,b=-1;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(pixels[(y*width+x)*4+3]>=104){
  l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);
 }
 if(r<l)throw Error('Oak sprite has no visible silhouette');
 // The runtime samples the alpha-104 bounds plus three pixels. Keep an
 // eight-pixel margin for filtering, and retain the original texture size
 // and coordinates: physically cropping it changes GPU sampling precision.
 l=Math.max(0,l-8);t=Math.max(0,t-8);r=Math.min(width,r+9);b=Math.min(height,b+9);
 for(let y=0;y<height;y++){
  const offset=y*width*4,end=offset+width*4;
  if(y<t||y>=b)pixels.fill(0,offset,end);
  else{pixels.fill(0,offset,offset+l*4);pixels.fill(0,offset+r*4,end);}
 }
 return encodePng(spec,bytes,{adaptive:true});
}
const publishBounds=new Set(['garden-daisy-front','oak-spray-left','oak-spray-right','oak-leaf-registered','oak-fork-west-large','far-tree-a','far-tree-b','far-warm-low','far-cool-tall','far-amber-loma']);
function spriteBounds(bytes){
 const {width,height,bpp,pixels}=decodePng(bytes);
 if(bpp!==4)throw Error('Canopy artwork must carry alpha');
 let l=width,t=height,r=-1,b=-1;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(pixels[(y*width+x)*4+3]>=104){
  l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);
 }
 if(r<l)throw Error('Canopy artwork has no visible silhouette');
 return [width,height,l,t,r,b];
}
const compactFar=new Set(['far-cool-tall','far-amber-loma','far-tree-a']);
function compactFarTree(bytes){
 const {width,height,bpp,pixels}=decodePng(bytes);
 if(bpp!==4)throw Error('Canopy artwork must carry alpha');
 let l=width,t=height,r=-1,b=-1;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(pixels[(y*width+x)*4+3]>=104){
  l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
 }
 if(r<l)throw Error('Canopy artwork has no visible silhouette');
 l=Math.max(0,l-4);t=Math.max(0,t-4);r=Math.min(width-1,r+4);b=Math.min(height-1,b+4);
 return cropPng(bytes,{sx:l,sy:t,w:r-l+1,h:b-t+1},{adaptive:true});
}
for (const [dir,asset,module,tier="source"] of [...['garden-south-lawn-taper-native','shore-lower-fan-seed-stem-native','cottage-east-approach-turf-transition-native','fence-west-void-native-depth','cottage-hydrangea-rear-native-shrub','garden-upper-pink-rooted-pair-native','garden-upper-pink-whole-flower-native','garden-pink-front-aligned','garden-gold-east-whole-lower-blade-native','garden-gold-east-whole-rooted-cosmos-native','right-oak-window-side-whole-hooked-leaf-native','left-oak-west-low-whole-pendant-spray-native','left-oak-east-crown-whole-pale-lower-leaf-native','left-oak-east-crown-whole-drooping-leaf-native','left-oak-east-crown-whole-folded-leaf-native','left-oak-diagonal-continuous-wood-member-native','right-oak-foremost-whole-sunlit-leaf-native','garden-white-arc-east-complete-daisy-native','shore-west-trail-fan-leaves-native','shore-west-white-twin-stems-native','garden-front-pink-petal-continuity-native','garden-east-cosmos-paired-crowns-native','garden-gold-front-aligned','garden-soil-aligned','garden-stones-aligned','cottage-window-aligned','cottage-white-west-stone-native','cottage-barrel-rear-climbing-leaves-native','cottage-white-basal-overleaf-native','cottage-white-rear-stem-native','cottage-hydrangea-foot-stone-native','cottage-blue-hydrangea-interleaf-native','cottage-lupin-rear-olive-native','cottage-lupin-gap-shadow-native','right-oak-rear-shrub-native','left-oak-root-teal-leaves-native','left-oak-root-cleft-backing-native','west-understory-woody-fork-backing-native','left-oak-root-contact-native','left-oak-root-sunlit-knot-native','left-oak-root-teal-tips-native','garden-daisy-west-pair-native','fence-west-rail-descending-leaf-native','fence-front-rail-sprig-native','fence-west-post-upper-vine-spray-native','fence-center-west-weathered-upright-native','cottage-chimney-lower-ochre-tile-native','cottage-west-second-barrel-tile-face-native','cottage-west-ridge-first-endcap-lip-native','cottage-west-crest-second-rounded-tile-native','cottage-gable-east-terminal-tile-wear-native','cottage-eave-rim-native','cottage-chimney-foot-stone-seat-native','cottage-chimney-masonry-native','cottage-ridge-leaf-spray-native','cottage-east-chimney-hooked-sprig-native','cottage-east-hanging-leaf-native','cottage-roof-west-foliage-native','cottage-west-tile-exterior-flecks-native','cottage-north-roof-matte-native','cottage-east-roof-wear-native','cottage-gable-cap-wear-native','fence-west-rear-continuous-leaf-native','fence-west-opening-inner-contact-native','fence-west-woodland-backing-native','fence-east-opening-pale-slab-native','fence-east-foot-shadow-native','fence-east-terminal-planting-depth-native','cottage-barrel-hoop-wear-native','shore-fan-bank-earth-native','shore-fan-shallow-water-native','shore-fan-foot-rock-native','shore-upper-sedge-wedge-native','right-oak-verge-sedge-native','right-oak-root-narrowleaf-native','right-oak-rear-shadowed-stone-native','right-oak-sedge-foot-contact-native','cottage-window-planter-dark-recess-native','cottage-lower-vine-stone-recess-native','cottage-masonry-vine-lower-stem-native','cottage-lower-lantern-ivy-native','cottage-window-pot-clay-face-native','hosta-east-underfold-basal-leaf-native','hosta-eastern-blades-recess-native','cottage-gable-east-infill-stone-native','garden-lower-east-understory-shoot-native','fence-far-west-window-depth-native','cottage-chimney-rounded-cap-native','shore-near-boulder-chipped-face-native','meadow-ivory-blooms-rear-fork-native','shore-west-upper-whole-path-arch-native','shore-west-fan-arching-blade-native','cottage-far-woodland-cool-openings-native','cottage-far-woodland-trunk-fork-native','cottage-central-barrel-weathering-native','right-oak-bench-side-pendant-leaf-native','cottage-far-trunk-upper-leaf-sprays-native','cottage-wall-ivory-shrub-backing-native','cottage-wall-ivory-shrub-shoots-native','oak-west-root-rounded-toes-native','oak-west-root-contact-broadleaf-native','garden-gold-mound-root-shade-native','garden-gold-mound-basal-leaf-apron-native','cottage-ivory-shrub-basal-olive-fan-native','pond-raised-east-lily-stem-native','pond-lower-east-pad-water-contact-native','pond-lily-east-background-current-native','pond-bronze-pad-underlip-contact-native','pond-mid-east-lily-broad-lamina-native','pond-upper-two-lily-depth-native','cottage-roof-rear-woodland-depth-native','cottage-roof-rear-mid-canopy-native','cottage-west-wing-dark-grove-base-native','cottage-west-wing-olive-branch-plane-native','clearing-far-crossing-woodland-native','clearing-far-distinct-sunlit-sprays-native','cottage-ridge-west-chimney-olive-cluster-native','cottage-east-eave-woodland-fork-native','cottage-east-eave-lower-woodland-link-native','fence-central-foot-lobed-fern-native','right-oak-root-lawn-fringe-native','garden-white-arc-soil-recess-native','garden-west-mulch-grass-overlap-native','garden-west-stone-grass-native','cottage-west-roof-gap-deep-woodland-native','cottage-west-roof-gap-mid-olive-native','cottage-east-eave-mid-canopy-shadow-native','cottage-east-eave-mid-canopy-lobes-native','cottage-northwest-grove-recess-native','cottage-northwest-grove-facing-leaves-native','cottage-west-grove-canopy-pocket-native','cottage-west-grove-angled-leaves-native','cottage-west-grove-pendants-underleaf-native','clearing-coral-behind-broadleaf-native','cottage-west-woodland-middle-droop-native','cottage-west-grove-diagonal-canopy-spray-native','cottage-west-fork-ochre-leaf-spray-native','cottage-west-high-olive-branch-native','central-far-teal-hanging-crown-native','cottage-fence-golden-shrub-side-branch-native','cottageside-far-gold-shoot-native','cottage-bench-wood-native','cottage-window-right-whole-shutter-native','cottage-window-left-shutter-weathering-native','cottage-sill-left-block-face-native','cottage-sill-second-block-joint-native','cottage-window-mortar-native','cottage-west-timber-assembly-native','west-cottage-far-holes-depth-native','west-cottage-far-holes-canopy-native','cottage-left-masonry-courses-native','cottage-window-lintel-native','cottage-attic-window-native','cottage-walkway-front-chip-native','cottage-porch-stone-native','right-oak-rear-rail-native','cottage-wall-vine-native','cottage-hydrangea-pink-native','cottage-barrel-aligned','oak-trunk-native-visible','right-oak-native-bark','right-oak-native-canopy','garden-lower-right-broadleaf-native','oak-left-understory-native','oak-west-crown-native','oak-west-upper-lip-native','oak-east-crown-native','oak-upper-boughs-native','oak-fork-shadow-leaves-native','oak-pendant-tips-native','far-woodland-white-gap-native','oak-fork-backing-native','cottage-door-recess-native','cottage-door-arch-ring-native','cottage-arch-room-generated','cottage-recess-rug-native','cottage-door-ajar-native','cottage-lantern-native','cottage-lantern-wall-native','far-fence-coral-shrub-native','far-fence-teal-shrub-native','far-fence-cool-underleaf-native','fence-center-understory-native','far-fence-upper-leaf-native','oak-north-path-broken-turf-edge-native','south-central-path-meadow-fringe-native','cottage-bench-east-rear-contact-native','cottage-pink-border-round-cap-native','courtyard-west-step-slate-toe-native','cottage-pink-border-rock-overlap-grass-native','cottage-east-attic-crossbeam-weathered-span-native','cottage-east-gable-mortised-support-native','fence-west-middle-fern-recess-native','fence-west-middle-fern-fronds-native','east-bench-landing-edge-grass-native','east-bench-walkway-fine-turf-native','garden-west-arc-meadow-contact-native','cottage-east-clay-middle-weathered-edge-native','cottage-east-terminal-tile-mouths-native','cottage-east-eave-fascia-return-native','sunny-path-fringe-native','foreground-path-west-clover-fan-native','foreground-trail-west-embedded-whole-slab-native','foreground-path-earth-native','cottage-path-edge-stone-group-native','cottage-approach-embedded-stone-contact-native','cottage-approach-earth-native','oak-path-shade-seam-native','shore-middle-rock-native','shore-front-fan-broad-blade-native','shore-daisy-shoulder-stone-native','shore-upper-recessed-rock-face-native','shore-path-lower-embedded-stone-native','shore-upper-daisy-shadowed-keystone-native','shore-daisy-upper-stone-face-native','shore-daisy-rear-anchor-native','cottage-white-root-contact-native','shore-daisy-lower-stone-face-native','shore-bend-main-stone-native','shore-foreground-companion-stone-native','shore-foreground-main-boulder-native','pond-oak-reflection-glints-native','pond-upper-rock-ripples-native','pond-bend-ripple-trace-native','pond-bend-contact-native','pond-north-moss-toe-native','pond-mid-shelf-light-native','pond-oak-reflection-shadow-native','pond-oak-reflection-sky-native','garden-outer-grass-native','garden-gold-grass-fringe-native','fence-main-wood-aligned','fence-east-terminal-occlusion-native','fence-east-terminal-wood-native','fence-mid-east-timber-native','fence-west-span-timber-native','fence-main-openings-aligned'].map(key=>['reference-match-01',key,key]),['reference-match-01','garden-daisy-aligned','garden-daisy-aligned'],['reference-match-01','oak-west-ground','oak-west-ground'],['reference-match-01','garden-cosmos-aligned','garden-cosmos-aligned'],['reference-match-01','garden-broadleaf-aligned','garden-broadleaf-aligned'],['reference-match-01','garden-heart-low-leaves-native','garden-heart-low-leaves-native'],['reference-match-01','lupin-aligned','lupin-aligned'],['reference-match-01','white-aligned','white-aligned'],['reference-match-01','blue-hydrangea-aligned','blue-hydrangea-aligned'],['preview-01','outdoor-backplate','plate'],['preview-01','hosta-east','plant'],['drafts','hosta-east-reference-pass','plant-ref'],['furniture-trial-01','patio-table','table'],['furniture-trial-01','patio-chair-west','chair-west'],['furniture-trial-01','patio-chair-east','chair-east'],...['oak-trunk','oak-spray','oak-leaf','hosta-leaf'].map(key=>['wind-trial-01',key,key]),...['pad-veined','petal-star'].map(key=>['lilies-reference-01',key,key,'export']),...['pink-lily','round-pad','shore-reed','shore-daisies'].map(key=>['shoreline-trial-01',key,key]),...['outdoor-no-far-trees','far-tree-a','far-tree-b'].map(key=>['far-woodland-01',key,key]),...['far-warm-low','far-cool-tall','far-amber-loma'].map(key=>['far-woodland-02',key,key]),...['garden-pink','garden-pink-bank','garden-pink-tail','garden-gold','garden-gold-west','garden-gold-rim','garden-cosmos','garden-single-cosmos','fence-ivy','patio-table-rustic','patio-seat-rustic','garden-daisy','garden-daisy-front','garden-daisy-middle','garden-leaf','blue-hydrangea','lupin','window-flower','right-trunk','right-leaves','edge-plant','edge-oak-understory','edge-corner-groundcover','fence-coral-understory','fence-star-understory','oak-fork-west-large','oak-edge-east-large'].map(key=>['registered-outdoors-01',key,key,'export']),...['oak-trunk-redrawn','right-trunk-redrawn','right-trunk-forked'].map(key=>['trunk-redraw-01',key,key,'export']),...['edge-left-thicket-redrawn','edge-right-thicket-redrawn'].map(key=>['understory-redraw-01',key,key,'export']),...['oak-trunk-registered','oak-spray-left','oak-spray-right','oak-leaf-registered'].map(key=>['wind-trial-02',key,key])]){
 const input=new URL('./'+tier+'/'+dir+'/'+asset+'.png',import.meta.url);
 const output=new URL('../../rpg/target-batch-01-'+module+'.js',import.meta.url);
 // Only the upper backing and far-right cutout reach the runtime composite.
 const bytes=fs.readFileSync(input);
 const original=module==='outdoor-no-far-trees'?cropPng(bytes,{sx:0,sy:0,w:1672,h:396}):compactFar.has(module)?compactFarTree(bytes):bytes;
 // Change only PNG scanline filtering and DEFLATE, never art or color profiles.
 const used=maskOakMargins.has(module)?maskUntappedOakMargin(original):
  losslessRefilter.has(module)?encodePng(decodePng(original),original,{adaptive:true}):original;
 const line="export const source = 'data:image/png;base64,"+used.toString('base64')+"';\n"+
  (publishBounds.has(module)?'export const alphaBox='+JSON.stringify(spriteBounds(used))+';\n':'');
 if(process.argv.includes('--check')){
  if(fs.readFileSync(output,'utf8')!==line)throw Error('Stale source module: '+fileURLToPath(output));
 }else fs.writeFileSync(output,line);
}

const hostaDir=new URL('./source/registered-hosta-01/',import.meta.url);
const leaves=JSON.parse(fs.readFileSync(new URL('manifest.json',hostaDir),'utf8'));
const assets=Object.fromEntries(leaves.map(({name})=>[name,'data:image/png;base64,'+fs.readFileSync(new URL(name+'.png',hostaDir)).toString('base64')]));
const hostaOutput=new URL('../../rpg/target-batch-01-hosta-registered.js',import.meta.url);
const hostaCode='export const assets=Object.freeze('+JSON.stringify(assets)+');\n'
 +'export const leaves=Object.freeze('+JSON.stringify(leaves)+');\n';
if(process.argv.includes('--check')){
 if(fs.readFileSync(hostaOutput,'utf8')!==hostaCode)throw Error('Stale source module: '+fileURLToPath(hostaOutput));
}else fs.writeFileSync(hostaOutput,hostaCode);

const forkDir=new URL('./source/registered-oak-fork-01/',import.meta.url);
const {parts,knockout}=JSON.parse(fs.readFileSync(new URL('oak-fork-native.json',forkDir),'utf8'));
const forkOutput=new URL('../../rpg/target-batch-01-oak-fork-native.js',import.meta.url);
const forkCode="export const source='data:image/png;base64,"+fs.readFileSync(new URL('oak-fork-native.png',forkDir)).toString('base64')+"';\n"
 +'export const parts='+JSON.stringify(parts)+';\n'
 +'export const knockout='+JSON.stringify(knockout)+';\n';
if(process.argv.includes('--check')){
 if(fs.readFileSync(forkOutput,'utf8')!==forkCode)throw Error('Stale source module: '+fileURLToPath(forkOutput));
}else fs.writeFileSync(forkOutput,forkCode);

const shoreDir=new URL('./source/registered-shore-01/',import.meta.url);
const shorePlacements=JSON.parse(fs.readFileSync(new URL('manifest.json',shoreDir),'utf8'));
const shoreArt=Object.fromEntries(shorePlacements.map(({name})=>[name,'data:image/png;base64,'+fs.readFileSync(new URL(name+'.png',shoreDir)).toString('base64')]));
const shoreRock={x:0,y:445,w:166,h:141};
const shoreOutput=new URL('../../rpg/target-batch-01-shore-registered.js',import.meta.url);
const shoreCode='export const artwork=Object.freeze('+JSON.stringify(shoreArt)+');\n'
 +'export const placements=Object.freeze('+JSON.stringify(shorePlacements)+');\n'
 +'export const bankRock=Object.freeze('+JSON.stringify(shoreRock)+');\n'
 +'export const bankRockSource='+JSON.stringify('data:image/png;base64,'+fs.readFileSync(new URL('shore-rock-upper-occlusion.png',shoreDir)).toString('base64'))+';\n';
if(process.argv.includes('--check')){
 if(fs.readFileSync(shoreOutput,'utf8')!==shoreCode)throw Error('Stale source module: '+fileURLToPath(shoreOutput));
}else fs.writeFileSync(shoreOutput,shoreCode);

const fenceDir=new URL('./source/registered-fence-01/',import.meta.url);
const vines=JSON.parse(fs.readFileSync(new URL('manifest.json',fenceDir),'utf8'));
const vineAssets=Object.fromEntries(vines.map(({name})=>[name,'data:image/png;base64,'+fs.readFileSync(new URL(name+'.png',fenceDir)).toString('base64')]));
const fenceOutput=new URL('../../rpg/target-batch-01-fence-registered.js',import.meta.url);
const fenceCode='export const artwork=Object.freeze('+JSON.stringify(vineAssets)+');\n'
 +'export const placements=Object.freeze('+JSON.stringify(vines)+');\n';
if(process.argv.includes('--check')){
 if(fs.readFileSync(fenceOutput,'utf8')!==fenceCode)throw Error('Stale source module: '+fileURLToPath(fenceOutput));
}else fs.writeFileSync(fenceOutput,fenceCode);

const lilyDir=new URL('./source/registered-lilies-01/',import.meta.url);
const lilyRows=JSON.parse(fs.readFileSync(new URL('pond-lilies-native.json',lilyDir),'utf8'));
const lilyOutput=new URL('../../rpg/target-batch-01-pond-lilies-native.js',import.meta.url);
const lilyCode="export const source='data:image/png;base64,"+fs.readFileSync(new URL('pond-lilies-native.png',lilyDir)).toString('base64')+"';\n"
 +'export const parts=Object.freeze('+JSON.stringify(lilyRows)+');\n';
if(process.argv.includes('--check')){
 if(fs.readFileSync(lilyOutput,'utf8')!==lilyCode)throw Error('Stale source module: '+fileURLToPath(lilyOutput));
}else fs.writeFileSync(lilyOutput,lilyCode);
