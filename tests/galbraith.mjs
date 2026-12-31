// Doors, two independent west approaches and the existing M141 shortcut.
// Navigation goes through the shipped controller and compressed ground grid.
// The geometry checks below include all static owners of the block.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { Controller } from '../src/simulation/controller.js';
import { blocked } from '../src/simulation/campus/scene.js';
import { surface } from '../src/simulation/campus/grade.js';
import { position,gb,pg,deck,pgTop,glassLine } from '../src/simulation/campus/galbraith.js';
import { oaDeck } from '../src/simulation/campus/old-admin.js';
import { gageEast,gageNorth,fellows,ross } from '../src/simulation/campus/gage.js';
import { sussexDoors } from '../src/simulation/campus/sussex-west.js';
import { readPacket } from '../tools/read-packet.js';

const bytes=key=>Buffer.from(readFileSync('data/Campus/'+key+'.js','ascii').split('"')[1],'base64');
const world=new Controller('Campus'),s=gunzipSync(bytes('sites'));
world.colliders(new Float32Array(s.buffer,s.byteOffset+4,s.readInt32LE()*4));
for(const key of ['paths','guide'])world.install(gunzipSync(bytes(key)),+(key==='paths'));
// Check the shipped instance origins. The matching tree and its soil must
// travel together and leave neither a collision nor a stump on the apron.
const start=4+s.readUInt32LE()*16;
const sites=new Float32Array(s.buffer,s.byteOffset+start+4,s.readUInt32LE(start)*9);
const bed=position(gb,-11.33,-7.5),apron=[475.891,-265.11],elevations=[];
for(let i=0;i<sites.length;i+=9) {
  const x=sites[i],y=sites[i+1];
  assert.ok(Math.hypot(x-apron[0],y-apron[1])>.15,'35 St George apron obstruction');
  if(Math.hypot(x-bed[0],y-bed[1])<.015)elevations.push(Math.round(sites[i+2]*1000));
}
assert.deepEqual(elevations.sort((a,b)=>a-b),[265,271],'Galbraith north tree and soil');
assert.ok(!blocked(...apron,world.sim.boxes,.183),'old tree collision on apron');
assert.ok(blocked(...bed,world.sim.boxes,.265),'missing north tree collision');
function walk(label,route,z,behind) {
  const [x,y]=route[0];
  assert.ok(world.land({x,y,yaw:0,pitch:0},1.655),label);
  let pos=world.step(),max=0,step=0;
  assert(Math.hypot(x-pos[0],y-pos[1])<.24,label+' spawn');
  for(const [a,b] of [...route.slice(1),...route.slice(0,-1).reverse()]) {
    for(let j=0;j<500;j++) {
      const d=Math.hypot(a-pos[0],b-pos[1]);
      if(d<.063)break;
      const last=pos[2];
      world.look(Math.atan2(b-pos[1],a-pos[0])*180/Math.PI-pos[3],0);
      pos=world.step(Math.min(.046,d/1.68),1);
      max=Math.max(max,surface(pos[0],pos[1],pos[2]-1.655));
      step=Math.max(step,Math.abs(last-pos[2]));
      assert.ok(j!==499,label+' stopped at '+pos.slice(0,3)+' walking to '+[a,b]);
    }
  }
  if(z!==null)assert.ok(Math.abs(max-z)<.025,label+' highest tread '+max);
  assert.ok(step<.192,label+' jump '+step);
  if(behind)assert.ok(blocked(...behind,world.sim.boxes,max),label+' crossed door');
  console.log(label,'max',max.toFixed(3),'tick',step.toFixed(3));
}
for(const side of [-1,1])walk(side<0?'35 ramp':'35 stairs',
  [[side*6.37,-13.05],[side*6.37,2],[side*2.52,2],[side*2.52,glassLine-.436]].map(([x,d])=>position(gb,x,d)),
  deck,position(gb,side*2.52,glassLine-.092));
walk('45 entrance',[-3.58,-.56,.282].map(d=>position(pg,.36,d)),pgTop,position(pg,.36,.635));
walk('M141 passage',[[527.58,-226.19],[527.58,-228.79],[527.58,-258.66],[527.58,-263.77]],null);
walk('263 McCaul stair',[[744.84,-452.914],[744.84,-461.331],[745.753,-461.331]],oaDeck,[746.108,-461.331]);
walk('Health Sciences link',[[738.941,-449.334],[751.176,-449.334]],null);
for(const [name,f] of [['223 College',gageNorth],['Gage Ross entrance',gageEast],['229 College',fellows],['34 Ross',ross]]) {
  walk(name,[-f.length-.312,-1.41,-.18].map(d=>position(f,.32,d)),f.top,position(f,.32,.231));
}
walk('32 Ross',[[391.78,-456.035],[390.83,-456.035],[388.71,-456.035]],.93,[388.55,-456.04]);
walk('455 Huron',[[329.683,681.716],[330.42,681.716],[331.803,681.716]],.773,[332.05,681.716]);
for (const [n,x,y,steps,rise] of sussexDoors) {
  walk(n+' Sussex',[[x,y+2.75],[x,y+1.476],[x,y+.295]],.151+steps*rise,[x,y+.069]);
}
for(const x of [551.816,553.16])walk('197/199 College',[[x,-413.47],[x,-414.62],[x,-415.591]],.848,[x,-415.969]);
walk('290 College canopy',[[41.87,-370.4],[41.87,-367.06]],null);
walk('290 crosswalk',[[37.588,-368.218],[46.492,-368.218]],null);
for(const x of [45.86,49.03])for(const y of [662,673,686.25])
  assert.ok(blocked(x,y,world.sim.boxes,.154),'missing Walmer east podium '+x+','+y);
