// Site-specific elevations on the north and south side of the crossing.
// The old dwelling and the newer red-brick wing at 150 occupy the same
// polygon. The stair is outdoors, inside the return of that footprint.
import { row, casement, coping, archHead, hipRoof } from './beverley-joinery.js';
import {
  wall,
  paint,
  lead,
  stone,
  ash,
  iron,
  limestone,
  cream,
  slate,
  maple,
  fir,
  tar,
  v,
  quad,
  tri,
  B,
  panel,
  under,
  side,
  place,
  pipe,
  span,
  rod,
  line,
  glow,
  glass,
  brass,
  zinc,
  ink,
  lights,
  roofPlate,
  ellipse,
} from './detail.js';
const buff = wall.pale,
  coffee = wall.brown,
  red = wall.brick;

// Real quadrilateral mansard. Keep the well inside its cap, upper windows
// on vertical dormer cheeks and angled hips raised above the plate.
function mansard(l, r, y, t, z, h, d, m, cap) {
  const pts = [
    [l, y],
    [r, y],
    [r, t],
    [l, t],
  ].map(([x, y]) => v(x, y, z));
  const top = [
    [l + d, y + d],
    [r - d, y + d],
    [r - d, t - d],
    [l + d, t - d],
  ].map(([x, y]) => v(x, y, h));
  for (let j = 0; j < 4; j++) {
    const k = (j + 1) % 4;
    quad(pts[j], pts[k], top[k], top[j], m);
    rod(pts[j], top[j], 0.054, cap, 6);
    rod(top[j], top[k], 0.046, cap, 6);
  }
  quad(...top, tar);
  under(l, r, y, t, z, lead, true);
}
function dormer(x, y, z, size, material, frame, round) {
  const b = 0.539 * size,
    u = 0.712 * size;
  place(v(x, y, z), v(1, 0), () => {
    B(-u, -0.034, -0.076, u, 1.277, 0.123, material);
    for (const s of [-1, 1]) {
      B(s < 0 ? -u : b, 0, 0.119, s < 0 ? -b : u, 1.17, 1.338, material);
      B(s * u - 0.049, -0.081, 0.051, s * u + 0.049, 0.011, 1.394, frame);
    }
    B(-u, -0.004, 1.277, u, 1.226, 1.394, material);
    B(-u - 0.118, -0.165, 1.36, u + 0.118, 1.208, 1.443, frame);
    if (round) {
      archHead(0, b + 0.171, 1.38, 0.528, frame);
      for (let j = 0; j < 8; j++) {
        const p = (k) =>
          v(-(b + 0.171) * Math.cos((Math.PI * k) / 8), -0.039, 1.372 + 0.532 * Math.sin((Math.PI * k) / 8));
        const a = p(j),
          b0 = p(j + 1);
        quad(v(a.x, -0.039, 1.362), v(b0.x, -0.039, 1.362), b0, a, material);
        quad(a, b0, b0.add(v(0, 1.222, 0)), a.add(v(0, 1.222, 0)), slate);
      }
      B(-0.047, -0.184, 1.833, 0.047, -0.032, 2.041, frame);
      ellipse(0, -0.049, 1.619, 0.326, 0.216, lead);
    }
    casement(-b, b, 0.111, 1.291, frame, 'blind', 2, material);
  });
}
function setbackTower(w, z, t, m, frame) {
  for (const s of [0.182, w - 0.177]) {
    B(s - 0.116, -0.119, z, s + 0.116, 0.046, t, limestone);
    B(s - 0.174, -0.178, z + 0.076, s + 0.174, 0.094, z + 0.217, stone);
    for (const h of [t - 0.355, t - 0.217, t - 0.156]) B(s - 0.153, -0.153, h, s + 0.158, 0.064, h + 0.079, cream);
  }
  B(-0.042, -0.192, t - 0.126, w + 0.041, 0.062, t + 0.019, m);
  for (let j = 0; j < 6; j++) {
    const x = 0.261 + ((w - 0.522) * j) / 5;
    B(x - 0.054, -0.191, t - 0.227, x + 0.054, -0.032, t - 0.118, frame);
  }
}

