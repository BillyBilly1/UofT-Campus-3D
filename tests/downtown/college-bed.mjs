// Run in the combined scene source. Isolated rail tests cannot catch
// the old white bands in the parent builder or a covered side street.
import {scene} from '../../src/engine/geometry/context.js';
import {supply} from '../../src/engine/geometry/input.js';
import {beginDistrict} from '../../src/world/campus/core/district.js';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {university} from '../../src/world/campus/buildings/yorkville/avenue.js';
import {collegeGround} from '../../src/world/campus/buildings/quad/park/college-ground.js';
import {routes} from '../../src/world/campus/downtown/streets/college-lines.js';
import {collegeZebras} from '../../src/world/campus/downtown/streets/college-zebras.js';
import {signals,lights,armAt,railZ,collegeFloor,sectionAt} from '../../src/world/campus/downtown/streets/college-profile.js';
import {collegePole} from '../../src/simulation/campus/downtown/college.js';
for(const k of ['type.mesh','Campus/materials.txt','Campus/pbr/layers.tsv'])
  supply(k,readFileSync(new URL('../../assets/'+k,import.meta.url)));
beginDistrict();
university();
collegeGround();
const key=(x,y)=>(Math.floor(y/2)+500)*1024+Math.floor(x/2);
const grid=new Map();
for(let i=0;i<scene.v.length;i+=3) {
  const vertex=scene.v.at(i),a=vertex.p,b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
  if(a.z>.38||Math.min(a.y,b.y,c.y)>-377||Math.abs(vertex.n.z)<.6)continue;
  const u=b.sub(a),v=c.sub(a),d=u.x*v.y-u.y*v.x;
  if(Math.abs(d)<.0000008)continue;
  const row=[a,u,v,d,vertex.rgb,vertex.gloss];
  for(let k=Math.floor(Math.min(a.x,b.x,c.x)/2);k<=Math.floor(Math.max(a.x,b.x,c.x)/2);k++)
    for(let j=Math.floor(Math.min(a.y,b.y,c.y)/2);j<=Math.floor(Math.max(a.y,b.y,c.y)/2);j++){
      const q=key(k*2,j*2);
      if(!grid.has(q))grid.set(q,[]);
      grid.get(q).push(row);
    }
}
function at(x,y){
  const hits=[];
  for(const [a,u,v,d,rgb,g] of grid.get(key(x,y))??[]){
    const s=((x-a.x)*v.y-(y-a.y)*v.x)/d,t=((y-a.y)*u.x-(x-a.x)*u.y)/d;
    if(s>=-1e-6&&t>=-1e-6&&s+t<=1.000001)
      hits.push([a.z+u.z*s+v.z*t,rgb,g]);
  }
  return hits;
}
let count=0,joints=0,excess=0,cover=0,missing=0,tracks=0;
const examples={};
function check(tag,x,y,hits){
  if(!examples[tag])examples[tag]=[];
  if(examples[tag].length<4)examples[tag].push([+x.toFixed(4),+y.toFixed(4),hits.map(([a,b])=>[+a.toFixed(5),b.toString(16)])]);
}
assert.equal(new Set(collegeZebras.map(q=>q[0])).size,9);
for(const [id,x,y] of [...signals,...lights])assert(collegePole(x,y,.181),'Missing post '+id);
for(let y=-455.997;y< -382.99;y+=.0987){
  if(y> -404.88&&y< -388.44)continue;
  const [,a,b,z,w]=armAt(y);
  for(let x=a+.012;x<b-.006;x+=.1379){
    const hits=at(x,y);
    if(!hits.some(([h])=>Math.abs(h-z)<.00025)){
      missing++; check('road',x,y,hits);
    }
    if(!collegePole(x,y,z)&&hits.some(([h])=>h>z+.0078)){
      excess++;check('cover',x,y,hits);
    }
    assert(Math.abs(collegeFloor(x,y)-z)<.0001);
    count++;
  }
  if(y> -385.52)continue;
  for(let x=1192.863;x<1217.496;x+=.109){
    if(x>=a-.002&&x<=b+.002)continue;
    const hits=at(x,y);
    if(!hits.some(([h])=>Math.abs(h-w)<.0003)){missing++;check('walk',x,y,hits)}
    joints++;
  }
}
for(let i=0;i<routes.length;i++){
  const q=routes[i];
  for(let j=1;j<q.length;++j){
    const [a,b]=q[j-1],[r,t]=q[j],len=Math.hypot(r-a,t-b);
    for(let d=.014;d<len;d+=.0913)for(const s of [-1,1])for(const w of [.702,.764]){
      const x=a+((r-a)*d-(t-b)*w*s)/len,y=b+((t-b)*d+(r-a)*w*s)/len;
      if(y< -434.512||x<659||x>1451.76)continue;
      const hits=at(x,y);
      if(hits.some(([h,rgb,g])=>Math.abs(g-.121)<.0005||rgb===0xdeddd6)){
        cover++;check('paint',x,y,hits);
      }
      if(!hits.some(([h])=>h>=railZ(x,y)-.0163&&h<=railZ(x,y)+.0007)){
        tracks++;check('bare',x,y,hits);
      }
      count++;
    }
  }
}
for(const [x,y] of [[928.0775,-399.8409],[966.8961,-399.6306],[928.1159,-396.765]]){
  const hits=at(x,y);
  assert(!hits.some(([h,rgb])=>rgb===0xdeddd6),'legacy stripe on '+[x,y]);
}
console.log({count,joints,missing,cover,tracks,excess},JSON.stringify(examples));
assert.equal(missing+cover+tracks+excess,0);

