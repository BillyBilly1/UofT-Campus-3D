// Trinity Square. The north pool, raised bridge and sunken linden garden
// have separate heights. The hedge opening is on the church side.
import { planting } from './osm-trinity.js';
import { treeSurvey } from './bell-survey.js';
import { paving } from './bell-plan.js';
import { within,inside,closeTo,beside } from './navigation.js';
export const pool=planting[686198238],westTree=planting[940782628];
export const shrubIDs=[851801957,851801958,940252614,940252615,940252616,940252617,940252618,940252619,940252620,940252621];
export const shrubBeds=shrubIDs.map(id=>planting[id].map(([x,y])=>[x,Math.min(-1141.715,y)]));
export const grass=planting[851801960],circle=planting[851801961];
const planted=planting[353964100];
// Interpolate each span independently. The endpoints and all intermediate
// OSM controls survive and a player encounters the actual curved bed.
export const hedge=[];
for(let k=0;k<planted.length-1;k++) {
  const p=planted[Math.max(0,k-1)],a=planted[k],b=planted[k+1],q=planted[Math.min(k+2,planted.length-1)];
  for(let j=0;j<6;j++){
    const t=j/6;
    hedge.push(a.map((x,i)=>x+(b[i]-x)*t*t*(3-2*t)
      +.5*t*(1-t)*((1-t)*(b[i]-p[i])-t*(q[i]-x))));
  }
}
hedge.push(planted.at(-1));
export const origin=[1437.159,-1197.04],radius=10.436;
export const clockXY=[1430.81,-1166.68];
export const clockBase=[1429.578,-1168.761,1432.042,-1164.599];
export const bounds=[1418.072,-1215.173,1456.741,-1176.893];
export const treadWidth=.3165,fall=.144,count=4,base=paving-count*fall;
export const lower=step=>[bounds[0]+step*treadWidth,bounds[1]+step*treadWidth,bounds[2]-step*treadWidth,bounds[3]-step*treadWidth];
export const dayBridge=[1406.609,-1156.891,1409.466,-1151.811];
export const entry=[1435.92,-1184.312,1438.172,-1176.893];
export const route=y=>paving+(base-paving)*Math.max(0,Math.min(1,(entry[3]-y)/(entry[3]-entry[1])));
// Two stone seats on the east side, two free-standing lecterns facing north.
// Their shadows and the paving fan are independent of the limestone portals.
export const wayfinding=[[1436.583,-1184.698],[1440.433,-1185.332]];
export const blocks=[[1439.087,-1182.219],[1440.273,-1182.435]];
export const lamps=[[1432.04,-1175.362],[1442.641,-1175.248],
  [1416.579,-1182.031],[1416.736,-1191.569],[1416.809,-1201.853],[1416.972,-1210.744],
  [1458.633,-1181.531],[1458.822,-1191.364],[1458.973,-1201.383],[1459.05,-1210.411],
  [1422.79,-1217.034],[1432.57,-1216.974],[1442.263,-1216.867],[1451.488,-1216.751]];
export const surveyTrees=[];
const inventory=Object.values(treeSurvey);
for(const [id,counts]of [[686198239,[4,10,10,10,4]],[686198240,[4,9,9,9,3]]]){
  const row=planting[id];
  for(let j=0;j<counts.length;j++){
    const [x,y]=row[j],[a,b]=row[j+1],n=counts[j];
    for(let k=0;k<(j===counts.length-1?n+1:n);k++){
      const q=k/n;
      let u=x+(a-x)*q,t=y+(b-y)*q;
      // OSM supplies a tree-row centreline, not individual trunks. Keep
      // the root flare on the upper terrace and clear of the top riser.
      if(u<bounds[0]+.176)u=Math.min(u,bounds[0]-.329);
      if(t>bounds[3]-.144)t=Math.max(t,bounds[3]+.329);
      if(t<bounds[1]+.164)t=Math.min(t,bounds[1]-.329);
      const candidate=inventory.find(([X,Y])=>Math.hypot(X-u,Y-t)<1.84);
      const h=candidate?candidate[2]:12.62+(k*31+j*17)%8*.393;
      surveyTrees.push([u,t,paving+.011,h,h*.233]);
    }
  }
}
for(const p of shrubBeds.slice(2)){
  const [l,b]=p[0],[r,t]=p[2];
  for(const k of [.227,.773]){
    const x=l+k*(r-l),y=(t+b)/2;
    const candidate=inventory.find(([X,Y])=>Math.hypot(X-x,Y-y)<2.72);
    surveyTrees.push([x,y,paving+.397,candidate?candidate[2]:8.248+(x%2)*.614,2.712]);
  }
}
surveyTrees.push([1364.514,-1293.506,paving+.743,10.62,3.49],
  [1375.566,-1284.433,paving+.744,8.714,3.169]);
