#!/usr/bin/env python3
"""Author registered native cat listening cels from the actual standing SE cat."""
import base64,json,runpy
from math import cos,sin
from pathlib import Path
HERE=Path(__file__).resolve().parent
ROOT=HERE.parent.parent
m=runpy.run_path(str(HERE/'draw-cat-stretch.py'))
Cel,source_cel,smooth,raster_mesh=map(m.get,('Cel','source_cel','smooth','raster_mesh'))
W,H,LEFT,FOOT=59,55,6,28
# Each key was staged separately: near ear, far ear, head yaw, pitch/tilt,
# neck reach, then shoulder response. The mouth and markings move together.
POSES=[
 ('ordinary-stand',0,0,0,0,0,0,105),
 ('ear-hears',1.5,-1,0,0,0,0,110),
 ('ears-orient',2.3,-1.8,-1,.028,-.8,0,110),
 ('turn-to-listen',2.0,-1.6,-2.7,.12,-2.0,.2,125),
 ('looking-near',1.0,-.9,-5.7,.23,-3.2,.65,235),
 ('near-hold',.7,-.6,-6.4,.248,-3.7,.88,330),
 ('second-sound',-.9,1.5,-5.5,.166,-3.0,1.0,115),
 ('look-across',-1.8,2.15,-2.0,-.095,-2.3,.72,145),
 ('looking-across',-1.0,1.6,1.8,-.21,-1.9,.42,240),
 ('across-hold',-.6,1.0,2.4,-.21,-1.6,.30,335),
 ('recenter',-.2,.5,.9,-.085,-.9,.18,145),
 ('settle-breath',.1,.23,.2,-.028,.25,.08,175),
 ('ordinary-return',0,0,0,0,0,0,160),
]
def paint(base,k):
 _,ear1,ear2,yaw,roll,raiseY,weight,_=k
 out=Cel(W,H)
 if not any(k[1:-1]):out.paste(base,LEFT,4);return out
 def joint(x,y):
  head=smooth(11,22,x)*(1-smooth(29,43,y))
  chest=smooth(11,23,x)*smooth(24,32,y)*(1-smooth(37,47,y))
  # Yaw shifts muzzle and markings more than skull. Roll keeps a coherent
  # ear/eye relationship; the eye art and the underlying character never swap.
  muzzle=smooth(22,35,x)*smooth(10,18,y)*(1-smooth(27,34,y))
  u,v=x-29,y-22
  sx=(yaw*.60+((cos(roll)-1)*u-sin(roll)*v))*head+yaw*.40*muzzle
  sy=(raiseY+(sin(roll)*u+(cos(roll)-1)*v))*head
  sx+=chest*weight*.85;sy+=chest*weight*.50
  for x0,y0,amp in [(20,5,ear1),(38,4,ear2)]:
   mask=(1-smooth(2,7,abs(x-x0)))*(1-smooth(y0+1,y0+13,y))
   sx+=amp*mask;sy-=abs(amp)*.42*mask
  return x+LEFT+sx,y+4+sy
 cel=raster_mesh(base,out,joint)
 # Neither weight transfer nor head turn may move the floor-contact pixels.
 for j in range(47,51):
  i=((j+4)*W+LEFT)*4
  cel.buf[i:i+45*4]=base.buf[j*45*4:(j+1)*45*4]
 return cel

def main():
 atlas=Cel(W*5,H*3);base=source_cel();poses=[]
 for i,k in enumerate(POSES):
  cel=paint(base,k);x,y=i%5*W,i//5*H;atlas.paste(cel,x,y)
  poses.append(dict(rect=[x,y,W,H],foot=FOOT,holdMs=k[-1],phase=k[0]))
 assets=HERE/'source/actors';png=assets/'cat-alert-authored.png';atlas.png(png)
 (assets/'cat-alert-authored.json').write_text(json.dumps(poses,indent=2)+'\n')
 src='data:image/png;base64,'+base64.b64encode(png.read_bytes()).decode()
 (ROOT/'rpg/target-authored-cat-alert.js').write_text('// Rebuild with python3 art/next/draw-cat-alert.py.\nexport const catAlert='+json.dumps(dict(source=src,frames=poses),separators=(',',':'))+';\n')
if __name__=='__main__':main()
