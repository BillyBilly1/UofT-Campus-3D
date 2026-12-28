// A station lies on an actual surveyed elevation. Static masonry, glass, slab
// edges and room depths stay in their city tiles. Only fittings reproduced by
// the fabricator (a mullion assembly, handrail, etc.) are instanced.
import {
  B, M, v, X, Y, Z, span, face, panel, plate, perimeter, ash, zinc, iron, lead, slate,
  glazing, rod, oak, cream, chalk, pair, grille, charcoal, lamp,
} from '../../axis-north/fabric.js';
import { prototype } from '../../botany.js';
import { Tree } from '../../../landscape/grove.js';

const instances = new Map();
export function startEast() {
  instances.clear();
}
export function assemble(grove) {
  for (const [draw, placements] of instances) {
    const id = prototype(grove, draw);
    for (const [p, a, w, h, distance] of placements) grove.placements.push(new Tree(id, p, a, w, h, distance));
  }
  instances.clear();
}
export function elevation(a, b, build) {
  span(a, b, (w) => {
    const ca = (b[0] - a[0]) / w, sa = (b[1] - a[1]) / w, angle = Math.atan2(sa, ca);
    const fit = (draw, x, y, z, sx = 1, sz = 1, distance = 64) => {
      let bank = instances.get(draw);
      if (!bank) instances.set(draw, (bank = []));
      bank.push([v(a[0] + x * ca - y * sa, a[1] + x * sa + y * ca, z), angle, sx, sz, distance]);
    };
    build(w, fit);
  });
}
export function elevations(p, build) {
  p.forEach((a, i) => elevation(a, p[(i + 1) % p.length], (w, fit) => build(w, i, fit)));
}
export const levels = (a, b, n) => Array.from({length:n+1}, (_, i) => a + (b - a) * i / n);
export const silver = new M(0xb7b5ad, 0.45), tar = new M(0x555252, 0.0219);
export const room = new M(0x4f4b48, 0.37916), study = new M(0x4d5256, 0.37928);
export const living = new M(0x68574a, 0.37942), smoke = new M(0xbdd0ce, -8);
const darkSeal = new M(0x262e32, 0.3), reveal = new M(0x675e5b, 0.0214);
const soffit = new M(0xb0a99d, 0.0214), pane = glazing(-7);

