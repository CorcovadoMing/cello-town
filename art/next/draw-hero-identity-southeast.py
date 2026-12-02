#!/usr/bin/env python3
"""Register complete southeast-facing heroine cels to the established southeast standing heroine.

Generated poses are inputs, never patching or replacing only the head.
The existing independent cello case is a separate travel rig.
"""
from math import floor,ceil,sin,cos
from pathlib import Path
import json,runpy
from statistics import median
HERE=Path(__file__).resolve().parent
SRC=HERE/'source/actors'
helpers=runpy.run_path(str(HERE/'draw-hero-notice.py'))
Cel,read_png,write_compact,composite=(helpers[k] for k in ('Cel','read_png','write_compact','composite'))
W,H=152,169
w,h,pixels=read_png(SRC/'hero-identity-southeast-gait-keys.png')
cw,ch,case=read_png(SRC/'hero-strap-case-se.png')
bw,bh,idleBody=read_png(SRC/'hero-strap-body-se.png')
iw,ih,idleFull=read_png(SRC/'hero-idle-strap.png')
rw,rh,idleRig=read_png(SRC/'hero-strap-case-se.png')
def first(w,data):
 out=Cel(W,H)
 for y in range(H):out.buf[y*W*4:(y+1)*W*4]=data[y*w*4:(y*w+W)*4]
 return out
walk=[(124.26,79,399),(346.11,79,401),(567.24,79,399),(787.12,79,401),(1008.5,79,391),(1229.77,79,401),(1450.49,79,399),(1672.45,79,396)]
run=[(123.48,525,842),(345.07,530,842),(567.6,528,820),(787.41,525,792),(1009.32,530,842),(1230.43,531,842),(1451.05,530,841),(1674.54,528,805)]
def axis(i,d,s,m,l,h):
 x=(i-d)/s+m;q=x+1/s
 return [(k,min(q,k+1)-max(x,k))for k in range(max(l,floor(x)),min(h+1,ceil(q)))]
def draw(row,col,phase):
 cx,top,base=(walk if row==0 else run)[col]
 x1,x2=round(col*w/8),round((col+1)*w/8)-1
 flight=row==1 and phase%4==3
 # Match approved head/waist proportions and foot registration; retain real
 # flight anatomy from source rather than stretching the legs to touch down.
 targetTop=30+((0,1,0,-1)[phase%4] if not row else (0,-1,1,-3)[phase%4])
 targetFoot=168 if not flight else 161
 topScale=.431;sx=.421 if not row else .410
 # Register complete torso/leg silhouettes at their waist line in the
 # source art. This keeps the diagonal face the same scale even where a
 # frame was generated with knees tucked. No runtime rescaling.
 joinSource=top+173;joinNative=targetTop+round(173*topScale)
 # Both source intervals meet at the same exact native whole-row boundary.
 # Otherwise the last upper row samples an incomplete source cell and cuts
 # a semitransparent horizontal stripe across a solid articulated torso.
 topScale=(joinNative-targetTop)/(joinSource-top)
 lowerScale=(targetFoot-joinNative)/(base+1-joinSource)
 torso=85.6+(.8 if row else 0)
 xs=[axis(x,torso,sx,cx,x1,x2)for x in range(W)]
 ys=[(topScale,axis(y,targetTop,topScale,top,top-4,joinSource-1))if y<joinNative else(lowerScale,axis(y,joinNative,lowerScale,joinSource,joinSource,base+5))for y in range(H)]
 out=Cel(W,H)
 for y in range(19,H):
  for x in range(39,149):
   a=0.;rgb=[0.,0.,0.]
   sy,yp=ys[y]
   for yy,dy in yp:
    for xx,dx in xs[x]:
     k=(yy*w+xx)*4
     # Remove isolated chromatic halo from the cutout before integrating
     # coverage across native pixel footprints. The real bow stays.
     r,g,b,inkA=pixels[k:k+4]
     narrowFringe=r>175 and g<41 and b<41 and any(pixels[k+step+3]<150 for step in (-4,4,-w*4,w*4))
     srcAlpha=0 if narrowFringe else inkA
     weight=srcAlpha*dy*dx;a+=weight
     for j in range(3):rgb[j]+=pixels[k+j]*weight
   A=round(a*sx*sy)
   if A<13:continue
   off=(y*W+x)*4
   out.buf[off:off+4]=bytes([round(c/a)for c in rgb]+[min(255,A)])
 return out
