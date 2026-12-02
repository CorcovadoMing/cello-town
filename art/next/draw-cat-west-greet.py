#!/usr/bin/env python3
"""Original west-facing cat raises its muzzle when it meets the heroine’s eye."""
from pathlib import Path
import json,runpy
from math import sin,cos,hypot
here=Path(__file__).resolve().parent
src=here/'source/actors'
h=runpy.run_path(str(here/'draw-hero-notice.py'))
Cel,read_png,write_compact,smooth=(h[x] for x in ('Cel','read_png','write_compact','smooth'))
bx,by,bw,bh=json.loads((src/'cat-walk-authored.json').read_text())[6]['rect']
W,H,pad=66,51,3
w,_,raw=read_png(src/'cat-walk-authored.png')
base=Cel(W,H)
for y in range(H):
 a=((by+y)*w+bx)*4;k=(y*W+pad)*4
 base.buf[k:k+bw*4]=raw[a:a+bw*4]
def sample(img,x,y):
 ix,iy=int(x//1),int(y//1);fx,fy=x-ix,y-iy
 v=[0,0,0];a=0
 for i,j,w in ((ix,iy,(1-fx)*(1-fy)),(ix+1,iy,fx*(1-fy)),(ix,iy+1,(1-fx)*fy),(ix+1,iy+1,fx*fy)):
  if 0<=i<W and 0<=j<H:
   z=(j*W+i)*4;k=w*img.buf[z+3];a+=k
   for c in range(3):v[c]+=k*img.buf[z+c]
 return v,a
head=Cel(W,H)
torso=Cel(W,H);torso.buf[:]=base.buf
for y in range(H):
 for x in range(W):
  i=(y*W+x)*4
  weight=(1-smooth(32,39,x))*(1-smooth(24+min(11,max(0,(33-x)*.65)),29+min(11,max(0,(33-x)*.65)),y))
  if not weight:continue
  head.buf[i:i+4]=base.buf[i:i+4]
  head.buf[i+3]=round(base.buf[i+3]*weight)
  torso.buf[i+3]=round(base.buf[i+3]*(1-weight))
def pose(weight):
 if not weight:return base
 out=Cel(W,H);out.buf[:]=base.buf
 a=.43*weight;co,si=cos(a),sin(a)
 anchor=(23,25)
 shift=(.8*weight,-2.7*weight)
 for y in range(0,41):
  for x in range(0,41):
   u,v=x-anchor[0]-shift[0],y-anchor[1]-shift[1]
   sx,sy=anchor[0]+co*u+si*v,anchor[1]+co*v-si*u
   rgb,aa=sample(head,sx,sy)
   z=(y*W+x)*4;aa0=torso.buf[z+3]*(1-aa/255);ap=aa+aa0
   out.buf[z:z+4]=bytes([round((c+torso.buf[z+k]*aa0)/ap) for k,c in enumerate(rgb)]+[round(ap)]) if ap>=1 else bytes(4)
 return out
weights=[0,.23,.53,.77,1]
atlas=Cel(W*len(weights),H)
for i,k in enumerate(weights):atlas.paste(pose(k),i*W,0)
write_compact(atlas,src/'cat-west-greet.png')
(src/'cat-west-greet.json').write_text(json.dumps([{'rect':[i*W,0,W,H],'foot':33} for i in range(len(weights))],indent=2)+'\n')