// Operable leaves, transoms and sill tracks. Reference opening is 2 m square.
// The broad section survives the distance switch. The returns, seals, beading
// and inclined sill flashing are deployed near the viewer.
export function sash(cuts, metal, bars = [], vent) {
  return (fine) => {
    const run = [0, ...cuts, 1];
    for (const t of run) {
      const x = 2*t, d = t === 0 || t === 1 ? 0.042 : 0.029;
      panel(x-d, x+d, -0.046, 0, 2, metal);
      if (fine) {
        for (const s of pair)
          face(v(x+s*d, -0.046, 0), Y.scale(0.07), Z.scale(2), metal);
        panel(x-d-0.01, x+d+0.01, -0.009, 0, 2, darkSeal);
      }
    }
    for (const f of [0.014,...bars,0.986]) {
      const z = f*2;
      panel(0,2,-0.055,z-0.031,z+0.031,metal);
      if (fine) face(v(0,-0.055,z+0.03),X.scale(2),Y.scale(0.08),metal);
    }
    if (!fine) return;
    B(-0.026,-0.117,-0.034,2.026,0.039,0.022,metal);
    panel(-0.026,2.026,-0.119,-0.043,-0.024,darkSeal);
    if (!vent) return;
    const [i, bot, top] = vent, a = 2*run[i]+0.041, b = 2*run[i+1]-0.041;
    for (const x of [a,b]) B(x-0.012,-0.062,bot*2,x+0.012,-0.034,top*2,metal);
    for (const z of [bot*2,top*2]) B(a,-0.064,z-0.014,b,-0.034,z+0.014,metal);
    B(b-0.056,-0.086,bot+top-0.055,b-0.041,-0.032,bot+top+0.058,darkSeal);
  };
}
export function handrail(posts, metal) {
  // Reference rail is 4 m long. Baluster count follows the slab, not distance.
  return (fine) => {
    panel(0,4,-0.026,1.018,1.08,metal);
    for (let i=0; i<=posts; i++) {
      const x = 4*i/posts;
      panel(x-0.022,x+0.022,-0.024,0,1.035,metal);
      if (fine) {
        B(x-0.021,-0.021,0,x+0.021,0.037,1.03,metal);
        B(x-0.071,-0.051,0,x+0.071,0.071,0.065,metal);
      }
    }
    if (fine) {
      B(-0.01,-0.026,1.019,4.01,0.052,1.078,metal);
      B(0,-0.022,0.085,4,0.04,0.119,metal);
    }
  };
}
export function guard(fit, rail, a, b, y, z, glass = smoke) {
  panel(a,b,y+0.012,z+0.096,z+1.046,glass);
  fit(rail,a,y,z,(b-a)/4);
}
export function jamb(x, depth, bottom, top, m, side = 1, y = 0) {
  if (depth <= 0) return;
  const d = Y.scale(depth), h = Z.scale(top-bottom);
  face(v(x,y,bottom),side>0 ? d:h,side>0 ? h:d,m);
}
export function roomLight(fit, a, b, z, t, section, y = 0) {
  const {frame, back=room, glass=pane, set=0.19, depth=1.45, trim=reveal, blind=0} = section;
  panel(a,b,y+depth,z,t,back);
  // At a glazed corner the neighbouring pane closes this room.
  if(!section.openLeft)jamb(a,depth,z,t,trim,1,y);
  if(!section.openRight)jamb(b,depth,z,t,trim,-1,y);
  face(v(a,y,z),X.scale(b-a),Y.scale(depth),ash);
  face(v(a,y,t),Y.scale(depth),X.scale(b-a),reveal);
  if (blind > 0) {
    panel(a+0.04,b-0.04,y+set+0.29,t-blind,t,soffit);
    panel(a+0.04,b-0.04,y+set+0.275,t-blind,t-blind+0.034,zinc);
  }
  // The depth limit keeps the fittings inside their measured bay even
  // in a very broad solarium or a shallow curved section.
  if(section.contents && b-a>0.631){
    const size=Math.min((b-a)*.5,(depth-set-.103)/1.291,1.522);
    if(size>.18)fit(section.contents,(a+b)/2,y+set+.037,z,size,(t-z)*.5,section.contentsRange);
  }
  panel(a,b,y+set,z,t,glass);
  fit(frame,a,y+set,z,(b-a)/2,(t-z)/2,section.frameRange);
}
// A pier-to-pier stack is a component within one elevation. Its two jambs
// span storeys. Floor-to-floor edges and sill heights belong to the address.
export function openings(fit, a, b, floors, section, y = 0) {
  const {wall, edge=0.2, sill=0.56, head=0.32, stool} = section;
  const l = a+edge, r = b-edge, z = floors[0], h = floors.at(-1);
  panel(a,l,y,z,h,wall);
  panel(r,b,y,z,h,wall);
  for (let j=1; j<floors.length; j++) {
    const n = floors[j-1]+sill, t = floors[j]-head;
    panel(l,r,y,j===1?z:floors[j-1]-head,n,wall);
    roomLight(fit,l,r,n,t,section,y);
    if (stool) {
      panel(l-0.032,r+0.032,y-0.081,n-0.11,n,stool);
      face(v(l-0.032,y-0.081,n),X.scale(r-l+0.064),Y.scale(0.146),stool);
    }
  }
  panel(l,r,y,h-head,h,wall);
}
export function balcony(fit, a, b, floors, section) {
  const {rear = 1.28, nose = -0.46, slab = chalk, rail, glassRail=smoke, metal = iron, edge=0.152, wall} = section;
  const l = a+edge, r = b-edge, lo = floors[0], hi = floors.at(-1);
  for (const x of [a,r]) {
    panel(x,x+edge,0,lo,hi,wall);
    jamb(x===a?l:r,rear,lo,hi,wall,x===a?1:-1);
  }
  openings(fit,l,r,floors,section,rear);
  for (let i=0; i<floors.length-1; i++) {
    const z = floors[i]+0.087;
    B(l-0.03,nose,z-0.19,r+0.03,rear+0.04,z,slab);
    panel(l-0.031,r+0.031,nose-0.009,z-0.187,z-0.15,ash);
    guard(fit,rail,l,r,nose+0.054,z,glassRail);
    if (nose < -0.16) for (const x of [l,r]) {
      face(v(x,nose+0.054,z+0.09),Y.scale(0.021-nose),Z.scale(0.945),glassRail);
      B(x-0.028,nose+0.044,z+1.021,x+0.028,0.084,z+1.08,metal);
    }
  }
  B(l,nose,hi-0.22,r,rear+0.05,hi,slab);
}
export function coping(p, z, wall, roof=tar, high=0.35) {
  plate(p,z,roof);
  perimeter(p,(w)=>{
    B(-0.051,-0.041,z-0.076,w+0.051,0.174,z+high,wall);
    B(-0.066,-0.061,z+high,w+0.066,0.199,z+high+0.078,zinc);
  });
}
export function housing(p, z, h, wall, vents = []) {
  perimeter(p,(w,i)=>{
    panel(0,w,0,z,h,wall);
    if (vents.includes(i)) {
      const n = Math.ceil(w / 4);
      for (let j = 0; j<n; j++)
        grille(0.37+w*j/n, w*(j+1)/n-0.37, -0.127, z+0.36, h-0.39, lead);
    }
    for (let x=1.51; x<w; x+=1.51) panel(x-0.014,x+0.014,-0.007,z+0.025,h-0.02,ash);
  });
  coping(p,h,wall,soffit,0.173);
}
// Centrifugal discharge on the two open mechanical terraces.
export function exhaust(x,y,z,r,h,m=zinc) {
  rod(v(x,y,z),v(x,y,z+h),r,m,12);
  rod(v(x,y,z+h),v(x,y,z+h+0.085),r*1.17,lead,12);
  rod(v(x,y,z+h+0.085),v(x,y,z+h+0.127),r*0.82,charcoal,12);
}
export function cooler(x,y,z,w,d,h,n) {
  B(x,y,z,x+w,y+d,z+h,ash);
  for (const u of [x,x+w]) for (const t of [y,y+d]) B(u-0.061,t-0.061,z,u+0.061,t+0.061,z+h+0.066,zinc);
  for (let a=0.15; a<h-0.13; a+=0.21) {
    panel(x+0.091,x+w-0.091,y-0.012,z+a,z+a+0.093,iron);
    for (const u of [x-0.012,x+w+0.012]) face(v(u,y,z+a),Y.scale(d),Z.scale(0.096),slate);
  }
  const radius = Math.min(w,d/n) * 0.411;
  for (let i=0; i<n; i++) {
    const cx=x+w/2, cy=y+d*(i+0.5)/n, top=z+h+0.133;
    exhaust(cx,cy,z+h,radius,0.034);
    rod(v(cx,cy,top),v(cx,cy,top+0.1),radius*0.19,zinc,12);
    for (let j=0; j<9; j++) {
      const a = Math.PI*2*j/9;
      rod(v(cx,cy,top+0.12),v(cx+Math.cos(a)*radius,cy+Math.sin(a)*radius,top+0.11),0.019,zinc,4);
    }
  }
}
