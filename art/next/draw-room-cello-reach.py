#!/usr/bin/env python3
"""Registered near hand reaches the actual cello edge in the approved room."""
from pathlib import Path
import runpy
from math import hypot
HERE=Path(__file__).resolve().parent
source=HERE/'source/actors'
h=runpy.run_path(str(HERE/'draw-hero-notice.py'))
Cel,read_png,write_compact,smooth=(h[x] for x in ('Cel','read_png','write_compact','smooth'))
W,H=152,169
def layers(n):
 w,h,px=read_png(source/f'hero-strap-{n}-n.png');assert (w,h)==(W*6,H)
 c=Cel(W,H)
 for y in range(H):c.buf[y*W*4:(y+1)*W*4]=px[y*w*4:y*w*4+W*4]
 return c
body,case,strap=map(layers,('body','case','accessory'))
def composite(actor):
 out=Cel(W,H);out.buf[:]=actor.buf
 for top in (strap,case):
  for i in range(0,len(out.buf),4):
   if top.buf[i+3]:out.buf[i:i+4]=top.buf[i:i+4]
 return out
def tube(x,y,a,b,r,s):
 ax,ay=a;bx,by=b;u,v=bx-ax,by-ay
 k=min(1,max(0,((x-ax)*u+(y-ay)*v)/(u*u+v*v)))
 r=r+(s-r)*k
 return hypot(x-ax-u*k,y-ay-v*k)-r
def draw(pose):
 if not pose:return composite(body)
 elbow,wrist,tip=pose
 out=Cel(W,H);out.buf[:]=body.buf
 shoulder=(105,105); cuff=tuple(a+(b-a)*.42 for a,b in zip(elbow,wrist)); handbase=tuple(a+(b-a)*.55 for a,b in zip(wrist,tip))
 for y in range(63,118):
  for x in range(105,136):
   i=(y*W+x)*4
   # Supersampled connected cloth at shoulder, sewn cuffs, rounded
   # narrow fingers. Both outline and shading are sprite-local.
   tubeDist=min(tube(x,y,shoulder,elbow,6.6,5.2),tube(x,y,elbow,cuff,5.2,3.6))
   skin=min(tube(x,y,cuff,wrist,3.55,2.85),tube(x,y,wrist,handbase,2.85,3.0),tube(x,y,handbase,tip,3.0,2.45))
   dist=min(tubeDist,skin)
   alpha=1-smooth(-.65,.68,dist)
   if alpha<=0:continue
   material=(199,146,107) if skin<tubeDist-.28 else (218,201,164)
   edge=smooth(-2.9,-.85,dist)
   light=max(-18,min(12,(y-wrist[1])*.38+(122-x)*1.85))
   col=[round(c*(1-edge)+(96,72,52)[k]*edge+light*(1-edge)) for k,c in enumerate(material)]
   oa=out.buf[i+3]/255*(1-alpha);a=oa+alpha
   out.buf[i:i+4]=bytes([round((q*alpha+out.buf[i+k]*oa)/a) for k,q in enumerate(col)]+[round(255*a)])
 return composite(out)
keys=[None,((116,107),(119,97),(121,94)),((121,101),(123,87),(124,83)),
 ((122,94),(123.4,78),(122,73)),((122,91),(123.2,75.8),(122,70.9))]
atlas=Cel(W*len(keys),H)
for i,k in enumerate(keys):atlas.paste(draw(k),i*W,0)
write_compact(atlas,source/'hero-room-cello-reach.png')
