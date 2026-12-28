// Check the built surfaces, including survey plates and terrain behind
// the custom pavement. A rider should not meet the former flat sidewalk
// on the way down the parking drive. Glass and dynamic objects excluded.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {readPacket} from '../tools/read-packet.js';
import {Reader} from '../src/engine/streaming/packet.js';
import {bayWorld,bayStairs,garageWorld,garageLevel,wellesley56 as q} from '../src/simulation/campus/quad-wellesley.js';

const data=JSON.parse(readFileSync('data/catalogue.js','utf8').split(' = ')[1].trim().slice(0,-1)).Campus;
const probes=[],bins=new Map();
function sample(kind,[x,y],z,clear){
  const row={kind,x,y,z,clear,hits:[]};
  probes.push(row);
  const k=Math.floor(y);
  if(!bins.has(k))bins.set(k,[]);
  bins.get(k).push(row);
}
for(const u of [1.127,2.451,3.647,4.821,5.217]){
  for(let k=0;k<82;k++){
    const d=.123+k*.257;
    sample('garage',garageWorld(d,u),garageLevel(d),2.233);
  }
}
for(let k=0;k<q.count;k++){
  const d=(k+.5)*q.tread,z=q.base+(k+1)*q.rise;
  for(let j=1;j<q.rails.length;j++){
    const x=(q.rails[j-1]+q.rails[j])*.5;
    sample('south stair',bayWorld(x,q.start+d),z,2.115);
  }
  for(let j=1;j<bayStairs.rails.length;j++){
    const y=(bayStairs.rails[j-1]+bayStairs.rails[j])*.5;
    sample('east stair',bayWorld(bayStairs.start-d,y),z,2.115);
  }
}
for(const y of [1.48,7.687,14.344,26.223,37.99,40.328,46.763,51.448,55.838]){
  sample('Bay sidewalk',bayWorld(31.25,y),.18,2.161);
}
function scan(v,idx){
  for(let i=0;i<idx.length;i+=3){
    const a=3*idx[i],b=3*idx[i+1],c=3*idx[i+2];
    if(Math.min(v[a+2],v[b+2],v[c+2])>4.5)continue;
    const l=Math.min(v[a],v[b],v[c]),r=Math.max(v[a],v[b],v[c]);
    if(l>1334||r<1306)continue;
    const lo=Math.min(v[a+1],v[b+1],v[c+1]),hi=Math.max(v[a+1],v[b+1],v[c+1]);
    if(lo>82||hi<16.9)continue;
    const ax=v[b]-v[a],ay=v[b+1]-v[a+1],bx=v[c]-v[a],by=v[c+1]-v[a+1],det=ax*by-ay*bx;
    if(Math.abs(det)<1e-9)continue;
    for(let j=Math.max(16,Math.floor(lo));j<=Math.min(82,Math.floor(hi));j++){
      for(const p of bins.get(j)??[]){
        if(p.x<l||p.x>r||p.y<lo||p.y>hi)continue;
        const u=p.x-v[a],w=p.y-v[a+1],s=(u*by-w*bx)/det,t=(ax*w-ay*u)/det;
        if(s<0||t<0||s+t>1)continue;
        p.hits.push(v[a+2]+s*(v[b+2]-v[a+2])+t*(v[c+2]-v[a+2]));
      }
    }
  }
}
for(const name of [...data.packs,...data.cells.filter(([x,y])=>x===20&&(y===0||y===1)).map(a=>a.join('_'))]){
  const file=readFileSync('data/Campus/'+name+'.js','ascii').split('"')[1];
  const bytes=readPacket(Buffer.from(file,'base64'));
  const input=new Reader(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));
  for(let i=0,n=input.number();i<n;i++){
    const tag=input.number(),pane=input.number(),count=input.number(),size=input.number();
    const v=input.array(Float32Array,count*3);
    for(let j=0;j<3;j++)input.array(Uint32Array,count);
    if(tag===data.firstWalker)input.array(Uint32Array,count);
    const idx=input.array(Uint32Array,size);
    if(!tag&&!pane)scan(v,idx);
  }
}
const failures=probes.filter(p=>!p.hits.some(z=>Math.abs(z-p.z)<.015)||p.hits.some(z=>z-p.z>.044&&z-p.z<p.clear));
console.log(probes.length-failures.length,'of',probes.length,'Wellesley and Bay parking, tread and sidewalk sections have walking clearance');
assert.equal(failures.length,0,JSON.stringify(failures.slice(0,4)));
