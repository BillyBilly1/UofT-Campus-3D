import {parlour,fitParlour} from './beverley-parlours.js';
import {revealAt,entryDetail} from './beverley-reveals.js';
// +s along the municipal edge, positive r into the room. All glazing
// has a return, floor, soffit and back wall. Window dimensions in metres.
// Transom divisions, the furnishings and stair rises are interpretations.
import {
  v,
  B,
  place,
  quad,
  tri,
  panel,
  under,
  side,
  casing,
  pipe,
  rod,
  paint,
  wall,
  lead,
  iron,
  brass,
  zinc,
  cream,
  limestone,
  ash,
  glow,
  stone,
  slate,
  maple,
  fir,
  shadow,
  deep,
  ink,
  glazing,
} from './detail.js';
import { door } from './market-joinery.js';
import { entrySet } from './beverley-plan.js';
const darkGlass = glazing(-7);

function room(a, b, z, h, d, kind, m, key) {
  const c = (a + b) / 2,
    w = b - a;
  panel(a, b, d, z, h, kind === 'work' ? ash : kind === 'books' ? fir : kind === 'lace' ? deep : shadow);
  side(a, -0.003, d, z, h, limestone);
  side(b, -0.003, d, z, h, limestone, true);
  under(a, b, -0.004, d, z, stone);
  under(a, b, -0.004, d, h, cream, true);
  if(key)return fitParlour(key,a,b,z,h,d);
  // Dressed windows are confined to the street face. Clerestories and
  // back stairs get the narrower recess, clear sill and deep return.
  if (kind === 'books' || kind === 'work') {
    const t = z + (h - z) * 0.314;
    B(a + 0.061, d * 0.402, t - 0.067, b - 0.054, d - 0.075, t, maple);
    if (kind === 'work') {
      B(c - 0.143, d * 0.661, t, c + 0.143, d * 0.746, t + 0.037, lead);
      B(c - 0.027, d * 0.685, t, c + 0.027, d * 0.748, t + 0.25, zinc);
      B(c - 0.267, d * 0.639, t + 0.176, c + 0.267, d * 0.702, t + 0.476, ink);
      panel(c - 0.247, c + 0.247, d * 0.633, t + 0.196, t + 0.451, ash);
    } else {
      for (const k of [0, 1, 2, 3, 4]) {
        const x = a + 0.096 + k * 0.079;
        B(
          x,
          d * 0.522,
          t,
          x + 0.067,
          d * 0.67,
          t + [0.241, 0.318, 0.294, 0.265, 0.299][k],
          [lead, wall.red, cream, paint.bottle, fir][k],
        );
      }
      pipe(b - 0.235, d * 0.671, t, t + 0.34, 0.017, brass, 5);
      rod(v(b - 0.235, d * 0.671, t + 0.235), v(b - 0.235, d * 0.671, t + 0.424), 0.12, glow, 7, 0.062);
    }
  } else if (kind === 'lace') {
    const u = Math.min(0.34, w * 0.226);
    for (const s of [1, -1]) {
      const x = s === 1 ? a : b;
      for (let j = 0; j < 4; j++) {
        const l = x + (s * u * j) / 4,
          r = l + (s * u) / 4;
        const p = (q, y) => v(q, 0.461 + (y & 1) * 0.043, z + 0.043);
        const t = p(l, j),
          b = p(r, j + 1);
        const top = v(0, 0, h - z - 0.106);
        if (s > 0) quad(t, b, b.add(top), t.add(top), paint.ivory);
        else quad(b, t, t.add(top), b.add(top), paint.ivory);
      }
    }
    B(a + 0.021, 0.418, h - 0.174, b - 0.028, 0.512, h - 0.136, maple);
  } else if (kind === 'blind') {
    const h0 = h - (h - z) * 0.287;
    panel(a, b, 0.413, h0, h, cream);
    for (let s = h0; s < h; s += 0.094) under(a + 0.01, b - 0.01, 0.37, 0.418, s, ash, true);
    B(a, 0.377, h0 - 0.028, b, 0.432, h0 + 0.013, m);
  } else if (kind === 'plant') {
    B(c - 0.217, 0.341, z + 0.011, c + 0.215, 0.786, z + 0.073, fir);
    rod(v(c, 0.539, z + 0.074), v(c, 0.539, z + 0.264), 0.093, wall.warm, 8, 0.142);
    for (const [dx, dy, dz] of [
      [-0.19, 0.015, 0.566],
      [0.104, -0.047, 0.678],
      [0.014, 0.092, 0.554],
      [0.156, 0.029, 0.401],
      [-0.083, -0.041, 0.475],
    ]) {
      const a = v(c, 0.54, z + 0.235),
        b = v(c + dx, 0.54 + dy, z + dz);
      const p = a.add(b).scale(0.5);
      quad(a, p.add(v(0.059, 0.038, 0.084)), b, p.add(v(-0.062, -0.023, 0.103)), paint.spruce);
    }
  }
}