// 145–147, the paired yellow-brick Second Empire house. The centre
// doors sit between two measured three-sided end bays, with a shared
// hood, four narrow lights above, paired dormers and iron railings.
function king(i, w) {
  const low = 3.844,
    top = 7.538;
  if (i === 2) {
    row(141293, i, w, 0, low, buff, paint.maroon, 1.207, 3.219, [], 'arches');
    row(
      141293,
      i,
      w,
      low,
      top,
      buff,
      paint.maroon,
      4.207,
      6.641,
      [
        [0.846, 0.689, 1, 'books', 'arch'],
        [1.949, 0.706, 1, 'lace', 'arch'],
        [3.615, 0.714, 1, 'blind', 'arch'],
        [4.756, 0.734, 1, 'plain', 'arch'],
      ],
      '',
      cream,
    );
    for (const s of [0.238, 2.842, w - 0.255]) {
      B(s - 0.093, -0.166, 0.149, s + 0.093, 0.031, top - 0.387, limestone);
      for (let h = 0.338; h < top - 0.682; h += 0.439) B(s - 0.111, -0.201, h, s + 0.111, -0.106, h + 0.146, cream);
    }
    B(0.027, -1.09, 3.417, w - 0.023, 0.028, 3.538, fir);
    for (const t of [3.51, 3.587]) B(-0.069, -1.16, t, w + 0.071, 0.112, t + 0.094, cream);
    for (const s of [0.247, 2.859, w - 0.232]) {
      B(s - 0.074, -1.039, 0.143, s + 0.074, -0.908, 3.463, maple);
      for (const d of [-1, 1]) {
        rod(v(s, -0.978, 2.889), v(s + d * 0.436, -0.978, 3.411), 0.049, fir, 6);
        B(s - 0.092, -1.056, 3.171, s + 0.092, -0.891, 3.34, cream);
      }
    }
    // The spindle valance stops at the centre post in the 2015 photo.
    // Both houses retain their original common canopy.
    B(2.924,-.997,3.155,w-.28,-.94,3.207,cream);
    for(let j=0;j<18;j++){
      const q=3.01+j*(w-3.404)/17;
      pipe(q,-.961,3.197,3.431,.017,cream,6);
      pipe(q,-.961,3.247,3.296,.031,cream,6);
    }
    for(const u of [.247,2.859,w-.232]){
      for(const z of [.388,2.854,3.093])B(u-.102,-1.063,z,u+.101,-.887,z+.082,cream);
    }
    for(const q of [.846,1.949,3.615,4.756]){
      const x=q+.347;
      B(x-.29,-.052,6.78,x+.29,.062,6.966,paint.maroon);
      for(let j=0;j<8;j++){
        const p=k=>v(x-.292*Math.cos(k*Math.PI/8),-.055,6.966+.201*Math.sin(k*Math.PI/8));
        tri(p(j+1),p(j),v(x,-.055,6.966),paint.maroon);
      }
    }
    for (const s of [1.52, 4.259]) pipe(s, -0.521, 3.323, 3.425, 0.084, glow, 7);
    coping(w, top, buff, cream, true);
    return true;
  }
  if ([0, 1, 7, 9, 11, 45].includes(i)) {
    const width = w > 2.12 ? 1.226 : w * 0.579;
    for (const [z, t] of [
      [0, low],
      [low, top],
    ])
      row(
        141293,
        i,
        w,
        z,
        t,
        buff,
        paint.maroon,
        z + (z ? 0.46 : 0.844),
        t - 0.704,
        [[w * 0.5, width, 1, z ? 'lace' : 'blind', 'arch']],
        '',
        limestone,
      );
    B(-0.055, -0.127, low - 0.172, w + 0.048, 0.031, low + 0.034, cream);
    setbackTower(w, low, top, buff, cream);
    return true;
  }
  if (i === 44 || i === 13) {
    const xs = i === 44 ? [1.343, 3.049, 6.691] : [1.951, 4.976, 6.806];
    for (const [z, t] of [
      [0, low],
      [low, top],
    ])
      row(
        141293,
        i,
        w,
        z,
        t,
        buff,
        paint.maroon,
        z + 0.963,
        t - 0.727,
        xs.map((x, j) => [x, 1.087, 1, j === 0 ? 'books' : 'plain', 'arch']),
        '',
        cream,
      );
    coping(w, top, buff, cream, true);
    return true;
  }
  return false;
}
function kingRoof() {
  mansard(515.887, 526.479, -885.924, -870.88, 7.467, 9.62, 1.138, slate, lead);
  mansard(514.769, 518.943, -875.691, -871.619, 7.452, 9.397, 0.773, lead, brass);
  mansard(515.451, 518.821, -885.174, -881.843, 7.45, 9.374, 0.733, lead, brass);
  place(v(516.08, -875.53, 7.491), v(0, -1), () => {
    dormer(1.466, -0.179, 0, 0.916, buff, cream, true);
    dormer(4.268, -0.178, 0, 0.904, buff, cream, true);
    dormer(-1.747, -1.524, 0, 0.918, buff, cream, true);
    dormer(7.851, -0.834, 0, 0.872, buff, cream, true);
  });
  for (const x of [520.16, 523.991]) dormer(x, -885.996, 7.539, 0.884, buff, cream, true);
  for (const y of [-884.786, -872.011]) {
    B(524.177, y, 7.433, 524.919, y + 0.467, 10.313, buff);
    B(524.094, y - 0.047, 10.174, 524.987, y + 0.531, 10.367, limestone);
  }
  hipRoof(526.62, 532.591, -888.051, -867.797, 7.503, 0.696, 2.249, tar);
}

