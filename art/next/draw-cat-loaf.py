#!/usr/bin/env python3
"""Author a grounded tuck, quiet rest and rise from the released SE cat."""
import base64,json,runpy
from math import cos,sin,hypot
from pathlib import Path
HERE=Path(__file__).resolve().parent
ROOT=HERE.parent.parent
mesh=runpy.run_path(str(HERE/'draw-cat-stretch.py'))
gro=runpy.run_path(str(HERE/'draw-cat-groom.py'))
Cel,smooth,raster_mesh=map(mesh.get,('Cel','smooth','raster_mesh'))
read_png,source_cel=map(gro.get,('read_png','source_cel'))
W,H,LEFT,FOOT=53,51,4,26
# Heads and shoulders follow separate arcs. At rest the paws are under fur,
# not attenuated in alpha or removed by a floor clipping rectangle.
POSES=[
 ('seated',0,0,0,0,0),
 ('wake-down',.14,.00,0,.02,0),
 ('fold-far-wrist',.29,.20,0,.045,0),
 ('fold-near-wrist',.57,.66,0,.09,.02),
 ('settle-on-chest',.85,.89,0,.13,.06),
 ('tucked',1,1,0,.157,.09),
 ('rest-inhale-one',1,1,.24,.156,.09),
 ('rest-inhale-two',1,1,.47,.153,.09),
 ('rest-inhale-three',1,1,.69,.15,.09),
 ('rest-exhale',1,1,.32,.158,.09),
 ('head-up',.88,.96,.13,.07,.035),
 ('far-foot-under',.68,.67,0,.035,0),
 ('front-paws-plant',.34,.27,0,.012,0),
 ('shoulders-rise',.10,.07,0,0,0),
 ('ready-sit',0,0,0,0,0),
 ('stand-weight-forward',-1,0,0,0,0),
 ('stand',-2,0,0,0,0),
 ('load-front-soles',-3,0,0,0,0),
 ('hips-start-rising',-4,0,0,0,0),
 ('rear-joints-open',-5,0,0,0,0),
 ('shift-load-to-all-paws',-6,0,0,0,0),
]
def groom_cel(i):
 folder=HERE/'source/actors'
 x,y,w,h=json.loads((folder/'cat-face-groom-authored.json').read_text())[i]['rect']
 sw,sh,rgba=read_png(folder/'cat-face-groom-authored.png')
 cel=Cel(w,h)
 for j in range(h):cel.buf[j*w*4:(j+1)*w*4]=rgba[((y+j)*sw+x)*4:((y+j)*sw+x+w)*4]
 return cel

