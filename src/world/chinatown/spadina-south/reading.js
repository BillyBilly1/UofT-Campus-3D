// 116-124 Spadina, Reading Building, and 106-112 next door.
// JLL's 116 Spadina leasing brochure (2026 expense estimate, photo date
// unmarked), pages 1, 3–4 and 7–8. Front axes from the seven brick bays.
// The active shop fit is a historical interpretation. Former G2 is shown
// with its Adrift fascia as photographed, not as an operating bar.
// References and limitations, including the G4 assignment: refs14.json.
import {
  B,
  v,
  panel,
  face,
  quad,
  Y,
  Z,
  roofPanel,
  letters,
  roundel,
  pole,
  rod,
  glass,
  windowGlass,
  cream,
  tin,
  cast,
  slate,
  oak,
  iron,
  zinc,
  daylight,
} from './kit.js';
import {
  paint,
  chalk,
  limestone,
  gunmetal,
  brass,
  black,
  milk,
  redOak,
  mould,
  chamber,
  surround,
  sill,
  springDoor,
  coping,
  flutes,
} from './joinery.js';
import { florist } from './fittings.js';
const red = paint(0x9e4938, 0.0215),
  pier = paint(0x8d4335, 0.0215),
  umber = paint(0x735d4c, 0.0215),
  lightBrown = paint(0x92735a, 0.0215),
  ash = paint(0xc8ac80, 0.0218),
  whiteAsh = paint(0xe2cda7, 0.0218),
  granite = paint(0xa59888, 0.0214),
  stone = paint(0xc1ad97, 0.0214),
  grout = paint(0x918573, 0.0214),
  warm = paint(0xffcb80, 1.52),
  corner = paint(0x354048, 0.346),
  charcoal = paint(0x323032, 0.319),
  ice = paint(0xd2dadc, 0.149),
  green = paint(0x31574b),
  amber = paint(0x995123, 0.184),
  rose = paint(0xe59c88, 0.21),
  greyRoom = paint(0x524e48, 0.371),
  goldRoom = paint(0x897042, 0.36),
  sky = paint(0x657880, 0.36);
const podium = 7.092,
  fascia = 3.688;
