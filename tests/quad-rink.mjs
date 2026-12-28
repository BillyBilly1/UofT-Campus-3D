// Exercise both the loaded geometry and the two distinct levels of
// pedestrian circulation around the 1926 hall and stadium. Run after a Campus build.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {Controller} from '../src/simulation/controller.js';
import {rinkGate,aisles,aisle,sideOf,edge,lip,front,run,landing,lowerRise,lowerCount,
  gallery,rows,tier,pitch,pressSouth,accessNorth,shortRows} from '../src/simulation/campus/grandstand.js';
import {Reader} from '../src/engine/streaming/packet.js';
import {readPacket} from '../tools/read-packet.js';

const read=path=>readFileSync(path,'utf8');
const data=JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0,-1)).Campus;
const load=name=>Buffer.from(read('data/Campus/'+name+'.js').split('"')[1],'base64');
const player=new Controller('Campus'),s=gunzipSync(load('sites'));
player.colliders(new Float32Array(s.buffer,s.byteOffset+4,s.readUInt32LE()*4));
for(const k of ['paths','guide'])player.install(gunzipSync(load(k)),+(k==='paths'));
for(const j of [-1,0,1]){
  const y=rinkGate.y+j*2.036;
  assert(player.jump(166));
  assert(player.plan(708.061,y,false)>0,'no route to the concourse doors');
  player.follow();
  for(let i=0;i<820&&player.player.itinerary.active();i++)player.step(1/30,256,true);
  const state=player.step();
  assert(Math.hypot(state[0]-708.061,state[1]-y)<.6,'concourse door '+j+' out of reach');
  assert(Math.abs(state[2]-1.823)<.021,'jumped to the gallery');
  player.look(-state[3],0);
  for(let i=0;i<45;i++)player.step(1/30,1);
  const p=player.step();
  assert(p[0]<rinkGate.x&&p[0]>rinkGate.x-.5,'walked through the closed door');
  console.log('Gate',j,'arrival',state.slice(0,3).map(v=>Math.round(v*1e3)/1e3),'stop',p[0]);
}

// All four pitches are sampled, including the narrow triangular hip cuts,
// the open service roofs and the side returns of the raised monitor.
// Bin the probes to the local metre so clips do not require a ray/face
// cross product over the whole stadium.
const qs=[],bins=new Map();
function sample(x,y,z,h=0){
  const q={x,y,z,h,hit:false};
  qs.push(q);
  const b=Math.floor(x)*1024+Math.floor(y);
  if(!bins.has(b))bins.set(b,[]);
  bins.get(b).push(q);
}
for(let x=710.252;x<755.771;x+=.273)for(let y=456.194;y<536.389;y+=.337){
  const w=Math.min(x-710.196,755.782-x),d=Math.min(y-456.13,536.403-y);
  const central=w>15.226&&y>467.543&&y<525.067;
  sample(x,y,9.051+.4488*(central?w:Math.min(w,d)));
}
for(let y=447.181;y<456.464;y+=.571)for(let x=710.663;x<(y<447.88?736.661:739.678);x+=.451)sample(x,y,7.911);
for(let y=536.196;y<541.449;y+=.29)for(let x=712.053;x<754.611;x+=.44)sample(x,y,6.033);
// A stray slab or beam anywhere on the way to the gate is a failure.
for(let x=702.604;x<708.489;x+=.093)for(let y=493.596;y<498.668;y+=.067)sample(x,y,.168,2.12);
// Use the actual packed triangles to check the walk model, including both
// sides of every tread. Samples on the ground below must have headroom.
for(let i=0;i<aisles;i++){
  const y=aisle(i), s=sideOf(i);
  for(const x of [edge+.29,edge+.791,lip-.33]){
    sample(x,y,gallery);
    sample(x,y,.168,2.063);
    sample(x,y+s*1.3,.168,1.889);
    for(let k=0;k<lowerCount;k++)for(const t of [.171,.704])
      sample(x,y+s*(landing+run*(k+t)),gallery-lowerRise*(k+1));
  }
  const n=y>pressSouth&&y<accessNorth?shortRows:rows;
  for(let k=0;k<n;k++){
    const x=front+k*pitch;
    for(const u of [-.526,0,.526]){
      sample(x-pitch*.25,y+u,(tier(k)+tier(k+1))/2);
      sample(x+pitch*.25,y+u,tier(k+1));
    }
  }
}
for(let y=450.67;y<601.791;y+=.381) {
  sample(694.077,y,gallery);
  sample(702.55,y,.168,2.078);
}
for(let y=599.113;y<608.92;y+=.147)sample(699.08,y,.168,2.116);
for(const [x,y,h] of [[706.67,602.787,3.546],[707.17,607.539,3.211],[706.913,541.192,16.198],
  [707.446,531.714,14.261],[706.36,547.066,9.972],[698.881,530.648,tier(5)]])sample(x,y,h);
