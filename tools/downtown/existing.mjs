// Export only geometry already rendered by the surrounding corridors.
// All downstream joins are in the Campus frame, including the market.
import { writeFileSync } from 'node:fs';
import { beverleyLane } from '../../src/simulation/spadina-beverley.js';
import { southRoads } from '../../src/simulation/spadina.js';
import { linkRoads } from '../../src/simulation/spadina-corridor.js';
import { east, north } from '../../src/simulation/spadina-origin.js';
import * as axis from '../../src/simulation/campus/axis-profile.js';
import * as yonge from '../../src/simulation/campus/yonge-profile.js';

const roadways=[];
function keep(source,name,rows,northbound,rail=false) {
  const toPoint=([u,c,r,k])=>northbound?[c,u,r,k]:[u,c,r,k];
  roadways.push({source,name,northbound,rail,p:rows.map(toPoint)});
}
const samples=(a,b,step=1.6)=>{
  const n=Math.ceil((b-a)/step);
  return Array.from({length:n+1},(_,i)=>a+i*(b-a)/n);
};
for(const q of southRoads) {
  const points=q.points.map(([u,c,r,k])=>[u+(q.north?north:east),c+(q.north?east:north),r,k]);
  keep('south',q.name,points,q.north,q.name.startsWith('Queen '));
}
for(const q of linkRoads){
  keep('link',q.name,q.points,q.north);
  // The positive side of the Beverley, Baldwin and D’Arcy joins has a
  // separate surveyed walk. Export its exact widths in station order.
  if(q.returns?.length){
    const widths=new Map(q.returns.flatMap(({rows})=>rows.map(a=>[a[0],a[4]])));
    roadways.at(-1).opposite=q.points.map(([u,c,r,k])=>widths.get(u)??k);
  }
}
// The last full-size bay of the market faces. Its former perspective
// extension is clipped at the same station when the district is installed.
keep('dundas','Dundas St W',[[26,north-5.5,6.52,3.62],[east+218,north-5.5,6.52,3.62]],false,true);
keep('university','University Ave',axis.stations.filter(([y])=>y<0).map(([y,c,r])=>[y,c,r,4.95]),true);
for(const j of axis.junctions) {
  const [y,name,l,r,w,,,,rail]=j;
  if(!name||y>0||y< -1500)continue;
  const [c,k]=axis.profile(y);
  keep('axis',name,samples(c-(l||k),c+(r||k)).map(x=>[x,axis.crossY(j,x-c),w,3.27]),false,!!rail);
  if(rail&&axis.surveyedReturns.has(y))roadways.at(-1).curb=axis.surveyedReturns.get(y);
  // Elm at McCaul. Its sloped edge and tapered walks meet the surveyed
  // north and south curb arcs at the west end of one straight run.
  if(name==='ELM ST'&&Math.abs(c-l-850.16)<.001){
    const xs=new Set([c-l,867.12,...roadways.at(-1).p.map(row=>row[0])]);
    roadways.at(-1).curb=[...xs].sort((a,b)=>a-b).map(x=>{
      const q=x<=867.12?axis.returnSection(j,x):null;
      const centre=axis.crossY(j,x-c);
      if(!q)return [x,centre-w,centre+w,centre-w-3.27,centre+w+3.27];
      return [x,q.lo,q.hi,q.south,q.north];
    });
  }
}
for(const [name,w,points] of axis.branches) {
  // Include branches crossing the whole southern frontage apron. University
  // changes ownership at -1540 and continues through the last tile at -1560.
  // A start-point cutoff at -1510 previously laid a second set of gutters.
  const ys=points.map(p=>p[1]);
  if(Math.min(...ys)>0||Math.max(...ys)<-1576)continue;
  roadways.push({source:'branch',name,northbound:Math.abs(points[0][0]-points.at(-1)[0])<Math.abs(points[0][1]-points.at(-1)[1]),p:points.map(([x,y])=>[x,y,w,2.5])});
}
keep('yonge','Yonge St',yonge.axis.filter(([y])=>y<0).map(([y,c,r])=>[y,c,r,4.66]),true);
for(const j of yonge.intersections) {
  if(j.y>=-430)continue;
  for(const a of j.arms)if(a.s===-1){
    // Match the actual knots used by the Yonge paving. Several arms have
    // a final short bay after a.length, with a separately poured sidewalk.
    const ramp=yonge.armTaper(j,a);
    const dist=[a.length];
    for(let i=2*Math.floor((a.length-.0001)/2);i>=0;i-=2)dist.push(i);
    const at=(d,w)=>[j.x-d,yonge.armY(j,a,-d),yonge.armRadius(j,a,-d),w];
    keep('arm',a.name,dist.map(d=>at(d,a.r>4?2.91:1.97)),false,/Queen|Dundas/.test(a.name));
    const road=roadways.at(-1);
    if(ramp>0)road.tip=[at(a.length+ramp,1.96),at(a.length,1.96)];
    if(a.name==='Walton St'&&a.length===30&&ramp===2){
      const {waltonBed}=await import('../../src/simulation/campus/walton.js');
      const [x,y,r]=road.tip[0];
      if(Math.abs(waltonBed[0][0]-x)>.0001||Math.abs(waltonBed[0][1]-y+r)>.0001||
         Math.abs(waltonBed[1][1]-y-r)>.0001)throw Error('Walton arm and court do not meet');
      road.court=waltonBed;
    }
  }
}
writeFileSync(new URL('../../qa/downtown/survey/beverley-lane.json',import.meta.url),
  JSON.stringify(beverleyLane.filter(q=>q.r>468.001).map(q=>q.ring.map((p,i)=>[...p,q.heights[i]]))));
writeFileSync(new URL('../../qa/downtown/survey/legacy-streets.json',import.meta.url),JSON.stringify(roadways,(_,v)=>typeof v==='number'?Math.round(v*10000)/10000:v));
