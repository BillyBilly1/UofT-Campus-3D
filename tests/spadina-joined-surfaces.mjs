// Toronto Lane Edge and Road Edge controls, in Campus metres. Inspect
// the individual legacy owners before merging them into the main mesh.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {inputs} from '../tools/source.js';
import {scene} from '../src/engine/geometry/context.js';
import {supply} from '../src/engine/geometry/input.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import {cecilExtension} from '../src/world/spadina/corridor-lots.js';
const zone=process.argv[2];
if(!zone){
  for(const city of ['Campus','Chinatown'])
    execFileSync(process.execPath,[...process.execArgv,fileURLToPath(import.meta.url),city],{stdio:'inherit'});
}else{
  for(const [name,bytes] of inputs(zone))supply(name,name.endsWith('.gz')?gunzipSync(bytes):bytes);
  const market=zone==='Chinatown';
  if(market){
    const {beginDistrict}=await import('../src/world/chinatown/core/district.js');
    const {street}=await import('../src/world/chinatown/buildings/street.js');
    const mesh=beginDistrict();mesh.joined=cecilExtension;
    street();
  }else{
    const {beginDistrict}=await import('../src/world/campus/core/district.js');
    const {beverleyGround}=await import('../src/world/spadina/beverley-verge.js');
    beginDistrict();beverleyGround();
    // TCL 14674559 used to meet a 1.3 m fence through its centre.
    for(const x of [402.32,402.573,402.81])for(const y of [-795.7,-794.85,-793.7])
      assert(!scene.obstacles.some(q=>x>q.left-.24&&x<q.right+.24&&y>q.bottom-.24&&y<q.top+.24),
        'Huron school lane at '+[x,y]);
  }
  const samples=market ? [
    [55986,497,-981,.14],[56236,496,-950,.14],['Dundas driveway',430,-949,.14]
  ] : [
    [56254,497.32,-703.99,.121],[56248,563,-741,.121],[56248,576.2,-740.6,.121],
    [43559,346.9,-798.6,.129],[43531,557.33,-890.7,.136],[43546,548.3,-758.2,.127],
    ['Baldwin school parking',419.31,-730.22,.134,true],['school entrance',440,-725,.129,true]
  ];
  const check=samples.map(([id,x,y,z,keep])=>({id,x,y,z,keep,hits:[]}));
  const f=Math.fround;
  for(const [index,[name,first]] of scene.groups.entries()){
    if(market&&!name.startsWith('02 Paving'))continue;
    const end=scene.groups[index+1]?.[1]??scene.v.length;
    for(let i=first;i<end;i+=3){
      const [a,b,c]=[0,1,2].map(j=>scene.v.at(i+j).p);
      if(a.z<=.001||a.z>.2||Math.max(a.x,b.x,c.x)<(market?217:335))continue;
      const xy=p=>market?[f(f(p.x)+east),f(f(p.y)+north)]:[f(p.x),f(p.y)];
      const [l,u]=xy(a),[r,v]=xy(b),[q,w]=xy(c);
      const area=(r-l)*(w-u)-(v-u)*(q-l);
      if(area<=1e-9)continue;
      for(const site of check){
        const {x,y}=site;
        const s=((x-l)*(w-u)-(y-u)*(q-l))/area,t=((r-l)*(y-u)-(v-u)*(x-l))/area;
        if(s>=0&&t>=0&&s+t<=1)site.hits.push(a.z+s*(b.z-a.z)+t*(c.z-a.z));
      }
    }
  }
  for(const q of check){
    // The surveyed school lane has a single .129 deck at the former .130 yard.
    if(q.id===43559&&!cecilExtension)assert.equal(q.hits.length,1,JSON.stringify(q));
    const ok=cecilExtension&&!q.keep?!q.hits.length:Math.abs(Math.max(...q.hits)-q.z)<.0001;
    assert(ok,JSON.stringify(q));
  }
  console.log({zone,joined:cecilExtension,controls:samples.length});
}
