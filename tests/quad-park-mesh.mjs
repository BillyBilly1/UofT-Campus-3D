// Vertical sections through the shipped Campus mesh. At the Wellesley
// ramp, each sample must have a driving surface on grade and clearance
// up to the canopy. This catches old grass, survey and backing layers.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { readPacket } from '../tools/read-packet.js';
import { parkRamp, rampGrade, rampPoint } from '../src/simulation/campus/quad-park.js';

const data=JSON.parse(readFileSync('data/catalogue.js','utf8').split(' = ')[1].trim().slice(0,-1)).Campus;
const queries=[];
for(const offset of [1.933,2.924,4.163,6.278,7.761,8.833]){
  for(let k=0;k<83;k++){
    const d=.094+.41*k;
    const [x,y]=rampPoint(offset,d);
    queries.push({x,y,d,z:rampGrade(d),hits:[]});
  }
}
// Batch queries by metre of depth rather than tracing every triangle
// against all 498 points. The front and last rows also test slab seams.
const buckets=new Map();
for(const a of queries){
  const y=Math.floor(a.y);
  if(!buckets.has(y))buckets.set(y,[]);
  buckets.get(y).push(a);
}
for(const name of [
  ...data.packs,
  ...data.cells.filter(([i,j])=>i>=17&&i<=18&&j>=-1&&j<=0).map(a=>a.join('_')),
]){
  const file=readFileSync('data/Campus/'+name+'.js','ascii').split('"')[1];
  const bytes=readPacket(Buffer.from(file,'base64'));
  let off=4;
  for(let k=bytes.readUInt32LE();k;k--){
    const [joint,glass,nv,nt]=new Int32Array(bytes.buffer,bytes.byteOffset+off,4);
    const base=bytes.byteOffset+off+16;
    off+=16+nv*24+nt*4;
    if(joint||glass)continue;
    const v=new Float32Array(bytes.buffer,base,3*nv),idx=new Uint32Array(bytes.buffer,base+nv*24,nt);
    const material=new Float32Array(bytes.buffer,base+20*nv,nv);
    for(let t=0;t<nt;t+=3){
      const a=idx[t]*3,b=idx[t+1]*3,c=idx[t+2]*3;
      const l=Math.min(v[a],v[b],v[c]),r=Math.max(v[a],v[b],v[c]);
      if(l>1160.57||r<1150.93)continue;
      const y=Math.min(v[a+1],v[b+1],v[c+1]),s=Math.max(v[a+1],v[b+1],v[c+1]);
      if(y> -6.934||s< -41.82)continue;
      const ax=v[b]-v[a],ay=v[b+1]-v[a+1],bx=v[c]-v[a],by=v[c+1]-v[a+1];
      const det=ax*by-ay*bx;
      if(Math.abs(det)<1e-8)continue;
      for(let i=Math.max(-43,Math.floor(y));i<=Math.min(0,Math.floor(s));i++)
      for(const p of buckets.get(i)||[]){
        if(p.x<l||p.x>r||p.y<y||p.y>s)continue;
        const x=p.x-v[a],w=p.y-v[a+1],u=(x*by-w*bx)/det,q=(ax*w-ay*x)/det;
        if(u<0||q<0||u+q>1)continue;
        const z=v[a+2]+u*(v[b+2]-v[a+2])+q*(v[c+2]-v[a+2]);
        p.hits.push([z,name,+material[a/3].toFixed(5)]);
      }
    }
  }
}
const fail=[];
let shortest=Infinity;
for(const p of queries){
  const floor=p.hits.find(([z])=>Math.abs(z-p.z)<.014);
  const ceiling=p.hits.filter(([z])=>z>p.z+.055).sort((a,b)=>a[0]-b[0])[0];
  if(floor&&ceiling&&ceiling[0]-p.z>=3.271){
    shortest=Math.min(shortest,ceiling[0]-p.z);
  }else fail.push([p.d,p.x,p.y,p.z,p.hits.slice(0,5)]);
}
console.log(queries.length-fail.length,'of',queries.length,'garage sections clear, shortest sampled height',shortest.toFixed(3));
assert.equal(fail.length,0,JSON.stringify(fail.slice(0,3)));
const section=fileURLToPath(new URL('./architecture-sight.mjs',import.meta.url));
const rays=['1152.618,-8.084,1.93,-89','1157.688,-8.658,1.92,-89',
  '1152.494,-28.278,-1.021,-89','1157.489,-27.113,-.948,-89',
  '1148.273,-20.117,2,0','1162.721,-30.381,2,180'];
const shots=execFileSync(process.execPath,[section,...rays],{encoding:'utf8'}).trim().split('\n');
assert.equal(shots.length,rays.length);
const ranges=[1.9507,2.3337];
for(let i=0;i<rays.length;i++){
  const line=shots[i];
  assert(line.startsWith(rays[i]+' '));
  const hits=JSON.parse(line.slice(rays[i].length+1));
  if(i<2)assert.equal(hits.length,0,'obstruction in driveway '+line);
  else if(i<4)assert(hits.length&&hits[0][0]>13.43&&hits[0][0]<14.74&&!hits[0][2],'missing gate '+line);
  else {
    assert(hits.length>=2&&hits[0][2]&&hits[1][2],'glass passage '+line);
    assert(hits[0][1]===-6&&hits[1][1]===-6,'glass material '+line);
    assert(Math.abs(hits[0][0]-ranges[i-4])<.015,'frame '+line);
    assert(hits[1][0]-hits[0][0]>9.95,'distance across both lanes '+line);
  }
}
console.log('Ramp sight lines clear to both gates and across both glass walls');
