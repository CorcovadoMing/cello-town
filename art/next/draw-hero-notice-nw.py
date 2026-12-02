#!/usr/bin/env python3
"""Author the downfield glance from the registered north-west hero layers."""
import base64,json,runpy
from math import cos,sin
from pathlib import Path
HERE=Path(__file__).resolve().parent; ROOT=HERE.parent.parent
m=runpy.run_path(str(HERE/'draw-hero-notice.py'))
Cel,read_png,bilinear,composite,write_compact,smooth=map(m.get,('Cel','read_png','bilinear','composite','write_compact','smooth'))
W,H=152,169
# Leftward neck reach, nod, pitch, shoulder. This is the NW head and bow,
# not the front face reproduced in reverse. Complete endpoints are original.
KEYS=[(0,0,0,0),(-.20,-.60,.014,-.11),(.69,1.83,-.041,.25),
 (1.43,4.50,-.081,.62),(2.70,7.60,-.126,1.05),(3.75,10.6,-.171,1.57),
 (4.20,12.8,-.195,2.02),(2.97,9.20,-.144,1.54),(1.72,5.80,-.085,.90),
 (.53,1.90,-.032,.29),(0,0,0,0)]
def first(name):
 sw,sh,v=read_png(HERE/'source/actors'/('hero-strap-'+name+'-nw.png'));assert sw==W*6 and sh==H
 out=Cel(W,H)
 for j in range(H):out.buf[j*W*4:(j+1)*W*4]=v[j*sw*4:(j*sw+W)*4]
 return out
def body_pose(base,key):
 if not any(key):return base
 reach,drop,angle,shoulder=key
 c,s=cos(angle),sin(angle)
 out=Cel(W,H);out.buf[:]=base.buf
 for y in range(16,106):
  for x in range(23,85):
   sx,sy=x,y
   for _ in range(5):
    head=smooth(22,28,sx)*(1-smooth(65,77,sx))*(1-smooth(82,104,sy))
    seam=smooth(33,46,sx)*(1-smooth(54,72,sx))*smooth(82,95,sy)*(1-smooth(97,106,sy))
    u,v=sx-55,sy-80
    dx=(-reach+(c-1)*u-s*v)*head
    dy=(drop+s*u+(c-1)*v)*head+shoulder*seam
    sx,sy=x-dx,y-dy
   i=(y*W+x)*4
   out.buf[i:i+4]=bilinear(base,sx,sy)
 return out

def main():
 atlas=Cel(W*6,H*2);body,case,strap=map(first,('body','case','accessory'));frames=[]
 for i,key in enumerate(KEYS):
  x,y=i%6*W,i//6*H
  atlas.paste(composite(body_pose(body,key),case,strap,any(key)),x,y)
  frames.append(dict(rect=[x,y,W,H],foot=76,heading=5))
 store=HERE/'source/actors';png=store/'hero-notices-cat-nw.png';write_compact(atlas,png)
 (store/'hero-notices-cat-nw.json').write_text(json.dumps(frames,indent=2)+'\n')
 data='data:image/png;base64,'+base64.b64encode(png.read_bytes()).decode()
 (ROOT/'rpg/target-authored-hero-notice-nw.js').write_text('// Rebuild with python3 art/next/draw-hero-notice-nw.py.\nexport const heroNoticeNW='+json.dumps(dict(source=data,frames=frames),separators=(',',':'))+';\n')
if __name__=='__main__':main()
