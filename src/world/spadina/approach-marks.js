// City of Toronto 2025 8 cm orthophoto 0-5, projected to the Chinatown
// frame. Fit the painted offsets to the modelled kerbs rather than moving
// the road against the existing ground-floor shops.
import { bounds, trim } from './road-ribbons.js';
import { emitQuad as quad, M } from '../../engine/geometry/context.js';
import { V } from '../../engine/geometry/math.js';
import { sectionAt } from '../../simulation/spadina.js';

const white = new M(0xe4e0d9, .13);
const cycle = new M(0x40836d, .0213);

// Only the north arm of Queen has this crossing. The incoming (southbound)
// half of Cameron has a stop line beyond the marked pedestrian path.
function cameron(road) {
  const point = (t,f) => {
    const [c,w] = sectionAt(road,t);
    return new V(c+w*f,t,.008);
  };
  function band(l,r,a,b) {
    quad(point(a,l),point(a,r),point(b,r),point(b,l),white);
  }
  const [,w] = sectionAt(road,-481.4);
  const n = Math.round(2*w/.88);
  for(let j=0;j<n;j++) band(2*(j+.27)/n-1,2*(j+.75)/n-1,-482.55,-480.26);
  band(-.92,-.04,-478.76,-478.41);
}

// The westbound green lead-in ends before the zebra. There is a dashed
// separator on its left and a brief uncoloured transition at the east end.
function richmond(road) {
  const pt = (x,d,z=.009) => {
    const [c,r]=sectionAt(road,x);
    return new V(x,c+r-d,z);
  };
  function strip(a,b,outer,inner,m=white,h=.009) {
    quad(pt(a,inner,h),pt(b,inner,h),pt(b,outer,h),pt(a,outer,h),m);
  }
  strip(18.18,42.72,.345,2.035,cycle);
  for (let x=18.18;x<42;x+=3) strip(x,x+1.46,2.045,2.155);
  for (let x=42.72;x<47.55;x+=.52)
    for (const d of [.345,2.035]) strip(x,x+.247,d,d+.11);
  // White paint follows the fall of the track, including the west arrows.
  for (const [x,z] of [[28.02,.014],[43.24,.009]]) {
    const at = (a,d) => pt(x+a,1.19+d,z);
    quad(at(0,.034),at(.83,.38),at(.83,-.38),at(0,-.034),white);
    strip(x+.83,x+2.22,1.114,1.266,white,z);
    const painted=[];
    const remember = points => painted.push(bounds(points.map(p=>[p.x,p.y])));
    for(const dx of [2.98,4.05]) {
      const rim = (a,r) => at(dx+1.36*r*Math.cos(a),.088-r*Math.sin(a));
      for(let i=0;i<16;i++) {
        const a=i*Math.PI/8, b=(i+1)*Math.PI/8;
        const pts=[rim(a,.177),rim(a,.253),rim(b,.253),rim(b,.177)];
        quad(...pts,white);
        remember(pts);
      }
    }
    // Clip the small joints at the rim and handlebar into one coat of paint.
    const stroke = (a,b,c,d) => {
      const k=.032/Math.hypot(c-a,d-b), u=(b-d)*k, w=(c-a)*k;
      const pts=[at(a+u,b+w),at(c+u,d+w),at(c-u,d-w),at(a-u,b-w)];
      trim(pts,painted,row=>quad(...row,white));
      remember(pts);
    };
    stroke(3.31,.05,3.21,-.32);
    stroke(3.2,-.34,3.43,-.34);
    stroke(3.33,-.19,3.62,-.19);
    stroke(3.33,-.13,3.51,.15);
    stroke(3.54,.15,3.69,-.3);
    stroke(3.56,.15,3.71,.08);
    stroke(3.56,-.345,3.79,-.345);
  }
}

// City 2025 ortho. Each crossing is on the approach shown in the
// photograph. The stripes stop at the sloping edges of that arm.
const southCrossings = new Map([
  ['Vanauley St',[[-483.15,-480.86,-479.9,-479.56,-.93,-.038]]],
  ['Brant St',[[-584.18,-581.85,-585.42,-585.11,.03,.924]]],
  ['Camden St',[[-216.27,-213.88,-213.12,-212.76,.03,.94]]],
  ['Richmond St W',[[-228.15,-225.83],[-216.23,-214.03,-213.31,-212.94,-.94,.51]]],
]);
function arm(road,l,h,stop,end,lo,hi) {
  const point=(t,f)=>{
    const [c,w]=sectionAt(road,t);
    return road.north?new V(c+w*f,t,.008):new V(t,c+w*f,.009);
  };
  const band=(a,b,u,v)=>{
    const q=[point(a,u),point(a,v),point(b,v),point(b,u)];
    quad(...(road.north?q:q.reverse()),white);
  };
  const n=Math.round(2*sectionAt(road,(l+h)/2)[1]/.89);
  for(let j=0;j<n;j++)band(l,h,2*(j+.29)/n-1,2*(j+.72)/n-1);
  if(stop!==undefined)band(stop,end,lo,hi);
}
export function approachMarks(road,a,b) {
  for(const row of southCrossings.get(road.name)??[])if(a<=row[0]&&row[0]<b)arm(road,...row);
  if (road.name==='Cameron St' && a<=-482.55 && b> -482.55) cameron(road);
  if (road.name==='Richmond St W' && a<=18.18 && b>18.18) richmond(road);
}
