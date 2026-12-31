// Prepare aligned contact sheets for human review. Always draw photos
// in the order previous / current / current rake / extra. Do not process
// partial pages while the browser is still writing the last shot.
import Foundation
import AppKit
let d=URL(fileURLWithPath:CommandLine.arguments[1],isDirectory:true)
let ninth=d.lastPathComponent=="facades9"
let old=d.deletingLastPathComponent().appendingPathComponent(ninth ? "facades8":"recheck",isDirectory:true)
let pages=d.appendingPathComponent("pages",isDirectory:true)
try FileManager.default.createDirectory(at:pages,withIntermediateDirectories:true)
struct Job:Decodable{
 let key:String,label:String,index:Int,side:String,extra:String?
}
let jobs=try JSONDecoder().decode([Job].self,from:Data(contentsOf:d.appendingPathComponent("jobs.json")))
let w=355,h=225,count=8
let text:[NSAttributedString.Key:Any]=[.font:NSFont.monospacedSystemFont(ofSize:15,weight:.medium),.foregroundColor:NSColor.white]
let size=NSSize(width:w*4,height:h*count)
let log=try String(contentsOf:d.appendingPathComponent("log.jsonl"),encoding:.utf8)
let ready=Set(log.split(separator:"\n").compactMap{line->String? in
  guard let event=try? JSONSerialization.jsonObject(with:Data(line.utf8)) as? [String:Any] else{return nil}
  return event["name"] as? String
})
for start in stride(from:0,to:jobs.count,by:count){
 let index=start/count
 let destination=pages.appendingPathComponent(String(format:"%02d.jpg",index))
 if FileManager.default.fileExists(atPath:destination.path){continue}
 let portion=jobs[start..<min(start+count,jobs.count)]
 if !portion.allSatisfy({ready.contains($0.key)&&ready.contains($0.side)&&($0.extra==nil||ready.contains($0.extra!))}){continue}
 try autoreleasepool{
  let page=NSImage(size:size);page.lockFocus()
  NSColor.black.setFill();NSBezierPath(rect:NSRect(origin:.zero,size:size)).fill()
  for (j,q) in portion.enumerated(){
   for (i,item) in [q.key,q.key,q.side,q.extra].enumerated(){
    let x=i*w,y=(count-j-1)*h
    guard let item=item else {continue}
    let pic=(i==0 ? old:d).appendingPathComponent(item+".jpg")
    guard let img=NSImage(contentsOf:pic) else {fatalError(item)}
    img.draw(in:NSRect(x:x,y:y+23,width:w-2,height:h-25))
    let latest = ninth ? "9  " : "8  "
    let caption = [(ninth ? "8  " : "7  ")+String(q.index)+"   "+q.key,latest+String(q.label.prefix(30)),latest+q.side,latest+item][i]
    (caption as NSString).draw(at:NSPoint(x:x+3,y:y+2),withAttributes:text)
   }
  }
  page.unlockFocus()
  let r=NSBitmapImageRep(data:page.tiffRepresentation!)!
  let data=r.representation(using:.jpeg,properties:[.compressionFactor:0.93])!
  try data.write(to:destination)
 }
 print(index)
}
