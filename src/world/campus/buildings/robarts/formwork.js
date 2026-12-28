// Local coordinates of a Front: x along the pour, z up, d toward the street.
// The banding follows the stair cores around their returns. Ties, rebates,
// joint depths and weathering are inferred from the scale of the pours.
import { M } from '../../../../engine/geometry/context.js';
import { boardForm, exposedAggregate } from '../../../../engine/materials/masonry.js';
import { quad, rod } from '../../core/geometry.js';

const mixes = [0xb3aea6, 0xaca89f, 0xb8b3ab, 0xb7b2a7, 0xb1aca4, 0xb6b1a9].map(c => new M(c, boardForm));
const quartz = new M(0x98958e, exposedAggregate);
const shadow = new M(0x4c4b47, 0.17);
const seam = new M(0x6b6762, boardForm);
const lip = new M(0xc8c4ba, boardForm);
const bronze = new M(0x343434, 0.39);
const pewter = new M(0x7e807d, 0.56);
const wood = new M(0x865637, 0.0218);
const task = new M(0xffdfa4, 1.47);

function plug(f, x, z, d) {
  const a = f.at(x,z,d+0.001);
  rod(a, f.at(x,z,d+0.008), 0.034, seam, 7, 0.025);
  rod(f.at(x,z,d+0.008), f.at(x,z,d+0.011), 0.019, shadow, 7);
}

export function pours(f, a, b, z, top, depth = 0, pitch = 0.83, ties = false) {
  if (b - a < 0.042 || top - z < 0.115) return;
  const phase = Math.round(Math.abs(f.o.x * 5.7 + f.o.y * 3.6 + a * 13));
  const count = Math.max(1, Math.round((b-a) / 2.54));
  const bay = (b-a)/count;
  const edge = (lo, hi, back, front, m) =>
    quad(f.at(b,lo,back),f.at(a,lo,back),f.at(a,hi,front),f.at(b,hi,front),m);
  for (let k = Math.floor(z/pitch); k*pitch < top; k++) {
    const lo = Math.max(z, k*pitch), hi = Math.min(top, (k+1)*pitch);
    if (hi-lo < 0.084) continue;
    const d = depth + 0.018 + (k%3)*0.0015;
    // A V-shaped construction joint has a lit lower shoulder and an
    // undercut upper one. Vary adjacent batches without disturbing the bond.
    edge(lo, lo+0.017, depth+0.004, d, seam);
    edge(hi-0.026, hi-0.011, d, depth+0.003, lip);
    f.panel(a,b,hi-0.011,hi,depth+0.004,shadow);
    for (let j = 0; j < count; j++) {
      const l = a + j*bay, r = l+bay;
      const m = mixes[(phase + k*7 + j*11 + Math.floor(k/3) + mixes.length*4) % mixes.length];
      f.panel(l+0.002,r-0.002,lo+0.017,hi-0.026,d,m);
      if (j) f.panel(l-0.009,l+0.009,lo+0.017,hi-0.026,d+0.003,seam);
      if (!ties || bay < 0.51 || hi-lo < 0.54) continue;
      if (hi < 11) {
        for (const x of bay > 1.25 ? [l+0.22,r-0.22] : [(l+r)*0.5])
          plug(f,x,lo+pitch*0.48,d);
      } else if (bay > 1.12) {
        for (const x of [l+0.221,r-0.221])
          f.panel(x-0.021,x+0.021,lo+0.373,lo+0.417,d+0.008,seam);
      }
    }
  }
}

// Triangular diffusers hang well behind the glass. The bronze suspension,
// folding reflector and luminous underside remain separate from the panes.
export function pendant(f, x, z, d, radius) {
  const rim = (j, size, h) => {
    const a = (2*Math.PI*j)/3;
    return f.at(x + Math.sin(a)*size, z+h, d-Math.cos(a)*size);
  };
  rod(f.at(x,z,d), f.at(x,z-0.35,d),0.015,bronze,4);
  for (let j=0;j<3;j++) {
    const a = rim(j,radius,-0.62), b = rim(j+1,radius,-0.62);
    quad(a,b,rim(j+1,0.038,-0.31),rim(j,0.038,-0.31),task);
    rod(a,b,0.022,bronze,4);
  }
  const a = rim(0,radius,-0.616);
  quad(a,rim(2,radius,-0.616),rim(1,radius,-0.616),a,task);
}

export function readingBay(f, a, b, z, h, d, variant) {
  const span = b-a;
  if (span < 0.89) return;
  const x = (a+b)*0.5;
  // A deep folded sill, book rest, side carcasses and a separate rail.
  f.ledge(a+0.076,b-0.076,z+0.11,z+0.181,d-0.48,d-0.033,quartz);
  const low = z + (h-z)*0.267;
  f.ledge(a+0.073,b-0.073,low,low+0.078,d-0.931,d-0.242,wood);
  f.ledge(a+0.083,b-0.082,low+0.077,low+0.132,d-0.302,d-0.246,bronze);
  for (const t of [a+0.18,b-0.18]) {
    f.ledge(t-0.032,t+0.032,z+0.177,low,d-0.891,d-0.424,bronze);
    f.ledge(t-0.043,t+0.043,low+0.075,low+0.336,d-0.62,d-0.511,pewter);
  }
  if (variant%3 !== 0) {
    const dx = (variant%2 ? 1 : -1)*Math.min(0.47,span*0.21);
    for (let k=0;k<3;k++) {
      const q = low + 0.079 + 0.048*k;
      f.ledge(x+dx-0.16+0.013*k,x+dx+0.151,q,q+0.047,d-0.835,d-0.549,k===1 ? wood : bronze);
      f.panel(x+dx-0.149,x+dx+0.142,q+0.009,q+0.038,d-0.546,lip);
    }
  }
  pendant(f,x,h-0.101,d-0.68,Math.min(span*0.27,0.38));
}

export function bronzeWindow(f, a, b, z, h, plane, divisions, frame) {
  if (b-a < 0.3 || h-z < 0.58) return;
  const span = (b-a)/divisions;
  for (let i=0; i<=divisions; i++) {
    const x=a+i*span;
    const l=Math.max(a,x-0.025), r=Math.min(b,x+0.025);
    f.ledge(l,r,z+0.084,h-0.087,plane+0.106,plane+0.142,frame);
    f.panel(l,r,z+0.086,z+0.196,plane+0.147,pewter);
    for (const t of i===0 ? [1] : i===divisions ? [-1] : [-1,1]) {
      const c=x+0.046*t;
      f.panel(c-0.009,c+0.009,z+0.087,h-0.087,plane+0.019,shadow);
    }
  }
  f.ledge(a,b,z+0.013,z+0.073,plane+0.105,plane+0.176,bronze);
  for (let i=0; i<divisions; i++) {
    const x=a+(i+0.5)*span;
    f.panel(x-0.048,x+0.048,z+0.029,z+0.049,plane+0.18,shadow);
    if (z < 5 && span>0.54) {
      for (const s of [-1,1]) {
        const u = x+s*span*0.332;
        f.ledge(u-0.019,u+0.019,h-0.123,h-0.061,plane+0.113,plane+0.129,pewter);
      }
    }
  }
}