function condo(i, w) {
  const start = 3.039,
    second = 6.552,
    h = 10.648;
  if (i === 18) {
    row(140885, i, w, 0, start, coffee, ink, 0.443, 2.437, [[0.812, 1.121, 1, 'work']], 'hall');
    for (const [z, t] of [
      [start, second],
      [second, h],
    ])
      row(140885, i, w, z, t, ink, ink, z + 0.093, t - 0.169, [[w * 0.5, w - 0.378, 3]]);
    // The beam with 150 spans the void between the 19th-century return
    // and the brick addition. The main entry stays level with the court.
    B(0.071, -7.009, 2.737, w - 0.064, 0.046, 3.424, lead);
    under(0.078, w - 0.072, -7.004, 0.011, 2.725, ash, true);
    for (let x = 0.189; x < w - 0.078; x += 0.53) B(x, -7.035, 2.761, x + 0.019, -6.951, 3.356, ink);
    line('1 5 0', w * 0.5, -7.051, 3.091, 1.138, 0.289, paint.white, 1, 0.017);
    for (const s of [0.72, w - 0.747])
      for (const y of [-1.253, -4.277, -6.111]) pipe(s, y, 2.684, 2.731, 0.087, glow, 8);
    return true;
  }
  if (i === 25) {
    for (const [z, t] of [
      [0, 3.893],
      [3.893, 7.67],
    ])
      row(
        140885,
        i,
        w,
        z,
        t,
        buff,
        cream,
        z + 0.851,
        t - 0.667,
        (z ? [1.998, 4.767, 6.843] : [4.767, 6.843]).map((x, j) => [x, 1.283, 1, j ? 'lace' : 'plain', 'arch']),
        'arches',
      );
    panel(0, w, 0, 7.67, h, buff);
    mansard(-0.013, w + 0.062, -0.041, 4.12, 7.698, 10.763, 0.884, slate, lead);
    for (const s of [2.369, 6.426]) dormer(s, -0.127, 7.836, 0.811, cream, paint.ivory, true);
    coping(w, 7.641, buff, cream, true);
    return true;
  }
  if (i === 1 || i === 2 || i === 0) {
    const xs = i === 1 ? [2.242, 4.334, 8.481, 11.42, 14.845, 16.938] : i === 2 ? [1.614, 5.704] : [1.672, 4.748];
    row(
      140885,
      i,
      w,
      0,
      3.893,
      buff,
      cream,
      1.29,
      3.176,
      xs.map((x) => [x, 1.294, 1, 'lace', 'arch']),
    );
    row(
      140885,
      i,
      w,
      3.893,
      7.67,
      buff,
      cream,
      4.698,
      6.872,
      xs.map((x) => [x, 1.271, 1, 'plant', 'arch']),
    );
    panel(0, w, 0, 7.67, h, buff);
    coping(w, 7.68, buff, cream, i !== 2);
    return true;
  }
  if (i === 14 || i === 12 || i === 16 || i === 17) {
    // Brick residential wing. Wide brass-coloured heads over thin black
    // metal frames. The upper paired bay windows cant towards Beverley.
    const xs = i === 14 ? [1.786, 5.208, 7.832] : i === 17 ? [2.512, 6.86, 9.446, 12.786] : [w * 0.482];
    const sizes = i === 14 ? [2.722, 2.876, 1.387] : i === 17 ? [1.442, 1.336, 1.111, 1.421] : [w - 0.773];
    for (const [z, t] of [
      [0, start],
      [start, second],
      [second, 9.475],
    ]) {
      const cuts = xs.map((x, j) => [
        x,
        sizes[j],
        sizes[j] > 1.76 ? 3 : 2,
        z === 0 ? 'blind' : j === 1 ? 'work' : 'plant',
        'plain',
      ]);
      row(140885, i, w, z, t, red, ink, z + (z ? 0.439 : 0.423), t - 0.514, cuts);
      for (const [x, s] of cuts)
        B(x - s / 2 - 0.083, -0.094, t - 0.536, x + s / 2 + 0.077, 0.073, t - 0.336, limestone);
    }
    panel(0, w, 0, 9.475, h, lead);
    for (let x = 0.12; x < w; x += 0.311) panel(x - 0.024, x + 0.024, -0.036, 9.48, h, ash);
    coping(w, h, lead, ash);
    return true;
  }
  return false;
}
function condoRoof() {
  mansard(459.295, 478.797, -877.343, -869.034, 7.66, 10.832, 0.958, slate, lead);
  place(v(478.371, -869.171, 7.637), v(-1, 0), () => {
    for (const s of [2.494, 6.044, 10.692, 16.103]) dormer(s, -0.389, 0.181, 0.816, buff, cream, true);
  });
  for (const [x, y] of [
    [453.129, -899.18],
    [457.086, -899.18],
    [460.37, -904.128],
    [478.5, -901.662],
  ]) {
    B(x, y, 10.624, x + 2.447, y + 1.496, 11.385, ash);
    for (const p of [0.691, 1.784]) {
      pipe(x + p, y + 0.744, 11.38, 11.462, 0.466, ink, 12);
      for (let k = 0; k < 6; k++)
        B(x + p - 0.331, y + 0.421 + k * 0.117, 11.455, x + p + 0.336, y + 0.451 + k * 0.117, 11.479, zinc);
    }
  }
}

