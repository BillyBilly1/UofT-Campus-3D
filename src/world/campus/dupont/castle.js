import { reveal, stoneSteps, castDrain } from './castle-recess.js';
import { streetProfiles, stoneJamb, townhouseWindow, parapet, rainline, court } from './terrace-stone.js';
import { place, glazing } from '../spadina-north/parts.js';
// Castle Hill's stone terrace. Number and pairing from the City Address
// points, step/lamp and finish by analogy with the photographs at 211 and
// 223. Centre columns, bridged strings and full-height Juliet grilles
// distinguish this coordinated development from the Victorian semis.
import {
  v,
  B,
  rod,
  X,
  Y,
  Z,
  panel,
  face,
  inscription,
  sash,
  stoop,
  stone,
  cream,
  sill,
  iron,
  brass,
  lamp,
  soil,
} from '../spadina-north/parts.js';
import { connection, reach } from '../spadina-north/walks.js';
import { bracket, coursedPlinth } from '../spadina-north/joinery.js';
import { species, shrub } from '../spadina-north/gardens-detail.js';
import { block } from '../../../engine/geometry/context.js';
import { M, ink } from '../buildings/axis-north/fabric.js';
const cladding = new M(0xd2c8b4, 0.0216),
  grey = new M(0xb7aa98, 0.0216),
  warm = new M(0xc9b7a1, 0.0216);
const paint = new M(0x232b31, 0.25),
  blackBlue = new M(0x19252d, 0.39),
  graphite = new M(0x353434, 0.31);
