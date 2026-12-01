#!/usr/bin/env python3
"""Exact approved SE standing cat with independently drawn far-paw animation."""
import argparse, base64, hashlib, json, struct, tempfile, zlib
from pathlib import Path
from math import hypot,cos,sin
ROOT=Path(__file__).resolve().parent
OUT=ROOT/'source'/'actors'
W,H,FOOT=45,51,22
COLORS=dict(paper='ede5ce',panel='faf3df',rule='d6c4a3',edge='49332a')
def rgba(name):
    return bytes.fromhex(COLORS[name]) + b'\xff'

class Cel:
    def __init__(self,w=W,h=H):
        self.w,self.h=w,h
        self.buf=bytearray(w*h*4)
    def dot(self,x,y,c):
        if 0<=x<self.w and 0<=y<self.h:
            i=(y*self.w+x)*4
            self.buf[i:i+4]=rgba(c)
    def poly(self,c,*pts):
        minx,maxx=min(x for x,y in pts),max(x for x,y in pts)
        miny,maxy=min(y for x,y in pts),max(y for x,y in pts)
        for y in range(miny,maxy+1):
            for x in range(minx,maxx+1):
                inside=False
                for (ax,ay),(bx,by) in zip(pts,pts[1:]+pts[:1]):
                    if ((ay>y+.5)!=(by>y+.5)) and x+.5<(bx-ax)*(y+.5-ay)/(by-ay)+ax:
                        inside=not inside
                if inside:self.dot(x,y,c)
    def line(self,c,*pts):
        for (x,y),(bx,by) in zip(pts,pts[1:]):
            sx,sy=(1 if x<bx else -1),(1 if y<by else -1)
            dx,dy=abs(bx-x),-abs(by-y)
            err=dx+dy
            while True:
                self.dot(x,y,c)
                if (x,y)==(bx,by):break
                e=2*err
                if e>=dy:err+=dy;x+=sx
                if e<=dx:err+=dx;y+=sy
    def paste(self,other,ox,oy,scale=1):
        for y in range(other.h*scale):
            for x in range(other.w*scale):
                i=((y//scale)*other.w+x//scale)*4
                j=((y+oy)*self.w+x+ox)*4
                if other.buf[i+3]:self.buf[j:j+4]=other.buf[i:i+4]
    def png(self,path):
        def chunk(tag,b):
            return struct.pack('!I',len(b))+tag+b+struct.pack('!I',zlib.crc32(tag+b))
        raw=b''.join(b'\x00'+self.buf[i:i+self.w*4] for i in range(0,len(self.buf),self.w*4))
        path.write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('!2I5B',self.w,self.h,8,6,0,0,0))+chunk(b'IDAT',zlib.compress(raw,9))+chunk(b'IEND',b''))

