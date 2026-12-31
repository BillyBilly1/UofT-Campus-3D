import { M,frame,v,rod,quad,group,dark,ink,steel,zinc } from '../geometry.js';
import { roadZ,fabric } from '../../../../simulation/campus/downtown/surfaces.js';
import { tracks } from './rails.js';
import { crossWires } from './tram-ties.js';

// TTC broad gauge. The centre, rail head, inner wheel flange and isolating
// strips are separate surfaces, including at the McCaul and Bay switches.
const graphite=new M(0x302c29,.341),cover=new M(0xa79e8d,.0214),
  cast=new M(0x746455,.396),contact=new M(0x4e4036,.47),
  rubber=new M(0x333338,.209),nickel=new M(0xb9b9b2,.566),
  strap=new M(0x5f625c,.371), insulator=new M(0x827157,.347);
const section=[
  [-.127,-.012,rubber],[-.093,-.009,cast],[-.071,-.003,cast],[-.052,-.003,graphite],
  [-.043,-.014,ink],[-.012,-.014,cast],[-.007,-.002,steel],[.003,0,nickel],
  [.044,-.0006,steel],[.06,-.004,cast],[.077,-.009,rubber],[.124,-.011,rubber]
];
// Match the individual polished lip, flange slot and rubber seal of the
// existing 501 casting at the last Queen & Spadina pour. Positions and
// heights are independent of the central 1.495 m TTC gauge.
const oldBed=new M(0xb6a58e,.0214),oldSteel=new M(0x9b9692,.58),
  oldSide=new M(0x69523f,.36),oldRubber=new M(0x493f38,.23),slot=new M(0x292426,.14),
  oldEdge=new M(0xaba297,.0214),oldTop=new M(0xb5a895,.0214);
const queenSection=[
  [-.193,.015,oldBed],[-.09,.0156,oldBed],[-.078,.016,oldRubber],
  [-.056,.018,oldSide],[-.038,.018,oldSide],[-.034,.015,slot],[0,.015,slot],
  [.005,.022,oldSteel],[.055,.022,oldSteel],[.064,.018,oldSide],
  [.094,.0155,oldRubber],[.196,.015,oldRubber]
];
// Last section immediately below McCaul and Bay. Match the five
// physical bands in tools/downtown/college.py, including the groove.
const mouth=[
  [-.127,-.0135],[-.1,-.008],[-.093,-.003],[-.075,-.003],[-.073,-.0158],
  [-.027,-.0158],[-.018,0],[.005,0],[.052,0],[.054,-.008],[.1,-.008],[.127,-.0135]
];
const splice=419.17;
const heightChange=(x,y)=>x>650&&x<1400&&y> -456&&y< -434?.069*(y+456)/43:0;
function at(p,i,queen=false) {
  const [x,y,z,h]=p[i],a=p[i-1]||p[i],b=p[i+1]||p[i];
  const r=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const slope=.123/23;
  const u=queen&&i===0?-slope/Math.hypot(1,slope):-(b[1]-a[1])/r;
  const t=queen&&i===0?1/Math.hypot(1,slope):(b[0]-a[0])/r;
  // The new castings are cut on a constant Y plane. Project the
  // normal offset of each southern strip onto this same plane. A
  // perpendicular end cap here left one rail short by up to 18 mm.
  const splice506=y===-434.52&&x>=686&&x<=1340&&Math.abs(u)>.99;
  // Flush Yonge and York joints are at a fixed X, not perpendicular to
  // the bearing. The next pour uses Y offsets in the same frame.
  const sideSplice=(i===0||i===p.length-1)&&(x===1114.52||x===1466.49||x===1472.05);
  const point=(d,e=0,wire=false)=>v(x+(splice506?1/u:sideSplice?0:u)*d,
    splice506?y:y+(sideSplice?1:t)*d,(wire?h:z+heightChange(x,y))+e);
  point.splice506=splice506;
  point.blend=queen?Math.max(0,Math.min(1,(x-splice)/16)):1;
  return point;
}
function trackY(points,x) {
  const k=points.findIndex(p=>p[0]>=x);
  if(k<1)return points[k===0?0:points.length-1][1];
  const a=points[k-1],b=points[k];
  return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);
}
function sharedBed(a,b,pour=quad) {
  const end=a.at(-1)[0];
  // Full-width pours and 17 mm joints between them. Respect the 5.5 m
  // apron break in the underlying road, even when it lies inside a pour.
  const at=(x,v0)=>{
    const y=(trackY(a,x)+trackY(b,x))*.5+Math.max(0,1-(x-splice)/12)*.015;
    return v(x,y+v0,roadZ(x,y)+.0107);
  };
  for(let x=splice,k=0;x<end;x+=2,k++){
    let l=x;
    for(const r of [splice+5.5,Math.min(x+1.983,end)]){
      if(r<=l||r>x+1.983||r>end)continue;
      const w=3.26;
      pour(at(l,-w),at(r,-w),at(r,w),at(l,w),k%4===1?oldTop:oldEdge);
      l=r;
    }
  }
}
function hasDeck(queen,throat,mx,my) {
  return !queen && !throat && fabric(mx,my)==='asphalt' && (Math.abs(my+1446)>20||mx<1114);
}
function shoe(p,k,sign,queen){
  const [d,z]=section[k];
  if(p.splice506){
    const [width,dz]=mouth[k];
    return p(sign*(.7475+width),dz);
  }
  if(!queen)return p(sign*(.7475+d),z);
  const [q,h]=queenSection[k],alpha=p.blend;
  // Rail slots must stay above the common bed. The first joint is
  // one 0.78 mm switch layer above the previous road reference plane.
  return p(sign*(.7475+q+(d-q)*alpha),
    (h+.00078-.021)*(1-alpha)+Math.max(z,-.01043)*alpha);
}
function rail(points,kind,queen) {
  let before=at(points,0,queen);
  const siding=kind==='siding';
  for(let i=1;i<points.length;i++){
    const after=at(points,i,queen);
    const [x,y]=points[i];
    const mx=(x+points[i-1][0])*.5,my=(y+points[i-1][1])*.5;
    // The inactive track east of the York diversion remains fenced. Keep
    // the existing visible through rails but no imaginary live contact line.
    const active=kind!=='closed';
    const throat=siding && (Math.abs(my+967.9)<6 || Math.abs(my+990.3)<7.7 || Math.abs(my+1450)<7.35);
    if(hasDeck(queen,throat,mx,my)){
      quad(before(-1.451,-.016),after(-1.451,-.016),after(1.451,-.016),before(1.451,-.016),cover);
      for(const s of [-1,1]){
        const d=1.412*s;
        quad(before(d-.023,-.0145),after(d-.023,-.0145),after(d+.023,-.0145),before(d+.023,-.0145),strap);
      }
    }
    for(const sign of [-1,1]){
      const head=(p,k)=>shoe(p,k,sign,queen);
      for(let j=1;j<section.length;j++) {
        const a=sign>0?j-1:j,b=sign>0?j:j-1;
        quad(head(before,a),head(after,a),head(after,b),head(before,b),queen&&mx<splice+12?queenSection[j-1][2]:section[j-1][2]);
      }
    }
    if(active){
      const a=before(0,0,true),b=after(0,0,true);
      rod(a,b,.014,contact,5);
      if(i%6===0 && !throat){
        rod(a,before(0,.21,true),.012,strap,4);
        rod(before(-.051,.018,true),before(.051,.018,true),.027,cast,5);
      }
      rod(before(0,.207,true),after(0,.207,true),.0083,strap,4);
    }
    before=after;
  }
}
function pointsAndSwitches(points) {
  for(const near of [0,points.length-1]) {
    const [x,y,z]=points[near];
    if(y> -461||y< -1500)continue;
    if(Math.min(Math.abs(y+968),Math.abs(y+991),Math.abs(y+1449),Math.abs(y+1267),Math.abs(y+1306))>12)continue;
    const q=points[near===0?1:points.length-2];
    const f=frame([x,y],q);
    // Bolted cast covers beside the blade operating slot.
    f.box(.39,.91,z-.023,1.73,1.32,z-.004,graphite);
    for(let j=0;j<3;j++){
      const a=.416+.433*j;
      f.box(a,.928,z-.009,a+.419,1.299,z-.0002,cast);
      for(const t of [.966,1.271])for(const s of [.043,.372]){
        rod(f.p(a+s,t,z-.001),f.p(a+s,t,z+.004),.014,steel,6);
      }
    }
  }
}
export function rails() {
  let last;
  for(const [id,kind,p] of tracks){
    const title=kind==='siding'?'道岔与支线 · McCaul / Bay / York':
      kind==='Queen'?'501 · Queen West':kind==='closed'?'皇后街 · suspended track':'505 · Dundas West';
    if(title!==last)group(last=title);
    const shared=id==='3914'||id==='3354';
    if(id==='3914')sharedBed(p,tracks.find(([q])=>q==='3354')[2]);
    rail(p,kind,shared);
    if(kind==='siding')pointsAndSwitches(p);
  }
  return crossWires();
}

