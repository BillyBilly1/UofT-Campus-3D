// Inspect both rolled and cut triangles. A vertical line test alone
// will miss a wall hanging under an old support slab.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readPacket } from '../tools/read-packet.js';
import { Reader } from '../src/engine/streaming/packet.js';
import { surreyCut as p,surreyProfile as level } from '../src/simulation/campus/quad-park.js';
const read=path=>readFileSync(path,'utf8');
const data=JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0,-1)).Campus;
const samples=[],bridge=[];
for(const x of [1150.76,1151.241,1152.814,1154.077,1156.438,1157.301]){
  for(let i=0;i<=82;i++){
    const d=.093+i*.401;
    samples.push({x,y:p.mouth+d,z:level(d),hits:[]});
  }
}
for(const x of [1142.96,1148.145,1150.588,1154.819,1156.617,1160.728,1164.922,1168.062,1173.581,1175.115]){
  for(const y of [-84.785,-83.877,-82.791])bridge.push({x,y,hits:[]});
}
const intrusions=[];
function clip(a,fn){
  const next=[];
  for(let i=0;i<a.length;i++){
    const q=a[i],v=a[(i+1)%a.length],l=fn(q),r=fn(v);
    if(l>0)next.push(q);
    if((l>0)!==(r>0))next.push(q.map((x,k)=>x+(v[k]-x)*l/(l-r)));
  }
  return next;
}
function trace(v,idx,name,glass){
  for(let i=0;i<idx.length;i+=3){
    const a=3*idx[i],b=3*idx[i+1],c=3*idx[i+2];
    const left=Math.min(v[a],v[b],v[c]),right=Math.max(v[a],v[b],v[c]);
    if(right<1140||left>1177)continue;
    const south=Math.min(v[a+1],v[b+1],v[c+1]),north=Math.max(v[a+1],v[b+1],v[c+1]);
    const portal=right>p.west+.913&&left<p.east-.914&&south<p.back-.783&&north>p.mouth+.058;
    const passage=south< -82.161&&north> -85.511;
    if(!portal&&!passage)continue;
    if(portal&&Math.min(v[a+2],v[b+2],v[c+2])<2.643){
      const tri=[a,b,c].map(k=>[v[k],v[k+1]-p.mouth,v[k+2]]);
      for(const [d,e] of [[.061,2.4],[2.4,30.6],[30.6,32.7],[32.7,p.back-p.mouth-.778]]){
        const h=level(d),s=(level(e)-h)/(e-d);
        let clipped=tri;
        for(const half of [q=>q[0]-p.west-.907,q=>p.east-.901-q[0],
          q=>q[1]-d,q=>e-q[1],q=>q[2]-h-s*(q[1]-d)-.041,q=>h+s*(q[1]-d)+2.455-q[2]]){
          clipped=clip(clipped,half);
          if(!clipped.length)break;
        }
        if(clipped.length)intrusions.push([name,clipped]);
      }
    }
    if(glass)continue;
    const a1=v[b]-v[a],a2=v[b+1]-v[a+1],b1=v[c]-v[a],b2=v[c+1]-v[a+1],det=a1*b2-a2*b1;
    if(Math.abs(det)<1e-8)continue;
    for(const q of (passage&&portal?[...samples,...bridge]:passage?bridge:samples)){
      if(q.x<left||q.x>right||q.y<south||q.y>north)continue;
      const x=q.x-v[a],y=q.y-v[a+1],u=(x*b2-y*b1)/det,w=(y*a1-x*a2)/det;
      if(u<0||w<0||u+w>1)continue;
      q.hits.push([v[a+2]+u*(v[b+2]-v[a+2])+w*(v[c+2]-v[a+2]),name]);
    }
  }
}
for(const name of [...data.packs,...data.cells.filter(([x,y])=>x>=17&&x<=18&&y>=-4&&y<=-1).map(a=>a.join('_'))]){
  const bytes=readPacket(Buffer.from(read('data/Campus/'+name+'.js').split('"')[1],'base64'));
  const s=new Reader(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));
  for(let i=0,n=s.number();i<n;i++){
    const joint=s.number(),glass=s.number();
    const count=s.number(),size=s.number(),pos=s.array(Float32Array,3*count);
    s.array(Uint32Array,2*count);s.array(Float32Array,count);
    if(joint===data.firstWalker)s.array(Uint32Array,count);
    const idx=s.array(Uint32Array,size);
    if(!joint)trace(pos,idx,name,glass);
  }
  s.check();
}
const missing=samples.filter(q=>!q.hits.some(([z])=>Math.abs(q.z-z)<.017));
const suspended=bridge.filter(q=>!q.hits.some(([z])=>z>=3.194&&z<=3.958));
const low=bridge.filter(q=>q.hits.some(([z])=>z>.305&&z<3.113));
console.log(samples.length-missing.length,'of',samples.length,'Surrey ramp samples on grade,',intrusions.length,'intrusions');
console.log(bridge.length-suspended.length,'of',bridge.length,'Whitney span samples supported,',low.length,'low obstructions');
for(const rows of [missing,intrusions,suspended,low])assert.equal(rows.length,0,JSON.stringify(rows.slice(0,3)));