// George Brown House. Three principal bays with broad stone keys,
// projecting entrance, cast brackets and a mansard above a panelled frieze.
function brownHouse(i, w) {
  if (i !== 1 && i !== 2) return false;
  const primary = i === 2,
    centre = primary ? 8.684 : 8.848;
  // Ontario Heritage Trust: red brick with cut-stone dressings.
  // The depth of the bonded plinth and the block joints are estimates.
  // No unconfirmed basement openings are cut below the existing sills.
  const gap=primary?1.478:.884;
  for(const [a,b]of [[0,centre-gap],[centre+gap,w]]){
    B(a,-.084,.076,b,.011,.282,stone);
    for(let j=0;j<2;j++){
      const step=j?.969:1.026,z=.284+j*.251;
      B(a,-.041,z,b,.007,z+.249,ash);
      for(let x=a-(j?.444:0);x<b-.032;x+=step){
        const l=Math.max(a,x),r=Math.min(b,x+step-.012);
        if(r>l+.008)B(l,-.067,z+.006,r,-.035,z+.245,limestone);
      }
    }
    B(a,-.089,.786,b,.009,.864,stone);
    B(a,-.062,.864,b,.006,.916,limestone);
  }
  const lower = primary ? [3.619, 13.752] : [2.714, 5.741, 13.236, 16.419, 19.101];
  const upper = primary ? [3.619, centre, 13.752] : [2.714, 5.741, centre, 13.236, 16.419, 19.101];
  row(
    140928,
    i,
    w,
    0,
    5.112,
    wall.ox,
    fir,
    1.207,
    3.997,
    lower.map((x) => [x, primary ? 1.762 : 1.457, 1, 'lace', 'arch']),
    'arches',
  );
  row(
    140928,
    i,
    w,
    5.112,
    9.743,
    wall.ox,
    fir,
    5.881,
    8.575,
    upper.map((x) => [x, primary ? 1.621 : 1.442, 1, 'books', 'arch']),
  );
  for (const [xs, t] of [
    [lower, 3.997],
    [upper, 8.575],
  ])
    for (const x of xs) {
      const b = primary ? 0.983 : 0.854;
      archHead(x, b, t + 0.167, 0.341, cream);
      for (const s of [x - b, x + b]) {
        B(s - 0.068, -0.161, t - 0.518, s + 0.068, 0.019, t + 0.212, limestone);
        B(s - 0.093, -0.196, t + 0.051, s + 0.093, -0.074, t + 0.179, cream);
      }
      B(x - 0.143, -0.218, t + 0.347, x + 0.143, -0.054, t + 0.739, cream);
    }
  for (const z of [4.918, 5.103, 9.203]) B(-0.036, -0.184, z, w + 0.034, 0.074, z + 0.096, limestone);
  if (primary) {
    for (const s of [centre - 1.207, centre + 1.207]) {
      B(s - 0.219, -0.379, 0.156, s + 0.219, 0.042, 4.383, limestone);
      for (const z of [0.672, 1.181, 3.746, 3.91, 4.185]) B(s - 0.269, -0.417, z, s + 0.269, -0.263, z + 0.131, cream);
    }
    archHead(centre, 1.228, 3.792, 0.862, limestone, 16);
    B(centre - 1.711, -0.537, 4.584, centre + 1.711, 0.213, 4.754, cream);
    B(centre - 1.874, -0.621, 4.732, centre + 1.874, 0.184, 4.873, limestone);
    for (const s of [-1.36, -0.94, -0.49, 0, 0.49, 0.94, 1.36])
      B(centre + s - 0.061, -0.501, 4.382, centre + s + 0.062, -0.293, 4.622, limestone);
    archHead(centre, 1.682, 4.81, 0.454, cream, 14);
  }
  coping(w, 9.752, wall.ox, limestone, true);
  for (let k = 0.338; k < w - 0.163; k += 1.394) B(k - 0.076, -0.231, 9.031, k + 0.076, 0.052, 9.574, cream);
  return true;
}
function brownRoof() {
  mansard(459.123, 480.637, -727.166, -715.53, 9.701, 11.77, 0.842, slate, lead);
  mansard(464.446, 480.612, -715.584, -709.933, 9.703, 11.782, 0.915, slate, lead);
  place(v(480.472, -727.039, 9.66), v(0, 1), () => {
    for (const s of [3.595, 8.678, 13.723]) dormer(s, -0.198, 0.029, 0.924, limestone, cream, true);
  });
  for (const x of [462.12, 467.97, 473.41, 478.016]) dormer(x, -727.253, 9.711, 0.868, limestone, cream, false);
}

