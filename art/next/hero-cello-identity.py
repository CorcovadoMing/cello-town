"""Canonical hairstyle registration for complete, offline authored cello poses."""
from pathlib import Path
import runpy

HERE=Path(__file__).resolve().parent
SRC=HERE/'source/actors'
h=runpy.run_path(str(HERE/'draw-hero-notice.py'))
Cel,read_png=(h[x] for x in ('Cel','read_png'))
W,H=152,169

# Break along the material's real hairline/chin, never the arm, dress or hands.
EAST_SEAM=((38,90),(52,92),(61,98),(72,99),(77,96),(82,92),(90,92),
           (96,93),(102,94),(109,93),(117,90),(132,91))
NORTH_SEAM=((31,95),(44,99),(51,100),(62,98),(68,101),(73,106),
            (83,104),(93,94),(100,85),(107,83),(116,81),(125,78))
EAST_TRAVEL=((0,0),(0,0),(5,1),(5,1),(1,1))
NORTH_TRAVEL=((0,0),(0,2),(0,-2),(1,-6),(0,-2),(0,1))

def line(keys,x):
 for (x0,y0),(x1,y1) in zip(keys,keys[1:]):
  if x<=x1:return y0+(y1-y0)*max(0,(x-x0)/(x1-x0))
 return keys[-1][1]

def ease(x):
 t=max(0,min(1,x))
 return t*t*(3-2*t)

def first(name):
 w,z,source=read_png(SRC/f'{name}.png')
 assert w>=W and z==H
 out=Cel(W,H)
 for y in range(H):out.buf[y*W*4:(y+1)*W*4]=source[y*w*4:(y*w+W)*4]
 return out

def draw(gesture,body,index):
 east=gesture=='e'
 master=first(f'hero-strap-body-{gesture}')
 # An identical neutral cel avoids a change on entry and on the last return frame.
 if not index:return master
 dx,dy=(EAST_TRAVEL if east else NORTH_TRAVEL)[index]
 outline=EAST_SEAM if east else NORTH_SEAM
 out=Cel(W,H)
 for y in range(H):
  for x in range(W):
   i=(y*W+x)*4
   u,v=x-dx,y-dy
   j=(v*W+u)*4
   canonical=master.buf[j:j+4] if 0<=u<W and 0<=v<H else (0,0,0,0)
   posed=body.buf[i:i+4]
   t=ease((v-line(outline,u)+.5)/3.25)
   # Her arm leaves the sleeve and rises BEHIND the right ribbon. In this
   # little reachable region the original posed sleeve stays visible only
   # through the transparent edge of her canonical hair, never painted over it.
   if not east and index==3 and 57<=y<=87 and x>=line(((57,112),(69,110),(78,101),(86,97)),y):
    f=canonical[3]; b=posed[3]*(1-f/255);q=f+b
    if q>1:out.buf[i:i+4]=bytes([round((canonical[k]*f+posed[k]*b)/q)for k in range(3)]+[round(q)])
    continue
   if east and x>=127:t=1
   if not t:out.buf[i:i+4]=bytes(canonical);continue
   if t==1:out.buf[i:i+4]=posed;continue
   f=canonical[3]*(1-t);b=posed[3]*t;q=f+b
   if q>1:out.buf[i:i+4]=bytes([round((canonical[k]*f+posed[k]*b)/q)for k in range(3)]+[round(q)])
 return out
