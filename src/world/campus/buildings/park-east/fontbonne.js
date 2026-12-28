// Former St Joseph's College, now Regis. In walk 25, 680–728 s, the
// narrow Fontbonne chapel lights face Wellesley. St Mary's stands back
// on the far side of its canopy. The survey's 139180 cap spans both
// roofs, the lower link and an open courtyard, hence the separate decks.
import { B, M, rod, pole, segment, plate, shift, letters, reveal, light, ash, pale, bronze, metal } from './common.js';
import { wellesleyWalk } from './wellesley-walk.js';
import { regisLink } from './regis-link.js';
import { objects, ObjectValue } from '../../../../simulation/campus/trail-grade.js';
import { Budding } from '../../landscape/tree-sites.js';
const chapelBrick = new M(0x814a3c, 0.0215),
  brown = new M(0x804a3b, 0.0215),
  annex = new M(0x976650, 0.0215),
  flint = new M(0x6b6463, 0.0214),
  mortar = new M(0xafa290, 0.0214),
  stone = new M(0xc2b6a2, 0.0214),
  frame = new M(0xddd7ca, 0.344),
  sash = new M(0x51433c, 0.371),
  pane = new M(0x323e46, -6),
  zinc = new M(0x666463, 0.363),
  membrane = new M(0x969399, 0.221),
  grass = new M(0x596535, 0.0217);
