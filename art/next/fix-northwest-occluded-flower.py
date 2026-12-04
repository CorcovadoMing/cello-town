#!/usr/bin/env python3
"""Restore the hair-occluded white flower policy of the neutral northwest pose.
Work from the native atlases, cloning hair only from the clean NW walk cels.
No change to registration, face, clothes, gait, other headings or cat.
"""
import base64
import io
import json
import sys
from pathlib import Path
from PIL import Image, ImageDraw

root = Path(sys.argv[1])
board_path = Path(sys.argv[2])
files = ("target-authored-actor-assets.js", "target-authored-hero-run.js")
board = Image.new("RGB", (9*105, 6*94), "#67826a")
draw = ImageDraw.Draw(board)
donors = []
def flower(p):
    r, g, b, a = p
    return a > 180 and r >= 193 and g >= 160 and b >= 132
for bank, name in enumerate(files):
    path = root / "rpg" / name
    raw = path.read_text()
    start = raw.index(" = ") + 3
    atlas, end = json.JSONDecoder().raw_decode(raw[start:])
    img = Image.open(io.BytesIO(base64.b64decode(atlas["source"].split(",")[1]))).convert("RGBA")
    for step in range(9):
        fr = atlas["frames"][step*8+5]
        x,y,w,h = fr["rect"]
        cel = img.crop((x,y,x+w,y+h))
        box = cel.crop((0,0,w,67))
        bx, by = step*105, bank*282
        board.paste(box,(bx,by+17),box)
        draw.text((bx+2,by+2),f"{'Run' if bank else 'Walk'} {step}", fill="white")
        pts = [(u,v) for v in range(23,44) for u in range(22,46) if flower(cel.getpixel((u,v)))]
        if not pts:
            if bank == 0:
                donors.append(cel.copy())
        else:
            left, top, right, bottom = (min(u for u,v in pts),min(v for u,v in pts),max(u for u,v in pts),max(v for u,v in pts))
            pix=cel.load()
            cx=(left+right)*0.5
            cy=(top+bottom)*0.5
            rx=(right-left)*0.5+3.3
            ry=(bottom-top)*0.5+3.3
            area = [(u,v,(((u-cx)/rx)**2+((v-cy)/ry)**2)**0.5) for u in range(left-4,right+5) for v in range(top-4,bottom+5)]
            rim = [(u,v) for u,v,m in area if 0.90 < m < 1.25 and pix[u,v][3]>245]
            def loss(d, dx, dy):
                q=d.load()
                return sum(sum((pix[u,v][j]-q[u+dx,v+dy][j])**2 for j in range(3)) + (25000 if q[u+dx,v+dy][3]<245 else 0) for u,v in rim)
            _, which, dx,dy=min((loss(d,dx,dy),i,dx,dy) for i,d in enumerate(donors) for dx in range(-5,6) for dy in range(-5,6))
            sample=donors[which].load()
            petals=set(pts)
            for u,v,m in area:
                if (u,v) in petals: mix=1
                else: mix=min(1,max(0,(1.07-m)/0.27))
                if mix:
                    old=pix[u,v]
                    new=sample[u+dx,v+dy]
                    pix[u,v]=tuple(round(old[j]*(1-mix)+new[j]*mix) for j in range(3))+(old[3],)
            assert not any(flower(pix[u,v]) for u,v in pts)
            img.paste(cel,(x,y))
            print(name,step,which,dx,dy,len(pts))
        box=cel.crop((0,0,w,67))
        board.paste(box,(bx,by+111),box)
        draw.text((bx+2,by+96),"Corrected",fill="white")
    out=io.BytesIO()
    img.save(out,format="PNG",compress_level=8)
    atlas["source"]="data:image/png;base64,"+base64.b64encode(out.getvalue()).decode()
    path.write_text(raw[:start]+json.dumps(atlas,separators=(",",":"))+raw[start+end:])
board.crop((0,0,945,470)).save(board_path)
