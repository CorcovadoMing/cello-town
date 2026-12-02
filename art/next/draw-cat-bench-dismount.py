#!/usr/bin/env python3
"""Author west bench dismount keys from the actual directional cat plates."""
from pathlib import Path
import json,runpy
from math import floor
here=Path(__file__).resolve().parent
m=runpy.run_path(str(here/'draw-hero-notice.py'))
Cel,read_png,write_compact,smooth=[m[n] for n in ('Cel','read_png','write_compact','smooth')]
src=here/'source/actors'
j=json.loads((src/'cat-walk-authored.json').read_text())
W,H,F=74,58,36
sw,sh,data=read_png(src/'cat-walk-authored.png')
def source(n):
 f=j[n];x,y,w,h=f['rect'];foot=f['foot'];c=Cel(W,H)
 for v in range(h):
  a=((H-h+v)*W+F-foot)*4;b=((y+v)*sw+x)*4
  c.buf[a:a+w*4]=data[b:b+w*4]
 return c
def sample(img,x,y):
 x0,y0=floor(x),floor(y);u,v=x-x0,y-y0
 alpha=0;rgb=[0,0,0]
 for i,j,f in ((x0,y0,(1-u)*(1-v)),(x0+1,y0,u*(1-v)),(x0,y0+1,(1-u)*v),(x0+1,y0+1,u*v)):
  if not 0<=i<W or not 0<=j<H:continue
  q=(j*W+i)*4;a=img.buf[q+3]*f;alpha+=a
  for k in range(3):rgb[k]+=img.buf[q+k]*a
 return bytes([round(b/alpha) for b in rgb]+[round(alpha)]) if alpha>=.5 else bytes(4)
def folded(n,dip,reach,side):
 b=source(n);c=Cel(W,H);c.buf[:]=b.buf
 for y in range(5,51):
  for x in range(2,W-1):
   sx,sy=x,y
   for _ in range(5):
    face=(1-smooth(31,47,sy))*(1-smooth(18,31,abs(sx-(29 if side else 36))))
    shoulder=smooth(28,37,sy)*(1-smooth(44,51,sy))*(1-smooth(16,31,abs(sx-34)))
    sx=x+reach*face;sy=y-dip*face-1.55*shoulder
   q=(y*W+x)*4;c.buf[q:q+4]=sample(b,sx,sy)
 return c
frames=[folded(0,9.0,0,False),folded(7,8.0,1.2,True),folded(6,7.4,2.3,True),
        folded(30,1.2,2.2,True),folded(14,1.3,1.3,True)]
atlas=Cel(W*len(frames),H)
for i,c in enumerate(frames):atlas.paste(c,i*W,0)
write_compact(atlas,src/'cat-bench-dismount-west.png')
