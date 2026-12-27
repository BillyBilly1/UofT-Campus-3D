// The south elevation looks along -Y. Cut the opening through the wall,
// turn the reveals, then set the sash in front of the recessed room.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../../simulation/campus/coordinates.js';
import { B, face, quad, rod } from '../../core/geometry.js';
import { glazing, upperPane } from '../interiors.js';
import { Dice, place } from '../design.js';

export const stone = new M(0xa17a69, 0.0216),
  brown = new M(0x895c50, 0.0216);
export const cut = new M(0xb78d78, 0.0212),
  shadow = new M(0x774b40, 0.0212);
export const trim = new M(0xa37b6a, 0.0212),
  iron = new M(0x35363a, 0.51);
export const bronze = new M(0x705747, 0.43),
  copper = new M(0x587b77, 0.36);
export const slate = new M(0x474f59, 0.22),
  lead = new M(0x41474a, 0.39);
export const wood = new M(0x55352c, 0.0218),
  warm = new M(0xffdfaa, 1.94);
export const sides = [-1, 1];
const stones = [cut, trim, new M(0xc08369, 0.0212), new M(0xb77964, 0.0212), new M(0xc78a74, 0.0212)];
const blinds = [0x525052, 0x686466, 0x928375, 0x434548, 0x71645b];

export function elevation(x, y, dir, fn) {
  place(new V(x, y), [X, Y, X.scale(-1), Y.scale(-1)][dir], fn);
}

export function panel(a, b, y, z, h, m = stone) {
  if (b - a > 0.001 && h - z > 0.001) face(new V(a, y, z), X.scale(b - a), Z.scale(h - z), m);
}

export function cornice(a, b, y, z, d = 0.37) {
  B(a, y - d * 0.55, z - 0.37, b, y + 0.1, z - 0.17, trim);
  B(a, y - d * 0.72, z - 0.17, b, y + 0.12, z - 0.085, shadow);
  B(a, y - d, z - 0.085, b, y + 0.14, z + 0.105, cut);
  B(a, y - d - 0.035, z + 0.105, b, y + 0.18, z + 0.16, lead);
}

// Half-circle spandrel, with a curved soffit that can extend through
// an entire portico. One tessellation for the glass and the masonry.
export function arch(x, y, z, r, h, depth, m = stone, glass = null, n = 16) {
  for (let i = 0; i < n; i++) {
    const point = (j, d) => new V(x + r * Math.cos((j * Math.PI) / n), y + d, z + r * Math.sin((j * Math.PI) / n));
    const a = point(i, 0),
      b = point(i + 1, 0),
      c = point(i + 1, depth),
      d = point(i, depth);
    quad(b, a, new V(a.x, y, h), new V(b.x, y, h), m);
    quad(a, b, c, d, shadow);
    if (glass) quad(new V(x, y + depth, z), d, c, c, glass);
    // Pedestrians can also see the reverse spandrel from inside a carriage porch.
    else quad(d, c, new V(c.x, y + depth, h), new V(d.x, y + depth, h), m);
  }
}

// Projecting archivolts, individual wedge faces and recessed mortar joints.
export function mould(x, y, z, r, width, depth, full = false, n = 17, stoneset = stones) {
  const step = (Math.PI * (full ? 2 : 1)) / n;
  const at = (i, radius, d) => new V(x + radius * Math.cos(i * step), y - d, z + radius * Math.sin(i * step));
  for (let i = 0; i < n; i++) {
    const d = depth * (i === n >> 1 && !full ? 1.23 : 0.96 + 0.024 * (i % 3));
    const a = at(i, r, d),
      b = at(i, r + width, d),
      c = at(i + 1, r + width, d),
      e = at(i + 1, r, d);
    const m = stoneset[(i * 3 + 1) % stoneset.length];
    // Chamfer both arrises of the rusticated ring. The central key stands
    // proud of the surrounding stones, with a separate dressed edge.
    if (r > .42 && width > .1 && d > .055) {
      const bevel=Math.min(.038,width*.218);
      for(const t of [r+bevel,r+width-bevel]){
        const radial=t<r+width*.5?-1:1;
        const low=t+bevel*.81*radial;
        quad(at(i+.051,low,d),at(i+.051,t,d+bevel),at(i+.949,t,d+bevel),at(i+.949,low,d),radial<0?shadow:cut);
        quad(at(i+.051,t,d+bevel),at(i+.051,t-.53*bevel*radial,d),at(i+.949,t-.53*bevel*radial,d),at(i+.949,t,d+bevel),m);
      }
      if(width>.45){
        const shoulder=r+width*.5;
        for(const sign of sides) {
          const lo=at(i+.1,shoulder,d+.005), hi=at(i+.9,shoulder,d+.005);
          const middle=at(i+.5,shoulder+.24*width*sign,d+.042);
          const ridge=at(i+.5,shoulder,d+.093);
          quad(lo,middle,hi,ridge,sign<0?trim:cut);
        }
      }
    }
    quad(a, b, c, e, m);
    quad(e, at(i + 1, r, 0), at(i, r, 0), a, shadow);
    quad(b, at(i, r + width, 0), at(i + 1, r + width, 0), c, m);
    if (width > 0.21) {
      quad(a, at(i, r, 0), at(i, r + width, 0), b, shadow);
      quad(a, b, at(i + 0.033, r + width, d + 0.004), at(i + 0.033, r, d + 0.004), shadow);
    }
  }
}

