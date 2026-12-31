// Collision polygons follow the individual lease lines. Roof projections,
// address blades, cantilevers and upper storeys stay out of the walking map.
import { east, west } from './survey.js';
import { corner530, point530, pier530, parksideWidth, parksideDepth } from '../quad/east/parkside-site.js';
import { return538, rearLimit, wall145 } from '../quad/east/yard-site.js';
import { breadCorner, fryLevel } from '../quad/east/breadalbane-site.js';
import { canteenEnvelope, cycleEnvelope } from '../quad/east/kitchen-site.js';
import { lemonEntry, villageEntry, binRow } from '../quad/east/lemon-site.js';
import { pastryPlot, milanoPlot, clinicPlot } from '../quad/east/grosvenor-site.js';
import { marketBody, cornerPier } from '../quad/east/thai-site.js';
import { immixFootprint } from '../quad/east/immix-site.js';
import { counterLine } from '../quad/east/grenville-site.js';
export const fronts=[];
export const rect=(x,y,r,t)=>[[x,y],[r,y],[r,t],[x,t]];
for(const [blocks,s] of [[west,-1],[east,1]]) {
  for(const [top,x0,x1,...units] of blocks) {
    const foot=units.at(-1)[0];
    const x=y=>x0+(x1-x0)*(top-y)/(top-foot);
    const point=(y,d=0)=>[x(y)+s*d,y];
    let north=top;
    for(const [i,unit] of units.entries()) {
      const [south,id,d,h,wall,layout,name,paint,display,entry,mode,above]=unit;
      const [openings,style]=layout.split(':');
      const a=s===1?north:south,b=s===1?south:north;
      const ring=[point(a),point(b),point(b,d),point(a,d)];
      // 558 sits about a metre behind the brick quoins of 564. Both
      // commercial entrances are on the same recessed terrazzo step.
      if(s===-1&&id===558){
        const at=t=>[1551.361+.142*(t+29.7)/14.79,t];
        const rear=t=>[1521.448+.144*(t+29.7)/14.79,t];
        ring.splice(0,4,at(a),at(b),rear(b),rear(a));
      }
      if(id===728) {
        ring.splice(1,1,point(b-1.66),point(b,1.77));
      }
      // The angled Yonge/Carlton entrance, southeast corner of the
      // northeast block. The actual lower façade follows the street kink.
      if(style==='carlton'&&south< -390)ring[2][1]=-403.6;
      const head=i===0,tail=i===units.length-1;
      fronts.push({s,ring,top,foot,north,south,id,d,h,wall,style,openings,
        name,paint,display,entry,mode,above,head,tail,
        left:s===1?head:tail,right:s===1?tail:head});
      north=south;
    }
  }
}
export const station=rect(1615.1,20.94,1661.65,76.19);
export const dundonald=rect(1620.89,80.39,1654.29,96.75);
export const corners={
  charles:[[1463.4,474.98],[1528.45,474.98],[1528.45,472.36],[1535.48,466.26],
    [1535.19,462.32],[1532.78,459.07],[1482.37,459.07],[1482.37,473.02],[1463.4,473.02]].reverse(),
  isabella:rect(1596.35,280.77,1615.12,305.4),
  clover:rect(1592.68,128.71,1610.92,161.16),
  stJoseph:rect(1492.78,85.53,1516.92,122.21),
  eight:rect(1493.69,20.84,1525.66,54.0),
  eleven:rect(1474.25,-49.68,1505.52,-8.27),
  gren:rect(1472.72,-351.61,1504.24,-326.12),
  nicholas:rect(1491.96,323.14,1510.8,354.61),
  balmuto:rect(1461.9,513.87,1485.21,530.91),
  church:rect(1605.04,392.39,1620.13,430.91),
  charlesEast:rect(1612.39,457.21,1665.87,518.84),
  // The service laneway behind the theatre separates these from the older street wall.
  // Lower return blocks along College and the eastward station approach.
  collegeNear:rect(1490.6,-388.52,1513.35,-359.26),
  collegeWest:rect(1446.09,-388.29,1490.22,-357.96),
  collegeEnd:rect(1436.46,-388.3,1445.97,-361.49),
  wellesleyEast:[[1669,25.8],[1686.2,25.9],[1686.2,27.6],[1688.1,27.6],
    [1687.8,52.9],[1678.6,52.8],[1678.6,54.3],[1668.6,54.2]],
  wellesleySouth:rect(1654.84,-42.94,1685.63,-9.71),
  wellesleySouthBay:rect(1658.43,-9.7,1669.83,-4.13),
  pole:rect(1632.03,16.01,1632.45,16.39),
  bin:rect(1629.59,16.0,1630.46,16.55),
  wood:rect(1624.79,-164.97,1661.11,-124.99),
};
function outline(f){
  if(f.s!==-1)return f.ring;
  if(return538[f.id])return rearLimit(f);
  if(f.id===530)return [...corner530.map(([u,d])=>point530(u,d)),point530(8.08,0),
    point530(8.08,parksideDepth),point530(0,parksideDepth)];
  if(f.id===534)return [point530(8.08,0),point530(parksideWidth,0),
    point530(parksideWidth,parksideDepth),point530(8.08,parksideDepth)];
  return f.ring;
}
// Eight Wellesley West. The surveyed rectangle locates the upper tower.
// At grade, ribbon piers project at both ends and four enclosed bays face
// the street (clip 25, 1100–1106 s). Keep the gaps between the bays open.
export const eight = {
  bays: [3.1, 8.52, 13.94, 19.36], half: 1.32, depth: 0.866,
  pier: 0.847, inset: 0.28, lobby: 8.9, face: 0.122,
};
function eightGround() {
  const [[l,b],,[r,t]] = corners.eight;
  const p = eight.pier / 2, a = 0.092, m = eight.inset + 0.27;
  const ring = [[l-a,b-p],[l+m,b-p],[l+m,b]];
  for (const x of eight.bays) {
    const left = l+x-eight.half, right = l+x+eight.half;
    ring.push([left,b],[left,b-eight.depth],[right,b-eight.depth],[right,b]);
  }
  // Curtain frame at face + 116 mm, then the short return onto Bistro Ln.
  const w = r-eight.lobby, f = b-eight.face-0.116;
  ring.push([w,b],[w,f],[r-m,f],[r-m,b-p],[r+a,b-p],[r+a,b+p]);
  function piers(length, point, start=p, end=p) {
    const n = Math.round(length/4);
    ring.push(point(start,0));
    for (let i=1;i<n;i++) {
      const x = i*length/n;
      ring.push(point(x-p,0),point(x-p,a),point(x+p,a),point(x+p,0));
    }
    ring.push(point(length-end,0),point(length-end,a));
  }
  piers(t-b,(y,d)=>[r+d,b+y],p,m);
  ring.push([r+p,t-m],[r+p,t+a],[r+a,t+a],[r+a,t+p],[r-m,t+p],[r-m,t+a]);
  piers(r-l,(x,d)=>[r-x,t+d],m,m);
  ring.push([l+m,t+p],[l-a,t+p],[l-a,t+a],[l-p,t+a],[l-p,t-m],[l-a,t-m]);
  piers(t-b,(y,d)=>[l-d,t-y],m,p);
  return ring;
}
const singlyMapped=fronts.filter(f=>f.s!==-1||!(f.id==='502A'||f.id>=470&&f.id<=528));
export const rings=[...singlyMapped.map(outline),...breadCorner,canteenEnvelope,cycleEnvelope,
  lemonEntry,villageEntry,binRow,pastryPlot,milanoPlot,clinicPlot,marketBody,cornerPier,immixFootprint,counterLine,
  pier530,wall145,station,dundonald,...Object.values(corners).map(r=>r===corners.eight?eightGround():r)];
