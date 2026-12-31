// Sample actual, authored Campus roof geometry at half-metre centres. This
// detects holes in the build and maps survey outlines back to source groups.
// Do not use a count of these groups or a roof hit as a quality assessment.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { strict as assert } from 'node:assert';
import { Reader } from '../src/engine/streaming/packet.js';
import { readPacket } from './read-packet.js';

const [out = 'qa/quad/grid', root = '.'] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const read = path => readFileSync(join(root, path), 'utf8');
const cat = JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0, -1)).Campus;
const world = JSON.parse(read(root === '.' ? 'docs/world.json' : 'world.json')).filter(g => g.zone === 'Campus');
const groups = JSON.parse(read(root === '.' ? '.cache/Campus-groups.json' : 'groups.json'));
const spans = new Map();
assert.equal(groups.length, world.length);
const width = 3060, height = 2150, scale = 2, west = 60, south = -425;
const z = new Float32Array(width * height), group = new Uint16Array(z.length), detail = new Uint32Array(z.length);
for (const [i, { name, spans: parts }] of groups.entries()) {
  const g = world[i];
  assert.equal(name,g.name);
  if (!parts || !/buildings\/|house-spadina|context-garden|harbord-west|bridge\.js/.test(g.file)) continue;
  const [x,y,,r,t,h] = g.bounds;
  if (r < west || t < south || x > west + width/scale || y > south + height/scale || h < 1.2) continue;
  for (const [key,part,start,n] of parts) {
    if (!spans.has(key)) spans.set(key,new Map());
    const packet = spans.get(key);
    if (!packet.has(part)) packet.set(part,[]);
    packet.get(part).push([i+1,start,start+n]);
  }
}
function draw(p, idx, id, from, end) {
  for (let j=from; j<end; j+=3) {
    const a=idx[j]*3,b=idx[j+1]*3,c=idx[j+2]*3;
    const h=p[a+2],k=p[b+2],l=p[c+2];
    if (Math.max(h,k,l)<1.2) continue;
    const x=(p[a]-west)*scale-.5,y=(p[a+1]-south)*scale-.5,
      u=(p[b]-west)*scale-.5,v=(p[b+1]-south)*scale-.5,
      r=(p[c]-west)*scale-.5,t=(p[c+1]-south)*scale-.5;
    const X=Math.round((x+u+r)/3),Y=Math.round((y+v+t)/3);
    if (X>=0 && Y>=0 && X<width && Y<height) detail[Y*width+X]++;
    const dx=u-x,dy=v-y,dr=r-x,dt=t-y,area=dx*dt-dy*dr;
    if (Math.abs(area)<.0001) continue;
    const minX=Math.max(0,Math.ceil(Math.min(x,u,r))),maxX=Math.min(width-1,Math.floor(Math.max(x,u,r)));
    const minY=Math.max(0,Math.ceil(Math.min(y,v,t))),maxY=Math.min(height-1,Math.floor(Math.max(y,v,t)));
    for (let row=minY;row<=maxY;row++) for (let col=minX;col<=maxX;col++) {
      const s=((col-x)*dt-(row-y)*dr)/area,w=((row-y)*dx-(col-x)*dy)/area;
      if (s<-.000001 || w<-.000001 || s+w>1.000001) continue;
      const H=h+(k-h)*s+(l-h)*w, q=row*width+col;
      if (H>=1.2 && H>z[q]) {z[q]=H;group[q]=id;}
    }
  }
}
for (const [key,batch] of spans) {
  const p = readPacket(Buffer.from(read('data/Campus/'+key+'.js').split('"')[1],'base64'));
  const reader = new Reader(p.buffer.slice(p.byteOffset,p.byteOffset+p.length));
  for(let i=0,n=reader.number();i<n;i++) {
    const tag = reader.number();
    reader.number();
    const count=reader.number(),len=reader.number(), pos=reader.array(Float32Array,3*count);
    reader.array(Uint32Array,2*count);
    reader.array(Float32Array,count);
    if(tag===cat.firstWalker) reader.array(Uint32Array,count);
    const idx=reader.array(Uint32Array,len);
    for(const [id,start,end] of batch.get(i)??[]) {assert(end<=len);draw(pos,idx,id,start,end);}
  }
  reader.check();
}
writeFileSync(join(out,'grid.json'),JSON.stringify({width,height,scale,west,south,groups:[null,...world]}));
for(const [key,d] of Object.entries({z,group,detail})) writeFileSync(join(out,key+'.bin'),d);
console.log(spans.size,'packets,',group.reduce((n,g)=>n+!!g,0)/scale**2,'m² of projected surfaces above 1.2 m');
