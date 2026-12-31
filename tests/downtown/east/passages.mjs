import { routes as bellRoutes } from './bell-cases.mjs';
import { openings, podium, level as sill } from '../../../src/world/campus/downtown/east/old-plan.js';
import { grade, blocked, stops, solids } from '../../../src/world/campus/downtown/east/plan.js';
import { inside } from '../../../src/world/campus/downtown/east/navigation.js';
import { plaza, terrace, concourse, northStairs, galleryStairs, stageStairs,
  underpassStairs, rampLine, hotelLevel, bridgeLevel, northGallery, stageTop } from '../../../src/world/campus/downtown/east/civic-plan.js';
export const probes=[];
// The combined game expands site boundaries by the pedestrian radius.
const sites=solids.map(p=>[p,p.map(([x,y],i)=>{
  const [X,Y]=p[(i+1)%p.length],dx=X-x,dy=Y-y;
  return [x,y,dx,dy,1/(dx*dx+dy*dy||1)];
})]);
function hardSite(x,y) {
  return sites.some(([p,segments])=>inside(x,y,p)||segments.some(([u,t,dx,dy,scale])=>{
    const a=x-u,b=y-t,k=Math.min(1,Math.max(0,(a*dx+b*dy)*scale));
    return (a-k*dx)**2+(b-k*dy)**2<.239**2;
  }));
}
let failed=0,samples=0,largest=0,paths=0;
function route(title,start,z,end,reverse=false) {
  const p=reverse?[...start].reverse():start;
  const expected=reverse?z:end;
  if(reverse)z=end;
  let prev=z;paths++;
  for(let j=1;j<p.length;j++) {
    const [a,b]=p[j-1],[u,t]=p[j],n=Math.ceil(Math.hypot(u-a,t-b)/.056);
    for(let i=0;i<=n;i++) {
      const x=a+(u-a)*i/n,y=b+(t-b)*i/n;
      const h=grade(x,y,prev)??.215,hit=blocked(x,y,prev)||hardSite(x,y);
      if(hit||!Number.isFinite(h)||Math.abs(h-prev)>.34) {
        console.log('FAIL',title,reverse?'return':'out',hit?'collision':'step',x.toFixed(3),y.toFixed(3),prev.toFixed(3),h.toFixed(3));
        failed++;return;
      }
      if(!reverse)probes.push({title,x,y,z:h});
      largest=Math.max(largest,Math.abs(h-prev));
      samples++;prev=h;
    }
  }
  if(Math.abs(prev-expected)>.05) {console.log('FAIL',title,reverse?'return':'out','short',prev,expected);failed++}
}
function pair(title,p,a,b) {route(title,p,a,b);route(title,p,a,b,true)}
for(const [i,[a,b,w,k,z,Z]] of [...galleryStairs,...northStairs,...stageStairs,...underpassStairs].entries())pair('stair '+i,[a,b],z,Z);
pair('ceremonial ramp',[[1307.31,-1348.6],...rampLine,[1275.38,-1279.77],[1271.24,-1276.21],[1270.33,-1265.13]],plaza,terrace);
pair('under ramp',[[1294,-1308.52],[1314,-1308.52]],plaza,plaza);
pair('gallery to terrace',[[1312,-1281.66],...galleryStairs[5].slice(0,2),...galleryStairs[6].slice(0,2),[1311.52,-1254.82],[1308.29,-1254.72]],plaza,terrace);
pair('west up',[[1195.91,-1234.8],...northStairs[2].slice(0,2),[1196.04,-1247.7],[1199.88,-1247.71]],plaza,terrace);
pair('Hagerman steps',[[1215.58,-1130.91],...northStairs[0].slice(0,2),[1215.6,-1144.32],[1210.79,-1144.32],...northStairs[1].slice(0,2),[1211.42,-1167.83],[1211.41,-1169.06]],.215,terrace);
pair('hotel skybridge',[[1196.89,-1399.27],...galleryStairs[7].slice(0,2),[1196.83,-1456.02]],concourse,hotelLevel);
pair('Hagerman upper gallery',[[1215.58,-1130.91],...northStairs[0].slice(0,2),[1215.6,-1144.32],...northGallery],.215,bridgeLevel);
pair('stage and tier',[[1224.75,-1313.99],...stageStairs[0].slice(0,2),[1209.24,-1313.98],...stageStairs[1].slice(0,2),[1196.55,-1313.93]],plaza,concourse);
pair('skate terrace east',[[1195.418,-1358.269],[1219.129,-1358.239],[1219.091,-1379.409],[1217.614,-1379.452]],concourse,concourse);
pair('skate well rim',[[1203.51,-1362.037],[1215.038,-1363.568],[1215.371,-1369.974],[1217.816,-1370.661]],concourse,concourse);
pair('skate east to west below',[[1224.128,-1369.819],[1196.827,-1369.79]],plaza,plaza);
pair('skate passage',[[1227,-1368.14],[1196.17,-1368.12]],plaza,plaza);
for(let j=0;j<3;j++) {
  const [a,b,,n,z,Z]=underpassStairs[j],dx=j===0?1:0,dy=j?1:0;
  pair('garage '+j,[[a[0]-(j?1.11:8.34)*dx,a[1]-1.09*dy],a,b,[b[0]+.91*dx,b[1]+.91*dy]],z,Z);
}
pair('northward PATH',[[1229.12,-1429.52],...underpassStairs[0].slice(0,2).reverse(),[1209.34,-1429.57],[1209.07,-1418.31]],plaza,-3.77);
pair('gallery through peace terrace',[[1166.22,-1308.19],[1190.27,-1308.19]],plaza+.048,concourse);
pair('stone bridge',[[1157.904,-1290.25],[1161.529,-1290.253],[1164.901,-1290.109],[1167.067,-1290.018]],plaza+.048,plaza+.048);
pair('peace colonnade',[[1159.926,-1295.23],[1159.926,-1287.376]],plaza+.048,plaza+.048);
pair('turtle path',[[1182.108,-1343.113],[1181.37,-1342.473],[1181.081,-1342.469],[1177.836,-1343.558],[1175.281,-1344.389]],plaza+.095,plaza+.095);
pair('through spirit',[[1169.68,-1339.54],[1169.78,-1383.81],[1179.37,-1388.61]],plaza+.095,plaza+.169);
for(const [j,[l,r]] of openings.entries()){
  const x=(l+r)*.5;
  pair('OCH arcade '+j,[[1395.763,-1422.081],[1396.215,-1418.581],[1399.886,-1418.579],
    [1399.816,-1414.132],[x,-1413.963],[x,-1404.302]],sill,podium);
}
pair('OCH Albert entry',[[1398.59,-1315.423],[1398.59,-1319.798]],sill,sill+.11);
pair('OCH Albert accessible',[[1373.17,-1315.437],[1373.17,-1323.288]],sill,sill+.359);
pair('OCH west threshold',[[1351.411,-1363.404],[1355.519,-1363.458]],sill,sill+.096);
pair('OCH east threshold',[[1445.231,-1362.754],[1442.141,-1362.765]],sill,sill+.096);
pair('OCH court',[[1384.691,-1376.588],[1398.412,-1375.942],[1398.031,-1340.744]],sill+.079,sill+.079);
for(const rec of bellRoutes)pair(...rec);
for(const [zh,en,x,y]of stops){
  if(grade(x,y)==null||blocked(x,y)||hardSite(x,y)) {console.log('Invalid stop',zh);failed++}
}
console.log({paths,samples,largest,failed});
if(failed)process.exitCode=1;
