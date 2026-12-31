import { richmondCut } from '../../streets/axis/richmond.js';
import { outside } from '../../streets/axis/joins.js';
import { M, group, plate, frame, basis, v, quad, tile, steel, dark, ink, white, pole, edge } from '../geometry.js';
import { eastSill,galleries,thresholdZ,yongeEdge } from '../../../../simulation/campus/downtown/yonge-thresholds.js';
import { beds } from './axis-bedding.js';
import { backing } from './backing.js';
import { decks } from './decks.js';
import { curbs } from './curbs.js';
import { crossings } from './crossings.js';
import { ramps } from './ramps.js';
import { roadZ, finishZ, fabric } from '../../../../simulation/campus/downtown/surfaces.js';

const joint = new M(0x655f58,.0214),tar=new M(0x434142,.0213),
  patched=new M(0x514e4c,.0213),tactile=new M(0xb35e46,.0214),
  studs=new M(0xd57b51,.176), granite=new M(0xb6b0a4,.0214),
  grey=new M(0x948e84,.0214),whitePaint=new M(0xf1eee0,.122);
const pavements=new Set(['walk','slab','path','verge']);

function fabrics() {
  return {
    asphalt:tile('road',5.7,0xb5b5b3,.0213),
    lane:tile('road',5.7,0xc0bdb5,.0213),
    parking:tile('road',5.7,0xd0c9be,.0213),
    drive:tile('curb',2.64,0xd6cabc,.0214),
    yard:tile('aging',4.3,0xb0a38d,.0214),
    paving:tile('grit',3.23,0xb8b2a6,.0214),
    walk:tile('sidewalk',2.1,0xf7f2e9,.0214),
    slab:tile('curb',1.72,0xe5d9cb,.0214),
    courtSlope:tile('curb',1.72,0xe5d9cb,.0214),
    courtFoot:tile('curb',1.72,0xe0d4c7,.0214),
    courtStone:tile('curb',1.58,0xd6d3ca,.0214),
    courtBrick:tile('sidewalk',1.98,0xe6bf9f,.0214),
    path:tile('bed',3.8,0xeee5d5,.0214),
    verge:tile('curb',2.35,0xd1ccbb,.0214),
    lawn:new M(0x7a8d4f,.023),bed:new M(0x605842,.0217),
    court:new M(0x997666,.0218)
  };
}
// The original bed sits 4–8 cm below the door sills. Daylight at the
// sides of these returns needs a full thickness, even along the glass.
// The joints subdivide the survey width. Paving pitch is inferred.
function eastThresholds() {
  const strips=[0,.128,.419,.71,1];
  const finish=tile('curb',2.44,0xddd7cf,.0214);
  for(const [b,t,sill,rows] of galleries){
    group('央街入口地坪 · Eaton Centre / '+(b< -1200?'south':'Trinity'));
    const point=(u,y,drop=0)=>v(eastSill+(yongeEdge(y)-eastSill)*u,y,thresholdZ(u,y,sill)-drop);
    const top=(l,r,y,q,d,m)=>quad(point(l,y,d),point(r,y,d),point(r,q,d),point(l,q,d),m);
    const d=(t-b)/rows;
    for(let j=0;j<rows;j++){
      const y=b+j*d,q=j===rows-1?t:y+d;
      top(0,1,y,q,.007,joint);
      for(let i=1;i<strips.length;i++){
        const l=strips[i-1]+(i>1?.001:0),r=strips[i]-(i<4?.001:0);
        const s=y+(j?.005:0),n=q-(j<rows-1?.005:0);
        top(l,r,s,n,0,i===1?granite:finish);
        for(const [u,w] of [[l,s],[r,n]]){
          const h=u===l?n:s,a=u===l?r:l;
          quad(point(u,h,.008),point(u,w,.008),point(u,w),point(u,h),grey);
          const depth=w===b||w===t?.094:.008;
          quad(point(u,w,depth),point(a,w,depth),point(a,w),point(u,w),grey);
        }
      }
    }
  }
}
export function roadPlate(kind,g,material) {
  plate(g,(x,y)=>finishZ(kind,x,y),material,false,.00000012,true);
}
function cover() {
  const mats=fabrics(),low=new M(0x7c7771,.0214);
  group('市中心 · 交界处与梯井底板 / substrate and open stair wells');
  for(const g of backing)plate(g,-.268,low);
  // Leave the garage and PATH voids open through the street base.
  for(const [l,b,r,t,z] of [[1150,-1470,1355.91,-1124,-5.05],
      [1355.91,-1298,1464,-1138,-9.38],[516,-1275,536,-1264,-9.38],
      [648.29,-1200.14,652.05,-1196.9,-1.338],
      [567.18,-1334.34,578.27,-1328.3,-8.59],[691.96,-1354.94,697.36,-1347.94,-9.32],
      [1457.55,-1165.36,1568.27,-1003.71,-16.702],
      [1553.08,-1003.71,1572.889,-988.111,-15.182],
      [1533.2,-1177.22,1543.61,-1165.36,-15.86],
      [1508.63,-1424.22,1533.2,-1165.12,-12.04],
      [515.013,-1425.67,552.568,-1410.53,-6.32],[548.61,-1439.03,552.61,-1431.78,-6.32]]){
    for(let x=l;x<r;x+=48)for(let y=b;y<t;y+=48){
      const a=Math.min(r,x+48),c=Math.min(t,y+48);
      quad(v(x,y,z),v(a,y,z),v(a,c,z),v(x,c,z),dark);
    }
  }
  let last='';
  for(const [kind,g] of decks) {
    if(!mats[kind])throw Error('Missing surface material '+kind);
    const [x]=g[0][0],name=kind+' / '+Math.floor(x/192)*192;
    if(last!==name)group('市中心地面 · '+name);
    last=name;
    roadPlate(kind,g,mats[kind]);
  }
}
function tarmac(p,x,d,h=0) {
  const a=p(x,d,0);
  a.z=roadZ(a.x,a.y)+h;
  return a;
}
function pavementZ(p,x,d,extra=0) {
  const a=p(x,d,0);
  const k=fabric(a.x,a.y);
  a.z=finishZ(pavements.has(k)?k:'walk',a.x,a.y)+extra;
  return a;
}
function atHeight(p,l,r,b,t,mat) {
  quad(p(l,b),p(r,b),p(r,t),p(l,t),mat);
}
function rampPlates() {
  group('路缘落坡 · truncated domes, joints and corner transitions');
  for(const [x,y,dx,dy,drive] of ramps){
    const {p}=basis(x,y,dy,-dx);
    if(drive)continue;
    const full=p(0,.57,0);
    if(!pavements.has(fabric(full.x,full.y)))continue;
    const pt=(u,d)=>pavementZ(p,u,d,.009);
    for(let k=-1;k<=1;k++){
      const c=.561*k;
      const a=p(c,.56,0);
      if(!pavements.has(fabric(a.x,a.y)))continue;
      atHeight(pt,c-.276,c+.276,.265,.827,tactile);
      for(let i=-3;i<=3;i++)for(let j=0;j<7;j++){
        // Small sloped lozenges catch grazing light on the cast-iron plates.
        const u=c+i*.075,d=.314+j*.076;
        const a=pt(u-.019,d),b=pt(u,d-.02),c0=pt(u+.019,d),e=pt(u,d+.02);
        a.z+=.006;c0.z+=.006;b.z+=.002;e.z+=.002;
        quad(a,b,c0,e,studs);
      }
    }
  }
}
function stripes() {
  group('市中心行人横道 · marked crossings');
  for(const [a,b,mark] of crossings) {
    const {p,width:L}=frame(a,b);
    const u=L>=11 ? 1.81:1.48;
    const h=(s,d)=>tarmac(p,s,d,.0126);
    // White transverse limits and full zebra stripes at signed crossings.
    for(const k of [-u,u])atHeight(h,.14,L-.14,k-.077,k+.077,whitePaint);
    if(mark==='traffic_signals'||mark==='marked'){
      const n=Math.max(2,Math.floor((L-.18)/.91));
      for(let j=0;j<n;j++){
        const s=.12+(L-.24)*(j+.5)/n;
        atHeight(h,s-.228,s+.228,-u+.167,u-.167,whitePaint);
      }
    }
  }
}
function grate(f,t){
  const {p}=f;
  const rim=(u,d)=>tarmac(p,u,d,.0146);
  atHeight(rim,t-.398,t+.398,-.534,-.078,ink);
  const tooth=(u,d)=>tarmac(p,u,d,.0194);
  for(const d of [-.52,-.302,-.099])atHeight(tooth,t-.393,t+.393,d-.013,d+.013,steel);
  for(let j=-6;j<=6;j++){
    const s=t+j*.061;
    atHeight(tooth,s-.012,s+.012,-.494,-.115,dark);
  }
}
function kerbs() {
  group('路缘 · concrete returns, drainage lips and expansion cuts');
  for(const line of curbs){
    let along=0,next=1.35,grating=11.49;
    let previous;
    for(let k=1;k<line.length;k++) {
      if(Math.hypot(line[k][0]-line[k-1][0],line[k][1]-line[k-1][1])<.012)continue;
      const f=frame(line[k-1],line[k]),{p,width:L}=f;
      const n=Math.ceil(L/1.25);
      const point=(u,d,t)=>{
        const q=p(u,d,0);
        const z=roadZ(q.x,q.y),h=finishZ('walk',q.x,q.y);
        q.z=t<0?z-.096:t<1?z+t*(h-z):h+(t-1);
        return q;
      };
      // A common mitre on each turn. Joining the duplicate ends of nearly
      // parallel offset segments produces zero-area slivers at float precision.
      let delta=0;
      if(k<line.length-1){
        const ex=line[k+1][0]-line[k][0],ey=line[k+1][1]-line[k][1];
        const dot=ex*f.along.x+ey*f.along.y;
        const turn=ex*f.along.y-ey*f.along.x;
        const limit=Math.min(1.3,L*1.8,Math.hypot(ex,ey)*1.8);
        delta=Math.min(limit,Math.max(-limit,turn/Math.max(.00001,Math.hypot(ex,ey)+dot)));
      }
      for(let i=previous?1:0;i<=n;i++){
        const u=L*i/n;
        const corner=(d,t)=>point(u+(i===n?d*delta:0),d,t);
        const path=[corner(-.014,-1),corner(-.014,.86),corner(.012,1.008),corner(.183,1.008),corner(.194,.91),corner(.194,-1)];
        if(previous)for(let j=0;j<5;j++){
          const mat=j===0?grey:j===1?granite:j===2?granite:j===3?joint:edge;
          quad(previous[j],path[j],path[j+1],previous[j+1],mat);
        }
        previous=path;
      }
      // Asphalt seam and cast gutter are broken at each real service drive.
      // The Richmond survey already owns the roadway, markings and
      // gutter south of its shared section. Clip both bands there,
      // including oblique segments with only one end inside the cut.
      const gutter=(a,b,h,m)=>{
        const q=(u,d)=>tarmac(p,u,d,h);
        outside([q(0,a),q(L,a),q(L,b),q(0,b)],m,[richmondCut]);
      };
      gutter(-.278,-.026,.004,patched);
      gutter(-.307,-.28,.005,tar);
      while(next<along+L){
        const s=next-along;
        if(s>.025 && s<L-.025){
          const q=point(s,.1,1.011);
          if(q.z>.173){
            atHeight((u,d)=>point(u,d,1.011),s-.008,s+.008,.013,.181,joint);
            let stop=.214;
            while(stop<5.2){
              const p0=p(s,stop+.12,0),k=fabric(p0.x,p0.y);
              if(!pavements.has(k))break;
              if(k==='slab' && stop>3.36)break;
              stop+=.246;
            }
            if(stop>.45)atHeight((u,d)=>pavementZ(p,u,d,.0037),s-.008,s+.008,.212,stop,joint);
          }
        }
        next+=1.62;
      }
      if(grating<along+L-.47){
        const d=grating-along;
        if(d>.48&&point(d,0,1).z>.183)grate(f,d);
        grating+=33.89;
      }else if(grating<along+L+.5)grating=along+L+2.1;
      along+=L;
    }
  }
}
export function paving(){
  cover();
  // The existing rounded offsets and the new lot boundary meet at a
  // raked joint. Keep its concealed bed slightly below both slab edges.
  for(const [stone,rings] of beds)plate(rings,stone?.186:.173,stone?granite:grey,false,.00000012,true);
  eastThresholds();
  kerbs();
  rampPlates();
  stripes();
}