// City topographic layer 9006, FIDs 182703, 182702 and 281007.
export const gates=[
  [[1434.329,-1171.594],[1439.553,-1171.554],paving],
  [[1434.457,-1174.596],[1439.681,-1174.556],paving],
  [[1434.519,-1177.709],[1439.744,-1177.67],paving-.423],
];
export const gardenPiers=[
  [1417.748,-1236.622],[1418.038,-1232.763],[1416.143,-1234.975],
  [1419.083,-1235.731],[1417.767,-1238.866],
];
export const gardenBars=[
  [gardenPiers[0],[1416.544,-1238.918],8.624],
  [gardenPiers[1],[1416.221,-1230.679],8.945],
  [gardenPiers[2],[1414.933,-1236.209],7.676],
  [gardenPiers[3],[1419.884,-1232.778],6.341],
  [gardenPiers[4],[1417.81,-1233.631],4.293],
];
const steelFootprints=gardenBars.map(([a,b,h])=>[a,a.map((u,j)=>u+(b[j]-u)*1.91/h)]);
export const terraceLevels=Array.from({length:4},(_,i)=>{
  const r=.37*i;
  return [[1404.127,-1230.481+1.417*r],[1415.707-r,-1218.901+.417*r],
    [1415.707-r,-1215.951-r],[1404.127,-1215.951-r]];
});
export const terraceTop=paving+.612;
export const courtyardLamps=[[1409.731,-1231.887],[1420.121,-1237.256],[1424.492,-1231.763]];
export const ledgeSeats=[
  [1405.15,-1221.65,terraceTop,Math.PI*.5],
  [1405.15,-1224.93,terraceTop,Math.PI*.5],
];
export function gardenGrade(x,y){
  if(within(x,y,...dayBridge))return paving+.055;
  if(within(x,y,1404.126,-1230.512,1415.711,-1215.918))for(let i=3;i>=0;i--)if(inside(x,y,terraceLevels[i]))return paving+(i+1)*.153;
  if(within(x,y,...entry))return route(y);
  if(within(x,y,...bounds)){
    const [l,b,r,t]=bounds;
    const row=Math.max(1,Math.min(count,Math.floor(Math.min(x-l,r-x,y-b,t-y)/treadWidth)+1));
    if(row===count&&inside(x,y,circle))return base+.036;
    return paving-row*fall;
  }
}
export function gardenBlock(x,y){
  if(x<1381&&y<-1277)return inside(x,y,westTree)||closeTo(x,y,westTree,.48);
  if(y> -1170) {
    if(within(x,y,...clockBase,.204))return true;
    if(within(x,y,...dayBridge))return x<dayBridge[0]+.238||x>dayBridge[2]-.237;
    if(inside(x,y,pool)||closeTo(x,y,pool,.221))return true;
    if(shrubBeds.some(p=>inside(x,y,p)||closeTo(x,y,p,.124)))return true;
  }
  for(const [[u,t],[v,w]]of gates)if(Math.abs(y-t)<.699&&(x>u-.289&&x<u+1.361||x<v+.289&&x>v-1.361))return true;
  if(y> -1220&&x>1413) {
    if(y< -1176.88&&y> -1181.17&&Math.abs(Math.abs(x-(entry[0]+entry[2])*.5)-(entry[2]-entry[0])*.5)<.219)return true;
    if(within(x,y,...entry))return false;
    if(wayfinding.some(([u,t])=>Math.abs(x-u)<.529&&Math.abs(y-t)<.521))return true;
    if(blocks.some(([u,t])=>Math.abs(x-u)<.813&&Math.abs(y-t)<.633))return true;
    if(within(x,y,1424.24,-1209.26,1450.212,-1183.663)&&closeTo(x,y,hedge,.683,false))return true;
    if(lamps.some(([u,t])=>Math.hypot(x-u,y-t)<.441))return true;
  }
  if(within(x,y,1403.86,-1230.612,1404.126,-1216.164))return true;
  if(within(x,y,1404.531,-1226.451,1405.862,-1220.163,.188)||within(x,y,1404.15,-1220.353,1407.129,-1217.689,.352))return true;
  if(y< -1221&&courtyardLamps.some(([u,t])=>Math.hypot(x-u,y-t)<.314))return true;
  if(y< -1221&&steelFootprints.some(([a,b])=>beside(x,y,a,b,.475,.521)))return true;
  return surveyTrees.some(([u,t])=>Math.abs(x-u)<.423&&Math.hypot(x-u,y-t)<.42);
}
