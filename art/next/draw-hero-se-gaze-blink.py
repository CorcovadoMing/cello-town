#!/usr/bin/env python3
"""Bake full original, indivisible whole-cel SE gaze poses with authored lids."""
import base64,json,runpy,sys,tempfile
from pathlib import Path
HERE=Path(__file__).resolve().parent
a=runpy.run_path(str(HERE/'draw-hero-notice.py'))
W,H,KEYS,Cel=a['W'],a['H'],a['KEYS'],a['Cel']
origin=HERE/'source/actors/hero-notices-cat.png'
old_w,old_h,old=a['read_png'](origin)
body,case,strap=map(a['first'],('body','case','accessory'))
back=a['complete_case'](body,case)
# Both eye arcs are traced on the accepted original full body. Their
# registration follows its existing authored shoulder/neck draw in every key.
eyes=[
 (83,[77,75,74,74,73,73,73,73,74,74,75],[80,81,82,83,83,84,84,84,83,82,81],[79,79,80,81,81,82,82,81,81,80,79]),
 (102,[76,74,73,73,73,73,74],[81,82,83,83,83,82,81],[79,80,81,81,81,80,79]),
]
def closed_body(phase):
 out=Cel(W,H);out.buf[:]=body.buf
 for x,top,bottom,arc in eyes:
  for k,(t,b,lid) in enumerate(zip(top,bottom,arc)):
   u=x+k; edge=min(k,len(top)-1-k); lid-=0 if phase else 3
   cheek=(86*W+u)*4
   for y in range(t,b+1):
    p=(y*W+u)*4; line=(y==lid)
    if out.buf[p+3]<250 or (not phase and y>lid): continue
    amount=(.58 if edge==0 else .82 if edge==1 else 1)*(.82 if y==t and not line else 1)
    for c in range(3):
     shade=(103,58,44)[c] if line else out.buf[cheek+c]+y-83-(10 if y==lid+1 else 0)
     out.buf[p+c]=round(out.buf[p+c]+amount*(shade-out.buf[p+c]))
 return out
atlas=Cel(W*8,H*6);frames=[];bases=[closed_body(0),closed_body(1)]
for g,side in enumerate((1,-1)):
 for i,key in enumerate(KEYS):
  n=g*11+i; original_x=n%6*W; original_y=n//6*H; fixed_case=case if i in (0,10) else back
  exact=a['composite'](a['face'](body,key,side),fixed_case,strap,i not in (0,10))
  for y in range(H):
   j=((original_y+y)*old_w+original_x)*4
   if exact.buf[y*W*4:(y+1)*W*4]!=old[j:j+W*4]: raise ValueError('Open registered artwork changed')
  for phase,b in enumerate(bases):
   v=a['composite'](a['face'](b,key,side),fixed_case,strap,i not in (0,10))
   assert v.buf[3::4]==exact.buf[3::4]
   k=n*2+phase;x=k%8*W;y=k//8*H
   atlas.paste(v,x,y);frames.append(dict(rect=[x,y,W,H],foot=76))
with tempfile.TemporaryDirectory() as d:
 png=Path(d)/'atlas.png';a['write_compact'](atlas,png)
 data='data:image/png;base64,'+base64.b64encode(png.read_bytes()).decode()
 js='// Rebuild with python3 art/next/draw-hero-se-gaze-blink.py.\nexport const heroSEGazeBlink='+json.dumps(dict(source=data,frames=frames),separators=(',',':'))+';\n'
target=HERE.parent.parent/'rpg/target-hero-se-gaze-blink-art.js'
if '--check' in sys.argv:
 if target.read_text()!=js: raise ValueError('Generated full pose packet is out of date')
else: target.write_text(js)
