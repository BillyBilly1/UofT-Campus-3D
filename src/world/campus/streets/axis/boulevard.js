import {raisedGrate} from '../../downtown/streets/axis-grates.js';
import { courtTrees } from '../../buildings/axis-civic/plan.js';
// Heritage Landscape Study B27–B37, existing conditions, compared to OSM
// tree wells and city EWMS. The 1962 drawings include many lost features.
import {
  B,
  M,
  X,
  Y,
  v,
  quad,
  rod,
  pair,
  group,
  place,
  inscription,
  lead,
  brass,
  zinc,
  cream,
  oak,
  ash,
  charcoal,
} from '../../buildings/bloor/detail.js';
import { Tree } from '../../landscape/grove.js';
import { trees } from '../../../../simulation/campus/axis-trees.js';
import { beds, seats, vents, profile, islands, islandWidth, islandSpans } from '../../../../simulation/campus/axis-profile.js';
import { paving } from './paving.js';
import { facilities } from './fixtures.js';
const coping = new M(0xd3c8b5, 0.0212),
  joint = new M(0x655c55, 0.0214),
  rose = new M(0x9f7968, 0.0216),
  granite = new M(0x8a8881, 0.0212),
  turf = new M(0x697946, 0.0217),
  loam = new M(0x50412f, 0.0217),
  bronze = new M(0x44675e, 0.38),
  ivory = new M(0xc5b8a4, 0.0214),
  pavingMat = [0xaaa398, 0xaaa395, 0xb6aba0, 0x948982, 0x9c786b].map((c) => new M(c, 0.0214));
