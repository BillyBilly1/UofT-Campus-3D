// Lightweight component checks: node tests/furnishings.mjs
// Optional checks against the active game: node tests/furnishings.mjs --world
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { scene } from '../src/engine/geometry/context.js';
import { supply } from '../src/engine/geometry/input.js';
import { VertexBuffer } from '../src/engine/geometry/buffer.js';
import { V } from '../src/engine/geometry/math.js';
import { collides, indexBarriers } from '../src/simulation/barriers.js';
import { npcEnabled } from '../src/simulation/config.js';
import { bridgeY } from '../src/simulation/campus/bridge.js';
import { furnishings as campus } from '../src/world/campus/streets/furnishings.js';
import { furnishings as chinatown } from '../src/world/chinatown/streets/furnishings.js';
import { litSection, lamp } from '../src/world/chinatown/streets/furnishings/lighting.js';

assert.equal(npcEnabled,false);
supply('assets/type.mesh',fs.readFileSync('assets/type.mesh'));

const bridge=(x,v)=>[x,bridgeY(x,v)];
const zones={
  Campus:{
    build:campus,
    clear:[
      ['Bridge, street level',bridge(815,0),bridge(854,0)],
      ['Bridge, north walk',bridge(819,6.8),bridge(850,6.8)],
      ['Bridge, deck',bridge(831.29,-9),bridge(831.29,10),4.62],
      ['Burwash',[1115.4,368.20],[1134,368.20]],
      ['Soldiers’ Tower',[693.092,94.74],[693.5,107.62]],
      ['Whitney',[533.42,168.1],[533.42,185.1]],
      ["McLennan to doors",[399.12,-133.953],[379.61,-133.953]],
      ["McLennan south",[390,-169.32],[390,-134.17]],
      ["Ziibiing rill",[790.79,17.18],[764.21,25.05]],
      ["Ziibiing north",[764.21,25.05],[768.29,38.88]],
      ['Myhal passage',[519.48,-137.53],[492.61,-137.53]],
      ['Myhal stairs',[534.46,-137.53],[534.46,-145.04]],
      ['Myhal east door',[524.6,-137.53],[524.6,-141.865]],
      ['Myhal east leaf',[525.36,-137.53],[525.36,-141.56]],
      ['Glazed bridge',[530.18,-137.52],[530.18,-148.54]],
    ],
    solid:[[767.723,22.741],[768.414,25.075],[768.142,27.403],[766.969,29.193],[765.164,30.033],[763.141,29.732],[761.363,28.358],[760.236,26.227],[760.021,23.825],[760.764,21.705],[762.298,20.351],[764.269,20.073],[766.227,20.936],
      [386,-137.36],[387,-130.52],[394.45,-140.17],[384.18,-137.22],[504.507,-135.961],[522.6,-141.41],[532.209,-140.295],[533.34,-144.789],
      [526.5,-140.97],[696.471,108.109],[694.18,105.05],[693.264-1.728,101.274]],
  },
  Chinatown:{
    build:chinatown,
    clear:[
      ['Huron square',[152.5,6.7],[152.5,27.55]],
      ["Rear parking aisle",[78.75,63.54],[131.55,63.54]],
      ["Loading court",[82.18,-79.65],[82.18,-34.67]],
      ["Rear east-west",[60.62,50.784],[141.16,50.784]],
      ['Laneway',[60.57,2.35],[60.57,67.43]],
      ['Church entrance',[174.45,2.57],[174.45,5.82]],
      ['North sidewalk',[173.712,3.04],[179.178,3.04]],
      ['Scrolls and bronze',[160.256,6.9],[160.256,10.35]],
    ],
    solid:[[63.108,39.67],[79.141,68.934],[86.271,-58.19],[54.681,46.473],[80.751,59.656],
      [146.289,7.723],[147.588,12.774],[147.483,17.919],[161.636,8.582],
      [177.832,1.793],[63.19,6.893],[57.53,6.812],[63.84,5.084]],
  },
};

function routes(checks,blocked,surface) {
  const rows=[];
  for(const [name,a,b,initial] of checks) {
    const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.05);
    let prev=initial??.17, step=0;
    const hits=[];
    for(let i=0;i<=n;i++) {
      const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n;
      if(blocked(x,y,prev))hits.push([x,y].map(v=>+v.toFixed(3)));
      if(surface) {
        const z=surface(x,y,prev);
        if(i)step=Math.max(step,Math.abs(z-prev));
        prev=z;
      }
    }
    const row={name,samples:n+1,blocked:hits.length};
    if(hits.length)row.bounds=[hits[0],hits.at(-1)];
    if(surface)Object.assign(row,{end:+prev.toFixed(3),step:+step.toFixed(3)});
    rows.push(row);
  }
  return rows;
}

