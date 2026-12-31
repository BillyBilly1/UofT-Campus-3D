import {bedfordRows} from '../../src/simulation/campus/bedford-road.js';
// Offline input for import.py. Do not maintain another copy of Bloor's
// widths or of Walmer's shifting centreline in the ground survey.
import {sightlineAxis, axisAt, curbAt, junctions, armX, walmer, southNormals} from '../../src/simulation/campus/bloor-road.js';
import {axis} from '../../src/simulation/campus/plan.js';
export function bloorFootprints() {
  const spine = [], sides = [];
  const sections = [...new Set([102,125,1410,1440,...sightlineAxis.map(p=>p[0])])].sort((a,b)=>a-b);
  for (const [i,x] of sections.entries()) {
    if (!i) continue;
    const l=sections[i-1];
    spine.push([[l,axisAt(l)-curbAt(l)],[x,axisAt(x)-curbAt(x)],
      [x,axisAt(x)+curbAt(x)],[l,axisAt(l)+curbAt(l)]]);
  }
  for (const j of junctions) for (const s of [-1,1]) {
    const {x,y,r} = j;
    const name = s < 0 ? j.south : j.north;
    if (x===937.64 || !name) continue;
    const repair = s>0 && [124.36,219.95,318.36,460.03,664.19,1237.07,1330.34].includes(x);
    if(name==='Bedford Rd'){
      for(let i=1;i<bedfordRows.length;i++){
        const [a,l,r]=bedfordRows[i-1],[b,u,v]=bedfordRows[i];
        const start=i===1?a-.1:a;
        sides.push({name,side:s,ring:[[l,start],[u,b],[v,b],[r,start]]});
      }
      continue;
    }
    const reach = x===1555.91 ? 19 : s<0 ? j.southLength : j.length;
    const end = x===124.36&&s<0 ? y-613.76 : name==='St Thomas St' ? y-621.36 :
      x>100 && x<1400 && !repair ? Math.min(18,reach) : reach;
    const begin=curbAt(x), bend=name==='Walmer Rd';
    const rows=[begin,begin+4.28,...(bend?walmer.map(p=>p[1]-y):[]),end]
      .filter(d=>d>=begin&&d<=end).sort((a,b)=>a-b);
    // At the junction the start line follows Bloor's crossfall. Extend the
    // subtraction under the through footprint, not into adjacent property.
    const mid=t=>t===begin&&bend ? walmer[1][0] : x===1330.34&&s>0 ?
      x-2.056*(t-begin)/(reach-begin) : armX(j,s,y+s*t);
    const normal=s<0&&southNormals.find(q=>q.x===x);
    const point=(d,k)=>{
      const f=(d-begin)/(end-begin);
      // Reserve the joining curb and walk along with the asphalt.
      if(normal)return [normal.at(k*r,f)+k*normal.walk,y-d];
      const at=x===124.36&&s<0?x+k*r+f*(126.68-x+k*(9.05-r)):mid(d)+k*r;
      return [at,y+s*(d===begin?d-.36:d)];
    };
    for(let i=1;i<rows.length;++i){
      const a=rows[i-1],b=rows[i];
      if(b-a>.0001)sides.push({name,side:s,ring:[point(a,-1),point(b,-1),point(b,1),point(a,1)]});
    }
  }
  return {spine,sides};
}
export function alleyEnds() {
  const ends = [];
  for (const s of [-1,1]) for (const [l,r] of [[63.65,66.88],[95.702,100.908]]) {
    ends.push([[l,axis(l)+s*9.836],[r,axis(r)+s*9.836],
      [r,axis(r)+s*52.836],[l,axis(l)+s*52.836]]);
  }
  return ends;
}
