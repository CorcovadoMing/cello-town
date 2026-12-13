import {sceneGround} from './target-ground-choice.js?v=471-ground-redraw';
import {loadPackedTownArt} from './target-outdoor-pack.js?v=746c7644e87897e6';
import {benchWood,benchWoodForeground} from './target-bench.js?v=266-partial-sit';
import {makeNativeHostaRig} from './target-batch-hosta-native.js';
import {makeBatchGarden,registeredGardenCrop} from './target-batch-garden.js?v=538-rooted-leaf';
import {makeCottageFlowers} from './target-batch-cottage-flowers.js?v=430-cottage-rear-shrub';
import {makeEdgeGrove} from './target-batch-edge-grove.js?v=window-side-whole-hooked-leaf';
import {makeBatchSun} from './target-batch-sun.js?v=469-left-oak';
import {makeFarBackground} from './target-batch-far.js?v=471-ground-redraw';
import {makeBatchLilies} from './target-batch-lilies.js?v=278-upper-depth';
import {makeBatchShore,legacyShorePatches} from './target-batch-shore.js?v=437-planted-pond-stem';
import {makeBatchOak} from './target-batch-oak.js?v=469-left-oak';
import {bindPatioArtwork,generatedPatioParts,previewPatioLayout} from './target-patio.js?v=536-patio-contact';
import {bakePatioStool} from './target-patio-seat-projection.js?v=483-raised-stools';
// This experiment uses two independent source images. It never snips the
// foreground from the background or touches the baseline renderer's buffers.
export async function loadArtBatch(image,variant="ref-pass",showWoodland=true,onBaseReady,{sun=true}={}){
 const decode=async promise=>image((await promise).source);
 const packedDecode=async (name,fallback)=>image((await loadPackedTownArt(name,fallback)).source);
 const decodeFar=async promise=>{const m=await promise;return {image:await image(m.source),bounds:m.alphaBox};};
 // The independent image groups start together; the scene is still committed
 // only after the complete required group has decoded successfully.
 const base=Promise.all([
  decode(import('./target-batch-01-plate.js?v=400-plate-rgb')),variant==='low'?
   decode(import('./target-batch-01-plant.js')):null
 ]).then(result=>{onBaseReady?.();return result;});
 const nativeHosta=variant==='low'?Promise.resolve([]):import('./target-batch-01-hosta-registered.js?v=195-heart').then(async({assets,leaves})=>Promise.all(leaves.map(async leaf=>({...leaf,image:await image(assets[leaf.name])}))));
 // The backdrop is shared; the five animated tree atlases are only
 // sampled by makeFarRaster when the separate woodland layer is enabled.
 const cleanWoodland=decode(import('./target-batch-01-outdoor-no-far-trees.js?v=248-backing-png'));
 const woods=Promise.all([cleanWoodland,...(showWoodland?[
  decodeFar(import('./target-batch-01-far-tree-a.js?v=251-native-bounds')),
  decodeFar(import('./target-batch-01-far-tree-b.js?v=251-native-bounds')),
  decodeFar(import('./target-batch-01-far-warm-low.js?v=251-native-bounds')),
  decodeFar(import('./target-batch-01-far-cool-tall.js?v=251-native-bounds')),
  decodeFar(import('./target-batch-01-far-amber-loma.js?v=251-native-bounds'))
 ]:[])]);

 const westFarPocketJob=showWoodland?decode(import('./target-batch-01-west-far-woodland-pocket-native.js?v=446-west-woodland-depth')).catch(()=>null):null;
 const embeddedBenchSlateJob=decode(import('./target-batch-01-embedded-bench-slate.js?v=451-embedded-bench-slate')).catch(()=>null);
 const benchRightVergeJob=decode(import('./target-batch-01-bench-right-turf-native.js?v=450-native-bench-turf')).catch(()=>null);
 const nativeForkJob=import('./target-batch-01-oak-fork-native.js').then(async ({source,parts,knockout})=>({image:await image(source),parts,knockout}));
 const nativeWestCrownJob=packedDecode('target-batch-01-oak-west-crown-native.js?v=289-opaque-leaf-blades',()=>import('./target-batch-01-oak-west-crown-native.js?v=289-opaque-leaf-blades'));
 const westLowPendantSprayJob=packedDecode('target-batch-01-left-oak-west-low-whole-pendant-spray-native.js',()=>import('./target-batch-01-left-oak-west-low-whole-pendant-spray-native.js'));
 const leftWholePaleLowerLeafJob=decode(import('./target-batch-01-left-oak-east-crown-whole-pale-lower-leaf-native.js'));
 const leftWholeDroopingLeafJob=decode(import('./target-batch-01-left-oak-east-crown-whole-drooping-leaf-native.js'));
 const leftWholeFoldedLeafJob=decode(import('./target-batch-01-left-oak-east-crown-whole-folded-leaf-native.js'));
 const nativeEastCrownJob=packedDecode('target-batch-01-oak-east-crown-native.js?v=2',()=>import('./target-batch-01-oak-east-crown-native.js?v=2'));
 const nativeUpperBoughsJob=packedDecode('target-batch-01-oak-upper-boughs-native.js?v=oak-apertures',()=>import('./target-batch-01-oak-upper-boughs-native.js?v=oak-apertures'));
 const forkShadeJob=packedDecode('target-batch-01-oak-fork-shadow-leaves-native.js',()=>import('./target-batch-01-oak-fork-shadow-leaves-native.js'));
 const leftDiagonalBranchJob=decode(import('./target-batch-01-left-oak-diagonal-continuous-wood-member-native.js'));
 const oakWestLipJob=packedDecode('target-batch-01-oak-west-upper-lip-native.js',()=>import('./target-batch-01-oak-west-upper-lip-native.js'));
 const oakTipsJob=packedDecode('target-batch-01-oak-pendant-tips-native.js',()=>import('./target-batch-01-oak-pendant-tips-native.js'));
 const oakJob=Promise.all([
  import('./target-batch-01-oak-trunk-native-visible.js'),import('./target-batch-01-oak-spray-left.js?v=254-oak-bounds'),
  import('./target-batch-01-oak-spray-right.js?v=254-oak-bounds'),import('./target-batch-01-oak-leaf-registered.js?v=254-oak-bounds'),import('./target-batch-01-oak-fork-west-large.js?v=254-oak-bounds')
 ]).then(all=>Promise.all(all.map(async value=>({image:await image(value.source),bounds:value.alphaBox}))));
 const pond=Promise.all([
  decode(import('./target-batch-01-shore-middle-rock-native.js?v=385-round-west-stone-cap')),
  decode(import('./target-batch-01-shore-upper-sedge-wedge-native.js')),decode(import('./target-batch-01-shore-west-white-twin-stems-native.js')),decode(import('./target-batch-01-shore-west-trail-fan-leaves-native.js')),
  decode(import('./target-batch-01-shore-front-fan-broad-blade-native.js?v=secondary-fan')),
  decode(import('./target-batch-01-shore-daisy-shoulder-stone-native.js')),
  decode(import('./target-batch-01-shore-upper-recessed-rock-face-native.js')),
  decode(import('./target-batch-01-shore-path-lower-embedded-stone-native.js')),
  decode(import('./target-batch-01-shore-upper-daisy-shadowed-keystone-native.js')),
  decode(import('./target-batch-01-shore-daisy-upper-stone-face-native.js')),
  decode(import('./target-batch-01-shore-daisy-lower-stone-face-native.js')),
  decode(import('./target-batch-01-shore-bend-main-stone-native.js')),
  decode(import('./target-batch-01-shore-foreground-companion-stone-native.js')),
  decode(import('./target-batch-01-shore-foreground-main-boulder-native.js')),
  import('./target-batch-01-pond-lilies-native.js?v=277-petal-matte').then(async({source,parts})=>({image:await image(source),parts})),
  import('./target-batch-01-shore-registered.js?v=425-west-pond-sedge').then(async({artwork,placements,bankRock,bankRockSource})=>{
   const legacy=new Set(legacyShorePatches(placements).map(p=>p.kind));
   const [plants,bankImage,reed,flowers]=await Promise.all([
    Promise.all(placements.map(async placement=>({...placement,image:await image(artwork[placement.name])}))),
    image(bankRockSource),
    legacy.has('reed')?decode(import('./target-batch-01-shore-reed.js')):undefined,
    legacy.has('flowers')?decode(import('./target-batch-01-shore-daisies.js')):undefined
   ]);
   return {plants,rock:{...bankRock,image:bankImage},reed,flowers};
  })
 ]);
 const bedUpperPinkPairJob=packedDecode('target-batch-01-garden-upper-pink-rooted-pair-native.js',()=>import('./target-batch-01-garden-upper-pink-rooted-pair-native.js'));
 const bedWholeUpperPinkJob=packedDecode('target-batch-01-garden-upper-pink-whole-flower-native.js',()=>import('./target-batch-01-garden-upper-pink-whole-flower-native.js'));
 const outdoors=Promise.all([
  decode(import('./target-batch-01-garden-daisy.js')),decode(import('./target-batch-01-garden-leaf.js')),decode(import('./target-batch-01-garden-cosmos-aligned.js?v=364-cosmos-midleaf')),decode(import('./target-batch-01-garden-broadleaf-aligned.js')),decode(import('./target-batch-01-garden-daisy-aligned.js?v=242-root-leaves')),decode(import('./target-batch-01-garden-white-arc-east-complete-daisy-native.js')),decode(import('./target-batch-01-garden-gold-front-aligned.js?v=191-petals')),decode(import('./target-batch-01-garden-gold-east-whole-rooted-cosmos-native.js')),decode(import('./target-batch-01-garden-gold-east-whole-lower-blade-native.js')),bedWholeUpperPinkJob,bedUpperPinkPairJob,decode(import('./target-batch-01-garden-pink-front-aligned.js?v=441-east-whole-cosmos')),
  decode(import('./target-batch-01-garden-east-cosmos-paired-crowns-native.js')),decode(import('./target-batch-01-garden-front-pink-petal-continuity-native.js')),decode(import('./target-batch-01-garden-soil-aligned.js?v=429-west-soil-edge')),decode(import('./target-batch-01-garden-stones-aligned.js')),
  decode(import('./target-batch-01-blue-hydrangea-aligned.js')),decode(import('./target-batch-01-lupin-aligned.js?v=196-florets')),
  decode(import('./target-batch-01-cottage-window-aligned.js')),decode(import('./target-batch-01-cottage-wall-vine-native.js?v=290-blossoms')),decode(import('./target-batch-01-cottage-barrel-aligned.js?v=207-barrel')),decode(import('./target-batch-01-white-aligned.js?v=189-foliage')),decode(import('./target-batch-01-right-oak-native-bark.js')),decode(import('./target-batch-01-right-oak-native-canopy.js?v=432-hand-cut-oak-branch')),decode(import('./target-batch-01-right-oak-foremost-whole-sunlit-leaf-native.js')),decode(import('./target-batch-01-right-oak-window-side-whole-hooked-leaf-native.js')),
  // Required native fence fern replaces the old corner groundcover pin.
  decode(import('./target-batch-01-edge-oak-understory.js')),decodeFar(import('./target-batch-01-garden-daisy-front.js?v=260-native-bounds')),decode(import('./target-batch-01-oak-left-understory-native.js?v=209-spires')),decode(import('./target-batch-01-oak-left-purple-spires-native.js?v=443-lupines-canvas-fps')),decode(import('./target-batch-01-garden-lower-right-broadleaf-native.js?v=inner-teal-lamina')),decode(import('./target-batch-01-cottage-hydrangea-pink-native.js?v=362-pink-se-neutral-reflection')),
 ]);
 const hostaBasalLeafJob=packedDecode('target-batch-01-hosta-east-underfold-basal-leaf-native.js',()=>import('./target-batch-01-hosta-east-underfold-basal-leaf-native.js'));
 const gardenHeartLowJob=packedDecode('target-batch-01-garden-heart-low-leaves-native.js',()=>import('./target-batch-01-garden-heart-low-leaves-native.js'));
 const porchStoneJob=packedDecode('target-batch-01-cottage-porch-stone-native.js',()=>import('./target-batch-01-cottage-porch-stone-native.js'));
 const atticWindowJob=packedDecode('target-batch-01-cottage-attic-window-native.js',()=>import('./target-batch-01-cottage-attic-window-native.js'));
 const windowLintelJob=packedDecode('target-batch-01-cottage-window-lintel-native.js',()=>import('./target-batch-01-cottage-window-lintel-native.js'));
 const leftMasonryCoursesJob=packedDecode('target-batch-01-cottage-left-masonry-courses-native.js',()=>import('./target-batch-01-cottage-left-masonry-courses-native.js'));
 const windowSillSecondBlockJob=packedDecode('target-batch-01-cottage-sill-second-block-joint-native.js',()=>import('./target-batch-01-cottage-sill-second-block-joint-native.js'));
 const windowRightShutterJob=packedDecode('target-batch-01-cottage-window-right-whole-shutter-native.js',()=>import('./target-batch-01-cottage-window-right-whole-shutter-native.js'));
 const windowLeftShutterWearJob=packedDecode('target-batch-01-cottage-window-left-shutter-weathering-native.js',()=>import('./target-batch-01-cottage-window-left-shutter-weathering-native.js'));
 const windowSillLeftBlockJob=packedDecode('target-batch-01-cottage-sill-left-block-face-native.js',()=>import('./target-batch-01-cottage-sill-left-block-face-native.js'));
 const windowMortarJob=packedDecode('target-batch-01-cottage-window-mortar-native.js',()=>import('./target-batch-01-cottage-window-mortar-native.js'));
 const walkwayFrontChipJob=packedDecode('target-batch-01-cottage-walkway-front-chip-native.js',()=>import('./target-batch-01-cottage-walkway-front-chip-native.js'));
 const cottageBenchEastRearContactJob=packedDecode('target-batch-01-cottage-bench-east-rear-contact-native.js',()=>import('./target-batch-01-cottage-bench-east-rear-contact-native.js'));
 const cottageBenchStoneJob=packedDecode('target-batch-01-cottage-bench-embedded-stone-native.js',()=>import('./target-batch-01-cottage-bench-embedded-stone-native.js'));
 const cottageBenchJob=packedDecode('target-batch-01-cottage-bench-wood-native.js',()=>import('./target-batch-01-cottage-bench-wood-native.js'));
 const whiteArcSoilRecessJob=packedDecode('target-batch-01-garden-white-arc-soil-recess-native.js',()=>import('./target-batch-01-garden-white-arc-soil-recess-native.js'));
 const westMulchGrassJob=packedDecode('target-batch-01-garden-west-mulch-grass-overlap-native.js',()=>import('./target-batch-01-garden-west-mulch-grass-overlap-native.js'));
 const westStoneGrassJob=packedDecode('target-batch-01-garden-west-stone-grass-native.js',()=>import('./target-batch-01-garden-west-stone-grass-native.js'));
 const rightRootRearStoneJob=packedDecode('target-batch-01-right-oak-rear-shadowed-stone-native.js',()=>import('./target-batch-01-right-oak-rear-shadowed-stone-native.js'));
 const rightSedgeContactJob=packedDecode('target-batch-01-right-oak-sedge-foot-contact-native.js',()=>import('./target-batch-01-right-oak-sedge-foot-contact-native.js'));
 const windowRecessJob=packedDecode('target-batch-01-cottage-window-planter-dark-recess-native.js',()=>import('./target-batch-01-cottage-window-planter-dark-recess-native.js'));
 const lowerVineStemJob=decode(import('./target-batch-01-cottage-masonry-vine-lower-stem-native.js'));
 const lowerVineStoneJob=packedDecode('target-batch-01-cottage-lower-vine-stone-recess-native.js',()=>import('./target-batch-01-cottage-lower-vine-stone-recess-native.js'));
 const lowerLanternIvyJob=packedDecode('target-batch-01-cottage-lower-lantern-ivy-native.js',()=>import('./target-batch-01-cottage-lower-lantern-ivy-native.js'));
 const windowPotClayJob=packedDecode('target-batch-01-cottage-window-pot-clay-face-native.js',()=>import('./target-batch-01-cottage-window-pot-clay-face-native.js'));
 const hostaEastRecessJob=packedDecode('target-batch-01-hosta-eastern-blades-recess-native.js',()=>import('./target-batch-01-hosta-eastern-blades-recess-native.js'));
 const gableEastInfillJob=packedDecode('target-batch-01-cottage-gable-east-infill-stone-native.js',()=>import('./target-batch-01-cottage-gable-east-infill-stone-native.js'));
 const lowerEastShootJob=packedDecode('target-batch-01-garden-lower-east-understory-shoot-native.js',()=>import('./target-batch-01-garden-lower-east-understory-shoot-native.js'));
 const fenceFirstBayDepthJob=packedDecode('target-batch-01-fence-far-west-window-depth-native.js',()=>import('./target-batch-01-fence-far-west-window-depth-native.js'));
 const chimneyCapJob=packedDecode('target-batch-01-cottage-chimney-rounded-cap-native.js',()=>import('./target-batch-01-cottage-chimney-rounded-cap-native.js'));
 const lowerFanSeedJob=decode(import('./target-batch-01-shore-lower-fan-seed-stem-native.js?v=437-planted-pond-stem')).catch(()=>null);
 const shoreChippedFaceJob=packedDecode('target-batch-01-shore-near-boulder-chipped-face-native.js',()=>import('./target-batch-01-shore-near-boulder-chipped-face-native.js'));
 const meadowRearForkJob=packedDecode('target-batch-01-meadow-ivory-blooms-rear-fork-native.js',()=>import('./target-batch-01-meadow-ivory-blooms-rear-fork-native.js'));
 const westUpperPathArchJob=packedDecode('target-batch-01-shore-west-upper-whole-path-arch-native.js',()=>import('./target-batch-01-shore-west-upper-whole-path-arch-native.js'));
 const westFanArchBladeJob=packedDecode('target-batch-01-shore-west-fan-arching-blade-native.js',()=>import('./target-batch-01-shore-west-fan-arching-blade-native.js'));
 const westCottageCoolOpeningsJob=packedDecode('target-batch-01-cottage-far-woodland-cool-openings-native.js',()=>import('./target-batch-01-cottage-far-woodland-cool-openings-native.js'));
 const westCottageFarTrunkJob=packedDecode('target-batch-01-cottage-far-woodland-trunk-fork-native.js?v=271-full-fork',()=>import('./target-batch-01-cottage-far-woodland-trunk-fork-native.js?v=271-full-fork'));
 const centralBarrelWearJob=packedDecode('target-batch-01-cottage-central-barrel-weathering-native.js',()=>import('./target-batch-01-cottage-central-barrel-weathering-native.js'));
 const benchSidePendantJob=packedDecode('target-batch-01-right-oak-bench-side-pendant-leaf-native.js',()=>import('./target-batch-01-right-oak-bench-side-pendant-leaf-native.js'));
 const upperTrunkLeafSpraysJob=packedDecode('target-batch-01-cottage-far-trunk-upper-leaf-sprays-native.js',()=>import('./target-batch-01-cottage-far-trunk-upper-leaf-sprays-native.js'));
 const ivoryWallBackingJob=packedDecode('target-batch-01-cottage-wall-ivory-shrub-backing-native.js?v=376-olive-cat',()=>import('./target-batch-01-cottage-wall-ivory-shrub-backing-native.js?v=376-olive-cat'));
 const ivoryWallShootsJob=packedDecode('target-batch-01-cottage-wall-ivory-shrub-shoots-native.js',()=>import('./target-batch-01-cottage-wall-ivory-shrub-shoots-native.js'));
 const westRootToesJob=packedDecode('target-batch-01-oak-west-root-rounded-toes-native.js',()=>import('./target-batch-01-oak-west-root-rounded-toes-native.js'));
 const westRootContactLobesJob=packedDecode('target-batch-01-oak-west-root-contact-broadleaf-native.js',()=>import('./target-batch-01-oak-west-root-contact-broadleaf-native.js'));
 const goldMoundBaseJob=packedDecode('target-batch-01-garden-gold-mound-root-shade-native.js',()=>import('./target-batch-01-garden-gold-mound-root-shade-native.js'));
 const goldMoundApronJob=packedDecode('target-batch-01-garden-gold-mound-basal-leaf-apron-native.js',()=>import('./target-batch-01-garden-gold-mound-basal-leaf-apron-native.js'));
 const ivoryBasalFanJob=packedDecode('target-batch-01-cottage-ivory-shrub-basal-olive-fan-native.js',()=>import('./target-batch-01-cottage-ivory-shrub-basal-olive-fan-native.js'));
 const eastLilyStemJob=packedDecode('target-batch-01-pond-raised-east-lily-stem-native.js',()=>import('./target-batch-01-pond-raised-east-lily-stem-native.js'));
 const lowerEastWaterContactJob=packedDecode('target-batch-01-pond-lower-east-pad-water-contact-native.js',()=>import('./target-batch-01-pond-lower-east-pad-water-contact-native.js'));
 const padLocalCurrentJob=packedDecode('target-batch-01-pond-lily-east-background-current-native.js',()=>import('./target-batch-01-pond-lily-east-background-current-native.js'));
 const bronzePadLipJob=packedDecode('target-batch-01-pond-bronze-pad-underlip-contact-native.js',()=>import('./target-batch-01-pond-bronze-pad-underlip-contact-native.js'));
 const midEastBroadLaminaJob=packedDecode('target-batch-01-pond-mid-east-lily-broad-lamina-native.js',()=>import('./target-batch-01-pond-mid-east-lily-broad-lamina-native.js'));
 const upperLilyDepthJob=packedDecode('target-batch-01-pond-upper-two-lily-depth-native.js',()=>import('./target-batch-01-pond-upper-two-lily-depth-native.js'));
 const roofWoodlandDepthJob=packedDecode('target-batch-01-cottage-roof-rear-woodland-depth-native.js?v=398-east-roof-three-rims',()=>import('./target-batch-01-cottage-roof-rear-woodland-depth-native.js?v=398-east-roof-three-rims'));
 const roofWoodlandMidJob=packedDecode('target-batch-01-cottage-roof-rear-mid-canopy-native.js?v=chimney-mid-blades',()=>import('./target-batch-01-cottage-roof-rear-mid-canopy-native.js?v=chimney-mid-blades'));
 const westWingDarkGroveJob=packedDecode('target-batch-01-cottage-west-wing-dark-grove-base-native.js',()=>import('./target-batch-01-cottage-west-wing-dark-grove-base-native.js'));
 const westWingOlivePlaneJob=packedDecode('target-batch-01-cottage-west-wing-olive-branch-plane-native.js',()=>import('./target-batch-01-cottage-west-wing-olive-branch-plane-native.js'));
 const ridgeWestOliveClusterJob=packedDecode('target-batch-01-cottage-ridge-west-chimney-olive-cluster-native.js',()=>import('./target-batch-01-cottage-ridge-west-chimney-olive-cluster-native.js'));
 const lowerEastWoodLinkJob=decode(import('./target-batch-01-cottage-east-eave-lower-woodland-link-native.js'));
 const eastEaveWoodForkJob=packedDecode('target-batch-01-cottage-east-eave-woodland-fork-native.js?v=382-fork-pet-caster',()=>import('./target-batch-01-cottage-east-eave-woodland-fork-native.js?v=382-fork-pet-caster'));
 const eastSpacedUnderstoryJob=decode(import('./target-batch-01-fence-east-spaced-understory-native.js'));
 const centerRailFootLobesJob=packedDecode('target-batch-01-fence-central-foot-lobed-fern-native.js',()=>import('./target-batch-01-fence-central-foot-lobed-fern-native.js'));
 const rightRootLawnJob=packedDecode('target-batch-01-right-oak-root-lawn-fringe-native.js',()=>import('./target-batch-01-right-oak-root-lawn-fringe-native.js'));
 const westMiddleFernRecessJob=packedDecode('target-batch-01-fence-west-middle-fern-recess-native.js',()=>import('./target-batch-01-fence-west-middle-fern-recess-native.js'));
 const westMiddleFernFrondsJob=packedDecode('target-batch-01-fence-west-middle-fern-fronds-native.js',()=>import('./target-batch-01-fence-west-middle-fern-fronds-native.js'));
 const fenceCenterFernJob=packedDecode('target-batch-01-fence-mid-fern-native.js',()=>import('./target-batch-01-fence-mid-fern-native.js'));
 const rightVergeSedgeJob=packedDecode('target-batch-01-right-oak-verge-sedge-native.js?v=right-oak-sedge-whole-arching-blade',()=>import('./target-batch-01-right-oak-verge-sedge-native.js?v=right-oak-sedge-whole-arching-blade'));
 const rightRootLeafJob=packedDecode('target-batch-01-right-oak-root-narrowleaf-native.js',()=>import('./target-batch-01-right-oak-root-narrowleaf-native.js'));
 const lanternWallJob=packedDecode('target-batch-01-cottage-lantern-wall-native.js',()=>import('./target-batch-01-cottage-lantern-wall-native.js'));
 const lanternJob=packedDecode('target-batch-01-cottage-lantern-native.js',()=>import('./target-batch-01-cottage-lantern-native.js'));
 const doorAjarJob=packedDecode('target-batch-01-cottage-door-ajar-native.js',()=>import('./target-batch-01-cottage-door-ajar-native.js'));
 const recessRugJob=packedDecode('target-batch-01-cottage-recess-rug-native.js',()=>import('./target-batch-01-cottage-recess-rug-native.js'));
 const doorArchRingJob=packedDecode('target-batch-01-cottage-door-arch-ring-native.js',()=>import('./target-batch-01-cottage-door-arch-ring-native.js'));
 const doorRecessJob=packedDecode('target-batch-01-cottage-arch-room-generated.js',()=>import('./target-batch-01-cottage-arch-room-generated.js'));
 const oakForkBackingJob=packedDecode('target-batch-01-oak-fork-backing-native.js?v=oak-apertures',()=>import('./target-batch-01-oak-fork-backing-native.js?v=oak-apertures'));
 const fanShoreJob=Promise.all([decode(import('./target-batch-01-shore-fan-bank-earth-native.js')),decode(import('./target-batch-01-shore-fan-shallow-water-native.js')),decode(import('./target-batch-01-shore-fan-foot-rock-native.js'))]);
 const roofChimneySprigJob=packedDecode('target-batch-01-cottage-east-chimney-hooked-sprig-native.js',()=>import('./target-batch-01-cottage-east-chimney-hooked-sprig-native.js'));
 const roofEastHangingLeafJob=packedDecode('target-batch-01-cottage-east-hanging-leaf-native.js',()=>import('./target-batch-01-cottage-east-hanging-leaf-native.js'));
 const roofRidgeLeafSprayJob=packedDecode('target-batch-01-cottage-ridge-leaf-spray-native.js?v=whole-ridge-native-sprig',()=>import('./target-batch-01-cottage-ridge-leaf-spray-native.js?v=whole-ridge-native-sprig'));
 const roofWestFoliageJob=packedDecode('target-batch-01-cottage-roof-west-foliage-native.js',()=>import('./target-batch-01-cottage-roof-west-foliage-native.js'));
 const chimneyFootSeatJob=packedDecode('target-batch-01-cottage-chimney-foot-stone-seat-native.js',()=>import('./target-batch-01-cottage-chimney-foot-stone-seat-native.js'));
 const chimneyMasonryJob=packedDecode('target-batch-01-cottage-chimney-masonry-native.js',()=>import('./target-batch-01-cottage-chimney-masonry-native.js'));
 const fenceEastTerminalPlantingDepthJob=packedDecode('target-batch-01-fence-east-terminal-planting-depth-native.js',()=>import('./target-batch-01-fence-east-terminal-planting-depth-native.js'));
 const fenceEastPaleSlabJob=packedDecode('target-batch-01-fence-east-opening-pale-slab-native.js',()=>import('./target-batch-01-fence-east-opening-pale-slab-native.js'));
 const fenceEastFootShadowJob=packedDecode('target-batch-01-fence-east-foot-shadow-native.js',()=>import('./target-batch-01-fence-east-foot-shadow-native.js'));
 const westVoidNativeJob=decode(import('./target-batch-01-fence-west-void-native-depth.js?v=431-west-fence-depth')).catch(()=>null);
 const westWoodlandBackingJob=packedDecode('target-batch-01-fence-west-woodland-backing-native.js',()=>import('./target-batch-01-fence-west-woodland-backing-native.js'));
 const westRearLeafJob=packedDecode('target-batch-01-fence-west-rear-continuous-leaf-native.js',()=>import('./target-batch-01-fence-west-rear-continuous-leaf-native.js'));
 const fenceWestGapJob=packedDecode('target-batch-01-fence-west-opening-inner-contact-native.js',()=>import('./target-batch-01-fence-west-opening-inner-contact-native.js'));
 const fenceFootContactJob=packedDecode('target-batch-01-fence-center-east-foot-contact-native.js',()=>import('./target-batch-01-fence-center-east-foot-contact-native.js'));
 const cottageWhiteRootContactJob=packedDecode('target-batch-01-cottage-white-root-contact-native.js',()=>import('./target-batch-01-cottage-white-root-contact-native.js'));
 const shoreDaisyRearAnchorJob=packedDecode('target-batch-01-shore-daisy-rear-anchor-native.js',()=>import('./target-batch-01-shore-daisy-rear-anchor-native.js'));
 const cooperedBarrelJob=decode(import('./target-batch-01-cottage-coopered-barrel-native.js'));
 const barrelHoopWearJob=packedDecode('target-batch-01-cottage-barrel-hoop-wear-native.js',()=>import('./target-batch-01-cottage-barrel-hoop-wear-native.js'));
 const gableCapWearJob=packedDecode('target-batch-01-cottage-gable-cap-wear-native.js',()=>import('./target-batch-01-cottage-gable-cap-wear-native.js'));
 const eastRoofWearJob=packedDecode('target-batch-01-cottage-east-roof-wear-native.js?v=364-weathered-roof-sw-blink',()=>import('./target-batch-01-cottage-east-roof-wear-native.js?v=364-weathered-roof-sw-blink'));
 const roofWestEdgeFlecksJob=packedDecode('target-batch-01-cottage-west-tile-exterior-flecks-native.js',()=>import('./target-batch-01-cottage-west-tile-exterior-flecks-native.js'));
 const northRoofMatteJob=packedDecode('target-batch-01-cottage-north-roof-matte-native.js?v=398-east-roof-three-rims',()=>import('./target-batch-01-cottage-north-roof-matte-native.js?v=398-east-roof-three-rims'));
 const westEaveSeamJob=packedDecode('target-batch-01-cottage-west-eave-seam-native.js',()=>import('./target-batch-01-cottage-west-eave-seam-native.js'));
 const chimneyLowerOchreTileJob=packedDecode('target-batch-01-cottage-chimney-lower-ochre-tile-native.js',()=>import('./target-batch-01-cottage-chimney-lower-ochre-tile-native.js'));
 const westFirstEndcapJob=decode(import('./target-batch-01-cottage-west-ridge-first-endcap-lip-native.js'));
 const westSecondBarrelTileJob=packedDecode('target-batch-01-cottage-west-second-barrel-tile-face-native.js',()=>import('./target-batch-01-cottage-west-second-barrel-tile-face-native.js'));
 const westCrestRoundedTileJob=packedDecode('target-batch-01-cottage-west-crest-second-rounded-tile-native.js',()=>import('./target-batch-01-cottage-west-crest-second-rounded-tile-native.js'));
 const gableTerminalWearJob=packedDecode('target-batch-01-cottage-gable-east-terminal-tile-wear-native.js',()=>import('./target-batch-01-cottage-gable-east-terminal-tile-wear-native.js'));
 const eastRoundedClayCourseJob=decode(import('./target-batch-01-cottage-east-rounded-clay-course-native.js'));
 const eastMiddleTileJob=packedDecode('target-batch-01-cottage-east-clay-middle-weathered-edge-native.js',()=>import('./target-batch-01-cottage-east-clay-middle-weathered-edge-native.js'));
 const eastTerminalTileMouthsJob=packedDecode('target-batch-01-cottage-east-terminal-tile-mouths-native.js',()=>import('./target-batch-01-cottage-east-terminal-tile-mouths-native.js'));
 const eastFasciaReturnJob=packedDecode('target-batch-01-cottage-east-eave-fascia-return-native.js',()=>import('./target-batch-01-cottage-east-eave-fascia-return-native.js'));
 const eaveRimJob=packedDecode('target-batch-01-cottage-eave-rim-native.js',()=>import('./target-batch-01-cottage-eave-rim-native.js'));
 const westRailLeafJob=packedDecode('target-batch-01-fence-west-rail-descending-leaf-native.js',()=>import('./target-batch-01-fence-west-rail-descending-leaf-native.js'));
 const westPostUpperVineJob=decode(import('./target-batch-01-fence-west-post-upper-vine-spray-native.js'));
 const frontRailSprigJob=packedDecode('target-batch-01-fence-front-rail-sprig-native.js',()=>import('./target-batch-01-fence-front-rail-sprig-native.js'));
 const westDaisyPairJob=packedDecode('target-batch-01-garden-daisy-west-pair-native.js',()=>import('./target-batch-01-garden-daisy-west-pair-native.js'));
 const rootTealTipsJob=packedDecode('target-batch-01-left-oak-root-teal-tips-native.js',()=>import('./target-batch-01-left-oak-root-teal-tips-native.js'));
 const rootCleftBackingJob=packedDecode('target-batch-01-left-oak-root-cleft-backing-native.js',()=>import('./target-batch-01-left-oak-root-cleft-backing-native.js'));
 const westUnderstoryForkJob=packedDecode('target-batch-01-west-understory-woody-fork-backing-native.js',()=>import('./target-batch-01-west-understory-woody-fork-backing-native.js'));
 const rootSunlitKnotJob=decode(import('./target-batch-01-left-oak-root-sunlit-knot-native.js'));
 const rootContactJob=packedDecode('target-batch-01-left-oak-root-contact-native.js',()=>import('./target-batch-01-left-oak-root-contact-native.js'));
 const rootTealJob=packedDecode('target-batch-01-left-oak-root-teal-leaves-native.js',()=>import('./target-batch-01-left-oak-root-teal-leaves-native.js'));
 const rearOakRailJob=packedDecode('target-batch-01-right-oak-rear-rail-native.js',()=>import('./target-batch-01-right-oak-rear-rail-native.js'));
 const rearOakShrubJob=packedDecode('target-batch-01-right-oak-rear-shrub-native.js',()=>import('./target-batch-01-right-oak-rear-shrub-native.js'));
 const blueHydrangeaGapJob=packedDecode('target-batch-01-cottage-blue-hydrangea-interleaf-native.js',()=>import('./target-batch-01-cottage-blue-hydrangea-interleaf-native.js'));
 const nativeRearShrubJob=decode(import('./target-batch-01-cottage-hydrangea-rear-native-shrub.js?v=430-cottage-rear-shrub')).catch(()=>null);
 const cottageRearOliveJob=packedDecode('target-batch-01-cottage-lupin-rear-olive-native.js',()=>import('./target-batch-01-cottage-lupin-rear-olive-native.js'));
 const hydrangeaBedFootJob=packedDecode('target-batch-01-cottage-hydrangea-flowerbed-foot-native.js',()=>import('./target-batch-01-cottage-hydrangea-flowerbed-foot-native.js'));
 const hydrangeaStoneJob=packedDecode('target-batch-01-cottage-hydrangea-foot-stone-native.js',()=>import('./target-batch-01-cottage-hydrangea-foot-stone-native.js'));
 const cottageStoneJob=packedDecode('target-batch-01-cottage-white-west-stone-native.js',()=>import('./target-batch-01-cottage-white-west-stone-native.js'));
 const exactReflectionSkyJob=sun?decode(import('./target-batch-01-pond-oak-reflection-sky-native.js')):null;
 const exactReflectionShadowJob=sun?decode(import('./target-batch-01-pond-oak-reflection-shadow-native.js')):null;
 const exactReflectionJob=sun?decode(import('./target-batch-01-pond-oak-reflection-glints-native.js')):null;
 const exactGroundJob=sun?decode(import('./target-batch-01-oak-west-ground.js')):null;
 const goldGrassJob=packedDecode('target-batch-01-garden-gold-grass-fringe-native.js',()=>import('./target-batch-01-garden-gold-grass-fringe-native.js'));
 const gardenSouthLawnJob=decode(import('./target-batch-01-garden-south-lawn-taper-native.js?v=439-south-native-lawn')).catch(()=>null);
 const gardenOuterGrassJob=packedDecode('target-batch-01-garden-outer-grass-native.js',()=>import('./target-batch-01-garden-outer-grass-native.js'));
 const approachEmbeddedStoneJob=packedDecode('target-batch-01-cottage-approach-embedded-stone-contact-native.js',()=>import('./target-batch-01-cottage-approach-embedded-stone-contact-native.js'));
 const cottageEastApproachTurfJob=decode(import('./target-batch-01-cottage-east-approach-turf-transition-native.js?v=433-east-approach-turf')).catch(()=>null);
 const cottageApproachJob=packedDecode('target-batch-01-cottage-approach-earth-native.js?v=303-step-soil',()=>import('./target-batch-01-cottage-approach-earth-native.js?v=303-step-soil'));
 const pathEdgeStoneGroupJob=packedDecode('target-batch-01-cottage-path-edge-stone-group-native.js',()=>import('./target-batch-01-cottage-path-edge-stone-group-native.js'));
 const foregroundWestCloverJob=packedDecode('target-batch-01-foreground-path-west-clover-fan-native.js',()=>import('./target-batch-01-foreground-path-west-clover-fan-native.js'));
 const foregroundSlabJob=packedDecode('target-batch-01-foreground-trail-west-embedded-whole-slab-native.js',()=>import('./target-batch-01-foreground-trail-west-embedded-whole-slab-native.js'));
 const foregroundPathJob=packedDecode('target-batch-01-foreground-path-earth-native.js',()=>import('./target-batch-01-foreground-path-earth-native.js'));
 const northBrokenTurfJob=packedDecode('target-batch-01-oak-north-path-broken-turf-edge-native.js',()=>import('./target-batch-01-oak-north-path-broken-turf-edge-native.js'));
 const meadowFringeJob=packedDecode('target-batch-01-south-central-path-meadow-fringe-native.js',()=>import('./target-batch-01-south-central-path-meadow-fringe-native.js'));
 const courtyardSlateToeJob=decode(import('./target-batch-01-courtyard-west-step-slate-toe-native.js'));
 const pinkBorderRoundCapJob=packedDecode('target-batch-01-cottage-pink-border-round-cap-native.js',()=>import('./target-batch-01-cottage-pink-border-round-cap-native.js'));
 const pinkBorderRockGrassJob=packedDecode('target-batch-01-cottage-pink-border-rock-overlap-grass-native.js',()=>import('./target-batch-01-cottage-pink-border-rock-overlap-grass-native.js'));
 const benchLandingEdgeGrassJob=packedDecode('target-batch-01-east-bench-landing-edge-grass-native.js',()=>import('./target-batch-01-east-bench-landing-edge-grass-native.js'));
 const benchLandingTurfJob=packedDecode('target-batch-01-east-bench-walkway-fine-turf-native.js?v=grounded-step-stones',()=>import('./target-batch-01-east-bench-walkway-fine-turf-native.js?v=grounded-step-stones'));
 const westMeadowContactJob=packedDecode('target-batch-01-garden-west-arc-meadow-contact-native.js?v=352-west-fine-turf',()=>import('./target-batch-01-garden-west-arc-meadow-contact-native.js?v=352-west-fine-turf'));
 const sunnyPathJob=packedDecode('target-batch-01-sunny-path-fringe-native.js',()=>import('./target-batch-01-sunny-path-fringe-native.js'));
 const fenceVinesJob=import('./target-batch-01-fence-registered.js?v=271-distal-white-botany').then(async({artwork,placements})=>Promise.all(placements.map(async p=>({...p,image:await image(artwork[p.name])}))));
 const clearingFarStructureJob=packedDecode('target-batch-01-clearing-far-crossing-woodland-native.js',()=>import('./target-batch-01-clearing-far-crossing-woodland-native.js'));
 const clearingFarSunlitSpraysJob=packedDecode('target-batch-01-clearing-far-distinct-sunlit-sprays-native.js',()=>import('./target-batch-01-clearing-far-distinct-sunlit-sprays-native.js'));
 const farUpperJob=packedDecode('target-batch-01-far-fence-upper-leaf-native.js',()=>import('./target-batch-01-far-fence-upper-leaf-native.js'));
 const cottageBarrelClimbersJob=packedDecode('target-batch-01-cottage-barrel-rear-climbing-leaves-native.js',()=>import('./target-batch-01-cottage-barrel-rear-climbing-leaves-native.js'));
 const cottageBasalOverleafJob=packedDecode('target-batch-01-cottage-white-basal-overleaf-native.js',()=>import('./target-batch-01-cottage-white-basal-overleaf-native.js'));
 const whiteRearStemJob=packedDecode('target-batch-01-cottage-white-rear-stem-native.js',()=>import('./target-batch-01-cottage-white-rear-stem-native.js'));
 const pathShadeSeamJob=packedDecode('target-batch-01-oak-path-shade-seam-native.js',()=>import('./target-batch-01-oak-path-shade-seam-native.js'));
 const lupinGapShadeJob=packedDecode('target-batch-01-cottage-lupin-gap-shadow-native.js',()=>import('./target-batch-01-cottage-lupin-gap-shadow-native.js'));
 const bendContactJob=packedDecode('target-batch-01-pond-bend-contact-native.js',()=>import('./target-batch-01-pond-bend-contact-native.js'));
 const bendRippleJob=packedDecode('target-batch-01-pond-bend-ripple-trace-native.js',()=>import('./target-batch-01-pond-bend-ripple-trace-native.js'));
 const pondMidShelfLightJob=packedDecode('target-batch-01-pond-mid-shelf-light-native.js',()=>import('./target-batch-01-pond-mid-shelf-light-native.js'));
 const pondNorthMossToeJob=packedDecode('target-batch-01-pond-north-moss-toe-native.js',()=>import('./target-batch-01-pond-north-moss-toe-native.js'));
 const middleBankLipJob=packedDecode('target-batch-01-pond-middle-bank-lip-ripples-native.js',()=>import('./target-batch-01-pond-middle-bank-lip-ripples-native.js'));
 const upperWaterlineJob=packedDecode('target-batch-01-pond-upper-rock-ripples-native.js',()=>import('./target-batch-01-pond-upper-rock-ripples-native.js'));
 const fenceCenterUnderstoryJob=packedDecode('target-batch-01-fence-center-understory-native.js',()=>import('./target-batch-01-fence-center-understory-native.js'));
 const farUnderleafJob=packedDecode('target-batch-01-far-fence-cool-underleaf-native.js',()=>import('./target-batch-01-far-fence-cool-underleaf-native.js'));
 const farTealJob=packedDecode('target-batch-01-far-fence-teal-shrub-native.js',()=>import('./target-batch-01-far-fence-teal-shrub-native.js'));
 const farCoralJob=packedDecode('target-batch-01-far-fence-coral-shrub-native.js',()=>import('./target-batch-01-far-fence-coral-shrub-native.js'));
 const westRoofGapDeepJob=packedDecode('target-batch-01-cottage-west-roof-gap-deep-woodland-native.js',()=>import('./target-batch-01-cottage-west-roof-gap-deep-woodland-native.js'));
 const westRoofGapMidJob=packedDecode('target-batch-01-cottage-west-roof-gap-mid-olive-native.js',()=>import('./target-batch-01-cottage-west-roof-gap-mid-olive-native.js'));
 const eastCanopyShadeJob=packedDecode('target-batch-01-cottage-east-eave-mid-canopy-shadow-native.js?v=382-fork-pet-caster',()=>import('./target-batch-01-cottage-east-eave-mid-canopy-shadow-native.js?v=382-fork-pet-caster'));
 const eastCanopyLobesJob=packedDecode('target-batch-01-cottage-east-eave-mid-canopy-lobes-native.js?v=382-fork-pet-caster',()=>import('./target-batch-01-cottage-east-eave-mid-canopy-lobes-native.js?v=382-fork-pet-caster'));
 const westGroveDepthJob=packedDecode('target-batch-01-cottage-northwest-grove-recess-native.js',()=>import('./target-batch-01-cottage-northwest-grove-recess-native.js'));
 const westGroveLeavesJob=packedDecode('target-batch-01-cottage-northwest-grove-facing-leaves-native.js',()=>import('./target-batch-01-cottage-northwest-grove-facing-leaves-native.js'));
 const coralBroadleafJob=decode(import('./target-batch-01-clearing-coral-behind-broadleaf-native.js'));
 const westGroveNewDepthJob=packedDecode('target-batch-01-cottage-west-grove-canopy-pocket-native.js',()=>import('./target-batch-01-cottage-west-grove-canopy-pocket-native.js'));
 const westGroveNewLeavesJob=packedDecode('target-batch-01-cottage-west-grove-angled-leaves-native.js',()=>import('./target-batch-01-cottage-west-grove-angled-leaves-native.js'));
 const westWoodlandMiddleDroopJob=decode(import('./target-batch-01-cottage-west-woodland-middle-droop-native.js'));
 const westGrovePendantUnderleafJob=packedDecode('target-batch-01-cottage-west-grove-pendants-underleaf-native.js',()=>import('./target-batch-01-cottage-west-grove-pendants-underleaf-native.js'));
 const westFarBranchDepthJob=decode(import('./target-batch-01-cottage-west-far-branch-depth-native.js'));
 const westDiagonalCanopySprayJob=packedDecode('target-batch-01-cottage-west-grove-diagonal-canopy-spray-native.js',()=>import('./target-batch-01-cottage-west-grove-diagonal-canopy-spray-native.js'));
 const westForkOchreSprayJob=packedDecode('target-batch-01-cottage-west-fork-ochre-leaf-spray-native.js',()=>import('./target-batch-01-cottage-west-fork-ochre-leaf-spray-native.js'));
 const cottageWestHighOliveJob=packedDecode('target-batch-01-cottage-west-high-olive-branch-native.js',()=>import('./target-batch-01-cottage-west-high-olive-branch-native.js'));
 const centralFarTealCrownJob=packedDecode('target-batch-01-central-far-teal-hanging-crown-native.js',()=>import('./target-batch-01-central-far-teal-hanging-crown-native.js'));
 const cottageFenceGoldenBranchJob=packedDecode('target-batch-01-cottage-fence-golden-shrub-side-branch-native.js',()=>import('./target-batch-01-cottage-fence-golden-shrub-side-branch-native.js'));
 const cottageFarShootJob=packedDecode('target-batch-01-cottageside-far-gold-shoot-native.js',()=>import('./target-batch-01-cottageside-far-gold-shoot-native.js'));
 const farGapJob=packedDecode('target-batch-01-far-woodland-white-gap-native.js',()=>import('./target-batch-01-far-woodland-white-gap-native.js'));
 const middleLowerRailJointsJob=decode(import('./target-batch-01-fence-middle-lower-rail-joints-native.js'));
 const centerWestUprightJob=decode(import('./target-batch-01-fence-center-west-weathered-upright-native.js'));
 const westSpanTimberJob=packedDecode('target-batch-01-fence-west-span-timber-native.js',()=>import('./target-batch-01-fence-west-span-timber-native.js'));
 const midEastTimberJob=packedDecode('target-batch-01-fence-mid-east-timber-native.js',()=>import('./target-batch-01-fence-mid-east-timber-native.js'));
 const eastAtticCrossbeamJob=packedDecode('target-batch-01-cottage-east-attic-crossbeam-weathered-span-native.js',()=>import('./target-batch-01-cottage-east-attic-crossbeam-weathered-span-native.js'));
 const eastGableMortisedSupportJob=packedDecode('target-batch-01-cottage-east-gable-mortised-support-native.js',()=>import('./target-batch-01-cottage-east-gable-mortised-support-native.js'));
 const westTimberAssemblyJob=packedDecode('target-batch-01-cottage-west-timber-assembly-native.js?v=374-bench-se-gaze',()=>import('./target-batch-01-cottage-west-timber-assembly-native.js?v=374-bench-se-gaze'));
 const westFarHolesDepthJob=packedDecode('target-batch-01-west-cottage-far-holes-depth-native.js',()=>import('./target-batch-01-west-cottage-far-holes-depth-native.js'));
 const westFarHolesLeavesJob=packedDecode('target-batch-01-west-cottage-far-holes-canopy-native.js',()=>import('./target-batch-01-west-cottage-far-holes-canopy-native.js'));
 const terminalFenceJob=Promise.all([decode(import('./target-batch-01-fence-east-terminal-occlusion-native.js')),decode(import('./target-batch-01-fence-east-terminal-wood-native.js'))]);
 const fenceJob=Promise.all([decode(import('./target-batch-01-fence-main-openings-aligned.js')),decode(import('./target-batch-01-fence-main-wood-aligned.js'))]);
 const furnitureJob=Promise.all([
  decode(import('./target-batch-01-patio-table-rustic.js')),
  decode(import('./target-batch-01-patio-seat-rustic.js'))
 ]).then(([table,seat])=>[table,seat,seat]).catch(e=>{console.warn('New patio unavailable',e);return null;});
 const [sceneImages,forestImages,oak,shoreImages,plants,furniture,exactGround,hosta,exactFence,eastAtticCrossbeam,eastGableMortisedSupport,westTimberAssembly,westFarHolesDepth,westFarHolesLeaves,terminalFence,midEastTimber,centerWestUpright,middleLowerRailJoints,westSpanTimber,nativeFork,fenceVines,meadowFringe,pinkBorderRoundCap,courtyardSlateToe,pinkBorderRockGrass,benchLandingEdgeGrass,benchLandingTurf,westMeadowContact,sunnyPath,northBrokenTurf,foregroundSlab,foregroundPath,foregroundWestClover,pathEdgeStoneGroup,cottageApproach,cottageEastApproachTurf,approachEmbeddedStone,nativeWestCrown,nativeEastCrown,nativeUpperBoughs,forkShade,oakTips,farGap,gardenOuterGrass,gardenSouthLawn,farCoral,oakWestLip,leftDiagonalBranch,leftWholeFoldedLeaf,leftWholeDroopingLeaf,westLowPendantSpray,leftWholePaleLowerLeaf,exactReflection,cottageStone,rearOakShrub,rearOakRail,exactReflectionShadow,exactReflectionSky,cottageRearOlive,nativeRearShrub,rootTeal,rootSunlitKnot,rootContact,rootCleftBacking,westUnderstoryFork,farTeal,hydrangeaStone,hydrangeaBedFoot,hostaBasalLeaf,gardenHeartLow,farUnderleaf,fenceCenterUnderstory,blueHydrangeaGap,goldGrass,rightRootLeaf,rightVergeSedge,westMiddleFernRecess,westMiddleFernFronds,fenceCenterFern,clearingFarStructure,clearingFarSunlitSprays,farUpper,whiteRearStem,cottageBasalOverleaf,cottageBarrelClimbers,pathShadeSeam,lupinGapShade,bendContact,upperWaterline,middleBankLip,pondNorthMossToe,pondMidShelfLight,rightSedgeContact,windowRecess,lowerVineStone,lowerVineStem,lowerLanternIvy,windowPotClay,hostaEastRecess,gableEastInfill,lowerEastShoot,fenceFirstBayDepth,chimneyCap,shoreChippedFace,lowerFanSeed,meadowRearFork,westUpperPathArch,westFanArchBlade,westCottageCoolOpenings,westCottageFarTrunk,centralBarrelWear,benchSidePendant,upperTrunkLeafSprays,ivoryWallBacking,ivoryWallShoots,westRootToes,westRootContactLobes,goldMoundBase,goldMoundApron,ivoryBasalFan,eastLilyStem,lowerEastWaterContact,padLocalCurrent,bronzePadLip,midEastBroadLamina,upperLilyDepth,roofWoodlandDepth,roofWoodlandMid,westWingDarkGrove,westWingOlivePlane,ridgeWestOliveCluster,eastEaveWoodFork,lowerEastWoodLink,centerRailFootLobes,eastSpacedUnderstory,rightRootLawn,rightRootRearStone,cottageBench,cottageBenchEastRearContact,cottageBenchStone,walkwayFrontChip,westStoneGrass,westMulchGrass,whiteArcSoilRecess,westRoofGapDeep,westRoofGapMid,eastCanopyShade,eastCanopyLobes,westGroveDepth,westGroveLeaves,coralBroadleaf,westGroveNewDepth,westGroveNewLeaves,westWoodlandMiddleDroop,westGrovePendantUnderleaf,westFarBranchDepth,westDiagonalCanopySpray,westForkOchreSpray,cottageWestHighOlive,centralFarTealCrown,cottageFenceGoldenBranch,cottageFarShoot,bendRipple,windowMortar,windowSillLeftBlock,windowRightShutter,windowLeftShutterWear,windowSillSecondBlock,leftMasonryCourses,windowLintel,atticWindow,porchStone,rootTealTips,westDaisyPair,frontRailSprig,westPostUpperVine,westRailLeaf,gableTerminalWear,westCrestRoundedTile,westFirstEndcap,westSecondBarrelTile,chimneyLowerOchreTile,eastMiddleTile,eastTerminalTileMouths,eastFasciaReturn,eaveRim,eastRoundedClayCourse,westEaveSeam,northRoofMatte,roofWestEdgeFlecks,eastRoofWear,gableCapWear,barrelHoopWear,cooperedBarrel,shoreDaisyRearAnchor,cottageWhiteRootContact,fenceFootContact,westRearLeaf,fenceWestGap,westWoodlandBacking,westVoidNative,fenceEastFootShadow,fenceEastPaleSlab,fenceEastTerminalPlantingDepth,chimneyFootSeat,chimneyMasonry,roofWestFoliage,roofRidgeLeafSpray,roofEastHangingLeaf,roofChimneySprig,fanShore,oakForkBacking,doorRecess,doorArchRing,recessRug,doorAjar,lantern,lanternWall]=await Promise.all([base,woods,oakJob,pond,outdoors,furnitureJob,exactGroundJob,nativeHosta,fenceJob,eastAtticCrossbeamJob,eastGableMortisedSupportJob,westTimberAssemblyJob,westFarHolesDepthJob,westFarHolesLeavesJob,terminalFenceJob,midEastTimberJob,centerWestUprightJob,middleLowerRailJointsJob,westSpanTimberJob,nativeForkJob,fenceVinesJob,meadowFringeJob,pinkBorderRoundCapJob,courtyardSlateToeJob,pinkBorderRockGrassJob,benchLandingEdgeGrassJob,benchLandingTurfJob,westMeadowContactJob,sunnyPathJob,northBrokenTurfJob,foregroundSlabJob,foregroundPathJob,foregroundWestCloverJob,pathEdgeStoneGroupJob,cottageApproachJob,cottageEastApproachTurfJob,approachEmbeddedStoneJob,nativeWestCrownJob,nativeEastCrownJob,nativeUpperBoughsJob,forkShadeJob,oakTipsJob,farGapJob,gardenOuterGrassJob,gardenSouthLawnJob,farCoralJob,oakWestLipJob,leftDiagonalBranchJob,leftWholeFoldedLeafJob,leftWholeDroopingLeafJob,westLowPendantSprayJob,leftWholePaleLowerLeafJob,exactReflectionJob,cottageStoneJob,rearOakShrubJob,rearOakRailJob,exactReflectionShadowJob,exactReflectionSkyJob,cottageRearOliveJob,nativeRearShrubJob,rootTealJob,rootSunlitKnotJob,rootContactJob,rootCleftBackingJob,westUnderstoryForkJob,farTealJob,hydrangeaStoneJob,hydrangeaBedFootJob,hostaBasalLeafJob,gardenHeartLowJob,farUnderleafJob,fenceCenterUnderstoryJob,blueHydrangeaGapJob,goldGrassJob,rightRootLeafJob,rightVergeSedgeJob,westMiddleFernRecessJob,westMiddleFernFrondsJob,fenceCenterFernJob,clearingFarStructureJob,clearingFarSunlitSpraysJob,farUpperJob,whiteRearStemJob,cottageBasalOverleafJob,cottageBarrelClimbersJob,pathShadeSeamJob,lupinGapShadeJob,bendContactJob,upperWaterlineJob,middleBankLipJob,pondNorthMossToeJob,pondMidShelfLightJob,rightSedgeContactJob,windowRecessJob,lowerVineStoneJob,lowerVineStemJob,lowerLanternIvyJob,windowPotClayJob,hostaEastRecessJob,gableEastInfillJob,lowerEastShootJob,fenceFirstBayDepthJob,chimneyCapJob,shoreChippedFaceJob,lowerFanSeedJob,meadowRearForkJob,westUpperPathArchJob,westFanArchBladeJob,westCottageCoolOpeningsJob,westCottageFarTrunkJob,centralBarrelWearJob,benchSidePendantJob,upperTrunkLeafSpraysJob,ivoryWallBackingJob,ivoryWallShootsJob,westRootToesJob,westRootContactLobesJob,goldMoundBaseJob,goldMoundApronJob,ivoryBasalFanJob,eastLilyStemJob,lowerEastWaterContactJob,padLocalCurrentJob,bronzePadLipJob,midEastBroadLaminaJob,upperLilyDepthJob,roofWoodlandDepthJob,roofWoodlandMidJob,westWingDarkGroveJob,westWingOlivePlaneJob,ridgeWestOliveClusterJob,eastEaveWoodForkJob,lowerEastWoodLinkJob,centerRailFootLobesJob,eastSpacedUnderstoryJob,rightRootLawnJob,rightRootRearStoneJob,cottageBenchJob,cottageBenchEastRearContactJob,cottageBenchStoneJob,walkwayFrontChipJob,westStoneGrassJob,westMulchGrassJob,whiteArcSoilRecessJob,westRoofGapDeepJob,westRoofGapMidJob,eastCanopyShadeJob,eastCanopyLobesJob,westGroveDepthJob,westGroveLeavesJob,coralBroadleafJob,westGroveNewDepthJob,westGroveNewLeavesJob,westWoodlandMiddleDroopJob,westGrovePendantUnderleafJob,westFarBranchDepthJob,westDiagonalCanopySprayJob,westForkOchreSprayJob,cottageWestHighOliveJob,centralFarTealCrownJob,cottageFenceGoldenBranchJob,cottageFarShootJob,bendRippleJob,windowMortarJob,windowSillLeftBlockJob,windowRightShutterJob,windowLeftShutterWearJob,windowSillSecondBlockJob,leftMasonryCoursesJob,windowLintelJob,atticWindowJob,porchStoneJob,rootTealTipsJob,westDaisyPairJob,frontRailSprigJob,westPostUpperVineJob,westRailLeafJob,gableTerminalWearJob,westCrestRoundedTileJob,westFirstEndcapJob,westSecondBarrelTileJob,chimneyLowerOchreTileJob,eastMiddleTileJob,eastTerminalTileMouthsJob,eastFasciaReturnJob,eaveRimJob,eastRoundedClayCourseJob,westEaveSeamJob,northRoofMatteJob,roofWestEdgeFlecksJob,eastRoofWearJob,gableCapWearJob,barrelHoopWearJob,cooperedBarrelJob,shoreDaisyRearAnchorJob,cottageWhiteRootContactJob,fenceFootContactJob,westRearLeafJob,fenceWestGapJob,westWoodlandBackingJob,westVoidNativeJob,fenceEastFootShadowJob,fenceEastPaleSlabJob,fenceEastTerminalPlantingDepthJob,chimneyFootSeatJob,chimneyMasonryJob,roofWestFoliageJob,roofRidgeLeafSprayJob,roofEastHangingLeafJob,roofChimneySprigJob,fanShoreJob,oakForkBackingJob,doorRecessJob,doorArchRingJob,recessRugJob,doorAjarJob,lanternJob,lanternWallJob]);
 const [plateImage,plantImage]=sceneImages,[clean,...treeAtlases]=forestImages;
 const [middleRock,upperSedgeWedge,westWhiteTwinStems,westTrailFanLeaves,frontFanBroadBlade,daisyShoulderStone,shoreUpperRecessedRock,shorePathLowerStone,upperDaisyKeystone,daisyUpperStone,daisyLowerStone,bendStone,foregroundCompanionStone,foregroundMainBoulder,nativeLilies,registered]=shoreImages;
 const westFarPocket=await westFarPocketJob;
 const {reed,flowers}=registered;
 const [gardenDaisy,gardenLeaf,bedPinkExact,bedLeafExact,bedDaisyExact,bedWhiteCompleteDaisy,bedGoldExact,bedWholeGoldCosmos,bedWholeGoldLowerBlade,bedWholeUpperPink,bedUpperPinkPair,bedFrontPinkExact,bedEastCosmosCrowns,bedFrontPinkPetals,bedSoilExact,bedStonesExact,blueHydrangea,lupin,windowFlower,wallVine,barrelFlower,cottageWhite,rightTrunk,rightCanopy,rightWholeSunlitLeaf,rightWholeHookedLeaf,oakUnderstory,gardenDaisyFront,newLeftThicket,leftPurpleSpires,newRightThicket,nativeVergePink]=plants;
 const [benchRightVerge,embeddedBenchSlate]=await Promise.all([benchRightVergeJob,embeddedBenchSlateJob]);
 return {
  plantVariant:variant,
  paintBendRipples(ctx,ms,waterClip){
   ctx.save();ctx.clip(waterClip);
   // A submerged substrate meets the rock before the moving waterline.
   if(ms)ctx.globalAlpha=.85+.15*Math.cos(ms*.0017)**2;
   ctx.drawImage(bendContact,351+(ms ? .34*Math.sin(ms*.0017) : 0),786);
   ctx.globalAlpha=1;
   // Omit transparent strips (plus a one-row bilinear guard).
   if(!ms)ctx.drawImage(bendRipple,319,766);
   else for(let y=2;y<64;y+=2){
    const phase=ms*.0025+y*.12;
    ctx.globalAlpha=.72+.28*Math.cos(phase)**2;
    ctx.drawImage(bendRipple,0,y,62,2,319+.45*Math.sin(phase),766+y,62,2);
   }
   ctx.restore();
  },
  paintUpperWaterline(ctx,ms,waterClip){
   ctx.save();ctx.clip(waterClip);
   // Static depth immediately over the live water, below the existing ripples.
   if(ms)ctx.globalAlpha=.93+.07*Math.sin(ms*.0012);
   ctx.drawImage(pondNorthMossToe,25,570);
   // Independent warm shallows beneath the middle reeds, before wave glints.
   if(ms)ctx.globalAlpha=.92+.08*Math.sin(ms*.0017);
   ctx.drawImage(pondMidShelfLight,271,684);
   ctx.globalAlpha=1;
   if(!ms)ctx.drawImage(upperWaterline,51,575);
   else for(let i=4;i<24;i+=2){
    const phase=ms*.0029+i*.21;
    ctx.globalAlpha=.76+.24*Math.cos(phase)**2;
    ctx.drawImage(upperWaterline,0,i,108,2,51+.55*Math.sin(phase),575+i,108,2);
   }
   if(!ms)ctx.drawImage(middleBankLip,189,585);
   else for(let i=20;i<63;i+=7){
    const phase=ms*.0021+i*.19;
    ctx.globalAlpha=.71+.29*Math.cos(phase)**2;
    ctx.drawImage(middleBankLip,0,i,104,7,189+.42*Math.sin(phase),585+i,104,7);
   }
   ctx.restore();
  },
  paintPathShadeSeam(ctx){ctx.drawImage(pathShadeSeam,475,612);},
  paintPadLocalWater(ctx,ms,clip){
   ctx.save();ctx.clip(clip);ctx.globalAlpha*=ms>0?.94+.06*Math.sin(ms/1900+1):1;
   const x=136+(ms>0?.5*Math.sin(ms/1150):0);
   ctx.drawImage(padLocalCurrent,x,774);ctx.restore();
  },
  paintCooperedBarrel(ctx){ctx.drawImage(cooperedBarrel,1347,387);},
  paintGroundFringe(ctx){if(embeddedBenchSlate)ctx.drawImage(embeddedBenchSlate,1408,454,40,15);ctx.drawImage(westMiddleFernRecess,587,247);ctx.drawImage(westMeadowContact,625,618);ctx.drawImage(benchLandingTurf,1311,445);if(benchRightVerge)ctx.drawImage(benchRightVerge,1510,398);ctx.drawImage(benchLandingEdgeGrass,1335,475);ctx.drawImage(courtyardSlateToe,1097,467);ctx.drawImage(pinkBorderRoundCap,1097,451);ctx.drawImage(pinkBorderRockGrass,1097,451);ctx.drawImage(meadowFringe,830,552);ctx.drawImage(hostaEastRecess,1540,599);ctx.drawImage(rightSedgeContact,1584,588);if(sceneGround==='legacy')ctx.drawImage(cottageApproach,1045,400);if(cottageEastApproachTurf)ctx.drawImage(cottageEastApproachTurf,1139,443);ctx.drawImage(sunnyPath,575,676);ctx.drawImage(northBrokenTurf,541,508);ctx.drawImage(foregroundPath,465,685);ctx.drawImage(foregroundSlab,543,907);ctx.drawImage(foregroundWestClover,476,780);ctx.drawImage(pathEdgeStoneGroup,845,444);ctx.drawImage(approachEmbeddedStone,1045,491);if(sceneGround==='legacy')ctx.drawImage(gardenOuterGrass,1300,801);if(gardenSouthLawn)ctx.drawImage(gardenSouthLawn,729,821);ctx.drawImage(goldGrass,920,755);ctx.drawImage(cottageBenchStone,1440,449);ctx.drawImage(walkwayFrontChip,1311,472);ctx.drawImage(hydrangeaBedFoot,1038,407);ctx.drawImage(shorePathLowerStone,461,678);ctx.drawImage(shoreUpperRecessedRock,137,563);},
  paintOakRootContact(ctx){ctx.drawImage(shoreChippedFace,399,766);if(sceneGround==='legacy')ctx.drawImage(rootContact,228,395);ctx.drawImage(rootSunlitKnot,334,411);ctx.drawImage(rootCleftBacking,297,375);ctx.drawImage(westUnderstoryFork,13,421);},
  paintGardenWestStoneGrass(ctx){ctx.drawImage(westStoneGrass,706,813);ctx.drawImage(westMulchGrass,685,758);ctx.drawImage(whiteArcSoilRecess,1103,679);},
  paintFrontRailSprig(ctx,ms=0){
   ctx.drawImage(eastSpacedUnderstory,885,247);
   ctx.save();ctx.translate(614,276);ctx.transform(1,0,.009*Math.sin(ms/1420),1,0,0);
   ctx.drawImage(westMiddleFernFronds,-27,-29);ctx.restore();
   // The old opaque fern mass is behind these individual rooted lobes.
   ctx.save();ctx.translate(752,273);ctx.transform(1,0,.011*Math.sin(ms/1320),1,0,0);
   ctx.drawImage(centerRailFootLobes,-30,-28);ctx.restore();
   ctx.drawImage(frontRailSprig,695,191);
   ctx.save();ctx.translate(431,217);ctx.transform(1,0,.017*Math.sin(ms/1530),1,0,0);
   ctx.drawImage(westPostUpperVine,-32,-38);ctx.restore();
   ctx.save();ctx.translate(442,259);ctx.transform(1,0,.015*Math.sin(ms/1530),1,0,0);
   ctx.drawImage(westRailLeaf,0,-34);ctx.restore();
  },
  paintWestDaisyPair(ctx,ms){
   ctx.save();ctx.translate(946,650);ctx.transform(1,0,.009*Math.sin(ms/1280),1,0,0);
   ctx.drawImage(westDaisyPair,0,-33);ctx.restore();
  },
  paintChimneyMasonry(ctx){ctx.drawImage(chimneyMasonry,1437,0);ctx.drawImage(chimneyFootSeat,1448,93);ctx.drawImage(chimneyCap,1442,8);},
  paintEaveRim(ctx){ctx.drawImage(eastAtticCrossbeam,1296,169);ctx.drawImage(eastGableMortisedSupport,1367,165);ctx.drawImage(centralBarrelWear,1392,64);ctx.drawImage(eaveRim,1414,149);ctx.drawImage(eastFasciaReturn,1493,184);ctx.drawImage(eastTerminalTileMouths,1578,160);ctx.drawImage(eastMiddleTile,1468,116);ctx.drawImage(gableTerminalWear,1392,145);ctx.drawImage(eastRoundedClayCourse,1405,147);ctx.drawImage(westCrestRoundedTile,1113,63);ctx.drawImage(westSecondBarrelTile,1052,91);ctx.drawImage(chimneyLowerOchreTile,1443,128);ctx.drawImage(westTimberAssembly,1037,16);ctx.drawImage(westFirstEndcap,1056,53);},
  paintCottagePorch(ctx){ctx.drawImage(porchStone,1170,338);},
  paintWindowMortar(ctx){ctx.drawImage(windowRightShutter,1533,221);ctx.drawImage(lowerVineStone,1127,262);ctx.drawImage(lowerVineStem,1142,318);ctx.drawImage(gableEastInfill,1309,139);ctx.drawImage(windowMortar,1426,337);ctx.drawImage(windowSillLeftBlock,1433,324);ctx.drawImage(windowLeftShutterWear,1403,241);ctx.drawImage(windowSillSecondBlock,1463,324);ctx.drawImage(leftMasonryCourses,1064,233);ctx.drawImage(windowLintel,1335,168);ctx.drawImage(atticWindow,1204,81);},
  paintCottageBench(ctx){ctx.drawImage(windowRecess,1518,292);ctx.drawImage(windowPotClay,1484,304);ctx.drawImage(cottageBench,benchWood.x,benchWood.y);},
  occludeCottageBench(ctx,actor){
   const cut=benchWoodForeground(actor,cottageBench.width);
   if(cut)ctx.drawImage(cottageBench,cut.sx,0,cut.width,cottageBench.height,
    benchWood.x+cut.sx,benchWood.y,cut.width,cottageBench.height);
  },
  paintRightRootLawn(ctx){ctx.drawImage(rightRootLawn,1526,747);ctx.drawImage(rightRootRearStone,1595,623);},
  paintRightRootLeaf(ctx,ms){
   ctx.save();ctx.translate(1637,815);ctx.transform(1,0,.019*Math.sin(ms/1330),1,0,0);
   ctx.drawImage(lowerEastShoot,-49,-45);ctx.restore();
   ctx.save();ctx.translate(1589,733);ctx.transform(1,0,.009*Math.sin(ms/1010),1,0,0);
   ctx.drawImage(rightRootLeaf,0,-74);ctx.restore();
  },
  paintOakRootLeaves(ctx,ms){
   // This contour follows only the two rooted toes. Live foliage keeps its own plane.
   ctx.drawImage(westRootToes,173,350);
   ctx.save();ctx.translate(222,428);ctx.transform(1,0,.009*Math.sin(ms/1600),1,0,0);
   ctx.drawImage(westRootContactLobes,-49,-78);ctx.restore();
   ctx.save();ctx.translate(331,427);ctx.transform(1,0,.01*Math.sin(ms/1190),1,0,0);
   ctx.drawImage(rootTeal,0,-42);ctx.drawImage(rootTealTips,13,-44);ctx.restore();
  },
  paintRearOakShrub(ctx,ms){
   // Omit the duplicate rail; keep the registered shrub and grass.
   const shear=.008*Math.sin(ms/960);
   ctx.save();ctx.translate(1548,488);ctx.transform(1,0,shear,1,0,0);ctx.drawImage(rearOakShrub,0,-45);ctx.restore();
  },
  paintCottageRearLeaves(ctx,ms){
   // Above the far woodland, below the live foreground right oak canopy.
   if(showWoodland)ctx.drawImage(lowerEastWoodLink,1652,157);
   ctx.drawImage(blueHydrangeaGap,1064,341);
   ctx.drawImage(whiteRearStem,919,329);
   ctx.save();ctx.translate(1142,401);ctx.transform(1,0,.018*Math.sin(ms/1520),1,0,0);
   ctx.drawImage(cottageBasalOverleaf,-3,-4);ctx.restore();
   ctx.save();ctx.translate(1417,410);ctx.transform(1,0,.010*Math.sin(ms/1780),1,0,0);
   // 22px upper native fork; lower raster and its world pivot are unchanged.
   ctx.drawImage(cottageBarrelClimbers,0,0,36,22,-16,-77,36,22);
   ctx.drawImage(cottageBarrelClimbers,0,22,36,57,-16,-55,36,57);ctx.restore();
   ctx.drawImage(lupinGapShade,825,310);
   ctx.save();ctx.translate(910,372);ctx.transform(1,0,.005*Math.sin(ms/1260),1,0,0);
   ctx.drawImage(cottageRearOlive,0,-84);ctx.restore();
   ctx.save();ctx.translate(963,312);ctx.transform(1,0,.009*Math.sin(ms/1310),1,0,0);
   ctx.drawImage(cottageFenceGoldenBranch,-25,-55);ctx.restore();
  },
  paintGardenHeartLow(ctx,ms){
   // Deep basal leaf under the existing hosta, above the bed soil.
   ctx.save();ctx.translate(1538,646);ctx.transform(1,0,.008*Math.sin(ms/1450),1,0,0);
   ctx.drawImage(hostaBasalLeaf,-4,-4);ctx.restore();
   ctx.save();ctx.translate(820,806);ctx.transform(1,0,.006*Math.sin(ms/800),1,0,0);
   ctx.drawImage(gardenHeartLow,0,-38);ctx.restore();
  },
  doorAjar,
  paintCottageLantern(ctx){ctx.drawImage(lanternWall,1095,203);ctx.drawImage(lantern,1095,203);},
  paintCottageDoorRecess(ctx,opening=0){
   ctx.drawImage(doorRecess,1194,215);
   if(opening>0)paintOpenCottageRecess(ctx);
   ctx.drawImage(recessRug,1216,337);ctx.drawImage(doorArchRing,1165,185);
  },
  paintCottageStone(ctx){ctx.drawImage(cottageStone,856,395);ctx.drawImage(hydrangeaStone,985,408);},
  paintFarGap(ctx){if(showWoodland){if(westFarPocket)ctx.drawImage(westFarPocket,0,13);ctx.drawImage(westCottageCoolOpenings,892,0);ctx.drawImage(westCottageFarTrunk,892,0);ctx.drawImage(westGroveNewDepth,832,95);ctx.drawImage(westGroveDepth,861,141);ctx.drawImage(westRoofGapDeep,1012,96);ctx.drawImage(fenceFirstBayDepth,58,216);ctx.drawImage(farGap,384,110);ctx.drawImage(oakForkBacking,242,53);ctx.drawImage(farUnderleaf,620,118);ctx.drawImage(fenceCenterUnderstory,626,244);ctx.drawImage(farTeal,600,91);ctx.drawImage(farCoral,710,125);ctx.drawImage(farUpper,610,65);}},
  paintRoofWestFoliage(ctx,ms){
   if(!showWoodland)return;
   ctx.drawImage(clearingFarStructure,674,0);
   ctx.save();ctx.translate(778,66);ctx.transform(1,0,.009*Math.sin(ms/1550),1,0,0);
   ctx.drawImage(clearingFarSunlitSprays,-104,-66);ctx.restore();
   // Behind the existing individual roof sprigs and well clear of the
   // baked ridge/chimney. The darkest openings are distinct from the
   // swaying, nearer leaves and never carry a second copy of those leaves.
   ctx.drawImage(westWingDarkGrove,1036,0);
   ctx.save();ctx.translate(1108,37);ctx.transform(1,0,.013*Math.sin(ms/1630),1,0,0);
   ctx.drawImage(westWingOlivePlane,-72,-37);ctx.restore();
   ctx.drawImage(roofWoodlandDepth,1284,0);
   ctx.save();ctx.translate(1565,18);
   ctx.transform(1,0,.008*Math.sin(ms/1490),1,0,0);
   ctx.drawImage(roofWoodlandMid,-281,-18);ctx.restore();
   // Fill only the proven fractured east-eave woodland opening.
   // Existing right oak, moving foreground sprays and eave clay stay above.
   ctx.drawImage(eastEaveWoodFork,1613,111);
   ctx.drawImage(eastCanopyShade,1619,85);
   ctx.save();ctx.translate(1655,139);ctx.transform(1,0,.007*Math.sin(ms/1380),1,0,0);
   ctx.drawImage(eastCanopyLobes,-36,-54);ctx.restore();
   ctx.drawImage(westFarBranchDepth,883,25);
   // Foremost far branches hang across the woodland trunk; cutout voids
   // reveal its bark and keep the established apertures separate.
   ctx.save();ctx.translate(944,3);ctx.transform(1,0,.018*Math.sin(ms/1360),1,0,0);
   ctx.drawImage(upperTrunkLeafSprays,0,0,96,43,-51,-3,96,43);ctx.restore();
   ctx.save();ctx.translate(1017,4);ctx.transform(1,0,.015*Math.sin(ms/1430+Math.min(1,ms/1200)),1,0,0);
   ctx.drawImage(upperTrunkLeafSprays,96,0,51,43,-28,-4,51,43);ctx.restore();
   ctx.save();ctx.translate(804,94);ctx.transform(1,0,.007*Math.sin(ms/1670),1,0,0);
   ctx.drawImage(centralFarTealCrown,-54,-5);ctx.restore();
   ctx.save();ctx.translate(828,109);ctx.transform(1,0,.006*Math.sin(ms/1520),1,0,0);
   ctx.drawImage(coralBroadleaf,-33,-4);ctx.restore();
   ctx.save();ctx.translate(938,195);ctx.transform(1,0,.018*Math.sin(ms/1470),1,0,0);
   ctx.drawImage(ivoryBasalFan,-46,-32);ctx.restore();
   ctx.drawImage(westFarHolesDepth,967,141);
   ctx.save();ctx.translate(1011,196);ctx.transform(1,0,.006*Math.sin(ms/1520),1,0,0);
   ctx.drawImage(westFarHolesLeaves,-44,-55);ctx.restore();
   ctx.save();ctx.translate(1026,56);ctx.transform(1,0,.007*Math.sin(ms/1630),1,0,0);
   ctx.drawImage(roofWestFoliage,0,-53);ctx.restore();
   // This spray is behind the descending roof ridge. It contains only
   // branches and blades; an independent fixed clip protects the tile edge.
   ctx.save();ctx.translate(1409,50);ctx.transform(1,0,.012*Math.sin(ms/1590),1,0,0);
   ctx.drawImage(ridgeWestOliveCluster,-40,-32);ctx.restore();
   paintCottageRidgeSpray(ctx,roofRidgeLeafSpray,ms);
   // Rooted behind the tiles; only the exposed tip leans with the breeze.
   ctx.save();ctx.translate(1535,53);ctx.transform(1,0,.022*Math.sin(ms/1380),1,0,0);
   ctx.drawImage(roofChimneySprig,0,-24);ctx.restore();
   // The near offshoot is fixed at the top edge; only the lower tips lean.
   ctx.save();ctx.transform(1,0,ms ? .028*Math.sin(ms/1030) : 0,1,1575,0);
   ctx.drawImage(roofEastHangingLeaf,0,0);ctx.restore();
  },
  paintCottageFarShoot(ctx,ms){
   if(!showWoodland)return;
   ctx.save();ctx.translate(1001,165);ctx.transform(1,0,.007*Math.sin(ms/1040),1,0,0);
   ctx.drawImage(cottageFarShoot,0,-53);ctx.restore();
   // The shaded pendant tier sits under the sunlit fork and above the far opening.
   ctx.save();ctx.translate(920,54);ctx.transform(1,0,.007*Math.sin(ms/1450),1,0,0);
   ctx.drawImage(westGrovePendantUnderleaf,-35,-2);ctx.restore();
   ctx.save();ctx.translate(1046,89);ctx.transform(1,0,.007*Math.sin(ms/1620),1,0,0);
   ctx.drawImage(westWoodlandMiddleDroop,-42,-10);ctx.restore();
   // The upper canopy spray stays anchored to its parent fork.
   ctx.save();ctx.translate(932,24);ctx.transform(1,0,.009*Math.sin(ms/1450),1,0,0);
   ctx.drawImage(westDiagonalCanopySpray,-49,-4);ctx.restore();
   // A far branch forks into the gap and stays behind the nearer shrub.
   ctx.save();ctx.translate(1049,94);ctx.transform(1,0,.009*Math.sin(ms/1510),1,0,0);
   ctx.drawImage(westForkOchreSpray,-59,-47);ctx.restore();
   ctx.save();ctx.translate(993,170);ctx.transform(1,0,.011*Math.sin(ms/1280),1,0,0);
   ctx.drawImage(cottageWestHighOlive,-24,-98);ctx.restore();
   ctx.save();ctx.translate(863,136);ctx.transform(1,0,.006*Math.sin(ms/1410),1,0,0);
   ctx.drawImage(westGroveNewLeaves,-31,-41);ctx.restore();
   ctx.save();ctx.translate(895,181);ctx.transform(1,0,.006*Math.sin(ms/1410),1,0,0);
   ctx.drawImage(westGroveLeaves,-34,-40);ctx.restore();
   ctx.save();ctx.translate(1032,182);ctx.transform(1,0,.006*Math.sin(ms/1410),1,0,0);
   ctx.drawImage(westRoofGapMid,-20,-86);ctx.restore();
  },
  paintFenceTimber(ctx){for(const layer of exactFence)ctx.drawImage(layer,490,166);for(const layer of terminalFence)ctx.drawImage(layer,1034,198);ctx.drawImage(midEastTimber,750,167);ctx.drawImage(westSpanTimber,30,181);ctx.drawImage(centerWestUpright,470,180);ctx.drawImage(middleLowerRailJoints,688,207);},
  makeOutdoorPlants(buffer){return {
   fenceVines:makeBatchShore({registered:fenceVines.filter(p=>!p.name.includes('-distal-')),includeLegacy:false,buffer}),
   garden:makeBatchGarden({goldMoundBase,goldMoundApron,fenceCenterFern,rightVergeSedge,oakUnderstory,gardenDaisy,gardenDaisyFront:gardenDaisyFront.image,gardenLeaf,bedPinkExact,bedLeafExact,bedDaisyExact,bedWhiteCompleteDaisy,bedGoldExact,bedWholeGoldCosmos,bedWholeGoldLowerBlade,bedWholeUpperPink,bedUpperPinkPair,bedFrontPinkExact,bedEastCosmosCrowns,bedFrontPinkPetals,bedSoilExact,bedStonesExact,buffer,registeredCrop:registeredGardenCrop,omit:new Set(['oak-shade-west-daisies','right-root-broad-leaf-shoulder','oak-shade-east-white','oak-shade-east-leaf','fence-ivy-climb','fence-shade-low-west','rail-olive-center-foot','fence-low-white','rail-coral-bloom-foot','rail-white-east','fence-shade-ivory','cottage-verge-leaf-shoulder'])}),
   cottage:makeCottageFlowers({lowerLanternIvy,meadowRearFork,ivoryWallBacking,ivoryWallShoots,blueHydrangea,lupin,windowFlower,wallVine,barrelFlower,white:cottageWhite,nativeVergePink,nativeRearShrub,rearShrub:oakUnderstory,buffer}),
   edge:makeEdgeGrove({rightTrunk,benchSidePendant,nativeCanopy:rightCanopy,rightWholeSunlitLeaf,rightWholeHookedLeaf,oakUnderstory:newLeftThicket,leftPurpleSpires,cornerGroundcover:newRightThicket,buffer,nativeTrunk:true,nativeGround:true,nativeLeftGround:true}),
  };},
  makePondPlants(buffer){return {lilies:makeBatchLilies({native:nativeLilies,buffer,eastLilyStem,lowerEastWaterContact,bronzePadLip,midEastBroadLamina,upperLilyDepth}),shore:makeBatchShore({reed,flowers,westUpperPathArch,westFanArchBlade,westWhiteTwinStems,westTrailFanLeaves,registered:registered.plants,bankRock:registered.rock,middleRock,bendStone,upperSedgeWedge,frontFanBroadBlade,lowerFanSeed,daisyShoulderStone,shoreUpperRecessedRock,upperDaisyKeystone,daisyUpperStone,daisyLowerStone,foregroundCompanionStone,foregroundMainBoulder,fanFootRock:fanShore[2],buffer})};},
  makeOak(buffer){const [trunk,spray,sprayRight,leaf,largerFork]=oak;return makeBatchOak({trunk:trunk.image,spray:spray.image,sprayRight:sprayRight.image,leaf:leaf.image,largerFork:largerFork.image,bounds:{spray:spray.bounds,sprayRight:sprayRight.bounds,leaf:leaf.bounds,largerFork:largerFork.bounds},buffer,nativeFork,nativeWestCrown,nativeEastCrown,nativeUpperBoughs,forkShade,oakTips,oakWestLip,leftDiagonalBranch,leftWholeFoldedLeaf,leftWholeDroopingLeaf,westLowPendantSpray,leftWholePaleLowerLeaf,trunkPlacement:{x:125,y:95,width:375,height:358,shearY:0,native:true}});},
  hasFurniture:!!furniture,
  makeFurniture(buffer){
   if(!furniture)return null;
   const ids=['patio-table','patio-chair-west','patio-chair-east'],crops=new Map();
   return bindPatioArtwork(null,{layout:previewPatioLayout,artParts:Object.fromEntries(furniture.map((image,i)=>{
    const id=ids[i],{dest}=generatedPatioParts[id];
    if(i)return [id,bakePatioStool(image,buffer,i===1?'west':'east',dest)];
    // Keep the original table matte and registration unchanged.
    if(!crops.has(image)){
     const c=buffer(image.naturalWidth,image.naturalHeight),g=c.getContext('2d',{willReadFrequently:true});
     g.drawImage(image,0,0);
     crops.set(image,getCrop(g,image));c.width=c.height=1;
    }
    const [x,y,width,height]=crops.get(image);
    const scale=Math.min(dest.width/width,dest.height/height),w=width*scale,h=height*scale;
    return [id,{image,src:{x,y,width,height},dest:{x:dest.x+(dest.width-w)/2,y:dest.y+dest.height-h,width:w,height:h}}];
   }))});
  },
  makePlate(buffer){
   const nativeFar=makeBatchShore({registered:fenceVines.filter(p=>p.name.includes('-distal-')),includeLegacy:false,buffer});
   return makeFarBackground({previous:plateImage,clean,westEaveSeam,northRoofMatte,roofWestEdgeFlecks,eastRoofWear,gableCapWear,barrelHoopWear,shoreDaisyRearAnchor,cottageWhiteRootContact,fenceFootContact,westRearLeaf,fenceWestGap,westWoodlandBacking,westVoidNative,fenceEastFootShadow,fenceEastPaleSlab,fenceEastTerminalPlantingDepth,fanBankGround:fanShore.slice(0,2),treeAtlases,nativeFar,buffer,show:showWoodland});
  },
  makeSun(buffer,waterClip,oak,plant,shore,plate,plants,shorePoints){
   const plantCaster=plant.caster?[plant.caster]:[];
   return makeBatchSun({buffer,waterClip,localOak:oak,shorePoints,exactGround,exactReflection,exactReflectionShadow,exactReflectionSky,casters:[
    {...oak.casterBounds,depth:oak.root.y,authoredGround:true,revisionAt:oak.casterRevision,paint(ctx,ms){oak.paintCaster(ctx,ms);}},
    ...plantCaster,...shore.casters,...(plate.caster?[plate.caster]:[]),
    ...plants.garden.casters,...plants.cottage.casters.map(c=>({...c,revision:c.frames,shadowAlpha:.72})),...plants.edge.casters,
   ]});
  },
  makePlant(buffer,box){
   if(variant==='low')return makeBatchPlant(plantImage,buffer,box);
   const layer=makeNativeHostaRig({parts:hosta,buffer});
   return variant==='still'?{caster:{...layer.caster,raster(){return layer.caster.raster(0);}},paint(ctx,_ms,ground=true){layer.paint(ctx,0,ground);}}:layer;
  }
 };
}
let roofRidgePocket;
function paintCottageRidgeSpray(ctx,image,ms){
 if(!roofRidgePocket){
  const p=new Path2D();p.moveTo(1324,0);p.lineTo(1394,0);p.lineTo(1394,49);
  p.lineTo(1373,46);p.lineTo(1361,43);p.lineTo(1347,36);p.lineTo(1335,30);p.lineTo(1324,25);p.closePath();
  roofRidgePocket=p;
 }
 ctx.save();ctx.clip(roofRidgePocket);
 ctx.translate(1328,46);ctx.transform(1,0,.014*Math.sin(ms/1420),1,0,0);
 ctx.drawImage(image,0,-46);ctx.restore();
}
function getCrop(ctx,img){
 const w=img.naturalWidth,h=img.naturalHeight;
 const {data}=ctx.getImageData(0,0,w,h);
 let left=w,top=h,right=-1,bottom=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(data[(y*w+x)*4+3]>=96){
  left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);
 }
 if(right<0)throw Error('No foreground alpha');
 const a=Math.max(0,left-2),b=Math.max(0,top-2);
 return [a,b,Math.min(w,right+3)-a,Math.min(h,bottom+3)-b];
}
function makeBatchPlant(img,buffer,{x,y,width,height}){
 const mask=buffer(img.naturalWidth,img.naturalHeight),mc=mask.getContext('2d',{willReadFrequently:true});
 mc.drawImage(img,0,0);
 const crop=getCrop(mc,img),ratio=Math.min((width-12)/crop[2],(height-18)/crop[3]);
 const w=Math.round(crop[2]*ratio),h=Math.round(crop[3]*ratio);
 const left=Math.round(x+151-w/2),top=Math.round(y+192-h);
 const plant=buffer(w,h),p=plant.getContext('2d');p.imageSmoothingQuality='high';p.drawImage(img,...crop,0,0,w,h);
 mask.width=1;mask.height=1;
 const shade=buffer(w,h),s=shade.getContext('2d');s.drawImage(plant,0,0);
 s.globalCompositeOperation='source-in';s.fillStyle='#292f16';s.fillRect(0,0,w,h);
 return {
  paint(ctx,ms){
   // Continuous bending by height. Soil and base stay fixed. The shadow
   // uses the same displaced rows and therefore follows the image, not the ground.
   const rows=28,seconds=ms/1000;
   ctx.save();ctx.translate(left+w*.53,top+h-10);ctx.scale(1,.20);
   const contact=ctx.createRadialGradient(0,0,0,0,0,w*.33);
   contact.addColorStop(0,'rgba(29,26,14,.40)');contact.addColorStop(1,'rgba(29,26,14,0)');
   ctx.fillStyle=contact;ctx.fillRect(-w*.34,-w*.34,w*.68,w*.68);ctx.restore();
   const wind=ms===0?0:Math.sin(seconds*1.85)*4.6+Math.sin(seconds*3.05+.49)*1.9;
   function bend(sample){const reach=1-sample;return wind*reach*reach+(ms?Math.sin(seconds*3.8+sample*7)*.8*reach:0);}
   ctx.save();
   ctx.imageSmoothingEnabled=true;
   ctx.globalAlpha=.19;
   for(let i=0;i<rows;i++){
    const a=Math.round(h*i/rows),b=Math.round(h*(i+1)/rows);if(b<=a)continue;
    const shift=bend((a+b)/(2*h));
    ctx.drawImage(shade,0,a,w,b-a,left+13+shift+(h-a)*.06,top+h-4+(h-a)*.13,w,Math.max(1,(b-a)*.13));
   }
   ctx.restore();
   ctx.imageSmoothingEnabled=true;
   for(let i=0;i<rows;i++){
    const a=Math.round(h*i/rows),b=Math.round(h*(i+1)/rows);if(b<=a)continue;
    ctx.drawImage(plant,0,a,w,b-a,left+bend((a+b)/(2*h)),top+a,w,b-a);
   }
  }
 };
}


// The perspective of the room beyond the door is unchanged. Only the
// exposed left recess is painted without its old stationary oak insert.
let clearRecess;
function paintOpenCottageRecess(ctx){
 if(!clearRecess){
  clearRecess=document.createElement('canvas');clearRecess.width=55;clearRecess.height=132;
  const g=clearRecess.getContext('2d'),data=g.createImageData(55,132);
  for(let y=0;y<132;y++)for(let x=0;x<55;x++){
   const p=(y*55+x)*4,t=x/54,v=y/131;
   const noise=(Math.sin(x*9.81+y*17.52)+Math.sin(x*.37+y*.21))*.85;
   const color=.54+.31*Math.sin(t*1.21)+.12*Math.sin(v*2.8)+noise*.013;
   data.data[p]=108*color;data.data[p+1]=67*color;data.data[p+2]=38*color;
   data.data[p+3]=255*Math.min(1,Math.max(0,(t-.03)*21),Math.max(0,(1-t)*5),Math.max(0,v*16),Math.max(0,(1-v)*11));
  }
  g.putImageData(data,0,0);
 }
 ctx.drawImage(clearRecess,1194,221);
}