// The University Avenue paving cuts its paint at the edges of the
// physical rail castings. Emit the same lip vertices as rail(), not a
// constant-width approximation of the TTC centreline. Keep transverse
// joints in the Queen slabs and the open paving between the two lines.
export function railFootprints(receive,left=760,right=1144) {
  function strip(a,b,c,d,kind) {
    if(Math.max(a.x,b.x,c.x,d.x)<=left||Math.min(a.x,b.x,c.x,d.x)>=right)return;
    const p=[a,b,c,d];
    const turn=(u,v,w)=>(v.x-u.x)*(w.y-u.y)-(v.y-u.y)*(w.x-u.x);
    if(turn(a,b,c)<0)p.reverse();
    if(!p.every((v,i)=>turn(v,p[(i+1)%4],p[(i+2)%4])>1e-10))
      throw Error('Folded track return at '+a.x+', '+a.y);
    receive(p,kind);
  }
  for(const [id,kind,path] of tracks) {
    if(kind==='siding')continue;
    const queen=id==='3914'||id==='3354';
    if(id==='3914')sharedBed(path,tracks.find(([q])=>q==='3354')[2],
        (a,b,c,d)=>strip(a,b,c,d,'501 concrete'));
    for(let i=1;i<path.length;i++){
      const [x,y]=path[i],[u,v]=path[i-1];
      if(Math.min(x,u)>right+2||Math.max(x,u)<left-2)continue;
      const a=at(path,i-1,queen),b=at(path,i,queen);
      if(hasDeck(queen,false,(x+u)/2,(y+v)/2)){
        strip(a(-1.451),b(-1.451),b(1.451),a(1.451),'505 track bed');
        continue;
      }
      for(const s of [-1,1]){
        const inner=p=>shoe(p,0,s,queen),outer=p=>shoe(p,section.length-1,s,queen);
        strip(inner(a),inner(b),outer(b),outer(a),kind+' rail');
      }
    }
  }
}