function vent(f, a, b, z, h) {
  f.ledge(a, b, z, h, -0.13, 0.014, metal);
  for (let t = z + 0.049; t < h - 0.035; t += 0.122) f.ledge(a + 0.012, b - 0.011, t, t + 0.059, -0.021, 0.067, zinc);
}
function chapelWindow(f, x) {
  const a = x - 0.904,
    b = x + 0.904,
    lo = 0.914,
    hi = 7.967;
  f.ledge(a, b, -0.156, lo, -0.147, 0.061, mortar);
  f.panel(a, b, hi, 9.541, 0, chapelBrick);
  reveal(f, a, b, lo, hi, {
    plane: -0.214,
    frame,
    divisions: 3,
    glass: pane,
    sill: false,
    blind: false,
    depth: 2.579,
    tint: 0x30282c,
  });
  for (const u of [a, b]) f.ledge(u - 0.119, u + 0.108, 0.106, 8.083, -0.256, 0.169, stone);
  for (const y of [0.886, 7.963]) f.ledge(a - 0.091, b + 0.091, y, y + 0.102, -0.244, 0.181, stone);
  // White leadwork reads as a branching fan. The coloured fragments
  // are a simplification, not a transcription of the chapel artwork.
  for (let j = 0; j < 4; j++) {
    const z = lo + 0.035 + j * 1.743;
    f.ledge(a, b, z, z + 0.053, -0.184, -0.058, frame);
    const s = j & 1 ? -1 : 1;
    for (let i = -2; i <= 2; i++) {
      const c = x + s * 0.233 + i * 0.076;
      f.line(c, z + 0.038, x + i * 0.381, z + 1.771, -0.087, -0.048, light);
      f.line(x + i * 0.381, z + 0.041, c, z + 0.873, -0.098, -0.031, ash);
    }
    for (let i = 0; i < 4; i++)
      f.line(a + 0.137, z + 0.644 + i * 0.294, b - 0.139, z + 0.174 + i * 0.291, -0.108, -0.026, light);
    for (let k = 0; k < 3; k++) {
      const u = a + 0.237 + 0.506 * k;
      f.panel(
        u,
        u + 0.108,
        z + 0.201 + ((k + j) % 3) * 0.381,
        z + 0.427 + ((k + j) % 3) * 0.381,
        -0.175,
        [new M(0x674235, 0.191), new M(0x344454, 0.165), new M(0x644e2d, 0.238)][(j + k) % 3],
      );
    }
  }
}
function chapel(f, z) {
  const w = f.width;
  let last = 0;
  for (const x of [3.472, 8.946, 14.432, 19.912, 25.391]) {
    f.panel(last, x - 0.904, z, 9.537, 0, chapelBrick);
    chapelWindow(f, x);
    last = x + 0.904;
  }
  f.panel(last, w, z, 9.538, 0, chapelBrick);
  f.ledge(-0.054, w + 0.047, 9.422, 9.579, -0.173, 0.097, ash);
  f.ledge(-0.078, w + 0.086, 9.536, 9.627, -0.216, 0.148, zinc);
  vent(f, w - 1.702, w - 0.833, 5.876, 8.022);
  f.ledge(w - 1.866, w - 0.487, 0.114, 2.707, -0.117, 0.058, sash);
  f.ledge(w - 1.784, w - 0.562, 0.203, 2.622, 0.038, 0.098, flint);
  f.ledge(0.718, 0.972, -0.027, 3.379, -0.016, 0.237, brown);
  f.ledge(4.854, 5.662, 1.319, 1.688, -0.076, 0.104, new M(0x8d2239, 0.34));
  letters(f, 'SPRINKLER', 5.254, 1.472, 0.691, 0.088, 0.117, pale);
  pole(1145.611, 20.789, 0.096, 0.836, 0.067, new M(0x9b382b, 0.373), 8);
}
function sashRow(f, a, b, lo, hi, n, finish = frame, hinge = false) {
  const m = (a + b) / 2;
  reveal(f, a, b, lo, hi, { plane: -0.173, divisions: n, frame: finish, depth: 1.917, glass: pane, sill: false });
  for (const u of [a, b]) f.ledge(u - 0.054, u + 0.056, lo, hi, -0.188, -0.028, finish);
  if (hinge) {
    f.ledge(a, b, lo + (hi - lo) * 0.427, lo + (hi - lo) * 0.427 + 0.062, -0.189, -0.092, finish);
  } else {
    for (const u of [a + 0.384, b - 0.399]) f.ledge(u - 0.023, u + 0.027, lo, hi, -0.189, -0.087, finish);
    f.ledge(a + 0.416, b - 0.429, hi - 0.349, hi - 0.294, -0.191, -0.1, finish);
  }
  f.ledge(a - 0.072, b + 0.074, lo - 0.071, lo + 0.016, -0.197, 0.085, stone);
}
function upperLights(f, w, start, h, n) {
  const e = w / n;
  for (let j = 0; j < 2; j++) {
    const z = start + (h - start) * j * 0.5,
      y = start + (h - start) * (j + 1) * 0.5;
    const lo = z + 1.167,
      hi = y - 0.781;
    for (let i = 0; i < n; i++) {
      const x = e * (i + 0.5),
        a = x - e * 0.312,
        b = x + e * 0.312;
      f.panel(x - e / 2, a, z, y, 0, brown);
      f.panel(b, x + e / 2, z, y, 0, brown);
      f.panel(a, b, z, lo, 0, brown);
      f.panel(a, b, hi, y, 0, brown);
      sashRow(f, a, b, lo, hi, 1);
    }
  }
}
function classrooms(f, z, h, n, back = false) {
  const w = f.width,
    e = w / n;
  const paneWall = shift(f, -0.614);
  for (let i = 0; i < n; i++) {
    const a = e * i,
      b = a + e;
    paneWall.panel(a, b, z, 1.051, 0, mortar);
    sashRow(paneWall, a + 0.089, b - 0.092, 1.046, 3.011, 3, frame, false);
    f.ledge(a - 0.136, a + 0.135, 0.088, 3.189, -0.834, 0.116, stone);
  }
  f.ledge(w - 0.134, w + 0.104, 0.094, 3.192, -0.826, 0.067, stone);
  f.ledge(0, w, 3.011, 3.244, -0.977, 0.073, brown);
  upperLights(f, w, 3.24, h, n + 1);
  f.ledge(-0.052, w + 0.071, h - 0.089, h + 0.048, -0.182, 0.099, zinc);
}
function returnBays(f, z, h, n, ochre = false, stair = false) {
  const w = f.width,
    e = w / n,
    wall = ochre ? annex : brown,
    t = stair ? 7.081 : h;
  const rows =
    t < 8
      ? [
          [z, 1.322, 2.894, 3.601],
          [3.601, 4.74, 6.384, t],
        ]
      : [
          [z, 1.188, 2.716, 3.536],
          [3.536, 4.432, 6.014, 6.756],
          [6.756, 7.665, 9.271, t],
        ];
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * e;
    if (i === 0 && stair) {
      f.panel(0, e, z, t, 0, wall);
      continue;
    }
    for (const [low, lo, hi, high] of rows) {
      const r = ochre ? Math.min(e * 0.334, 1.099) : e * 0.312;
      f.panel(x - e / 2, x - r, low, high, 0, wall);
      f.panel(x + r, x + e / 2, low, high, 0, wall);
      f.panel(x - r, x + r, low, lo, 0, wall);
      f.panel(x - r, x + r, hi, high, 0, wall);
      sashRow(f, x - r, x + r, lo, hi, ochre ? 2 : 1, ochre ? sash : frame, ochre);
    }
  }
  f.ledge(0, w, 0.039, 0.321, -0.095, 0.036, flint);
  f.ledge(-0.031, w + 0.019, t - 0.116, t + 0.055, -0.123, 0.067, zinc);
}
function sideDoor(f, z) {
  const w = f.width;
  f.ledge(0, w, 0.061, 0.197, -0.758, 0.165, ash);
  for (const [a, b] of [
    [0, 0.863],
    [w - 0.973, w],
  ])
    f.ledge(a, b, z, 3.147, -0.664, 0.051, brown);
  reveal(f, 0.841, w - 0.962, 0.195, 3.126, {
    frame: sash,
    plane: -0.521,
    divisions: 4,
    depth: 3.04,
    glass: pane,
    sill: false,
    transom: 0.821,
  });
  for (const u of [w * 0.5 - 0.128, w * 0.5 + 0.117])
    rod(f.at(u, 1.086, -0.377), f.at(u, 1.665, -0.377), 0.022, bronze, 5);
  f.ledge(-0.159, w + 0.186, 3.028, 3.442, -0.773, 1.179, metal);
  f.ledge(-0.149, w + 0.189, 3.018, 3.089, -0.675, 1.155, light);
  f.panel(0, w, 3.439, 7.074, 0, brown);
  B(1152.27, 15.432, 0.077, 1154.441, 22.845, 0.183, light);
  B(1150.889, 20.837, 0.078, 1157.369, 22.87, 0.187, ash);
}
function portico(f, z, h, pts) {
  const w = f.width,
    u = pts[0] ?? 2.167;
  if (w > 6) {
    const a = u - 1.149,
      b = u + 1.149;
    for (const [l, r] of [
      [0, a],
      [b, w],
    ]) {
      f.ledge(l, r, z, 0.769, -0.166, 0.088, mortar);
      reveal(f, l, r, 0.768, 3.293, {
        plane: -0.165,
        divisions: Math.ceil((r - l) / 1.16),
        frame,
        sill: false,
        glass: pane,
      });
    }
    reveal(f, a, b, 0.186, 3.278, { plane: -0.24, divisions: 2, frame, glass: pane, transom: 0.741, sill: false });
    f.ledge(-0.137, w + 0.097, 3.261, 3.762, -0.338, 0.687, zinc);
    reveal(f, 0, w, 3.731, 8.374, { frame, divisions: 6, transom: 0.697, plane: -0.201, depth: 3.416, glass: pane });
    f.ledge(-0.084, w + 0.078, 8.366, h, -0.243, 0.149, zinc);
  } else f.ledge(0, w, z, h, -0.097, 0.028, zinc);
  B(1111.894, 45.143, 0.074, 1115.063, 49.078, 0.188, ash);
}
export function fontbonne(f, z, h, pts, id) {
  const w = f.width,
    { x, y } = f.o;
  if (id === 139180 && regisLink(f, z, h)) return;
  // Two coincident surveys at 7.08 and 9.80 m would close over the
  // Coach House end. 139177 and 139178 follow the lower actual roof edge.
  if (id === 139177) return returnBays(f, z, h, 6, true, true);
  if (id === 139178) {
    if (w > 27) return returnBays(f, z, h, 8, true);
    if (z < 1) return returnBays(f, z, h, 4, true);
    return;
  }
  if (id === 139173 || id === 139175) {
    if (id === 139175 && z > 2) return;
    f.panel(0, w, z, h, 0, annex);
    if (id === 139173 && f.n.x < 0.97) vent(f, 0.63, w - 0.589, h - 1.946, h - 0.328);
    f.ledge(-0.044, w + 0.073, h - 0.072, h + 0.137, -0.082, 0.106, zinc);
    return;
  }
  if (id === 139179) return;
  if (w > 26 && x < 1149 && x > 1144 && f.n.x < -0.9) return;
  if (f.n.y < -0.96 && x > 1164 && y > 45) return;
  if (x > 1163 && x < 1165 && f.n.x > 0.9 && y > 45) return;
  if (f.n.y < -0.96 && w > 28) return chapel(f, z);
  if (f.n.y < -0.96 && x > 1171 && w > 14) return classrooms(f, z, h, 4);
  if (f.n.y < -0.96 && w > 6.09 && x < 1158 && x > 1155) return sideDoor(f, z);
  if (f.n.y > 0.96 && x < 1108) return portico(f, z, h, pts);
  if (f.n.y > 0.96 && w > 27) return returnBays(f, z, h, 7);
  if (f.n.x > 0.95 && w > 12) return returnBays(f, z, h, 3);
  if (f.n.x < -0.97 && x < 1109 && w > 17) {
    f.ledge(0, w, z, 0.671, -0.123, 0.031, flint);
    reveal(f, 0, w, 0.667, 8.202, { plane: -0.166, depth: 2.227, divisions: 12, frame, transom: 0.501, glass: pane });
    f.ledge(0, w, 8.181, h, -0.206, 0.103, zinc);
    return;
  }
  if (f.n.x > 0.96 && x < 1158 && x > 1156 && w > 6) {
    f.panel(0, w, z, 7.075, 0, brown);
    f.ledge(-0.022, w + 0.027, 6.811, 7.124, -0.091, 0.051, zinc);
    return;
  }
  const cap = x > 1121 && x < 1152 && y < 24 ? 9.557 : h;
  f.panel(0, w, z, cap, 0, x < 1118 ? zinc : brown);
  f.ledge(-0.041, w + 0.046, cap - 0.086, cap + 0.071, -0.132, 0.049, zinc);
}
export function fontbonneRoof() {
  wellesleyWalk();
  // The low garden between the 1950s wings is visible from above.
  // It has no surveyed route to the public pavement.
  const p = [
    [1145.58, 42.51],
    [1149.59, 42.57],
    [1149.721, 56.124],
    [1161.28, 56.12],
    [1161.44, 42.72],
  ];
  for (let i = 1; i < 4; i++) {
    const f = segment(p[i + 1], p[i]);
    if (i === 3) returnBays(f, -0.11, 10.429, 4, true);
    else returnBays(f, -0.119, 7.079, 4, true);
  }
  const north = segment([1145.58, 42.51], [1161.44, 42.72]);
  returnBays(north, -0.116, 9.81, 4);
  plate(p.slice(1), 0.211, grass);
  // T139176 lies over a tree court. The 2025 orthophoto shows the
  // L-shaped low roof, not a continuous 3.29 m slab. Cap the inner edges.
  for(let j=1;j<=3;j++){
    const f=segment(p[j],p[j+1]),w=f.width;
    const h=j===3?10.429:7.079;
    f.ledge(0,w,h-.047,h+.143,-.038,.211,brown);
    f.ledge(-.022,w+.022,h+.136,h+.208,-.071,.247,stone);
    f.ledge(0,w,.199,.236,-.779,.034,mortar);
    for(let x=1.572;x<w;x+=1.572)f.ledge(x,x+.021,.219,.242,-.776,.02,flint);
    for(const u of [.689,w-.872]){
      rod(f.at(u,.223,-.12),f.at(u,h-.127,-.12),.057,zinc,7);
      for(const z of [1.536,3.717,5.147])f.ledge(u-.09,u+.093,z,z+.052,-.209,.025,frame);
    }
  }
  for(const x of [1151.213,1159.664])for(const y of [43.624,54.721]){
    B(x-.18,y-.186,.202,x+.183,y+.181,.246,zinc);
    for(let i=0;i<7;i++)B(x-.14+i*.046,y-.158,.236,x-.116+i*.046,y+.155,.253,metal);
  }
  for(const [x,y] of [[1153.281,51.734],[1155.78,50.87]]){
    pole(x,y,.207,.228,1.295,flint,14);
    pole(x,y,.221,.232,1.214,brown,14);
  }
  plate(
    [
      [1145.78, 61.94],
      [1161.51, 61.77],
      [1161.28, 56.12],
      [1149.721, 56.124],
      [1149.59, 42.57],
      [1145.58, 42.51],
    ],
    7.079,
    membrane,
  );
  plate(
    [
      [1145.78, 61.94],
      [1145.91, 73.73],
      [1173.88, 74.18],
      [1174.32, 46.31],
      [1161.4, 46.18],
      [1161.51, 61.77],
    ],
    10.429,
    membrane,
  );
  const link = segment([1161.51, 61.77], [1145.78, 61.94]);
  link.panel(0, link.width, 7.014, 10.435, 0, annex);
  const ret = segment([1161.28, 56.12], [1161.51, 61.77]);
  ret.panel(0, ret.width, 7.047, 10.437, 0, annex);
  plate(
    [
      [1161.431, 42.716],
      [1164.52, 42.61],
      [1164.493, 46.17],
      [1161.376, 46.185],
    ],
    11.864,
    membrane,
  );
  B(1161.4, 42.631, 7.072, 1164.482, 46.197, 11.807, annex);
  plate(
    [
      [1107.404, 45.133],
      [1115.21, 45.23],
      [1115.21, 45.57],
      [1117.24, 45.61],
      [1117.32, 42.03],
      [1173.25, 42.67],
      [1173.38, 30.16],
      [1150.83, 29.761],
      [1121.132, 29.327],
      [1121.132, 26.931],
      [1108.69, 26.74],
      [1107.62, 27.478],
    ],
    9.803,
    membrane,
  );
  plate(
    [
      [1121.24, 21],
      [1150.68, 21.47],
      [1150.83, 29.761],
      [1121.132, 29.327],
    ],
    9.555,
    membrane,
  );
  plate(
    [
      [1150.83, 22.84],
      [1157.45, 22.79],
      [1157.598, 29.876],
      [1150.83, 29.761],
    ],
    7.077,
    membrane,
  );
  const edge = segment([1150.857, 29.763], [1121.108, 29.312]);
  edge.ledge(-0.068, edge.width + 0.038, 9.534, 9.823, -0.146, 0.084, brown);
  const wing = segment([1150.829, 29.769], [1150.712, 21.47]);
  wing.panel(0, wing.width, 7.025, 9.59, 0, chapelBrick);
  const sill = segment([1157.529, 29.854], [1150.81, 29.728]);
  sill.panel(0, sill.width, 7.047, 9.821, 0, brown);
  for (const [x, y] of [
    [1155.78, 50.87],
    [1153.294, 51.733],
  ])
    objects.push(new ObjectValue(1, x, y, 0.216, 0, Budding, 4.596));
  for (const [x, y, z] of [
    [1151.213, 68.523, 10.43],
    [1157.82, 69.889, 10.43],
    [1164.455, 63.442, 10.43],
    [1150.661, 33.679, 9.8],
    [1166.123, 38.626, 9.8],
  ]) {
    pole(x, y, z - 0.036, z + 0.426, 0.23, zinc, 8);
    pole(x, y, z + 0.389, z + 0.446, 0.324, light, 9);
  }
}