export function room(a, b, y, z, h, depth, seed) {
  const tone = new M(blinds[seed % blinds.length], 0.3791 + 0.00001 * (seed % 61));
  panel(a, b, y + depth, z, h, tone);
  face(new V(a, y, z), Y.scale(depth), Z.scale(h - z), shadow);
  face(new V(b, y, z), Z.scale(h - z), Y.scale(depth), shadow);
  face(new V(a, y, z), X.scale(b - a), Y.scale(depth), trim);
  face(new V(a, y, h), Y.scale(depth), X.scale(b - a), shadow);
  if (seed % 3 !== 0) {
    const bottom = h - (h - z) * (0.17 + 0.092 * (seed % 5));
    panel(a, b, y + depth * 0.47, bottom, h, new M(seed % 2 ? 0xb0a290 : 0x857971, 0.0218));
    panel(a, b, y + depth * 0.47 - 0.01, bottom, bottom + 0.052, iron);
  }
  if (depth > 1.2) {
    const top = z + 0.63;
    B(a + 0.14, y + depth * 0.54, top - 0.12, b - 0.14, y + depth - 0.08, top, wood);
    for (let j = 0; j < 3; j++)
      panel(
        a + 0.19 + j * 0.105,
        a + 0.28 + j * 0.105,
        y + depth * 0.61,
        top,
        top + 0.23 + j * 0.045,
        j === 1 ? shadow : bronze,
      );
  }
}

export function bay(a, b, y, base, top, width, z, h, round = false, m = stone, lights = 1) {
  const x = (a + b) / 2,
    r = width / 2,
    l = x - r,
    u = x + r,
    spring = h - (round ? r : 0);
  const seed = Math.floor(Math.abs(31 * x + 67 * y + 17 * z + 4051));
  const glass = glazing(z < 6 ? -6 : upperPane);
  const d = 0.34;
  panel(a, l, y, base, top, m);
  panel(u, b, y, base, top, m);
  panel(l, u, y, base, z, m);
  room(l, u, y, z, h, z < 6 ? 1.85 : 1.12, seed);
  panel(l, u, y + d, z, spring, glass);
  if (round) {
    arch(x, y, spring, r, top, d, m, glass, 10);
    mould(x, y, spring, r, Math.min(0.29, (b - u) * 0.83), 0.105, false, 11);
  } else {
    panel(l, u, y, h, top, m);
    B(l - 0.15, y - 0.09, h, u + 0.15, y + 0.04, h + 0.215, trim);
  }
  B(l - 0.16, y - 0.219, z - 0.165, u + 0.16, y + 0.24, z, cut);
  for (const t of [l, u]) {
    panel(t - 0.062, t + 0.062, y + d - 0.049, z, spring, wood);
    if (width > 1.65) B(t - 0.085, y - 0.083, z, t + 0.085, y + 0.028, spring, trim);
  }
  const cross = round ? spring : z + 0.68 * (h - z);
  // Recessed sash pockets with a narrow light-facing return, sloping
  // stone wash and drip below each sill.
  quad(new V(l-.12,y-.251,z-.042),new V(u+.12,y-.251,z-.042),new V(u+.12,y+.261,z+.008),new V(l-.12,y+.261,z+.008),trim);
  B(l-.145,y-.227,z-.158,u+.145,y-.208,z-.137,shadow);
  for(const s of sides){
    const a=x+s*r;
    B(a-s*.018,y+.042,z,a+s*.027,y+.269,spring,shadow);
    B(a-s*.039,y+.212,z,a+s*.019,y+.239,spring,cut);
  }
  panel(l, u, y + d - 0.056, cross - 0.058, cross + 0.058, wood);
  for (let j = 1; j < lights; j++) {
    const t = l + (width * j) / lights;
    const end = spring + (round ? Math.sqrt(r * r - (t - x) ** 2) : 0);
    panel(t - 0.059, t + 0.059, y + d - 0.063, z, end, wood);
  }
  if (round && width > 1.87)
    panel(l, u, y + d - 0.057, z + 0.62 * (spring - z), z + 0.62 * (spring - z) + 0.073, bronze);
}