def material_grade(cel,canonical):
 # The registered face window measures an anatomical cheeks swatch, never
 # selects the pixels to modify. The peach-tone response applies in hue
 # space to the complete drawn sprite, including hands and knees.
 def swatch(body):
  colors=[]
  for y in range(75,87):
   for x in range(81,106):
    i=(y*W+x)*4;r,g,b,a=body.buf[i:i+4]
    if a>220 and r>175 and g>109 and 20<r-g<84 and 13<g-b<64:
     colors.append((r,g,b))
  return [median(v[i]for v in colors)for i in range(3)]
 source,target=swatch(cel),swatch(canonical)
 delta=[max(low,min(26,b-a))for a,b,low in zip(source,target,(-28,-32,-40))]
 def fade(l,h,n):
  x=max(0,min(1,(n-l)/(h-l)));return x*x*(3-2*x)
 for i in range(0,len(cel.buf),4):
  r,g,b,a=cel.buf[i:i+4]
  if not a:continue
  weight=fade(185,220,r)*fade(128,158,g)*fade(14,32,r-g)*fade(8,18,g-b)*(1-fade(77,98,r-g))
  cel.buf[i:i+3]=bytes(round(max(0,min(255,v+d*weight)))for v,d in zip((r,g,b),delta))
 return cel

# Keep the established SE bow, visible curls, cheek and both eyes as one
# material. The neckline is below the chin and above the jacket/collar;
# all sixteen articulated whole-body cels keep their complete torso and limbs.
neckline=((37,91),(44,96),(52,102),(60,102),(64,98),(72,94),
          (79,95),(88,96),(98,96),(106,94),(115,91),(124,90))
identityOffsets=[
 [(0,0),(0,1),(0,0),(0,-1),(0,0),(0,1),(0,0),(0,-1)],
 [(1,0),(1,-1),(1,1),(1,-3),(1,0),(1,-1),(1,1),(1,-3)],
]
def seam_at(x):
 for (x0,y0),(x1,y1) in zip(neckline,neckline[1:]):
  if x<=x1:return y0+(y1-y0)*max(0,(x-x0)/(x1-x0))
 return neckline[-1][1]
def ease(v):
 t=max(0,min(1,v));return t*t*(3-2*t)
def author_figure(head,body,offset):
 dx,dy=offset;out=Cel(W,H)
 for y in range(H):
  for x in range(W):
   i=(y*W+x)*4;u,v=x-dx,y-dy
   j=(v*W+u)*4
   front=head.buf[j:j+4] if 0<=u<W and 0<=v<H else (0,0,0,0)
   back=body.buf[i:i+4]
   t=ease((y-dy-seam_at(u)+.5)/3.25)
   if not t:out.buf[i:i+4]=bytes(front);continue
   if t==1:out.buf[i:i+4]=back;continue
   f=front[3]*(1-t);b=back[3]*t;q=f+b
   if q>1:out.buf[i:i+4]=bytes([round((front[k]*f+back[k]*b)/q)for k in range(3)]+[round(q)])
 return out
def carry(row,phase):
 angle=(.010 if row else .005)*(1,-1,-.4,.5)[phase%4]+(.020 if row else 0)
 dx=-.4 if not row else -1.65
 dy=((0,1,0,-1) if not row else (0,-1,2,-1))[phase%4]
 out=Cel(W,H)
 for y in range(14,152):
  for x in range(19,90):
   u=x-62-dx;v=y-95-dy
   sx=round(62+cos(angle)*u+sin(angle)*v)
   sy=round(95-sin(angle)*u+cos(angle)*v)
   k=(sy*cw+sx)*4;j=(y*W+x)*4;out.buf[j:j+4]=case[k:k+4]
 return out
allBody=Cel(8*W,3*H);allRig=Cel(8*W,3*H);allInk=Cel(8*W,3*H)
for out,data,span in ((allBody,idleBody,bw),(allRig,idleRig,rw),(allInk,idleFull,iw)):out.paste(first(span,data),0,0)
for r,order in enumerate((range(8),range(8))):
 for step,col in enumerate(order):
  master=first(bw,idleBody);posed=material_grade(draw(r,col,step),master)
  b=author_figure(master,posed,identityOffsets[r][step]);c=carry(r,step)
  for out,cel in ((allBody,b),(allRig,c),(allInk,composite(b,c,Cel(W,H),True))):
   out.paste(cel,W*step,H*(r+1))
for out,k in ((allBody,'body'),(allRig,'case'),(allInk,'combination')):
 write_compact(out,SRC/('hero-identity-southeast-'+k+'.png'))

(SRC/'hero-identity-southeast-motion.json').write_text(json.dumps({
 'heading':1,'cell':[W,H],'authority':'hero-strap-body-se',
 'faceWindow':{'x':80,'y':64,'width':31,'height':26},
 'poses':{name:[{'id':f'se:{name}:{i}','headOffset':off}
   for i,off in enumerate(identityOffsets[n])] for n,name in enumerate(('walk','run'))},
},indent=2)+'\n')
