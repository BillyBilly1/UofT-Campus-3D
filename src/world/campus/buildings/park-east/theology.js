// 47 Queen’s Park Crescent East. The street elevation is five linked
// parts, not one repeated window bay. The raised side openings in the
// masonry portico are open to the air below the upper terrace.
import {
  M,
  v,
  B,
  rod,
  tri,
  quad,
  place,
  ash,
  pale,
  metal,
  bronze,
  slate,
  reveal,
  segment,
  letters,
  shift,
  Z,
} from './common.js';
import { red, russet, clay, rooms, chimney, dormer, eaves, band } from './heritage.js';
import { arc, archHead, panel, frame, ink, glass } from '../victoria/stone.js';
import { landing } from '../victoria/landings.js';
const white = new M(0xdad1ba, 0.24),
  cream = new M(0xbfb295, 0.0216),
  earth = new M(0x813b30, 0.0215),
  sienna = new M(0xaa5436, 0.0215),
  rail = new M(0x27282f, 0.43),
  blue = new M(0x283b74, 0.27);
const eave = 9.03;
function cap(f, x1, x2, z, h, d, m) {
  f.ledge(x1, x2, z, h, -0.024, d, m);
}
function railing(f, z, h) {
  const w = f.width,
    n = Math.max(1, Math.round(w / 0.151));
  for (const t of [z + 0.093, h]) cap(f, -0.05, w + 0.05, t, t + 0.048, 0.046, rail);
  for (let j = 0; j <= n; j++) {
    const x = (j * w) / n;
    rod(f.at(x, z, 0.011), f.at(x, h, 0.011), j === 0 || j === n ? 0.032 : 0.014, rail, 5);
  }
}
function roundWindow(f, u, sill, spring, rise, r, top, trim = cream) {
  place(f.at(u, 0), f.u.scale(-1), () => {
    archHead(0, r, spring, rise, top, russet, 0.218);
    arc(0, 0.079, spring, r, rise, 0.143, 0.222, trim);
    arc(0, 0.046, spring, r + 0.138, rise + 0.138, 0.067, 0.209, white);
    panel(-r, r, 0.562, spring - 0.02, spring + rise + 0.098, ink);
    const p = (i) => v(r * Math.cos((i * Math.PI) / 18), 0.203, spring + rise * Math.sin((i * Math.PI) / 18));
    for (let i = 0; i < 18; i++) tri(v(0, 0.203, spring), p(i), p(i + 1), glass);
    arc(0, 0.213, spring, r - 0.041, rise - 0.039, 0.058, 0.036, white);
    B(-r - 0.162, -0.169, spring - 0.06, r + 0.162, 0.171, spring + 0.059, white);
    for (const s of [-1, 1]) {
      const x = s * r;
      B(x - 0.086, -0.106, sill, x + 0.079, 0.189, spring, trim);
      B(x - 0.111, -0.151, spring - 0.131, x + 0.119, 0.146, spring + 0.083, white);
    }
  });
  reveal(f, u - r, u + r, sill, spring, { plane: -0.188, transom: 0.732, frame: white, depth: 1.64, sill: false });
  cap(f, u - r - 0.235, u + r + 0.235, sill - 0.137, sill, 0.221, cream);
}
function gable(f, z, h, d, w = f.width, open = false) {
  const x = f.width * 0.5,
    a = x - w / 2,
    b = x + w / 2;
  if (!open) tri(f.at(b, z), f.at(a, z), f.at(x, h), red);
  const m = f.at(x, h, 0.338),
    t = f.at(x, h, -d);
  for (const [s, u] of [
    [-1, a],
    [1, b],
  ]) {
    const e = f.at(u, z, 0.338),
      q = f.at(u, z, -d);
    const p = s > 0 ? [e, m, t, q] : [m, e, q, t];
    quad(...p, slate);
    quad(...p.reverse().map((v) => v.sub(Z.scale(0.103))), ash);
    rod(e, m, 0.154, white, 6);
    rod(e.sub(Z.scale(0.191)), m.sub(Z.scale(0.191)), 0.087, cream, 6);
  }
  rod(m, t, 0.061, metal, 6);
}
function skirt(f, h) {
  const w = f.width,
    loft = shift(f, -1.86);
  loft.panel(0, w, eave, h, 0, red);
  quad(f.at(w, eave, 0.342), f.at(0, eave, 0.342), loft.at(0, h + 0.02), loft.at(w, h + 0.02), slate);
  for (const x of [0, w]) {
    const p = f.at(x, eave, 0.342),
      q = loft.at(x, h + 0.02),
      r = loft.at(x, eave);
    if (x === 0) tri(p, q, r, slate);
    else tri(r, q, p, slate);
  }
}
function shortDormer(f, x, width = 1.412) {
  const d = shift(f, -0.437, x - width * 0.5, x + width * 0.5);
  dormer(d, d.width * 0.5, eave + 0.907, d.width, 1.671, 2.734, white);
}
function veranda(f, z) {
  const floor = landing('theology');
  const w = f.width,
    x = w / 2;
  // Narrow three-light head recessed behind the shaded forecourt.
  cap(f, 0, w, z, floor, 0.113, ash);
  f.panel(0, x - 0.875, floor, 4.731, 0, earth);
  f.panel(x + 0.875, w, floor, 4.731, 0, earth);
  reveal(f, x - 0.875, x + 0.875, floor, 3.963, {
    divisions: 2,
    transom: 0.738,
    frame: bronze,
    plane: -0.281,
    depth: 2.31,
    sill: false,
    blind: false,
  });
  for (const i of [-1, 1]) {
    const u = x + i * 0.392;
    f.ledge(u - 0.377, u + 0.377, floor + 0.047, 1.826, -0.281, -0.182, frame);
    f.ledge(u - 0.265, u + 0.265, floor + 0.145, 1.714, -0.187, -0.125, ink);
    rod(f.at(x + i * 0.113, 1.771, -0.119), f.at(x + i * 0.113, 2.131, -0.119), 0.031, cream, 6);
  }
  f.panel(x - 0.875, x + 0.875, 3.963, 4.741, 0, earth);
  f.panel(0, w, 4.731, 5.396, 0, red);
  f.panel(0, x - 1.012, 5.396, eave, 0, russet);
  f.panel(x + 1.012, w, 5.396, eave, 0, russet);
  roundWindow(f, x, 5.396, 7.462, 0.91, 1.012, eave, red);
  place(f.at(w, 0), f.u.scale(-1), () => {
    const path = [
      [0, 0.008],
      [0, -2.438],
      [w, -2.438],
      [w, 0.008],
    ];
    for (let i = 0; i < 3; i++) {
      const face = segment(path[i + 1], path[i]),
        s = face.width,
        u = s / 2,
        r = u - 0.418;
      const rise = i === 1 ? 1.08 : 0.841;
      for (const a of [0, s - 0.418]) {
        face.ledge(a, a + 0.418, floor - 0.071, 4.369, -0.419, 0, russet);
        face.ledge(a - 0.052, a + 0.469, 2.491, 2.776, -0.471, 0.057, cream);
        face.ledge(a - 0.033, a + 0.452, 4.019, 4.341, -0.429, 0.035, cream);
      }
      place(face.at(u, 0), face.u.scale(-1), () => {
        archHead(0, r, 2.707, rise, 4.287, russet, 0.417);
        arc(0, 0.029, 2.707, r, rise, 0.182, 0.127, earth);
        arc(0, 0.021, 2.707, r + 0.181, rise + 0.184, 0.073, 0.159, sienna);
        B(-0.14, -0.142, 2.671 + rise, 0.141, 0.071, 3.061 + rise, cream);
      });
      cap(face, -0.021, s + 0.022, 4.182, 4.469, 0.062, cream);
      cap(face, -0.028, s + 0.025, 4.467, 5.269, 0.034, russet);
      cap(face, -0.046, s + 0.051, 5.24, 5.364, 0.109, earth);
      for (const a of [0.131, u - 0.196, s - 0.456]) {
        cap(face, a, a + 0.331, 4.422, 5.281, 0.116, sienna);
        cap(face, a - 0.025, a + 0.354, 4.981, 5.051, 0.162, clay);
      }
      railing(shift(face, 0.066), 5.337, 5.813);
    }
    B(0, -2.463, 4.21, w, 0.021, 4.857, red);
    for (const u of [0.227, w - 0.232]) {
      B(u - 0.229, -2.451, 0.084, u + 0.23, -0.022, 0.935, earth);
      B(u - 0.231, -3.991, 0.072, u + 0.229, -2.361, 0.718, ash);
      B(u - 0.244, -4.041, 0.686, u + 0.239, -2.369, 0.773, cream);
    }
    // Under the portico the transverse faces of all three arches need
    // a back as well as a soffit. Their timber ceiling is just above.
    const inside = [
      [0.417, 0.011],
      [0.417, -2.021],
      [w - 0.417, -2.021],
      [w - 0.417, 0.011],
    ];
    for (let i = 0; i < 3; i++) {
      const side = segment(inside[i], inside[i + 1]),
        a = side.width / 2,
        r = a - (i === 1 ? 0.001 : 0.209);
      place(side.at(a, 0), side.u.scale(-1), () => {
        archHead(0, r, 2.707, i === 1 ? 1.08 : 0.841, 4.225, earth, 0.059);
        for (const s of [-1, 1]) B(s * r - 0.048, -0.087, 0.878, s * r + 0.048, 0.033, 4.207, earth);
      });
    }
  });
}
function patternedPanel(f, z, h) {
  const w = f.width;
  cap(f, 0, w, z, h, 0.064, sienna);
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 5; i++) {
      const x = (w * (i + 0.54)) / 5,
        t = z + ((h - z) * (j + 0.48)) / 5;
      if ((i + j) % 2 === 0) cap(f, x - 0.067, x + 0.067, t - 0.079, t + 0.074, 0.105, clay);
    }
}
function canted(f, z, h, turret = false) {
  const w = f.width,
    a = turret ? 0.842 : 0.72,
    depth = turret ? 1.361 : 0.912;
  const p = [
    [0, 0],
    [a, -depth],
    [w - a, -depth],
    [w, 0],
  ];
  place(f.at(w, 0), f.u.scale(-1), () => {
    for (let i = 0; i < 3; i++) {
      const face = segment(p[i + 1], p[i]),
        d = face.width,
        c = d / 2,
        r = (d - (turret ? 0.368 : 0.41)) / 2;
      const edge = (lo, hi, t, l, m) => {
        face.panel(0, c - r, lo, hi, 0, russet);
        face.panel(c + r, d, lo, hi, 0, russet);
        face.panel(c - r, c + r, lo, t, 0, m);
        face.panel(c - r, c + r, l, hi, 0, m);
        reveal(face, c - r, c + r, t, l, {
          frame: white,
          plane: -0.124,
          depth: 1.16,
          divisions: i === 1 && !turret ? 2 : 1,
          transom: turret ? 0 : 0.694,
          sill: false,
        });
        for (const x of [c - r, c + r]) face.ledge(x - 0.044, x + 0.042, t - 0.035, l + 0.037, -0.135, 0.024, white);
        cap(face, c - r - 0.089, c + r + 0.091, t - 0.082, t + 0.02, 0.097, cream);
      };
      if (turret) {
        cap(face, -0.021, d + 0.014, z, z + 0.254, 0.063, cream);
        cap(face, -0.079, d + 0.076, z + 0.234, z + 0.469, 0.182, pale);
        edge(z + 0.469, h, 5.713, 8.486, cream);
        cap(face, 0, d, h - 0.33, h, 0.134, cream);
        cap(face, -0.081, d + 0.082, h - 0.16, h + 0.139, 0.221, white);
        railing(shift(face, 0.043), h + 0.161, h + 0.789);
      } else {
        edge(z, 4.282, 1.372, 4.087, russet);
        edge(5.216, h, 5.372, 8.174, russet);
        for (const t of [1.133, 4.219, 5.193, 8.269]) cap(face, -0.036, d + 0.04, t - 0.087, t + 0.082, 0.137, cream);
        if (i === 1) {
          cap(face, 0, d, 4.282, 5.216, 0.026, sienna);
          place(face.at(c, 0, 0.052), face.u.scale(-1), () => {
            arc(0, -0.021, 4.442, 0.695, 0.489, 0.118, 0.062, earth);
            for (let j = 1; j < 13; j++) {
              const angle = (Math.PI * j) / 13;
              rod(
                v(0, -0.048, 4.422),
                v(0.625 * Math.cos(angle), -0.048, 4.44 + 0.425 * Math.sin(angle)),
                0.029,
                clay,
                5,
                0.044,
              );
            }
            rod(v(0, -0.099, 4.446), v(0, -0.198, 4.446), 0.122, sienna, 9);
          });
        } else patternedPanel(face, 4.29, 5.224);
      }
    }
    if (turret) {
      for (let i = 0; i < 3; i++) {
        const at = (k, t) => v(...p[k], t);
        tri(v(w / 2, 0.036, z), at(i + 1, z), at(i, z), ash);
        tri(v(w / 2, 0.036, h + 0.12), at(i, h + 0.12), at(i + 1, h + 0.12), cream);
      }
    }
  });
}
function crown(f, w, z, peak) {
  const x = w / 2,
    r = Math.min(0.711, w * 0.245);
  const head = z + 1.743;
  f.panel(0, x - r, z, head + 0.216, 0, red);
  f.panel(x + r, w, z, head + 0.216, 0, red);
  reveal(f, x - r, x + r, z + 0.191, head, { divisions: 2, depth: 1.31, transom: 0.477, frame: white, blind: false });
  f.panel(x - r, x + r, z, z + 0.191, 0, cream);
  f.panel(x - r, x + r, head, head + 0.216, 0, white);
  gable(f, head + 0.214, peak, 4.361, w * 0.767);
  const bench = shift(f, 0.312);
  cap(bench, x - r - 0.185, x + r + 0.185, z + 0.097, z + 0.183, 0.114, white);
  cap(bench, x - r - 0.154, x + r + 0.181, z + 0.483, z + 0.572, 0.127, cream);
  for (let i = -4; i <= 4; i++) {
    const u = x + i * r * 0.223;
    rod(bench.at(u, z + 0.171, 0.061), bench.at(u, z + 0.484, 0.061), 0.035, white, 6);
  }
  for (const s of [-1, 1]) {
    const u = x + s * (r + 0.168);
    rod(bench.at(u, z - 0.042), bench.at(u, head + 0.521), 0.072, cream, 8);
    for (const y of [z + 0.493, z + 0.711, head, head + 0.23])
      rod(bench.at(u, y - 0.076), bench.at(u, y + 0.107), 0.113, white, 8);
  }
}
function centralBay(f, z) {
  const w = f.width;
  canted(f, z, eave);
  const roof = shift(f, 0.928);
  crown(roof, w, eave - 0.03, 12.89);
  // Wide bargeboards stand forward of the turned posts. Each triangular
  // end is filled with a fan of small timber ribs.
  gable(shift(f, 1.057), eave - 0.493, 13.581, 5.128, w + 0.899, true);
  for (const s of [-1, 1]) {
    const a = w / 2 + s * (w * 0.5 + 0.219),
      u = w / 2 + s * 0.879;
    for (let i = 0; i < 9; i++) {
      const angle = (Math.PI * i) / 17;
      rod(
        roof.at(u, eave + 0.256, 0.211),
        roof.at(u + s * 0.71 * Math.sin(angle), eave + 0.256 + 0.738 * Math.cos(angle), 0.211),
        0.026,
        white,
        5,
      );
    }
    rod(roof.at(u, eave + 0.321, 0.265), roof.at(a, eave + 0.321, 0.265), 0.089, cream, 6);
    rod(roof.at(a, eave + 0.298, 0.251), roof.at(a - s * 0.714, eave - 0.714, 0.251), 0.088, white, 6);
    rod(roof.at(a, eave + 0.263, 0.251), roof.at(a, eave - 0.058, 0.251), 0.122, cream, 6);
  }
}
function northernBay(f, z) {
  const w = f.width,
    x = w * 0.414;
  const a = x - 1.702,
    b = x + 1.702;
  f.panel(0, x - 1.13, z, 4.765, 0, russet);
  f.panel(x + 1.13, w, z, 4.765, 0, russet);
  f.panel(x - 1.13, x + 1.13, z, 1.353, 0, red);
  roundWindow(f, x, 1.353, 3.322, 1.109, 1.13, 4.767);
  f.panel(0, a, 4.765, eave, 0, russet);
  f.panel(b, w, 4.765, eave, 0, russet);
  canted(shift(f, 0, a, b), 4.765, eave, true);
  cap(f, -0.021, w + 0.013, 1.177, 1.344, 0.127, ash);
  for (const t of [4.477, 4.624]) cap(f, a + 0.134, b - 0.112, t, t + 0.19, 0.329, cream);
  const top = shift(f, 0.253, a, b);
  crown(top, top.width, eave, 12.687);
}
function southWindows(f, z) {
  const p = f.width / 3;
  for (let j = 0; j < 3; j++) {
    const x = (j + 0.5) * p,
      r = 0.941;
    for (const [a, b] of [
      [x - p * 0.5, x - r],
      [x + r, x + p * 0.5],
    ])
      f.panel(a, b, z, 4.843, 0, russet);
    f.panel(x - r, x + r, z, 1.34, 0, earth);
    roundWindow(f, x, 1.34, 3.392, 0.923, r, 4.844);
    const u = x - 0.873,
      t = x + 0.873;
    f.panel(x - p / 2, u, 4.843, eave, 0, russet);
    f.panel(t, x + p / 2, 4.843, eave, 0, russet);
    f.panel(u, t, 4.843, 5.292, 0, russet);
    f.panel(u, t, 8.081, eave, 0, russet);
    reveal(f, u, t, 5.292, 8.082, { frame: white, plane: -0.118, depth: 1.675, transom: 0.741, divisions: 2 });
    cap(f, u - 0.117, t + 0.113, 5.178, 5.285, 0.115, cream);
    cap(f, u - 0.122, t + 0.117, 8.064, 8.233, 0.092, white);
  }
  for (const t of [1.173, 5.116, 8.199]) cap(f, 0, f.width, t, t + 0.131, 0.137, cream);
  for (const x of [1.884, 6.48]) shortDormer(f, x);
}
export function theology(f, z, h) {
  const w = f.width,
    west = f.n.x < -0.948,
    y = f.o.y;
  if (west && y > 126 && y < 130) veranda(f, z);
  else if (west && y > 130) northernBay(f, z);
  else if (west && y > 123 && y < 126) centralBay(f, z);
  else if (west) southWindows(f, z);
  else {
    rooms(
      f,
      z,
      eave,
      [],
      russet,
      [
        [4.713, 1.302, 4.031, 3.515, 0.57, 2, 1],
        [0, 5.274, 8.17, 3.431, 0.554, 2, 2],
      ],
      cream,
      white,
    );
    for (const t of [1.136, 4.263, 5.137, 8.132]) band(f, t, 0.141, cream, 0.078);
    if (f.n.y > 0.931 && w > 11 && f.o.x < 1080) {
      gable(f, eave, 12.791, 3.951, 5.322);
      for (const x of [2.713, w - 3.161]) shortDormer(f, x, 1.721);
    }
  }
  if (!(west && y > 123 && y < 126)) eaves(f, eave, white, 0.277);
  if (west && y > 126 && y < 130) shortDormer(f, 1.547);
  if (!(f.o.x > 1087 && w > 12)) skirt(f, h);
}
export function theologyRoof() {
  // The 2024 ortho shows a flat centre surrounded by a slate skirt,
  // a narrow ridged east wing and one cluster of pots.
  B(1075.183, 117.324, 11.957, 1081.913, 134.315, 12.125, slate);
  B(1073.142, 125.1, 11.955, 1075.294, 134.254, 12.137, slate);
  B(1081.902, 123.881, 11.932, 1085.079, 134.231, 12.131, slate);
  B(1082.61, 124.336, 11.983, 1088.223, 133.733, 12.095, slate);
  for (const y of [122.552, 135.659]) {
    const a = v(1087.908, y, 9.172),
      b = v(1103.721, y + 0.124, 9.172),
      c = v(1103.719, 129.137, 13.036),
      d = v(1087.91, 129.035, 13.036);
    if (y < 129) quad(a, b, c, d, slate);
    else quad(b, a, d, c, slate);
  }
  tri(v(1103.722, 122.577, 9.03), v(1103.722, 135.796, 9.03), v(1103.722, 129.112, 13.04), earth);
  tri(v(1087.899, 135.659, 9.03), v(1087.899, 122.511, 9.03), v(1087.899, 129.027, 13.04), earth);
  chimney(1080.18, 131.019, 11.762, 13.389, red, 5, true);
  const x = 1073.69,
    y = 133.111;
  const p = (i, r, z) => v(x + r * Math.cos(((i + 0.5) * Math.PI) / 4), y + r * Math.sin(((i + 0.5) * Math.PI) / 4), z);
  for (let i = 0; i < 8; i++) {
    quad(p(i, 2.151, 9.322), p(i + 1, 2.151, 9.322), p(i + 1, 2.151, 11.192), p(i, 2.151, 11.192), slate);
    tri(p(i, 2.614, 11.173), p(i + 1, 2.614, 11.173), v(x, y, 15.594), slate);
    rod(p(i, 2.627, 11.165), p(i + 1, 2.627, 11.165), 0.067, cream, 5);
  }
  const sign = segment([1067.99, 119.178], [1067.962, 120.895]);
  sign.ledge(0, sign.width, 0.412, 2.136, -0.099, 0.04, pale);
  for (const t of [0.013, 1.698]) sign.ledge(t - 0.038, t + 0.039, 0.071, 2.184, -0.137, 0.067, metal);
  letters(sign, 'TORONTO SCHOOL', 0.858, 1.473, 1.417, 0.137, 0.063, blue);
  letters(sign, 'OF THEOLOGY', 0.858, 1.242, 1.184, 0.137, 0.063, blue);
  letters(sign, '47 QUEENS PARK CRESCENT EAST', 0.858, 0.561, 1.522, 0.069, 0.063, blue);
}
