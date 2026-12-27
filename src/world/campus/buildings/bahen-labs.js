// BA, 138719. See the four orientation studies on p. 7 of the Waterloo
// case study. A survey Front runs leftward when seen from outdoors.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { quad, rod } from '../core/geometry.js';
import { reveal, aluminium, bronze } from './reveals.js';
import { glazing, upperPane } from './interiors.js';

const brick = new M(0xd1c9ac, 0.0215),
  concrete = new M(0xc3bca9, 0.0214),
  shade = new M(0x897f71, 0.0214),
  pale = new M(0xdfd9ca, 0.0214),
  seam = new M(0x766d5f, 0.0215),
  blade = new M(0xabb6b2, 0.467),
  steel = new M(0x626d71, 0.395),
  clear = glazing(upperPane),
  blind = new M(0xb5ab99, 0.0218),
  light = new M(0xffedd1, 1.37),
  birch = new M(0xb98b61, 0.0218);

function capping(f, w, h) {
  f.ledge(0, w, h - 0.14, h + 0.23, -0.252, 0.065, pale);
  const a = f.at(0,h-0.09,-0.249), b = f.at(w,h-0.09,-0.249);
  quad(a,b,b.add(Z.scale(0.343)),a.add(Z.scale(0.343)),concrete);
  f.ledge(0, w, h + 0.216, h + 0.309, -0.284, 0.114, aluminium);
}

// Tall windows occupy the recessed 2.6 m bays. The 6.4 m projections
// carry a narrow clerestory on the same upper datum, with a brick apron.
export function northLabs(f, base, h) {
  const w = f.width;
  const tall = w < 3.1;
  const a = tall ? 0.244 : 0.125, b = w - a;
  let last = base;
  for (let level = 0; level < 8; level++) {
    const high = 4.157 + 4.13 * level;
    const low = Math.max(base,high - (tall ? 1.633 : 0.664));
    if (low > high - 0.11) continue;
    f.panel(0,w,last,low,0,brick);
    f.panel(0,a,low,high,0,brick);
    f.panel(b,w,low,high,0,brick);
    reveal(f,a,b,low,high, {
      frame: steel, depth: 1.911, divisions: tall ? 2 : Math.max(2,Math.round(w/2)),
      plane: -0.228, tint: 0x414e55, sill: false,
    });
    f.ledge(a-0.036,b+0.036,low-0.081,low+0.02,-0.276,0.094,concrete);
    f.ledge(a,b,high-0.061,high+0.095,-0.251,0.038,pale);
    if (low > last + 0.35) f.panel(0,w,low-0.201,low-0.175,0.011,seam);
    if (tall && level%3 === 1) f.ledge(a+0.19,b-0.19,high-0.246,high-0.198,-1.59,-1.389,light);
    last = high;
  }
  f.panel(0,w,last,h,0,brick);
  for (const z of [33.962,37.768]) f.ledge(0,w,z,z+0.105,-0.016,0.131,concrete);
  capping(f,w,h);
}