const palm = (x, y, z, r, h, m, end = -1, n = 14) => rod(v(x, y, z), v(x, y, z + h), r, m, n, end);
function bench(x, y, s, stone) {
  place(v(x, y, 0.234), Y.scale(s), () => {
    for (const d of pair) B(d * 0.934, -0.284, 0, d * 0.744, 0.271, 0.414, stone ? granite : charcoal);
    if (stone) B(-1.19, -0.31, 0.367, 1.19, 0.31, 0.51, coping);
    else {
      for (let i = 0; i < 7; i++) B(-1.1, -0.271 + i * 0.085, 0.418, 1.1, -0.198 + i * 0.085, 0.476, oak);
      for (let i = 0; i < 4; i++) B(-1.12, 0.291, 0.578 + i * 0.103, 1.12, 0.356, 0.659 + i * 0.103, oak);
      for (const s of pair) {
        rod(v(0.83 * s, 0.24, 0.352), v(0.83 * s, 0.329, 0.988), 0.038, charcoal, 6);
        rod(v(0.91 * s, -0.184, 0.48), v(0.91 * s, -0.184, 0.68), 0.026, charcoal, 6);
        rod(v(0.91 * s, -0.184, 0.68), v(0.91 * s, 0.294, 0.68), 0.029, charcoal, 6);
      }
    }
  });
}
const pots = [0x706834, 0x737e49, 0x47552c, 0x798740, 0x586a37].map((c) => new M(c, 0.45));
const blossom = [0xefcc5a, 0xc9c3b9, 0xe3d6e1, 0xb4574d].map((c) => new M(c, 0.25));
function florets(x, y, z, u, t, seed) {
  // Lapped leaves and inflorescences in a few low drifts. Leave patches of
  // exposed soil next to the stone coping and keep the curb face unobstructed.
  const count = Math.min(72, Math.ceil((u - x) * (t - y) * 4.1));
  for (let i = 0; i < count; i++) {
    const a = x + ((i * 0.75488 + seed * 0.376) % 1) * (u - x),
      b = y + ((i * 0.5682 + 0.3 * seed) % 1) * (t - y);
    const scale = 0.089 + 0.116 * (0.5 + 0.5 * Math.sin(a * 1.487 + b * 3.59)),
      p = v(a, b, z);
    const material = pots[(seed + Math.floor(b * 1.5 + 3000) + (i % 2)) % 5];
    for (let j = 0; j < 4; j++) {
      const angle = i * 2.4 + j * 1.658,
        c = Math.cos(angle),
        s = Math.sin(angle);
      const blade = v(c * scale, s * scale, scale * (1.26 + 0.45 * Math.cos(i - j))),
        normal = v(-s * 0.052, c * 0.052, 0.024);
      const high = p.add(blade),
        end = p.add(blade.scale(1.59)).sub(v(0, 0, scale * 0.65));
      quad(p, high.add(normal), end, high.sub(normal), material);
    }
    if ((i + seed) % 3 === 1 && scale > 0.115) {
      const bud = p.add(v(0.026, -0.031, scale * 1.72));
      const petal = blossom[(Math.floor(y * 0.39 + 1092) + seed) % 4];
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2 + i * 0.52,
          d = v(Math.cos(a) * 0.059, Math.sin(a) * 0.059, 0.042);
        const c = v(-d.y * 0.43, d.x * 0.43, 0.013);
        quad(bud, bud.add(c), bud.add(d), bud.sub(c), petal);
      }
    }
  }
}
function planter(x, y, rx, ry, height, seed, shear = 0) {
  const mat = seed % 3 === 0 ? rose : granite,
    top = 0.228 + height;
  const p = (x0, y0, z) => v(x + x0 + shear * y0, y + y0, z);
  for (const sign of pair) {
    const n = Math.ceil((ry * 2) / 1.54);
    for (let k = 0; k < n; k++) {
      const a = ry * ((2 * k) / n - 1),
        b = ry * ((2 * (k + 1)) / n - 1),
        d = rx * sign;
      quad(p(d, a, 0.2), p(d, b, 0.2), p(d, b, top), p(d, a, top), k % 5 === 2 ? ivory : mat);
      rod(p(d, a, 0.232), p(d, a, top), 0.012, joint, 4);
      quad(p(d, a, top), p(d, b, top), p(d - 0.154 * sign, b, top), p(d - 0.154 * sign, a, top), coping);
    }
    const b = ry * sign;
    quad(p(-rx, b, 0.22), p(rx, b, 0.22), p(rx, b, top), p(-rx, b, top), mat);
    quad(p(-rx, b, top), p(rx, b, top), p(rx, b - sign * 0.138, top), p(-rx, b - sign * 0.138, top), coping);
  }
  quad(p(-rx, -ry, top - 0.034), p(rx, -ry, top - 0.034), p(rx, ry, top - 0.034), p(-rx, ry, top - 0.034), loam);
  for (let k = -ry + 0.2; k < ry - 0.5; k += 1.4)
    florets(
      x + shear * k - rx + 0.14,
      y + k,
      top - 0.04,
      x + shear * k + rx - 0.14,
      Math.min(y + ry - 0.08, y + k + 1.37),
      seed,
    );
}
function interior(id, a, b) {
  const spans=islandSpans(a,b);
  const get=(y,d,h)=>v(profile(y)[0]+d*islandWidth(y,profile(y)[2]),y,h);
  for (let i=0;i+1<spans.length;i++){
    const y=spans[i],t=spans[i+1],inset=Math.min(.009,.21*(t-y));
    quad(get(y, -1, 0.224), get(y, 1, 0.224), get(t, 1, 0.224), get(t, -1, 0.224), id === 'C' ? ash : joint);
    const count = id === 'C' ? 1 : id === 'G' ? 10 : 8;
    for (let k = 0; k < count; k++) {
      const u = -1 + (2 * k) / count + 0.003,
        w = -1 + (2 * (k + 1)) / count - 0.003;
      const grass = id === 'K' && k >= 2 && k <= 5 && y > a+7*(b-a)/42-.0001 && y < a+27*(b-a)/42-.0001;
      const mat =
        id === 'C'
          ? ash
          : grass
            ? turf
            : id === 'G' || id === 'J'
              ? pavingMat[(i + k) % 2 ? 2 : 4]
              : pavingMat[(i * 7 + k) % 4];
      quad(get(y+inset,u,.23),get(y+inset,w,.23),get(t-inset,w,.23),get(t-inset,u,.23),mat);
    }
    for (const s of pair) {
      quad(get(y, s, 0.099), get(t, s, 0.099), get(t, s, 0.23), get(y, s, 0.23), granite);
      quad(get(y, s, 0.236), get(t, s, 0.236), get(t, s * 0.958, 0.236), get(y, s * 0.958, 0.236), ivory);
    }
  }
  for (const y of [a, b]) {
    const w = islandWidth(y, profile(y)[2]);
    quad(get(y, -1, 0.1), get(y, 1, 0.1), get(y, 1, 0.224), get(y, -1, 0.224), granite);
  }
}
function vent(y, r) {
  const [c] = profile(y);
  palm(c, y, 0.23, r, 0.367, rose, -1, 28);
  palm(c, y, 0.598, r + 0.047, 0.118, coping, -1, 28);
  palm(c, y, 0.716, r - 0.326, 0.032, charcoal, -1, 28);
  for (let j = -r + 0.413; j < r - 0.4; j += 0.105) {
    const d = Math.sqrt((r - 0.33) ** 2 - j * j);
    B(c + j, y - d, 0.748, c + j + 0.035, y + d, 0.773, zinc);
  }
}
function monument(y, type) {
  const [c] = profile(y);
  place(v(c, y, 0.231), type === 2 ? X.scale(-1) : X, () => {
    for (let i = 0; i < 4; i++) {
      const w = 2.13 - i * 0.197;
      B(-w, -w, i * 0.152, w, w, i * 0.152 + 0.152, granite);
    }
    if (type === 2) {
      // Airmen's memorial. Tapered swept wing and stone retaining plinth.
      B(-1.45, -1.444, 0.61, 1.45, 1.444, 1.522, ivory);
      for (const s of pair) {
        const p = (u, h, d) => v(u * s, d, h);
        for (let j = 0; j < 6; j++) {
          const x = j * 0.441,
            h = 1.48 + j * 0.813;
          const a = p(x, h, -1.08 + j * 0.19),
            b = p(x + 0.441, h + 0.813, -0.89 + j * 0.19),
            d = p(x * 0.39, h, 0.856),
            e = p((x + 0.441) * 0.39, h + 0.813, 0.856);
          quad(a, b, e, d, bronze);
          quad(a.add(v(0, 0.104)), d.add(v(0, 0.104)), e.add(v(0, 0.104)), b.add(v(0, 0.104)), charcoal);
          rod(a, b, 0.061, bronze, 8);
        }
      }
      inscription('AIR FORCE', -0.98, -1.451, 0.913, 1.96, 0.226, bronze);
    } else {
      const r = type === 1 ? 0.83 : 1.14;
      for (const [w, z, h, m] of [
        [r + 0.45, 0.61, 0.22, ash],
        [r + 0.26, 0.83, 0.31, ivory],
        [r, 1.14, 2.12, granite],
        [r + 0.16, 3.26, 0.22, coping],
        [r + 0.083, 3.48, 0.18, ash],
      ])
        B(-w, -w, z, w, w, z + h, m);
      B(-r + 0.12, -r - 0.04, 1.46, r - 0.12, -r, 2.941, bronze);
      inscription(type === 1 ? '1914 1918' : 'ADAM BECK', 0.23 - r, -r - 0.053, 2.32, 2 * r - 0.46, 0.15, cream);
      if (type === 1) {
        palm(0, 0, 3.66, 0.54, 1.94, granite, 0.39, 8);
        palm(0, 0, 5.6, 0.48, 0.174, ivory, -1, 8);
        B(-0.106, -0.107, 5.774, 0.106, 0.107, 6.825, bronze);
        B(-0.424, -0.106, 6.371, 0.424, 0.106, 6.55, bronze);
      } else {
        // Bronze massing on a stepped base. No animated or character mesh.
        palm(0, 0, 3.66, 0.62, 2.48, bronze, 0.484, 9);
        palm(0, 0, 6.14, 0.215, 0.531, bronze, 0.246, 10);
        for (const s of pair) rod(v(s * 0.47, 0.07, 5.94), v(s * 0.59, -0.146, 4.464), 0.168, bronze, 8, 0.112);
      }
    }
  });
}
function works(a, b) {
  for (const s of pair)
    for (let y = a + 1; y < b - 2; y += 2.46) {
      const [x, , m] = profile(y),
        u = x + s * (m - 1.32);
      B(u - 0.18, y, 0.229, u + 0.18, y + 2.462, 0.754, granite);
      B(u - 0.065, y, 0.754, u + 0.065, y + 2.433, 2.647, new M(0x29594b, 0.32));
      B(u - 0.084, y, 0.742, u + 0.084, y + 0.065, 2.71, zinc);
      B(u - 0.074, y, 2.628, u + 0.074, y + 2.46, 2.722, lead);
    }
  // The side visible from Queen has hoarding across the worksite.
  // Use the field colours, omitting illegible contractor copy.
  const end = a + 1.0,
    centre = profile(end)[0];
  const warm = new M(0xe8b752, 0.21),
    dark = new M(0x29282d, 0.27),
    blue = new M(0x566d79, 0.36);
  for (let i = 0; i < 7; i++) {
    const x = centre - 5.52 + 1.574 * i;
    B(x, end - 0.071, 0.242, x + 1.558, end, 2.71, i === 0 || i > 4 ? dark : warm);
    B(x, end - 0.1, 2.696, x + 1.573, end + 0.172, 2.772, lead);
    if (i === 2 || i === 3) {
      rod(v(x + 0.777, end - 0.113, 1.424), v(x + 0.777, end - 0.072, 1.424), 0.551, blue, 22);
      rod(v(x + 0.777, end - 0.123, 1.424), v(x + 0.777, end - 0.116, 1.424), 0.439, i === 3 ? rose : cream, 22);
    }
  }
  for (const y of [a + 1, b - 1]) {
    const x = profile(y)[0];
    B(x - 5.49, y, 0.21, x + 5.49, y + 0.183, 2.7, new M(0x285243, 0.31));
    for (let k = -5; k < 6; k++) B(x + k, y - 0.024, 0.57, x + k + 0.63, y + 0.212, 0.799, brass);
  }
}
function median(id, a, b) {
  group('中央岛 ' + id + ' · University Avenue median ' + id);
  interior(id, a, b);
  for (const [key, ...details] of beds) if (key === id) planter(...details);
  for (const [key, ...details] of seats) if (key === id) bench(...details);
  for (const [y, r] of vents) if (y > a && y < b) vent(y, r);
  if (id === 'C') {
    works(-1434.86, b);
    return;
  }
  if (id === 'D') {
    for (let y = -1256; y < -1201; y += 8.92) {
      const c = profile(y)[0];
      const at = (k, r, z) =>
        v(c + Math.cos(((k + 0.5) * Math.PI) / 4) * r * 0.77, y + Math.sin(((k + 0.5) * Math.PI) / 4) * r * 1.25, z);
      for (let k = 0; k < 8; k++) {
        quad(at(k, 2.13, 0.244), at(k + 1, 2.13, 0.244), at(k + 1, 2.22, 0.245), at(k, 2.22, 0.245), ivory);
        if (k < 4)
          quad(v(c, y, 0.24), at(k * 2, 2.132, 0.24), at(k * 2 + 1, 2.132, 0.24), at(k * 2 + 2, 2.132, 0.24), turf);
      }
    }
  }
  if (id === 'B') monument(-1491.13, 0);
  if (id === 'E') monument(-1008.78, 2);
  if (id === 'G') monument(-829.5, 1);
  if (id === 'K') {
    const x = profile(-428.3)[0];
    planter(x, -427.1, 1.152, 4.78, 0.87, 3);
    B(x - 0.74, -428.6, 1.09, x + 0.74, -427.8, 2.45, granite);
    B(x - 0.61, -428.63, 1.37, x + 0.61, -428.608, 2.221, bronze);
    inscription('SAUNDERS', x - 0.518, -428.65, 1.893, 1.036, 0.126, cream);
    return;
  }
  if (id === 'J')
    for (let i = 0; i < 4; i++) {
      const y = -569.8 + i * 25.94,
        x = profile(y)[0];
      B(x - 1.318, y - 4.94, 0.232, x + 1.089, y + 4.94, 0.26, turf);
    }
  for (const s of pair) {
    if (id === 'G')
      for (let k = 0; k < 3; k++) {
        const y = -871.93 + k * 12.14,
          x = profile(y)[0] + s * 3.67;
        palm(x, y, 0.23, 1.325, 0.648, rose, -1, 18);
        palm(x, y, 0.878, 1.389, 0.083, ivory, -1, 18);
        palm(x, y, 0.961, 1.208, 0.028, loam, -1, 18);
      }
  }
}
export function boulevard() {
  paving();
  facilities();
  for (const row of islands) median(...row);
  group('沿街树池 · Avenue and University tree pits');
  for (const [x, y, , dbh, id] of trees) {
    const [c, w, m] = profile(y);
    if ((y < 0 && Math.abs(x - c) < m) || dbh > 70) continue;
    if(raisedGrate(x,y,dbh))continue;
    const r = Math.min(0.817, 0.457 + dbh * 0.005);
    // EWMS 08423430 sits close to the south curb of Yorkville (EOR
    // 4887). Preserve the trunk and collider. The well extends inland.
    const north = id==='08423430' ? 818.542 : y+r, south=north-2*r;
    B(x - r, south, 0.028, x + r, north, 0.196, loam);
    for (const s of pair) {
      const edge = s > 0 ? north : south;
      B(x - r, edge, 0.18, x + r, edge + 0.045, 0.207, ash);
      B(x + s * r, south, 0.18, x + s * r + 0.045, north, 0.207, ash);
    }
    for (let i = 0; i < 9; i++) {
      const a = i * 0.698,
        b = v(Math.cos(a), Math.sin(a)),
        p = v(x, y, 0.215);
      const reach = id==='08423430'
        ? Math.min(r/Math.abs(b.x), b.y===0 ? Infinity : (b.y>0?north-y:south-y)/b.y)
        : r;
      rod(p.add(b.scale(Math.min(reach*.68,0.12 + dbh * 0.004))), p.add(b.scale(reach)), 0.019, charcoal, 5);
    }
  }
}
import {Plane} from '../../landscape/tree-sites.js';
import {richmond} from '../../../../simulation/campus/richmond-survey.js';
export function streetTrees(g) {
  for(const [i,[x,y]] of richmond.trees.entries())
    g.placements.push(new Tree(Plane,v(x,y,.228),i*1.82,.51,.63,54));
  for (const [x, y, model, f, angle] of courtTrees)
    g.placements.push(new Tree(model, v(x, y, 0.19), angle, f * 0.91, f, 0));
  for (const [x, y, code, d, id] of trees) {
    const model = code.startsWith('E')
      ? 8
      : code.startsWith('L')
        ? 4
        : code.startsWith('M')
          ? 0
          : code === 'HL'
            ? 7
            : code === 'PL'
              ? 6
              : code === 'CH'
                ? 5
                : Number(id) % 2
                  ? 3
                  : 1;
    const f = Math.min(1.37, 0.29 + Math.sqrt(d) * 0.119);
    g.placements.push(new Tree(model, v(x, y, 0.177), (Number(id) % 628) * 0.01, f * 0.92, f, 0));
  }
}
