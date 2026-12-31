// Centre Ave × Armoury St. The 55795 EOR return crosses three older
// tangent verges. The centre of the bend is a separate downtown deck.
// Use the actual handoff at both ends in place of the rectangular kerbs.
import {joinedBeverley as downtown} from '../spadina-beverley.js';

export const armouryBox=[1064,-1178.87,1093,-1162.5];
export const armouryFaces=[];
const at=([x,y],z)=>[x,y,z];
const det=([x,y],[u,v],[a,b])=>(u-x)*(b-y)-(v-y)*(a-x);

function triangle(kind,a,b,c) {
  const area=det(a,b,c);
  if(kind==='wall'||area>1e-7)armouryFaces.push([kind,a,b,c]);
  else if(area< -1e-7)armouryFaces.push([kind,c,b,a]);
}
function panel(kind,a,b,c,d) {
  triangle(kind,a,b,c);
  triangle(kind,a,c,d);
}
function fan(base,line) {
  for(let i=1;i<line.length;i++)triangle('road',base,line[i-1],line[i]);
}

// The straight edges of the 3.675 m² downtown deck are also the join
// to the two approach lanes. Preserve the additional tile split points.
const centre=[
  [1067.268,-1172.769],[1067.640,-1173.216],[1068.078,-1173.651],
  [1068.432,-1173.936],[1068.807,-1174.194],[1069.203,-1174.425],
  [1069.611,-1174.629],[1070.031,-1174.803],[1070.463,-1174.947],
  [1070.904,-1175.058],[1071.498,-1175.160],
].map(p=>at(p,.105));
const base=[
  [1067.301,-1175.208],[1068.843,-1175.217],[1070.442,-1175.226],
  [1071.510,-1175.232],[1071.507,-1175.211],
].map(p=>at(p,.105));

// Intersect the previous outer edges with the two limit stations.
// On the east straight the last thirteen metres ease back towards the
// existing Armoury alignment, avoiding a step at the next survey tile.
const westX=y=>1064.629855-(y+1162.5)*.0134507;
const eastY=x=>-1175.919257+(x-1078.592657)*(x>1078.592657?17.51/47.8:1.34/7.24);
const left=[
  [westX(-1162.5),-1162.5],[1064.790,-1163.922],[1065.196,-1165.751],
  [1065.701,-1167.580],[1065.831,-1168.801],[1065.876,-1169.443],
  [1065.993,-1170.085],[1066.118,-1170.545],[1066.274,-1170.995],
  [1066.460,-1171.434],[1066.792,-1172.067],[1067.049,-1172.468],
].map((p,i)=>at(p,.109-.004*Math.min(1,i/6)));
const right=[
  [1072.262,-1175.211],[1072.945,-1175.179],[1073.396,-1175.118],
  [1074.063,-1174.967],[1074.672,-1174.768],[1075.957,-1174.349],
  ...[1077.930,1078.592657,1080,1082,1084,1084.827,1086,1088,1090,1092,1093]
    .map(x=>[x,-1174.349+(x-1075.957)*.368]),
].map(([x,y])=>{
  const t=Math.min(1,Math.max(0,(x-1073.396)/(1093-1073.396)));
  return [x,y+(eastY(x)-y)*t*t*(3-2*t),.105+.004*t];
});
const north=p=>[westX(p[1]),p[1],.109];
const east=p=>[p[0],eastY(p[0]),.109];
const westEnd=[1064.844604,-1178.463257,.112];
const eastEnd=[1072.116577,-1178.506836,.112];
const bend=[1071.868010,-1177.163874,.109];
for(let i=0;i<left.length;i++){
  const a=left[i], b=left[i+1]||centre[0];
  panel('road',north(a),north(b),b,a);
}
panel('road',westEnd,base[0],centre[0],north(centre[0]));
fan(westEnd,[eastEnd,bend,...base.slice(0,4).reverse()]);
fan(east(right[0]),[bend,base[3],base[4],centre.at(-1),right[0]]);
for(let i=1;i<right.length;i++){
  const a=right[i-1],b=right[i];
  panel('road',east(a),east(b),b,a);
}
if(!downtown)fan([1067.62,-1175.047,.105],[...base,...centre.slice().reverse(),base[0]]);

// The city slab is cut on these polylines. In the standalone district
// the walkway continues around the bend at its original 2.5 m width.
const route=[...left,...centre,...right];
const eastSlab=[
  [1071.414,-1174.707],[1074.672,-1174.101],[1077.930,-1173.498],
  [1080,-1172.739],[1084.827,-1170.972],[1093,-1167.979105],
];
function outer(i,p) {
  const [x,y]=p;
  if(!i)return [downtown?1067.129306:1067.130023,y];
  if(i===route.length-1)return [x,-1167.9791];
  if(!downtown){
    const a=route[i-1],b=route[i+1];
    const d=2.5/Math.hypot(b[0]-a[0],b[1]-a[1]);
    return [x+(a[1]-b[1])*d,y+(b[0]-a[0])*d];
  }
  if(i<left.length)return [1067.268+(y+1172.769)*(-.138694/10.269),y];
  if(i===left.length)return p;
  if(p===centre.at(-1))return [1071.414,-1174.707];
  const j=eastSlab.findIndex(q=>q[0]>=x);
  const [a,b]=eastSlab[j-1],[u,v]=eastSlab[j];
  return [x,b+(x-a)*(v-b)/(u-a)];
}
function walk(i) {
  const p=route[i],[x,y]=p;
  const border=outer(i,p);
  const u=border[0]-x,v=border[1]-y,width=Math.hypot(u,v);
  const rise=Math.max(0,Math.min(1,i/5,(1093-x)/10));
  const z=rise===1?.217:.186+rise*.031;
  const lip=.187+rise*.036;
  const scale=width?Math.min(1,(.25-.056*rise)/width):0;
  return {p,kerb:at(p,lip),back:[x+u*scale,y+v*scale,lip],outer:at(border,z)};
}
function verge(a,b) {
  panel('wall',a.p,b.p,b.kerb,a.kerb);
  panel('cement',a.kerb,b.kerb,b.back,a.back);
  panel('slab',a.back,b.back,b.outer,a.outer);
  if(!downtown){
    panel('wall',a.outer,b.outer,at(b.outer,-.038),at(a.outer,-.038));
  }else{
    if(a.outer[2]<.217)triangle('wall',at(a.outer,.217),a.outer,b.outer);
    if(b.outer[2]<.217)triangle('wall',at(a.outer,.217),b.outer,at(b.outer,.217));
  }
}
for(let i=1;i<route.length;i++){
  if(downtown&&i>left.length&&i<left.length+centre.length)continue;
  verge(walk(i-1),walk(i));
}

// The player stands on exactly the same inclined faces as the renderer.
export function armouryHeight(x,y) {
  if(x<1064||x>1093||y< -1178.87||y> -1162.5)return;
  const p=[x,y];
  for(const [kind,a,b,c] of armouryFaces){
    if(kind==='wall')continue;
    const i=det(b,c,p),j=det(c,a,p),k=det(a,b,p);
    if(i>=-1e-8 && j>=-1e-8 && k>=-1e-8)return (i*a[2]+j*b[2]+k*c[2])/(i+j+k);
  }
}
