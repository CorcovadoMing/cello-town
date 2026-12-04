#!/usr/bin/env python3
"""Redraw the complete seated → foreleg rest → rise at the SE ground anchor."""
import base64, json, runpy
from math import cos, sin, hypot
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
old = runpy.run_path(str(HERE / "draw-cat-loaf.py"))
Cel, smooth, raster = (old[name] for name in ("Cel", "smooth", "raster_mesh"))
W, H, LEFT, FOOT = 63, 51, 4, 26

def rest(base, pose):
    _, drop, reach, breath, roll, _ = pose
    def joint(x, y):
        head = smooth(13, 21, x) * (1 - smooth(32, 44, y))
        u, v = x - 28, y - 25
        flank = (1 - smooth(14, 29, x)) * smooth(19, 30, y) * (1 - smooth(40, 49, y))
        shoulder = smooth(13, 25, x) * (1 - smooth(42, 50, y))
        tail = (1 - smooth(10, 23, x)) * (1 - smooth(20, 43, y))
        px = x + LEFT + 1.8 * drop * shoulder + head * ((cos(roll)-1)*u-sin(roll)*v)
        py = y + 9.9 * head * drop + head * (sin(roll)*u+(cos(roll)-1)*v)
        py += 4.4 * drop * flank - breath * flank + 7.2 * drop * tail
        px -= 1.2 * drop * tail
        near = smooth(16, 22, x) * (1 - smooth(25, 33, x)) * smooth(33, 49, y)
        far = smooth(28, 36, x) * smooth(31, 47, y)
        px += reach * (7.4 * near + 9.2 * far)
        py -= reach * (2.5 * near + 2.8 * far)
        return px, py
    cel = raster(base, Cel(W, H), joint)
    if reach > .15:
        # Two complete planted foreleg masses, layered far then near. The
        # first controls sit inside the ivory bib and emerge at the elbow;
        # the wrist tapers before the toes, rather than as an attached oval.
        # Colors are sampled from the exact SE seated bib, lower chest
        # and contact edge, not a second pink material painted at the joint.
        gain = smooth(.15, .70, reach)
        def mix(a, b, q):
            return a + (b-a)*q
        def blends(a,b,q):
            return [mix(a[k],b[k],q) for k in range(3)]
        for near_leg in (False, True):
            if near_leg:
                curve=((26.4+2.7*reach,36.3+2.7*drop),
                       (29.0+4.8*reach,41.4+1.2*drop),
                       (33.0+7.9*reach,44.4+1.6*drop),
                       (34.5+11*reach,46.4+0.35*drop))
                widths=(4.55,3.55,1.72,2.42)
                ivory, middle, umber=(246,219,200),(212,176,155),(113,78,61)
                rim_light,rim_shadow=(143,99,76),(83,57,44)
            else:
                curve=((30.7+2.1*reach,35.6+2.5*drop),
                       (34.0+4.1*reach,38.0+1.3*drop),
                       (36.2+8.0*reach,40.6+1.9*drop),
                       (40.0+9*reach,43.4+0.1*drop))
                widths=(3.8,2.78,1.47,1.92)
                ivory,middle,umber=(225,192,171),(187,148,124),(102,70,56)
                rim_light,rim_shadow=(134,91,71),(73,49,39)
            line=[]
            for q in range(32):
                t=q/31; u=1-t
                cx,cy=(u*u*u*curve[0][k]+3*u*u*t*curve[1][k]+3*u*t*t*curve[2][k]+t*t*t*curve[3][k] for k in (0,1))
                w=mix(widths[0],widths[1],smooth(0,.40,t))
                w=mix(w,widths[2],smooth(.34,.80,t))
                w=mix(w,widths[3],smooth(.82,1,t))
                line.append((cx,cy,w,t))
            for y in range(32,H):
                for x in range(22,W):
                    px,py=x+.5,y+.5
                    d,cx,cy,w,t=min((hypot(px-x0,py-y0)-w0,x0,y0,w0,t0) for x0,y0,w0,t0 in line)
                    if d>.48:continue
                    q=(y*W+x)*4
                    al=cel.buf[q+3]/255
                    # Avoid any separate dark line at the chest. At the
                    # root, use the actual transformed fur already below.
                    # Keep shadow on the lower contour/inside the paw split.
                    entrance=smooth(-.35,.27,t+(px-cx)*.14)
                    taper=1-smooth(-.52,.48,d)
                    a=gain*taper*(entrance if al>.55 else max(entrance,.92))
                    if a<.012:continue
                    under=smooth(-.29,.83,(py-cy)/w)
                    heel_shade=under*(.58+.38*smooth(.04,.82,t))
                    lit=blends(ivory,middle,heel_shade)
                    edge=smooth(-1.04,-.16,d)*smooth(.22,.86,under)
                    pigment=blends(lit,umber,edge*.82)
                    # The authored distal silhouette was too close in tone
                    # to the lit path. A thin warm contour follows each
                    # full paw through motion; it never crosses the chest.
                    # Strength is greatest on the underside/tip, lighter on
                    # the upper fur; alpha and the planted sole stay intact.
                    distal=smooth(.42,.77,t)
                    outer=smooth(-1.25,-.28,d)
                    toe=smooth(.73,.99,t)
                    rim_strength=distal*outer*(.52+.23*under+.17*toe)
                    rim=blends(rim_light,rim_shadow,under*.92)
                    pigment=blends(pigment,rim,rim_strength)
                    if al>.52:
                        into_old=(1-smooth(.06,.46,t))*al
                        pigment=blends(pigment,cel.buf[q:q+3],into_old)
                    rem=(1-a)*al
                    total=a+rem
                    cel.buf[q:q+4]=bytes([round((a*v+rem*cel.buf[q+k])/total) for k,v in enumerate(pigment)]+[round(255*total)])
    return cel

def main():
    atlas = Cel(W*6,H*4)
    base, rise, stand = old["groom_cel"](14), old["groom_cel"](19), old["source_cel"]()
    poses = old["POSES"]
    extra = {-i:old["register_rise"](base,rise,t) for i,t in zip(range(3,7),(.18,.36,.57,.79))}
    frames=[]
    for i, p in enumerate(poses):
        name,drop,reach,breath,roll,eyes = p
        posture = rest(base,(name,drop,reach,breath,roll*.55,eyes)) if drop>0 else old["paint"](base,p,rise,stand,extra)
        x,y=i%6*W,i//6*H
        atlas.paste(posture,x,y)
        frames.append(dict(rect=[x,y,W,H],foot=FOOT,phase=name))
    folder=HERE/"source/actors"; png=folder/"cat-outdoor-forepaws-authored.png"; atlas.png(png)
    (folder/"cat-outdoor-forepaws-authored.json").write_text(json.dumps(frames,indent=2)+"\n")
    data="data:image/png;base64,"+base64.b64encode(png.read_bytes()).decode()
    (ROOT/"rpg/target-authored-cat-outdoor-forepaws.js").write_text("// Rebuild with python3 art/next/draw-cat-outdoor-forepaws.py.\nexport const catOutdoorForepawsAsset="+json.dumps(dict(source=data,frames=frames),separators=(",",":"))+";\n")

if __name__ == "__main__":
    main()