export function archHead(x, r, z, h, m, n = 10) {
  const at = (k, u, d) => v(x - (r + u) * Math.cos((Math.PI * k) / n), d, z + (h + u) * Math.sin((Math.PI * k) / n));
  for (let i = 0; i < n; i++) {
    const d = i === n / 2 ? -0.156 : -0.094;
    const a = at(i, 0, d),
      b = at(i + 1, 0, d),
      c = at(i + 1, 0.109, d),
      q = at(i, 0.109, d);
    quad(a, b, c, q, m);
    quad(b, a, at(i, 0, 0.013), at(i + 1, 0, 0.013), stone);
    quad(q, c, at(i + 1, 0.109, 0.011), at(i, 0.109, 0.011), m);
    if (i > 0) quad(a, at(i + 0.04, 0, d - 0.002), at(i + 0.04, 0.108, d - 0.002), q, ash);
  }
}
// Opening, from sill to head only. Use a divided unit for the tall
// parlour windows and a high hopper for the kitchen / cellar units.
export function casement(a, b, z, h, m, kind = 'plain', n = 1, trim = limestone, full = true, key) {
  const w = b - a,
    depth = full ? Math.min(1.81, 0.981 + 0.36 * w) : 0.782;
  room(a, b, z, h, depth, kind, m,key);
  panel(a, b, 0.174, z, h, darkGlass);
  casing(a, b, 0.057, z, h, m, full ? 0.063 : 0.046);
  if (full) {
    for (const x of [a + 0.057, b - 0.057]) side(x, 0.056, 0.181, z + 0.043, h - 0.049, m, x > (a + b) / 2);
    under(a, b, 0.046, 0.182, z + 0.049, m);
    under(a, b, 0.046, 0.182, h - 0.057, m, true);
  }
  for (let j = 1; j < n; j++) {
    const x = a + (w * j) / n;
    if (full) B(x - 0.024, 0.034, z, x + 0.023, 0.187, h, m);
    else panel(x - 0.03, x + 0.03, 0.047, z, h, m);
  }
  if (h - z > 1.047) {
    const t = z + (h - z) * (n > 1 ? 0.739 : 0.541);
    panel(a, b, 0.043, t - 0.026, t + 0.024, m);
    under(a, b, 0.04, 0.181, t - 0.025, m, true);
    if (full) under(a, b, 0.04, 0.181, t + 0.024, m);
  }
  if (full) {
    B(a - 0.079, -0.126, z - 0.124, b + 0.078, 0.074, z + 0.014, trim);
    panel(a - 0.067, b + 0.065, -0.129, z - 0.096, z - 0.077, ash);
  } else {
    panel(a - 0.034, b + 0.034, -0.059, z - 0.091, z + 0.012, trim);
    under(a - 0.034, b + 0.034, -0.059, 0.163, z + 0.012, trim);
  }
}
function steps(p, m) {
  const { l, r, n, h, landing, out } = p,
    a = l - 0.147,
    b = r + 0.147;
  B(a, -landing, 0.116, b, 0.046, h, stone);
  under(a, b, -landing, 0.041, h + 0.002, limestone);
  for (let i = 0; i < n; i++) {
    const start = -out + i * 0.282,
      t = 0.142 + (i + 1) * 0.152;
    B(a, start, 0.112, b, start + 0.283, t, stone);
    B(a - 0.01, start - 0.014, t - 0.035, b + 0.012, start + 0.269, t + 0.001, limestone);
  }
  if (n <= 1) return;
  for (const x of [l - 0.105, r + 0.105]) {
    for (const [y, z] of [
      [-0.059, h],
      [-landing, h],
      [-out + 0.066, 0.294],
    ]) {
      pipe(x, y, z, z + 0.916, 0.024, iron, 6);
      pipe(x, y, z + 0.849, z + 0.891, 0.036, m, 6);
      B(x - 0.041, y - 0.043, z, x + 0.041, y + 0.043, z + 0.074, lead);
    }
    for (const z of [0.15, 0.891]) {
      rod(v(x, -0.028, h + z), v(x, -landing, h + z), 0.021, iron, 6);
      rod(v(x, -landing, h + z), v(x, -out + 0.052, 0.294 + z), 0.021, iron, 6);
    }
    for (let k = 1; k < n; k++) {
      const y = -out + 0.059 + 0.282 * k,
        t = 0.294 + k * 0.152;
      pipe(x, y, t + 0.092, t + 0.873, 0.011, iron, 5);
    }
  }
}