// The cycle paint used to span two surveyed bends as one chord. Test all
// of its mesh faces against the actual cast-in expansion-strip triangles.
// No colour swap, z offset or void should make the conflict disappear.
function separate(lhs,rhs){
 for(const p of [lhs,rhs]){
   for(let j=0;j<3;j++){
     const a=p[j],b=p[(j+1)%3];
     const dist=v=>(v[0]-a[0])*(b[1]-a[1])-(v[1]-a[1])*(b[0]-a[0]);
     const l=lhs.map(dist),r=rhs.map(dist);
     if(Math.max(...l)<=Math.min(...r)+1e-8||Math.max(...r)<=Math.min(...l)+1e-8)return true;
   }
 }
 return false;
}
let pairs=0,overlaps=0,paint=0,seals=0;
const matches=new Set();
function flat([a,b,c]){
 return [[a.x,a.y],[a.x+b.x,a.y+b.y],[a.x+c.x,a.y+c.y]];
}
for(const tris of grid.values()){
 const green=tris.filter(q=>q[4]===0x65945d&&Math.abs(q[0].z-.176)<1e-5);
 const expansion=tris.filter(q=>q[4]===0x898579&&Math.abs(q[0].z-.176)<1e-5);
 paint+=green.length;seals+=expansion.length;
 for(const g of green)for(const e of expansion){
   const k=flat(g).flat().join(',')+' '+flat(e).flat().join(',');
   if(matches.has(k))continue;
   matches.add(k);pairs++;
   if(!separate(flat(g),flat(e)))overlaps++;
 }
}
console.log({pairs,overlaps,paint,seals});
assert(pairs>50&&seals>700&&paint>20);
assert.equal(overlaps,0);
for(const [id,x,y] of [[129360,670.835,-409.435],[129359,671.108,-392.221]]){
  const [,l,r]=sectionAt(x);
  assert(Math.max(l-y,y-r)>.298,'Post inside gutter '+id);
  assert(collegePole(x,y,.182));
  for(let j=0;j<24;j++){
    const a=j*Math.PI/12,s=x+.199*Math.cos(a),t=y+.199*Math.sin(a);
    const hits=at(s,t);
    assert(hits.some(([h])=>h>=.18&&h<=.185),'Missing footplate surround '+id);
    assert(Math.abs(collegeFloor(s,t)-.182)<.0002);
  }
}
for(const [a,b] of [[665.3,681.92],[1308.58,1317.28]]){
 for(let x=a+.012;x<b;x+=.0783){
   const y=sectionAt(x)[1];
   assert(at(x,y+.94).some(([z,col])=>col===0x65945d&&Math.abs(z-.176)<1e-4));
   if(x<1314)assert(at(x,y+.032).some(([z,col])=>col===0x898579&&Math.abs(z-.176)<1e-4));
 }
}

// Queen's Park twin roadbeds. A 5.5 m stair-step formerly left strips
// of exposed grass, notably at the western throat beside the median.
let collegeTies=0;
for(let x=930.62731;x<964.77;x+=.03317){
  const [,south,north]=sectionAt(x),middle=x>944.1&&x<951.22;
  for(const [bottom,top] of [[middle?-412.63:-414,south],[north,-384]]){
    for(let y=bottom+.00691;y<top;y+=.03217){
      const target=middle?.182:.167;
      const hits=at(x,y);
      const curb=middle&&Math.min(Math.abs(y-south),Math.abs(y-north))<.176;
      assert(hits.some(([z,c])=>curb?z>=.174&&z<=.185&&[0x787672,0x6e6a65,0x898579].includes(c):
        Math.abs(z-target)<.0001&&(middle?[0xbab6ad,0xb3b0aa,0xb6b1ac,0xbeb9b2].includes(c):c===0x545558)),
        'Gap in University at '+[x,y,target,JSON.stringify(hits)]);
      if(Math.min(Math.abs(y-south),Math.abs(y-north))>.00003)
        assert(!hits.some(([z,c])=>c===0x545558&&Math.abs(z-(middle?.167:.174))<.0001),
        'Overlapping roadway at '+[x,y]);
      assert.equal(collegeFloor(x,y),target);
      collegeTies++;
    }
  }
}
// Isolated R12 road audit ray. It is only 11.8 mm from the eastern lip.
for(const x of [944.0882,944.09,944.099,944.101])for(const y of [-390.245,-390.6515,-389.247]){
  const target=y<sectionAt(x)[2]?.174:x<944.1?.167:.182;
  assert(at(x,y).some(([z,c])=>Math.abs(z-target)<.0001&&(target>.18||c===0x545558)),'Throat '+[x,y]);
  assert.equal(collegeFloor(x,y),target);
}
console.log({collegeTies,throat:12});
