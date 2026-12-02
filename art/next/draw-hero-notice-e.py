#!/usr/bin/env python3
"""East profile: registered head and shoulder articulation toward the grounded cat."""
import runpy
from pathlib import Path
from math import cos,sin
here=Path(__file__).resolve().parent
tool=runpy.run_path(str(here/'draw-hero-notice.py'))
Cel,read_png,write_compact,smooth,bilinear=[tool[n] for n in ('Cel','read_png','write_compact','smooth','bilinear')]
W,H=152,169
src=here/'source/actors'
def first(name):
 w,h,raw=read_png(src/('hero-strap-'+name+'-e.png'));assert(w,h)==(W*6,H)
 c=Cel(W,H)
 for y in range(H):c.buf[y*W*4:(y+1)*W*4]=raw[y*w*4:(y*w+W)*4]
 return c
body,case,strap=map(first,('body','case','accessory'))
def stack(actor):
 out=Cel(W,H)
 out.buf[:]=case.buf
 for top in (actor,strap):
  for i in range(0,len(out.buf),4):
   if top.buf[i+3]:out.buf[i:i+4]=top.buf[i:i+4]
 return out
def pose(weight):
 if not weight:return stack(body)
 a=.215*weight; sn,cs=sin(a),cos(a)
 dst=Cel(W,H);dst.buf[:]=body.buf
 for y in range(17,131):
  for x in range(55,145):
   sx,sy=x,y
   for _ in range(6):
    # The curl, flower and eyes share the same head attachment.
    head=(1-smooth(88,116,sy))*smooth(57,67,sx)*(1-smooth(125,141,sx))
    shoulder=smooth(88,99,sy)*(1-smooth(113,130,sy))*smooth(67,83,sx)*(1-smooth(113,128,sx))
    u,v=sx-94,sy-96
    dx=(3.2*weight+(cs-1)*u-sn*v)*head+1.7*weight*shoulder
    dy=(6.8*weight+sn*u+(cs-1)*v)*head+2.8*weight*shoulder
    sx,sy=x-dx,y-dy
   i=(y*W+x)*4;dst.buf[i:i+4]=bilinear(body,sx,sy)
 return stack(dst)
keys=[0,.14,.28,.47,.65,.82,1]
atlas=Cel(W*len(keys),H)
for i,k in enumerate(keys):atlas.paste(pose(k),i*W,0)
write_compact(atlas,src/'hero-notice-e.png')