# Key landmarks measured in the original camera's front three-quarter pose.
# Cuff-like ellipses are deliberately not used as the entire front limb:
# the near shoulder→elbow→wrist path and the shorter far limb carry
# weight separately. The last arc places two small toes against the chest.
FOREPAWS={
 'fold-near-wrist':(((27.8,36.0),(27.2,41.4),(29.3,43.9),(30.6,46.45)),((35.0,37.4),(35.6,42.0),(36.9,44.0),(39.3,45.7)),.52),
 'settle-on-chest':(((28.0,38.0),(25.8,42.1),(30.2,44.4),(31.8,46.6)),((34.7,39.0),(34.3,42.8),(37.3,44.1),(40.2,45.6)),.85),
 'tucked':(((28.4,39.0),(25.7,42.8),(30.2,44.3),(31.9,46.85)),((35.0,39.4),(35.1,43.3),(37.6,44.3),(40.4,45.8)),1),
 'head-up':(((28.1,37.5),(25.7,42.1),(30.0,44.5),(31.8,46.9)),((35.5,37.5),(35.0,42.8),(37.6,44.6),(40.4,45.9)),.93),
 'front-paws-plant':(((28.1,34.6),(28.1,39.8),(28.7,45.6),(30.0,47.65)),((35.4,35.1),(35.4,41.9),(36.4,46.3),(37.8,47.45)),.40),
 'far-foot-under':(((27.9,36.6),(26.8,41.4),(29.7,44.1),(31.4,46.7)),((34.9,37.7),(35.5,41.9),(36.4,44.4),(38.4,46.5)),.62)
}
def paint_forepaws(cel,label,breath):
 near,far,settle=FOREPAWS.get(label,FOREPAWS['tucked'])
 def mix(a,b,t):return tuple(x+(y-x)*t for x,y in zip(a,b))
 def ellipse(x,y,cx,cy,w,h):
  return (hypot((x-cx)/w,(y-cy)/h)-1)*min(w,h)
 def tube(x,y,a,b,ra,rb):
  x0,y0=a;dx,dy=b[0]-x0,b[1]-y0;n=dx*dx+dy*dy
  k=max(0,min(1,((x-x0)*dx+(y-y0)*dy)/n))
  return hypot(x-x0-dx*k,y-y0-dy*k)-((1-k)*ra+k*rb)
 def over(i,weight,rgb):
  weight=max(0,min(1,weight))
  if weight<=.002:return
  aa=cel.buf[i+3]*(1-weight)/255
  ap=weight+aa
  cel.buf[i:i+4]=bytes([round((x*weight+cel.buf[i+k]*aa)/ap) for k,x in enumerate(rgb)]+[round(ap*255)])
 def shaped(x,y,limb,radii):
  shoulder,elbow,wrist,toes=limb
  a,b,c,d=radii
  return min(tube(x,y,shoulder,elbow,a,b),tube(x,y,elbow,wrist,b,c),
             tube(x,y,wrist,toes,c,d),ellipse(x,y,*toes,d+1.10,d-.54))
 seam=(83,61,49)
 for y in range(34,51):
  for x in range(16,49):
   pos=(y*W+x)*4
   # Never erase the cat's original neck glaze or rear haunch. The fold
   # is reconstructed only where old wrists used to cut through it.
   mask=smooth(17,24,x)*smooth(36.3+smooth(35,45,x)*1.05,41,y)*(1-smooth(43,49,x))
   a=cel.buf[pos+3]
   cel.buf[pos+3]=round(a*(1-mask))
   contact=min(ellipse(x,y,21.5,43.9-.20*breath,8.4,6.35),
      ellipse(x,y,30.9,42.1-.15*breath,10.2,5.1+settle*1.15),
      ellipse(x,y,34.0,39.1,7.0,5.2))
   oc=1-smooth(-.45,.60,contact)
   # Local fur shading, original body color, a darker underside rather
   # than the old uniform beige "foam" hiding both wrists.
   belly=smooth(0,1,max(0,min(1,(47-y)*.14+(x-24)*.021)))
   tint=mix((92,66,51),(161,121,93),belly)
   edge=smooth(-1.5,.1,contact)*smooth(43,50,y)*.62
   over(pos,oc*mask,mix(tint,seam,edge))
   ix=34.6+.85*settle
   if cel.buf[pos+3]>120:
    divide=(1-smooth(.2,1.7,abs(x-ix)))*smooth(42.0,44.7,y)*(1-smooth(46.5,49.0,y))
    over(pos,.27*divide,(87,59,51))
   for limb,r,bright,dark,seamWeight in (
     (far,(3.15,2.55,1.9,2.3),(211,179,151),(122,85,68),.71),
     (near,(3.45,2.8,2.15,2.85),(247,224,196),(144,103,81),.79)):
    dist=shaped(x,y,limb,r)
    aa=(1-smooth(-.5,.61,dist))*smooth(35.3,38.6,y)
    if aa<.006:continue
    # A soft dark contact edge only under each actual paw, not a rim
    # or black kink along the softened joint into the shoulder.
    toeX,toeY=limb[-1]
    light=max(0,min(1,(toeY-y)*.23+(toeX-x)*.038+.30))
    edge=smooth(-1.15,.32,dist)*smooth(40,46,y)*seamWeight
    c=mix(mix(dark,bright,light),seam,edge*max(0,min(1,(y-40)*.26)))
    # Two faint convex toe divisions on the near ivory paw. Their depth
    # is measured in subpixels; no colored line cuts through the forearm.
    if limb is near:
     dots=max(0,1-abs(x-toeX+.8)*1.8)+max(0,1-abs(x-toeX-1.1)*1.8)
     detail=min(1,dots)*smooth(toeY+.5,toeY+2.4,y)*.15
     c=mix(c,seam,detail)
    over(pos,aa,c)
 return cel