function porch(p, t, skin, colour, style) {
  const { s, l, r, h, n, out, landing } = p;
  const treatment=revealAt(p);
  if(treatment)style=treatment[0];
  steps(p, colour);
  const top = Math.min(t - 0.237, h + (style === 'school' ? 2.934 : 2.473));
  place(v(0, 0, h - 0.142), v(1, 0), () => {
    const plateFace=p.id===141265&&p.no==='93'?-.221:p.id===140966&&p.no==='39'?-.143:undefined;
    door({ a: l, b: r, d: p.d, no: p.no, plateFace, king: p.id===141293 }, top - h + 0.142, colour, p.panelled, treatment?.[1]??colour, p.id===141233||p.id===141273);
  });
  entryDetail(p,top);
  panel(l, r, 0, top, t, skin);
  if (style === 'stone' || style === 'arches') {
    archHead(s, (r - l) / 2 + 0.04, top + 0.039, Math.min(0.326, t - top - 0.121), limestone);
    for (const x of [l - 0.104, r + 0.104]) {
      B(x - 0.058, -0.13, h, x + 0.058, 0.054, top, limestone);
      B(x - 0.099, -0.171, top - 0.172, x + 0.099, 0.029, top - 0.034, cream);
    }
  } else if (style === 'gable' || style === 'shed') {
    const a = l - 0.245,
      b = r + 0.245,
      start = -Math.max(landing + 0.094, 0.65);
    B(a, start, top + 0.09, b, 0.066, top + 0.171, colour);
    under(a, b, start, 0.049, top + 0.089, cream, true);
    if (style === 'gable') {
      const apex = 0.452;
      tri(v(a, start, top + 0.17), v(b, start, top + 0.17), v(s, start, top + 0.17 + apex), skin);
      for (const [i, j, k, q] of [
        [a, 0, s, apex],
        [s, apex, b, 0],
      ]) {
        quad(
          v(i, start - 0.037, top + 0.171 + j),
          v(k, start - 0.037, top + 0.171 + q),
          v(k, 0.033, top + 0.171 + q),
          v(i, 0.033, top + 0.171 + j),
          slate,
        );
        rod(v(i, start - 0.057, top + 0.174 + j), v(k, start - 0.057, top + 0.174 + q), 0.054, cream, 5);
      }
    } else {
      quad(
        v(a, start - 0.02, top + 0.172),
        v(b, start - 0.02, top + 0.172),
        v(b, 0.07, top + 0.369),
        v(a, 0.07, top + 0.369),
        slate,
      );
      // Side cheek boards run between the sloped sheet and the
      // underside. Both ends of each diagonal bear on a solid cleat.
      const back=top+.365;
      for (const x of [a + 0.064, b - 0.064]){
        B(x-.044,-.077,top-.581,x+.044,.018,top-.354,colour);
        B(x-.046,start+.017,top+.019,x+.046,start+.148,top+.109,colour);
        rod(v(x,-.046,top-.503), v(x,start+.069,top+.058),.033,colour,6);
      }
      for(const x of [a,b]){
        const p=v(x,start,top+.17),q=v(x,.066,top+.17),r=v(x,.066,back);
        if(x===a)tri(p,r,q,colour);else tri(p,q,r,colour);
      }
    }
    pipe(s, start / 2, top + 0.042, top + 0.097, 0.073, glow, 8);
  } else if (style !== 'school') {
    B(l - 0.142, -0.116, top + 0.063, r + 0.142, 0.068, top + 0.161, limestone);
  }
  if (n > 0) {
    const x = l - 0.206;
    B(x - 0.057, -0.095, h + 1.114, x + 0.055, 0.011, h + 1.243, ink);
    B(x - 0.024, -0.113, h + 1.153, x + 0.019, -0.094, h + 1.196, brass);
  }
}

