import {augustaX,augustaY,augustaHeight} from './market-row-site.js';
// Augusta's west corners sit across the junction from the playable apron.
// North terrace measured by the City, MRKT replaces the obsolete low-rise
// 140665 footprint. Building-part outlines © OpenStreetMap contributors
// (ODbL), ways 1582532232–49. Map and photo sources in survey19.md.
import {
  B,
  v,
  quad,
  pole,
  rod,
  section,
  panel,
  roofPanel,
  letters,
  roundel,
  cream,
  cast,
  slate,
  tin,
  iron,
  zinc,
  oak,
  daylight,
  glass,
  windowGlass,
  balconyGlass,
} from './kit.js';
import {
  paint,
  brass,
  mould,
  redOak,
  black,
  gunmetal,
  milk,
  limestone,
  coping,
  rail,
  scupper,
  utility,
  chamber,
  springDoor,
} from './joinery.js';
import {
  warm,
  clay,
  soot,
  green,
  white,
  velvet,
  night,
  trim,
  stucco,
  felt,
  ochre,
  display,
  light,
} from './market-row-detail.js';
const red = paint(0xaa2922),
  terra = paint(0x854332, 0.0215),
  linen = paint(0xd9d2c4, 0.0214),
  smoke = paint(0x5a6062, 0.376),
  yellow = paint(0xe9b843),
  drab = paint(0x677369, 0.0218),
  indigo = paint(0x304c66, 0.0218),
  midnight = paint(0x293f4e, 0.264);