function inspect(zone,{build,clear,solid}) {
  scene.v=new VertexBuffer(65208);
  scene.obstacles=[];
  scene.groups=[];
  scene.currentCity={lights:[]};
  scene.sourceDir='assets/'+zone;
  const start=scene.gen.i;
  build();
  assert.equal(scene.gen.i,start,'Furnishings must leave the district random stream intact');
  const {v,obstacles,groups,currentCity:{lights}}=scene;
  assert.ok(v.length>10000&&v.length%3===0);
  assert.ok(groups.length>=5&&obstacles.length>20);
  assert.ok(lights.length>=4);
  let low=Infinity, high=-Infinity,area=Infinity;
  for(let i=0;i<v.length;i+=3) {
    const a=v.at(i),b=v.at(i+1),c=v.at(i+2);
    const cross=b.p.sub(a.p).cross(c.p.sub(a.p));
    area=Math.min(area,cross.len()*.5);
    for(const {p,n,gloss,joint} of [a,b,c]) {
      assert.ok(Number.isFinite(p.x+p.y+p.z+gloss)&&Math.abs(n.len()-1)<.001,zone+' invalid vertex '+i);
      assert.equal(joint,0);
      low=Math.min(low,p.z);
      high=Math.max(high,p.z);
    }
  }
  assert.ok(area>1e-10,zone+' zero-area triangle');
  assert.ok(low>-.38&&high<30);
  for(const {bulb,power,radius} of lights) {
    assert.ok(Number.isFinite(bulb.len())&&power>0&&radius>0);
  }
  indexBarriers(obstacles,obstacles.length);
  const corridors=routes(clear,(x,y)=>collides(x,y,obstacles));
  for(const item of corridors)assert.equal(item.blocked,0,JSON.stringify(item));
  for(const [x,y] of solid)assert.ok(collides(x,y,obstacles),zone+' missing physical fixture at '+[x,y]);
  return {
    zone,triangles:v.length/3,obstacles:obstacles.length,lights:lights.length,
    z:[+low.toFixed(3),+high.toFixed(3)],
    groups:groups.map(([name,k],i)=>[name,((groups[i+1]?.[1]??v.length)-k)/3]),
    solidProbes:solid.length,corridors,
  };
}

const components=Object.entries(zones).map(([zone,settings])=>inspect(zone,settings));
scene.currentCity={lights:[]};
lamp(10,20,30,6,5,0xfff1d2);
litSection(new V(4,3),new V(4,5),()=>{
  litSection(new V(1,1),new V(0,1),()=>lamp(1.25,.5,2.48,6,5,0xffe3a6));
});
const lamps=scene.currentCity.lights;
assert.deepEqual(lamps[0].bulb,new V(10,20,30));
assert.deepEqual(lamps[1].bulb,new V(3.5,2.75,2.48));

const result={components,nestedLights:'ok'};
if(process.argv.includes('--world')) {
  const {load}=await import('./access-audit.mjs');
  result.inGame=[];
  for(const zone of Object.keys(zones)){
    const {sim,meta,height}=load(zone);
    const {blocked}=await import('../src/simulation/'+zone.toLowerCase()+'/scene.js');
    const blockedAt=(x,y,z)=>blocked(x,y,sim.sim.boxes,z);
    const corridors=routes(zones[zone].clear,blockedAt,height);
    const missed=zones[zone].solid.filter(([x,y])=>!blockedAt(x,y,.17));
    result.inGame.push({zone,vertices:meta.vertices,lights:meta.lights.length,corridors,missed});
  }
}
console.log(JSON.stringify(result,null,2));
if(result.inGame)for(const city of result.inGame) {
  for(const p of city.corridors) {
    assert.equal(p.blocked,0,JSON.stringify(p));
    assert.ok(p.step<=.29,JSON.stringify(p));
    if(p.name==='Myhal stairs')assert.equal(p.end,1.45);
    if(p.name==='Bridge, deck')assert.ok(p.end>4.4);
  }
  assert.deepEqual(city.missed,[]);
}
