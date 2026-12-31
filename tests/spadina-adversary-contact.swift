// macOS contact sheets of in-game evidence. Labels use stable survey IDs.
// swift tests/spadina-adversary-contact.swift <inventory.json> <jpg directory>
import AppKit
import Foundation
guard CommandLine.arguments.count>2 else { fatalError("Pass the inventory and photograph directory") }
let input = URL(fileURLWithPath: CommandLine.arguments[1])
let dir = URL(fileURLWithPath: CommandLine.arguments[2],isDirectory:true)
let target = CommandLine.arguments.count > 3 ? CommandLine.arguments[3] : "sheets"
let output=dir.appendingPathComponent(target,isDirectory:true)
try FileManager.default.createDirectory(at: output, withIntermediateDirectories:true)
let jobs=try JSONSerialization.jsonObject(with: Data(contentsOf:input)) as! [[String:Any]]
let rows=8, columns=5, perPage=rows*columns, w=260, h=162
let size=NSSize(width:w*columns,height:h*rows)
let textStyle:[NSAttributedString.Key: Any]=[.font:NSFont.monospacedSystemFont(ofSize:13,weight:.medium),.foregroundColor:NSColor.white]
for i in stride(from:0,to:jobs.count,by:perPage) {
  let page=output.appendingPathComponent(String(format:"%02d.jpg",i/perPage))
  if FileManager.default.fileExists(atPath:page.path){continue}
  let entries=jobs[i..<min(i+perPage,jobs.count)]
  if !entries.allSatisfy({ FileManager.default.fileExists(atPath:dir.appendingPathComponent(($0["key"] as! String)+".jpg").path) }){continue}
  try autoreleasepool {
    let image=NSImage(size:size)
    image.lockFocus()
    NSColor.black.setFill()
    NSBezierPath(rect:NSRect(origin:.zero,size:size)).fill()
    for (k,entry) in entries.enumerated() {
      autoreleasepool {
        let id=entry["key"] as! String
        let at=dir.appendingPathComponent(id+".jpg")
        guard let thumb=NSImage(contentsOf:at)else{fatalError("Missing "+id)}
        let x = w*(k%columns), y = h*(rows-1-k/columns)
        thumb.draw(in:NSRect(x:x,y:y+18,width:w-2,height:h-20))
        let value=id+" "+String((entry["label"] as! String).suffix(19))
        (value as NSString).draw(at:NSPoint(x:x+3,y:y+1),withAttributes:textStyle)
      }
    }
    image.unlockFocus()
    let r=NSBitmapImageRep(data:image.tiffRepresentation!)!
    let data=r.representation(using:.jpeg,properties:[.compressionFactor:0.90])!
    try data.write(to:page)
  }
  print(page.lastPathComponent)
}
