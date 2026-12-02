#!/usr/bin/env python3
"""Desk read: front-anchored neck/shoulder keys from the original north-facing layers."""
import runpy
from pathlib import Path
from math import cos,sin
here=Path(__file__).resolve().parent
tool=runpy.run_path(str(here/'draw-hero-notice.py'))
Cel,read_png,write_compact,smooth,bilinear=[tool[n] for n in ('Cel','read_png','write_compact','smooth','bilinear')]
W,H=152,169
src=here/'source/actors'
def first(name):
 w,h,raw=read_png(src/('hero-strap-'+name+'-n.png'));assert (w,h)==(W*6,H)
 c=Cel(W,H)
 for y in range(H):c.buf[y*W*4:(y+1)*W*4]=raw[y*w*4:(y*w+W)*4]
 return c
body,case,strap=map(first,('body','case','accessory'))
def stack(actor):
 # This rear-facing drawing has a case in front of the actor in screen
 # space. Match hero-carry-directions.json, not its SE stack order.
 out=Cel(W,H);out.buf[:]=actor.buf
 for top in (strap,case):
  for i in range(0,len(out.buf),4):
   if top.buf[i+3]:out.buf[i:i+4]=top.buf[i:i+4]
 return out
def pose(reach,dip,angle,strong):
 if not strong:return stack(body)
 dst=Cel(W,H);dst.buf[:]=body.buf
 for y in range(26,123):
  for x in range(21,131):
   sx,sy=x,y
   for _ in range(6):
    head=(1-smooth(87,118,sy))*smooth(22,35,sx)*(1-smooth(107,128,sx))
    shoulder=smooth(87,102,sy)*(1-smooth(112,123,sy))*smooth(36,50,sx)*(1-smooth(92,104,sx))
    u,v=sx-71,sy-80
    dx=(-reach+(cos(angle)-1)*u-sin(angle)*v)*head-1.5*strong*shoulder
    dy=(dip+sin(angle)*u+(cos(angle)-1)*v)*head+1.9*strong*shoulder
    sx,sy=x-dx,y-dy
   i=(y*W+x)*4;dst.buf[i:i+4]=bilinear(body,sx,sy)
 return stack(dst)
keys=[(0,0,0,0),(2.1,.9,-.031,.4),(5.1,2.8,-.068,.8),(8.2,4.5,-.105,1)]
atlas=Cel(W*len(keys),H)
for i,k in enumerate(keys):atlas.paste(pose(*k),i*W,0)
write_compact(atlas,src/'hero-score-lean-n.png')