// Southern façade above the recessed double-height entrance. The complete
// bank sits forward of the glass with a maintenance gap at the columns.
export function sunScreen(f,h) {
  const w = f.width, bays = 9, pitch = w/bays;
  let last = 7.38;
  for (let j = 0; j < 6; j++) {
    const low = 8.702 + 4.14*j, high = low + 3.316;
    f.panel(0,w,last,low,0,pale);
    f.ledge(0,w,low-0.222,low,-0.304,0.296,concrete);
    reveal(f,0,w,low,high, {
      divisions: 2*bays, plane: -0.117, depth: 3.416,
      transom: 0.708, frame: steel, tint: 0x3d474a, blind:false,
    });
    f.panel(0,w,low,low+0.618,-0.233,new M(0x749096,0.335));
    for (let i = 0; i < bays; i++) {
      const x = pitch*i, y = x+pitch;
      f.ledge(x+0.051,x+0.119,low,high,-0.162,0.027,aluminium);
      if ((j+i)%3 === 0)
        f.panel(x+0.161,y-0.138,high-0.96-((i+j)%4)*0.41,high,-0.46,blind);
      if ((i+2*j)%5 !== 2) f.ledge(x+0.24,y-0.24,low+0.622,low+0.696,-1.69,-0.859,birch);
      if ((i+j)%2 === 0) f.ledge(x+0.255,y-0.249,high-0.303,high-0.241,-2.732,-2.45,light);
      f.ledge(x-0.057,x+0.057,low-0.82,high+0.056,0.056,0.919,aluminium);
      for (const end of [low+0.12,high-0.203])
        f.ledge(x-0.089,x+0.092,end,end+0.116,-0.176,0.982,steel);
    }
    // Long sloped fins run between continuous vertical blades. A rolled
    // silver nose and a darker underside distinguish the sunlit section.
    for (let k=0;k<7;k++) {
      const z = low+0.496+k*0.464;
      const a = f.at(0,z,0.927), b=f.at(0,z+0.112,0.336), d=f.u.scale(w);
      const down = Z.scale(0.039);
      quad(a,b,b.add(d),a.add(d),blade);
      quad(a.sub(down),a.add(d).sub(down),b.add(d).sub(down),b.sub(down),steel);
      rod(a,a.add(d),0.035,aluminium,5);
    }
    last = high;
  }
  f.ledge(w-0.064,w,last-6*4.14+0.13,last+0.052,0.032,0.915,aluminium);
  for (let i=0;i<=bays;i+=2) {
    const x = pitch*i;
    f.ledge(Math.max(0,x-0.127),x+0.129,7.422,last+0.083,-0.213,0.501,concrete);
  }
  f.panel(0,w,last,h,0,brick);
  f.ledge(0,w,last,last+0.179,-0.315,0.754,concrete);
  capping(f,w,h);
}

// Curved gallery. Recessed rows share radial endpoints, so there is no
// daylight at the joints between the short survey chords of the cylinder.
export function drum(f,i,h) {
  const w = f.width;
  if (i < 14 || (i >= 22 && i < 25)) {
    f.panel(0,w,7.38,h,0,pale);
    capping(f,w,h);
    return;
  }
  const radial = (x,z,t) => {
    const p = f.at(x,z);
    return p.add(new V(391.379-p.x,-307.414-p.y,0).unit().scale(t));
  };
  const sheet = (s,e,t,mat) =>
    quad(radial(w,s,t),radial(0,s,t),radial(0,e,t),radial(w,e,t),mat);
  const rim = (z,t,end,mat) =>
    quad(radial(w,z,t),radial(0,z,t),radial(0,z,end),radial(w,z,end),mat);
  const slot = i<22;
  let z = 7.38;
  for (let j=0;j<6;j++) {
    const lo=9.23+j*4.14-(slot?0.85:0), hi=lo+(slot?3.63:1.67);
    sheet(z,lo,0,pale);
    if (j>0) sheet(z+0.217,z+0.235,-0.009,shade);
    rim(lo,0,1.947,concrete);
    rim(hi,1.947,0,concrete);
    sheet(lo,hi,1.946,new M(j%3?0x425058:0x655c4a,0.21));
    sheet(lo,hi,0.14,clear);
    for(const t of [lo,hi-0.073]) sheet(t,t+0.074,0.057,aluminium);
    if (i%3===1 || [14,25,46].includes(i)) {
      const d=radial(0,lo,0.077), u=radial(0,hi,0.077);
      rod(d,u,0.049,steel,5);
    }
    if (slot) sheet(lo+1.14,lo+1.22,0.078,bronze);
    if ((Math.floor(i/3)+j)%5===0) sheet(hi-0.521,hi,0.531,blind);
    if (i%6<3) rim(hi-0.18,1.63,1.38,light);
    if ([14,21,25,46].includes(i)) {
      const x=i===14||i===25 ? 0 : w;
      quad(radial(x,lo,0),radial(x,hi,0),radial(x,hi,1.96),radial(x,lo,1.96),shade);
    }
    z=hi;
  }
  sheet(z,h,0,pale);
  for (const t of [h-3.26,h-2.97,h-2.701]) {
    sheet(t,t+0.043,-0.013,seam);
    rim(t+0.043,-0.026,0,concrete);
  }
  rim(h-0.076,-0.072,0.32,aluminium);
  sheet(h-0.076,h+0.194,-0.072,aluminium);
  rim(h+0.194,-0.072,0.32,aluminium);
  sheet(h+0.194,h-0.02,0.32,concrete);
}
