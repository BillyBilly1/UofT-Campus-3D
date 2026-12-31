import { mosaicReception, mosaicShops } from '../../spadina-west/mosaic-rooms.js';
import { royalLounge } from '../../spadina-west/janiss.js';
// Spadina, west side, 720 north wing and 732–742 Mosaic.
// The city 2025 rings 139670 and 139673 share the same bow. The former
// supplies the full survey points and the first terrace datum, not a second
// building behind the glass. Toronto staff report TS040407 item 2 locates
// commercial uses on levels one and two. Shop order from OSM contributors,
// north.osm. Mullion spacing, counter layouts and canopy depths inferred.
import {
  B,
  M,
  span,
  quad,
  v,
  rod,
  perimeter,
  crown,
  panel,
  lights,
  door,
  glazing,
  iron,
  cream,
  brass,
  zinc,
  lead,
  stone,
  oak,
  ink,
  chalk,
  pewter,
  grille,
  paint,
  line,
  lit,
} from '../../spadina-link/detail.js';

const bone = new M(0xe4dfd5, 0.0214),
  graphite = new M(0x454d53, 0.0214),
  silver = new M(0x9eaaa9, 0.451);
const arc = [
  [125.54, 525.71],
  [125.78, 526.8],
  [125.98, 527.87],
  [126.13, 528.94],
  [126.23, 530.04],
  [126.26, 530.57],
  [126.26, 531.09],
  [126.2, 532.18],
  [126.09, 533.25],
  [125.92, 534.36],
  [125.71, 535.42],
  [125.59, 535.95],
];
const courses = [4.38, 8.57, 11.7, 14.9, 17.63, 20.36, 23.1];

function balcony(w, z, d) {
  B(-0.024, -d, z, w + 0.024, 0.08, z + 0.184, bone);
  panel(-0.012, w + 0.012, -d + 0.053, z + 0.182, z + 1.16, glazing(-8));
  B(-0.018, -d - 0.019, z + 1.16, w + 0.018, -d + 0.102, z + 1.22, silver);
  if (d > 1)
    for (const x of [0.027, w - 0.027]) {
      quad(
        v(x, -d + 0.053, z + 0.182),
        v(x, 0.03, z + 0.182),
        v(x, 0.03, z + 1.16),
        v(x, -d + 0.053, z + 1.16),
        glazing(-8),
      );
      B(x - 0.032, -d + 0.021, z + 1.16, x + 0.032, 0.082, z + 1.22, silver);
      B(x - 0.023, -0.089, z + 0.169, x + 0.023, 0.045, z + 1.17, iron);
    }
  for (let j = 0; j <= Math.ceil(w / 1.21); j++) {
    const x = (w * j) / Math.ceil(w / 1.21);
    B(x - 0.021, -d, z + 0.179, x + 0.021, -d + 0.066, z + 1.164, iron);
  }
}
function stacked(w, face, chord) {
  const bow = face === 'bow';
  for (let f = 0; f < 6; f++) {
    const z = courses[f],
      t = courses[f + 1];
    const ledge = ((face === 'south' || face === 'north') && f > 0) || (bow && f === 3);
    if (ledge) balcony(w, z, bow ? 0.65 : 1.21);
    B(-0.01, -0.104, z, w + 0.01, 0.121, z + 0.227, bone);
    const s = z + (f === 0 ? 0.42 : ledge ? 0.217 : 0.558);
    if (s > z + 0.226) panel(-0.01, w + 0.01, 0, z + 0.226, s, graphite);
    panel(-0.012, w + 0.012, 0, t - 0.354, t, f === 0 ? graphite : iron);
    const n = bow ? 1 : Math.ceil(w / 1.26);
    lights(0, w, s, t - 0.354, n, iron, -0.073, bow ? 1.66 : 1.41);
    B(-0.036, -0.068, s, 0.038, 0.093, t - 0.35, silver);
    // Partial roller blinds behind the glazing, following apartment stacks.
    if (bow) {
      const cut = [
        [0, 1, 9],
        [0, 7, 8],
        [2, 3, 10],
        [0, 1, 4],
        [6, 7, 8],
        [8, 9, 10],
      ][f];
      if (cut.includes(chord)) {
        const sill = t - [1.33, 1.21, 1.87, 1.46, 1.01, 1.194][f];
        panel(0.012, w - 0.023, 0.386, sill, t - 0.35, f === 0 ? pewter : stone);
        panel(0.012, w - 0.023, 0.36, sill - 0.036, sill + 0.021, iron);
      }
    } else if (f === 0) {
      for (const side of [0.376, w - 0.71]) {
        B(side - 0.09, 0.94, z + 0.42, side + 0.1, 1.22, t - 0.32, bone);
        B(side - 0.214, 0.674, t - 0.471, side + 0.24, 1.14, t - 0.347, lit.white);
      }
      B(0.46, 0.682, z + 0.43, w - 0.84, 1.21, z + 1.356, lead);
      B(0.43, 0.63, z + 1.324, w - 0.81, 1.23, z + 1.427, pewter);
    } else {
      const half = w * 0.5;
      const cut = {
        south: [0, 1, 0, 2, 1, 2],
        north: [0, 2, 1, 1, 2, 0],
        clinic: [0, 1, 2, 0, 1, 2],
        return: [0, 2, 0, 1, 0, 1],
      }[face][f];
      if (cut)
        panel(
          cut === 1 ? 0.054 : half,
          cut === 1 ? half : w - 0.074,
          0.367,
          t - (cut === 1 ? 1.26 : 1.722),
          t - 0.358,
          cut === 1 ? pewter : stone,
        );
      if (f === 1 || f === 3) {
        const a = cut === 1 ? w - 0.764 : 0.364;
        B(a, 0.73, s, a + 0.175, 1.04, s + 0.644, oak);
        B(a - 0.11, 0.65, s + 0.638, a + 0.275, 1.14, s + 0.838, cream);
      }
    }
    if (!bow) B(w - 0.1, -0.106, z + 0.21, w + 0.016, 0.13, t, bone);
    if (f === 0 || f === 3) B(-0.018, -0.19, t - 0.168, w + 0.017, 0.084, t, bone);
  }
}