const rows = {
  // First address of each municipal ring, in local +X order.
  // L and R describe the position of the entry within each property.
  205: ['RLL', cladding, paint, 0.626, species.Yew],
  213: ['RLRL', warm, blackBlue, 0.74, species.Clipped],
  217: ['RL', warm, paint, 0.637, species.Yew],
  221: ['RL', warm, paint, 0.633, species.Hydrangea],
  225: ['RL', cladding, blackBlue, 0.651, species.Box],
  494: ['LRL', grey, paint, 0.473, species.Hosta],
  226: ['LRRL', grey, graphite, 0.588, species.Yew],
  234: ['RLRL', warm, blackBlue, 0.573, species.Clipped],
  242: ['LRL', grey, paint, 0.559, species.Box],
  248: ['RLRL', warm, blackBlue, 0.61, species.Clipped],
  256: ['LRRL', cladding, graphite, 0.564, species.Yew],
  235: ['RLRL', cladding, blackBlue, 0.613, species.Hosta],
  237: ['R', cladding, blackBlue, 0.667, species.Clipped],
  200: ['LRL', grey, paint, 0.483, species.Hydrangea],
  206: ['RLRL', warm, graphite, 0.603, species.Yew],
  214: ['RLRLRL', cladding, blackBlue, 0.592, species.Box],
  '226W': ['RLRLRL', warm, paint, 0.583, species.Spirea],
  238: ['LRRLRL', grey, blackBlue, 0.523, species.Clipped],
};
// Castle Hill uses a common dark finish, recessed light and masonry
// surround. The private hardware and inner lobby trim are interpretations.
// A numeral in this portico is unique only in combination with the street.
function door(x, z, m, t, no, w, eastFace) {
  const hardware = (eastFace ? {
    226:'ring',228:'bar',230:'drop',232:'slot',
    234:'drop',236:'ring',238:'slot',240:'bar',
    242:'drop',244:'bar',246:'ring',248:'slot',250:'bar',252:'drop',254:'ring',
    256:'drop',258:'bar',260:'slot',262:'ring'
  } : {
    207:'drop',209:'bar',211:'ring',213:'slot',
    215:'slot',217:'drop',219:'bar',221:'ring',
    223:'bar',225:'slot',229:'bar',231:'slot',233:'drop',235:'ring',237:'drop'
  })[no]??'ring';

  const d = Math.min(0.531, w * 0.315),
    a = x - d,
    b = x + d,
    h = 2.874,
    y = 0.171;
  panel(a, b, 0.29, z, h - 0.341, t);
  panel(a, b, 0.291, h - 0.341, h, glazing(-7));
  B(a, 0.166, h - 0.377, b, 0.312, h - 0.321, cream);
  for (const p of [a, b]) {
    if (p === a) face(v(p, 0, z), Y.scale(0.312), Z.scale(h - z), stone);
    else face(v(p, 0, z), Z.scale(h - z), Y.scale(0.312), stone);
    B(p - 0.063, 0.086, z, p + 0.067, 0.294, h, t);
    B(p - 0.081, -0.092, z, p + 0.081, 0.012, h, m);
    B(p - 0.112, -0.111, h - 0.112, p + 0.112, 0.036, h + 0.011, sill);
  }
  face(v(a, 0, z), X.scale(2 * d), Y.scale(0.33), stone);
  B(a - 0.15, -0.036, h, b + 0.15, 0.296, h + 0.073, cream);

  for (const f of [-1, 1])
    for (const [lo, hi] of [
      [z + 0.138, z + 0.701],
      [z + 0.861, h - 0.343],
    ]) {
      const p = x + f * d * 0.427,
        r = d * 0.333;
      B(p - r, y, lo, p + r, 0.301, hi, t);
      panel(p - r + 0.048, p + r - 0.048, y - 0.007, lo + 0.041, hi - 0.048, ink);
      panel(p - r + 0.072, p + r - 0.072, y - 0.013, lo + 0.066, hi - 0.072, t);
    }
  B(x - 0.284, 0.208, h - 0.652, x + 0.284, 0.301, h - 0.389, t);
  inscription(String(no), x - 0.204, 0.138, h - 0.592, 0.408, 0.152, brass);
  // All hardware clears the fixed door stop. Letter-box and edge pull
  // sit on the rail separating the two lower panels from the moulding.
  if(hardware==='bar'){
    const u=b-.132;
    for(const p of [.856,1.317])B(u-.019,.068,z+p,u+.02,.209,z+p+.037,brass);
    rod(v(u,.076,z+.809),v(u,.076,z+1.403),.018,brass,7);
    B(x-.069,.124,z+1.119,x+.069,.301,z+1.302,ink);
    rod(v(x,.111,z+1.217),v(x,.156,z+1.217),.032,brass,7);
  }else if(hardware==='drop'){
    B(x-.053,.106,z+1.156,x+.053,.301,z+1.424,brass);
    rod(v(x,.074,z+1.373),v(x,.138,z+1.373),.038,ink,7);
    rod(v(x,.079,z+1.147),v(x,.079,z+1.376),.043,brass,7,.019);
    rod(v(x,.077,z+1.139),v(x,.112,z+1.139),.047,brass,8);
    B(a+.112,.089,z+.898,a+.185,.22,z+1.042,brass);
    rod(v(a+.15,.087,z+.967),v(a+.306,.066,z+.945),.018,brass,7);
  }else if(hardware==='slot'){
    B(b-.196,.091,z+.85,b-.116,.257,z+1.121,ink);
    rod(v(b-.154,.077,z+.99),v(b-.154,.17,z+.99),.045,brass,9);
    B(x-.114,.124,z+1.225,x+.114,.267,z+1.293,brass);
    panel(x-.094,x+.094,.12,z+1.241,z+1.277,ink);
  }else{
  B(x - 0.049, 0.11, z + 1.223, x + 0.049, 0.266, z + 1.398, brass);
  const arc = (i) =>
    v(x + 0.082 * Math.cos((i * Math.PI) / 4), 0.085, z + 1.266 + 0.099 * Math.sin((i * Math.PI) / 4));
  for (let i = 0; i < 8; i++) rod(arc(i), arc(i + 1), 0.013, brass, 4);
  B(a + 0.109, 0.063, z + 0.831, a + 0.18, 0.26, z + 1.044, brass);
  }
  if (hardware !== 'slot') {
  B(x - 0.139, 0.129, z + 0.732, x + 0.139, 0.292, z + 0.799, brass);
  panel(x - 0.116, x + 0.116, 0.122, z + 0.753, z + 0.775, ink);
  }
  if (hardware==='drop'||hardware==='bar') {
    const y=.185, u=d*(hardware==='bar'?.516:.351);
    for(const q of [x-u,x+u])B(q-.014,y,h-.321,q+.014,.296,h,cream);
  }
  panel(a + 0.08, b - 0.08, 0.139, z + 0.03, z + 0.08, brass);
}
export function castleFront(p, i, w, id, base, step, count, h) {
  const a = v(...p[i]),
    u = v(...p[(i + 1) % p.length])
      .sub(a)
      .unit(),
    k = Z.cross(u);
  const [hands, m, t, z, plant] = rows[base === 226 && count === 6 ? '226W' : base];
  const profile = streetProfiles[base === 226 && count === 6 ? '226W' : base];
  const bay = w / count,
    head = 3.314,
    dh = (h - head) / 2;
  const world = (x, d) => a.add(u.scale(x)).sub(k.scale(d));
  for (let j = 0; j < count; j++) {
    const l = j * bay,
      r = l + bay,
      right = hands[j] === 'R',
      mid = l + bay * 0.5;
    const start = right ? mid : l,
      end = right ? r : mid,
      x = right ? r - bay * 0.225 : l + bay * 0.225;
    const b = right ? l : mid,
      c = right ? mid : r,
      depth = reach(world(x, 0), k)?.d ?? 0;
    const dw = Math.min(1.691, bay * 0.441),
      slab = Math.min(0.89, depth * 0.26),
      steps = Math.max(2, Math.round((z - 0.154) / 0.168));
    const number = base + j * step;
    const spadina = id.includes('Spadina');
    const eastFace = spadina && base >= 226 && base <= 256;
    const rad = Math.min(0.769, bay * 0.196);
    const recess = profile[0] + (spadina ? 0.328 : 0.241);
    panel(start, x - rad, 0, 0.1, head, m);
    panel(x + rad, end, 0, 0.1, head, m);
    panel(x - rad, x + rad, 0, 2.874, head, m);
    stoneJamb(x, rad, start, end, z, recess, t);
    reveal(x, rad, recess, z, number, right);
    if(number===237){
      B(x+rad+.031,-.182,z-.24,x+rad+.221,.041,2.934,cream);
      for(const h of [z-.075,2.841]) B(x+rad+.015,-.204,h,x+rad+.239,.077,h+.142,sill);
    }
    if([215,217,219,221].includes(number)){
      for(const s of [-1,1]){
        const u=x+s*(rad+.087);
        B(u-.11,-.211,z+.059,u+.11,.031,z+.244,t);
        B(u-.121,-.218,2.798,u+.121,-.129,2.881,m);
      }
    }
    place(v(0, recess), X, () => door(x, z, m, t, number, bay / 2, eastFace));
    stoop(x, -slab, dw, slab, steps, z, sill);
    connection(id, a, k, x, dw * 0.931, slab + steps * 0.288 - 0.04, 0.184, stone);
    const q = world(x - dw * 0.46, slab + steps * 0.284),
      e = world(x + dw * 0.46, 0.01);
    block(q.x, q.y, e.x, e.y);
    stoneSteps(x, z, slab, dw, steps, depth, right, number, spadina);
    if (spadina && [234, 250, 252, 262].includes(number)) {
      const edge = right ? l + 0.138 : r - 0.138;
      castDrain(edge, h);
    }
    townhouseWindow(b, c, 0.112, head, 0, profile, number, true, eastFace);
    court(b, c, x, right, world, profile, number, depth, plant, slab, dw, z, eastFace);
    for (let f = 0; f < 2; f++) {
      const lo = head + f * dh;
      townhouseWindow(l, mid, lo, lo + dh, f + 1, profile, number, true, eastFace);
      townhouseWindow(mid, r, lo, lo + dh, f + 1, profile, number, false, eastFace);
    }
    B(l, -0.216, head - 0.168, r, 0.042, head - 0.077, sill);
    B(l, -0.258, head - 0.081, r, 0.053, head + 0.009, cream);
    B(l, -0.22, head + 0.004, r, 0.077, head + 0.082, stone);
    parapet(l, r, h, profile[4], j === 0, j === count - 1);
    if (j === 0 || (hands[j - 1] === 'L' && hands[j] === 'R')) rainline(l + 0.087, head, h);
  }
}