function each(r, fn) {
  for (let k = 0; k < r.length; k++) section(v(...r[k]), v(...r[(k + 1) % r.length]), (w) => fn(k, w));
}
function entry(l, r, num, d = 0.336, t = 3.074, m = iron) {
  chamber(l, r, 0.147, t, -0.007, d + 2.591, oak, night, linen, milk);
  for (const u of [l, r]) B(u - 0.038, -0.055, 0.133, u + 0.038, d + 0.12, t, m);
  springDoor(l + 0.035, r - 0.035, d, 0.148, t, m, num, r - l > 1.7);
  B(l, -0.056, 0.104, r, d + 0.111, 0.152, tin);
  B(l + 0.361, 1.277, t - 0.112, r - 0.311, 1.806, t, daylight);
}
function cycle(x, y, z, m) {
  const p = (u, h) => v(x + u, y, z + h);
  for (const u of [-0.552, 0.552]) {
    const at = (j) => p(u + 0.309 * Math.cos((j * Math.PI) / 9), 0.325 + 0.309 * Math.sin((j * Math.PI) / 9));
    for (let i = 0; i < 18; i++) {
      rod(at(i), at(i + 1), 0.028, iron, 5);
      if (i % 3 === 0) rod(p(u, 0.325), at(i), 0.009, zinc, 4);
    }
  }
  for (const [a, b, c, d] of [
    [-0.552, 0.325, -0.162, 0.748],
    [-0.552, 0.325, -0.057, 0.308],
    [-0.057, 0.308, -0.22, 0.913],
    [-0.057, 0.308, 0.401, 0.738],
    [-0.162, 0.748, 0.401, 0.738],
    [0.552, 0.325, 0.337, 0.926],
  ])
    rod(p(a, b), p(c, d), 0.023, m, 6);
  B(x - 0.341, y - 0.087, z + 0.891, x - 0.116, y + 0.071, z + 0.948, iron);
  rod(v(x + 0.336, y - 0.197, z + 0.924), v(x + 0.336, y + 0.189, z + 0.924), 0.019, iron, 6);
}
export function cornerShops(r, h) {
  each(r, (k, w) => {
    if (k === 5) {
      // Bevel faces the streetcar line rather than either long wall.
      entry(0.248, w - 0.252, '602', 0.656, 2.841);
      for (const a of [0, w - 0.253]) B(a - 0.015, -0.111, 0.104, a + 0.254, 0.115, 3.496, green);
      B(-0.114, -0.186, 2.839, w + 0.124, 0.023, 3.616, green);
      letters('BIKE HOUSE', w * 0.5, -0.203, 3.217, w - 0.056, 0.321, milk);
      light(0, w, 3.612, h, 4.161, 5.951, warm, milk, 'warm', 0.15, 1, 0.273);
    } else if (k === 4) {
      entry(0.042, 1.224, '604', 0.478, 2.813, redOak);
      display(1.224, 4.037, 2.813, 0.462, redOak, terra, 2, 2.134);
      B(1.421, 0.881, 0.553, 3.879, 1.232, 1.014, redOak);
      for (const a of [1.844, 2.651, 3.36]) B(a - 0.271, 1.04, 1.016, a + 0.282, 1.125, 1.461, milk);
      entry(4.037, 5.272, '602A', 0.383, 2.813);
      B(-0.049, -0.216, 2.811, 5.3, 0.038, 3.516, red);
      letters('HONOUR SNACK BAR', 2.61, -0.254, 3.19, 4.724, 0.331, milk);
      display(5.272, w, 2.813, 0.317, green, green, 2, 2.287);
      cycle(7.018, 0.844, 0.358, yellow);
      B(5.241, -0.169, 2.789, w + 0.086, 0.033, 3.516, green);
      letters('SALES  SERVICE', 6.964, -0.204, 3.173, 2.864, 0.219, white);
      for (const [a, b, m] of [
        [0, 2.752, 'shade'],
        [2.752, 5.3, 'office'],
        [5.3, w, 'box'],
      ])
        light(a, b, 3.512, h, 4.179, 5.936, warm, trim, m, 0.113);
    } else if (k === 6) {
      display(0, 4.024, 2.895, 0.492, green, green, 3, 2.312);
      cycle(1.117, 0.681, 0.518, red);
      cycle(2.777, 1.025, 0.518, indigo);
      B(-0.118, -0.183, 2.893, 4.187, 0.081, 3.613, green);
      letters('BIKE HOUSE', 2.023, -0.205, 3.221, 3.633, 0.416, milk);
      for (const [a, b, m] of [
        [4.024, 7.138, 'shade'],
        [7.138, 10.21, 'office'],
      ])
        light(a, b, 0, 3.614, 1.664, 2.947, warm, iron, m);
      panel(10.21, 12.691, 0, 0, 3.614, soot);
      entry(12.691, 13.964, '138', 0.422, 2.848, indigo);
      display(13.964, 17.339, 2.848, 0.634, indigo, terra, 3, 2.146);
      roundel(15.615, 1.816, 1.763, 0.716, brass);
      roundel(15.615, 1.782, 1.763, 0.649, tin);
      B(15.211, 1.168, 0.651, 16.102, 1.751, 1.118, black);
      B(12.557, -0.126, 2.837, 17.437, 0.16, 3.628, indigo);
      letters('SUSAN HAIR', 14.895, -0.15, 3.233, 4.363, 0.407, milk);
      panel(17.339, w, 0, 0.017, 3.618, clay);
      utility(18.493, -0.186, 1.432, 0.781);
      for (const [a, b, m] of [
        [0, 3.091, 'shade'],
        [3.091, 6.382, 'office'],
        [6.382, 10.21, 'box'],
        [10.21, 13.869, 'warm'],
        [13.869, 17.252, 'shade'],
        [17.252, w, 'office'],
      ])
        light(a, b, 3.611, h, 4.267, 5.879, warm, milk, m, 0.114);
      scupper(11.473, -0.158, h, tin);
    } else if (k === 2) {
      // The 2025 orthophoto shows white sheeting at the two western roof
      // bays. Preserve their covered edge and scaffold, without inventing
      // a trading name at either shutter.
      for (const [a, b, m] of [
        [0, 5.503, drab],
        [5.503, 10.964, indigo],
      ]) {
        panel(a, b, 0, 0, h, terra);
        B(a + 0.162, -0.089, 0.119, b - 0.154, 0.159, 3.169, m);
        for (let z = 0.267; z < 2.924; z += 0.137) panel(a + 0.212, b - 0.219, -0.094, z, z + 0.028, slate);
        B(a + 0.1, -0.101, 3.128, b - 0.102, 0.013, 3.632, m);
        letters(a ? '610' : '614', (a + b) * 0.5, -0.113, 3.389, 0.851, 0.176, milk);
      }
      for (const a of [0.133, 2.761, 5.442, 8.187, 10.871]) {
        pole(a, -0.826, 0.143, h + 0.379, 0.036, zinc, 6);
        for (const z of [2.844, 5.115, h + 0.186]) rod(v(a, -0.867, z), v(a, 0.294, z), 0.041, zinc, 5);
      }
      for (const z of [2.845, 3.694, 5.115, 6.033, h + 0.196])
        rod(v(0.102, -0.823, z), v(10.926, -0.823, z), 0.04, tin, 6);
      for (let j = 0; j < 15; j++) {
        const p = (i, z) => v(0.077 + i * 0.721, -0.579 - 0.049 * Math.cos(i * 1.589), z);
        quad(p(j, 3.133), p(j + 1, 3.133), p(j + 1, h + 0.138), p(j, h + 0.138), linen);
      }
      roofPanel(0.042, 10.981, -0.597, 7.887, h + 0.138, trim);
      display(10.964, 14.812, 2.913, 0.723, redOak, terra, 3, 2.317);
      for (const q of [11.6, 12.7, 13.883]) {
        B(q - 0.378, 0.891, 0.819, q + 0.351, 1.331, 1.254, oak);
        B(q - 0.31, 1.008, 1.252, q + 0.369, 1.382, 1.797, milk);
      }
      entry(14.812, 16.424, '608', 0.401, 2.913, redOak);
      entry(16.424, 17.711, '606', 0.664, 2.913);
      display(17.711, w, 2.913, 0.341, night, clay, 3, 2.182, 2.697);
      for (const z of [0.626, 1.681, 2.039]) B(18.088, 0.838, z, w - 0.311, 1.241, z + 0.088, zinc);
      for (const [l, t, m, s] of [
        [10.964, 16.423, redOak, '608'],
        [16.423, w, drab, '606'],
      ]) {
        B(l, -0.128, 2.903, t, 0.026, 3.601, m);
        letters(s, (l + t) / 2, -0.154, 3.262, 1.227, 0.279, white);
        light(l, (l + t) / 2, 3.594, h, 4.172, 5.83, clay, milk, 'shade', 0.169);
        light((l + t) / 2, t, 3.594, h, 4.172, 5.83, clay, milk, 'warm', 0.169);
      }
    } else if (k===0 || k===1) {
      // Across the 618 service lane the actual western wall runs for
      // two skew edges. Attach rainwater and utility details to this
      // face without claiming an undocumented street door or window.
      panel(0,w,0,0,h,terra);
      B(.006,-.074,.011,w-.004,.031,.41,slate);
      B(.002,-.138,h-.174,w-.005,.052,h+.044,tin);
      const x=k===0?w-1.077:3.466;
      scupper(x,-.122,h+.042,zinc);
      for(const z of [.942,2.198,4.454,5.782])B(x-.091,-.186,z,x+.083,.022,z+.042,iron);
      if(k===0){
        utility(3.212,-.103,1.953,.796);
        for(const u of [3.111,3.381]){
          pole(u,-.096,.167,1.916,.031,tin,7);
          rod(v(u,-.094,2.268),v(u,-.112,3.566),.024,zinc,7);
        }
        B(.284,-.097,3.54,6.821,.038,3.616,iron);
        B(6.72,-.079,2.391,7.978,.053,3.174,clay);
        for(let i=0;i<7;i++)B(6.841,-.093,2.474+i*.081,7.877,-.056,2.513+i*.081,night);
      }
    } else if (k >= 7 && w > 4) {
      const n = Math.ceil(w / 3.513);
      for (let j = 0; j < n; j++) {
        const a = (w * j) / n,
          b = (w * (j + 1)) / n;
        light(a, b, 0, 3.579, 1.731, 2.92, terra, zinc, 'shade');
        light(a, b, 3.579, h, 4.192, 5.864, terra, cream, 'office');
      }
    } else panel(0, w, 0, 0, h, terra);
    if (w > 0.8) coping(0, w, h, terra, cream);
  });
  B(-284.338, 11.91, 7.044, -282.722, 17.502, 8.904, clay);
  B(-284.4, 11.832, 8.888, -282.661, 17.592, 8.996, tin);
  for (const [x, y] of [
    [-286.47, 13.02],
    [-279.167, 18.637],
    [-292.954, 20.027],
  ]) {
    B(x - 0.494, y - 0.722, h, x + 0.479, y + 0.765, h + 0.934, tin);
    pole(x, y, h + 0.921, h + 1.027, 0.359, iron, 9);
  }
}

