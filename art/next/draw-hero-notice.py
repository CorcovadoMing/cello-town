#!/usr/bin/env python3
"""Key author an outdoor SE glance on the original layered hero."""
import base64,json,runpy,struct,zlib
from math import cos,sin,floor,ceil
from pathlib import Path
HERE=Path(__file__).resolve().parent; ROOT=HERE.parent.parent
helpers=runpy.run_path(str(HERE/'draw-cat-groom.py'))
Cel,read_png=map(helpers.get,('Cel','read_png'))
W,H=152,169
# x, chin drop, pitch, shoulders (into same art), gaze
KEYS=[
 ('ordinary',0,0,0,0,0),
 ('notice',-.28,-.56,-.012,-.1,.55),
 ('eyes-lead',.9,2.45,.057,.34,1.1),
 ('chin-follows',1.7,6.25,.110,.75,1.5),
 ('head-down',2.05,10.0,.157,1.2,1.5),
 ('attend',1.9,13.1,.192,1.85,1.5),
 ('hold',1.7,14.65,.218,2.10,1.4),
 ('look-up',1.3,11.0,.167,1.55,.95),
 ('unwind',.62,6.3,.109,.96,.55),
 ('settle',.18,2.2,.037,.32,.12),
 ('ordinary-return',0,0,0,0,0),
]
def smooth(a,b,x):
 t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)
def first(name):
 sw,sh,v=read_png(HERE/'source/actors'/('hero-strap-'+name+'-se.png'))
 assert sw==W*6 and sh==H
 out=Cel(W,H)
 for y in range(H):out.buf[y*W*4:(y+1)*W*4]=v[y*sw*4:(y*sw+W)*4]
 return out
def px(base,x,y):
 if not 0<=x<W or not 0<=y<H:return (0,0,0,0)
 q=(y*W+x)*4;return base.buf[q:q+4]
def bilinear(base,x,y):
 u,v=floor(x),floor(y);dx,dy=x-u,y-v;alpha=0;rgb=[0,0,0]
 for i,j,f in ((u,v,(1-dx)*(1-dy)),(u+1,v,dx*(1-dy)),(u,v+1,(1-dx)*dy),(u+1,v+1,dx*dy)):
  rgba=px(base,i,j);p=rgba[3]*f;alpha+=p
  for k in range(3):rgb[k]+=p*rgba[k]
 return bytes([round(z/alpha) for z in rgb]+[round(alpha)]) if alpha>=.5 else bytes(4)
def face(base,key,side):
 _,tx,ty,angle,body,gaze=key
 if not any(key[1:]):return base
 out=Cel(W,H);out.buf[:]=base.buf
 for y in range(18,111):
  i=(y*W+43)*4;out.buf[i:i+87*4]=bytes(87*4)
 def joint(x,y):
  amount=(1-smooth(82,110,y))*smooth(43,56,x)*(1-smooth(116,130,x))
  u,v=x-88,y-85
  shoulder=smooth(86,93,y)*(1-smooth(96,110,y))*smooth(59,69,x)*(1-smooth(107,125,x))
  # Shift original gaze/face plane just slightly, without reshaping eyes.
  gazePlane=smooth(73,83,x)*(1-smooth(104,115,x))*smooth(63,78,y)*(1-smooth(90,102,y))
  return (x+(side*tx+(cos(angle)-1)*u-sin(angle)*v)*amount+side*body*.36*shoulder+side*gaze*.42*gazePlane,
          y+(ty+sin(angle)*u+(cos(angle)-1)*v)*amount+body*shoulder)
 def tri(a,b,c):
  (sx,sy),(x,y)=a;(ux,uy),(u,v)=b;(vx,vy),(k,l)=c
  det=(v-l)*(x-k)+(k-u)*(y-l)
  if det<=.02:return
  for j in range(max(18,floor(min(y,v,l))),min(111,ceil(max(y,v,l))+1)):
   for i in range(max(43,floor(min(x,u,k))),min(130,ceil(max(x,u,k))+1)):
    q=((v-l)*(i-k)+(k-u)*(j-l))/det;r=((l-y)*(i-k)+(x-k)*(j-l))/det;t=1-q-r
    if min(q,r,t)<-1e-7:continue
    dest=(j*W+i)*4;out.buf[dest:dest+4]=bilinear(base,sx*q+ux*r+vx*t,sy*q+uy*r+vy*t)
 for y in range(15,113,3):
  for x in range(40,132,3):
   a=(x,y);b=(x+3,y);c=(x,y+3);d=(x+3,y+3)
   tri((a,joint(*a)),(b,joint(*b)),(c,joint(*c)));tri((b,joint(*b)),(d,joint(*d)),(c,joint(*c)))
 return out
