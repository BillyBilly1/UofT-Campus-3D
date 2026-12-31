// VID_20260517_153844_001 106/113/119/127/134s and VID_20260514_213407_005 122/131s.
// The two bays behind the hedge are lit concrete recesses. No pool glazing.
// Keep the accessible middle in the existing datum and step only the returns.
import {
  M,
  rod,
  quad,
  tri,
  lit,
  paint,
  stone,
  ink,
  zinc,
  iron,
  pewter,
  oak,
  glazing,
} from '../../spadina-link/detail.js';

import { boardForm, exposedAggregate } from '../../../../engine/materials/masonry.js';
import { sign } from '../robarts/cast.js';
import { doors } from './athletics-rooms.js';
const rough = new M(0xa79e92, exposedAggregate),
  warm = new M(0xbdb29e, boardForm),
  deep = new M(0x82756c, boardForm),
  soffit = new M(0x63302c, 0.343),
  grit = new M(0xb9b1a2, exposedAggregate),
  leaf = new M(0x446028, 0.0217),
  seal = new M(0x292627, 0.146),
  silver = new M(0xc9cbc7, 0.51),
  navy = new M(0x172541, 0.199),
  red = new M(0xac342e, 0.371),
  lime = new M(0x899949, 0.0217),
  milk = new M(0xd7d6d1, 0.32),
  cream = new M(0xfdeccb, 1.34),
  lamp = new M(0xffdc99, 1.51);
