import Foundation
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers
let scale=4,w=84,h=100
let color=CGColorSpace(name:CGColorSpace.sRGB)!
func context(_ w:Int,_ h:Int)->CGContext{CGContext(data:nil,width:w,height:h,bitsPerComponent:8,bytesPerRow:w*4,space:color,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!}
let c=context(w*scale,h*scale)
c.translateBy(x:0,y:CGFloat(h*scale));c.scaleBy(x:CGFloat(scale),y:-CGFloat(scale))
typealias R=(Double,Double,Double)
func P(_ x:Double,_ y:Double)->CGPoint{CGPoint(x:x,y:y)}
func C(_ a:R,_ opacity:Double=1)->CGColor{CGColor(colorSpace:color,components:[a.0/255,a.1/255,a.2/255,opacity])!}
func shifted(_ a:R,_ d:Double)->R{(max(0,min(255,a.0+d)),max(0,min(255,a.1+d)),max(0,min(255,a.2+d)))}
func shade(_ path:CGPath,_ a:R,_ b:R,_ p:CGPoint,_ q:CGPoint,_ opacity:Double=1){
 c.saveGState();c.addPath(path);c.clip();c.drawLinearGradient(CGGradient(colorsSpace:color,colors:[C(a,opacity),C(b,opacity)] as CFArray,locations:[0,1])!,start:p,end:q,options:[.drawsBeforeStartLocation,.drawsAfterEndLocation]);c.restoreGState()
}
func stem(_ a:CGPoint,_ b:CGPoint,_ d:CGPoint,_ e:CGPoint,_ width:Double,_ pigment:R,_ opacity:Double=1){
 let path=CGMutablePath();path.move(to:a);path.addCurve(to:e,control1:b,control2:d)
 c.setLineCap(.round);c.setStrokeColor(C(pigment,opacity));c.setLineWidth(width);c.addPath(path);c.strokePath()
}
func leaf(_ x:Double,_ y:Double,_ len:Double,_ w:Double,_ dir:Double,_ a:R,_ b:R,_ opacity:Double=1) {
 c.saveGState();c.translateBy(x:x,y:y);c.rotate(by:dir)
 let path=CGMutablePath();path.move(to:P(0,0));path.addQuadCurve(to:P(0,-len),control:P(-w,-len*0.57));path.addQuadCurve(to:P(0,0),control:P(w,-len*0.70));path.closeSubpath()
 shade(path,a,b,P(-w,-len*0.75),P(w*0.7,-len*0.19),opacity)
 stem(P(0,0),P(0,-len*0.2),P(-0.3,-len*0.49),P(0,-len*0.86),0.42,shifted(a,11),opacity*0.63)
 c.restoreGState()
}
struct Bloom{let x,y,r,tilt:Double;let grade:Int;let near:Bool
 init(_ x:Double,_ y:Double,_ r:Double,_ tilt:Double,_ grade:Int,_ near:Bool=true){self.x=x;self.y=y;self.r=r;self.tilt=tilt;self.grade=grade;self.near=near}}
let palette:[(R,R,R)]=[
 ((219,185,184),(160,120,133),(116,88,117)),
 ((190,149,178),(129,91,144),(89,69,112)),
 ((174,128,174),(106,78,137),(68,54,105)),
 ((151,116,166),(92,74,124),(61,58,89)),
 ((205,159,179),(135,86,137),(95,63,105))
]
func blossom(_ f:Bloom) {
 let (lit,body,dark)=palette[f.grade],o=f.near ? 0.99:0.85
 c.saveGState();c.translateBy(x:f.x,y:f.y);c.rotate(by:f.tilt);c.scaleBy(x:f.r,y:f.r)
 // Curved bell with three separately shaded outer lobes and a dished mouth.
 let bell=CGMutablePath();bell.move(to:P(-0.87,-0.12))
 bell.addQuadCurve(to:P(-0.45,-0.66),control:P(-0.76,-0.57));bell.addQuadCurve(to:P(0.13,-0.55),control:P(-0.11,-0.81))
 bell.addQuadCurve(to:P(0.79,-0.35),control:P(0.55,-0.64));bell.addQuadCurve(to:P(0.82,0.39),control:P(1.02,0.07))
 bell.addQuadCurve(to:P(0.51,0.55),control:P(0.67,0.64));bell.addQuadCurve(to:P(0.06,0.64),control:P(0.28,0.72))
 bell.addQuadCurve(to:P(-0.35,0.46),control:P(-0.23,0.69));bell.addQuadCurve(to:P(-0.87,-0.12),control:P(-0.74,0.4));bell.closeSubpath()
 shade(bell,lit,dark,P(-0.45,-0.62),P(0.51,0.51),o)
 let disk=CGMutablePath();disk.addEllipse(in:CGRect(x:0.27,y:-0.27,width:0.58,height:0.55))
 shade(disk,shifted(dark,-8),body,P(0.5,-0.2),P(0.84,0.3),o)
 let lobe=CGMutablePath();lobe.move(to:P(-0.76,-0.21));lobe.addQuadCurve(to:P(0.69,-0.30),control:P(-0.25,-0.76));lobe.addQuadCurve(to:P(-0.72,0.0),control:P(-0.17,-0.40));lobe.closeSubpath()
 shade(lobe,shifted(lit,16),body,P(-0.38,-0.52),P(0.66,0.17),o*0.91)
 if f.r>2.4 {c.setFillColor(C(shifted(lit,8),o*0.56));c.fillEllipse(in:CGRect(x:0.45,y:-0.10,width:0.16,height:0.12))}
 c.restoreGState()
}
// Lower palmate leaves are separate from the background shrub and bury the
// ends of both stems. The smaller spire has a separate foot and posture.
leaf(41,91,13,3.6,-0.94,(98,129,66),(38,77,51),0.96)
leaf(41,90,13.8,4.1,0.91,(114,139,68),(40,85,52),0.95)
leaf(48,87,13.4,4.0,0.74,(103,136,76),(47,89,53),0.92)
leaf(53,84,12.9,3.4,1.06,(91,126,66),(37,83,55),0.9)
leaf(48,84,12.8,3.5,-0.9,(96,131,70),(47,88,56),0.91)
stem(P(43,91),P(39,78),P(35,59),P(34,45),2.4,(58,89,50))
stem(P(43,91),P(40,79),P(35,63),P(34,46),0.78,(113,136,67),0.94)
stem(P(48,90),P(55,72),P(61,43),P(68.5,12),2.35,(63,91,55),0.95)
stem(P(48,90),P(54,74),P(60,43),P(68.3,13),0.66,(107,130,65),0.94)
leaf(37,75,10.1,1.95,-1.05,(100,132,73),(52,90,68))
leaf(52,77,9.4,1.6,1.17,(109,140,76),(57,90,66))
leaf(55,67,9.7,1.25,0.84,(91,123,60),(48,80,59))
leaf(60,48,8.8,1.08,1.45,(98,111,71),(51,87,68))
let heads=[
 Bloom(37,78,3.4,0.11,4,false),Bloom(33,74,3.25,-0.71,2),Bloom(40,70,3.65,0.25,2),
 Bloom(29.4,66,3.5,2.95,1),Bloom(38.8,65.4,3.03,0.38,3),Bloom(32.3,60.6,2.9,2.97,4),
 Bloom(38.1,59.5,2.88,0.26,1,false),Bloom(34.2,55.3,2.55,0.27,3),Bloom(35,50.7,2.8,3.02,1),Bloom(34.2,46.3,2.5,0.43,2),
 Bloom(58,64,3.25,0.88,3,false),Bloom(51.4,60,3.26,2.94,2),Bloom(61.1,62.7,3.6,0.75,2),
 Bloom(53.9,55.1,3.29,2.9,2),Bloom(62.6,55.1,3.09,0.28,3,false),
 Bloom(56.8,48.3,2.97,2.87,3),Bloom(63.4,47.7,2.81,0.45,2),Bloom(57.7,43,2.67,2.8,3),
 Bloom(66.3,41.6,3.31,0.5,1,false),Bloom(62.1,36.7,3.2,2.95,2),Bloom(69.1,32.8,2.76,0.34,1),
 Bloom(59.6,31.3,2.43,2.99,1),Bloom(61.3,28.8,2.44,2.96,0),Bloom(68.7,27.1,2.28,0.29,0),
 Bloom(66.5,23.2,2.42,2.77,0,false),Bloom(71.1,19.6,2.49,0.3,0),
 Bloom(65.9,16.9,2.33,2.98,0),Bloom(69.4,15.1,2.0,0.42,0),Bloom(68.9,12.1,1.8,0.74,0)
]
for f in heads {blossom(f)}
let small=context(w,h);small.interpolationQuality = .high
small.draw(c.makeImage()!,in:CGRect(x:0,y:0,width:w,height:h))
let url=URL(fileURLWithPath:CommandLine.arguments[1]) as CFURL
let save=CGImageDestinationCreateWithURL(url,UTType.png.identifier as CFString,1,nil)!
CGImageDestinationAddImage(save,small.makeImage()!,nil);CGImageDestinationFinalize(save)
