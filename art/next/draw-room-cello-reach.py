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
def point(a,b,t):return tuple(i+(j-i)*t for i,j in zip(a,b))
def draw(pose):
 if not pose:return composite(body)
 elbow,wrist,tip,palmTurn=pose
 out=Cel(W,H);out.buf[:]=body.buf
 shoulder=(106.2,104)
 fore=point(elbow,wrist,.53)
 cuffBack=point(elbow,wrist,.85)
 ux,uy=(tip[0]-wrist[0],tip[1]-wrist[1]);length=hypot(ux,uy);ux/=length;uy/=length
 def hand(u,v):return (wrist[0]+ux*u-uy*v,wrist[1]+uy*u+ux*v)
 # Four curled fingers read as one short, rounded pad. The thumb is
 # a second low lobe on the player's side, away from the cello face.
 knuckles=hand(length-2.95,.1*palmTurn)
 thumbBase=hand(length*.33,-1.3)
 thumbTip=hand(length*.49,-3.4)
 for y in range(64,118):
  for x in range(105,137):
   i=(y*W+x)*4
   upper=tube(x,y,shoulder,elbow,6.0,5.1)
   sleeve=min(upper,tube(x,y,elbow,fore,5.1,4.25),tube(x,y,fore,cuffBack,4.25,3.1))
   cuff=tube(x,y,cuffBack,point(cuffBack,wrist,.86),3.45,3.18)
   palm=tube(x,y,wrist,knuckles,2.78,3.15)
   digits=hypot(x-knuckles[0],y-knuckles[1])-3.38
   thumb=tube(x,y,thumbBase,thumbTip,1.65,2.02)
   skin=min(palm,digits,thumb);dist=min(sleeve,cuff,skin)
   alpha=1-smooth(-.65,.55,dist)
   if alpha<=0:continue
   t=(x-wrist[0])*-uy+(y-wrist[1])*ux
   handAlong=(x-wrist[0])*ux+(y-wrist[1])*uy
   onCuff=-2.05<handAlong<.65 and abs(t)<3.2 and min(sleeve,cuff)<.42
   if skin<min(sleeve,cuff)-.18 and not onCuff:
    material=(239,177,129);outline=(105,59,42)
    light=max(-22,min(20,-t*4.8+(wrist[1]-y)*.30))
    if thumb<min(palm,digits)-.15:light-=11
   elif onCuff or cuff<sleeve-.08:
    material=(141,105,77) if onCuff else (188,150,110);outline=(76,52,40);light=max(-12,min(12,(123-x)*2.2))
   else:
    material=(213,195,155);outline=(85,68,53)
    light=max(-27,min(15,(121-x)*2.5+(99-y)*.5))
    # Shape the fabric around the bent elbow, not as a straight tube.
    light-=8*max(0,1-hypot(x-(elbow[0]+2),y-(elbow[1]+1))/4.1)
   edge=smooth(-2.65,-.55,dist)
   col=[max(0,min(255,round(c*(1-edge)+outline[k]*edge+light*(1-edge)))) for k,c in enumerate(material)]
   oa=out.buf[i+3]/255*(1-alpha);a=oa+alpha
   out.buf[i:i+4]=bytes([round((q*alpha+out.buf[i+k]*oa)/a) for k,q in enumerate(col)]+[round(255*a)])
 return composite(out)
keys=[
 None,
 ((113.7,109),(118.0,101.0),(121,95.3),1.35),
 ((117.6,105),(120.3,91.25),(124,84.3),1.0),
 ((119.65,101),(119.30,81.45),(122.65,74.5),.60),
 ((119.6,99.5),(119.45,77.85),(122,70.9),.36),
]
atlas=Cel(W*len(keys),H)
for i,k in enumerate(keys):atlas.paste(draw(k),i*W,0)
write_compact(atlas,source/'hero-room-cello-reach.png')