def paint(base,key,rise,standing,extra=None):
 _,drop,fold,breath,roll,eyes=key
 out=Cel(W,H)
 if drop<=0:
  out.paste(extra[drop] if drop<-2 else standing if drop==-2 else rise if drop==-1 else base,LEFT,0)
  return out
 def joint(x,y):
  head=smooth(13,21,x)*(1-smooth(33,46,y))
  u,v=x-28,y-25
  flank=(1-smooth(14,28,x))*smooth(22,34,y)*(1-smooth(43,50,y))
  neck=smooth(12,23,x)*(1-smooth(30,50,y))
  tail=(1-smooth(10,23,x))*(1-smooth(20,43,y))
  px=x+LEFT-1.8*drop*neck + head*((cos(roll)-1)*u-sin(roll)*v)
  py=y+11.5*head*drop+head*(sin(roll)*u+(cos(roll)-1)*v)
  px-=2.9*fold*flank;py-=breath*flank
  py+=11.1*drop*tail;px-=1.7*drop*tail
  # Rear foot and rump stay over the same patch of ground. Each front
  # wrist draws inward under the chest after its own load is released.
  far=smooth(31,38,x)*smooth(36,50,y)
  near=smooth(17,23,x)*(1-smooth(28,32,x))*smooth(32,50,y)
  px-=3.0*fold*far+4.9*fold*near
  py-=(4.5*fold*far+6.3*fold*near)
  # Preserve underlying expressive mark; a small contact-independent eyelid
  # relaxation at settled hold is a local change, not an eye replacement.
  py+=eyes*(y-23)*(1-smooth(3,7,hypot(x-29,y-23)))
  return px,py
 cel=raster_mesh(base,out,joint)
 if key[0] in FOREPAWS or key[0].startswith('rest-'):
  return paint_forepaws(cel,key[0],breath)
 return cel