if(process.argv.includes('--walk'))process.exit(0);
const catalogue=JSON.parse(readFileSync('data/catalogue.js','utf8').split(' = ')[1].trim().slice(0,-1)).Campus;
const probes=[];
function sight(name,f,u,z,dist,kind,steps=1) {
  const [x,y]=position(f,u,-1);
  probes.push({name,x,y,z,dx:-f.s,dy:f.c,dz:0,dist:dist+1,kind,steps,hits:[]});
}
function vertical(name,x,y,height) {
  probes.push({name,x,y,z:42,dx:0,dy:0,dz:-1,dist:42-height,kind:null,steps:1,hits:[]});
}
for(const x of [-2.546,-1.546,-.485,.493,1.547,2.562])sight('35 leaf '+x,gb,x,2.19,glassLine,-6,2);
for(const z of [2.22,6.389,11.324,16.222])sight('35 sash '+z,gb,-12.78+.806,z,.167,-7);
for(const x of [-5.12,5.12])sight('35 fascia '+x,gb,x,deck+2.43,glassLine-.087,Math.fround(.21));
sight('45 leaf',pg,.476,2.668,.698,-6);
vertical('west penthouse',502.61,-264.041,25.2);
vertical('east penthouse',542.544,-258.313,24.67);
vertical('St George roof',489.265,-267.29,19.52);
vertical('Geography roof',489.01,-209.118,14.046);
const oa={x:756.745,y:-454.09,c:-21.09/Math.hypot(21.09,.2),s:-.2/Math.hypot(21.09,.2)};
sight('263 former doorway',oa,.239,5.706,.638,-7);
sight('263 behind Ionic columns',oa,-.262,10.746,1.189,-7);
sight('263 fourth floor',oa,-.811,17.64,.176,-7);
vertical('263 penthouse',756.351,-467.244,24.219);
vertical('263 flat roof',755.131,-458.719,21.867);
probes.push({name:'Health Sciences bridge soffit',x:743.226,y:-451.092,z:1.721,dx:0,dy:0,dz:1,dist:5.49-1.721,kind:null,steps:1,hits:[]});
sight('Gage College entry',gageNorth,.319,2.638,.293,-6);
sight('Gage Ross entry',gageEast,.319,2.638,.293,-6);
sight('Oddfellows porch',fellows,.319,2.787,.363,-6);
sight('34 Ross entry',ross,.319,2.586,.22,-6);
vertical('Gage roof',377.013,-432.184,14.106);
vertical('Oddfellows lift',349.271,-422.194,24.854);
vertical('Oddfellows rear roof',345.642,-446.76,19.63);
vertical('34 Ross ridge',379.087,-445.31,10.37);
assert(blocked(515,-209,world.sim.boxes,.17),'missing Myhal loading dock');
const near=([x,y])=>x>=6&&x<=9&&y>=-6&&y<=-3||x>=10&&x<=12&&y>=-8&&y<=-7||x>=4&&x<=6&&y>=-8&&y<=-6;
for(const name of [...catalogue.packs,...catalogue.cells.filter(near).map(c=>c.join('_'))]) {
  const b=readPacket(bytes(name));
  let off=4;
  for(let m=b.readUInt32LE();m;m--) {
    const [joint,,nv,nt]=new Int32Array(b.buffer,b.byteOffset+off,4);
    const base=b.byteOffset+off+16;
    off+=16+nv*24+nt*4;
    if(joint)continue;
    const v=new Float32Array(b.buffer,base,3*nv),idx=new Uint32Array(b.buffer,base+24*nv,nt);
    const t=new Float32Array(b.buffer,base+20*nv,nv);
    for(let i=0;i<nt;i+=3) {
      const a=idx[i]*3,j=idx[i+1]*3,k=idx[i+2]*3;
      if(v[a]<328||v[a]>780||v[a+1]<-490||v[a+1]>-188)continue;
      const x1=v[j]-v[a],y1=v[j+1]-v[a+1],z1=v[j+2]-v[a+2];
      const x2=v[k]-v[a],y2=v[k+1]-v[a+1],z2=v[k+2]-v[a+2];
      for(const p of probes) {
        if(p.dz?Math.abs(v[a]-p.x)>75:Math.abs(v[a+1]-p.y)>22)continue;
        const u=p.dy*z2-p.dz*y2,w=p.dz*x2-p.dx*z2,q=p.dx*y2-p.dy*x2;
        const det=x1*u+y1*w+z1*q;
        if(Math.abs(det)<1e-8)continue;
        const x=p.x-v[a],y=p.y-v[a+1],z=p.z-v[a+2];
        const l=(x*u+y*w+z*q)/det;
        if(l<0||l>1)continue;
        const r=y*z1-z*y1,f=z*x1-x*z1,h=x*y1-y*x1;
        const n=(p.dx*r+p.dy*f+p.dz*h)/det;
        if(n<0||n+l>1)continue;
        const d=(x2*r+y2*f+z2*h)/det;
        if(d>=0)p.hits.push([d,t[idx[i]]]);
      }
    }
  }
}
for(const p of probes) {
  const hits=p.hits.sort(([a],[b])=>a-b),nearest=hits[0];
  const info=p.name+' '+JSON.stringify(hits.slice(0,5));
  assert.ok(nearest&&Math.abs(nearest[0]-p.dist)<.02,info);
  if(p.kind!==null)assert.equal(nearest[1],p.kind,info);
  if(p.steps===2)assert.ok(hits[1]?.[1]===p.kind&&hits[1][0]-nearest[0]>2.46,info);
}
console.log('St George, College, Ross and Old Administration verified',probes.length,'static sections');