def read_png(p):
 b=p.read_bytes();off=8;p=bytearray();w,h,depth,typ,_,_,inter=struct.unpack('!2I5B',b[16:29]);assert (depth,typ,inter)==(8,6,0)
 while off<len(b):
  n,tag=struct.unpack('!I4s',b[off:off+8])
  if tag==b'IDAT':p+=b[off+8:off+8+n]
  off+=n+12
 raw=zlib.decompress(p);out=bytearray(w*h*4)
 def paeth(a,b,c):
  t=a+b-c;k=[abs(t-a),abs(t-b),abs(t-c)]
  return (a,b,c)[k.index(min(k))]
 for y in range(h):
  i=y*(w*4+1);f=raw[i]
  for x in range(w*4):
   j=y*w*4+x
   a=out[j-4] if x>=4 else 0;b=out[j-w*4] if y else 0;c=out[j-w*4-4] if y and x>=4 else 0
   out[j]=(raw[i+1+x]+(0,a,b,(a+b)//2,paeth(a,b,c))[f])&255
 return w,h,out

# One full-body visual study, guided by real footage. Each normalized
# landmark is the load-bearing near paw (x) and contact row (y), not a bbox.
GUIDE_X=(200,565,930,1296,1659,2007)
GUIDE_Y=(541,541,541,541,541,541)
GUIDE_EDGES=(0,365,730,1090,1450,1810,2172)
# Canonical standing is untouched. Whole-body keys: sit, fold, lick, wipe,
# lower and shift forward to stand. Subframes morph the WHOLE paw-rooted
# body with registered landmarks, not individually pasted body parts.
# (cel, ms, seated, whole body key a, whole body key b, inbetween amount)
POSES=[
 ('00-standing',100,False,-1,-1,0),('01-shift-weight',105,False,-1,5,.32),
 ('02-haunches-down',115,False,5,0,.6),('03-seated',220,True,0,0,0),
 ('04-lift-fold',120,True,0,1,.45),('05-paw-near-mouth',135,True,1,1,0),
 ('06-nose-dip',105,True,1,2,.52),('07-lick',150,True,2,2,0),
 ('08-curl-in',95,True,2,3,.48),('09-cheek-sweep',125,True,3,3,0),
 ('10-cheek-follow',95,True,3,4,.40),('11-open-wrist',100,True,3,4,.75),
 ('12-release-paw',110,True,4,4,0),('13-place-paw',120,True,4,0,.55),
 ('14-seated-rest',210,True,0,0,0),
 ('15-exit-recenter',90,True,4,4,0),('16-exit-paw-down',90,True,4,0,.58),
 ('17-exit-seated',75,True,0,0,0),('18-exit-rise',115,False,0,5,.53),
 ('19-exit-weight-forward',95,False,5,-1,.68),('20-exit-standing',70,False,-1,-1,0),
 ('21-muzzle-contact',145,True,0,0,0),('22-muzzle-short-pass',128,True,0,0,0),
 ('23-muzzle-withdraw',125,True,0,0,0),('24-muzzle-half-rest',150,True,0,0,0),
 ('25-ear-entry',122,True,0,0,0),('26-ear-fold',118,True,0,0,0),
 ('27-ear-rise',118,True,0,0,0),('28-ear-over',155,True,0,0,0),
 ('29-ear-back',135,True,0,0,0),('30-ear-sweep-down',123,True,0,0,0),
 ('31-ear-release',135,True,0,0,0),('32-ear-recover',124,True,0,0,0),
 ('33-ear-ground',143,True,0,0,0),('34-seated-reset',180,True,0,0,0),
 ('35-suspended-fold',145,True,0,0,0),('36-suspended-breath-in',200,True,0,0,0),
 ('37-suspended-breath-out',169,True,0,0,0),('38-suspended-relift',149,True,0,0,0),

]
ACTION_COUNT=15
# Tail curl, rump, shoulder, near load paw, far/active paw, cheek, ears.
MARKS=[
 [(9,11),(12,41),(25,34),(22,50),(29,46),(32,25),(23,12)],
 [(9,11),(12,41),(25,35),(22,50),(30,36),(32,27),(23,13)],
 [(9,12),(12,41),(24,36),(22,50),(28,37),(31,29),(23,16)],
 [(9,12),(12,42),(24,36),(22,50),(25,34),(32,30),(24,17)],
 [(9,12),(12,42),(24,35),(22,50),(29,41),(32,29),(24,16)],
 [(9,11),(12,36),(25,33),(22,50),(29,47),(32,25),(23,11)],
 [(8,10),(11,36),(25,32),(22,50),(30,45),(32,24),(23,10)],
]
def source_cel():
    rect=json.loads((OUT/'cat-walk-authored.json').read_text())[1]
    # Runtime frameFromStride(1, _, false) === 1 in prepareAtlas(catAuthored).
    assert rect=={'rect':[93,15,45,51],'foot':22},rect
    x,y,w,h=rect['rect'];sw,sh,s=read_png(OUT/'cat-walk-authored.png')
    base=Cel()
    for j in range(h):
        base.buf[j*w*4:(j+1)*w*4]=s[((y+j)*sw+x)*4:((y+j)*sw+x+w)*4]
    return base

def px(c,x,y):
    n=(y*W+x)*4
    return c.buf[n:n+4]

def overlay(dst,src):
    for i in range(0,len(dst.buf),4):
        b=src.buf[i+3]/255
        if not b:continue
        a=dst.buf[i+3]/255;combined=b+a*(1-b)
        for j in range(3):
            dst.buf[i+j]=round((src.buf[i+j]*b+dst.buf[i+j]*a*(1-b))/combined)
        dst.buf[i+3]=round(combined*255)

def normalized_keys():
    w,h,raw=read_png(OUT/'cat-seated-acting-guide.png')
    assert w==GUIDE_EDGES[-1] and h==724
    keys=[]
    # Gather source area with alpha weighting, avoiding dark spill from
    # transparent borders. The six cels share global scale and ground.
    for v in range(6):
        c=Cel()
        for y in range(H):
            for x in range(W):
                center_x=GUIDE_X[v]+(x-FOOT)/(.121 if x<FOOT else .147)
                center_y=GUIDE_Y[v]+(y-50.32)/.134
                sample=[]
                for j in range(round(center_y)-3,round(center_y)+4):
                    for i in range(round(center_x)-3,round(center_x)+4):
                        if not(0<=j<h and GUIDE_EDGES[v]<=i<GUIDE_EDGES[v+1]):continue
                        k=(j*w+i)*4; sample.append(raw[k:k+4])
                if not sample:continue
                alpha=sum(p[3] for p in sample)
                if alpha<25:continue
                k=(y*W+x)*4
                for channel in range(3):
                    c.buf[k+channel]=round(sum(p[channel]*p[3] for p in sample)/alpha)
                c.buf[k+3]=round(alpha/len(sample))
        # Keep only the connected painted cat and its one-pixel AA fringe;
        # a generated speck cannot become a moving extra toe or fur fleck.
        connected={50*W+FOOT}
        todo=list(connected)
        while todo:
            p=todo.pop()
            for q in (p-1,p+1,p-W,p+W):
                if 0<=q<W*H and q not in connected and c.buf[q*4+3]>38:
                    connected.add(q);todo.append(q)
        for p in range(W*H):
            if p in connected:continue
            if not any(q in connected for q in (p-1,p+1,p-W,p+W)):
                c.buf[p*4:p*4+4]=bytes(4)
        keys.append(c)
    return keys

def premul(c,x,y):
    u=int(x//1);v=int(y//1)
    fx=x-u;fy=y-v
    rgb=[0,0,0];alpha=0
    for i,j,weight in ((u,v,(1-fx)*(1-fy)),(u+1,v,fx*(1-fy)),(u,v+1,(1-fx)*fy),(u+1,v+1,fx*fy)):
        if 0<=i<W and 0<=j<H:
            pixel=px(c,i,j);a=pixel[3]*weight;alpha+=a
            for ch in range(3):rgb[ch]+=pixel[ch]*a
    return rgb,alpha

# Hand-authored contact-to-contact action. Values are paired elbow/wrist/paw
# landmarks from the camera-near shoulder. Camera-far forepaw is the support
# and is never redrawn. x/y head nod is coupled to the shoulder.
NEAR_ACTION={
 4: ((20,39),(23,42),(23,44), 0,.65,'load'),
 5: ((20,38),(25,39),(28,38), .2,1.8,'fold'),
 6: ((20,38),(27,36),(31,35), .2,3.1,'approach'),
 7: ((21.3,38),(28.5,35.8),(32.2,33), .3,4.65,'lick'),
 8: ((19.7,37),(26.5,33.5),(30.5,31), -.35,4.25,'curl'),
 9: ((19.6,36.8),(22.5,32),(27.2,29.1), -.7,4.8,'cheek-up'),
 10:((19.5,37),(24.5,33),(28.6,30.5), -.5,4.55,'cheek-down'),
 11:((19.8,37.4),(26.5,35),(29.9,34), -.1,3.05,'unwrap'),
 12:((20,38),(24.6,39),(26.7,41), 0,1.65,'lower'),
 13:((20.2,38.5),(22.8,43),(23,46), 0,.65,'land'),
 15:((20,38.2),(25,39),(27.2,41), 0,1.5,'interrupt-lower'),
 16:((20,38.7),(22.8,43),(23,46), 0,.65,'interrupt-land'),
 21:((21.5,38.8),(28.3,36.1),(32.7,33.0), .46,4.8,'short-contact'),
 22:((19.8,38.4),(27.3,35),(31.1,34.3), .35,4.2,'short-pass'),
 23:((20.1,38.4),(25.8,36.1),(29.2,36.7), .21,3.2,'short-withdraw'),
 24:((20.4,38.6),(24.9,39.5),(26.6,41.9), 0,1.4,'short-hold'),
 25:((19.7,36.9),(24.7,32.5),(29.0,30.2), -.55,4.75,'ear-entry'),
 26:((19.2,36.1),(21.6,30.1),(26.0,27.1), -.83,5.25,'ear-fold'),
 27:((18.7,34.9),(20.1,28.1),(23.2,24.8), -.85,5.85,'ear-rise'),
 28:((17.6,33.9),(19.0,26.3),(21.0,21.1), -1.45,6.55,'ear-over'),
 29:((17.3,34.5),(18.3,27.5),(19.1,23.7), -1.17,6.35,'ear-back'),
 30:((18.2,36.1),(19.6,30.5),(21.7,27.9), -.8,5.10,'ear-down'),
 31:((19.0,37.1),(22.3,33.8),(25.4,32.3), -.44,3.85,'ear-release'),
 32:((19.7,38.2),(24.3,37.5),(27.1,38.8), -.18,2.1,'ear-recover'),
 33:((20.0,39.1),(22.1,43.6),(22.6,46.7), 0,.9,'ear-ground'),
 35:((20.2,39.5),(23.7,40.3),(26.1,42.1), -.08,1.35,'suspended-fold'),
 36:((20.0,39.9),(23.1,40.5),(25.1,43.0), -.17,.92,'suspended-breath-in'),
 37:((20.0,39.5),(23.1,40.4),(25.0,42.7), -.06,1.16,'suspended-breath-out'),
 38:((20.3,38.9),(24.2,39.8),(27.0,40.9), .09,1.57,'suspended-relift'),

}

def near_motion(base,index):
    elbow,wrist,paw,lean,nod,stage=NEAR_ACTION[index]
    c=Cel()
    # A single coordinate field: the neck and shoulder follow the muzzle;
    # tail/haunches and supporting sole stay seated while weight shifts.
    for y in range(H):
        for x in range(W):
            reach=min(1,max(0,(x-12)/12))*min(1,max(0,(42-y)/14))
            turn=min(1,max(0,(40-y)/15))
            sx=x-lean*reach;sy=y-nod*reach*turn
            # Over-ear wipes push the head forward and turn the cheek into
            # the paw. Rotate the continuous head field; do not move eyes
            # or ears as separately assembled pieces.
            roll={25:-.04,26:-.08,27:-.12,28:-.19,29:-.17,30:-.11,31:-.06}.get(index,0)*reach*turn
            if roll:
                cx,cy=sx-29,sy-22
                sx=29+cx*cos(roll)-cy*sin(roll)
                sy=22+cx*sin(roll)+cy*cos(roll)
            # One gentle contact-specific blink; no stationary eye swapping.
            squeeze={7:.13,9:.16,21:.20,28:.32,29:.21}.get(index,0)
            if squeeze:
                eye=max(0,1-abs(sx-29)/7.5)*max(0,1-abs(sy-20)/4)
                sy+=(sy-20)*squeeze*eye
            rgb,a=premul(base,sx,sy)
            if a<5:continue
            q=(y*W+x)*4
            c.buf[q:q+4]=bytes([round(v/a) for v in rgb]+[round(a)])
    shadow=px(base,26,40)[:3]
    # Lift only the near foreleg, never the right-of-frame supporting foot.
    # Backfill its old shoulder edge with existing chest hue; the gap where
    # the front leg stood is a real silhouette opening beneath the torso.
    for y in range(37,51):
        lo=19 if y<44 else 18
        hi=26 if y<49 else 27
        for x in range(lo,hi):
            q=(y*W+x)*4
            # Taper the end of the chest by the physical lower fur curve,
            # not a flat opaque line across y=39. One subpixel fringe
            # belongs to the real belly silhouette, never to the active paw.
            reach=max(0,1-((x-21.6)/4.65)**2)
            belly=37.95+2.45*reach
            edge=max(0,min(1,belly-y+.40))
            if edge>0 and c.buf[q+3]>170:
                hue=px(base,min(25,x+1),36)[:3]
                blend=.48+.37*(1-edge)
                c.buf[q:q+4]=bytes([round(z*blend+v*(1-blend)) for z,v in zip(shadow,hue)]+[round(c.buf[q+3]*edge)])
            else:c.buf[q:q+4]=bytes(4)
    # One connected limb, rooted in the same near shoulder in every cel.
    # The soft-fur rim is opaque except at its true outer silhouette.
    shoulder=(21.7+lean*.48,32.2+nod*.32)
    knots=[(shoulder,3.85),(elbow,3.3),(wrist,2.52),(paw,3.2)]
    limb=Cel()
    core=[]
    pigment=[px(base,25,40)[:3],px(base,28,40)[:3],px(base,28,34)[:3],px(base,21,35)[:3]]
    for y in range(16,51):
        for x in range(15,39):
            dist=80;best=None
            for k,(((ax,ay),ra),((bx,by),rb)) in enumerate(zip(knots,knots[1:])):
                dx,dy=bx-ax,by-ay
                t=max(0,min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)))
                cx,cy=ax+t*dx,ay+t*dy
                r=ra+(rb-ra)*t;d=hypot(x-cx,y-cy)-r
                if d<dist:dist=d;best=(cx,cy,r,k,t)
            if dist>=.46:continue
            cx,cy,r,k,t=best
            # Do not hide the eyes. The paw reaches the real lower cheek, not
            # the eye region; visible pupil shading comes from the same cat.
            if y<26 and x>24:continue
            alpha=255 if dist<=-.53 else round(255*(.46-dist)/.99)
            if dist<=-.68:core.append((x,y))
            u=min(1,max(0,(-dist/r)*.83+.20+(cy-y)/r*.14))
            pos=u*3;k0=min(2,int(pos));f=pos-k0
            col=[round((1-f)*pigment[k0][ch]+f*pigment[k0+1][ch]) for ch in range(3)]
            q=(y*W+x)*4
            if y<36 and x<24 and c.buf[q+3]>224:
                f=.71*max(0,1-hypot(x-shoulder[0],y-shoulder[1])/4.4)
                col=[round((1-f)*z+f*c.buf[q+ch]) for ch,z in enumerate(col)]
            # The limb's dark pigment is a silhouette rim, not an ink line
            # across the continuous neck/chest. Over opaque torso, roll the
            # rim toward local fur and the adjacent near-leg midtone.
            # Keep coverage, the ivory core, the eye and true silhouette.
            if 16<=x<=32 and 27<=y<=43:
                coverage=min(px(c,x+dx,y+dy)[3] for dx,dy in ((0,0),(-1,0),(1,0),(0,-1),(0,1)))
                body=max(0,min(1,(coverage-210)/45))
                rim=max(0,min(1,(dist+2.15)/1.75))
                if body and rim:
                    f=body*rim
                    warm=(184,146,122)
                    fur=[round(c.buf[q+ch]*.34+warm[ch]*.66) for ch in range(3)]
                    col=[round(z*(1-f)+fur[ch]*f) for ch,z in enumerate(col)]
            limb.buf[q:q+4]=bytes(col+[max(0,min(255,alpha))])
    if stage=='lick':
        # The release nose touches the wrist side; a one-pixel muted tongue
        # appears on contact only, without repainting mouth or eye.
        COLORS['tongue']='cb8a83';limb.line('tongue',(34,33),(33,33))
    overlay(c,limb)
    # Preserve full far contact, including toe shading, exactly. The body
    # keeps the registered world root in the engine, even with near leg up.
    for y in range(44,50):
        for x in range(27,34):
            q=(y*W+x)*4;c.buf[q:q+4]=px(base,x,y)
    assert all(px(c,x,y)[3]==255 for x,y in core if not (x>=27 and y>=44))
    assert all(px(c,x,y)==px(base,x,y) for x in range(27,34) for y in range(44,50))
    return c

def whole_body(keys,a,b,t):
    if a==b or t==0:return keys[a]
    c=Cel();la=MARKS[a];lb=MARKS[b]
    blended=[(x*(1-t)+u*t,y*(1-t)+v*t) for (x,y),(u,v) in zip(la,lb)]
    for y in range(H):
        for x in range(W):
            ax=ay=bx=by=n=0
            for (vx,vy),(sx,sy),(tx,ty) in zip(blended,la,lb):
                distance=(vx-x)**2+(vy-y)**2
                w=1/(1+distance)**1.9
                n+=w;ax+=(sx-vx)*w;ay+=(sy-vy)*w;bx+=(tx-vx)*w;by+=(ty-vy)*w
            # Pin the contact patch at two feet regardless of body bend.
            ground=max(0,min(1,(50-y)/6))
            # Use only one material sample at each pixel. Comparing cels
            # showed that a premultiplied dissolve doubled pupil edges.
            # A single whole-body texture moves into the interpolated shape.
            if t<.5:
                color,alpha=premul(keys[a],x+ax/n*ground,y+ay/n*ground)
            else:
                color,alpha=premul(keys[b],x+bx/n*ground,y+by/n*ground)
            if alpha<9:continue
            k=(y*W+x)*4
            for ch in range(3):c.buf[k+ch]=round(color[ch]/alpha)
            c.buf[k+3]=round(alpha)
    return c

DIGITS = ['111101101101111','010110010010111','111001111100111','111001111001111',
          '101101111001001','111100111001111','111100111101111','111001010010010',
          '111101111101111','111101111001111']

def contact_sheet(cels,path):
    tw,th=159,188
    sheet=Cel(tw*6,th*((len(cels)+5)//6))
    sheet.buf[:]=rgba('paper')*(sheet.w*sheet.h)
    for j,cel in enumerate(cels):
        x,y=j%6*tw,j//6*th
        sheet.poly('panel',(x+2,y+2),(x+tw-2,y+2),(x+tw-2,y+th-2),(x+2,y+th-2))
        sheet.line('rule',(x+19,y+169),(x+140,y+169))
        sheet.paste(cel,x+8,y+16,3)
        for i,value in enumerate(f'{j+1:02}'):
            pattern=DIGITS[int(value)]
            for d,n in enumerate(pattern):
                if n=='1':
                    u=x+8+i*9+(d%3)*2;v=y+7+d//3*2
                    for dy in (0,1):
                        for dx in (0,1):sheet.dot(u+dx,v+dy,'edge')
    sheet.png(path)

def wash_timeline(frames):
    # Lift once from the accepted sit. The camera-near wrist stays tucked
    # above the ground through every rewet, breath and wipe. The far paw
    # holds the same load until the active near paw finally comes down.
    recipe=[
        ('short',188,230),('cheek',189,243),('ear',177,215),('short',193,385),
        ('ear',191,210),('cheek',197,326),('short',191,262),('ear',183,301),
        ('cheek',198,195),
    ]
    cues=[[i,frames[i]['holdMs']] for i in range(4)]
    cues.append([4,129])
    accent={
        'short':[[21,148],[22,144],[23,134],[24,135],[35,129]],
        'cheek':[[8,122],[9,177],[10,144],[11,132],[12,130],[35,125]],
        'ear':[[25,118],[26,112],[27,118],[28,155],[29,137],[30,118],[31,123],[32,133],[35,120]],
    }
    for idx,(kind,wet,rest) in enumerate(recipe):
        if idx:cues.append([38,129])
        cues.extend([[5,137],[6,118],[7,wet]])
        if idx in (1,4,7):cues.extend([[6,104],[7,140]])
        cues.extend(accent[kind])
        if idx in (2,6):cues.append([37,154])
        if idx!=len(recipe)-1:cues.extend([[36,(rest+1)//2],[37,rest//2]])
    cues.extend([[37,111],[15,90],[16,95],[17,75],[14,195]])
    onset=next(i for i,(cel,_) in enumerate(cues) if cel==7)
    end=max(i for i,(cel,_) in enumerate(cues) if cel in (10,22,29))+1
    onset_ms=sum(ms for _,ms in cues[:onset])
    wash_ms=sum(ms for _,ms in cues[onset:end])
    assert wash_ms>=15000,(onset_ms,wash_ms)
    lifted={4,5,6,7,8,9,10,11,12,21,22,23,24,25,26,27,28,29,30,31,32,35,36,37,38}
    assert all(cel in lifted for cel,_ in cues[4:-4])
    return cues,onset_ms,wash_ms

def build_outputs(directory,contact=None):
    frames=[]
    atlas=Cel(W*6,H*((len(POSES)+5)//6))
    cels=[]
    base=source_cel()
    keys=normalized_keys()+[base]
    for i,(name,hold,seated,a,b,t) in enumerate(POSES):
        x,y=i%6*W,i//6*H
        cel=near_motion(keys[0],i) if i in NEAR_ACTION else whole_body(keys,a,b,t)
        # This fixed anchor belongs to the game-space ground, not the paw that moves.
        rows=[q//W for q,a in enumerate(cel.buf[3::4]) if a]
        assert (48<=max(rows)<=50) if i in NEAR_ACTION else (max(rows)==50 and cel.buf[(50*W+FOOT)*4+3]),name
        atlas.paste(cel,x,y)
        frames.append(dict(rect=[x,y,W,51],foot=FOOT,ground=51,holdMs=hold,cel=name,seated=seated,paw=NEAR_ACTION[i][2] if i in NEAR_ACTION else None))
        cels.append(cel)
    assert cels[0].buf==base.buf==cels[20].buf
    assert all(f['seated'] for f in frames[3:ACTION_COUNT])
    assert all(px(c,FOOT,50)[3]>100 for i,c in enumerate(cels) if i not in NEAR_ACTION)
    assert all(px(cels[i],29,47)==px(keys[0],29,47) for i in NEAR_ACTION)
    assert len({hashlib.sha256(c.buf).digest() for c in cels[4:14]})>=8
    atlas.png(directory/'cat-face-groom-authored.png')
    (directory/'cat-face-groom-authored.json').write_text(json.dumps(frames,indent=2)+'\n')
    pixels=(directory/'cat-face-groom-authored.png').read_bytes()
    timeline,onset,wash=wash_timeline(frames)
    compact=lambda data:json.dumps(data,separators=(',',':'))
    module=('// Rebuild with python3 art/next/draw-cat-groom.py. Do not hand-edit.\n'
        +'export const catFaceGroom=Object.freeze('+compact({
            'source':'data:image/png;base64,'+base64.b64encode(pixels).decode(),
            'frames':frames})+');\n'
        +'export const catFaceGroomTimeline=Object.freeze('+compact(timeline)+'.map(Object.freeze));\n'
        +'export const catFaceGroomOnsetMs='+str(onset)+';\n'
        +'export const catFaceGroomActiveMs='+str(wash)+';\n'
        +'export const catFaceGroomDuration='+str(sum(hold for _,hold in timeline))+';\n'
        +'export function catFaceGroomFrame(elapsed){\n'
         ' if(!Number.isFinite(elapsed)||elapsed<0||elapsed>=catFaceGroomDuration)return -1;\n'
         ' for(const [index,hold] of catFaceGroomTimeline){\n'
         '  if(elapsed<hold)return index;elapsed-=hold;\n'
         ' }return -1;\n'
         '}\n')
    if contact:contact_sheet(cels,contact)
    return module

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true')
    parser.add_argument('--contact',type=Path)
    args=parser.parse_args()
    if not args.check:
        (ROOT.parent.parent/'rpg/target-authored-cat-groom.js').write_text(build_outputs(OUT,args.contact))
    else:
        with tempfile.TemporaryDirectory() as tmp:
            directory=Path(tmp)
            module=build_outputs(directory,args.contact)
            assert module==(ROOT.parent.parent/'rpg/target-authored-cat-groom.js').read_text(),'embedded runtime asset differs from authored cels'
            for file in directory.iterdir():
                assert file.read_bytes()==(OUT/file.name).read_bytes(),f'{file.name} differs from its authored cels'
        print(f'{len(POSES)} anchored cels (exact standing start/exit) regenerate, {sum(row[1] for row in POSES)} ms')
if __name__=='__main__':main()
