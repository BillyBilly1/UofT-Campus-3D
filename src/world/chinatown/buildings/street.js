import {aroundPit} from '../downtown/lumb-level.js';
import {laneMouth,laneRise} from '../../../simulation/chinatown/service.js';
import { V } from '../../../engine/geometry/math.js';
import { emitQuad } from '../../../engine/geometry/context.js';
import {harmonyCut} from '../../../simulation/harmony-well.js';
const [[left478,nose478],,[right478,back478]]=harmonyCut;
// Clip the bulk substrate and the rear apron as well as the top paving.
function filled(l,b,z,r,t,h,m){
  aroundPit((a,c,u,v)=>B(a,c,z,u,v,h,m))(l,b,r,t);
}
function apron(l,r,b,t,z,h,m) {
  if(l>=160&&Math.min(b,t)<-16)return filled(l,b,z,r,t,h,m);
  if(t<=nose478||b>=back478||l>=right478||r<=left478)return B(l,b,z,r,t,h,m);
  const a=Math.max(l,left478),c=Math.min(r,right478);
  if(l<a)B(l,b,z,a,t,h,m);
  if(c<r)B(c,b,z,r,t,h,m);
  if(b<nose478)B(a,b,z,c,nose478,h,m);
  if(t>back478)B(a,back478,z,c,t,h,m);
}
import {
  streetBase,
  Random,
  corner,
  curb as _curb,
  sidewalk as _sidewalk,
  fittings,
  crackFill,
  crossing,
} from '../streets/paving.js';
import { scene, group, M, rnd, choose } from '../../../engine/geometry/context.js';
import { B as solid, tile } from '../core/geometry.js';
import {yardCover} from '../spadina-south/yard-cover.js';

// East of the old Dundas limit (Campus x=370.17), the sidewalk,
// bulk backing and rear apron met the new Beverley carriageway and
// its laneways. Preserve the original pours, joints and random stream.
function B(l,b,z,r,t,h,m) {
  if(!scene.currentCity?.joined || r<=218)return solid(l,b,z,r,t,h,m);
  return yardCover(l,Math.min(b,t),z,r,Math.max(b,t),h,m,'through');
}
import { depth, span } from '../../../simulation/chinatown/scene.js';

export function dundasServiceApron() {
  const [l,r]=laneMouth;
  const at=(x,y)=>new V(x,y,laneRise(x,y));
  const xs=[l,l+.62,l+1.64,l+3.28,l+4.92,r-.62,r];
  const ys=[1.02,1.253,2.921,4.65];
  for(let i=1;i<xs.length;i++)for(let j=1;j<ys.length;j++){
    const a=xs[i-1],b=xs[i],u=ys[j-1],v=ys[j];
    const stone = new M(j===1 ? 0xa89f96 : (i+j)%2 ? 0xb8afa5 : 0xb3aba3,.0214);
    emitQuad(at(a,u),at(b,u),at(b,v),at(a,v),stone);
    if (j===1) emitQuad(new V(a,u,-.012),new V(b,u,-.012),at(b,u),at(a,u),stone);
  }
}

export function street() {
  streetBase();
  let r = new Random((scene.currentCity.detail.seed + 972) >>> 0);
  group('02 Paving / curbs and sidewalks');
  for (let s of [1, -1]) {
    let y = s > 0 ? 1.02 : -12;
    for (let p of [
      [-125, -21],
      [11.8, 146],
      [160.5, 348],
    ]) {
      let n = Math.trunc(Math.round((p[1] - p[0]) / 1.64));
      let w = (p[1] - p[0]) / n;
      let central = p[0] > 10 && p[0] < 15;
      const east = p[0] === 160.5;
      // Fit the first two pours to the circular Huron return. Keep the
      // other joints where they were, including the saw cut at the seam.
      if (east) {
        corner(p[0], y, 1, s);
        B(p[0], y + depth * s, -0.009, p[0] + span, y + 14 * s, 0.127, new M(0x5e5954));
        filled(p[0] + span, y + 0.056 * s, -0.009, p[1], y + 14 * s, 0.127, new M(0x5e5954));
      } else if (central) {
        for (let dir of [-1, 1]) {
          let x = dir > 0 ? p[0] : p[1];
          B(x, y + depth * s, -0.009, x + 2 * w * dir, y + 14 * s, 0.127, new M(0x5e5954));
          corner(x, y, dir, Math.trunc(s));
        }
        const fill=new M(0x5e5954);
        if (s>0) {
          const [l,h]=laneMouth;
          apron(p[0]+2*w,l,y+.056,y+14,-.009,.127,fill);
          apron(h,p[1]-2*w,y+.056,y+14,-.009,.127,fill);
          apron(l,h,4.65,y+14,-.009,.127,fill);
          dundasServiceApron();
        } else apron(p[0]+2*w,p[1]-2*w,y+.056*s,y+14*s,-.009,.127,fill);
      } else {
        B(p[0], y + 0.056 * s, -0.009, p[1], y + 14 * s, 0.127, new M(0x5e5954));
      }
      for (let i = 0; i < n; i++) {
        let a = p[0] + i * w,
          b = a + w - 0.012;
        if (east && i === 2) a = p[0] + span;
        let ramp = (central && (i < 2 || i >= n - 2)) || (east && i < 2);
        if (central && !ramp) {
          // Consume the same wear/chip stream to keep the next surveyed
          // slab unchanged, discarding only these four vehicle bays.
          const first=scene.v.length;
          _curb(r, a, b, y, Math.trunc(s));
          if (s>0 && i>=28 && i<32) scene.v.length=first;
        }
        if (!central && !ramp) {
          B(a, y, 0.025, b, y + s * 0.234, 0.145, tile('curb', 2.35));
        }
        for (let j = 0; j < 3; j++) {
          let z = 0.144 + rnd(0, 0.002);
          let tint = choose([0xf7f7f5, 0xf5f5f4, 0xf4f4f3, 0xf2f2f1]);
          if (ramp && j < 2) {
            continue;
          }
          let ya = y + s * (0.245 + 1.67 * j),
            yb = y + s * (1.901 + 1.67 * j);
          if(central && s>0 && j===2 && a<right478 && b>left478){
            // Row 2 is a plain instanced slab. Keep its full joint gap
            // and trim only the part over the descending flight.
            apron(a,b,ya,yb,.126,z,tile('sidewalk',1.91,tint));
          } else if (central) {
            const first=scene.v.length, count=scene.currentCity.places.length;
            _sidewalk(r, a, Math.min(ya, yb), z, tint, Math.trunc(s), j);
            if (s>0 && i>=28 && i<32 && j<2) {
              scene.v.length=first;
              scene.currentCity.places.length=count;
            }
          } else {
            filled(a, ya, 0.126, b, yb, z, tile('sidewalk', 1.91, tint));
          }
        }
      }
      apron(p[0],p[1],y+s*5.23,y+s*24,.02,.14,tile('grit',3.2));
    }
  }
  fittings();
  crackFill();
  crossing();
}