function shop(w, name, m, role) {
  const x = role === 'copy' ? w - 1.13 : 1.23;
  B(-0.01, 0.01, 0.055, w + 0.01, 3.16, 0.145, stone);
  B(-0.01, -0.107, 3.23, w + 0.012, 3.17, 4.38, graphite);
  B(0.041, -0.167, 3.394, w - 0.041, 0.103, 4.186, m);
  line(name, w * 0.5, -0.182, 3.787, w - 0.35, 0.404, role === 'copy' ? ink : lit.white, 1, 0.021);
  B(0.03, -0.49, 4.213, w - 0.02, 0.12, 4.314, bone);
  for (const a of [0.42, w - 0.42]) B(a - 0.125, -0.387, 4.186, a + 0.125, -0.243, 4.23, lit.white);
  panel(0, w, 3.14, 0.14, 3.25, role === 'salon' ? stone : lead);
  for (const a of [0, w - 0.068]) B(a, 0.03, 0.14, a + 0.07, 3.17, 3.26, graphite);
  for (const a of [0.055, x - 0.936, x + 0.936, w - 0.06])
    B(a - 0.053, -0.058, 0.135, a + 0.053, 0.175, 3.24, iron);
  door(x, 0.139, 0.147, 1.85, 2.377, iron);
  panel(x - 0.933, x + 0.933, 0.131, 2.52, 3.24, glazing(-7));
  for (const [l, r] of [
    [0.082, x - 0.923],
    [x + 0.923, w - 0.084],
  ]) {
    panel(l, r, 0.13, 0.254, 3.242, glazing(-7));
    B(l, 0.018, 0.122, r, 0.22, 0.27, iron);
    for (let j = 1; j < Math.ceil((r - l) / 1.46); j++) {
      const a = l + ((r - l) * j) / Math.ceil((r - l) / 1.46);
      B(a - 0.027, 0.033, 0.24, a + 0.027, 0.165, 3.26, iron);
    }
  }
  B(0.04, -0.014, 2.48, w - 0.04, 0.17, 2.565, silver);
  // A separate transom rail and pull plate sit ahead of the sealed unit.
  B(x - 0.807, -0.089, 2.338, x + 0.812, 0.057, 2.467, pewter);
  B(x - 0.164, -0.137, 2.347, x + 0.161, -0.078, 2.419, ink);
  B(x - 0.062, -0.142, 2.363, x + 0.054, -0.129, 2.391, lit.mint);
  line(role === 'copy' ? '732' : role === 'salon' ? '738' : '740', x, 0.098, 2.88, 0.673, 0.249, cream);
  for (const sg of [-1, 1])
    B(x + sg * 0.178 - 0.032, 0.081, 0.812, x + sg * 0.178 + 0.032, 0.123, 1.771, brass);
  B(x - 0.45, 0.8, 3.185, x + 0.45, 1.04, 3.232, lit.white);
  if (role === 'copy') {
    B(0.186, 0.552, 0.144, 2.483, 0.783, 0.364, iron);
    B(0.13, 0.531, 0.364, 2.514, 0.793, 0.401, pewter);
    for (const [j, c] of [cream, chalk, paint.gold, cream, pewter].entries()) {
      const a = 0.226 + 0.435 * j;
      B(a, 0.538, 0.402, a + 0.387, 0.76, 0.523, c);
      B(a, 0.533, 0.451, a + 0.387, 0.587, 0.477, stone);
    }
    for (const a of [0.34, 1.52]) {
      B(a, 0.892, 0.14, a + 0.943, 1.61, 1.252, chalk);
      for (let j = 0; j < 4; j++)
        B(a + 0.062, 0.862, 0.35 + j * 0.154, a + 0.861, 0.903, 0.369 + j * 0.154, graphite);
      B(a + 0.1, 0.94, 1.244, a + 0.872, 1.53, 1.303, ink);
      B(a + 0.2, 0.922, 1.302, a + 0.88, 1.57, 1.404, pewter);
      B(a + 0.64, 0.743, 1.119, a + 0.883, 0.923, 1.226, ink);
    }
    for (const [i, col] of [paint.red, paint.blue, paint.mango, ink].entries())
      B(0.41 + i * 0.54, 2.87, 1.56, 0.901 + i * 0.54, 3.15, 2.53, col);
  } else if (role === 'salon') {
    for (const a of [w - 2.112, w - 0.873]) {
      B(a - 0.445, 2.936, 1.151, a + 0.445, 3.15, 2.753, brass);
      B(a - 0.401, 2.901, 1.194, a + 0.401, 2.961, 2.704, silver);
      B(a - 0.288, 2.864, 2.791, a + 0.288, 3.102, 2.855, lit.rose);
    }
    B(w - 2.53, 0.8, 0.132, w - 0.26, 1.61, 1.048, oak);
    B(w - 2.58, 0.77, 1.048, w - 0.21, 1.65, 1.109, bone);
    for (let j = 0; j < 3; j++) {
      const z = 1.12 + j * 0.31;
      B(w - 2.53, 1.155, z, w - 0.26, 1.48, z + 0.04, brass);
      for (const [i, col] of [paint.scarlet, paint.wine, cream, paint.red, paint.maroon, brass].entries()) {
        const a = w - 2.25 + 0.29 * i;
        B(a, 1.18, z + 0.04, a + 0.093, 1.286, z + 0.157, col);
        B(a + 0.021, 1.19, z + 0.157, a + 0.07, 1.261, z + 0.219, ink);
      }
    }
  } else {
    B(3.54, 1.5, 0.13, w - 0.66, 2.21, 1.19, oak);
    B(3.5, 1.47, 1.19, w - 0.61, 2.23, 1.27, cream);
    B(4.33, 1.92, 1.27, 4.41, 2, 1.56, iron);
    B(4.03, 1.91, 1.46, 4.71, 2.01, 1.85, ink);
  }
  mosaicShops(w, role);
}