// Facade row. Window strips are [station,width,divisions,fit,head].
// The door pockets and the railings use the same stations as the plan.
export function row(
  id,
  i,
  w,
  lo,
  hi,
  skin,
  frame,
  sill,
  head,
  windows,
  doors = 'lintel',
  trim = limestone,
  full = true,
) {
  const cuts = windows.map(([x, b, n, kind, cap],j) => ({ key:lo===0&&full?parlour(id,i,j):null, l: x - b / 2, r: x + b / 2, n, kind, cap }));
  if (lo === 0) for (const p of entrySet(id, i)) cuts.push({ l: p.l, r: p.r, p });
  let at = 0;
  for (const { l, r, n, kind, cap, p, key } of cuts.sort((a, b) => a.l - b.l)) {
    if (l < at - 0.001 || r > w + 0.002) throw Error('Measured bay overlap ' + [id, i, w, at, l, r]);
    panel(at, l, 0, lo, hi, skin);
    if (p) porch(p, hi, skin, frame, doors);
    else {
      panel(l, r, 0, lo, sill, skin);
      panel(l, r, 0, head, hi, skin);
      casement(l, r, sill, head, frame, kind, n, trim, full,key);
      if (cap === 'arch') archHead((l + r) / 2, (r - l) / 2, head, 0.144, trim);
      else if (cap === 'key') {
        B(l - 0.111, -0.083, head, r + 0.111, 0.028, head + 0.134, trim);
        B((l + r) / 2 - 0.094, -0.139, head - 0.019, (l + r) / 2 + 0.093, 0.011, head + 0.159, cream);
      } else if (full && cap !== 'plain') B(l - 0.041, -0.061, head, r + 0.049, 0.019, head + 0.089, trim);
    }
    at = r;
  }
  panel(at, w, 0, lo, hi, skin);
}

export function coping(w, z, skin, cornice, dentils = false) {
  B(-0.018, -0.135, z - 0.196, w + 0.018, 0.059, z - 0.072, cornice);
  B(-0.046, -0.223, z - 0.079, w + 0.046, 0.118, z + 0.023, lead);
  if (dentils) {
    const count = Math.max(2, Math.round(w / 0.423));
    for (let k = 0; k < count; k++) {
      const u = (w * (k + 0.5)) / count;
      B(u - 0.065, -0.143, z - 0.326, u + 0.065, 0.021, z - 0.192, cornice);
      panel(u - 0.042, u + 0.042, -0.146, z - 0.287, z - 0.217, skin);
    }
  }
}
export function downpipe(s, z, m = zinc) {
  pipe(s, -0.131, 0.32, z - 0.456, 0.05, m, 7);
  rod(v(s, -0.131, 0.32), v(s, -0.359, 0.186), 0.05, m, 7);
  rod(v(s, -0.131, z - 0.456), v(s, -0.183, z - 0.119), 0.05, m, 7);
  for (const h of [0.725, 2.393, z - 0.992]) B(s - 0.065, -0.172, h, s + 0.065, 0.012, h + 0.058, m);
}
export function hipRoof(l, r, y, t, z, rise, run, m = slate) {
  const x = (l + r) / 2,
    b = (y + t) / 2;
  const k = Math.min((r - l) * 0.468, run);
  const p = v(l, y, z),
    q = v(r, y, z),
    u = v(r, t, z),
    s = v(l, t, z),
    a = v(l + k, b, z + rise),
    d = v(r - k, b, z + rise);
  quad(p, q, d, a, m);
  tri(q, u, d, m);
  quad(u, s, a, d, m);
  tri(s, p, a, m);
  rod(a, d, 0.067, lead, 6);
  for (const [i, j] of [
    [p, a],
    [q, d],
    [u, d],
    [s, a],
  ])
    rod(i, j, 0.037, lead, 5);
  under(l, r, y, t, z, deep, true);
}
export function attic(x, w, z, h, run, m) {
  const a = x - w / 2,
    b = x + w / 2,
    y = -0.174;
  tri(v(a, y, z), v(b, y, z), v(x, y, z + h), m);
  for (const [i, j, k, q] of [
    [a, 0, x, h],
    [x, h, b, 0],
  ]) {
    quad(v(i, y - 0.079, z + j), v(k, y - 0.079, z + q), v(k, run, z + q), v(i, run, z + j), slate);
    rod(v(i, y - 0.132, z + j), v(k, y - 0.132, z + q), 0.071, cream, 6);
  }
  tri(v(x, run, z + h), v(b, run, z), v(a, run, z), m);
  if (w > 1.5 && h > 0.512) {
    const c = Math.min(w * 0.129, 0.336);
    B(x - c, -0.217, z + 0.064, x + c, -0.174, z + h * 0.566, deep);
    for (let t = z + 0.122; t < z + h * 0.551; t += 0.085) panel(x - c, x + c, -0.228, t, t + 0.028, cream);
  }
}
