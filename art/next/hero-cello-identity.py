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

# Native rear elbow path: wrist (high end), sleeve elbow, shoulder (low end).
# Render the shaped sleeve at its anatomical overlap, not above ribbon or case.
# Each key has its own outline, so this volume lifts and falls with the arm.
REAR_SLEEVE={
 2:(((81,111),(86,112),(91,106),(94,104)),((81,114),(87,118),(91,115),(94,105))),
 3:(((69,118),(74,115),(80,113),(86,108),(90,104)),((69,121),(74,124),(80,125),(86,119),(90,106))),
 4:(((82,111),(86,112),(91,107),(94,104)),((82,114),(87,119),(92,115),(94,105))),
}
def layer(top,bottom):
 f=top[3];b=bottom[3]*(1-f/255);q=f+b
 if q<=1:return (0,0,0,0)
 return tuple(round((top[k]*f+bottom[k]*b)/q)for k in range(3))+(round(q),)

def sleeve(index,x,y):
 if index not in REAR_SLEEVE:return (0,0,0,0)
 lo,hi=REAR_SLEEVE[index]
 if not lo[0][0]<=y<=lo[-1][0]:return (0,0,0,0)
 l,r=line(lo,y),line(hi,y)
 edge=max(0,min(x+.55-l,r+.55-x,.75)/.75)
 if not edge:return (0,0,0,0)
 u=(x-l)/max(1,r-l)
 # Ivory linen matches the approved sleeve: light upper arm, a soft warm
 # fold near the elbow, and a narrow brown shaded silhouette.
 fold=max(0,1-abs(y-(79 if index==3 else 87))/2.5)
 shade=(max(0,abs(u-.42)*2)**1.45)*.70 + fold*.11
 inner=(232,208,175);shadow=(104,68,54)
 rgb=tuple(round(a+(b-a)*min(1,shade))for a,b in zip(inner,shadow))
 return rgb+(round(edge*254),)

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
   if not east:
    articulated=sleeve(index,x,y)
    if articulated[3]:
     # Thicker bent elbow between shoulder and the existing wrist. Her locks
     # remain in front anywhere they overlap, and the palm above it is original.
     underlying=layer(articulated,posed)
     out.buf[i:i+4]=bytes(layer(canonical,underlying))
     continue
    if index==3 and 57<=y<=87 and x>=line(((57,112),(69,110),(78,101),(86,97)),y):
     out.buf[i:i+4]=bytes(layer(canonical,posed))
     continue
   if east and x>=127:t=1
   if not t:out.buf[i:i+4]=bytes(canonical);continue
   if t==1:out.buf[i:i+4]=posed;continue
   f=canonical[3]*(1-t);b=posed[3]*t;q=f+b
   if q>1:out.buf[i:i+4]=bytes([round((canonical[k]*f+posed[k]*b)/q)for k in range(3)]+[round(q)])
 return out
