import { group,M,v,quad,rod,plate,segment,metal,zinc,ash,aluminium } from './common.js';
import { low,top,stone,ivory,ashlar,granite,green,frame,bronzeTrim,row,rearSill,groundSill,reception } from '../quad/park/frost-sills.js';
import { endFace,frostPlant,scaffold } from '../quad/park/frost-plant.js';
import { Court,forecourt } from '../quad/park/frost-forecourt.js';
import { block } from '../../../../engine/geometry/context.js';

// OIDs 139117 and 139115. Fit stations by arclength on the surveyed
// concave face. Parallel offsets share mitres, including the roof screen.
const curve = [
  [1016.58, -316.49],
  [1029.17, -308.62],
  [1034.13, -305.09],
  [1041, -299.2],
  [1047.2, -292.7],
  [1051.7, -287.4],
  [1056.5, -281.3],
  [1063.2, -271.6],
  [1066.3, -266.6],
  [1072.64, -253.19],
];
function sample(t, d) {
  const station = curve.map(([x, y]) => v(x, y));
  const each = station.slice(1).map((p, i) => p.sub(station[i]));
  const n = each.map((p) => v(p.y, -p.x).unit());
  let distance = t * each.reduce((sum, c) => sum + c.len(), 0);
  for (const [i, u] of each.entries()) {
    if (distance <= u.len() + 0.001 || i === each.length - 1) {
      const m = n[i].add(n[Math.max(0, i - 1)]).unit(),
        q = n[i].add(n[Math.min(n.length - 1, i + 1)]).unit();
      const s = distance / u.len();
      const point = station[i]
        .add(u.scale(s))
        .add(m.scale(((1 - s) * d) / (m.x * n[i].x + m.y * n[i].y)))
        .add(q.scale((s * d) / (q.x * n[i].x + q.y * n[i].y)));
      return [point.x, point.y];
    }
    distance -= u.len();
  }
}

// Includes both re-entrant corners at the projecting plant stair. The
// straight lines on either side of that spur have their own bay centres.
const rear=[[1025.82,-332.73],[1033.03,-327.58],[1043.27,-320.05],
  [1057.74,-307.12],[1061.39,-310.57],[1072.86,-298.04],[1068.64,-294.79],
  [1075.8,-285.03],[1080.36,-277.81],[1089.33,-260.49]];
const run=[4,5,8,2,7,2,5,4,8],n=41;
const cap=new M(0xc8c3b7,.0219),drip=new M(0x9a9386,.0219);
function yard() {
  let index=0;
  for(const [k,count] of run.entries()){
    const a=rear[k],b=rear[k+1];
    const p=j=>a.map((x,i)=>x+(b[i]-x)*j/count);
    for(let i=0;i<count;i++){
      const g=segment(p(i+1),p(i));
      row(g,index,true);
      rearSill(g,index++);
      if(k===4||k===3||k===5){
        const q=g.at(g.width*.5,0,-.62);
        block(q.x-.775,q.y-.782,q.x+.768,q.y+.786);
      }
    }
    if(k===0||k===1||k===2||k===4){
      const g=segment(b,a);
      scaffold(g,[.152,k===4?35.001:29.863],false);
    }
    if(k===8)scaffold(segment(b,p(5)),[.157,29.919]);
  }
}
export function frostSouth() {
  group('Frost Building South / curved limestone screen and recessed lobby');
  const points=d=>Array.from({length:n+1},(_,i)=>sample(i/n,d));
  const street=points(0),glass=points(2.714),plan=street.concat(rear.slice().reverse());
  plate(plan,top,cap);
  plate(plan,4.47,stone,true);
  const outer=points(.291);
  for(let i=0;i<n;i++) {
    const f=segment(street[i],street[i+1]),g=segment(glass[i],glass[i+1]);
    row(f,i);
    if(i<16||i>24)groundSill(g,i);
    if(i>2&&i<39&&i%2===0) {
      const e=segment(outer[i],outer[i+1]);
      e.ledge(-.021,.021,29.489,29.539,-4.513,-.021,drip);
    }
    if(i===0||i===11||i===28||i===39){
      const p=f.at(f.width*.5,4.788,.058);
      rod(p,p.add(f.n.scale(.275)),.041,aluminium,6);
      rod(p.add(f.n.scale(.273)),p.add(f.n.scale(.381)).add(v(0,0,-.163)),.086,frame,7,.119);
    }
  }
  const centre=Court.width*.5;
  let half=9.689;
  reception(Court,centre,half);
  for(const s of [-1,1]){
    const p=glass[s<0?16:25],q=Court.at(centre+half*s,0,-2.731);
    const g=segment(s<0?p:[q.x,q.y],s<0?[q.x,q.y]:p);
    g.ledge(0,g.width,.132,4.442,-.112,.164,granite);
  }
  // Openings in this run sit over the two pedestrian approaches. The
  // temporary frame starts above the soffit, leaving both lanes clear.
  scaffold(segment(street[22],street[27]),[4.713,30.683],true);
  group('弗罗斯特南楼侧廊和后翼 · Frost South balcony ends and service return');
  yard();
  const south=segment(rear[0],street[0]);
  endFace(south,true);
  scaffold(south,[.176,4.628]);
  endFace(segment(street[n],rear.at(-1)),false);
  group('弗罗斯特南楼曲线百叶与屋面设备 · Frost South curved penthouse and rooftop fittings');
  frostPlant();
  group('弗罗斯特南楼七号台阶与落客前庭 · Frost South steps and forecourt at number seven');
  forecourt();
}
export { frostNorth } from '../quad/park/frost-north.js';