export function lobby() {
  // Curved bays share a deep lobby rather than partitioning each chord.
  B(120.84, 525.66, 0.043, 125.55, 535.99, 0.149, stone);
  B(120.94, 525.71, 0.13, 121.26, 535.95, 4.38, oak);
  B(121, 525.72, 4.303, 125.59, 535.93, 4.41, stone);
  // Concierge, parcel cabinetry and a second set of doors, visible in
  // parallax through the front panes. No character or interactive route.
  mosaicReception();
  span([121.376, 528.11], [121.376, 530.602], (w) => {
    door(w * 0.5, 0, 0.159, 2.394, 2.441, pewter);
    B(w + 0.026, -0.072, 0.984, w + 0.219, 0.1, 1.54, ink);
    B(w + 0.068, -0.087, 1.113, w + 0.173, -0.051, 1.347, pewter);
  });
  for (const y of [526.241, 527.57, 530.966, 532.191, 533.517, 534.729])
    B(121.251, y, 0.178, 121.314, y + 0.032, 4.333, brass);
  B(121.295, 531.47, 0.468, 121.494, 534.376, 2.514, graphite);
  for (let j = 0; j < 6; j++) {
    const y = 531.547 + j * 0.465;
    for (const z of [0.543, 1.019, 1.489, 1.95]) {
      B(121.487, y, z, 121.523, y + 0.439, z + 0.432, pewter);
      B(121.524, y + 0.054, z + 0.291, 121.539, y + 0.261, z + 0.335, iron);
    }
  }
  B(122.98, 532.42, 1.321, 123.181, 532.593, 1.675, silver);
  B(123.143, 532.18, 1.51, 123.226, 532.854, 1.92, ink);
  B(123.226, 532.217, 1.531, 123.239, 532.813, 1.88, iron);
  B(122.25, 525.851, 0.146, 124.272, 526.646, 0.497, paint.charcoal);
  B(122.26, 525.833, 0.491, 124.28, 526.783, 0.649, stone);
  B(122.24, 525.81, 0.648, 124.276, 526.004, 1.213, paint.charcoal);
  B(122.82, 528.029, 0.155, 126.21, 530.674, 0.165, graphite);
  for (let k = 0; k < 10; k++) B(125.22 + k * 0.087, 528.147, 0.165, 125.261 + k * 0.087, 530.535, 0.172, iron);

  B(121.1, 525.69, 0.128, 125.67, 525.82, 4.38, cream);
  B(121.1, 535.84, 0.128, 125.67, 535.95, 4.38, cream);
  B(122.74, 531.59, 0.141, 123.68, 534.57, 1.252, graphite);
  B(122.71, 531.53, 1.244, 123.76, 534.62, 1.333, bone);
  for (let j = 0; j < 9; j++) B(123.67, 531.72 + j * 0.301, 0.195, 123.718, 531.79 + j * 0.301, 1.23, oak);
  for (const y of [527.16, 533.13]) {
    B(122.78, y, 3.901, 124.19, y + 0.16, 4.086, lit.white);
    B(122.81, y, 4.067, 124.13, y + 0.16, 4.402, iron);
  }
  for (let j = 0; j < arc.length - 1; j++)
    span(arc[j], arc[j + 1], (w) => {
      stacked(w, 'bow', j);
      // Bridge the coarse roof chord, including the narrow survey notch.
      B(-0.016, -0.108, 22.869, w + 0.019, j === 5 ? 1.45 : 0.4, 23.124, bone);
      B(-0.038, -0.075, 23.119, w + 0.035, 0.096, 23.173, pewter);
      B(-0.044, -0.179, 3.16, w + 0.044, 1.04, 4.38, graphite);
      B(-0.036, -1.157, 3.06, w + 0.036, 0.1, 3.195, silver);
      B(-0.035, -1.167, 2.962, w + 0.035, -1.061, 3.081, iron);
      B(-0.011, 0, 0.062, w + 0.012, 1.133, 0.156, stone);
      if (j === 2 || j === 3) return;
      B(-0.043, -0.046, 0.127, 0.045, 0.15, 3.18, silver);
      B(-0.014, 0.012, 0.136, w + 0.014, 0.19, 0.281, iron);
      panel(-0.012, w + 0.012, 0.088, 0.268, 3.186, glazing(-7));
      // Mortised timber benches against the curved return. Keep the
      // entrance chords clear and the glass continuous around the bend.
      if((j===0||j===6||j===7||j===9)&&w>.47){
        const left=.062,right=w-.071;
        B(left,.278,.541,right,.736,.629,oak);
        for(const q of [left+.061,right-.061])B(q-.027,.313,.149,q+.026,.682,.546,iron);
        if(j===7||j===9){
          B(left,.615,.622,right,.746,1.043,graphite);
          B(left+.023,.271,.626,right-.019,.604,.746,stone);
        }else{
          B(left,.582,.613,right,.642,1.421,oak);
          for(const h of [.722,1.018,1.319])B(left,.382,h,right,.63,h+.042,brass);
        }
      }
      B(-0.013, -0.012, 2.554, w + 0.013, 0.148, 2.626, iron);
      if (j === 5 || j === 0 || j === 9) B(0, -0.087, 0.14, 0.173, 0.278, 3.16, pewter);
    });
  span(arc[2], arc[4], (w) => {
    door(w * 0.5, 0.091, 0.149, w - 0.043, 2.437, iron);
    B(w*.5-.21,.158,2.471,w*.5+.219,.33,2.568,pewter);
    for(const s of [-1,1]){
      const q=w*.5+s*.169;
      B(q-.039,.208,.866,q+.037,.284,1.761,brass);
      for(const h of [.924,1.659])B(q-.023,.086,h,q+.026,.241,h+.046,brass);
    }
    panel(-0.01, w + 0.01, 0.101, 2.569, 3.181, glazing(-7));
    line('736', w * 0.5, 0.076, 2.789, 1.08, 0.301, cream, 1, 0.015);
    B(0.152, -0.132, 2.577, w - 0.14, -0.052, 2.633, ink);
    B(w * 0.5 - 0.104, -0.145, 2.583, w * 0.5 + 0.101, -0.11, 2.623, silver);
    B(-0.086, -1.263, 3.144, w + 0.086, -1.016, 3.811, graphite);
    line('MOSAIC', w * 0.5, -1.279, 3.467, w - 0.11, 0.397, lit.white, 1, 0.013);
    B(-0.123, -0.064, 0.725, 0.071, 0.042, 1.341, iron);
    B(-0.096, -0.084, 1.127, 0.041, -0.054, 1.28, silver);
    B(-0.074, -0.091, 1.16, 0.024, -0.063, 1.239, ink);
    for (let j = 0; j < 5; j++) B(-0.096, -0.089, 0.84 + j * 0.055, 0.045, -0.058, 0.861 + j * 0.055, silver);
  });
}
export function mosaicFace(i, w) {
  // The full bow replaces six chords of the simplified ring.
  if (i >= 25 && i <= 30) return;
  if (i === 23 || i === 32 || i === 34) {
    const south = i === 23,
      north = i === 32;
    stacked(w, south ? 'south' : north ? 'north' : 'clinic');
    shop(
      w,
      south ? 'THREE CENT COPY CENTRE' : north ? 'ENCHANTING BEAUTY' : 'SUTHERLAND-CHAN CLINIC',
      south ? paint.mango : north ? paint.wine : paint.blue,
      south ? 'copy' : north ? 'salon' : 'clinic',
    );
    if (i === 34) {
      B(0.32, -0.137, 5.13, w - 0.33, 0.16, 5.813, graphite);
      line('ANNEX FAMILY CHIROPRACTIC', w * 0.5, -0.153, 5.447, w - 0.73, 0.397, bone);
    }
  } else if (i === 36) {
    stacked(w, 'return');
    grille(0.01, w - 0.01, 0.021, 0.141, 3.361);
    B(0, -0.073, 3.36, w, 0.14, 4.39, graphite);
  } else {
    panel(0, w, 0, 0.064, 23.1, bone);
    for (const z of courses) B(-0.012, -0.091, z - 0.172, w + 0.012, 0.128, z, graphite);
  }
}