// Do not regress the open route under the canopy to a walled box.
// Check the two roof slopes at the glazing as well as the service court.
for(let x=593.233;x<653.199;x+=.141)for(let y=430.385;y<431.23;y+=.267){
  sample(x,y,.169,2.197);
  sample(x,y,4.854);
}
for(let u=1.127;u<28.101;u+=.139)for(let d=.341;d<5.357;d+=.461){
  const t=Math.hypot(25.05,15.8);
  const x=678.29+(15.8*d-25.05*u)/t,y=448.86-(15.8*u+25.05*d)/t;
  sample(x,y,11.464+(u-8.218)*(u<8.218?.111:-.0734));
  sample(x,y,4.819);
}
for(const [x,y,z] of [[602.647,440.697,5.499],[609.079,442.109,5.499],[685.892,445.071,11.723],
  [678.838,433.221,13.589],[689.726,436.004,13.234],[692.033,432.873,12.089],
  [669.131,431.183,10.237],[692.775,442.978,10.237],[702.14,432.044,10.237],
  [697.286,444.583,10.237],[706.308,441.314,10.237]])sample(x,y,z);
function detect(p,idx){
  for(let j=0;j<idx.length;j+=3){
    const a=idx[j]*3,b=idx[j+1]*3,c=idx[j+2]*3;
    const l=Math.max(592,Math.floor(Math.min(p[a],p[b],p[c]))),r=Math.min(755,Math.floor(Math.max(p[a],p[b],p[c])));
    if(l>r)continue;
    const s=Math.max(425,Math.floor(Math.min(p[a+1],p[b+1],p[c+1]))),
      n=Math.min(609,Math.floor(Math.max(p[a+1],p[b+1],p[c+1])));
    if(n<s)continue;
    const u=p[b]-p[a],v=p[b+1]-p[a+1],w=p[c]-p[a],h=p[c+1]-p[a+1],area=u*h-v*w;
    if(Math.abs(area)<1e-9)continue;
    for(let x=l;x<=r;x++)for(let y=s;y<=n;y++){
      const probes=bins.get(x*1024+y);
      if(!probes)continue;
      for(const q of probes){
        if(q.hit&&!q.h)continue;
        const dx=q.x-p[a],dy=q.y-p[a+1],i=(dx*h-dy*w)/area,k=(dy*u-dx*v)/area;
        if(i<0||k<0||i+k>1)continue;
        const z=p[a+2]+i*(p[b+2]-p[a+2])+k*(p[c+2]-p[a+2]);
        if(q.h&&z>q.z+.031&&z<q.h)q.block=z;
        if(Math.abs(z-q.z)<.026&&area>0)q.hit=true;
      }
    }
  }
}
for(const name of [...data.packs,...data.cells.filter(([x,y])=>x>=9&&x<=12&&y>=6&&y<=9).map(a=>a.join('_'))]){
  const bytes=readPacket(load(name));
  const stream=new Reader(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));
  for(let i=0,n=stream.number();i<n;i++){
    const joint=stream.number();stream.number();
    const count=stream.number(),size=stream.number(),p=stream.array(Float32Array,3*count);
    stream.array(Uint32Array,2*count);stream.array(Float32Array,count);
    if(joint===data.firstWalker)stream.array(Uint32Array,count);
    const indices=stream.array(Uint32Array,size);
    if(!joint)detect(p,indices);
  }
  stream.check();
}
const errors=qs.filter(q=>!q.hit||q.block);
assert.equal(errors.length,0,JSON.stringify(errors.slice(0,3)));
console.log('Varsity rink, paired stairways, street gate, concourse and pavilion',qs.length,'probes');
