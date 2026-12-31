// The rain canopy and through passage are open on the ground floor.
import {crossFront} from '../src/world/campus/buildings/bloor/cross-front.js';
import {backs} from '../src/world/campus/buildings/bloor/backs.js';
import {scene} from '../src/engine/geometry/context.js';
import {V} from '../src/engine/geometry/math.js';
scene.currentCity={lights:[]};
for(const r of backs)if([138375,138370,138373].includes(r[0])){
 const v=scene.v.length; crossFront(...r);console.log(r[0],(scene.v.length-v)/3,scene.currentCity.lights.length,scene.obstacles.length)
}
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
const tris=[];
let tiny=0;
for(let j=0;j<scene.v.length;j+=3){
    const a=scene.v[j].p.clone(),b=scene.v[j+1].p.clone(),c=scene.v[j+2].p.clone();
    if(!Number.isFinite(a.x+b.x+c.x+a.y+b.y+c.y+a.z+b.z+c.z))throw Error('nonfinite');
    const e=b.sub(a),f=c.sub(a);
    if(e.cross(f).len()<1e-8)tiny++;
    tris.push([a,e,f,j]);
}
console.log('triangles',tris.length,'tiny',tiny);
function ray(u,aim,min,max,k){
    const origin=new V(...u),d=new V(...aim);
    let near=Infinity,idx=-1;
    for(const [a,e,f,j]of tris){
      const p=d.cross(f),det=dot(e,p);
      if(det<=1e-10)continue;
      const s=origin.sub(a),u=dot(s,p)/det;
      if(u<0||u>1)continue;
      const q=s.cross(e),v=dot(d,q)/det;
      if(v<0||u+v>1)continue;
      const t=dot(f,q)/det;
      if(t>.0001&&t<near){near=t;idx=j;}
    }
    if(near<min||near>max)throw Error(k+' at '+u+' distance '+near+' index '+idx);
    else counter++;
}
let counter=0;
for(const z of [.45,1.041,1.38,1.724,2.103]){
  for(const x of [-223.5,-222.538,-221.644,-220.912]){
    ray([x,581.26,z],[0,1,0],10.46,Infinity,'lane');
    ray([x,591.74,z],[0,-1,0],11.69,Infinity,'from lobby');
  }
  for(const y of [583.992,584.495,585.272,585.966,586.512])ray([-187.953,y,z],[-1,0,0],5.34,6.245,'door');
}
for(let j=0;j<3;j++)for(let k=0;k<2;k++)ray([-181,584.393+j*1.774,4.858+k*3.119],[-1,0,0],12.528,12.887,'windows');
for(const x of [-223.634,-222.431,-221.892,-220.79]){
  ray([x,584.516,.713],[0,0,1],1.8,2.01,'tunnel underside');
  ray([x,584.516,13],[0,0,-1],3.065,3.177,'tunnel roof');
  ray([x,588.698,.728],[0,0,1],6.915,Infinity,'open court');
}
for(const z of [1.336,2.078,4.224,7.572])for(const x of [-237.36,-230.82,-214.81,-203.865,-197.36]){
  ray([x,570,z],[0,1,0],11.83,13.72,'side gap');
}
console.log(counter,'rays ok')
