import {parkTrees} from "../campus/spadina-link/augusta-ground.js";
import {marketVerge,marketTrees,courtTrees} from './market-verge.js';
import {darcyGardens,darcyTrees} from './darcy-verge.js';
import {courtGround,belowWell} from './corridor-lots.js';
import {wells,gardenWells} from '../../simulation/spadina-corridor.js';
// College – Nassau – Dundas. Stop profiles and grades are shared with the
// collision and map code. A shared vertex at each seam keeps the two gauges.
import {V} from '../../engine/geometry/math.js';
import {M,group,block} from '../../engine/geometry/context.js';
import {linkRoads,rails,linkIslands} from '../../simulation/spadina-corridor.js';
import {sectionAt} from '../../simulation/spadina.js';
import {islandAt} from '../../simulation/chinatown/spadina-stop.js';
import {quad,rod} from '../chinatown/core/geometry.js';
import {southPlatforms} from '../chinatown/streets/platforms.js';
import {Tree} from '../campus/landscape/grove.js';
import {paving} from './paving.js';
import {bounds} from './road-ribbons.js';
import {difference} from './corridor-lots.js';
import {flatCuts} from '../chinatown/streets/surface-cuts.js';
import {splitSurface} from './court-boundaries.js';
import {track,trackMasks,span} from './rail.js';
import {approachBars,crossing,hanger,civic,parking} from './furniture.js';
import {pit} from './trees.js';