// WW+P construction view from northeast and Tridel west elevation. The
// deep loggias sit behind a continuous white precast frame ending in a
// raking lower bar. Both towers step back twice on the courtyard side.
const precast = paint(0xeeeae0, 0.0212),
  soffit = paint(0xbeb6a8, 0.0214),
  liner = paint(0x434648, 0.0213),
  wallLight = paint(0x8c8172, 0.0212);
function highFace(w, b, t, n, side, street) {
  const bays = Math.max(1, Math.round(w / 3.695)),
    step = w / bays,
    floor = (t - b) / n,
    balcony = side && w > 5.4;
  // Flush window walls face the interior. North and east suites have
  // a recessed room, deck slab and a separately glazed guard.
  if (w < 1.84) {
    panel(0, w, 0, b, t, soffit);
    return;
  }
  const depth = balcony ? 1.456 : 0.216;
  const back = depth + 1.297;
  panel(0, w, back, b, t, liner);
  quad(v(0, 0, b), v(0, back, b), v(0, back, t), v(0, 0, t), liner);
  quad(v(w, back, b), v(w, 0, b), v(w, 0, t), v(w, back, t), liner);
  for (let j = 0; j < bays; j++) {
    const a = j * step,
      c = a + step;
    for (let k = 0; k < n; k++) {
      const z = b + k * floor,
        top = z + floor,
        head = top - 0.261,
        base = z + 0.246;
      const l = a + 0.293,
        r = c - 0.276,
        mid = l + (r - l) * (street ? 0.58 : 0.416);
      const opaque = (side && !balcony) || (!side && j === bays - 1);
      const frame = street || side ? precast : smoke;
      // Precast grid on the outside. Its pier returns are deep concrete
      // balcony cheeks, flush mullions on the non-balcony elevations.
      for (const [x, u] of [
        [a, l],
        [r, c],
      ]) {
        panel(x, u, -0.031, z, top, frame);
        const q = x === a ? u : x;
        const p = v(q, -0.031, z),
          f = v(q, depth + 0.102, z);
        if (x === a) quad(p, f, v(q, depth + 0.102, top), v(q, -0.031, top), soffit);
        else quad(f, p, v(q, -0.031, top), v(q, depth + 0.102, top), soffit);
        panel(x, u, depth + 0.115, z, top, smoke);
      }
      panel(l, r, -0.031, z, base, frame);
      panel(l, r, -0.031, head, top, frame);
      roofPanel(l, r, -0.031, depth, base, soffit);
      roofPanel(l, r, depth, -0.031, head, soffit);
      const trans = opaque ? base + 0.634 : base + 0.154;
      panel(l, r, depth, base, trans, smoke);
      panel(l, mid, depth, trans, head, windowGlass);
      panel(mid, r, depth, trans, head, windowGlass);
      panel(mid - 0.054, mid + 0.054, depth - 0.034, trans, head, midnight);
      panel(l, r, depth - 0.033, head - 0.118, head, midnight);
      roofPanel(l, r, depth, back, base, wallLight);
      roofPanel(l, r, back, depth, head, liner);
      if (street && k < 2) {
        panel(r - 0.463, r - 0.043, depth + 0.371, base + 0.146, head, linen);
        panel(l + 0.064, l + 0.327, depth + 0.296, base + 0.134, head, wallLight);
      }
      if (balcony) {
        panel(l, r, 0.137, base + 0.047, base + 1.052, balconyGlass);
        B(l, 0.098, base + 1.033, r, 0.163, base + 1.098, iron);
        panel(l, r, 0.103, base, base + 0.101, smoke);
        panel(l + 0.082, l + 0.138, 0.126, base, base + 1.061, smoke);
        panel(r - 0.143, r - 0.084, 0.126, base, base + 1.061, smoke);
      }
    }
  }
  if (street && b < 16) {
    const W = Math.min(w - 0.28, 12.576);
    const low = b + 0.18,
      high = Math.min(t - 0.057, b + 6.366);
    const p = v(0.056, -0.132, low),
      q = v(W, -0.132, high),
      a = v(0.056, -0.132, low + 0.403),
      r = v(W, -0.132, high + 0.403);
    const m = v(0, 0.174, 0);
    quad(p, q, r, a, precast);
    quad(q, p, p.add(m), q.add(m), liner);
    quad(a, r, r.add(m), a.add(m), soffit);
  }
}
function podium(k, w) {
  const main = k === 8,
    east = k === 7;
  if (w < 2.8) {
    panel(0, w, 0, 0.041, 12.452, terra);
    return;
  }
  const n = main ? 15 : east ? 14 : Math.max(1, Math.round(w / 4.712));
  const step = w / n;
  // Continuous slabs and masonry core. The slab edge remains visible
  // between the individually cut returns, including behind the loggias.
  for (const z of [4.679, 8.502]) {
    roofPanel(0, w, 0.009, 2.297, z + 0.358, stucco);
    roofPanel(0, w, 2.297, 0.009, z + 3.385, milk);
  }
  panel(0, w, 2.297, 4.679, 12.439, liner);
  for (let j = 0; j < n; j++) {
    const l = j * step,
      r = l + step;
    const door = (main && [1, 4, 8, 13].includes(j)) || (east && [1, 7, 12].includes(j));
    const brick = main || east ? terra : soot;
    const front = main || east;
    const depth = door ? 1.373 : front ? 0.687 : 0.329;
    const a = l + 0.318,
      c = r - 0.314;
    if (front) {
      if (door) {
        const label = main ? { 1: '585', 4: '591', 8: '599', 13: '601' }[j] : '';
        const p = (a + c) / 2;
        entry(p - 0.964, p + 0.964, label, depth, 3.057, midnight);
        for (const [s, t] of [
          [a, p - 0.964],
          [p + 0.964, c],
        ]) {
          chamber(s, t, 0.164, 3.057, 0, depth + 1.562, slate, wallLight, soffit);
          panel(s, t, depth, 0.164, 3.057, glass);
        }
        chamber(a, c, 3.052, 4.275, 0, depth + 1.336, liner, soffit);
        panel(a, c, depth, 3.052, 4.275, glass);
        B(a - 0.013, -0.473, 2.969, c + 0.019, 0.157, 3.079, iron);
        B(a + 0.336, -0.28, 2.928, c - 0.334, -0.169, 2.978, daylight);
      } else {
        chamber(a, c, 0.231, 4.277, 0, 3.604, slate, wallLight, soffit);
        for (let i = 0; i < 3; i++) {
          const x = a + (i * (c - a)) / 3,
            u = x + (c - a) / 3;
          panel(x, u, depth, 0.231, 4.277, glass);
          mould(x - 0.029, x + 0.03, depth - 0.061, depth + 0.048, 0.23, 4.277, iron);
        }
        B(a, depth - 0.068, 3.132, c, depth + 0.031, 3.221, smoke);
        B(a, 0, 0.046, c, depth + 0.136, 0.237, smoke);
        for (const q of [1.372, 2.749]) B(a + 0.461, q, 4.186, c - 0.472, q + 0.109, 4.264, daylight);
      }
      for (const x of [l, c]) B(x, -0.068, 0.064, x + 0.32, 0.329, 4.706, brick);
      B(a, -0.079, 4.257, c, 0.233, 4.696, brick);
    } else {
      light(l, r, 0.021, 4.697, 1.062, 3.516, brick, smoke, j === 0 ? 'box' : 'shade', 0, 2, 0.226);
    }
    for (let f = 0; f < 2; f++) {
      const z = 4.679 + f * 3.823,
        top = z + 3.823;
      const patio = front && (j === 0 || j === n - 1 || j === 4 || j === 8);
      const m = patio ? 1.154 : 0.228;
      for (const x of [l, c]) mould(x, x + 0.319, -0.087, 0.143, z, top, brick);
      mould(a, c, -0.073, 0.163, z, z + 0.361, brick);
      mould(a, c, -0.08, 0.163, top - 0.439, top, brick);
      quad(v(a, 0.009, z + 0.358), v(a, 2.297, z + 0.358), v(a, 2.297, top - 0.438), v(a, 0.009, top - 0.438), soffit);
      quad(v(c, 2.297, z + 0.358), v(c, 0.009, z + 0.358), v(c, 0.009, top - 0.438), v(c, 2.297, top - 0.438), soffit);
      const sill = z + (patio ? 0.517 : 1.102);
      panel(a, c, m, z + 0.358, sill, smoke);
      for (let j = 0; j < 3; j++) {
        const start = a + ((c - a) * j) / 3;
        panel(start, start + (c - a) / 3, m, sill, top - 0.428, windowGlass);
        panel(start - 0.061, start + 0.037, m - 0.032, sill, top - 0.428, iron);
      }
      if (patio) {
        panel(a, c, 0.171, z + 0.377, z + 1.389, balconyGlass);
        B(a, 0.138, z + 1.373, c, 0.184, z + 1.431, iron);
      } else if (front) {
        panel(a + 0.171, c - 0.221, m + 0.516, sill + 1.334, top - 0.415, linen);
        B(c - 0.164, -0.111, z + 0.978, c - 0.011, 0.286, top - 0.421, redOak);
      }
    }
    mould(l, r, -0.072, 0.241, 12.256, 12.478, iron);
  }
}
const floors = [
  [
    3,
    6,
    [
      [-302.2, -85.5],
      [-284.73, -87.85],
      [-276.08, -26.43],
      [-295.07, -24.08],
      [-301.88, -73.17],
      [-300.37, -73.43],
    ],
  ],
  [
    3,
    7,
    [
      [-344.39, -93.19],
      [-321.49, -93.29],
      [-321.22, -63.68],
      [-321.55, -26.44],
      [-344.32, -26.63],
    ],
  ],
  [
    6,
    8,
    [
      [-301.88, -73.17],
      [-300.37, -73.42],
      [-301.2, -78.9],
      [-283.78, -81.12],
      [-276.08, -26.43],
      [-295.07, -24.08],
    ],
  ],
  [
    7,
    8,
    [
      [-344.37, -87.47],
      [-321.47, -87.57],
      [-321.22, -63.68],
      [-321.55, -26.44],
      [-344.32, -26.63],
    ],
  ],
  [
    8,
    13,
    [
      [-301.88, -73.17],
      [-300.37, -73.42],
      [-301.2, -78.9],
      [-283.78, -81.12],
      [-277.03, -33.14],
      [-296.03, -30.99],
    ],
  ],
  [
    8,
    13,
    [
      [-344.37, -87.47],
      [-321.47, -87.57],
      [-321.22, -63.68],
      [-321.51, -31.38],
      [-344.27, -31.56],
    ],
  ],
  [
    13,
    15,
    [
      [-299.44, -56.24],
      [-296.37, -56.64],
      [-297.16, -61.95],
      [-293.91, -62.38],
      [-295.23, -72.21],
      [-282.78, -73.98],
      [-277.03, -33.14],
      [-296.03, -30.99],
    ],
  ],
  [
    13,
    14,
    [
      [-344.36, -78.67],
      [-321.39, -78.77],
      [-321.22, -63.68],
      [-321.51, -31.38],
      [-344.27, -31.56],
    ],
  ],
  [
    14,
    15,
    [
      [-344.36, -67.25],
      [-330.41, -67.28],
      [-330.37, -68.66],
      [-329.51, -68.71],
      [-329.52, -75.25],
      [-323.8, -75.25],
      [-323.79, -71.42],
      [-321.3, -71.4],
      [-321.3, -48.04],
      [-344.25, -48.09],
    ],
  ],
];
export function mrkt(r, cap) {
  each(r, podium);
  cap(r, 12.468, soffit);
  const level = (f) => 12.468 + (f - 3) * 3.114;
  for (const [b, t, wall] of floors) {
    each(wall, (k, w) => {
      const [x, y] = wall[k],
        [u, e] = wall[(k + 1) % wall.length];
      const main = x - u > w * 0.76;
      highFace(w, level(b), level(t), t - b, e - y > w * 0.522 || main, main);
    });
    cap(wall, level(t), t === 15 ? liner : soffit);
  }
  const z = level(15);
  for (const [x, y, w, d] of [
    [-340.172, -63.758, 13.711, 8.776],
    [-291.639, -53.138, 8.682, 13.574],
  ]) {
    B(x, y, z - 0.026, x + w, y + d, 53.402, smoke);
    B(x - 0.121, y - 0.083, 53.31, x + w + 0.141, y + d + 0.088, 53.48, precast);
    for (const q of [x + 0.164, x + w - 0.332]) B(q, y - 0.221, z, q + 0.176, y + d + 0.214, 53.443, precast);
    for (let i = 0; i < 14; i++)
      panel(x + 0.531, x + w - 0.536, y - 0.065, z + 0.433 + i * 0.185, z + 0.482 + i * 0.185, zinc);
  }
  // Across the traffic-free podium, the roof walk and separate canopy
  // shelter the central connection between the two west entrances.
  for (const x of [-317.378, -310.816, -304.641]) {
    B(x, -34.844, 12.447, x + 2.966, -29.864, 12.933, terra);
    roofPanel(x + 0.087, x + 2.897, -34.729, -29.955, 12.947, drab);
  }
}

