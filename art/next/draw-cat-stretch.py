#!/usr/bin/env python3
"""Register a natural stretch to the original outdoor SE cat, not the old stretch sheet."""
import base64, json, runpy
from math import cos, sin
from pathlib import Path
HERE=Path(__file__).resolve().parent
helpers=runpy.run_path(str(HERE/'draw-cat-groom.py'))
Cel,source_cel,premul=map(helpers.get,("Cel","source_cel","premul"))
ROOT=HERE.parent.parent
W,H,LEFT,FOOT=61,51,4,26
# Hand-set key choreography: forebody forward, forebody down, forepaw extension,
# head pitch, tail tip. Hold follows a loaded shoulder, not a squash/stretch loop.
POSES=[
 ('neutral',0,0,0,0,0,110),
 ('weight-back',-.7,-1,-.4,.02,-.4,150),
 ('near-paw-reach',1.4,1,3,.02,-.85,145),
 ('both-forepaws-reach',4.2,4,6,.07,-1.1,145),
 ('lower-shoulders',7.2,8,10,.11,-1.4,170),
 ('stretch-long',9.6,11.1,12.8,.105,-1.8,320),
 ('breath-out',10.2,12.2,13.2,.135,-1.5,320),
 ('stretch-hold',9.9,11.7,13,.125,-1.3,260),
 ('shoulder-lifts',8.0,8.2,11,.10,-1.0,210),
 ('paws-fold-under',4.6,3.9,7,.08,-.7,190),
 ('weight-over-feet',1.9,1.3,3.0,.03,-.3,150),
 ('release',.5,.1,.9,0,0,110),
 ('standing',0,0,0,0,0,135),
]
def clamp(x):return max(0,min(1,x))
def smooth(a,b,x):
 t=clamp((x-a)/(b-a));return t*t*(3-2*t)
def paint(base,key):
 _,reach,drop,paw,pitch,tail,_=key
 out=Cel(W,H)
 if not (reach or drop or paw or pitch or tail):out.paste(base,LEFT,0);return out
 def joint(sx,sy):
  front=smooth(8,25,sx)
  ankle=smooth(35,49,sy)*smooth(13,25,sx)
  torso=front*(1-smooth(27,51,sy))
  tx=reach*torso+paw*ankle
  ty=drop*torso
  # Keep head proportions as dark and light patches follow one transform.
  hardhead=smooth(12,19,sx)*(1-smooth(25,44,sy))
  tx=tx*(1-hardhead)+reach*hardhead
  ty=ty*(1-hardhead)+drop*hardhead
  u,v=sx-31,sy-21
  tx+=((cos(pitch)-1)*u-sin(pitch)*v)*hardhead
  ty+=(sin(pitch)*u+(cos(pitch)-1)*v)*hardhead
  tailTop=(1-smooth(8,22,sx))*(1-smooth(18,34,sy))
  return sx+LEFT+tx+tail*tailTop,sy+ty+tail*.3*tailTop
 return raster_mesh(base,out,joint)

def raster_mesh(base,out,joint):
 # Warp a continuous authored mesh, not iterative inverse guesses across an
 # ear edge. Barycentric coordinates preserve individual pigment/pixel scale.
 from math import floor,ceil
 def triangle(a,b,c):
  (sx,sy),(x,y)=a
  (ux,uy),(u,v)=b
  (vx,vy),(k,l)=c
  det=(v-l)*(x-k)+(k-u)*(y-l)
  if det<=.02:return
  for i in range(max(0,floor(min(x,u,k))),min(out.w,ceil(max(x,u,k))+1)):
   for j in range(max(0,floor(min(y,v,l))),min(out.h,ceil(max(y,v,l))+1)):
    q=((v-l)*(i-k)+(k-u)*(j-l))/det
    r=((l-y)*(i-k)+(x-k)*(j-l))/det
    t=1-q-r
    if min(q,r,t)<-1e-6:continue
    rgb,alpha=premul(base,sx*q+ux*r+vx*t,sy*q+uy*r+vy*t)
    if alpha<4:continue
    z=(j*out.w+i)*4;out.buf[z:z+4]=bytes([round(pixel/alpha) for pixel in rgb]+[round(alpha)])
 xs=range(-3,51,3);ys=range(-3,55,3)
 for sy in list(ys)[:-1]:
  for sx in list(xs)[:-1]:
   a=(sx,sy);b=(sx+3,sy);c=(sx,sy+3);d=(sx+3,sy+3)
   triangle((a,joint(*a)),(b,joint(*b)),(c,joint(*c)))
   triangle((b,joint(*b)),(d,joint(*d)),(c,joint(*c)))
 return out

def main():
 atlas=Cel(W*5,H*3); base=source_cel()
 poses=[]
 for i,k in enumerate(POSES):
  cel=paint(base,k);x,y=(i%5)*W,(i//5)*H
  atlas.paste(cel,x,y)
  poses.append(dict(rect=[x,y,W,H],foot=FOOT,holdMs=k[-1],phase=k[0]))
 assets=HERE/'source/actors'
 png=assets/'cat-standing-stretch-authored.png';atlas.png(png)
 (assets/'cat-standing-stretch-authored.json').write_text(json.dumps(poses,indent=2)+'\n')
 src='data:image/png;base64,'+base64.b64encode(png.read_bytes()).decode()
 (ROOT/'rpg/target-authored-cat-stretch.js').write_text('// Rebuild with python3 art/next/draw-cat-stretch.py.\nexport const catStandingStretch='+json.dumps(dict(source=src,frames=poses),separators=(',',':'))+';\n')
if __name__=='__main__':main()