function drum(f, x, z, d) {
  rod(f.at(x, z - 0.061, d), f.at(x, z + 0.012, d), 0.175, iron, 10);
  rod(f.at(x, z - 0.074, d), f.at(x, z - 0.051, d), 0.143, cream, 10);
}
function undercroft(f, a, b, h, depth, low, pour) {
  const d = -depth;
  f.ledge(a, b, low - 0.171, low, d - 0.07, 0.04, grit);
  f.ledge(a, b, h - 0.077, h, d - 0.03, 0.02, soffit);
  for (const x of [a, b - 0.091]) f.ledge(x, x + 0.091, low, h, d - 0.035, 0.013, rough);
  pour(f, a + 0.091, b - 0.091, low, h - 0.071, d, d - 0.151);
  for (let x = a + 0.18; x < b - 0.1; x += 0.347) f.ledge(x, x + 0.012, h - 0.086, h - 0.069, d, 0.018, seal);
  const n = Math.ceil((b - a) / 3.39);
  for (let i = 0; i < n; i++) drum(f, a + ((i + 0.5) * (b - a)) / n, h - 0.086, d * 0.47);
}
function whiteRail(f, u, d, back, low, hi) {
  const p = f.at(u, low + 0.917, d),
    q = f.at(u, hi + 0.917, back);
  for (const [depth, h] of [
    [d, low],
    [back, hi],
  ]) {
    f.ledge(u - 0.085, u + 0.085, h - 0.008, h + 0.014, depth - 0.08, depth + 0.084, milk);
    rod(f.at(u, h, depth), f.at(u, h + 0.92, depth), 0.035, milk, 9);
  }
  rod(p, q, 0.036, milk, 9);
}
// F 113–119. A clipped mass with a dark lower face running across the
// coping and a separate chartreuse crown. Build the continuous profile
// first and fold individual leaf clusters over it rather than one orb per stem.
const core = [0x274221, 0x3f6428, 0x597a29, 0x65882c, 0x749c39].map((c) => new M(c, 0.0217));
const foliage = [0x3f6821, 0x598728, 0x6f9d29, 0x92b84b, 0xa1ae45].map((c) => new M(c, -0.76));
function clipped(f, a, b, z, top, d, back, field=false) {
  const n = Math.ceil((b - a) / 0.196);
  let last;
  for (let i = 0; i <= n; i++) {
    const u = a + ((b - a) * i) / n,
      edge = Math.min(i, n - i),
      roll = Math.max(0, 1 - edge * 0.434);
    // The filmed Harbord hedge runs to the white rail. Vary the
    // crown, corners and front depth without filling the side walk.
    const phase = u*4.291 + (top>1.5?.682:2.13);
    const scallop = field ? .073*Math.cos(phase)+.042*Math.sin(phase*1.721)-.093*roll : 0;
    const peak = top + scallop + 0.041 * Math.sin(u * 2.52) + 0.032 * Math.sin(u * 15.19) - 0.21 * roll;
    const m = d + (field?.062*Math.cos(phase-.57)-.152*roll:0) + 0.04 * Math.cos(u * 6.45) - roll * 0.155;
    // The wide crown of the upper bed is visible nearly end-on.
    // Fold the top into short staggered facets, tapering at the rail.
    const breadth=m-back;
    const shape = [
      f.at(u, z + (field&&z<.3 ? .031+.027*Math.sin(phase*2.43):0), m - (field&&z<.3?.224:.131)),
      f.at(u, z + (field&&z<.3 ? .167+.089*Math.sin(phase*1.72):.139), m - (field&&z<.3?.066+.057*Math.cos(phase):.021)),
      f.at(u, peak - 0.161, m),
      f.at(u, peak - 0.041, m - 0.103),
      f.at(u, peak, m - (field?Math.min(.3,breadth*.317):.3)),
      ...(field&&z>.3?Array.from({length:6},(_,j)=>{
        const p=(j+.867)/7;
        return f.at(u,peak-.023+.044*Math.cos(phase*2.18+j*1.891),
          m-.299-p*(breadth-.454));
      }):[]),
      f.at(u, peak - 0.039, back + 0.153),
      f.at(u, peak - 0.189, back),
      f.at(u, z, back),
    ];
    if (last) {
      const mats = [0, 1, 2, 3, 4, 2, 0];
      for (let j = 0; j < shape.length-1; j++){
        const k=j<=3?mats[j]:j>=shape.length-3?mats[j-shape.length+8]:
          field?2+((i*13+j*17)%3):4;
        quad(last[j], last[j + 1], shape[j + 1], shape[j], core[k]);
      }
    }
    if (i === 0 || i === n) {
      for (let k = 1; k < shape.length-1; k++) {
        const q = [shape[0], shape[k], shape[k + 1]];
        if (i === 0) q.reverse();
        tri(...q, core[1]);
      }
    }
    if(field && (i===0 || i===n)){
      // Splay the terminal leaves along the short return. Stop before
      // the rail and keep the actual stair clear.
      const out=i===0?-1:1;
      const layers=z>.3?7:4;
      for(let j=0;j<layers;j++)for(let q=0;q<5;q++){
        const a=(j+.53+.192*Math.sin(q*1.775))/layers,
          w=back+.035+a*(m-back-.07),
          h=z+.051+(peak-z-.183)*(q+.403+.257*Math.sin(j*2.66))/5,
          e=u+out*(.038+.041*Math.sin(j*2.23+q));
        const plant=f.at(u-out*.118,h-.053,w+.037),fork=f.at(e,h,w);
        rod(plant,fork,.012,oak,4,.008);
        for(let l=0;l<6;l++){
          const theta=l*1.047+j*.694+q*.42,dx=Math.cos(theta)*.113,
            dy=Math.sin(theta)*.095,p=e+out*(.039+.031*Math.cos(theta*2));
          const tip=f.at(p,h+dy+.029,w+dx),ridge=f.at(p+out*.023,h+.52*dy+.019,w+.57*dx);
          for(const side of [-1,1]){
            const edge=f.at(p-out*.017,h+.54*dy+.013-side*.411*dx,w+.47*dx+side*.416*dy);
            if(side*out>0){
              tri(fork,edge,ridge,foliage[(j+l)%4]);
              tri(edge,tip,ridge,foliage[(j+l)%4]);
            }else{
              tri(fork,ridge,edge,foliage[1+(q+l)%4]);
              tri(ridge,tip,edge,foliage[1+(q+l)%4]);
            }
          }
        }
      }
    }
    // Raise the lower skirt unevenly. Each pair of shoots starts in
    // the planting strip, inboard of the existing clipped outline.
    if(field && z<.3 && i>0 && i<n && i%3!==1){
      const base=f.at(u-.029,z-.019,m-.124);
      const crotch=f.at(u+.023,z+.126,m+.017);
      rod(base,crotch,.018,oak,4,.014);
      for(const side of [-1,1]){
        const dx=side*(.054+.031*Math.sin(phase+side));
        const h=z+.217+.104*(1+Math.sin(phase*2+side));
        const tips=f.at(u+dx,h,m+.071);
        rod(crotch,tips,.012,oak,4,.008);
        for(let k=0;k<4;k++){
          const dir=k%2?1:-1, t=(k+.27)/3.27;
          const x=u+.023+(dx-.023)*t,y=z+.126+(h-z-.126)*t,face=m+.017+t*.054;
          const reach=dir*(.057+.013*Math.cos(phase*3+k));
          quad(f.at(x,y,face),f.at(x+reach,y+.021,face+.034),
               f.at(x+reach*1.381,y+.074,face+.045),f.at(x+.003,y+.053,face+.028),foliage[(k+i)%3]);
        }
      }
    }
    last = shape;
    for (let j = 0; j < 8; j++) {
      const t = i * 3.41 + j * 6.859 + (field?.481*Math.sin(i+j*.416):0),
        x = u + 0.133 * Math.sin(t * 2.56),
        high = peak - (j < 4 ? 0.143 + (peak - z - 0.271) * (j + 0.36 * Math.cos(t * 2.23)) * 0.255 : 0.076);
      const depth = j < 4 ? m : m - (m - back - 0.061) * (j - 4 + 0.262 * Math.sin(t)) * 0.251;
      const tint = j < 4 ? (j > 1 ? 0 : 1) : j === 5 ? 3 : 2;
      for (const s of [-1, 1]) {
        const x0 = x + (field?.108+.032*Math.sin(phase+j):.121) * s,
          h0 = high + 0.044 * Math.sin(t);
        quad(
          f.at(x, high - 0.06, depth - 0.068),
          f.at(x0, high + 0.027, depth + 0.018),
          f.at(x0 + 0.042 * s, h0 + 0.121, depth + 0.094),
          f.at(x, h0 + 0.062, depth + 0.128),
          foliage[tint + (s > 0)],
        );
      }
    }
  }
}
function raisedBed(f, a, b, h, d) {
  f.ledge(a, b, 0.092, h, -0.094, d, rough);
  f.ledge(a - 0.035, b + 0.035, h - 0.127, h + 0.018, -0.091, d + 0.046, grit);
  f.ledge(a + 0.119, b - 0.118, h, h + 0.028, 0.06, d - 0.15, leaf);
  for (let x = a + 0.77; x < b - 0.161; x += 1.871) f.panel(x, x + 0.011, 0.14, h - 0.13, d + 0.006, deep);
  clipped(f, a + 0.177, b - 0.177, h + 0.019, h + 0.971, d + 0.049, d - 1.501,true);
  clipped(f, a + 0.42, b - 0.585, 0.182, h + 0.693, d + 0.371, d - 0.079,true);
}
export function fieldHouse(f, a, b, north, pour) {
  const h = 3.887;
  undercroft(f, a, b, h, 2.91, 0.246, pour);
  // Concrete behind the hedges in the May walk. Articulate the rear
  // pour joints and service drops without adding a fictitious window.
  const pipe=north?b-.349:a+.489;
  rod(f.at(pipe,.299,-2.767),f.at(pipe,3.819,-2.767),.056,pewter,8);
  for(const z of [.443,1.658,3.417])f.ledge(pipe-.092,pipe+.091,z,z+.064,-2.928,-2.692,zinc);
  for(let x=a+1.186;x<b-.473;x+=1.319)
    f.ledge(x,x+.017,.253,3.783,-2.935,-2.882,seal);
  f.ledge(a+.13,b-.114,.247,.386,-2.922,-2.756,grit);
  f.ledge(a, b, h - 0.043, h + 0.003, -2.91, 0.073, rough);
  if (north) {
    raisedBed(f, a + 1.829, b + 0.091, 0.675, 2.93);
    // The garden ends at the second stringer. A narrow walk continues
    // between the concrete wall and the bed, illuminated from the soffit.
    f.ledge(a, b, 0.124, 0.196, -0.17, 1.431, rough);
    for (let x = a + 0.752; x < b; x += 1.414) f.ledge(x, x + 0.013, 0.193, 0.198, 0.022, 1.42, deep);
    for (const u of [a + 1.831, b - 0.071]) {
      f.ledge(u - 0.052, u + 0.092, 0.192, 0.601, 1.366, 3.029, grit);
    }
    for (const u of [a + 0.956]) {
      for (let j = 0; j < 4; j++) {
        f.ledge(u - 0.911, u + 0.868, 0.114, 0.279 + j * 0.131, 1.55, 3.067 - 0.356 * j, rough);
        f.ledge(
          u - 0.913,
          u + 0.873,
          0.247 + j * 0.131,
          0.287 + j * 0.131,
          3.005 - 0.356 * j,
          3.09 - 0.356 * j,
          grit,
        );
      }
    }
    whiteRail(f, a + 0.136, 2.949, 1.781, 0.282, 0.672);
    whiteRail(f, a + 1.733, 2.949, 1.781, 0.282, 0.672);
    f.ledge(a + 0.017, a + 1.804, 0.158, 0.67, 1.336, 1.67, grit);
    for (const u of [a + 2.08, a + 5.731, a + 9.947]) {
      rod(f.at(u, 0.228, 1.194), f.at(u, 1.197, 1.194), 0.031, silver, 6);
      f.ledge(u - 0.099, u + 0.098, 0.194, 0.25, 1.132, 1.264, pewter);
    }
    rod(f.at(a + 2.057, 1.195, 1.194), f.at(a + 9.972, 1.195, 1.194), 0.034, silver, 7);
    f.ledge(a + 0.055, a + 1.848, 0.128, 0.169, 3.043, 5.683, rough);
    // Continue the existing fan of tiles to the Spadina sidewalk. The
    // landing at 5.55 m otherwise ends on the grass in the old survey.
    const edge = (f.at(a, 0, 0).x - 160.69) / -f.n.x;
    f.ledge(a - 8.378, a + 1.844, 0.112, 0.149, 5.549, edge, grit);
    for (let d = 5.622; d < edge; d += 1.218)
      f.ledge(a - 8.362, a + 1.843, 0.145, 0.154, d, d + 0.013, deep);
    for (let u = a - 8.36; u < a + 1.827; u += 1.273)
      f.ledge(u, u + 0.012, 0.143, 0.153, 5.674, edge, deep);
    f.ledge(a + 0.134, b - 0.17, 1.481, 1.503, -2.88, -2.841, iron);
    for (const u of [a + 3.126, a + 7.86]) {
      f.ledge(u, u + 0.298, 2.019, 2.387, -2.902, -2.817, milk);
      f.panel(u + 0.016, u + 0.283, 2.273, 2.366, -2.815, paint.scarlet);
      for (let h of [2.093, 2.142, 2.188]) f.panel(u + 0.064, u + 0.241, h, h + 0.019, -2.808, ink);
    }
    for (const u of [a + 1.42, a + 5.2, a + 9.01]) {
      f.ledge(u, u + 0.093, 0.268, 3.79, -2.878, -2.793, deep);
      f.ledge(u - 0.047, u + 0.14, 0.329, 0.646, -2.791, -2.749, pewter);
    }
    f.ledge(b - 1.433, b - 0.195, 0.263, 2.752, -2.895, -2.796, seal);
    f.panel(b - 1.365, b - 0.274, 0.298, 2.663, -2.791, paint.bronze);
    f.ledge(b - 0.51, b - 0.328, 1.28, 1.349, -2.813, -2.723, pewter);
  } else {
    raisedBed(f, a + 0.18, a + 7.14, 0.516, 2.33);
    whiteRail(f, b - 0.152, 3.1, 1.677, 0.162, 0.26);
    f.ledge(a + 7.123, b + 0.151, 0.098, 0.161, -0.126, 5.471, grit);
    for (let u = a + 7.51; u < b; u += 0.914) f.ledge(u, u + 0.009, 0.156, 0.164, 0.033, 5.459, deep);
    for (const u of [a + 7.311, a + 10.278]) whiteRail(f, u, 2.932, 1.179, 0.16, 0.25);
    for (let j = 0; j < 4; j++) {
      const d = 2.938 - 0.401 * j;
      f.ledge(a + 7.164, b - 1.786, 0.151, 0.184 + j * 0.023, 1.039, d, grit);
      f.ledge(a + 7.159, b - 1.782, 0.172 + j * 0.023, 0.188 + j * 0.023, d - 0.045, d + 0.009, stone);
    }
    for (let u of [a + 3.772, a + 5.316]) {
      f.ledge(u - 0.757, u + 0.757, 0.254, 2.877, -2.91, -2.803, ink);
      f.panel(u - 0.689, u + 0.689, 0.29, 2.815, -2.797, paint.wine);
      f.ledge(u - 0.503, u + 0.503, 1.118, 1.19, -2.801, -2.728, silver);
    }
  }
}
function blueInset(f, x, z, w, h) {
  const r = 0.264,
    s = x + w,
    t = z + h;
  f.panel(x + r, s - r, z, t, 0.131, navy);

  for (let j = 0; j < 6; j++) {
    const q = (j * Math.PI) / 12,
      p = ((j + 1) * Math.PI) / 12;
    for (let sign of [-1, 1]) {
      let a = sign < 0 ? x + r : s - r;
      const at = (theta, top) =>
        f.at(
          a + sign * r * Math.cos(theta),
          top ? t - r + r * Math.sin(theta) : z + r - r * Math.sin(theta),
          0.131,
        );
      let row = [at(q, false), at(p, false), at(p, true), at(q, true)];
      if (sign < 0) row.reverse();
      quad(...row, navy);
    }
  }
}
export function northPanels(f, a, b) {
  const l = a + 0.43,
    r = b - 0.43,
    dx = (r - l) / 4;
  f.ledge(l, r, 0.224, 2.68, 0.032, 0.106, red);
  for (let i = 0; i < 4; i++) {
    const u = l + dx * i;
    f.ledge(u + 0.007, u + dx - 0.007, 0.254, 2.672, 0.098, 0.124, red);
    blueInset(f, u + 0.132, 0.679, dx - 0.264, 1.712);
    for (const h of [0.36, 2.551]) rod(f.at(u + 0.113, h, 0.122), f.at(u + 0.113, h, 0.142), 0.015, zinc, 6);
  }
  f.ledge(l - 1.611, r + 3.361, 0.071, 0.164, -0.043, 4.172, rough);
  for (let i = 0; i < 22; i++) {
    const u = l - 0.609 + i * 0.691;
    f.ledge(u, u + 0.01, 0.157, 0.169, 0.019, 4.068, deep);
  }
  // From Harbord the old strip of grass should stop at the brick
  // terrace in front of the blue panels. Keep the central walk level.
  const sidewalk = (f.at(l, 0, 0).x - 160.695) / -f.n.x;
  f.ledge(l - 1.421, r + 3.347, 0.122, 0.155, 4.119, sidewalk, grit);
  for (let u = l - 1.372; u < r + 3.28; u += 1.431)
    f.ledge(u, u + 0.012, 0.152, 0.158, 4.17, sidewalk - 0.03, deep);
  for (let d = 4.327; d < sidewalk; d += 1.533) f.ledge(l - 1.406, r + 3.326, 0.152, 0.159, d, d + 0.012, deep);
  // The grade model is flat at the edge of the walk. Limit the run to
  // the wall side of the landing so no step projects into the footway.
  for (let i = 0; i < 6; i++) {
    const u = r + 0.117 + 0.329 * i;
    f.ledge(u, u + 0.328, 0.154, 0.203 + i * 0.069, 0.012, 2.931, deep);
    f.ledge(u - 0.012, u + 0.329, 0.199 + i * 0.069, 0.221 + i * 0.069, 0.013, 2.936, grit);
    f.ledge(u - 0.016, u + 0.061, 0.212 + i * 0.069, 0.229 + i * 0.069, 0.024, 2.919, stone);
  }
  f.ledge(r + 2.084, r + 3.724, 0.147, 0.561, 0.006, 2.942, grit);
  for (let d of [0.16, 2.804]) {
    rod(f.at(r + 0.256, 1.034, d), f.at(r + 2.118, 1.453, d), 0.031, milk, 8);
    rod(f.at(r + 0.256, 0.18, d), f.at(r + 0.256, 1.034, d), 0.031, milk, 8);
    rod(f.at(r + 2.118, 0.553, d), f.at(r + 2.118, 1.453, d), 0.031, milk, 8);
  }
  for (let i = 0; i < 24; i++)
    f.ledge(r - 3.73 + i * 0.087, r - 3.697 + i * 0.087, 0.162, 0.173, 0.9, 1.517, iron);
}
export function loadingCourt(f, a, b, h, pour) {
  undercroft(f, a, b, h, 3.173, 0.535, pour);
  for (let i = 0; i < 2; i++) {
    const d = 0.937 - 0.438 * i;
    f.ledge(a, b, 0.146, 0.326 + 0.21 * i, -0.021, d, grit);
    f.ledge(a, b, 0.171 + 0.201 * i, 0.306 + 0.209 * i, d - 0.047, d + 0.018, paint.yellow);
  }
  const path = (f.at(a, 0, 0).x - 160.719) / -f.n.x;
  f.ledge(a - 0.223, b, 0.099, 0.159, 0.91, path, grit);
  for (let u = a + 0.277; u < b; u += 1.418) f.ledge(u, u + 0.014, 0.153, 0.162, 1.04, path - 0.01, deep);
  for (let d = 1.789; d < path; d += 1.221) f.ledge(a - 0.219, b, 0.152, 0.164, d, d + 0.012, deep);
  f.ledge(a + 0.18, b - 0.224, 0.529, 4.613, -3.18, -3.111, seal);
  for (let u of [a + 0.335, a + 1.868, a + 3.407]) {
    f.ledge(u, u + 1.47, 0.531, 4.222, -3.118, -3.016, paint.charcoal);
    f.ledge(u + 0.017, u + 1.446, 0.848, 0.921, -3.023, -2.968, zinc);
    for (let z of [1.171, 2.17, 3.27]) f.panel(u, u + 1.47, z, z + 0.026, -3.009, ink);
  }
}

