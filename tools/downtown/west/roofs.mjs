// Read the same packed triangle stream as the isolated Studio preview.
// This intentionally sees only the west sub-scene. Regional fallback and
// pre-existing D-series models are checked in the joint audit, separately.
import { gunzipSync } from 'node:zlib';
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { Reader } from '../../../src/engine/streaming/packet.js';

const base='qa/downtown/west/';
const html=readFileSync(base+'previews/index.html','utf8');
const left=html.indexOf('window.preview=')+'window.preview='.length;
const packet=JSON.parse(html.slice(left,html.indexOf('</script>',left)));
const compressed=Buffer.from(packet.encoded,'base64');
const raw=gunzipSync(compressed),source=new Reader(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength));
// Pending claims have empty columns too. Include them in the envelope
// even before their mesh is supplied, keeping the city grid phase fixed.
const factor=5;
let x0=394,x1=710,y0=-1461,y1=-900;
const claims=new Set(JSON.parse(readFileSync(base+'ids.json','utf8')));
for(const item of JSON.parse(readFileSync(base+'../survey/mass2025.json','utf8'))){
  if(!claims.has(item.id))continue;
  for(const [x,y]of item.ring[0]){
    x0=Math.min(x0,Math.floor(x)-1);x1=Math.max(x1,Math.ceil(x)+1);
    y0=Math.min(y0,Math.floor(y)-1);y1=Math.max(y1,Math.ceil(y)+1);
  }
}
const width=(x1-x0)*factor,height=(y1-y0)*factor;
const roof=new Float32Array(width*height);
let n=0,up=0;
for(let m=source.number();m--;){
  const tag=source.number(),pane=source.number(),count=source.number(),size=source.number();
  const p=source.array(Float32Array,3*count);
  source.array(Uint32Array,(tag===packet.layout.firstWalker?4:3)*count);
  const ids=source.array(Uint32Array,size);
  n+=size/3;
  for(let i=0;i<size;i+=3){
    const a=ids[i]*3,b=ids[i+1]*3,c=ids[i+2]*3;
    const za=p[a+2],zb=p[b+2],zc=p[c+2];
    if(Math.max(za,zb,zc)<1.01)continue;
    const ax=(p[a]-x0)*factor-.5,ay=(p[a+1]-y0)*factor-.5;
    const bx=(p[b]-x0)*factor-.5,by=(p[b+1]-y0)*factor-.5;
    const cx=(p[c]-x0)*factor-.5,cy=(p[c+1]-y0)*factor-.5;
    const ux=bx-ax,uy=by-ay,vx=cx-ax,vy=cy-ay,det=ux*vy-uy*vx;
    if(det<1e-8)continue;
    up++;
    const l=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),r=Math.min(width-1,Math.floor(Math.max(ax,bx,cx)));
    const d=Math.max(0,Math.ceil(Math.min(ay,by,cy))),t=Math.min(height-1,Math.floor(Math.max(ay,by,cy)));
    for(let y=d;y<=t;y++)for(let x=l;x<=r;x++){
      const u=((x-ax)*vy-(y-ay)*vx)/det,v=((y-ay)*ux-(x-ax)*uy)/det;
      if(u<-1e-7||v<-1e-7||u+v>1.0000001)continue;
      const z=za+u*(zb-za)+v*(zc-za);
      const k=y*width+x;
      if(z>roof[k])roof[k]=z;
    }
  }
}
source.check();
if(n!==packet.triangles||up===0)throw new Error('Inconsistent triangle count '+n+' / '+packet.triangles);
const meta={factor,x0,x1,y0,y1,width,height,triangles:n,up,hash:createHash('sha256').update(compressed).digest('hex')};
writeFileSync(base+'notes/roofs.f32',new Uint8Array(roof.buffer));
writeFileSync(base+'notes/roofs.json',JSON.stringify(meta,null,2)+'\n');
console.log(meta);
