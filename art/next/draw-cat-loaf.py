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
 # Hand shape the belly contact/coat bridge when both forepaws disappear.
 # Pigment comes from the released inner chest/legs and is fully opaque within
 # the outline so grass cannot leak through the resting body.
 if fold>.60:
  for y in range(39,51):
   for x in range(12,39):
    rx=(x-24.7)/13.2
    ry=(y-43.65)/6.4
    d=hypot(rx,ry)
    if d>1.02:continue
    q=(y*W+x)*4
    interior=cel.buf[q+3]>235 and y<46
    if interior:
     # Carry the chest tone across the *internal* edge of the
     # disappearing wrist, not over the visible lower outline.
     edge=(1-smooth(.47,.98,d))*smooth(39.0,44.5,y)*.78
     a=edge*smooth(.66,1,fold)*255
    else:a=(1-smooth(.91,1.02,d))*smooth(.60,1,fold)*255
    if a<2:continue
    rem=(1-a/255)*cel.buf[q+3]
    source=[(104,78,63),(174,138,106),(226,187,155)]
    light=1-smooth(.40,.98,d)
    v=min(1,max(0,light+(23-x)*.013+(46-y)*.034))
    j=min(1,int(v*2));f=v*2-j
    c=[round((source[j][k]*(1-f)+source[j+1][k]*f)*a/(a+rem)+cel.buf[q+k]*rem/(a+rem)) for k in range(3)]
    cel.buf[q:q+4]=bytes(c+[round(a+rem)])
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