const v=(x,y,h)=>new V(x,y,h);
const sides=[-1,1], concrete=new M(0xb6ada1,.0214), curb=new M(0xa49a8c,.0214);
const red=new M(0xc2685c,.0213),rust=new M(0x934d44,.0213);
const main=linkRoads[0];
const at=y=>sectionAt({points:rails},y);
// Nassau and St Andrew share the same 510 reservation, in Campus metres.
const bedWidth = 1.57;
function medianMasks(j) {
  const masks=[];
  for (let a=rails[0][0]; a< -439; a+=2) {
    if (a<j.t-15 || a>j.t+15) continue;
    const edge=(y,s)=>[at(y)[s>0?1:0]+s*bedWidth,y];
    masks.push(bounds([edge(a,-1),edge(a,1),edge(a+2,1),edge(a+2,-1)]));
  }
  return masks;
}
// White remnants continue across the concrete at St Andrew (2025 ortho).
// Partition each actual slab instead of raising the asphalt paint over it.
function paintedSlab() {
  const j=main.cuts.find(c=>c.name==='St Andrew St');
  const steel=[], marks=[];
  for(const i of [1,2]) trackMasks(rails.map(r=>[r[i],r[0]]),steel);
  const shape=row=>bounds(row.map(p=>[p.x,p.y]));
  const meets=(a,b)=>a.l<b.r && b.l<a.r && a.b<b.t && b.b<a.t;
  for (const s of sides) approachBars(main,j,false,s,(row,m)=>{
    const box=shape(row);
    let parts=[box.poly];
    for(const mask of steel) if(meets(mask,box))
      parts=parts.flatMap(p=>difference(p,mask.poly));
    for(const part of parts) marks.push({m,...bounds(part)});
  });
  return (row,mat)=>{
    const slab=shape(row), z=row[0].z;
    const {draw,finish}=flatCuts(z);
    const fill=(poly,m)=>draw(poly.map(([x,y])=>v(x,y,z)),m,false);
    let rest=[slab.poly];
    for(const mark of marks) if(meets(mark,slab)){
      const next=[];
      for(const p of rest) splitSurface(p,mark.poly,next,inside=>fill(inside,mark.m));
      rest=next;
    }
    if(rest[0]===slab.poly)quad(...row,mat);
    else {
      for(const p of rest)fill(p,mat);
      finish();
    }
  };
}
function median() {
  const slab=paintedSlab();
  group('510 / College to Dundas paired rails and overhead returns');
  for(const i of [1,2])track(rails.map(r=>[r[i],r[0]]),0);
  // Transition up to the older College wire instead of leaving an open
  // contact joint at the old limit.
  for(const x of rails.at(-1).slice(1))rod(v(x,-439,5.74),v(x,-439,5.94),.018,curb,6);
  for(let a=rails[0][0], i=0;a< -439;a+=2,i++){
    if(i%19===0)group('510 / reservation at '+Math.round(a));
    const b=Math.min(a+2,-439),y=(a+b)*.5;
    if(b-a<.018)continue;
    const crossing=Math.abs(y+629.13)<8.6||Math.abs(y+797.67)<8.55;
    for(const [k,s] of sides.entries()){
      const pt=(t,f,z)=>{
        const pair=at(t),c=(pair[0]+pair[1])*.5;
        return v(c+s*f*(bedWidth+Math.abs(pair[k]-c)),t,z);
      };
      const face=(p,q,r,t,m)=>s===1?quad(p,q,r,t,m):quad(q,p,t,r,m);
      face(pt(a,0,.007),pt(a,1,.007),pt(b,1,.007),pt(b,0,.007),y< -833?rust:curb);
      const row=[pt(a+.008,.002,.0095),pt(a+.008,1,.0095),pt(b-.008,1,.0095),pt(b-.008,.002,.0095)];
      slab(s===1?row:[row[1],row[0],row[3],row[2]],y< -833?red:concrete);
      if(crossing||linkIslands.some(stop=>stop.north===(s===1)&&islandAt(stop.rows,y)))continue;
      const u=pt(a,1,.134),w=pt(b,1,.134),offset=v(.56*s,0,0),down=v(0,0,-.131);
      face(u,u.add(offset),w.add(offset),w,concrete);
      for(const [l,r] of [[u,w],[w.add(offset),u.add(offset)]])face(l,r,r.add(down),l.add(down),curb);
    }
  }
  southPlatforms(linkIslands);
}
// Crown stations chosen from the 2025 orthophotos. Soil and ground
// patches are made in the surveyed wall frame in front-gardens.js.
// Offsets below the canopy and species are inferred. Use native solid
// instances so render, wind and walkable-shell generation agree.
import {Crimson,Spring,Sugar,Birch,Amber,Open,diameter} from '../campus/landscape/tree-sites.js';
// Species are inferred from crown size and planting space. Keep the
// narrower root envelopes on the small lots in the collision pass too.
export const frontageTrees=[
  // City 2025 ortho, Glasgow block. Narrow lane, grouped crowns on
  // the east parcel and in the rear gardens west of the terrace.
  [234.33,-548.915,.976,1.09,Sugar],[241.285,-537.948,.681,.938,Birch],
  [248.74,-551.077,1.16,1.206,Open],[235.83,-542.16,.893,1.05,Spring],
  [236.91,-515.57,.788,.901,Sugar],[244.268,-541.398,.93,1.06,Open],
  [202.123,-548.342,.681,.858,Amber],[202.313,-521.327,.701,.876,Open],
  [206.135,-515.68,.687,.798,Sugar],
  // South of Nassau. Keep the former school lobby and driveway open.
  [31.832,-634.668,.778,.833,Birch],[50.423,-635.148,.972,1.08,Sugar],
  [66.983,-636.618,.934,1.015,Open],[81.025,-636.148,.687,.83,Spring],
  [17.431,-634.536,.706,.857,Amber],[-31.381,-635.25,.733,.921,Sugar],
  // 43 Nassau. Crown in the 2025 image beside the lot walk. Stem estimated.
  [-22.87,-636.12,.752,.871,Birch],
  [38.17,-620.635,.761,.826,Sugar], // 22 Nassau
  [42.708,-620.324,.951,1.018,Open], // 20 Nassau
  [242.186,-732.011,.715,.827,Spring], // 118 Baldwin
  [248.836,-733.069,.864,.891,Sugar], // 114 Baldwin
  [297.161,-811.882,.809,.838,Open], // 106 Huron
  [26.344,-520.122,.567,.652,Birch], // Oxford intermediate crown
  [29.563,-520.051,.591,.663,Spring], // east end of the Oxford pair
  [267.958,-591.907,.773,.856,Spring], // 44–46 Cecil
  [294.007,-510.349,.608,.749,Crimson], // 162 Huron
  [296.063,-632.896,.669,.785,Sugar], // 132 Huron
  [294.081,-625.988,.422,.563,Spring], // 134 Huron
  [294.863,-642.013,.573,.697,Birch], // 128–130 Huron
  [232.129,-730.618,.654,.821,Sugar], // 120 Baldwin
  [294.837,-530.839,.663,.834,Spring], // 160 Huron
  [223.965,-730.291,.681,.892,Open], // 122 Baldwin
  [298.028,-818.526,.564,.729,Sugar], // 102–104 Huron
  [50.015,-620.713,0.628,0.778,Spring], // 140175 edge 1
  [218.536,-609.191,0.614,0.753,Crimson], // 140880 edge 7
  [274.246,-610.718,0.684,0.811,Open], // 140880 edge 51
  [264.272,-609.392,0.667,0.821,Birch], // 140880 edge 55
  [293.108,-476.966,0.584,0.729,Sugar], // 141021 edge 6
  [294.316,-572.787,0.732,0.847,Open], // 141162 edge 24
  [254.258,-845.135,0.678,0.818,Birch], // 140914 edge 11
  [273.807,-844.600,0.618,0.755,Spring], // 141261 edge 3
  [267.540,-732.650,0.569,0.711,Amber], // 140916 edge 17
  [253.637,-748.418,0.624,0.794,Sugar], // 140987 edge 8
  [295.185,-671.686,0.58,0.702,Spring], // 141238 edge 10
  [295.546,-688.098,0.7,0.811,Spring], // 140942 edge 9
  [228.410,-862.526,0.614,0.763,Open], // 140971 edge 1
  [267.966,-863.626,0.656,0.788,Crimson], // 141122 edge 1
  [41.297,-394.486,0.536,0.706,Spring], // 140148 edge 5
  [236.012,-845.210,0.603,0.743,Amber], // 140986 edge 3
  [294.487,-505.057,0.716,0.867,Spring], // 140993 edge 12
  [294.405,-498.015,0.642,0.762,Birch], // 140993 edge 0
  [296.375,-780.815,0.519,0.705,Sugar], // 141038 edge 10
  [295.291,-540.868,0.675,0.814,Spring], // 141075 edge 3
  [251.682,-591.878,0.598,0.732,Amber], // 141164 edge 5
  [253.110,-862.058,0.694,0.827,Open], // 140918 edge 2
  [236.915,-861.881,0.638,0.759,Spring], // 140918 edge 2
  [227.79,-845.316,.73,.876,Birch], // 138 D’Arcy, east of porch approach
];
export function corridorTrees(grove){
  for(const [x,y,s]of parkTrees)
    grove.placements.push(new Tree(2,v(x,y,.148),x%6.28,s*.91,s,22,true));
  for(const [x,y,s,h,tree]of frontageTrees)
    grove.placements.push(new Tree(tree,v(x,y,.152),(x+2*y)%6.28,s,h,22,true));
  for(const [x,y,size,height=size] of [...marketTrees,...courtTrees,...darcyTrees])
    grove.placements.push(new Tree(2,v(x,y,.129),x%6.28,size*.88,height,22,true));
  for(const [x,y,,size] of gardenWells)
    grove.placements.push(new Tree(2,v(x,y,.145),x%6.28,size*.91,size,22,true));
  for(const [x,y,outer] of wells){
    const size=outer?.596:.248;
    grove.placements.push(new Tree(outer?2:1,v(x,y,outer?.145:.136),y%6.28,size*.83,size,22,true));
  }
}
function equipment() {
  for(const j of main.cuts)crossing(main,j,false,medianMasks(j));
  // POLE 128248 stands south of the Baldwin flare (2025 orthophoto).
  // Use its surveyed station and offset both poles from the authored
  // curbs. The span, 510 droppers and collisions follow the same pair.
  for(const y of [-447,-472,-497.6,-522.08,-548.35,-572.43,-594.46,-617.88,-643.56,-668.3,-693.32,-718.81,-749.2611,-769.73,-788,-810,-834,-856.8]){
    const [c,r]=sectionAt(main,y), h=r+.75;
    group('Kensington / span and mast '+y);
    for(const s of sides){
      const x=c+s*h;
      hanger(x,y,s);
      block(x-.134,y-.134,x+.134,y+.134);
    }
    span(v(c-h,y,7),v(c+h,y,7),at(y).slice(0,2).map(x=>v(x,y,5.74)));
  }
  civic(main,false,{bikes:[[129.6,-635.6],[163.6,-873.4],[162.4,-813.5]],
    bins:[[142.6,-422.2],[152,-669.7],[142.4,-657.9],[162.7,-587.5],[163.9,-654.5]],
    hydrant:[[161.2,-426.6],[132.9,-516.7],[164.3,-645.6]]});
  parking(main,true,[[-449,1,1],[-462,-1,3],[-474.2,1,5],[-488.1,1,3],[-502,-1,0],
    [-544,1,3],[-566,-1,8],[-579.2,-1,4],[-654.86,-1,5],[-679.25,1,3],[-687.05,1,7],[-697.18,-1,1],
    [-728,-1,8],[-763.25,1,5],[-768.82,1,0],[-815.35,-1,3],[-826.33,-1,8],[-834.71,1,4]]);
  for(const [i,[x,y]] of gardenWells.entries()){
    if(i===0||i===3||i===6)group('Kensington / garden tree pits '+(i===0?'Oxford':i===3?'Nassau W':'Nassau E'));
    pit(x,y,.145,.644,true);
  }
  for(const [i,[x,y,outer]] of wells.entries()){
    if(i%16===0)group('Kensington / median pockets and grates '+i);
    pit(x,y,outer?.145:.136,outer?.644:.546,outer);
  }
}
import {splitHuron} from '../../simulation/chinatown/huron-levels.js';
import {east as huronEast,north as huronNorth} from '../../simulation/spadina-origin.js';
export function corridor() {
  // These new trees are south of the legacy walk grid. Keep their trunks
  // in the physical box set used by live movement and the guide graph.
  for(const [x,y,s,,tree] of frontageTrees){
    const r=(diameter[tree]*.005+.002)*s;
    block(x-r,y-r,x+r,y+r);
  }
  const lots=new M(0x807b72,.0213);
  for(let y=-958;y< -394;y+=47){
    group('Kensington / block ground '+y);
    // The last bay of Baldwin lies east of the previous tile edge.
    // Do not extend the backing tile over the neighbouring D'Arcy court.
    if(y>=-812&&y< -690){
      courtGround(335,y,352,y+47);
      quad(v(335,y,-.0126),v(352,y,-.0126),v(352,y+47,-.0126),v(335,y+47,-.0126),lots);
    }
    for(let x=-70;x<333;x+=45){
      courtGround(x,y,x+45,y+47);
      const h=-.0126;
      splitHuron(x,y,x+45,y+47,(l,b,r,t)=>{
        if(!belowWell(l,b,r,t,h,lots))quad(v(l,b,h),v(r,b,h),v(r,t,h),v(l,t,h),lots);
      },huronEast,huronNorth);
    }
  }
  darcyGardens();
  marketVerge();
  paving(linkRoads,false,true);
  median();
  equipment();
}
