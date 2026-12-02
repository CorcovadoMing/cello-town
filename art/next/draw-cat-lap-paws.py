#!/usr/bin/env python3
"""Two independent camera-three-quarter shoulder and forepaw rests on the lap.

No positions/sprites are reflected or cloned between two meanings:
palms bearing the muzzle/chest, and both wrists folded into the body.
"""
from pathlib import Path
import runpy,json
from math import hypot
HERE=Path(__file__).resolve().parent
tool=runpy.run_path(str(HERE/'draw-cat-loaf.py'))
W,H,FOOT=tool['W'],tool['H'],tool['FOOT']
Cel,draw,head_tuck=tool['Cel'],tool['paint'],tool['doze']
compact=runpy.run_path(str(HERE/'draw-hero-notice.py'))['write_compact']
paint_forepaws=tool['paint_forepaws']
registry=paint_forepaws.__globals__['FOREPAWS']
# Both forepaws face forward along the upper surface of the lap, one a
# little farther from the camera. Full rounded wrist rotation is visible
# before the muzzle relaxes above the paired palms.
registry['lap-palms-approach']=(((28.4,38.4),(28.5,41.3),(33.1,44.7),(37.2,46.9)),((35.0,39.3),(36.0,42.5),(39.0,44.1),(42.4,45.1)),.82)
registry['lap-palms-rest']=(((28.7,39.1),(29.2,41.8),(34.4,44.9),(39.1,47.1)),((35.1,39.8),(37.2,42.9),(40.0,43.6),(44.1,45.0)),1.0)
# Camera-near shoulder rounds to the inside. Both wrists point inward,
# with the farther toe largely hidden by its chest instead of extending
# across the fabric. The near toe peeks just below the ivory bib.
registry['lap-fold-approach']=(((28.1,37.2),(25.8,41.9),(28.0,44.1),(30.1,46.0)),((35.2,36.9),(36.1,41.1),(35.3,43.8),(36.4,44.5)),.78)
registry['lap-fold-rest']=(((28.1,37.9),(25.4,42.8),(28.4,44.1),(29.5,45.7)),((34.8,38.5),(34.1,41.6),(33.4,43.4),(34.6,45.0)),1.0)
groom_cel=tool['groom_cel'];base=groom_cel(14)
keys=[
 ('palms-approach','lap-palms-approach',.88,.13,.23,.12),
 ('palms-together','lap-palms-rest',.96,.14,.35,.78),
 ('palms-calm','lap-palms-rest',.96,.14,.56,.84),
 ('fold-approach','lap-fold-approach',.86,.12,.20,0),
 ('fold-tucked','lap-fold-rest',.92,.12,.24,0),
 ('fold-calm','lap-fold-rest',.93,.12,.53,.07),
]
def palm_cushions(cel,weight):
 # Distinguish rounded pad of each forward wrist at the actual contact
 # edge, not free-standing circles elsewhere on her knee.
 for cx,cy,rx,ry,lo,hi in ((43.2,44.9,3.40,2.3,(130,87,72),(231,197,171)),
                             (38.6,46.85,4.05,2.45,(141,103,83),(250,222,190))):
  for y in range(42,51):
   for x in range(33,49):
    r=hypot((x-cx)/rx,(y-cy)/ry)
    a=min(1,max(0,(1.14-r)*4.5))*min(1,max(0,(y-42.0)*1.5))*weight
    if a<=0:continue
    q=(y*W+x)*4;back=cel.buf[q+3]*(1-a)/255;full=a+back
    light=min(1,max(0,.73+(cy-y)*.20+(cx-x)*.04-(r**2)*.39))
    rgb=[(1-light)*d+light*l for d,l in zip(lo,hi)]
    cel.buf[q:q+4]=bytes([round((v*a+cel.buf[q+k]*back)/full) for k,v in enumerate(rgb)]+[round(full*255)])
 return cel

atlas=Cel(W*len(keys),H)
for i,(label,limbs,drop,roll,breath,dip) in enumerate(keys):
 pose=draw(base,(limbs,drop,1,breath,roll,.075),None,None)
 if dip:pose=head_tuck(pose,dip)
 if i<3:pose=palm_cushions(pose,.45 if i==0 else 1)
 atlas.paste(pose,i*W,0)
out=HERE/'source/actors'
compact(atlas,out/'cat-lap-paws.png')
(out/'cat-lap-paws.json').write_text(json.dumps([dict(rect=[i*W,0,W,H],foot=FOOT,phase=k[0]) for i,k in enumerate(keys)],indent=2)+'\n')
