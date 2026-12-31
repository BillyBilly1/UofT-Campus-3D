import {surfaceCuts} from '../streets/surface-cuts.js';
// Toronto 2025 8 cm orthophoto. Peter meets Queen west of the Soho
// crossing. The east arm of Richmond bends away from the QRC facade.
// Signals use the same phase materials as nearby intersections.
import {block, group} from '../../../engine/geometry/context.js';
import {mast} from '../../campus/streets/axis/fixtures.js';
import {southRoads,sectionAt} from '../../../simulation/spadina.js';
import {M,X,Y,v,quad,rod,pole,iron,zinc} from './kit.js';
const white=new M(0xe8e2d7,.114), yellow=new M(0xe5b54b,.109),
  cycle=new M(0x437f54,.0213), steel=new M(0x44484b,.414);
function head(x,y,dir,s,text,t){
  mast(x,y,dir,s,text,t>0,t);
  block(x-.146,y-.146,x+.146,y+.146);
}
function bike(mark,x,y){
  const p=(u,t)=>[x+u,y+t];
  for(const e of [-.462,.462])for(let j=0;j<12;j++){
    const rim=i=>p(.209*Math.sin(i*Math.PI/6),e+.205*Math.cos(i*Math.PI/6));
    mark(rim(j),rim(j+1),.051,white,.018);
  }
  const stem=p(.134,-.129),crank=p(-.141,-.029);
  for(const [a,b] of [[p(0,-.462),stem],[p(0,-.462),crank],[crank,stem],[crank,p(.119,.236)],
    [p(.119,.236),stem],[p(.192,.161),p(0,.462)],[p(.192,.161),p(.191,.313)],[p(.196,-.24),p(.196,-.041)]])
    mark(a,b,.05,white,.019);
}
export function peterWalk(){
  // A symbol, arrow or lane boundary is the union of its brush strokes.
  // Keep distinct paint heights on top of the original green waiting box.
  const layers=new Map();
  function mark(p,q,w,m,h=.012){
    const dx=q[0]-p[0],dy=q[1]-p[1],r=.5*w/Math.hypot(dx,dy);
    const at=(a,s)=>v(a[0]+s*dy*r,a[1]-s*dx*r,h);
    if(!layers.has(h)) layers.set(h,surfaceCuts());
    layers.get(h)([at(p,1),at(q,1),at(q,-1),at(p,-1)],m);
  }
  group('皇后西街和彼得街 · Queen West and Peter Street');
  // Narrow strip between the Queen slab and the measured angle of the
  // storefront. Leave the splayed doorway, its lip and reveal visible.
  const stone=new M(0xaea69e,.0214);
  for (const [l,r] of [[233.798,235.694],[235.701,237.174],[237.181,238.968],[238.975,240.771],[240.778,242.239],[242.246,244.217],[244.224,246.618],[246.625,248.681],[248.688,250.66],[250.667,252.55]]){
    const at=(x,back)=>v(x,back?-501.074-(Math.min(x,242.23)-234.619)*.0127:-500.909,.144);
    quad(at(l,1),at(r,1),at(r,0),at(l,0),stone);
  }
  // The marked refuge and crosswalks stop on the inside of each curb.
  head(217.006,-499.289,Y,1,'PETER ST',0);
  head(232.201,-480.54,Y.scale(-1),1,'SOHO ST',0);
  head(215.463,-481.015,X,1,'QUEEN ST W',.1);
  head(237.946,-481.143,X.scale(-1),-1,'QUEEN ST W',.1);
  for(let j=0;j<13;j++){
    const x=218.527+j*.883;
    mark([x,-500.61],[x,-497.575],.415,white);
  }
  for(let j=0;j<7;j++){
    const x=240.941+j*.852;
    mark([x,-481.902],[x,-478.73],.408,white);
  }
  for(const x of [213.74,216.819,230.943,233.968]){
    mark([x,-496.515],[x,-493.811],.176,white);
    mark([x,-485.498],[x,-482.769],.176,white);
  }
  mark([225.672,-505.463],[225.81,-500.972],5.391,cycle,.009);
  mark([227.464,-507.151],[227.528,-505.431],1.788,cycle,.009);
  bike(mark,226.667,-503.276);
  mark([224.186,-505.514],[229.62,-505.514],.384,white);
  mark([224.231,-507.263],[229.62,-507.263],.213,white);
  const road=southRoads.find(r=>r.name==='Peter St');
  const pt=(y,d)=>[sectionAt(road,y)[0]+d,y];
  for(let i=1;i<road.points.length;i++){
    const lo=Math.max(-584.37,road.points[i-1][0]),hi=Math.min(-502.25,road.points[i][0]);
    if(hi<=lo)continue;
    mark(pt(lo,-.142),pt(hi,-.142),.108,yellow);
    for(const u of [-4.172,4.079])mark(pt(lo,u),pt(hi,u),.133,white);
  }
  for(const y of [-515.101,-547.83,-577.07]){
    bike(mark,pt(y,4.957)[0],y);
    for(const s of [-1,1]){
      const [x]=pt(y+1.348,s*4.967);
      mark([x,y+.934],[x,y+2.03],.119,white);
      for(const k of [-1,1])mark([x,y+1.495+s*.535],[x+k*.352,y+1.449],.115,white);
    }
  }
  group('彼得街和里士满西街 · Peter Street at Richmond West');
  head(216.336,-590.098,X,1,'RICHMOND ST W',.1);
  head(232.13,-586.483,Y.scale(-1),1,'PETER ST',0);
  head(216.191,-604.18,Y,-1,'PETER ST',0);
  // City of Toronto 2025 ortho, north arm. Ten broad bars run nearly
  // parallel to Peter. Their ends follow the skew of Richmond. The
  // first bar clears the inside face of the west kerb at x=217.60.
  for(let j=0;j<10;j++){
    const x=217.973+j*1.211, y=-591.436+j*.451;
    mark([x,y],[x+.021,y+3.107],.588,white);
  }
  for(let j=0;j<11;j++){
    const y=-601.912+j*.891;
    mark([213.703,y],[216.664,y],.424,white);
    mark([231.367,y+2.531],[234.235,y+3.61],.431,white);
  }
  // Three paired westbound cycle chevrons on the far side of the
  // crossing. Keep their tips clear of both the zebra and lane lines.
  for(let i=0;i<3;i++)for(let j=0;j<2;j++){
    const x=218.073+i*3.963+j*.68, y=-592.801+i*.987+j*.147;
    mark([x,y],[x+.721,y+.702],.143,white);
    mark([x,y],[x+1.101,y-.307],.143,white);
  }
  for(const [s,y] of [[-1,-510.716],[1,-533.289],[-1,-555.628],[1,-571.16]]){
    const [x]=pt(y,s*6.918);
    pole(x,y,.13,7.913,.086,zinc,9);
    pole(x,y,.145,.606,.163,steel,9);
    rod(v(x,y,6.268),v(x-s*1.294,y,6.932),.044,zinc,6);
    rod(v(x,y,6.932),v(x-s*1.692,y,6.932),.06,zinc,7);
    rod(v(x-s*1.531,y,6.896),v(x-s*2.236,y,6.896),.143,iron,8,.095);
    block(x-.163,y-.163,x+.163,y+.163);
  }
}