// Harbord. The May 14 evening pass, 208–231 s, shows the double doors,
// red jambs and backlit Second Cup sign beyond the sports campaign windows.
export function cup(f, a, b, h) {
  const c = a + (b - a) * 0.62,
    d = -1.204,
    z = 0.179;
  f.ledge(a, b, 0.095, z, -5.169, 3.738, rough);
  // Reach the Harbord walk at Y=195.72. The wall runs at a slight
  // angle, so transform the endpoint instead of measuring from the curb.
  const end = (195.795 - f.at(c, 0, 0).y) / f.n.y;
  f.ledge(c - 1.327, c + 1.327, 0.111, 0.166, 3.692, end, grit);
  for (let y = 4.113; y < end - 0.029; y += 0.689)
    f.ledge(c - 1.326, c + 1.326, 0.164, 0.172, y, y + 0.018, deep);
  f.ledge(a, b, h - 0.12, h, -5.161, 0.011, seal);
  f.ledge(a + 0.134, b - 0.131, 4.552, 4.615, d - 0.075, d + 0.036, iron);
  f.ledge(a, b, z, h, -5.032, -4.928, deep);
  for (let u of [a, b - 0.161]) f.ledge(u, u + 0.161, z, h, -4.995, 0.021, deep);
  for (let [l, r, n] of [
    [a + 0.16, c - 1.177, 4],
    [c + 1.177, b - 0.161, 3],
  ]) {
    for (let i = 0; i < n; i++) {
      const x = l + (i * (r - l)) / n,
        y = x + (r - l) / n;
      f.panel(x, y, z, h - 0.118, d, glazing(-6));
      f.ledge(x - 0.039, x + 0.039, z, h - 0.109, d - 0.07, d + 0.05, iron);
      f.ledge(x, y, z, 0.461, d - 0.073, d + 0.036, soffit);
      f.ledge(x, y, 2.702, 2.787, d - 0.068, d + 0.051, iron);
    }
  }
  f.panel(c - 1.177, c + 1.177, z, h - 0.111, d, glazing(-6));
  doors(f, c, 2.354, h - 0.118, d, z);
  for (const s of [-1, 1]) {
    const u = c + s * 1.383;
    f.ledge(u - 0.134, u + 0.134, z, h - 0.07, d - 0.17, d + 0.832, paint.wine);
    f.ledge(u - 0.104, u + 0.104, z + 0.06, h - 0.13, d + 0.822, d + 0.858, red);
    const x = c + s * 0.581;
    for (let i = 0; i < 20; i++) {
      const at = (k) =>
        f.at(x + 0.286 * Math.cos((k * Math.PI) / 10), 1.507 + 0.286 * Math.sin((k * Math.PI) / 10), d + 0.032);
      rod(at(i), at(i + 1), 0.012, milk, 4);
    }
    f.panel(x - 0.124, x + 0.125, 1.384, 1.542, d + 0.038, milk);
    f.panel(x - 0.074, x + 0.072, 1.549, 1.608, d + 0.039, paint.bronze);
  }
  f.ledge(c - 1.639, c + 1.639, 2.716, 3.471, d + 0.753, d + 0.936, lamp);
  f.panel(c - 1.594, c + 1.595, 2.761, 3.424, d + 0.942, seal);
  sign(f, 'SECOND CUP', c, 2.954, 2.437, 0.246, d + 0.956, lamp);
  for (let u of [c - 1.019, c, c + 1.019]) {
    f.ledge(u - 0.017, u + 0.017, 3.505, 3.541, d + 0.677, d + 1.296, iron);
    rod(f.at(u, 3.442, d + 1.298), f.at(u, 3.592, d + 1.298), 0.084, iron, 10);
    rod(f.at(u, 3.434, d + 1.298), f.at(u, 3.448, d + 1.298), 0.074, lamp, 10);
  }
  // Refrigerated case, espresso bar and three lamps. These are approximate.
  f.ledge(a + 0.514, c - 1.437, 0.181, 1.089, -4.134, -3.196, oak);
  f.ledge(a + 0.406, c - 1.342, 1.028, 1.136, -4.169, -3.067, stone);
  f.ledge(a + 0.727, a + 2.19, 1.13, 1.676, -3.89, -3.166, ink);
  f.panel(a + 0.794, a + 2.127, 1.212, 1.528, -3.15, zinc);
  for (let u of [a + 0.992, a + 1.352, a + 1.709])
    rod(f.at(u, 1.129, -3.096), f.at(u, 1.316, -3.096), 0.077, milk, 8);
  f.panel(a + 2.672, a + 4.987, 1.139, 1.85, -3.13, glazing(-6));
  for (let h of [1.191, 1.466, 1.789]) {
    f.ledge(a + 2.669, a + 4.993, h, h + 0.03, -3.778, -3.129, zinc);
    for (let i = 0; i < 6; i++)
      f.ledge(
        a + 2.843 + 0.356 * i,
        a + 3.113 + 0.356 * i,
        h + 0.033,
        h + 0.108,
        -3.6,
        -3.237,
        i < 4 ? paint.bronze : paint.cream,
      );
  }
  for (let u of [a + 1.52, a + 3.17, a + 4.82]) {
    f.ledge(u - 0.77, u + 0.77, 2.029, 2.934, -4.93, -4.812, ink);
    for (let k = 0; k < 7; k++)
      f.panel(
        u - 0.627,
        u + 0.37 + 0.033 * k,
        2.148 + k * 0.107,
        2.169 + k * 0.107,
        -4.79,
        k ? milk : lit.gold,
      );
    rod(f.at(u, 2.574, -2.76), f.at(u, h - 0.101, -2.76), 0.019, iron, 5);
    rod(f.at(u, 2.422, -2.76), f.at(u, 2.641, -2.76), 0.18, paint.bronze, 9);
    rod(f.at(u, 2.411, -2.76), f.at(u, 2.428, -2.76), 0.164, cream, 9);
  }
  for (let u of [c + 2.238, c + 3.901]) {
    rod(f.at(u, z, -2.22), f.at(u, 0.942, -2.22), 0.043, zinc, 6);
    rod(f.at(u, 0.936, -2.22), f.at(u, 0.998, -2.22), 0.461, oak, 15);
    for (const dx of [-0.663, 0.663]) {
      rod(f.at(u + dx, z, -2.232), f.at(u + dx, 0.684, -2.232), 0.043, iron, 6);
      rod(f.at(u + dx, 0.643, -2.232), f.at(u + dx, 0.739, -2.232), 0.212, oak, 12);
    }
  }
  for (let [l, r] of [
    [a + 0.268, c - 2.31],
    [c + 2.383, b - 0.256],
  ]) {
    f.ledge(l, r, 0.104, 0.378, 2.159, 3.198, rough);
    f.ledge(l + 0.081, r - 0.089, 0.371, 0.409, 2.232, 3.113, leaf);
    clipped(f, l + 0.13, r - 0.137, 0.401, 1.026, 3.074, 2.302);
    const n = Math.ceil((r - l) / 0.151);
    for (let i = 0; i <= n; i++) {
      const x = l + ((r - l) * i) / n;
      rod(f.at(x, 0.17, 3.22), f.at(x, 1.153, 3.22), 0.014, ink, 4);
    }
    for (let z of [0.259, 1.148]) rod(f.at(l, z, 3.22), f.at(r, z, 3.22), 0.028, ink, 6);
  }
}
export function harbordService(f, a, b, h, east, pour) {
  undercroft(f, a, b, h, east ? 2.171 : 4.97, 0.164, pour);
  if (east) {
    f.ledge(a + 0.167, a + 2.916, 0.154, 3.326, -2.196, -2.084, deep);
    for (let u of [a + 0.226, a + 1.531]) {
      f.ledge(u, u + 1.287, 0.178, 3.236, -2.096, -1.986, paint.gray);
      f.ledge(u + 0.103, u + 1.184, 1.18, 1.257, -1.989, -1.886, iron);
    }
    f.ledge(b + 0.221, b + 2.834, 0.162, 3.516, 0.036, 0.102, iron);
    for (let x of [b + 0.307, b + 1.54]) f.ledge(x, x + 1.199, 0.19, 3.447, 0.097, 0.139, warm);
    drum(f, b + 1.481, 3.782, 0.319);
  } else {
    const c = (a + b) / 2;
    f.ledge(a + 0.08, b - 0.076, 0.153, 0.369, -2.337, -1.941, rough);
    f.ledge(a + 0.08, b - 0.076, 3.596, h - 0.076, -2.342, -1.962, warm);
    f.panel(a + 0.245, b - 0.234, 0.361, 3.619, -2.111, glazing(-6));
    for (const u of [a + 0.753, c - 1.174, c + 2.956]) {
      f.ledge(u - 0.43, u + 0.426, 0.164, 1.706, -4.805, -4.32, paint.gray);
      f.ledge(u - 0.354, u + 0.362, 0.273, 1.592, -4.347, -4.244, pewter);
      for (const z of [0.622, 1.09, 1.521]) f.panel(u - 0.326, u + 0.324, z, z + 0.033, -4.242, ink);
      f.ledge(u - 0.56, u + 0.56, 3.406, 3.49, -3.749, -3.546, cream);
    }
    for (const t of [a + 0.171, b - 0.344]) f.ledge(t, t + 0.181, 0.169, h - 0.13, -4.987, -2.024, deep);
    for (const u of [c - 1.915, c + 2.164]) {
      f.ledge(u - 0.82, u + 0.82, 0.163, 0.221, 0.36, 1.436, warm);
      for (const z of [0.313, 0.64, 1.042])
        rod(f.at(u - 0.739, z, 0.431), f.at(u + 0.741, z, 0.431), 0.026, iron, 7);
      for (const x of [u - 0.732, u + 0.734]) rod(f.at(x, 0.214, 0.43), f.at(x, 1.07, 0.43), 0.027, iron, 7);
    }
    for (let j = 0; j <= 6; j++) {
      const u = a + 0.23 + (j * (b - a - 0.497)) / 6;
      f.ledge(u - 0.037, u + 0.037, 0.348, 3.647, -2.123, -1.996, pewter);
    }
    f.ledge(a + 0.207, b - 0.233, 2.871, 2.961, -2.147, -1.997, pewter);
    for (let u of [c - 1.851, c + 1.851]) {
      f.ledge(u - 0.27, u + 0.27, 1.242, 1.691, -1.994, -1.969, paint.ivory);
      f.panel(u - 0.172, u + 0.16, 1.47, 1.53, -1.964, ink);
    }
  }
}
