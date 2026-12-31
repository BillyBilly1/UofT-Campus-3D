// Independent of collider data. Slice the actual authored triangles to the
// footprint swept by a user, including transparent panes and door hardware.
import {scene} from '../../src/engine/geometry/context.js';
import {supply} from '../../src/engine/geometry/input.js';
import {beginDistrict} from '../../src/world/campus/core/district.js';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
for(const k of ['type.mesh','Campus/materials.txt','Campus/pbr/layers.tsv'])
  supply(k,readFileSync(new URL('../../assets/'+k,import.meta.url)));
beginDistrict();
import {swept} from './sweep.mjs';
export {swept};
const failed=[];
async function site(name,fn,volumes){
  const start=scene.v.length;
  const mod=await import('../../src/world/campus/downtown/blocks/'+name+'.js');
  if(typeof fn==='function')fn(mod);
  else mod[fn]();
  for(const [label,blocked,...bounds] of volumes){
    const {count,examples}=swept(scene.v,start,bounds);
    const ok=!!count===blocked;
    if(!ok)failed.push(label);
    console.log(label,count,ok?'ok':examples);
  }
}
const entry=[
  ['700 connector west turn',false,903.261,-460.34,-2.225,904.44,-458.15,-.311],
  ['700 connector west slab',true,903.627,-460.31,-2.313,903.699,-460.13,-2.281],
  ['700 Intact lower doors',true,879.18,-457.511,-2.131,879.581,-456.711,-.42],
  ['700 Intact lower front',false,879.764,-457.491,-2.181,886.18,-456.871,-.239],
  ['700 pharmacy sliding door',true,916.84,-500.571,-1.289,917.17,-499.737,.747],
  ['700 pharmacy approach',false,917.362,-500.387,-1.286,920.836,-499.751,.782],
  ['700 west rise pier feet',true,882.623,-425.671,-2.126,883.615,-425.101,-1.859]
];
for(let x=904.76;x<918.977;x+=.77){
  const z=-2.287+.91*(x-904.63)/14.346;
  entry.push(['700 main connector '+x.toFixed(2),false,x-.125,-460.357,z+.066,x+.192,-459.671,z+1.941],
             ['700 sloped paving '+x.toFixed(2),true,x-.06,-460.131,z-.02,x+.059,-459.928,z+.018]);
}
await site('hydro','hydro',entry);
const portals=[
 ['SW high street clear',false,886.63,-420.74,1.971,920.88,-419.815,4.026],
 ['SW south retaining parapet',true,901.62,-419.192,1.856,902.767,-418.721,1.924],
 ['SW clear north half',false,914.711,-417.96,.281,915.577,-410.99,2.21],
 ['SW clear north half 2',false,911.736,-417.979,.28,912.211,-410.94,2.137],
 ['SW down stair',true,919.239,-417.918,-1.88,919.376,-417.634,-1.339],
 ['SW interior clear',false,919.919,-417.972,-1.607,920.367,-417.477,-.062],
 ['SW west low landing',true,897.522,-416.896,-1.455,899.315,-415.967,-1.427],
 ['SW west through',false,887.21,-418.014,-1.384,907.439,-415.461,.644],
 ['SW short barrel',true,913.42,-413.384,4.889,914.499,-412.9,5.117],
 ['SW long barrel',true,886.798,-417.188,4.901,922.999,-417.014,5.123],
 ['SW escalator rail',true,918.961,-417.141,-.77,919.143,-417.012,.141],
 ['SW east low landing',true,922.628,-416.887,-3.407,922.982,-416.338,-3.373]
];
await site('hydro-station',m=>m.collegePortico(()=>{},()=>{}),portals);
await site('sheraton','sheraton',[
  ['elevated link across north window',false,1195.7,-1460.026,8.048,1198.056,-1454.001,10.115],
  ['elevated glass doors',true,1195.94,-1460.57,8.541,1198.001,-1460.196,9.83],
  ['sidewalk under elevated link',false,1190.12,-1455.24,.349,1201.14,-1454.305,2.287],
  ['hotel shop west display return',false,1212.398,-1458.042,.364,1212.991,-1457.368,2.223],
  ['western approach',false,1206.398,-1458.043,.321,1207.31,-1455.33,2.397],
  ['fixed curb bollard',true,1207.58,-1457.221,.451,1207.881,-1456.933,.817],
  ['eastern approach',false,1208.155,-1458.043,.321,1209.124,-1455.33,2.397],
  ['Queen hotel access',false,1206.647,-1466.603,.321,1208.251,-1458.042,2.397],
  ...[-1480.137,-1486.59,-1498.59,-1507.71,-1518.827,-1521.7].flatMap(y=>
    [6.765,9.473,12.735,14.106,18.791].map(h=>['plant west '+y+' '+h,true,1120.96,y-.04,h-.033,1121.87,y+.04,h+.035])),
  ['west car entrance',false,1121.021,-1491.939,.261,1123.87,-1489.333,3.022],
  ['revolving entry',true,1207.27,-1468.822,.914,1207.77,-1466.72,1.798]
]);
// Do not confuse a still-closed pair of doors with a curtain sealing
// the corridor. Check both sides in the same mesh as the old hospital.
const start=scene.v.length;
const {children}=await import('../../src/world/campus/buildings/axis-medical/children.js');
children();
const {patientSupport}=await import('../../src/world/campus/downtown/blocks/patient.js');
patientSupport();
const {gilgan}=await import('../../src/world/campus/downtown/blocks/gilgan.js');
gilgan();
const samples=[
  ['west inside leaves',true,1182.31,-743.923,9.641,1182.976,-740.21,11.265],
  ['east inside leaves',true,1227.732,-746.277,11.06,1228.867,-742.087,13.006],
  // The inside face of the first 262 mm diagonal reaches y -739.669.
  // Check the full central 4.6 m and the truss itself independently.
  ['west into atrium',false,1183.198,-744.371,9.288,1185.211,-739.771,11.821],
  ['north diagonal at west joint',true,1185.171,-739.691,10.843,1185.228,-739.486,11.187],
  ['west hospital side',false,1179.184,-744.372,9.333,1182.233,-739.697,11.491],
  ['east behind curtain',false,1228.933,-746.869,10.956,1232.809,-742.441,13.197],
  ['west curtain survives below opening',true,1183.41,-743.756,6.923,1184.147,-740.101,7.661],
  ['east curtain survives above opening',true,1228.592,-746.739,16.911,1229.888,-742.461,18.917]
];
for(const [end,x,y,z] of [['west',1182.6861,-742.0644,9.132],['east',1228.1793,-744.5535,10.782]]){
  for(const h of [.56,1.694,2.13]){
    samples.push([end+' central jamb '+h,true,x-.087,y-.013,z+h-.02,x+.087,y+.013,z+h+.02]);
  }
}
for(const [l,r,y,z] of [[1178.521,1186.183,-742.365,9.128],[1226.774,1233.486,-744.832,10.778]]){
  for(let x=l;x<r;x+=.419)samples.push(['bridge deck '+x.toFixed(3),true,x-.076,y-.12,z-.002,x+.076,y+.12,z+.002]);
}
for(const [x,y,z] of [[1233.254,-793.224,89.764],[1241.857,-765.794,94.645],[1249.913,-728.152,101.417],
    [1314.252,-750.586,113.779],[1311.834,-786.974,107.849],[1301.834,-755.47,107.849],
    [1292.339,-733.562,113.893],[1292.571,-760.076,114.096],[1316.418,-781.91,111.341]]){
  samples.push(['measured support '+x,true,x-.091,y-.092,z-.087,x+.091,y+.092,z+.087]);
}
// Mullions behind the entrance must end on the lintel. Check all three
// positions below it and the glazing bar above the three doorways.
for(const u of [14.221,17.417,20.613]){
  const x=1326.774-u*.003644-.293,y=-798.033+u-.0011;
  samples.push(['686 door interior '+u,false,x-.196,y-.029,.299,x+.122,y+.028,2.541],
               ['686 upper support '+u,true,x-.196,y-.031,3.173,x+.123,y+.031,3.518]);
}
for(const [label,exists,...bounds] of samples){
  const {count,examples}=swept(scene.v,start,bounds);
  if(!!count!==exists){
    failed.push(label);
    console.error(label,examples);
  }
}
console.log('Hospital link, adjacent curtain walls and roof datums',samples.length);
assert.deepEqual(failed,[]);
