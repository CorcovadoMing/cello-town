import Foundation
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers
func load(_ path:String)->CGImage{CGImageSourceCreateImageAtIndex(CGImageSourceCreateWithURL(URL(fileURLWithPath:path) as CFURL,nil)!,0,nil)!}
let src=load(CommandLine.arguments[1]);let w=136,h=184,ox=1194,oy=215
let cs=CGColorSpace(name:CGColorSpace.sRGB)!
func bitmap(_ w:Int,_ h:Int)->CGContext{CGContext(data:nil,width:w,height:h,bitsPerComponent:8,bytesPerRow:w*4,space:cs,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!}
let srcBuffer=bitmap(src.width,src.height),out=bitmap(w,h)
srcBuffer.draw(src,in:CGRect(x:0,y:0,width:src.width,height:src.height))
let s=srcBuffer.data!.assumingMemoryBound(to:UInt8.self),q=out.data!.assumingMemoryBound(to:UInt8.self)
let sw=src.width,sh=src.height
let edgeL:[[Double]]=[[218,1256],[222,1236],[229,1222],[239,1212],[250,1205],[263,1200],[277,1198],[396,1198]]
let edgeR:[[Double]]=[[218,1261],[222,1285],[234,1305],[250,1317],[270,1325],[396,1326]]
func unit(_ v:Double)->Double{max(0,min(1,v))}
func lerp(_ a:Double,_ b:Double,_ t:Double)->Double{a+(b-a)*t}
func smooth(_ a:Double,_ b:Double,_ x:Double)->Double{let t=unit((x-a)/(b-a));return t*t*(3-2*t)}
func interpolate(_ pts:[[Double]],_ y:Double)->Double{
 for i in 1..<pts.count where y<=pts[i][0] {
  let a=pts[i-1],b=pts[i];return lerp(a[1],b[1],unit((y-a[0])/(b[0]-a[0])))
 }
 return pts.last![1]
}
for y in 0..<h{
 let yy=Double(y+oy)+0.5
 if yy<219||yy>=395 {continue}
 let left=interpolate(edgeL,yy),right=interpolate(edgeR,yy)
 let sourceNorm=unit((yy-219)/176)
 let rowY=lerp(52,Double(sh)*0.955,sourceNorm)
 let samplingRow=Int(rowY)
 var a0=0,a1=sw-1
 while a0+2<a1&&s[(samplingRow*sw+a0)*4+3]<221{a0+=1}
 while a1-2>a0&&s[(samplingRow*sw+a1)*4+3]<221{a1-=1}
 if a1-a0<12{continue}
 for x in 0..<w {
  let xx=Double(x+ox)+0.5
  let edge=min(xx-left,right-xx)
  let m=smooth(0.1,1.8,edge)*smooth(218.5,221.2,yy)*(1-smooth(384,395,yy))
  if m<=0 {continue}
  let pct=unit((xx-left)/max(1,right-left))
  let sourceX=lerp(Double(a0+3),Double(a1-3),pct)
  let i=(y*w+x)*4
  let ww=0.92+0.08*smooth(0.04,0.58,pct)
  // Sample an area rather than a single source pixel to avoid aliasing at
  // the game's tiny aperture, while preserving the score and light shapes.
  for c in 0..<3{
   var sum=0.0,weight=0.0
   for dy in [-2,0,2] {for dx in [-2,0,2] {
    let ix=max(0,min(sw-1,Int(sourceX)+dx)),iy=max(0,min(sh-1,samplingRow+dy)),j=(iy*sw+ix)*4
    let alpha=Double(s[j+3])/255
    if alpha<0.72 {continue}
    sum+=Double(s[j+c])/alpha;weight+=1
   }}
   q[i+c]=UInt8(max(0,min(255,(sum/max(1,weight)*ww*m).rounded())))
  }
  q[i+3]=UInt8((255*m).rounded())
 }
}
let d=CGImageDestinationCreateWithURL(URL(fileURLWithPath:CommandLine.arguments[2]) as CFURL,UTType.png.identifier as CFString,1,nil)!
CGImageDestinationAddImage(d,out.makeImage()!,nil);precondition(CGImageDestinationFinalize(d))
