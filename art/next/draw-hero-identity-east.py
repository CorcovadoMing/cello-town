#!/usr/bin/env python3
"""Register complete east-facing heroine cels to the established east standing heroine.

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
w,h,pixels=read_png(SRC/'hero-identity-east-gait-keys.png')
cw,ch,case=read_png(SRC/'hero-strap-case-e.png')
bw,bh,idleBody=read_png(SRC/'hero-strap-body-e.png')
iw,ih,idleFull=read_png(SRC/'hero-idle-strap-e.png')
rw,rh,idleRig=read_png(SRC/'hero-strap-case-e.png')
def first(w,data):
 out=Cel(W,H)
 for y in range(H):out.buf[y*W*4:(y+1)*W*4]=data[y*w*4:(y*w+W)*4]
 return out
walk=[(154.5,35,312),(426,35,313),(697.5,35,312),(969.5,36,311),(1241,35,311),(1513,35,313),(1785,35,312),(2056.5,36,312)]
run=[(160.5,404,679),(431,403,681),(699,399,648),(973.5,403,670),(1245.5,406,681),(1515.5,409,683),(1786.5,402,651),(2059.5,404,674)]
def axis(i,d,s,m,l,h):
 x=(i-d)/s+m;q=x+1/s
 return [(k,min(q,k+1)-max(x,k))for k in range(max(l,floor(x)),min(h+1,ceil(q)))]
def draw(row,col,phase):
 cx,top,base=(walk if row==0 else run)[col]
 x1,x2=round(col*w/8),round((col+1)*w/8)-1
 flight=row==1 and phase%4==3
 # Match approved head/waist proportions and foot registration; retain real
 # flight anatomy from source rather than stretching the legs to touch down.
 targetTop=28+((0,1,0,-1)[phase%4] if not row else (0,-1,2,-3)[phase%4])
 targetFoot=168 if not flight else 161
 sy=(targetFoot-targetTop)/(base+1-top);sx=.455 if not row else .444
 torso=89.8+(1.15 if row else 0)
 xs=[axis(x,torso,sx,cx,x1,x2)for x in range(W)]
 ys=[axis(y,targetTop,sy,top,top-4,base+5)for y in range(H)]
 out=Cel(W,H)
 for y in range(19,H):
  for x in range(39,149):
   a=0.;rgb=[0.,0.,0.]
   for yy,dy in ys[y]:
    for xx,dx in xs[x]:
     k=(yy*w+xx)*4
     # The generated sheet includes a low-alpha paper preview field.
     # It is not party to the sprite; retain only high-coverage character
     # ink and rebuild smooth edge coverage by area downsampling.
     srcAlpha=min(255,max(0,(pixels[k+3]-191)*5))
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
  for y in range(79,89):
   for x in range(98,114):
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
# The source of her age and eye shape is the established native east head,
# not a new drawing per step. Both head and whole articulated body are
# authored into each output cel, joined at the neckline/shoulder seam.
# The old ivory collar is clothing, not part of her head. Cut along
# the actual chin/hair contour so the articulated torso owns its collar.
neckline=((38,90),(52,92),(61,98),(72,99),(77,96),(82,92),(90,92),
          (96,93),(102,94),(109,93),(117,90),(132,91))
identityOffsets=[
 [(0,0),(0,1),(0,0),(0,-1),(0,0),(0,1),(0,0),(0,-1)],
 [(1,0),(1,-1),(1,1),(1,-1),(1,0),(1,-1),(1,1),(1,-1)],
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
def complete_east_case():
 # Source luggage was cut against the canonical standing hair and dress.
 # Put back its already-occluded leather only where those objects covered
 # the bag. The authored brown contour, buckles and body stay untouched.
 shell=first(cw,case)
 authority=first(bw,idleBody)
 for y in range(37,142):
  span=[x for x in range(30,84) if shell.buf[(y*W+x)*4+3]>170]
  if not span:continue
  end=max(span)
  reach=5 if 43<=y<=128 else 3
  if not any(authority.buf[(y*W+x)*4+3]>170 for x in range(end+1,min(W,end+reach+2))):continue
  # Continue adjacent inboard leather across the original body-shaped
  # cut, not the near-black antialias at its old occlusion edge.
  seam=[tuple(shell.buf[(y*W+x)*4:(y*W+x)*4+3]) for x in range(max(span[0],end-6),end-2)
        if shell.buf[(y*W+x)*4+3]>165]
  if not seam:continue
  rgb=[round(median(c[j] for c in seam)) for j in range(3)]
  for x in range(end+1,min(86,end+reach+1)):
   o=(y*W+x)*4
   if authority.buf[o+3]<85 or shell.buf[o+3]>165:continue
   shell.buf[o:o+4]=bytes(rgb+[252])
 return shell
closedCase=complete_east_case()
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
   k=(sy*W+sx)*4;j=(y*W+x)*4;out.buf[j:j+4]=closedCase.buf[k:k+4]
 return out
allBody=Cel(8*W,3*H);allRig=Cel(8*W,3*H);allInk=Cel(8*W,3*H)
for out,data,span in ((allBody,idleBody,bw),(allRig,idleRig,rw),(allInk,idleFull,iw)):out.paste(first(span,data),0,0)
for r,order in enumerate((range(8),(3,0,1,2,7,4,5,6))):
 for step,col in enumerate(order):
  master=first(bw,idleBody)
  posed=material_grade(draw(r,col,step),master);b=author_figure(master,posed,identityOffsets[r][step]);c=carry(r,step)
  for out,cel in ((allBody,b),(allRig,c),(allInk,composite(b,c,Cel(W,H),True))):
   out.paste(cel,W*step,H*(r+1))
for out,k in ((allBody,'body'),(allRig,'case'),(allInk,'combination')):
 write_compact(out,SRC/('hero-identity-east-'+k+'.png'))

(SRC/'hero-identity-east-motion.json').write_text(json.dumps({
 'heading':2,'cell':[W,H],'authority':'hero-strap-body-e',
 'faceWindow':{'x':98,'y':68,'width':13,'height':16},
 'poses':{name:[{'id':f'e:{name}:{i}','headOffset':off}
   for i,off in enumerate(identityOffsets[n])] for n,name in enumerate(('walk','run'))},
},indent=2)+'\n')