export function row(a, b, y, base, top, n, width, z, h, round = false, m = stone, lights = 1) {
  for (let j = 0; j < n; j++)
    bay(a + ((b - a) * j) / n, a + ((b - a) * (j + 1)) / n, y, base, top, width, z, h, round, m, lights);
}

// Round windows have an actual circular opening all the way to the pane.
export function oculus(a, b, y, base, top, z, r, rose = false) {
  const x = (a + b) * 0.5,
    n = 32,
    glass = glazing(upperPane);
  room(x - r, x + r, y, z - r, z + r, 1.13, 6);
  for (let i = 0; i < n; i++) {
    const point = (j, d) =>
      new V(x + r * Math.cos((j * 2 * Math.PI) / n), y + d, z + r * Math.sin((j * 2 * Math.PI) / n));
    const p = point(i, 0),
      q = point(i + 1, 0),
      u = point(i, 0.27),
      v = point(i + 1, 0.27);
    const h = i < n / 2 ? top : base;
    quad(p, new V(p.x, y, h), new V(q.x, y, h), q, stone);
    quad(p, q, v, u, shadow);
    quad(new V(x, y + 0.27, z), u, v, v, glass);
  }
  panel(a, x - r, y, base, top);
  panel(x + r, b, y, base, top);
  mould(x, y, z, r, 0.16, 0.19, true, n, [cut]);
  mould(x, y, z, r + 0.17, 0.126, 0.107, true, n, [trim]);
  for (let j = 0; j < (rose ? 8 : 4); j++) {
    const t = (j * Math.PI) / (rose ? 4 : 2);
    const v = new V(Math.cos(t), 0, Math.sin(t));
    const o = new V(x, y + (rose ? -0.078 : 0.19), z);
    rod(o, o.add(v.scale(r)), rose ? 0.081 : 0.044, rose ? cut : wood, 5);
    if (rose) {
      const f = o.add(v.scale(0.85 * r));
      for (const s of sides)
        rod(f, f.add(v.scale(0.08)).add(new V(-v.z, 0, v.x).scale(0.17 * s)), 0.093, cut, 5, 0.055);
    }
  }
  if (rose) {
    mould(x, y - 0.09, z, 0.39, 0.145, 0.12, true, 20, [cut]);
    rod(new V(x, y, z), new V(x, y - 0.31, z), 0.26, trim, 12, 0.12);
  }
}

// Short drums and capitals on engaged shafts. At upper storeys only
// model the turned profile, keeping the vertical seams on the stone.
export function shaft(x, y, z, h, r, fluted = false) {
  const e = Math.min((h - z) * 0.23, r * 0.98);
  const turn = (lo, hi, a, b, m) => rod(new V(x, y, lo), new V(x, y, hi), a * r, m, 10, b * r);
  turn(z, z + 0.39 * e, 1.38, 1.39, trim);
  turn(z + 0.39 * e, z + e, 1.29, 1, cut);
  turn(z + e, h - e, 1, 0.945, fluted ? brown : trim);
  if (fluted) for (let j = z + e + 0.45; j < h - e - 0.08; j += 0.59) turn(j, j + 0.062, 1.019, 1.04, shadow);
  turn(h - e, h - 0.81 * e, 1.085, 1.085, cut);
  turn(h - 0.81 * e, h - 0.3 * e, 1, 1.38, trim);
  turn(h - 0.3 * e, h, 1.45, 1.45, cut);
}

export function balustrade(a, b, y, z) {
  B(a, y - 0.24, z, b, y + 0.24, z + 0.2, trim);
  B(a, y - 0.24, z + 0.91, b, y + 0.24, z + 1.07, cut);
  B(a, y - 0.255, z + 1.07, b, y + 0.255, z + 1.12, lead);
  const count = Math.ceil((b - a) / 0.38);
  for (let i = 0; i <= count; i++) {
    const x = a + (i * (b - a)) / count;
    rod(new V(x, y, z + 0.2), new V(x, y, z + 0.53), 0.102, trim, 6, 0.065);
    rod(new V(x, y, z + 0.53), new V(x, y, z + 0.91), 0.065, cut, 6, 0.124);
  }
}