def composite(body,case,strap,feather_body=False):
 out=Cel(W,H);out.buf[:]=case.buf
 for p in (body,strap):
  for i in range(0,len(out.buf),4):
   front=p.buf[i+3];back=out.buf[i+3]
   if not front:continue
   # The moving hair gains partial-alpha edge pixels during resampling.
   # Blend them over the registered case rather than punching slits in it.
   if feather_body and p is body and front<255 and back:
    weight=back*(255-front)/255
    total=front+weight
    out.buf[i:i+4]=bytes([round((p.buf[i+k]*front+out.buf[i+k]*weight)/total) for k in range(3)]+[round(total)])
   else:out.buf[i:i+4]=p.buf[i:i+4]
 return out
def complete_case(body,case):
 w,h,native=read_png(HERE/'source/actors/hero-cello-case-detached-se.png')
 assert (w,h)==(W,H)
 backed=Cel(W,H);backed.buf[:]=case.buf
 # The attached sheet deliberately had no pixels hidden behind her hair.
 # Restore the same case's reconstructed registered surface *only* under
 # visible-at-rest hair, so an actual head dip can reveal intact luggage.
 for y in range(25,104):
  for x in range(42,94):
   i=(y*W+x)*4
   if body.buf[i+3] and not case.buf[i+3] and native[i+3]:
    backed.buf[i:i+4]=native[i:i+4]
 return backed

def write_compact(cel,path):
 # Native cels are raster art, but the unchanging case/boots make filtered
 # row compression valuable for this optional lazy-load asset.
 def chunk(tag,payload):
  data=tag+payload
  return struct.pack('!I',len(payload))+data+struct.pack('!I',zlib.crc32(data)&0xffffffff)
 width=cel.w*4;previous=bytes(width);rows=bytearray()
 cost=lambda candidate:sum(min(x,256-x) for x in candidate)
 for y in range(cel.h):
  row=cel.buf[y*width:(y+1)*width]
  sub=bytes((x-(row[i-4] if i>=4 else 0))&255 for i,x in enumerate(row))
  up=bytes((x-previous[i])&255 for i,x in enumerate(row))
  mode,entry=min(enumerate((row,sub,up)),key=lambda q:cost(q[1]))
  rows.append(mode);rows.extend(entry);previous=row
 data=struct.pack('!2I5B',cel.w,cel.h,8,6,0,0,0)
 path.write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',data)+chunk(b'IDAT',zlib.compress(rows,9))+chunk(b'IEND',b''))

def main():
 atlas=Cel(W*6,H*4); body,case,strap=map(first,('body','case','accessory'));frames=[]
 backed=complete_case(body,case)
 for group,side in enumerate((1,-1)):
  for i,key in enumerate(KEYS):
   n=group*11+i;x=n%6*W;y=n//6*H
   scene=composite(face(body,key,side),case if i in (0,10) else backed,strap,i not in (0,10));atlas.paste(scene,x,y)
   frames.append(dict(rect=[x,y,W,H],foot=76,pose=key[0],side=side))
 store=HERE/'source/actors'
 png=store/'hero-notices-cat.png';write_compact(atlas,png)
 (store/'hero-notices-cat.json').write_text(json.dumps(frames,indent=2)+'\n')
 data='data:image/png;base64,'+base64.b64encode(png.read_bytes()).decode()
 (ROOT/'rpg/target-authored-hero-notice.js').write_text('// Rebuild with python3 art/next/draw-hero-notice.py.\nexport const heroNoticeAsset='+json.dumps(dict(source=data,frames=frames),separators=(',',':'))+';\n')
if __name__=='__main__':main()
