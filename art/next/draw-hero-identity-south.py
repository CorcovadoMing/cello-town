#!/usr/bin/env python3
"""Register complete south-facing heroine cels to the established south standing heroine.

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
w,h,pixels=read_png(SRC/'hero-identity-south-gait-keys.png')
cw,ch,case=read_png(SRC/'hero-strap-case-s.png')
bw,bh,idleBody=read_png(SRC/'hero-strap-body-s.png')
iw,ih,idleFull=read_png(SRC/'hero-idle-strap-s.png')
rw,rh,idleRig=read_png(SRC/'hero-strap-case-s.png')
def first(w,data):
 out=Cel(W,H)
 for y in range(H):out.buf[y*W*4:(y+1)*W*4]=data[y*w*4:(y*w+W)*4]
 return out
walk=[(121.36,48,394),(343.4,48,394),(563.73,48,387),(783.6,49,394),(1004.05,49,391),(1224.06,48,391),(1444.79,49,388),(1665.11,49,394)]
run=[(121.34,493,828),(343.47,495,836),(563.92,493,830),(783.56,485,794),(1004.11,495,834),(1224.87,497,836),(1444.71,496,831),(1665.48,486,789)]
def axis(i,d,s,m,l,h):
 x=(i-d)/s+m;q=x+1/s
 return [(k,min(q,k+1)-max(x,k))for k in range(max(l,floor(x)),min(h+1,ceil(q)))]
def draw(row,col,phase):
 cx,top,base=(walk if row==0 else run)[col]
 x1,x2=round(col*w/8),round((col+1)*w/8)-1
 flight=row==1 and phase%4==3
 # Match approved head/waist proportions and foot registration; retain real
 # flight anatomy from source rather than stretching the legs to touch down.
 targetTop=38+((0,1,0,-1)[phase%4] if not row else (0,-1,1,-3)[phase%4])
 targetFoot=168 if not flight else 161
 topScale=.350;sx=.371 if not row else .371
 # Register complete torso/leg silhouettes at their waist line in the
 # source art. This keeps the diagonal face the same scale even where a
 # frame was generated with knees tucked. No runtime rescaling.
 joinSource=top+187;joinNative=targetTop+round(187*topScale)
 lowerScale=(targetFoot-joinNative)/(base+1-joinSource)
 torso=74.6
 xs=[axis(x,torso,sx,cx,x1,x2)for x in range(W)]
 ys=[(topScale,axis(y,targetTop,topScale,top,top-4,joinSource-1))if y<joinNative else(lowerScale,axis(y,joinNative,lowerScale,joinSource,joinSource,base+5))for y in range(H)]
 out=Cel(W,H)
 for y in range(19,H):
  for x in range(23,134):
   a=0.;rgb=[0.,0.,0.]
   sy,yp=ys[y]
   for yy,dy in yp:
    for xx,dx in xs[x]:
     k=(yy*w+xx)*4
     # Remove isolated chromatic halo from the cutout before integrating
     # coverage across native pixel footprints. The real bow stays.
     r,g,b,inkA=pixels[k:k+4]
     narrowFringe=r>175 and g<41 and b<41 and any(pixels[k+step+3]<150 for step in (-4,4,-w*4,w*4))
     srcAlpha=0 if narrowFringe else min(255,max(0,(inkA-191)*5))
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
  for y in range(78,90):
   for x in range(58,95):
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
# Collar and shoulders are moving clothing. The material split follows the
# original front-facing chin, side locks and ribbons, preserving both eyes.
neckline=((31,91),(42,99),(47,106),(53,106),(56,101),(64,96),(76,96),
          (88,96),(96,98),(102,102),(108,103),(112,95),(120,91))
identityOffsets=[
 [(0,0),(0,1),(0,0),(0,-1),(0,0),(0,1),(0,0),(0,-1)],
 [(0,0),(0,-1),(0,1),(0,-3),(0,0),(0,-1),(0,1),(0,-3)],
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
   i=(y*W+x)*4;u,v=x-dx,y-dy;j=(v*W+u)*4
   front=head.buf[j:j+4] if 0<=u<W and 0<=v<H else (0,0,0,0)
   back=body.buf[i:i+4]
   t=ease((v-seam_at(u)+.5)/3.25)
   if not t:out.buf[i:i+4]=bytes(front);continue
   if t==1:out.buf[i:i+4]=back;continue
   f=front[3]*(1-t);b=back[3]*t;q=f+b
   if q>1:out.buf[i:i+4]=bytes([round((front[k]*f+back[k]*b)/q)for k in range(3)]+[round(q)])
 return out

def complete_front_case():
 # The published front carry raster contains only pixels once visible
 # around the stationary actress. Reconstruct the hidden material inside
 # its observed continuous outline so new full-body keys cannot expose
 # wings or holes. Preserve every existing edge and buckle pixel.
 shell=first(cw,case)
 contour=[(20,66,82),(28,57,91),(36,53,98),(44,50,99),(52,44,106),
  (60,40,111),(70,41,112),(81,43,112),(91,44,112),(100,41,112),
  (109,38,114),(119,37,115),(126,38,113),(133,42,110),(138,48,104),(141,58,97)]
 for (y0,l0,r0),(y1,l1,r1) in zip(contour,contour[1:]):
  for y in range(y0,y1):
   t=(y-y0)/(y1-y0);lo=round(l0+(l1-l0)*t);hi=round(r0+(r1-r0)*t)
   marks=[(x,tuple(shell.buf[(y*W+x)*4:(y*W+x)*4+3]))for x in range(lo,hi+1)if shell.buf[(y*W+x)*4+3]>170]
   for x in range(lo+1,hi):
    i=(y*W+x)*4
    if shell.buf[i+3]>16:continue
    d=(x-lo)/(hi-lo)
    # Extend the observed leather inward, with restrained rounded sheen.
    rgb=[77+8*(1-(2*d-1)**2),56+5*(1-(2*d-1)**2),59+7*(1-(2*d-1)**2)]
    if marks:
     sx,col=min(marks,key=lambda pair:abs(pair[0]-x));weight=max(0,1-abs(sx-x)/7)
     rgb=[round(a+(b-a)*weight)for a,b in zip(rgb,col)]
    shell.buf[i:i+4]=bytes([round(n)for n in rgb]+[252])
 return shell
closedCase=complete_front_case()
def carry(row,phase):
 angle=(.010 if row else .005)*(1,-1,-.4,.5)[phase%4]+(.020 if row else 0)
 dx=.1 if not row else .4
 dy=((0,1,0,-1) if not row else (0,-1,2,-1))[phase%4]
 out=Cel(W,H)
 for y in range(14,152):
  for x in range(30,129):
   u=x-77-dx;v=y-95-dy
   sx=round(77+cos(angle)*u+sin(angle)*v)
   sy=round(95-sin(angle)*u+cos(angle)*v)
   k=(sy*W+sx)*4;j=(y*W+x)*4;out.buf[j:j+4]=closedCase.buf[k:k+4]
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
 write_compact(out,SRC/('hero-identity-south-'+k+'.png'))

(SRC/'hero-identity-south-motion.json').write_text(json.dumps({
 'heading':0,'cell':[W,H],'authority':'hero-strap-body-s',
 'faceWindow':{'x':58,'y':66,'width':38,'height':26},
 'poses':{name:[{'id':f's:{name}:{i}','headOffset':off}
   for i,off in enumerate(identityOffsets[n])] for n,name in enumerate(('walk','run'))},
},indent=2)+'\n')