// The 177 Beverley worship hall has a folded plate, not a gabled church
// nave. Eight pale edges of four diamond bays are visible in the ortho.
// Interior divides, window glass, and the lobby inscription are inferred.
function congregation(i, w) {
  const t = 8.74;
  if (i === 0 || i === 18) {
    const high = i === 0;
    panel(0, w, 0, 0, 1.228, coffee);
    for (const [a, b] of [
      [0, 0.663],
      [w - 0.676, w],
    ])
      panel(a, b, 0, 1.228, t, coffee);
    const step = (w - 1.339) / 5;
    for (let j = 0; j < 5; j++) {
      const a = 0.663 + step * j,
        b = a + step;
      panel(a, b, 0, 1.228, 2.738, coffee);
      panel(a, b, 0, 7.427, t, coffee);
      for (const [l, r] of [
        [a, a + 0.188],
        [b - 0.163, b],
      ])
        panel(l, r, 0, 2.738, 7.427, coffee);
      casement(a + 0.188, b - 0.163, 2.738, 7.427, lead, 'plain', 1, stone);
      for (const z of [3.821, 4.907, 5.988]) B(a + 0.146, 0.014, z, b - 0.147, 0.139, z + 0.058, lead);
      for (const z of [2.867, 5.031, 6.127])
        panel(a + 0.193, b - 0.169, 0.278, z, z + 0.362, j === 2 ? paint.gold : high ? paint.indigo : paint.blue);
    }
    B(0.032, -0.234, 7.471, w - 0.026, 0.121, 7.683, limestone);
    if (high) {
      B(1.548, -0.189, 0.962, 1.69, -0.038, 3.811, cream);
      B(0.904, -0.205, 2.863, 2.307, -0.044, 2.997, cream);
    }
    return true;
  }
  if (i === 2) {
    row(
      141273,
      i,
      w,
      0,
      4.277,
      coffee,
      iron,
      0.512,
      3.22,
      [
        [1.073, 1.615, 2, 'work'],
        [7.221, 2.714, 3, 'blind'],
        [11.404, 3.582, 4, 'books'],
      ],
      'school',
    );
    row(141273, i, w, 4.277, t, coffee, iron, 5.499, 7.095, [
      [2.918, 4.394, 5],
      [8.84, 5.663, 6],
      [13.292, 2.041, 2],
    ]);
    B(-0.008, -2.786, 3.394, 8.527, 0.128, 3.834, limestone);
    for (const x of [0.406, 8.132]) {
      B(x - 0.147, -2.687, 0.137, x + 0.147, -2.384, 3.594, coffee);
      under(x - 0.233, x + 0.233, -2.732, -2.327, 3.383, stone, true);
    }
    line('CHINESE PRESBYTERIAN CHURCH', 4.261, -2.798, 3.621, 7.514, 0.228, ink, 1, 0.009);
    B(10.557, -0.186, 0.921, 13.072, 0.014, 1.651, paint.indigo);
    line('CORNERSTONE', 11.818, -0.205, 1.394, 2.069, 0.168, paint.white);
    line('177 BEVERLEY', 11.814, -0.204, 1.087, 1.518, 0.117, paint.ivory);
    return true;
  }
  if (i === 15) {
    const xs = [
      [2.401, 3.073, 3],
      [6.801, 3.052, 3],
      [11.41, 3.121, 3],
      [15.992, 3.106, 3],
    ];
    row(141273, i, w, 0, 4.411, coffee, lead, 1.465, 3.63, xs);
    row(141273, i, w, 4.411, t, coffee, lead, 5.963, 7.413, xs);
    for (const s of [0.183, 4.72, 9.114, 13.775, w - 0.185]) B(s - 0.167, -0.19, 0.18, s + 0.167, 0.016, t, red);
    return true;
  }
  return false;
}
function foldedRoof() {
  const y = -770.08,
    b = -763.379,
    t = -755.582,
    z = 8.755;
  for (const [x, r] of [
    [513.04, 517.83],
    [517.83, 522.864],
    [522.864, 527.84],
    [527.84, 532.961],
    [532.961, 537.974],
  ]) {
    const m = (x + r) / 2;
    for (const [p, q] of [
      [y, b],
      [b, t],
    ]) {
      const a = v(x, p, z),
        u = v(r, p, z),
        w = v(r, q, z),
        l = v(x, q, z),
        k = v(m, (p + q) / 2, 10.032);
      tri(a, u, k, slate);
      tri(u, w, k, ash);
      tri(w, l, k, slate);
      tri(l, a, k, lead);
      for (const pt of [a, l, u, w]) rod(pt, k, 0.045, lead, 5);
    }
  }
  for (const x of [516.684, 520.043, 523.441]) {
    B(x, -774.127, 8.727, x + 2.126, -771.95, 9.288, ash);
    pipe(x + 1.059, -773.042, 9.277, 9.351, 0.687, ink, 10);
  }
}

