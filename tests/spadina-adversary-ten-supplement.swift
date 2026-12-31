// Auxiliary photographs grouped solely to facilitate visual review.
import Foundation
import AppKit
let d=URL(fileURLWithPath:CommandLine.arguments[1],isDirectory:true)
let pages=d.appendingPathComponent("pages",isDirectory:true)
try FileManager.default.createDirectory(at:pages,withIntermediateDirectories:true)
struct Extra:Decodable{let id:String,key:String}
let jobs=try ["extra","more"].flatMap{try JSONDecoder().decode([Extra].self,from:Data(contentsOf:d.appendingPathComponent($0+".json")))}
let w=355,h=218,count=10
let text:[NSAttributedString.Key:Any]=[.font:NSFont.monospacedSystemFont(ofSize:12,weight:.medium),.foregroundColor:NSColor.white]
let log=try String(contentsOf:d.appendingPathComponent("log.jsonl"),encoding:.utf8)
let ready=Set(log.split(separator:"\n").compactMap{line->String? in
  guard let event=try? JSONSerialization.jsonObject(with:Data(line.utf8)) as? [String:Any] else{return nil}
  return event["name"] as? String
})
for start in stride(from:0,to:jobs.count,by:count){
 let index=start/count
 let destination=pages.appendingPathComponent(String(format:"aux-%02d.jpg",index))
 if FileManager.default.fileExists(atPath:destination.path){continue}
 let portion=jobs[start..<min(start+count,jobs.count)]
 if !portion.allSatisfy({ready.contains($0.id)}){continue}
 try autoreleasepool{
  let n=(portion.count+1)/2
  let size=NSSize(width:w*2,height:n*h)
  let page=NSImage(size:size);page.lockFocus()
  NSColor.black.setFill();NSBezierPath(rect:NSRect(origin:.zero,size:size)).fill()
  for (j,q) in portion.enumerated(){
    let x=(j%2)*w,y=(n-j/2-1)*h
    let pic=d.appendingPathComponent(q.id+".jpg")
    guard let img=NSImage(contentsOf:pic) else {fatalError(q.id)}
    img.draw(in:NSRect(x:x,y:y+18,width:w-2,height:h-18))
    let caption=String(start+j)+" "+q.id+" "+q.key
    (caption as NSString).draw(at:NSPoint(x:x+3,y:y+1),withAttributes:text)
  }
  page.unlockFocus()
  let img=NSBitmapImageRep(data:page.tiffRepresentation!)!
  let data=img.representation(using:.jpeg,properties:[.compressionFactor:0.96])!
  try data.write(to:destination)
 }
 print("extra",index)
}
