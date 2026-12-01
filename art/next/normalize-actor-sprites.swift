// Prepare a native eight-column/five-row source atlas for the Next renderer.
// Usage: swift normalize-actor-sprites.swift hero|cat source.png output-prefix
import Foundation
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers
let args=CommandLine.arguments
precondition(args.count==4,"actor source.png output-prefix")
let actor=args[1],u=URL(fileURLWithPath:args[2]),prefix=args[3]
precondition(["hero","cat"].contains(actor))
let src=CGImageSourceCreateImageAtIndex(CGImageSourceCreateWithURL(u as CFURL,nil)!,0,nil)!
precondition(src.width==1536 && src.height==1024,"Recheck the production crop grid for a different source size")
let sr=CGColorSpace(name:CGColorSpace.sRGB)!,input=CGContext(data:nil,width:1536,height:1024,bitsPerComponent:8,bytesPerRow:1536*4,space:sr,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!
input.draw(src,in:CGRect(x:0,y:0,width:1536,height:1024))
let pixels=input.data!.assumingMemoryBound(to:UInt8.self)
let xc=[0,221,415,610,798,976,1158,1336,1536]
let yc=actor=="hero" ? [0,205,407,612,811,1024] : [0,221,420,615,807,1024]
let cellW=actor=="hero" ? 122:77, cellH=actor=="hero" ? 164:66
let outW=cellW*8,outH=cellH*5
let output=CGContext(data:nil,width:outW,height:outH,bitsPerComponent:8,bytesPerRow:outW*4,space:sr,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!
func box(_ col:Int,_ row:Int)->CGRect{
 var left=xc[col+1],right=xc[col],top=yc[row+1],bottom=yc[row],count=0
 for y in yc[row]..<yc[row+1]{for x in xc[col]..<xc[col+1] {
  let i=(y*1536+x)*4, a=pixels[i+3]
  if a < 64 { for k in 0..<4{pixels[i+k]=0};continue}
  if a < 224 {continue}
  left=min(left,x);right=max(right,x);top=min(top,y);bottom=max(bottom,y);count+=1
 }}
 precondition(count>1900 && left>xc[col] && right<xc[col+1]-1 && top>yc[row] && bottom<yc[row+1]-1,"Clipped or missing sprite \(col), \(row), \([left,top,right,bottom,count])")
 return CGRect(x:left-1,y:top-1,width:right-left+3,height:bottom-top+3)
}
let boxes=(0..<5).map{row in (0..<8).map{box($0,row)}}, trimmed=input.makeImage()!
var metadata=[[String:Any]]()
for row in 0..<5 {
 for col in 0..<8 {
  let idle=boxes[0][col],rect=boxes[row][col],basis=actor=="hero" ? 150.0:51.0
  // A single scale per direction avoids growing/shrinking the body each
  // frame; the sprite's width and stride silhouette stay unconstrained.
  let scale=basis/idle.height
  let ww=Int((rect.width*scale).rounded()),hh=Int((rect.height*scale).rounded())
  let baseline=Int((idle.midX-rect.minX)*scale)
  precondition(ww<cellW && hh<=cellH && baseline>=0 && baseline<ww)
  let ddx=col*cellW+(cellW-ww)/2, ddy=row*cellH+cellH-hh
  output.interpolationQuality = .high
  output.draw(trimmed.cropping(to:rect)!,in:CGRect(x:ddx,y:outH-ddy-hh,width:ww,height:hh))
  metadata.append(["rect":[ddx,ddy,ww,hh],"foot":baseline])
 }
}
let d=CGImageDestinationCreateWithURL(URL(fileURLWithPath:prefix+".png") as CFURL,UTType.png.identifier as CFString,1,nil)!
CGImageDestinationAddImage(d,output.makeImage()!,nil);precondition(CGImageDestinationFinalize(d))
try JSONSerialization.data(withJSONObject:metadata,options:[.prettyPrinted,.sortedKeys]).write(to:URL(fileURLWithPath:prefix+".json"))
