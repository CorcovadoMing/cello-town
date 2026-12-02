#!/usr/bin/env python3
"""Register six generated whole rear heroine keys and rig her existing independent luggage."""
from pathlib import Path
import runpy
from math import floor, ceil, sin, cos
HERE=Path(__file__).resolve().parent
source=HERE/'source/actors'
h=runpy.run_path(str(HERE/'draw-hero-notice.py'))
Cel,read_png,write_compact=(h[x] for x in ('Cel','read_png','write_compact'))
identity=runpy.run_path(str(HERE/'hero-cello-identity.py'))
W,H=152,169
# Native registration from the complete sprites. Shares a planted boot
# baseline; x is the midpoint of the boot pair rather than the advancing arm.
# The articulated pose supplies body, clothes, and boots. Identity materials
# keep her own hair/face at the authored shoulder travel across those poses.
keys=[(25,327,181.,0.,0.,0.),(390,688,543.,.1,2.,.005),
 (748,1077,899.5,.35,-2.,.012),(1111,1458,1258.,.78,-5.5,.018),
 (1481,1810,1624.,.37,-1.75,.009),(1842,2140,1990.5,.1,.7,.003)]
iw,ih,ip=read_png(source/'hero-room-cello-rear-keys.png')
cw,ch,cp=read_png(source/'hero-strap-case-n.png')
assert (cw,ch)==(W*6,H)
def area(w,a,b,step,lo,hi,i):
 q0=(i-a)/step+b;q1=q0+1/step
 return [(max(lo,min(hi,j)),min(q1,j+1)-max(q0,j)) for j in range(floor(q0),ceil(q1))]
def native(cfg):
 left,right,foot,*_=cfg;s=139/560
 out=Cel(W,H)
 ys=[area(ih,168,631,s,0,ih-1,y) for y in range(H)]
 xs=[area(iw,76.5,foot,s,left,right,x) for x in range(W)]
 for y in range(17,H):
  for x in range(40,149):
   a=0;rgb=[0.,0.,0.]
   for sy,dy in ys[y]:
    for sx,dx in xs[x]:
     off=(sy*iw+sx)*4;weight=ip[off+3]*dx*dy
     a+=weight
     for k in range(3):rgb[k]+=ip[off+k]*weight
   op=round(a*s*s)
   if op<14:continue
   pixel=[round(q/a) for q in rgb]
   # Remove chroma along semitransparent generated cutout edges, not
   # opaque hair/cloth highlights. Original Town shadows are deep brown.
   if op<210 and pixel[0]>100 and pixel[1]<15 and pixel[2]<15:
    pixel=[90,47,35]
   off=(y*W+x)*4;out.buf[off:off+4]=bytes(pixel+[op])
 return out
def rig(cfg):
 _,_,_,dx,dy,angle=cfg
 out=Cel(W,H)
 for y in range(11,153):
  for x in range(30,119):
   u=x-76-dx;v=y-95-dy
   sx=round(76+cos(angle)*u+sin(angle)*v)
   sy=round(95-sin(angle)*u+cos(angle)*v)
   if 0<=sx<W and 0<=sy<H:
    k=(sy*cw+sx)*4;j=(y*W+x)*4;out.buf[j:j+4]=cp[k:k+4]
 return out
body=Cel(W*len(keys),H);case=Cel(body.w,H);merged=Cel(body.w,H)
for i,key in enumerate(keys):
 b=identity['draw']('n',native(key),i);c=rig(key)
 body.paste(b,i*W,0);case.paste(c,i*W,0)
 # Rear view sees luggage in front of her jacket, never in place of it.
 frame=h['composite'](c,b,Cel(W,H),True)
 if not i:frame=identity['first']('hero-idle-strap-n')
 merged.paste(frame,i*W,0)
write_compact(body,source/'hero-room-cello-rear-body.png')
write_compact(case,source/'hero-room-cello-rear-case-rig.png')
write_compact(merged,source/'hero-room-cello-tiptoe.png')