function mill(l, r, b, t, s, h, coat, shade, transom) {
  const x = (l + r) * 0.5,
    margin = coat === red ? 0.569 : 0.412;
  const a = l + margin,
    c = r - margin;
  panel(l, r, 0, b, s, coat);
  panel(l, a, 0, s, t, coat);
  panel(c, r, 0, s, t, coat);
  panel(a, c, 0, h, t, coat);
  chamber(a, c, s, h, 0, 1.313, cast, shade ? greyRoom : sky, coat, cream);
  panel(a, c, 0.195, s, h, windowGlass);
  surround(a + 0.027, c - 0.027, s + 0.03, h - 0.029, 0.129, 0.206, iron, 0.033);
  mould(x - 0.024, x + 0.024, 0.122, 0.205, s, h, corner);
  if (transom) {
    mould(a, c, 0.108, 0.194, s + 0.488, s + 0.541, corner);
    for (const u of [x - 0.429, x + 0.43]) mould(u - 0.017, u + 0.017, 0.131, 0.204, s, s + 0.499, corner);
  }
  if (shade > 0.029) {
    panel(a + 0.039, c - 0.038, 0.366, h - (h - s) * shade, h, cast);
    mould(a + 0.042, c - 0.039, 0.339, 0.383, h - (h - s) * shade, h - (h - s) * shade + 0.024, tin);
  }
  sill(a, c, s, granite, 0.091);
}
// Low segmental openings have a real concave soffit. The back of the
// arch is an independent glass cut and sits inside the two jambs.
function shallowArch(l, r, start, top, blind) {
  const x = (l + r) / 2,
    a = l + 0.503,
    c = r - 0.503,
    spring = top - 0.793;
  panel(l, a, 0, start, top, stone);
  panel(c, r, 0, start, top, stone);
  chamber(a, c, start, spring + 0.294, 0, 1.726, cast, blind ? sky : greyRoom, stone, milk);
  panel(a, c, 0.207, start, spring, windowGlass);
  const pt = (i, y, d = 0) => {
    const u = i / 12;
    return v(a + u * (c - a), y, spring + 1.144 * u * (1 - u) + d);
  };
  for (let i = 0; i < 12; i++) {
    const p = pt(i, 0),
      q = pt(i + 1, 0),
      u = pt(i, 0.211),
      s = pt(i + 1, 0.211);
    quad(p, q, v(q.x, 0, top), v(p.x, 0, top), stone);
    quad(p, u, s, q, granite);
    quad(v(u.x, 0.207, spring), v(s.x, 0.207, spring), pt(i + 1, 0.207), pt(i, 0.207), windowGlass);
    rod(pt(i, 0.153, -0.031), pt(i + 1, 0.153, -0.031), 0.032, iron, 5);
  }
  for (const u of [a + 0.034, x, c - 0.031])
    mould(u - 0.031, u + 0.031, 0.14, 0.23, start, u === x ? spring + 0.237 : spring - 0.031, corner);
  mould(a, c, 0.139, 0.214, start + 0.677, start + 0.734, tin);
  for (const u of [x - 0.632, x + 0.597]) mould(u - 0.026, u + 0.026, 0.137, 0.232, start, start + 0.727, tin);
  if (blind) {
    panel(a + 0.046, c - 0.044, 0.392, start + 0.742, spring + 0.28, ice);
    panel(x - 0.543, x + 0.528, 0.393, start + 0.054, start + 0.63, cast);
    for (let z = start + 0.09; z < start + 0.622; z += 0.089) panel(x - 0.532, x + 0.517, 0.371, z, z + 0.019, granite);
  } else {
    B(a + 0.118, 1.178, spring - 0.368, c - 0.236, 1.363, spring - 0.315, daylight);
    if (l > 14) B(a + 0.256, 0.974, start, c - 0.174, 1.446, start + 0.154, whiteAsh);
  }
}
// The centre bay has a circular stone oculus cutting across the cornice.
function oculus(l, r) {
  const x = (l + r) * 0.5,
    z = 6.644,
    R = 0.941,
    w = (r - l) * 0.5;
  const pt = (i, Y0, rad) => {
    const a = (i * Math.PI) / 16;
    return v(x + Math.cos(a) * rad, Y0, z + Math.sin(a) * rad);
  };
  const out = (i) => {
    const a = (i * Math.PI) / 16;
    return pt(i, 0, w / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))));
  };
  panel(l, r, 0, 3.811, z - w, stone);
  chamber(x - 0.85, x + 0.85, z - 0.832, z + 0.837, 0.269, 1.669, iron, greyRoom, iron, iron);
  for (let j = 0; j < 32; j++) {
    quad(pt(j, 0, R), out(j), out(j + 1), pt(j + 1, 0, R), j < 16 ? red : stone);
    quad(pt(j, -0.194, 0.792), pt(j, -0.194, R), pt(j + 1, -0.194, R), pt(j + 1, -0.194, 0.792), chalk);
    quad(pt(j, -0.194, R), pt(j, 0, R), pt(j + 1, 0, R), pt(j + 1, -0.194, R), limestone);
    quad(pt(j, -0.194, 0.792), pt(j + 1, -0.194, 0.792), pt(j + 1, 0.269, 0.792), pt(j, 0.269, 0.792), stone);
  }
  roundel(x, 0.257, z, 0.793, glass, 32);
  B(x - 0.023, 0.207, z - 0.791, x + 0.023, 0.266, z + 0.791, corner);
  B(x - 0.791, 0.207, z - 0.027, x + 0.791, 0.263, z + 0.027, corner);
  return z + w;
}
function plinth(l, r, h) {
  mould(l, r, -0.019, 0.117, 0.083, h, stone);
  mould(l, r, -0.067, 0.144, 0.087, 0.384, slate);
  for (const z of [0.802, 1.342, 1.884, 2.424, 2.966, 3.504]) if (z < h - 0.02) panel(l, r, -0.021, z, z + 0.01, grout);
}
function shoes(x, y, z, body) {
  mould(x - 0.147, x + 0.145, y - 0.057, y + 0.051, z, z + 0.035, milk);
  mould(x - 0.137, x + 0.138, y - 0.054, y + 0.046, z + 0.035, z + 0.082, body);
  B(x - 0.133, y - 0.056, z + 0.079, x + 0.017, y + 0.042, z + 0.153, body);
  for (let j = 0; j < 3; j++)
    panel(x - 0.041 + j * 0.026, x - 0.033 + j * 0.026, y - 0.058, z + 0.054, z + 0.102, cream);
}
function adrift(l, r, b) {
  // Left window retains the handrail and tall display. The right has
  // horizontal timber shelves receding beyond the warm interior reveal.
  if (l < 1) {
    B(l + 0.193, 2.163, b, r - 0.187, 2.564, 2.548, ash);
    const x = (l + r) / 2;
    for (const z of [0.834, 1.32, 1.837]) {
      B(l + 0.301, 2.012, z, r - 0.295, 2.196, z + 0.076, oak);
      for (const u of [x - 0.74, x - 0.236, x + 0.239, x + 0.731]) shoes(u, 2.158, z + 0.079, z > 1.8 ? green : corner);
    }
    for (const x of [l + 0.236, r - 0.278]) mould(x - 0.046, x + 0.045, 1.971, 2.272, b, 2.585, iron);
    const a = v(l + 0.272, 0.748, b + 0.076),
      c = v(r - 0.352, 0.731, 1.492);
    rod(a, c, 0.033, iron, 7);
    for (const p of [0.278, 0.651, 1]) {
      const q = a.add(c.sub(a).scale(p));
      rod(v(q.x, q.y, b), q, 0.021, iron, 6);
    }
    B(x + 0.337, 0.891, b, x + 0.789, 1.582, 1.489, charcoal);
    letters('116', x + 0.554, 0.871, 1.272, 0.293, 0.106, cream);
  } else {
    B(l + 0.059, 2.512, b, r - 0.203, 3.471, 2.694, ash);
    for (let j = 0; j < 5; j++) {
      const z = 0.717 + j * 0.371;
      mould(l + 0.118, r - 0.242, 2.196, 2.588, z, z + 0.071, whiteAsh);
      mould(l + 0.15, r - 0.303, 2.325, 2.438, z - 0.019, z + 0.001, warm);
      if (j === 1 || j === 2)
        for (const u of [l + 0.433, l + 0.961, r - 0.64]) shoes(u, 2.329, z + 0.074, j === 1 ? redOak : iron);
    }
    B(l + 0.183, 0.985, b, r - 0.54, 1.581, b + 0.308, ash);
    for (const [x, m] of [
      [l + 0.356, green],
      [l + 0.764, amber],
      [l + 1.173, black],
    ]) {
      mould(x - 0.109, x + 0.112, 1.023, 1.151, b + 0.382, b + 1.097, m);
      for (const z of [b + 0.387, b + 1.093]) roundel(x, 1.02, z, 0.109, m, 10);
      for (const z of [b + 0.465, b + 0.947]) B(x - 0.101, 0.982, z, x + 0.101, 1.026, z + 0.021, zinc);
    }
  }
  B(l + 0.15, 1.728, 2.591, r - 0.172, 1.981, 2.639, warm);
}
function cosmetics(x, y, z, h, m) {
  const r = h > 0.2 ? 0.046 : 0.063;
  pole(x, y, z, z + h, r, m, 8);
  pole(x, y, z + h - 0.018, z + h + 0.026, r * 0.73, cream, 7);
  panel(x - 0.025, x + 0.025, y - r - 0.002, z + 0.043, z + 0.094, milk);
}
function detox(l, r, b, t, left) {
  const x = (l + r) / 2;
  // White marble branding, pale ash island, metal-framed ledges and
  // test sink from the store photograph and 2019 account. The retail
  // floor steps down behind the door; no passable underground room.
  if (left) {
    B(l + 0.049, 3.177, b, r - 0.039, 3.738, 2.669, chalk);
    for (const [dx, z] of [
      [-0.774, 2.164],
      [-0.933, 1.408],
      [0.407, 0.813],
    ]) {
      rod(v(x + dx, 3.152, z), v(x + dx + 0.508, 3.152, z + 0.267), 0.008, cast, 4);
      rod(v(x + dx + 0.507, 3.152, z + 0.267), v(x + dx + 0.992, 3.152, z + 0.308), 0.006, cast, 4);
    }
    letters('detox', x, 3.137, 1.862, 1.026, 0.281, ink, 3, 0.009);
    letters('yourbeauty', x, 3.137, 1.62, 1.107, 0.149, ink);
    B(l + 0.178, 1.149, 0.426, r - 0.229, 2.014, 0.981, whiteAsh);
    mould(l + 0.142, r - 0.196, 1.113, 2.04, 0.973, 1.053, chalk);
    B(x - 0.318, 1.236, 1.054, x + 0.314, 1.771, 1.076, tin);
    B(x - 0.272, 1.316, 1.077, x + 0.268, 1.696, 1.093, slate);
    pole(x + 0.211, 1.873, 1.051, 1.415, 0.022, zinc, 6);
    rod(v(x + 0.211, 1.873, 1.408), v(x + 0.211, 1.527, 1.408), 0.021, tin, 7);
    for (let i = 0; i < 4; i++)
      cosmetics(l + 0.293 + i * 0.122, 1.284, 1.058, 0.143 + i * 0.034, i < 2 ? amber : cream);
    florist(r - 0.54, 1.571, 1.058, 6);
    for(const [p,q] of [[l+.049,x-.605],[x+.601,r-.049]]){
      if(q-p<.209)continue;
      for(let i=0;i<3;i++){
        const h=1.19+i*.419;
        B(p,2.798,h,q,3.206,h+.028,brass);
        for(let j=0;j<3;j++)cosmetics(p+(q-p)*(j+.5)/3,2.93,h+.029,.151+.042*j,[amber,green,rose][(i+j)%3]);
      }
    }
    // Display notices fixed to the inside of one pane.
    panel(l + 0.138, l + 0.616, 0.34, 1.312, 2.074, milk);
    for (let i = 0; i < 5; i++) panel(l + 0.211, l + 0.528, 0.328, 1.427 + i * 0.088, 1.442 + i * 0.088, slate);
  } else {
    B(l + 0.071, 2.619, b, r - 0.086, 2.907, 2.737, whiteAsh);
    for (const u of [l + 0.154, x + 0.211, r - 0.158]) pole(u, 2.369, b, 2.72, 0.022, tin, 5);
    for (const [j, colours] of [
      [0, [milk, amber, rose, rose, ash]],
      [1, [amber, amber, amber, milk, milk, milk, rose]],
      [2, [green, green, milk, amber, milk]],
      [3, [cream, ice, rose, whiteAsh]],
    ]) {
      const z = 0.784 + j * 0.472;
      B(l + 0.128, 2.36, z, r - 0.134, 2.723, z + 0.053, chalk);
      B(l + 0.173, 2.498, z - 0.024, r - 0.179, 2.609, z, daylight);
      for (const [i, m] of colours.entries()) {
        if (j !== 1 && i < 2) B(l + 0.273 + i * 0.249, 2.412, z + 0.056, l + 0.481 + i * 0.249, 2.582, z + 0.357, m);
        else cosmetics(l + 0.306 + i * 0.249, 2.498, z + 0.059, 0.128 + [1, 2, 3, 0][i % 4] * 0.054, m);
      }
    }
    B(l + 0.329, 1.063, b, r - 0.239, 1.697, 0.969, ash);
    mould(l + 0.295, r - 0.212, 0.994, 1.733, 0.962, 1.018, chalk);
    B(x - 0.351, 1.121, 1.019, x + 0.262, 1.452, 1.144, whiteAsh);
    for (let i = 0; i < 5; i++) cosmetics(x - 0.247 + i * 0.103, 1.253, 1.147, 0.198, amber);
    florist(r - 0.501, 1.309, 1.022, 8);
  }
}
const ink = paint(0x292728);
function lobby(a, c, d) {
  const x = (a + c) / 2;
  B(a + 0.141, d + 0.613, 0.15, c - 0.124, d + 2.109, 0.181, slate);
  B(a + 0.244, 3.432, 0.161, c - 0.256, 3.578, 2.783, oak);
  for (let i = 0; i < 2; i++) {
    const l = x - 0.725 + i * 0.731;
    mould(l, l + 0.72, 3.324, 3.429, 0.186, 2.537, tin);
    for (let z of [0.367, 0.988, 1.609, 2.23]) panel(l + 0.073, l + 0.657, 3.317, z, z + 0.019, zinc);
  }
  for (const u of [a + 0.143, c - 0.161]) mould(u - 0.073, u + 0.068, d + 0.067, d + 2.394, 0.159, 2.869, limestone);
}
function portal(a, c, idx, d) {
  const x = (a + c) / 2,
    b = 0.158,
    t = idx === 3 ? 3.293 : 2.753;
  chamber(a, c, b, t, -0.001, 4.056, limestone, idx === 1 ? goldRoom : cream, stone, milk);
  springDoor(x - 0.858, x + 0.858, d, b, 2.664, idx === 1 ? black : tin, '', true);
  for (const [u, v1] of [
    [a, x - 0.858],
    [x + 0.858, c],
  ]) {
    panel(u, v1, d, b, t, glass);
    for (const p of [u + 0.029, v1 - 0.028])
      mould(p - 0.033, p + 0.032, d - 0.069, d + 0.041, b, t, idx === 1 ? iron : tin);
    mould(u, v1, d - 0.064, d + 0.014, b + 0.143, b + 0.206, zinc);
  }
  panel(x - 0.858, x + 0.858, d, 2.663, t, glass);
  mould(a, c, d - 0.132, d + 0.043, 2.614, 2.698, idx === 1 ? black : tin);
  for (const p of [a + 0.131, c - 0.165]) mould(p - 0.031, p + 0.032, 0.032, d - 0.034, t - 0.036, t, granite);
  B(x - 0.198, 0.167, t - 0.034, x + 0.191, d - 0.086, t - 0.008, daylight);
  B(a - 0.021, -0.024, 0.125, c + 0.022, d + 0.017, b + 0.004, cast);
  if (idx === 3) {
    mould(a, c, d - 0.147, d + 0.116, 2.742, 3.291, charcoal);
    letters('116 SPADINA AVE', x, d - 0.175, 3.018, c - a - 0.265, 0.187, daylight, 1, 0.025);
    mould(a - 0.035, a + 0.093, -0.058, 0.042, 1.074, 1.487, iron);
    roundel(a + 0.023, -0.071, 1.362, 0.029, cream, 8);
    lobby(a, c, d);
  } else if (idx === 1) {
    // Retractable security grille recessed behind the leased doorway.
    for (const s of [-1, 1]) {
      const q = x + s * 0.866;
      B(q - 0.082, 1.596, 0.164, q + 0.084, 2.008, 2.702, iron);
      for (let z = 0.235; z < 2.653; z += 0.14)
        rod(v(q - 0.107, 1.587, z), v(q + 0.104, 1.587, z + 0.121), 0.01, tin, 4);
    }
    B(a + 0.152, 3.238, 0.159, c - 0.181, 3.742, 2.652, ash);
    for (let h = 0.357; h < 2.565; h += 0.352) {
      mould(a + 0.222, c - 0.229, 3.066, 3.287, h, h + 0.052, whiteAsh);
      B(a + 0.228, 3.12, h - 0.017, c - 0.246, 3.225, h + 0.001, warm);
    }
    for (let i = 0; i < 5; i++) shoes(x + 0.218, 3.132, 0.404 + i * 0.352, i === 2 ? green : black);
  } else {
    for (const s of [-1, 1]) {
      const q = x + s * 0.913;
      rod(v(q, 1.273, 1.094), v(q, 3.419, 0.516), 0.034, zinc, 6);
      for (const y of [1.283, 2.284, 3.371]) pole(q, y, 0.158, 1.091 - (y - 1.273) * 0.269, 0.027, zinc, 6);
    }
    mould(a + 0.09, c - 0.101, 3.708, 4.026, 0.161, 1.044, ash);
    B(a + 0.069, 3.583, 1.015, c - 0.074, 4.002, 1.084, milk);
    B(x - 0.276, 3.658, 1.085, x + 0.135, 3.747, 1.419, zinc);
    florist(c - 0.481, 3.786, 1.085, 7);
    for(const q of [a+.121,c-.133])pole(q,3.776,1.081,2.42,.021,brass,6);
    for(let i=0;i<3;i++){
      const h=1.521+i*.374;
      B(a+.101,3.71,h,c-.114,3.973,h+.043,oak);
      B(a+.111,3.762,h-.017,c-.123,3.799,h,daylight);
      for(let j=0;j<7;j++){
        const p=a+.218+(c-a-.438)*j/6;
        if(i===1&&j<2)continue;
        if((i+j)%3===0)B(p-.076,3.741,h+.043,p+.072,3.891,h+.292,green);
        else cosmetics(p,3.826,h+.044,.13+.032*(j%4),i===2?rose:amber);
      }
    }
  }
}
export function reading(w, h) {
  const pitch = w / 7;
  for (let i = 0; i < 7; i++) {
    const l = i * pitch,
      r = l + pitch,
      x = (l + r) * 0.5;
    const a = l + (i === 3 ? 0.694 : 0.532),
      c = r - (a - l);
    const center = i === 3;
    const t = center ? 3.293 : 2.753;
    plinth(l, a, center ? 3.879 : fascia);
    plinth(c, r, center ? 3.879 : fascia);
    if (i % 2) portal(a, c, i, i === 1 ? 0.886 : center ? 1.061 : 0.623);
    else {
      const z = i === 4 ? 0.227 : 0.561;
      chamber(a, c, z, t, 0, 3.884, cast, i === 0 || i === 2 ? goldRoom : chalk, stone, cream);
      panel(a, c, 0.237, z, t, glass);
      surround(a + 0.02, c - 0.02, z + 0.037, t - 0.037, 0.151, 0.252, tin, 0.041);
      mould(a - 0.039, c + 0.044, -0.066, 0.251, 0.081, z, slate);
      if (i === 4) {
        mould(x - 0.021, x + 0.023, 0.154, 0.266, z, t, tin);
        mould(a, c, 0.117, 0.239, t - 0.491, t - 0.441, tin);
      }
      if (i === 0 || i === 2) adrift(a, c, z);
      else detox(a, c, z, t, i === 4);
    }
    if (!center) {
      const frame = i === 1 || i === 2 ? charcoal : ice;
      mould(l + 0.012, r - 0.012, -0.093, 0.114, t - 0.005, fascia, frame);
      surround(l + 0.041, r - 0.043, t + 0.032, fascia - 0.037, -0.114, -0.057, granite, 0.027);
      if (i === 1) letters('116 Spadina Ave', x, -0.131, 3.227, 2.263, 0.204, milk, 1, 0.011);
      if (i === 2) letters('adrift', x, -0.137, 3.223, 2.112, 0.482, chalk, 3, 0.027);
      if (i === 5) letters('THE DETOX MARKET', x, -0.131, 3.213, 3.016, 0.201, ink, 1, 0.014);
      shallowArch(l, r, fascia, podium, i < 2);
    } else {
      mould(a, c, -0.016, 0.391, t, 3.866, stone);
      mould(a - 0.162, a + 0.031, -0.037, 0.218, 0.115, 3.852, stone);
      mould(c - 0.026, c + 0.153, -0.034, 0.211, 0.128, 3.852, stone);
    }
    const start = center ? oculus(l, r) : podium;
    if (!center) {
      mould(l, r, -0.117, 0.032, podium - 0.284, podium - 0.147, granite);
      mould(l, r, -0.175, 0.083, podium - 0.139, podium - 0.031, chalk);
    }
    const rise = (h - podium - 0.229) / 6;
    for (let j = 0; j < 6; j++) {
      const z = podium + rise * j,
        t = z + rise;
      if (center && j === 4) {
        panel(l, r, 0, z, t, red);
        mould(l + 0.638, r - 0.63, -0.052, 0.033, z + 0.604, t - 0.441, stone);
        surround(l + 0.799, r - 0.789, z + 0.746, t - 0.614, -0.098, -0.024, limestone, 0.076);
        for (const [n, line] of ['READING', 'BUILDING', '1925'].entries())
          letters(line, x, -0.081, z + 2.167 - n * 0.477, 1.73, 0.28, slate, 1, 0.023);
      } else {
        const b = j === 0 ? start : z;
        mill(
          l,
          r,
          b,
          t,
          Math.max(z + 0.731, b + 0.081),
          t - 0.606,
          red,
          [0.031, 0.23, 0.549, 0.048, 0.139, 0.058, 0.411][(i + 2 * j) % 7],
          j === 0 || j === 3,
        );
      }
    }
    mould(l, l + 0.119, -0.054, 0.113, podium, h - 0.158, pier);
  }
  panel(0, w, 0, h - 0.235, h, red);
  cope(w, h, red);
  B(0, -1.33, 0.111, w, 0.036, 0.139, cast);
  for (const u of [1.694, 3.446, 5.374, 7.004, 9.356, 11.562, 13.242, 15.219, 17.233, 19.163, 21.144, 22.858, 24.887])
    roofPanel(u, u + 0.016, -1.329, 0.006, 0.142, granite);
}
// North wall (Camden / Oxley service lane). Raised rectangular basement
// lights, full-height brick piers and corbelled head per the City's 2017
// register. The number of side lights is a photographic estimate.
export function readingLane(w, h) {
  const n = 7,
    p = w / n,
    s = 2.114,
    top = h - 0.229;
  for (let i = 0; i < n; i++) {
    const l = p * i,
      r = l + p,
      a = l + 0.751,
      c = r - 0.752;
    mould(l, a, -0.048, 0.146, 0.06, s, granite);
    mould(c, r, -0.048, 0.147, 0.06, s, granite);
    mould(a, c, -0.048, 0.148, 1.565, s, granite);
    mould(a, c, -0.126, 0.152, 0.052, 0.26, slate);
    chamber(a, c, 0.26, 1.565, 0, 1.234, slate, sky, granite);
    panel(a, c, 0.231, 0.26, 1.565, windowGlass);
    surround(a + 0.041, c - 0.042, 0.324, 1.512, 0.079, 0.252, zinc, 0.047);
    for (const d of [0.345, 0.666]) {
      const x = a + (c - a) * d;
      mould(x - 0.023, x + 0.024, 0.143, 0.271, 0.273, 1.54, iron);
    }
    mould(l, r, -0.1, 0.054, s - 0.091, s, stone);
    const y = 4.519;
    mill(l, r, s, y, 2.275, 4.107, red, i === 3 ? 0.638 : 0.209, false);
    for (let j = 0; j < 6; j++) {
      const dz = (top - y) / 6,
        z = y + j * dz;
      mill(
        l,
        r,
        z,
        z + dz,
        z + 0.643,
        z + dz - 0.629,
        red,
        [0.111, 0.286, 0, 0.077, 0.38, 0.612, 0.128][(i + j) % 7],
        j === 1 || j === 4,
      );
    }
    mould(l, l + 0.298, -0.112, 0.062, s, top, pier);
    mould(l + 0.254, l + 0.331, -0.13, 0.047, s, top, red);
  }
  panel(0, w, 0, top, h, red);
  cope(w, h, red);
}
function cope(w, h, coat) {
  for (let y = 0; y < w - 0.181; y += 0.398) mould(y, y + 0.183, -0.126, 0.009, h - 0.427, h - 0.222, coat);
  coping(0, w, h, coat, granite);
}
function brassDoor(l, r, x, d, name) {
  const a = x - 0.926,
    c = x + 0.925;
  chamber(a, c, 0.156, 3.141, 0, 3.998, granite, umber, stone, limestone);
  springDoor(a, c, d, 0.157, 3.111, corner, name, true);
  plinth(l, a, 3.14);
  plinth(c, r, 3.14);
  mould(l, r, -0.143, 0.087, 3.136, 3.716, corner);
  letters(name, x, -0.187, 3.417, 0.829, 0.282, milk, 1, 0.034);
  B(a - 0.031, -0.119, 0.139, c + 0.033, d, 0.164, cast);
  mould(x - 0.742, x + 0.747, 3.141, 3.668, 0.156, 2.587, tin);
  for (const u of [x - 0.288, x + 0.289]) mould(u - 0.273, u + 0.27, 3.044, 3.184, 0.181, 2.474, zinc);
  B(x - 0.353, d + 0.327, 0.159, x + 0.354, 2.724, 0.173, slate);
  B(x - 0.402, 0.261, 3.081, x + 0.376, d + 0.279, 3.128, daylight);
}
// The brown brick warehouse at 106–112 is a separate construction
// from the red Reading Building. The join at y -686.64 follows the two
// city roof records, with no duplicated party wall.
export function southReading(w, h) {
  const zones = [0, 5.626, 8.299, 13.493, 16.017, 20.339, 23.535, w];
  for (let i = 0; i < 7; i++) {
    const a = zones[i],
      c = zones[i + 1],
      l = a + 0.361,
      r = c - 0.296,
      x = (l + r) / 2;
    if (i % 2)
      brassDoor(
        a,
        c,
        [0, 6.966, 0, 14.744, 0, 22.394][i],
        i === 3 ? 0.713 : 0.535,
        ['', '106', '', '110', '', '112'][i],
      );
    else {
      plinth(a, l, 3.715);
      plinth(r, c, 3.715);
      const b = i === 4 ? 0.649 : 0.392;
      chamber(l, r, b, 3.076, 0, 3.357, oak, i === 2 ? stone : greyRoom, cream);
      panel(l, r, 0.217, b, 3.071, glass);
      mould(l, r, -0.073, 0.261, 0.127, b, granite);
      surround(l + 0.026, r - 0.024, b + 0.021, 3.024, 0.081, 0.263, iron, 0.052);
      mould(l, r, 0.104, 0.214, 2.562, 2.617, corner);
      for (let p = l + 0.942; p < r - 0.279; p += 1.123) mould(p - 0.028, p + 0.028, 0.115, 0.239, b, 3.024, corner);
      mould(l, r, -0.116, 0.119, 3.058, 3.72, i === 0 ? charcoal : i === 2 ? redOak : chalk);
      if (i === 0) {
        flutes(l + 0.191, r - 0.212, 0.391, 2.88, 2.173, 22, lightBrown, oak);
        for (const u of [l + 0.557, x, r - 0.482]) {
          mould(u - 0.465, u + 0.462, 1.186, 1.882, 0.392, 0.801, granite);
          florist(u, 1.506, 0.808, 7);
        }
        B(l + 0.351, 1.715, 2.614, r - 0.371, 1.824, 2.683, warm);
      }
      if (i === 2) {
        for (const u of [l + 0.855, r - 0.836]) {
          B(u - 0.565, 1.846, 0.396, u + 0.558, 2.019, 2.367, umber);
          panel(u - 0.491, u + 0.496, 1.821, 0.477, 2.296, cream);
          roundel(u, 1.809, 1.728, 0.302, u < x ? red : green, 15);
          for (const z of [0.929, 1.043, 1.156]) panel(u - 0.218, u + 0.217, 1.79, z, z + 0.022, charcoal);
          pole(u, 1.426, 2.709, 3.065, 0.013, brass, 6);
          rod(v(u, 1.426, 2.492), v(u, 1.426, 2.741), 0.243, iron, 9, 0.078);
        }
      }
      if (i === 4) {
        B(l + 0.224, 1.317, 0.65, r - 0.177, 1.914, 1.263, lightBrown);
        B(l + 0.177, 1.231, 1.237, r - 0.136, 1.929, 1.328, limestone);
        for (const p of [x - 0.492, x - 0.275, x - 0.158, x + 0.127])
          B(p, 1.451, 1.327, p + 0.109, 1.662, 1.679, p < x ? greyRoom : chalk);
        florist(r - 0.593, 1.49, 1.332, 10);
        mould(l + 0.414, r - 0.397, 2.978, 3.201, 1.476, 2.466, iron);
        panel(l + 0.49, r - 0.452, 2.949, 1.542, 2.386, ice);
      }
      if (i === 6) {
        for (const z of [0.644, 1.143, 1.631, 2.093]) {
          B(l + 0.116, 1.08, z, r - 0.139, 1.581, z + 0.054, ash);
          for (const [j, m] of [cast, whiteAsh, milk, oak].entries()) {
            const u = l + 0.261 + j * 0.494;
            B(u, 1.133, z + 0.056, u + 0.365, 1.418, z + 0.32, m);
            panel(u + 0.089, u + 0.272, 1.126, z + 0.181, z + 0.224, cream);
          }
        }
      }
    }
  }
  const base = 3.713;
  for (let j = 0; j < 7; j++) {
    const dz = (h - base - 0.201) / 7,
      z = base + dz * j;
    for (let i = 0; i < 10; i++) {
      const l = (i * w) / 10,
        r = ((i + 1) * w) / 10;
      mill(
        l,
        r,
        z,
        z + dz,
        z + 0.414,
        z + dz - 0.511,
        lightBrown,
        [0, 0.165, 0.308, 0.107, 0.39, 0.57][(i + 2 * j) % 6],
        j === 1,
      );
      if (i % 2 === 0) mould(l - 0.021, l + 0.243, -0.176, 0.014, z, z + dz, umber);
      if (i === 0 || i === 9) mould(l + 0.154, l + 0.313, -0.198, 0.019, z, z + dz, granite);
    }
  }
  panel(0, w, 0, h - 0.202, h, umber);
  cope(w, h, umber);
  B(0, -1.33, 0.113, w, 0.112, 0.137, cast);
}
