// Survey 164, 14–50 s. The original north-south pair ran between two red
// streets. The red reservation is in fact the concrete rail bed itself.
// Cubic turnout control points fit OSM ways 680812325–328 and 680812330
// to the game's straight Dundas 505 alignment. Contact heights, oxidation,
// cover spacing and wear are inferred from footage, not a track survey.
import { M, group } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { face, quad, rod, pole, ring } from '../core/geometry.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { centres } from '../../../simulation/chinatown/spadina-stop.js';
import { bounds } from '../../spadina/road-ribbons.js';
import { flatCuts } from './surface-cuts.js';
import { streetcarStops } from './platforms.js';

const steel = new M(0x9b9692, 0.58),
  side = new M(0x69523f, 0.36);
const rubber = new M(0x493f38, 0.23),
  slot = new M(0x292426, 0.14);
const concrete = new M(0xb6a58e, 0.0214),
  silver = new M(0x989586, 0.58);
const wire = new M(0x393431, 0.47),
  dark = new M(0x43382e, 0.26);
const offwhite = new M(0xdfd9cb, 0.12),
  damaged = new M(0xbab1a6, 0.0214);
const reds = [0xd06761, 0xc86159, 0xd2645c, 0xca5c55].map((c) => new M(c, 0.0213));
const greys = [0xb1a596, 0xb3a794, 0xb1a393, 0xae9f91].map((c) => new M(c, 0.0214));
const panel = (x, y, u, v, h, m) => face(new V(x, y, h), X.scale(u - x), Y.scale(v - y), m);
const patch = (x, y, w, h, z, m) => {
  const a = new V(x, y, z);
  quad(a, a.add(new V(w, -h * 0.15)), a.add(new V(w * 0.91, h * 0.61)), a.add(new V(0.09 * w, h)), m);
};
const spot = (i) => 0.5 + 0.5 * Math.sin(i * 93.237 + 6.129 * Math.cos(i * 13.241));
function redBed() {
  const bays = [
    [-106, -31.83, 0],
    [-31.83, -18.09, 1],
    [-18.09, -8.76, 0],
    [-2.25, 8.09, 0],
    [8.09, 21.82, 1],
    [21.82, 112, 0],
  ];
  for (const [a, b, red] of bays) {
    const count = Math.ceil((b - a) / (red ? 1.48 : 2.27));
    const left = a < 0 ? -8.66 : -8.17,
      right = a < 0 ? -1.94 : -1.64;
    panel(left, a, right, b, 0.0045, rubber);
    for (let j = 0; j < count; ++j) {
      const y = a + ((b - a) * j) / count,
        h = (b - a) / count;
      for (let k = 0; k < 2; k++) {
        const x = k === 0 ? left : -5.112,
          u = k === 0 ? -5.105 : right;
        const tint = (red ? reds : greys)[(j * 3 + k + 2) % 4];
        panel(x + 0.005, y + 0.007, u - 0.005, y + h - 0.007, 0.0069, tint);
        if (!red && Math.abs(y) > 33) continue;
        const seed = j * 133 + k * 37 + Math.trunc(a);
        // Patched pours, rubber spots, sand and pressure-worn strips.
        for (let i = 0; i < (red ? 19 : 7); i++) {
          const id = i + seed,
            dx = 0.01 + 0.054 * spot(id);
          const l = x + 0.103 + (u - x - 0.24) * spot(id * 23.91),
            r = y + 0.092 + (h - 0.17) * spot(id * 11.37);
          patch(
            l,
            r,
            dx,
            (0.71 + spot(id * 4.13)) * dx,
            0.0085,
            new M(red ? (i % 3 ? 0x984940 : 0xe67c6d) : 0x867569, 0.0213),
          );
        }
        if (red && j % 4 === 1) patch(x + 0.56, y + 0.38, 0.22, 0.36, 0.0094, new M(0xaf574e, 0.0213));
      }
    }
  }
  // The turnout fans are cast in the same pale concrete as the
  // crossing. At each joint the pour narrows to meet the return curve.
  for (const fan of [
    [
      [-18.09, -10.332, -8.66],
      [-16.48, -11.31, -8.66],
      [-14.95, -12.47, -8.66],
      [-13.4, -13.7, -8.66],
      [-11.7, -16.16, -8.66],
      [-10.13, -19.35, -8.66],
      [-8.76, -24.41, -8.66],
    ],
    [
      [-2.25, -23.33, -8.17],
      [-0.71, -18.16, -8.17],
      [1.41, -15.15, -8.17],
      [3.1, -13.413, -8.17],
      [4.94, -11.84, -8.17],
      [6.48, -11.31, -8.17],
      [8.09, -10.24, -8.17],
    ],
    [
      [-2.25, -1.64, 13.66],
      [-0.8, -1.64, 7.39],
      [1.2, -1.64, 4.18],
      [3.11, -1.64, 2.68],
      [4.94, -1.64, 1.115],
      [6.48, -1.64, 0.585],
      [8.09, -1.64, 0.04],
    ],
  ]) {
    for (let i = 1; i < fan.length; i++) {
      const [a, l, r] = fan[i - 1],
        [b, u, v] = fan[i];
      const at = (t, f) => new V((l + t * (u - l)) * (1 - f) + (r + t * (v - r)) * f, a + (b - a) * t, 0.0069);
      const w = at(0.994, 0),
        k = at(0.994, 1);
      quad(at(0, 0), at(0, 1), k, w, greys[(3 * i) % 4]);
      quad(w, k, at(1, 1), at(1, 0), rubber);
    }
  }
  // Yellow end panels frame the crosswalk approach to each island.
  for (const [x, y, u, v] of [
    [-9.33, -21.02, -8.66, -18.19],
    [-1.64, 8.22, -1.105, 10.27],
  ]) {
    panel(x, y, u, v, 0.009, new M(0xc6a259, 0.0214));
    for (let i = 0; i < 5; ++i)
      for (let j = 0; j < 15; ++j) {
        const a = x + 0.082 + i * 0.09,
          b = y + 0.09 + j * 0.117;
        panel(a, b, a + 0.023, b + 0.019, 0.014, new M(0x96764c, 0.31));
      }
  }
}
// Use the actual running and turnout profiles as exclusion polygons.
// Allow 0.2 mm at the steel/concrete shoe for centred and translated
// Float32 packing. This does not move or widen the rails themselves.
export function railFootprints(cuts, source, gauge, n) {
  for (let j=0; j<n; j++) for (const s of [-1,1]) {
    const edge = (i,k) => {
      const d = profile.at(k)[0] + (k===0 ? -.0002 : .0002);
      const p = source(i/n,s*(gauge+d),0);
      return [p.x,p.y];
    };
    const ring = [edge(j,0),edge(j+1,0),edge(j+1,-1),edge(j,-1)];
    cuts.push(bounds(s>0 ? ring : ring.reverse()));
  }
}
function crossing(gauge) {
  // The 505 flange slots lie between the two pedestrian crossings.
  const cuts = [];
  runs((source,n)=>railFootprints(cuts,source,gauge,n));
  const z = .0121;
  const stripe = (x,y,u,t) => [new V(x,y,z),new V(u,y,z),new V(u,t,z),new V(x,t,z)];
  // Ways 680230375 and 1466927746. The edge bars end 11 mm short of
  // both raised curb faces. Reserve their area before the worn stripes.
  for (const base of [-18.09,4.94]) {
    const rail = cuts.filter(q=>q.t>base-2.21 && q.b<base+5.567);
    const {draw:bar,finish} = flatCuts(z,rail);
    const edges = [];
    for (const y of [base,base+3.062]) {
      const band = stripe(-20.989,y,11.789,y+.078);
      bar(band,offwhite);
      edges.push(bounds(band.map(p=>[p.x,p.y])));
    }
    for (let i=0; i<21; i++) {
      const x=-20.83+1.553*i, w=.679;
      const wear=x> -11.83 && x<0;
      const {draw,finish}=flatCuts(z,[...edges,...rail.filter(q=>q.l<x+w+.02 && q.r>x)]);
      // Keep the old deterministic chips and colour variation. Each
      // material owns only the area still visible at the same elevation.
      for (let j=0; j<6; j++) {
        const u=x+.004+j*.112;
        for(let k=0; k<(wear?11:4); k++){
          const id=i*317+j*37+k;
          const l=u+.049*spot(id), b=base+.03+spot(id*4.22)*2.88;
          const d=.024+.052*spot(id*8.67), h=.038+.182*spot(id*1.72);
          draw([
            new V(l,b,z),new V(l+d,b-.15*h,z),
            new V(l+.91*d,b+.61*h,z),new V(l+.09*d,b+h,z),
          ],wear?greys[j%4]:damaged);
        }
      }
      for (let j=0; j<6; j++) {
        const u=x+.004+j*.112;
        const tone=wear?(j%2?0xcfc6b7:0xd9d3c8):(j%2?0xe6e4dc:0xdfdbcf);
        draw(stripe(x+j*.112,base+.078,u,base+3.062),wear?damaged:offwhite,false);
        draw(stripe(u,base+.078,x+(j+1)*.112,base+3.062),new M(tone,.16),false);
      }
      draw(stripe(x+6*.112,base+.078,x+w,base+3.062),wear?damaged:offwhite,false);
      finish();
    }
    const y=base+(base<0?-2.21:5.35);
    if(base<0)bar(stripe(.62,y,11.799,y+.217),offwhite);
    else bar(stripe(-20.981,y,-10.98,y+.217),offwhite);
    finish();
  }
}
function hatch(x, y, w, h) {
  panel(x, y, x + w, y + h, 0.011, slot);
  for (let j = 0; j < 2; j++) {
    const b = y + (h * j) / 2;
    panel(x + 0.018, b + 0.012, x + w - 0.018, b + h / 2 - 0.012, 0.0144, side);
    for (let k = 0; k < 12; k++) {
      const l = x + 0.028 + (k * (w - 0.056)) / 12;
      panel(l, b + 0.041, l + 0.009, b + h / 2 - 0.041, 0.0165, rubber);
    }
    for (const u of [x + 0.058, x + w - 0.058]) pole(u, b + 0.056, 0.015, 0.021, 0.019, dark, 6);
  }
}
function switches() {
  hatch(-5.497, -23.14, 0.688, 1.215);
  hatch(-5.474, 13.36, 0.631, 1.147);
  hatch(-7.356, -31.956, 0.507, 0.997);
  for (const [x, y] of [
    [-9.29, -24.36],
    [-3.56, -26.14],
    [0.6, 15.72],
    [-5.04, 18.19],
  ]) {
    const z = x < -8.9 ? 0.182 : 0.014;
    pole(x, y, z - 0.009, z + 0.003, 0.236, rubber, 20);
    ring(new V(x, y, z + 0.007), X, Y, 0.205, 0.01, side, 24);
    for (let j = -4; j <= 4; j++) {
      const v = j * 0.039,
        u = Math.sqrt(0.036 - v * v);
      panel(x - u, y + v - 0.006, x + u, y + v + 0.006, z + 0.009, steel);
    }
  }
}
// A single function supplies the rail pair, inset guard lips and contact
// wire. The deck and wire remain tangent to the four straight approaches.
function curve(start, c1, c2, end) {
  const a = new V(...start),
    b = new V(...c1),
    c = new V(...c2),
    d = new V(...end);
  return (t, offset, z) => {
    const s = 1 - t;
    const p = a
      .scale(s * s * s)
      .add(b.scale(3 * t * s * s))
      .add(c.scale(3 * t * t * s))
      .add(d.scale(t * t * t));
    if (offset) {
      const u = b
        .sub(a)
        .scale(s * s)
        .add(c.sub(b).scale(2 * s * t))
        .add(d.sub(c).scale(t * t))
        .unit();
      p.x -= u.y * offset;
      p.y += u.x * offset;
    }
    p.z = z;
    return p;
  };
}
const [south, north] = centres;
const curves = [
  curve([north, -22.43], [north, -11.68], [-9.15, -3.96], [-24.33, -3.96]),
  curve([-30.39, -7.04], [-12.03, -7.04], [south, -11.85], [south, -31.95]),
  curve([south, 10.05], [south, -1.56], [0.18, -7.04], [15.69, -7.04]),
  curve([19.99, -3.96], [3.94, -3.96], [north, 0.22], [north, 19.27]),
  curve([south, 19.35], [south, 2.41], [-11.48, -3.96], [-30.54, -3.96]),
];
const profile = [
  [-0.193, 0.015, concrete],
  [-0.09, 0.0156, concrete],
  [-0.078, 0.016, rubber],
  [-0.056, 0.018, side],
  [-0.038, 0.018, side],
  [-0.034, 0.015, slot],
  [0, 0.015, slot],
  [0.005, 0.022, steel],
  [0.055, 0.022, steel],
  [0.064, 0.018, side],
  [0.094, 0.0155, rubber],
  [0.196, 0.015, concrete],
];
function runs(visit) {
  for (const x of centres) visit((t,r,z) => new V(x-r,-106+t*218,z),1,0);
  for (const [i,c] of curves.entries()) visit(c,43,i+1);
}
export function rail(frog, source, gauge, n, layer) {
  const z = layer * 0.00078;
  for (let j = 0; j < n; j++) {
    const t = j / n,
      u = (j + 1) / n;
    for (const s of [-1, 1]) {
      const P = (t, q, h) => source(t, s * (gauge + q), h + z);
      for (let k = 1; k < profile.length; k++) {
        const [q, h, m] = profile[k - 1],
          [r, b] = profile[k];
        const a = s < 0 ? u : t,
          c = s < 0 ? t : u;
        frog(P(a, q, h), P(c, q, h), P(c, r, b), P(a, r, b), m);
      }
    }
  }
}
function overhead() {
  group('Spadina / contact frogs, insulated pull-offs and wire registration');
  for (const y of [-95, -73, -51, -29, 18, 40, 62, 84]) {
    const centre = new V(-5.16, y, 6.08);
    for (const [x, rail] of [
      [-21, south],
      [11.8, north],
    ]) {
      const foot = new V(x, y, 6.98),
        s = Math.sign(x + 5);
      rod(centre, foot, 0.012, wire, 5);
      for (const t of [0.17, 0.66]) {
        const v = foot.sub(centre);
        const a = centre.add(v.scale(t));
        rod(a, a.add(v.unit().scale(0.121)), 0.043, dark, 6);
        rod(a.add(v.unit().scale(0.04)), a.add(v.unit().scale(0.084)), 0.055, silver, 6);
      }
      const clamp = new V(rail, y, 5.74);
      rod(new V(rail + s * 1.29, y, 6.242), clamp, 0.019, silver, 6);
      rod(clamp.sub(Y.scale(0.094)), clamp.add(Y.scale(0.094)), 0.029, dark, 7);
    }
  }
  for (const [id, get] of curves.entries()) {
    const southwest = id < 2,
      west = southwest || id === 4;
    const anchor = new V(west ? -22 : 13, southwest ? -12.54 : 1.54, 7.211);
    for (let j = 0; j < 18; j++) {
      const p = get(j / 18, 0, 5.74),
        q = get((j + 1) / 18, 0, 5.74);
      rod(p, q, 0.015, wire, 6);
      if (j % 4 === 1) {
        rod(p, anchor, 0.009, wire, 5);
        const d = anchor.sub(p).unit();
        rod(p.add(d.scale(0.432)), p.add(d.scale(0.542)), 0.038, dark, 6);
        rod(p.add(d.scale(0.53)), p.add(d.scale(0.563)), 0.052, silver, 6);
        rod(p.add(Z.scale(-0.019)), p.add(Z.scale(0.088)), 0.047, dark, 7);
      }
    }
    for (const t of [0.019, 0.981]) {
      const q = get(t, 0, 5.74);
      rod(get(t - 0.015, 0, 5.77), get(t + 0.015, 0, 5.77), 0.043, dark, 6);
      rod(q, anchor, 0.012, wire, 6);
      rod(q.add(Z.scale(-0.009)), q.add(Z.scale(0.108)), 0.064, side, 8);
    }
  }
}
export function junction(frog, gauge) {
  group('Dundas × Spadina / two ramps, rail slab and worn crossings');
  redBed();
  crossing(gauge);
  switches();
  group('Dundas × Spadina / five turnouts and double track');
  runs((source,n,i) => rail(frog,source,gauge,n,i));
  overhead();
  streetcarStops();
}
