// Draw one row per case. The panel at left is the last human-reviewed
// frame for this record. The two larger panels are the new pair.
// Source images are never modified.
import Foundation
import AppKit
let d=URL(fileURLWithPath:CommandLine.arguments[1],isDirectory:true)
let root=d.deletingLastPathComponent()
let pages=d.appendingPathComponent("pages",isDirectory:true)
try FileManager.default.createDirectory(at:pages,withIntermediateDirectories:true)
struct Job:Decodable{
 let key:String,label:String,index:Int,side:String
}
let jobs=try JSONDecoder().decode([Job].self,from:Data(contentsOf:d.appendingPathComponent("jobs.json")))
let w=248,h=153,count=10
let text:[NSAttributedString.Key:Any]=[.font:NSFont.monospacedSystemFont(ofSize:12,weight:.medium),.foregroundColor:NSColor.white]
let size=NSSize(width:w*2+149,height:h*count)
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
 if !portion.allSatisfy({ready.contains($0.key)&&ready.contains($0.side)}){continue}
 try autoreleasepool{
  let page=NSImage(size:NSSize(width:size.width,height:CGFloat(portion.count*h)));page.lockFocus()
  NSColor.black.setFill();NSBezierPath(rect:NSRect(origin:.zero,size:size)).fill()
  for (j,q) in portion.enumerated(){
   let previous=d.lastPathComponent=="facades20" ? "facades19" : d.lastPathComponent=="facades19" ? "facades18" : d.lastPathComponent=="facades18" ? "facades17" : d.lastPathComponent=="facades17" ? "facades16" : d.lastPathComponent=="facades16" ? "facades15" : d.lastPathComponent=="facades15" ? "facades14" : d.lastPathComponent=="facades14" ? "facades13" : d.lastPathComponent=="facades13" ? "facades12" : d.lastPathComponent=="facades12" ? "facades11" : d.lastPathComponent=="facades11" ? "facades10" : q.index<=137 ? "facades9" : "recheck"
   let old=root.appendingPathComponent(previous,isDirectory:true)
   for (i,item) in [q.key,q.key,q.side].enumerated(){
    let x=i==0 ? 0:149+(i-1)*w,y=(portion.count-j-1)*h
    let pic=(i==0 ? old:d).appendingPathComponent(item+".jpg")
    guard let img=NSImage(contentsOf:pic) else {fatalError(item)}
    img.draw(in:i==0 ? NSRect(x:x,y:y+44,width:147,height:83): NSRect(x:x,y:y+16,width:w-2,height:h-16))
    let caption = [String(q.index)+"   "+q.key,String(q.label.prefix(30)),item][i]
    (caption as NSString).draw(at:NSPoint(x:x+3,y:y+1),withAttributes:text)
   }
  }
  page.unlockFocus()
  let r=NSBitmapImageRep(data:page.tiffRepresentation!)!
  let data=r.representation(using:.jpeg,properties:[.compressionFactor:0.955])!
  try data.write(to:destination)
 }
 print(index)
}