export function northWing() {
  // 138454, the separately surveyed 11.062 m return north of 720.
  // Royal Lounge visible in two spring 2026 walks.
  const ring = [
    [77.64, 512.35],
    [77.59, 502.24],
    [116.63, 502.07],
    [116.68, 512.14],
  ];
  // Lounge apron. Straight through from the threshold at x=116.64
  // to the existing west pavement. Keep the lane at y=512.14 clear.
  const paving=new M(0xb5afa5,.0216),joint=new M(0x80796e,.0214);
  B(116.592,502.16,.064,127.246,512.071,.159,paving);
  for(let j=0;j<=6;j++){
    const x=116.716+j*1.684;
    B(x,502.162,.157,x+.012,512.067,.161,joint);
  }
  for(const y of [502.256,505.323,506.971,508.612,510.312,511.982]){
    B(116.731,y,.158,127.246,y+.014,.162,joint);
  }
  B(116.634,502.83,.158,117.667,504.923,.178,iron);
  for(let j=0;j<14;j++) B(116.692+j*.068,502.917,.176,116.71+j*.068,504.855,.183,pewter);
  crown(ring, 11.062, pewter, 0.239);
  perimeter(ring, (w, i) => {
    if (i === 1) {
      panel(0, w, 0, 0.06, 11.06, stone);
      return;
    }
    if (i === 2) {
      royalLounge(w);
      B(.274,.11,.145,.374,2.628,3.128,graphite);
      B(3.306,.11,.146,3.392,2.627,3.128,graphite);
      B(.309,.142,3.071,3.386,2.61,3.122,graphite);
      B(0.53, 1.72, 0.133, 3.081, 2.56, 3.241, lead);
      B(0.662, 1.621, 0.21, 2.923, 1.87, 2.812, graphite);
      for (const x of [0.873, 1.451, 2.026, 2.604]) B(x, 1.602, 0.251, x + 0.027, 1.634, 2.699, pewter);
      B(2.907, -0.182, 0.843, 3.069, -0.061, 1.355, zinc);
      for (const z of [0.98, 1.056, 1.136, 1.216]) B(2.938, -0.19, z, 3.03, -0.17, z + 0.036, ink);
    }
    const n = i === 3 ? 10 : 3;
    const dx = w / n;
    for (let j = 0; j < n; j++) {
      const l = j * dx,
        r = l + dx;
      B(l, -0.167, 0.074, l + 0.282, 0.26, 10.934, stone);
      for (const [z, t] of [
        [4.43, 7.56],
        [7.56, 10.94],
      ]) {
        B(l + 0.26, -0.118, z, r, 0.203, z + 1.034, bone);
        B(l + 0.26, -0.13, t - 0.29, r, 0.14, t, graphite);
        lights(l + 0.281, r, z + 1.028, t - 0.283, 3, iron, -0.012, 1.63);
        if (i === 2) {
          const bottom = z < 5 ? [6.81, 6.44, 6.881][j] : [9.621, 10.126, 9.72][j];
          panel(l + 0.327, r - 0.057, 0.316, bottom, t - 0.288, z < 5 ? pewter : stone);
          panel(l + 0.322, r - 0.071, 0.297, bottom - 0.039, bottom + 0.014, iron);
          if (j !== 1) {
            B(l + 0.52, 0.678, z + 1.04, r - 0.39, 1.166, z + 1.271, lead);
            B(l + 0.48, 0.618, z + 1.245, r - 0.37, 1.182, z + 1.291, stone);
          }
        }
        B(l + 0.23, -0.219, z + 0.965, r, 0.142, z + 1.064, pewter);
      }
      if (i === 0 || (i === 3 && j > 4)) {
        B(l + 0.27, -0.021, 0.074, r, 0.171, 4.431, lead);
        grille(l + 0.463, r - 0.25, -0.082, 1.282, 3.452);
      } else {
        B(l + 0.27, -0.122, 3.087, r, 0.141, 4.431, graphite);
        B(l + 0.211, -0.279, 3.114, r, 0.112, 3.213, brass);
        if (i === 2 && j === 0) {
          panel(l + 0.281, r, 2.49, 0.104, 3.13, oak);
          B(l + 0.28, -0.025, 0.074, r, 2.51, 0.147, stone);
          door((l + r + 0.28) * 0.5, 0.118, 0.147, 2.073, 2.351, ink);
          for (const [a, b] of [
            [l + 0.281, l + 0.788],
            [r - 0.522, r],
          ])
            B(a, -0.061, 0.124, b, 0.187, 3.114, ink);
          panel(l + 0.773, r - 0.51, 0.079, 2.49, 3.124, glazing(-6));
          B(l + 0.28, -1.26, 2.926, r, 0.15, 3.14, ink);
          for (const x of [l + 0.424, r - 0.149])
            rod(v(x, -1.181, 3.091), v(x, -0.086, 3.897), 0.029, silver, 6);
        } else {
          B(l + 0.272, -0.028, 0.073, r, 0.206, 0.626, oak);
          lights(l + 0.274, r, 0.621, 3.09, 3, ink, -0.051, 2.43);
          B(l + 0.279, 0.672, 0.138, r, 1.11, 1.144, oak);
          B(l + 0.253, 0.625, 1.132, r, 1.14, 1.218, brass);
        }
      }
    }
  });
}