export const stops=[
 ['央街海登街口','Hayden Street shop windows',1549.51,516.28,-.53,.09],
 ['查尔斯街旧邮局','Postal Station F at Charles',1549.67,458.96,.08,.33],
 ['罗伯特巴伦大楼','Robert Barron Building',1565.39,442.74,-2.76,.25],
 ['央街加拿大汽车协会剧院','CAA Theatre on Yonge',1551.11,377.21,-.56,.19],
 ['欧文大道旧商铺','Irwin Avenue shopfronts',1567.59,220.56,2.55,.17],
 ['共济会大楼','Masonic Hall on Yonge',1552.36,201.91,.65,.46],
 ['圣约瑟夫街五号','Five at St Joseph',1568.34,128.37,-2.62,.21],
 ['韦尔斯利车站','Wellesley Station',1634.22,4.1,1.39,.09],
 ['韦尔斯利东街旧商厦','Richardsonian storefronts near Wellesley',1553.67,52.55,.34,.29],
 ['央街罗马式商铺','Romanesque shops on Yonge',1570.41,-58.84,2.83,.23],
 ['茶屋公寓','TeaHouse Condominiums',1555.76,-193.29,.54,.73],
 ['消防钟楼','St Charles clock tower',1572.24,-260.88,2.52,.54],
 ['独立奇人会堂','Oddfellows Hall',1571.24,-398.35,2.41,.34],
];
export function level(x,y){return fryLevel(x,y)}