// Continue the four rail heads at the exact gauge of streets/paving.js.
// The traffic simulation ends one intersection east of this edge scenery.
const road = paint(0x776e63, 0.0213),
  walk = paint(0xb6aa96, 0.0214),
  stripe = paint(0xeee7d2, 0.0213),
  rubber = paint(0x423b36),
  tread = paint(0x827e7c, 0.148),
  steel = paint(0x737477);
function cablePole(x, y, s, other) {
  pole(x, y, 0.137, 8.1, 0.095, steel, 10);
  pole(x, y, 0.123, 0.602, 0.145, iron, 9);
  rod(v(x, y, 6.81), v(x, -5.5, 5.93), 0.012, iron, 5);
  const p = -5.5 + 1.54 * s;
  // Pick up both contact strands from the diagonal bearer.
  const support=5.93+.88*Math.abs((p+5.5)/(y+5.5));
  rod(v(x,p,Math.max(support,6.14)),v(x,p,5.747),.016,iron,5);
  rod(v(x - 0.117, p, 5.746), v(x + 0.117, p, 5.746), 0.02, iron, 5);
  for (let j = 0; j < 3; j++) {
    const z = 7.79 - 0.24 * j,
      q = y + s * (0.13 + 0.21 * j),
      L = other - x;
    rod(v(x, y, z - 0.08), v(x, q, z - 0.08), 0.023, iron, 6);
    pole(x, q, z - 0.097, z + 0.028, 0.042, smoke, 7);
    const at = (t) => v(x + t * L, q, z - 0.031 * L * t * (1 - t));
    // Overlap the newly joined conductor ends by 3 mm. At these world
    // coordinates the original tiny cut faces otherwise occupy the
    // same plane after converting to the packed vertex precision.
    const lap=x < -360 ? .003 / L : 0;
    for (let i = 0; i < 8; i++) rod(at(i / 8 - lap), at((i + 1) / 8), 0.013, iron, 5);
  }
}
// Denison at Dundas W. OGL Toronto centreline 14023237, 7808133,
// 14020480 and 10560820, 2025 ortho for crosswalks and shelter.
// This is the last visual crossing, entirely outside the nav graph.
// Preserve the original four rail stations, angle and wire heights.
function denisonCrossing(east){
  const mid=-358.2521,west=-373.363;
  roofPanel(west,east,-12.076,-1.858,.004,road);
  for(const side of [-1,1]){
    const y=side>0?-1.596:-12.54,c=-5.5+1.54*side;
    for(const z of [5.74,6.14])rod(v(west,c,z),v(east+.036,c,z),.017,iron,6);
    for(const a of [-1,1]){
      const q=c+a*.7475,p=q+a*.022;
      roofPanel(west,east,q-.093,q+.094,.013,rubber);
      roofPanel(west,east,p-.027,p+.027,.021,tread);
    }
    cablePole(west+.143,y,side,east+.147);
    const north=side>0;
    const start=north?-1.858:-12.076,len=north?25.884:18.129;
    const point=(q,d,z)=>v(mid+q-(north?.025832:.003347)*d,start+side*d,z);
    const section=(l,r,a,b,z,m)=>{
      const first=point(l,a,z),last=point(r,b,z);
      if(north)quad(first,point(r,a,z),last,point(l,b,z),m);
      else quad(first,point(l,b,z),last,point(r,a,z),m);
    };
    const half=north?3.612:3.942;
    section(-half,half,0,len,.006,road);
    for(const sign of [-1,1]){
      const a=sign*half,b=a+sign*.147;
      const l=sign>0?b:-6.191,r=sign>0?5.192:b;
      section(l,r,0,len,.139,walk);
      section(Math.min(a,b),Math.max(a,b),0,len,.144,cast);
      const q=[point(a,0,.006),point(a,len,.006),point(a,len,.144),point(a,0,.144)];
      if(side*sign>0)q.reverse();
      quad(...q,cast);
      for(let j=0;j<len-1;j+=1.66)section(l+.025,r-.023,j+.31,j+.33,.143,soffit);
    }
    if(north){
      for(let j=0;j<6;j++)section(-3.332+j*1.168,-2.799+j*1.168,.227,2.663,.009,stripe);
      section(-3.592,3.429,3.269,3.524,.009,stripe);
      section(.082,.211,3.544,len-.204,.01,yellow);
    }
    // Retain the western curb return up to the last support, filling
    // the narrow wedge to either side of the Denison approach.
    const y0=north?-1.999:-14.796,y1=north?.994:-12.006;
    roofPanel(west,mid-6.004,y0,y1,.138,walk);
    roofPanel(mid+5.11,east,y0,y1,.137,walk);
    B(west,north?-2.042:-12.147,.003,mid-half,north?-1.881:-12.004,.148,cast);
    B(mid+half,north?-2.042:-12.147,.003,east,north?-1.881:-12.004,.148,cast);
    for(let j=0;j<4;j++)roofPanel(mid-7.797,mid-5.195,north?-5.159+j*.88:-11.831+j*1.014,
      north?-4.683+j*.88:-11.308+j*1.014,.008,stripe);
  }
  // Small transparent weather shelter on the parking lot side. Keep
  // the open bench, ramp and overhead out of the rail alignment.
  const l=-348.663,r=-344.289;
  for(const x of [l,r])for(const y of [-.713,.513])pole(x,y,.137,2.703,.048,iron,7);
  for(const x of [l,r]){
    quad(v(x,-.691,.229),v(x,.513,.229),v(x,.513,2.567),v(x,-.691,2.567),glass);
    B(x-.055,-.707,1.395,x+.057,.525,1.471,zinc);
  }
  panel(l,r,.487,.217,2.553,glass);
  B(l,.455,1.376,r,.531,1.482,tin);
  B(l-.154,-.946,2.529,r+.161,.717,2.606,iron);
  for(const x of [l+.673,r-.964])B(x,.019,.139,x+.125,.358,.588,iron);
  for(let i=0;i<4;i++)B(l+.313,-.043+.123*i,.558,r-.749,.053+.123*i,.626,oak);
  for(let i=0;i<5;i++)B(l+.314,.301,.742+i*.113,r-.747,.357,.829+i*.113,oak);
  for(const x of [l+.514,r-1.079])B(x,.31,.502,x+.073,.376,1.288,zinc);
}
export function augustaCrossing() {
  // End at the north parking apron, before Denison (city centreline
  // 14023237). Keep the local gauge and wire heights used by the 505.
  const west = -353.06;
  denisonCrossing(west);
  roofPanel(west, -253.5, -12.076, -1.858, 0.004, road);
  for (const s of [-1, 1]) {
    const y = s > 0 ? -1.596 : -12.54,
      c = -5.5 + s * 1.54;
    for (const z of [5.74, 6.14]) rod(v(west, c, z), v(-253.5, c, z), 0.017, iron, 6);
    for (const a of [-1, 1]) {
      const q = c + a * 0.7475;
      roofPanel(west, -253.5, q - 0.093, q + 0.094, 0.013, rubber);
      const p = q + a * 0.022;
      roofPanel(west, -253.5, p - 0.027, p + 0.027, 0.021, tread);
    }
    for (const [x, b] of [
      [-273.973, -248.03],
      [-301.637, -273.973],
      [-326.3, -301.637],
      [west+.147, -326.3],
    ])
      cablePole(x, y, s, b);
  }
  for (let x = -351.396; x < -270; x += 6.08) roofPanel(x, x + 2.818, -5.541, -5.443, 0.018, yellow);
  // North curb and service lane behind the repair shop.
  // Denison apron and its western sidewalk cover the last 6.947 m.
  // Leave the rear lane and its east loading spur to 140201.
  // The old one-piece curb continued across the entire drive mouth.
  const l=augustaX[0],r=augustaX[3];
  roofPanel(-346.112,l,-1.881,25.957,.145,walk);
  roofPanel(r,-274.019,-1.881,24.261,.145,walk);
  roofPanel(-274.019,-271.365,-1.881,25.978,.145,walk);
  for(const [a,b] of [[west,l],[r,-271.338]]) B(a,-2.042,.003,b,-1.881,.148,cast);
  const point=(i,j)=>v(augustaX[i],augustaY[j],augustaHeight(i,j));
  for(let i=0;i<3;i++){
    for(let j=0;j<2;j++)quad(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),walk);
    quad(v(augustaX[i],-2.042,.004),v(augustaX[i+1],-2.042,.004),point(i+1,0),point(i,0),cast);
  }
  for (let x = -343.8; x < -271.5; x += 1.721)
    if(x+.016<=l || x>=r)roofPanel(x,x+.016,-1.881,.978,.148,soffit);
  for (const x of [-268.773, -267.692, -266.611, -265.53, -264.449, -263.368, -262.287, -261.206, -260.125, -259.044])
    roofPanel(x, x + 0.489, -1.828, 1.906, 0.008, stripe);
  // The Bike Share Toronto dock is on the northwest apron.
  B(-270.863, 2.047, 0.144, -270.332, 14.918, 0.18, iron);
  for (let j = 0; j < 15; j++) {
    const y = 2.614 + 0.819 * j;
    B(-270.64, y - 0.117, 0.077, -270.363, y + 0.122, 0.793, iron);
    B(-270.658, y - 0.126, 0.753, -270.346, y + 0.141, 0.842, green);
    B(-270.383, y - 0.089, 0.592, -270.346, y + 0.099, 0.699, cream);
  }
  for (const y of [3.412, 4.227, 8.363, 9.953, 10.783, 13.233])
    section(v(-269.437, y - 0.697), v(-269.437, y + 0.827), () => cycle(0.732, 0.37, 0.144, green));
  B(-270.688, 1.341, 0.014, -270.417, 1.948, 2.379, night);
  B(-270.711, 1.383, 0.997, -270.386, 1.963, 2.041, cream);
  // New through street along the eastern exposure of the development.

  for (const [x, r] of [
    [west, -269.622],
    [-257.923, -253.5],
  ]) {
    B(x, -12.147, 0.004, r, -12.004, 0.145, cast);
    for (let q = x + 0.318; q < r; q += 1.714) roofPanel(q, q + 0.014, -21.842, -12.162, 0.144, soffit);
  }
  const pts = [
    [-263.697, -12.076],
    [-263.86, -21.04],
    [-266.13, -43.05],
    [-267.72, -59.29],
    [-270.29, -66.38],
    [-273.79, -87.65],
    [-275.169, -96.816],
  ];
  // The ground under the driveway sits below both curb returns.
  for (let j = 1; j < pts.length; j++) {
    const [x, y] = pts[j - 1],
      [a, b] = pts[j],
      r = j === 1 ? 5.812 : 4.289;
    const u = 4.289;
    quad(v(x - r, y, 0.004), v(a - u, b, 0.004), v(a + u, b, 0.004), v(x + r, y, 0.004), road);
    quad(v(west, y, 0.139), v(west, b, 0.139), v(a - u, b, 0.139), v(x - r, y, 0.139), walk);
    quad(v(x + r, y, 0.139), v(a + u, b, 0.139), v(-253.499, b, 0.139), v(-253.499, y, 0.139), walk);
    for (const s of [-1, 1]) {
      const q = [v(x + r * s, y, 0.139), v(a + u * s, b, 0.139), v(a + u * s, b, 0.004), v(x + r * s, y, 0.004)];
      if (s === 1) q.reverse();
      quad(...q, cast);
      const lip = [
        v(x + r * s, y, 0.144),
        v(a + u * s, b, 0.144),
        v(a + (u + 0.143) * s, b, 0.144),
        v(x + (r + 0.143) * s, y, 0.144),
      ];
      if (s === -1) lip.reverse();
      quad(...lip, cast);
    }
  }
  for (const x of [-267.274, -266.122, -264.97, -263.818, -262.666, -261.514, -260.362])
    roofPanel(x, x + 0.461, -17.196, -13.439, 0.007, stripe);
}