function beverleySchool(i, w) {
  if (i !== 3) return false;
  // Low red brick parapet and the name next to the sheltered entrance.
  // The short letters and the mural are visible in the 2025 news photos.
  row(
    141233,
    i,
    w,
    0,
    4.382,
    wall.rust,
    iron,
    0.686,
    3.395,
    [
      [11.216, 2.765, 3, 'books'],
      [18.09, 2.11, 2, 'blind'],
    ],
    'school',
  );
  panel(0, w, 0, 4.382, 6.694, wall.rust);
  B(-0.042, -0.178, 6.517, w + 0.058, 0.061, 6.731, lead);
  B(9.133, -3.274, 3.416, w + 0.069, 0.228, 3.934, limestone);
  for (const h of [3.472, 3.619, 3.746, 3.89]) panel(9.133, w, -3.278, h, h + 0.037, lead);
  for (const x of [10.639, 13.184, 15.762, 18.19]) pipe(x, -1.71, 3.369, 3.413, 0.183, glow, 7);
  for (const x of [9.349, w - 0.326]) B(x - 0.174, -3.106, 0.137, x + 0.174, -2.772, 3.572, wall.rust);
  for (const [text, y, w0, h] of [
    ['64 BALDWIN ST', 3.984, 4.19, 0.277],
    ['BEVERLEY SCHOOL', 3.48, 5.293, 0.356],
    ['SUBWAY ACADEMY TWO', 3.035, 4.619, 0.203],
  ])
    line(text, 5.25, -0.077, y, w0, h, paint.white, 1, 0.056);
  return true;
}
function classroomRoof() {
  const upper = [
    [410.09, -701.37],
    [410.07, -719.04],
    [418.92, -719.34],
    [419.08, -710.66],
    [429.7, -710.94],
    [429.85, -701.65],
    [423.48, -701.54],
    [423.48, -704.42],
    [418.92, -704.16],
    [419.04, -701.47],
  ];
  upper.forEach((p, i) =>
    span(p, upper[(i + 1) % upper.length], (w) => {
      panel(0, w, 0, 6.666, 9.018, coffee);
      B(-0.03, -0.079, 8.931, w + 0.031, 0.037, 9.069, lead);
      if (w > 6) for (let x = 0.21; x < w; x += 0.436) panel(x, x + 0.041, -0.015, 6.697, 8.93, ash);
    }),
  );
  roofPlate(upper, 9.018, tar);
  for (const [x, y] of [
    [422.967, -717],
    [432.629, -710.126],
    [452.231, -688.227],
    [463.11, -681.673],
  ]) {
    B(x, y, 6.672, x + 3.216, y + 1.774, 7.628, ash);
    for (let k = 0; k < 7; k++) panel(x + 0.348, x + 2.869, y - 0.034, 6.842 + k * 0.088, 6.881 + k * 0.088, lead);
  }
}

export function specialFront(id, i, w) {
  if (id === 140885) return condo(i, w);
  if (id === 141293) return king(i, w);
  if (id === 140928) return brownHouse(i, w);
  if (id === 141273) return congregation(i, w);
  if (id === 141233) return beverleySchool(i, w);
  return false;
}
export function specialRoof(id) {
  if (id === 140885) condoRoof();
  if (id === 141293) kingRoof();
  if (id === 140928) brownRoof();
  if (id === 141273) foldedRoof();
  if (id === 141233) classroomRoof();
}
