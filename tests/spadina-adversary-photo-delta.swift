// Swift 5 on macOS. Compare only supplied local images, with the originals
// left untouched. A changed pixel is not necessarily a changed model.
import Foundation
import CoreGraphics
import ImageIO
let root=URL(fileURLWithPath:CommandLine.arguments[1],isDirectory:true)
let latest=CommandLine.arguments.count>2 ? CommandLine.arguments[2] : "recheck"
let previous=latest=="facades24" ? "facades23" : latest=="facades23" ? "facades22" : latest=="facades22" ? "facades21" : latest=="facades21" ? "facades20" : latest=="facades20" ? "facades19" : latest=="facades19" ? "facades18" : latest=="facades18" ? "facades17" : latest=="facades17" ? "facades16" : latest=="facades16" ? "facades15" : latest=="facades15" ? "facades14" : latest=="facades14" ? "facades13" : latest=="facades13" ? "facades12" : latest=="facades12" ? "facades11" : latest=="facades11" ? "facades10" : latest=="facades9" ? "facades8" : latest=="recheck" ? "round2" : "recheck"
let out=root.appendingPathComponent(latest,isDirectory:true)
func read(_ url:URL) throws -> [String:Any] {
    return try JSONSerialization.jsonObject(with: Data(contentsOf:url)) as! [String:Any]
}
let prevIDs=try read(root.appendingPathComponent(previous+"/photo-ids.json"))
let earlier=latest=="facades24" ? try read(root.appendingPathComponent("facades22/photo-ids.json")) : [:]
let ids=earlier.merging(prevIDs){ _, next in next }
let six=try read(root.appendingPathComponent("final/spot-ids.json"))
let ninth=latest=="facades10" ? try read(root.appendingPathComponent("facades9/photo-ids.json")) : [:]
let current=out.appendingPathComponent("photo-delta.json")
var result: [String:Any] = FileManager.default.fileExists(atPath:current.path) ? try read(current) : [:]
let W=240,H=136
func pixels(_ path:URL)->[UInt8]?{
    guard let src=CGImageSourceCreateWithURL(path as CFURL,nil),
          let img=CGImageSourceCreateImageAtIndex(src,0,nil) else { return nil }
    var rgba=[UInt8](repeating:0,count:W*H*4)
    rgba.withUnsafeMutableBytes { raw in
       let context=CGContext(data:raw.baseAddress,width:W,height:H,bitsPerComponent:8,bytesPerRow:W*4,space:CGColorSpaceCreateDeviceRGB(),bitmapInfo:CGImageAlphaInfo.noneSkipLast.rawValue)!
       context.interpolationQuality = .high
       context.draw(img,in:CGRect(x:0,y:0,width:W,height:H))
    }
    return rgba
}
let prior=result.count
for key in ids.keys.sorted() {
   let name=key+".jpg", destination=out.appendingPathComponent(name)
   if result[key] != nil || !FileManager.default.fileExists(atPath:destination.path) {continue}
   autoreleasepool {
    guard let next=pixels(destination) else{return}
    var row=[String:Double]()
    for old in latest=="recheck" ? ["round2","final"] : [ninth[key] != nil ? "facades9" : prevIDs[key]==nil ? "facades22" : previous] {
      if old=="final" && six[key]==nil {continue}
      guard let before=pixels(root.appendingPathComponent(old+"/"+name))else{continue}
      var delta=0,area=0
      for k in stride(from:0,to:W*H*4,by:4) {
       let score=abs(Int(next[k])-Int(before[k]))+abs(Int(next[k+1])-Int(before[k+1]))+abs(Int(next[k+2])-Int(before[k+2]))
       delta+=score
       if score>45 {area+=1}
      }
      row[old]=round(10000*Double(area)/Double(W*H))/10000
      row[old+"Mae"]=round(1000*Double(delta)/Double(3*W*H))/1000
    }
    result[key]=row
   }
}
try JSONSerialization.data(withJSONObject:result,options:.sortedKeys).write(to:current,options:.atomic)
print("Compared",result.count,"views,",result.count-prior,"new")