def register_rise(seat,brace,t):
 # Landmarks of the two actual released endpoints. The pupils and both ear
 # bases are separate correspondences so the same face turns once, never
 # half-dissolves over an unmatched pupil. Rear pelvis follows shoulders.
 src=[(8,10),(13,23),(19,5),(37,4),(20,15),(35,16),(28,22),
  (37,21),(35,27),(33,31),(25,36),(12,38),(11,46),(22,50),(31,47)]
 end=[(8,10),(12,23),(21,5),(39,3),(21,15),(36,15),(29,21),
  (38,21),(36,26),(34,30),(26,35),(11,34),(10,45),(22,50),(31,46)]
 marks=[]
 for i,((x,y),(u,v)) in enumerate(zip(src,end)):
  step=t*t if i in (11,12) else t
  marks.append((x+(u-x)*step,y+(v-y)*step))
 out=Cel(45,51); sample=gro['premul']
 for y in range(51):
  for x in range(45):
   ax=ay=bx=by=ws=0
   for (mx,my),(sx,sy),(tx,ty) in zip(marks,src,end):
    w=1/(1+(mx-x)**2+(my-y)**2)**2
    ax+=(sx-mx)*w;ay+=(sy-my)*w;bx+=(tx-mx)*w;by+=(ty-my)*w;ws+=w
   ground=max(0,min(1,(50-y)/4))
   sx,sy=x+ax/ws*ground,y+ay/ws*ground
   bx,by=x+bx/ws*ground,y+by/ws*ground
   # One aligned anatomy owns the entire face (ears, pupils, whisker
   # line). Only the chest/tail registration seam can mix textures.
   head=smooth(13,18,x)*(1-smooth(31,36,y))
   k=t+(float(t>=.5)-t)*head
   def crisp(u):
    n=int(u//1);f=u-n
    return n+max(0,min(1,.5+(f-.5)*(1+.58*head)))
   ar,aa=sample(seat,crisp(sx),crisp(sy))
   br,ba=sample(brace,crisp(bx),crisp(by))
   # Keep the registered silhouette continuous independently of which
   # material owns the facial feature. At a newly exposed edge, use the
   # actually present fur pigment instead of blending with black.
   alpha=(1-t)*aa+t*ba
   if alpha<2:continue
   shade=(1-k)*aa+k*ba
   if shade<2: rgb=ar if aa>=ba else br;shade=max(aa,ba)
   else: rgb=[(1-k)*c+k*d for c,d in zip(ar,br)]
   q=(y*45+x)*4
   out.buf[q:q+4]=bytes([round(c/shade) for c in rgb]+[round(alpha)])
 return out

def doze(tucked,amount):
 # Resting skull nods around the attached lower cheek. Chest, tail,
 # belly and both folded paws retain their already grounded pixels.
 def sample(x,y):
  ix,iy=int(x//1),int(y//1);fx,fy=x-ix,y-iy
  v=[0,0,0];a=0
  for i,j,w in ((ix,iy,(1-fx)*(1-fy)),(ix+1,iy,fx*(1-fy)),(ix,iy+1,(1-fx)*fy),(ix+1,iy+1,fx*fy)):
   if 0<=i<W and 0<=j<H:
    k=(j*W+i)*4;weight=w*tucked.buf[k+3];a+=weight
    for ch in range(3):v[ch]+=weight*tucked.buf[k+ch]
  return bytes([round(c/a) for c in v]+[round(a)]) if a>=1 else bytes(4)
 result=Cel(W,H);result.buf[:]=tucked.buf
 angle=.28*amount;c,s=cos(angle),sin(angle)
 for y in range(8,47):
  for x in range(17,52):
   sx,sy=x,y
   for step in range(7):
    head=smooth(17,26,sx)*(1-smooth(39,46,sy))
    u,v=sx-29,sy-34
    dx=(.5*amount+(c-1)*u-s*v)*head
    dy=(2.8*amount+s*u+(c-1)*v)*head
    sx,sy=x-dx,y-dy
   i=(y*W+x)*4;result.buf[i:i+4]=sample(sx,sy)
 return result

def main():
 atlas=Cel(W*6,H*4); base=groom_cel(14);rise=groom_cel(19);standing=source_cel();frames=[]
 # Both original endpoints stay unchanged; only the formerly abrupt
 # transition between fully seated and the near-standing key is rebuilt.
 extra={-i:register_rise(base,rise,t) for i,t in zip(range(3,7),(.18,.36,.57,.79))}
 for i,key in enumerate(POSES):
  cel=paint(base,key,rise,standing,extra);x=i%6*W;y=i//6*H;atlas.paste(cel,x,y)
  frames.append(dict(rect=[x,y,W,H],foot=FOOT,phase=key[0]))
 tucked=paint(base,POSES[5],rise,standing,extra)
 for i,(label,weight) in enumerate((('doze-shallow',.32),('doze-lower',.66),('doze-nose-settled',1)),21):
  x=i%6*W;y=i//6*H
  atlas.paste(doze(tucked,weight),x,y)
  frames.append(dict(rect=[x,y,W,H],foot=FOOT,phase=label))
 d=HERE/'source/actors';png=d/'cat-loaf-authored.png';atlas.png(png)
 (d/'cat-loaf-authored.json').write_text(json.dumps(frames,indent=2)+'\n')
 src='data:image/png;base64,'+base64.b64encode(png.read_bytes()).decode()
 (ROOT/'rpg/target-authored-cat-loaf.js').write_text('// Rebuild with python3 art/next/draw-cat-loaf.py.\nexport const catLoafAsset='+json.dumps(dict(source=src,frames=frames),separators=(',',':'))+';\n')
if __name__=='__main__':main()
