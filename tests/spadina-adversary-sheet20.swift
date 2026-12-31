// Contact sheets for visual inspection of the offline game; the original
// frames stay in place and are addressed by their exact camera IDs.
import Foundation
import AppKit
let d=URL(fileURLWithPath:CommandLine.arguments[1],isDirectory:true)
let groups=URL(fileURLWithPath:CommandLine.arguments[2],isDirectory:false)
let pages=d.appendingPathComponent("pages",isDirectory:true)
try FileManager.default.createDirectory(at:pages,withIntermediateDirectories:true)
struct Shot:Decodable{let id:String,label:String}
struct Sheet:Decodable{let name:String,cols:Int,width:Int,shots:[Shot]}
let jobs=try JSONDecoder().decode([Sheet].self,from:Data(contentsOf:groups))
let text:[NSAttributedString.Key:Any]=[.font:NSFont.monospacedSystemFont(ofSize:11,weight:.medium),.foregroundColor:NSColor.white]
for job in jobs{
 let target=pages.appendingPathComponent(job.name+".jpg")
 if FileManager.default.fileExists(atPath:target.path){continue}
 if !job.shots.allSatisfy({FileManager.default.fileExists(atPath:d.appendingPathComponent($0.id+".jpg").path)}){continue}
 try autoreleasepool{
  let w=job.width,h=w*9/16+15,cols=job.cols,n=(job.shots.count+cols-1)/cols
  let size=NSSize(width:w*cols,height:n*h)
  let page=NSImage(size:size);page.lockFocus()
  NSColor.black.setFill();NSBezierPath(rect:NSRect(origin:.zero,size:size)).fill()
  for (j,q) in job.shots.enumerated(){
   autoreleasepool{
    let x=(j%cols)*w,y=(n-j/cols-1)*h
    let pic=d.appendingPathComponent(q.id+".jpg")
    guard let img=NSImage(contentsOf:pic) else {fatalError(q.id)}
    img.draw(in:NSRect(x:x,y:y+15,width:w-2,height:h-15))
    (q.label as NSString).draw(at:NSPoint(x:x+2,y:y+1),withAttributes:text)
   }
  }
  page.unlockFocus()
  let img=NSBitmapImageRep(data:page.tiffRepresentation!)!
  let data=img.representation(using:.jpeg,properties:[.compressionFactor:0.94])!
  try data.write(to:target)
 }
 print(job.name)
}
