#!/usr/bin/env python3
from pathlib import Path
import json,runpy
root=Path(__file__).resolve().parents[2]
m=runpy.run_path(str(root/'art/next/draw-hero-notice.py'))
Cel,read_png,write_compact,smooth=[m[n] for n in ('Cel','read_png','write_compact','smooth')]
src=root/'art/next/source/actors'
j=json.loads((src/'cat-walk-authored.json').read_text())
W,H,F=74,58,36
sw,sh,data=read_png(src/'cat-walk-authored.png')
def source(n):
 f=j[n];x,y,w,h=f['rect'];foot=f['foot'];c=Cel(W,H)
 for v in range(h):
  a=((H-h+v)*W+F-foot)*4;b=((y+v)*sw+x)*4
  c.buf[a:a+w*4]=data[b:b+w*4]
 return c
base=source(2)
from math import floor
def sample(img,x,y):
 x0,y0=floor(x),floor(y);u,v=x-x0,y-y0
 alpha=0;rgb=[0,0,0]
 for i,j,f in ((x0,y0,(1-u)*(1-v)),(x0+1,y0,u*(1-v)),(x0,y0+1,(1-u)*v),(x0+1,y0+1,u*v)):
  if not 0<=i<W or not 0<=j<H:continue
  q=(j*W+i)*4;a=img.buf[q+3]*f;alpha+=a
  for k in range(3):rgb[k]+=img.buf[q+k]*a
 return bytes([round(b/alpha) for b in rgb]+[round(alpha)]) if alpha>=.5 else bytes(4)
def articulated(amount,release=0):
 out=Cel(W,H);out.buf[:]=base.buf
 for y in range(6,53):
  for x in range(10,W-1):
   sx,sy=x,y
   for _ in range(6):
    face=smooth(35,48,sx)*(1-smooth(32,48,sy))
    shoulder=smooth(27,45,sx)*(1-smooth(43,54,sy))*smooth(20,27,sy)*(1-face)
    flank=smooth(14,21,sx)*(1-smooth(26,43,sx))*smooth(24,33,sy)*(1-smooth(41,52,sy))
    dx=amount*(2.9*face-2.1*flank+.40*shoulder)+release*(3.5*face+2.25*shoulder)
    dy=amount*(5.2*face+2.45*shoulder+2.1*flank)-release*(3.0*face+1.8*shoulder)
    sx,sy=x-dx,y-dy
   i=(y*W+x)*4;out.buf[i:i+4]=sample(base,sx,sy)
 return out
frames=[base,articulated(.45),articulated(.76),articulated(1),articulated(.37,.54)]
atlas=Cel(W*len(frames),H)
for i,c in enumerate(frames):
 atlas.paste(c,i*W,0)
write_compact(atlas,src/'cat-bench-coil-east.png')