export function gable(x, y, z, r, h, depth) {
  const a = new V(x - r, y, z),
    b = new V(x + r, y, z),
    tip = new V(x, y, h),
    back = Y.scale(depth);
  quad(a, b, tip, tip, stone);
  quad(b.add(back), a.add(back), tip.add(back), tip.add(back), stone);
  rough(x - r, x + r, y, z + 0.045, h - 0.27, (x0, x1, t) => {
    const extent = r * (1 - (t + 0.324 - z) / (h - z));
    return x0 > x - extent && x1 < x + extent;
  });
  for (const p of [a, b]) {
    if (p === a) face(p, tip.sub(p), back, slate);
    else face(p, back, tip.sub(p), slate);
    rod(p, tip, 0.154, cut, 6);
    rod(p.add(Z.scale(0.147)), tip.add(Z.scale(0.147)), 0.102, lead, 6);
  }
  B(x - r - 0.1, y - 0.18, z - 0.21, x + r + 0.1, y + 0.08, z + 0.06, trim);
}

// Four slopes, dressed hips, horizontal slate courses and a short ridge.
export function hip(a, b, y, v, z, h, insetX, insetY, skylight = false) {
  const corners = [new V(a, y, z), new V(b, y, z), new V(b, v, z), new V(a, v, z)];
  const ends = corners.map(
    (p, i) => new V(p.x + (i === 0 || i === 3 ? 1 : -1) * insetX, p.y + (i < 2 ? 1 : -1) * insetY, h),
  );
  B(a, y, z - 0.31, b, v, z, lead);
  const tiles = [slate, new M(0x535b65, 0.22), new M(0x495159, 0.22), new M(0x555a60, 0.22)];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    const at = (k, t) => corners[k].add(ends[k].sub(corners[k]).scale(t));
    const rows = Math.ceil((h - z) / 0.39);
    for (let k = 0; k < rows; k++) {
      const t = k / rows,
        u = (k + 1) / rows;
      const glass = skylight && t >= 0.49 && t < 0.69;
      quad(at(i, t), at(j, t), at(j, u), at(i, u), glass ? new M(0x39565a, 0.49) : tiles[(k * 7 + i) % 4]);
    }
    if (skylight) {
      const count = Math.ceil(corners[i].sub(corners[j]).len() / 0.77);
      for (let k = 1; k < count; k++) {
        const p = (t) =>
          at(i, t).add(
            at(j, t)
              .sub(at(i, t))
              .scale(k / count),
          );
        rod(p(0.49), p(0.71), 0.049, copper, 5);
      }
    }
    rod(corners[i], ends[i], 0.107, lead, 6);
    rod(ends[i], ends[j], 0.109, lead, 6);
  }
  quad(...ends, slate);
}

// Rough-faced Credit Valley sandstone. Individually pitched edges are most
// visible on the piers, entrance spandrels and raking gables.
export function rough(a, b, y, z, h, allow = () => true) {
  const dice = new Dice(43076 + Math.round(73 * a + 791 * y + 31 * z));
  const n = Math.ceil((h - z) / 0.316);
  for (let i = 0; i < n; i++) {
    const bottom = z + ((h - z) * i) / n + 0.006,
      top = z + ((h - z) * (i + 1)) / n - 0.009;
    let x = a;
    while (x < b - 0.06) {
      let end = x + dice.sample(0.483, 1.173);
      if (end > b - 0.23) end = b;
      const l = x + 0.011,
        r = end - 0.011;
      x = end;
      if (!allow(l, r, bottom)) continue;
      const d = y - dice.sample(0.033, 0.082);
      const m = new M(dice.tint(0xac7c6b, 0.132), 0.0212);
      const p = new V(l + 0.018, d, bottom + 0.028),
        q = new V(r - 0.016, d + 0.008, bottom + 0.015);
      const u = new V(r - 0.024, d - 0.009, top - 0.017),
        v = new V(l + 0.016, d + 0.009, top - 0.026);
      quad(p, q, u, v, m);
      quad(v, u, new V(r, y, top), new V(l, y, top), m);
      quad(new V(l, y, bottom), new V(r, y, bottom), q, p, shadow);
      quad(q, new V(r, y, bottom), new V(r, y, top), u, m);
      quad(new V(l, y, bottom), p, v, new V(l, y, top), trim);
    }
  }
}
