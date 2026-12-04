#!/usr/bin/env python3
"""Install full-body authored outdoor rest drawings, preserving all game phase keys."""
import base64, json
from pathlib import Path
from PIL import Image

here=Path(__file__).resolve().parent
actors=here/"source/actors"
png=actors/"cat-outdoor-forepaws-authored.png"
source=Image.open(actors/"cat-outdoor-rest-full-body.png").convert("RGBA")
assert source.size == (63*4,51*3)
index=(0,1,2,3,4,4,5,6,7,7,8,9,10,10,11,11,11,10,10,11,11)
frames=json.loads(png.with_suffix(".json").read_text())
assert len(frames)==len(index)
atlas=Image.new("RGBA",(63*6,51*4))
for i,(cell,frame) in enumerate(zip(index,frames)):
    x,y=cell%4*63,cell//4*51
    tile=source.crop((x,y,x+63,y+51))
    xx,yy,w,h=frame["rect"]
    assert (w,h,frame["foot"])==(63,51,26)
    atlas.paste(tile,(xx,yy))
atlas.save(png)
payload=dict(source="data:image/png;base64,"+base64.b64encode(png.read_bytes()).decode(),frames=frames)
(here.parent.parent/"rpg/target-authored-cat-outdoor-forepaws.js").write_text(
    "// Rebuild with python3 art/next/pack-cat-full-body-rest.py.\n"+
    "export const catOutdoorForepawsAsset="+json.dumps(payload,separators=(",",":"))+";\n")
