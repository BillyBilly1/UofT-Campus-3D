// The ROM service stair pierces several surface meshes. Check the actual
// compressed vertices. A correct player height can hide a floating apron.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Reader} from '../src/engine/streaming/packet.js';
import {readPacket} from '../tools/read-packet.js';
import {southStair as f, serviceLocal, serviceLevel, servicePoint, yard90} from '../src/simulation/campus/quad-planetarium.js';
const read=path=>readFileSync(path,'utf8');
const data=JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0,-1)).Campus;
const questions=[];
for(const shift of [0,2.08])for(const offset of [-.561,-.354,-.087,.122,.427,.548]){
  const d=offset+shift;
  for(let j=0;j<f.count;j++)for(const fx of [.22,.53,.81]){
    const u=-(j+fx)*f.run,[x,y]=servicePoint(u,d),z=f.top-(j+1)*f.rise;
    questions.push({x,y,z,hits:[]});
    assert.equal(yard90(x,y),f.top);
    assert.equal(yard90(...servicePoint(u,f.rail)),-1);
    assert.ok(Math.abs(z-serviceLevel(x,y))<f.rise);
  }
  for(let j=0;j<55;j++){
    const [x,y]=servicePoint(f.west+.817+.155*j,d);
    questions.push({x,y,z:serviceLevel(x,y),hits:[]});
  }
}
// Vertical dividers and kerbs are invisible to a downwards ray. Clip
// in stair coordinates to test the whole shared landing, clear of the
// louvred doors, wall-mounted services and the three handrail returns.
const intrusions=[];
function inCourt(p,a,b,c,name){
  let points=[a,b,c].map(i=>[...serviceLocal(p[i],p[i+1]),p[i+2]]);
  for(const [axis,start,end] of [[0,f.west+.738,-3.567],[1,-.622,2.702],[2,-1.013,2.921]]){
    for(const [limit,side] of [[start,1],[end,-1]]){
      const next=[];
      for(let j=0;j<points.length;j++){
        const e=points[j],q=points[(j+1)%points.length];
        const u=side*(e[axis]-limit),v=side*(q[axis]-limit);
        if(u>0)next.push(e);
        if((u>0)!==(v>0))next.push(e.map((x,k)=>x+(q[k]-x)*u/(u-v)));
      }
      if(!next.length)return;
      points=next;
    }
  }
  intrusions.push([name,points]);
}
let crystal=-Infinity,rack=-Infinity;
const detect=(p,idx,name)=>{
  for(let i=0;i<p.length;i+=3){
    if(Math.abs(p[i]-874.55)<.32&&Math.abs(p[i+1]-571.82)<.32)crystal=Math.max(crystal,p[i+2]);
    if(p[i]>846.82&&p[i]<849.47&&p[i+1]>477.8&&p[i+1]<483.177)rack=Math.max(rack,p[i+2]);
  }
  for(let i=0;i<idx.length;i+=3){
    const a=3*idx[i],b=3*idx[i+1],c=3*idx[i+2];
    if(Math.min(p[a+2],p[b+2],p[c+2])>4.5)continue;
    const l=Math.min(p[a],p[b],p[c]),r=Math.max(p[a],p[b],p[c]);
    if(r<897||l>911)continue;
    const s=Math.min(p[a+1],p[b+1],p[c+1]),n=Math.max(p[a+1],p[b+1],p[c+1]);
    if(s>461||n<455.4)continue;
    if(r>897.72&&l<906.53&&Math.max(p[a+2],p[b+2],p[c+2])>-1.018)inCourt(p,a,b,c,name);
    const u=p[b]-p[a],v=p[b+1]-p[a+1],w=p[c]-p[a],h=p[c+1]-p[a+1],area=u*h-v*w;
    if(Math.abs(area)<1e-8)continue;
    for(const q of questions){
      if(q.x<l||q.x>r||q.y<s||q.y>n)continue;
      const x=q.x-p[a],y=q.y-p[a+1],m=(x*h-y*w)/area,k=(y*u-x*v)/area;
      if(m<0||k<0||m+k>1)continue;
      const height=p[a+2]+m*(p[b+2]-p[a+2])+k*(p[c+2]-p[a+2]);
      q.hits.push([height,name]);
    }
  }
};
for(const name of [...data.packs,...data.cells.filter(([x,y])=>x>=13&&x<=15&&y>=6&&y<=9).map(a=>a.join('_'))]){
  const bytes=readPacket(Buffer.from(read('data/Campus/'+name+'.js').split('"')[1],'base64'));
  const stream=new Reader(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));
  for(let i=0,n=stream.number();i<n;i++){
    const joint=stream.number();stream.number();
    const count=stream.number(),size=stream.number(),p=stream.array(Float32Array,3*count);
    stream.array(Uint32Array,2*count);stream.array(Float32Array,count);
    if(joint===data.firstWalker)stream.array(Uint32Array,count);
    const indices=stream.array(Uint32Array,size);
    if(!joint)detect(p,indices,name);
  }
  stream.check();
}
const gaps=questions.filter(q=>!q.hits.some(([z])=>Math.abs(z-q.z)<.025));
assert.ok(Math.abs(crystal-35.27)<.1,'ROM north crystal tip '+crystal);
assert.ok(Math.abs(rack-37.21)<.1,'ROM southern support frame '+rack);
const blocked=questions.filter(q=>q.hits.some(([z])=>z>q.z+.026&&z<2.972));
assert.equal(intrusions.length,0,JSON.stringify(intrusions.slice(0,2)));
assert.equal(gaps.length,0,JSON.stringify(gaps.slice(0,2)));
assert.equal(blocked.length,0,JSON.stringify(blocked.slice(0,2)));
console.log('ROM south stair and landing',questions.length,'sections with physical support and clear headroom, no intrusions in the shared landing');

// The regional low-detail survey includes the dome even in its union
// outline (139753). It must not close the demolished court when flying.
const {makeSkyData}=await import('../src/engine/renderer/horizon-data.js');
const {Campus}=JSON.parse(read('assets/skyline.json'));
const rows=Campus.rows.filter(r=>[139743,139744,139746,139753].includes(r[0]));
const outline=rows.find(row=>row[0]===139753);
assert(outline && outline.includes(4262),'missing original conjoined perimeter');
const sky=makeSkyData('Campus',{Campus:{...Campus,rows}});
let west=false,east=false;
for(let j=0;j<sky.positions.length;j+=3){
  const [x,y]=sky.positions.subarray(j,j+2);
  if(x>865&&x<897&&y<460&&y>420)assert.fail('demolished projection hall reappears in skyline');
  if(Math.hypot(x-807.4,y-460.3)<.01)west=true;
  if(Math.hypot(x-910.9,y-462)<.01)east=true;
}
assert(west&&east&&outline.includes(4262),'museum extent or source array changed');
console.log('ROM regional outline retains both ends of the museum and opens the court');
