import {artFilm} from './fashion-window.js';
import { queenWindow } from './queen-windows.js';
// Street-level units between Willison and Queen. The doorway centres,
// hardware and room depths are tied to their individual runs. Fittings are
// drawn behind the actual glass, signage and built-in lights outside.
// Sun Wa has a second-floor address in the BIA directory. Its shop point
// at grade in OSM 6483209293 and the street sign inform the book display.
// Goubuli is recorded at both 270 and 272. Its menu and name are retained.
import {
  B,
  v,
  quad,
  roofPanel,
  rod,
  panel,
  pole,
  letters,
  roundel,
  glass,
  cream,
  iron,
  tin,
  zinc,
  cast,
  slate,
  oak,
  bronze,
  daylight,
} from './kit.js';
import {
  paint,
  chalk,
  limestone,
  gunmetal,
  black,
  milk,
  redOak,
  mould,
  brass,
  surround,
  flutes,
  courses,
  litCase,
} from './joinery.js';
import { stool, desk } from './lofts.js';
import { florist, skinRack } from './fittings.js';
import {
  bottles,
  booth,
  bevel,
  bowls,
  pennant,
  showcase,
  orange,
  lemon,
  ruby,
  deep,
  prussian,
  sea,
  kiwi,
  grape,
  pink,
  sage,
} from './display.js';
const vermilion = paint(0xbe2a1b, 0.201),
  carbon = paint(0x212124, 0.38),
  honey = paint(0xc48c51, 0.0218),
  claret = paint(0x722626, 0.146),
  moss = paint(0x1f594f, 0.32),
  pine = paint(0x264b43, 0.36),
  porcelaine = paint(0xf4efdf, 0.38),
  oyster = paint(0xe4c8ba, 0.0214),
  frameBlue = paint(0x31557b, 0.32),
  warm = paint(0xffd47d, 1.38),
  ink = paint(0x181f26),
  gold = paint(0xffce64, -1.412),
  seal = paint(0x8e1e12),
  ice = paint(0xbfe0e9, 0.61),
  scarlet = paint(0xed3233, -1.413),
  white = paint(0xfff9e6, -1.412);
function opening(l, r, y, t, frame, n, sill = 0.315, cut = 0.414) {
  if (r - l < 0.017) return;
  panel(l, r, y, sill, t, glass);
  mould(l, r, -0.053, y + 0.105, 0.143, sill, frame);
  mould(l, r, -0.077, y + 0.016, sill - 0.061, sill + 0.013, zinc);
  for (let i = 1; i < n; i++) {
    const u = l + ((r - l) * i) / n;
    mould(u - 0.029, u + 0.03, y - 0.063, y + 0.049, sill, t, frame);
  }
  surround(l + 0.024, r - 0.021, sill + 0.026, t - 0.024, y - 0.049, y + 0.018, frame, 0.029);
  if (cut) mould(l, r, y - 0.058, y + 0.039, t - cut - 0.033, t - cut + 0.028, frame);
}
function leaf(x, y, z, size, m) {
  const p = (u, h) => v(x + u * size, y, z + h * size);
  for (const sign of [-1, 1]) {
    const line = [
      [0, 0.594],
      [0.153, 0.328],
      [0.293, 0.416],
      [0.236, 0.077],
      [0.459, 0.249],
      [0.441, 0.11],
      [0.61, 0.107],
      [0.56, -0.015],
      [0.632, -0.084],
      [0.237, -0.289],
      [0.314, -0.399],
      [0.042, -0.36],
      [0.028, -0.568],
    ];
    for (let i = 1; i < line.length; i++) {
      const [u, h] = line[i - 1],
        [a, b] = line[i];
      quad(p(0, 0), p(sign * u, h), p(sign * a, b), p(0, 0), m);
    }
  }
}
function signRail(l, r, z, d, m) {
  mould(l, r, -d, 0.098, z - 0.041, z + 0.047, m);
  mould(l + 0.017, r - 0.017, -d - 0.011, -d + 0.122, z - 0.056, z - 0.033, iron);
}
function lightShade(x, y, t, h, colour) {
  pole(x, y, h, t, 0.013, iron, 5);
  rod(v(x, y, h - 0.213), v(x, y, h + 0.14), 0.238, colour, 9, 0.078);
  pole(x, y, h - 0.236, h - 0.211, 0.201, warm, 9);
}
function basket(x, y, z, levels) {
  for (let i = 0; i < levels; i++) {
    const b = z + 0.14 * i;
    pole(x, y, b, b + 0.126, 0.192, honey, 12);
    pole(x, y, b + 0.027, b + 0.039, 0.199, redOak, 12);
    pole(x, y, b + 0.118, b + 0.142, 0.203, oak, 12);
  }
  for (const [a, b] of [
    [-0.085, -0.083],
    [0.071, -0.047],
    [0.042, 0.071],
    [-0.066, 0.086],
  ])
    bevel(x + a, y + b, z + 0.139 * levels, 0.059, 0.096, porcelaine, 7);
}
function bao({ l, r, a, b, t, z, doorL, doorR, d }) {
  // The 270 corner photograph shows a shallow black ribbon below the red
  // wraparound canopy. Keep unbroken full-height glazing to the dining room.
  opening(a, doorL, d, z, tin, 5, 0.227, 0);
  opening(doorR, b, d, z, tin, 2, 0.214, 0);
  mould(l, r, -0.047, 0.088, z, t, carbon);
  mould(l - 1.142, r, -1.143, 0.054, 3.738, 3.94, vermilion);
  mould(l - 1.118, r, -1.076, 0.024, 3.71, 3.751, iron);
  letters('狗不理', a + 1.125, -0.086, 3.478, 1.494, 0.282, milk, 2, 0.023);
  letters('BAO', a + 2.691, -0.087, 3.475, 1.162, 0.266, scarlet, 1, 0.025);
  for (const p of [a + 3.852, a + 4.709, a + 5.563]) {
    mould(p - 0.409, p + 0.409, -0.071, 0.218, 0.164, z, ink);
    panel(p - 0.383, p + 0.387, -0.078, 0.221, z - 0.093, carbon);
    // Three white illustrated menu leaves, each in a separate black case.
    mould(p - 0.392, p + 0.393, -0.163, -0.072, 0.901, 2.617, ink);
    panel(p - 0.373, p + 0.373, -0.175, 0.928, 2.588, porcelaine);
    const page=p<a+4?0:p<a+5?1:2;
    panel(p-.342,p+.346,-.182,2.411,2.554,[seal,prussian,moss][page]);
    for(const [level,left,kind] of [
      [[1.032,-1,0],[1.428,1,0],[1.891,-1,2]],
      [[1.002,1,3],[1.325,-1,0],[1.646,1,4],[1.991,-1,1]],
      [[1.051,-1,4],[1.536,-1,1],[1.922,1,3]]
    ][page]){
      const u=p+left*.184,dz=level+.139;
      if(!kind){
        roundel(u,-.185,dz,.131,butterDish,10,.146);
        for(const [dx,h] of [[-.054,-.032],[.054,-.027],[0,.051]])roundel(u+dx,-.19,dz+h,.04,milk,6);
      }else if(kind===1){
        roundel(u,-.185,dz,.117,prussian,8,.136);
        roundel(u,-.189,dz+.041,.062,orange,9,.12);
        panel(u-.068,u+.072,-.191,dz+.021,dz+.042,moss);
      }else if(kind===3){
        roundel(u,-.185,dz,.119,seal,10,.152);
        roundel(u,-.189,dz,.085,porcelaine,9,.127);
        for(const dx of [-.078,0,.072])roundel(u+dx,-.194,dz+.03,.033,honey,8,.044);
      }else if(kind===4){
        panel(u-.154,u+.148,-.187,dz-.086,dz+.082,prussian);
        for(const dx of [-.104,-.032,.042,.106]){
          roundel(u+dx,-.191,dz,.061,cream,8,.029);
          panel(u+dx-.022,u+dx+.022,-.194,dz-.019,dz+.017,moss);
        }
      }else{
        panel(u-.13,u+.13,-.185,dz-.12,dz+.111,redOak);
        for(let n=0;n<4;n++)panel(u-.11,u+.098-n*.02,-.19,dz-.1+n*.05,dz-.065+n*.05,n===2?moss:butterDish);
      }
      const start=p+(left>0?-.342:.014);
      for(let n=0;n<3;n++)panel(start,start+[.164,.243,.289][n],-.185,dz-.074+n*.059,dz-.058+n*.059,n===2?seal:ink);
    }
    panel(p - 0.381, p + 0.379, -0.201, 0.912, 2.603, glass);
  }
  for (const u of [a + 0.101, a + 3.403, a + 6.012, b - 0.115])
    mould(u - 0.061, u + 0.061, -0.091, 0.238, 0.147, z, tin);
  for (const p of [a + 0.671, a + 3.427, a + 6.437, a + 9.425, a + 11.816])
    B(p - 0.161, -0.845, 3.692, p + 0.162, -0.712, 3.716, daylight);
  roundel(b - 1.196, 0.107, 1.599, 0.531, milk, 22);
  letters('BAO', b - 1.196, 0.083, 1.591, 0.833, 0.228, seal);
  const bar = a + 2.962;
  // Pale round tables, rust club chairs, wood screen with a round central
  // opening and the blue geometric floor in the Corner dining-room photo.
  for (const [l, r] of [
    [a, bar],
    [doorR, b],
  ]) {
    roofPanel(l, r, 0.328, 3.281, 0.158, cream);
    for (let y = 0.51; y < 3.201; y += 0.594) {
      for (let p = l + 0.102; p < r - 0.403; p += 0.576) {
        for (let i = 0; i < 2; i++) {
          const q = p + i * 0.246,
            h = y + i * 0.218,
            t = h + (i ? -0.218 : 0.218);
          quad(v(q, h, 0.16), v(q + 0.246, t, 0.16), v(q + 0.246, t + 0.089, 0.16), v(q, h + 0.089, 0.16), prussian);
        }
      }
    }
    const c = (l + r) / 2;
    for (let u = l + 0.077; u < r - 0.04; u += 0.236) {
      const x = u - c,
        gap = Math.abs(x) < 0.724 ? Math.sqrt(0.724 ** 2 - x * x) : 0;
      mould(u - 0.028, u + 0.027, 3.131, 3.22, 0.153, 1.831 - gap, redOak);
      mould(u - 0.028, u + 0.027, 3.131, 3.22, 1.831 + gap, z, honey);
    }
    for (let j = 0; j < 24; j++) {
      const onRing = (q) =>
        v(c + 0.724 * Math.cos((q * Math.PI) / 12), 3.131, 1.831 + 0.724 * Math.sin((q * Math.PI) / 12));
      rod(onRing(j), onRing(j + 1), 0.044, oak, 6);
    }
    roundel(c, 3.303, 1.831, 0.725, ice, 24);
    for (const u of [l + 0.082, r - 0.082])
      for (let h = 0.488; h < 2.78; h += 0.421) {
        const d = u < c ? 0.236 : -0.236;
        rod(v(u, 3.101, h), v(u + d, 3.101, h + 0.194), 0.019, honey, 4);
        rod(v(u + d, 3.101, h + 0.194), v(u, 3.101, h + 0.382), 0.019, honey, 4);
      }
    for (const p of [l + 0.844, r - 0.883]) {
      const y = p < c ? 1.223 : 2.048;
      pole(p, y, 0.159, 0.871, 0.047, bronze, 6);
      pole(p, y, 0.861, 0.928, 0.497, porcelaine, 18);
      basket(p, y, 0.932, p < c ? 1 : 2);
      for (const s of [-1, 1]) {
        bowls(p + s * 0.281, y + 0.074, 0.935, 1, milk);
        baoChair(p + s * 0.638, y, s);
      }
      const q = v(p, y, z - 0.528);
      const top = [
        v(p - 0.613, y - 0.479, z - 0.095),
        v(p + 0.628, y - 0.481, z - 0.095),
        v(p + 0.636, y + 0.457, z - 0.095),
        v(p - 0.636, y + 0.458, z - 0.095),
      ];
      for (let i = 0; i < 4; i++) {
        const u = top[i],
          v1 = top[(i + 1) % 4];
        quad(q, v1, u, u, i === 1 ? bronze : carbon);
        rod(q, u, 0.021, brass, 4);
      }
    }
  }
  const stand = a + 6.223;
  B(stand, 0.836, 0.156, doorL - 0.24, 1.598, 1.041, redOak);
  B(stand - 0.051, 0.791, 1.034, doorL - 0.216, 1.645, 1.127, limestone);
  for (let u = stand + 0.034; u < doorL - 0.319; u += 0.123) mould(u, u + 0.052, 0.776, 0.921, 0.189, 1.032, honey);
  for (let j = 0; j < 3; j++) basket(stand + 0.254 + j * 0.426, 1.263, 1.128, [3, 2, 4][j]);
  // Short return at the till; the rear pass is distinct from the bamboo baskets.
  const pos=stand-.327;
  B(pos-.237,1.21,.156,stand+.023,1.638,1.127,oak);
  till(pos,1.353,1.127);
  B(stand-.443,2.991,1.251,doorL-.117,3.222,2.239,iron);
  panel(stand-.4,doorL-.139,2.976,1.316,2.064,cast);
  B(stand-.45,2.642,2.037,doorL-.126,3.012,2.301,zinc);
  B(stand-.398,2.681,2.003,doorL-.252,2.934,2.039,daylight);
  B(stand + 0.006, 2.71, 0.159, doorL - 0.117, 3.27, 1.253, tin);
  for (const u of [stand + 0.209, stand + 0.906]) lightShade(u, 1.27, z, 2.364, brass);
}
const butterDish = paint(0xd18d42),
  rustSeat = paint(0xb95526, 0.159);
function baoChair(x, y, hand) {
  for (const u of [-1, 1])
    for (const t of [-1, 1])
      rod(v(x + u * 0.185, y + t * 0.177, 0.154), v(x + u * 0.149, y + t * 0.153, 0.514), 0.018, ink, 6);
  pole(x, y, 0.493, 0.584, 0.238, rustSeat, 11);
  const point = (i, z, r) => v(x + r * Math.cos((i - 5) * 0.29), y + r * Math.sin((i - 5) * 0.29), z);
  const mid = hand === 1 ? 5 : 5 + Math.PI / 0.29;
  for (let i = mid - 5; i < mid + 5 - 0.01; i++) {
    const h = (i) => 1.066 - 0.008 * (i - mid) ** 2;
    const a = point(i, 0.534, 0.242),
      b = point(i + 1, 0.534, 0.242),
      c = point(i + 1, h(i + 1), 0.268),
      d = point(i, h(i), 0.268);
    quad(a, b, c, d, rustSeat);
    quad(d, c, b, a, rustSeat);
    rod(c, d, 0.023, rustSeat, 5);
  }
}

const bindings = [cream, ruby, sea, honey, prussian, black, orange, grape, kiwi];
function bookshelf(a, b, y, s, n, front) {
  const count = Math.max(2, Math.floor((b - a) / (front ? 0.309 : 0.103))),
    dx = (b - a - 0.09) / count;
  for (const x of [a + 0.023, b - 0.023]) B(x - 0.024, y, s, x + 0.024, y + 0.373, s + 0.391 * n + 0.059, redOak);
  for (let j = 0; j < n; j++) {
    const z = s + j * 0.391;
    B(a, y - 0.037, z, b, y + 0.379, z + 0.049, oak);
    for (let i = 0; i < count; i++) {
      const x = a + 0.049 + dx * i;
      const col = bindings[(i + 4 * j) % bindings.length],
        height = front ? [0.305,0.236,0.311,0.261][(i+3*j)%4] : [0.258, 0.318, 0.217, 0.287][(i + j) % 4];
      if(front && ((j===1&&i<2)||(j===3&&i>2))){
        for(let k=0;k<(i===1?2:4);k++){
          const h=z+.049+k*.044;
          B(x+.006,y+.013,h,x+dx-.012,y+.253,h+.043,bindings[(k+j)%bindings.length]);
          panel(x+.03,x+dx-.029,y+.01,h+.008,h+.032,cream);
        }
        continue;
      }
      B(x, y + 0.028, z + 0.051, x + dx - 0.008, y + (front ? 0.116 : 0.281), z + 0.049 + height, col);
      if (front) {
        panel(x + 0.023, x + dx - 0.043, y + 0.018, z+height-.033, z+height+.007, milk);
        if (i % 2) roundel(x + dx * 0.47, y + 0.015, z + 0.153, 0.066, ink, 7);
        else panel(x + 0.051, x + dx - 0.049, y + 0.013, z + 0.086, z + 0.198, brass);
      } else panel(x + 0.011, x + dx - 0.02, y + 0.022, z + 0.102, z + 0.121, milk);
    }
  }
}
function sunWa({ l, r, a, b, t, z, doorL, doorR, d }) {
  const x = (l + r) / 2;
  opening(a, doorL, d, z, deep, 2, 0.352, 0.423);
  opening(doorR, b, d, z, deep, 1, 0.412, 0.423);
  mould(l, r, -0.221, 0.037, z, t, porcelaine);
  signRail(l, r, z, 0.297, claret);
  signRail(l, r, t - 0.042, 0.307, claret);
  letters('新華圖書公司', x, -0.316, z + 0.619, r - l - 0.459, 0.401, seal, 2, 0.076);
  letters('SUN WA BOOKSTORE', x, -0.321, z + 0.229, r - l - 0.575, 0.198, carbon, 2, 0.059);
  for (const p of [a + 0.052, b - 0.036]) flutes(p - 0.082, p + 0.087, 0.152, z, -0.087, 3, redOak, honey);
  bookshelf(a + 0.113, doorL - 0.073, 2.407, 0.169, 6, false);
  bookshelf(doorR+.104,b-.092,2.24,.162,4,false);
  B(doorR+.082,2.193,1.781,b-.086,2.611,1.857,oak);
  till((b+doorR)/2,2.364,1.857);
  B(a+.114,2.32,2.568,doorL-.075,2.71,2.612,daylight);
  bookshelf(a + 0.088, doorL - 0.129, 0.627, 0.379, 4, true);
  B(a + 0.076, 0.623, 0.148, doorL - 0.107, 1.041, 0.387, redOak);
  for (let j = 0; j < 3; j++) {
    const y = 0.658 + j * 0.219;
    B(doorR + 0.097, y, 0.156, b - 0.089, y + 0.226, 0.772 + 0.203 * j, oak);
    for (let k = 0; k < 4; k++) {
      const p = doorR + 0.115 + k * 0.312;
      B(p, y + 0.016, 0.774 + 0.203 * j, p + 0.257, y + 0.112, 1.106 + 0.203 * j, bindings[j + 2 * k]);
      panel(p + 0.024, p + 0.235, y + 0.004, 1.021 + j * 0.203, 1.056 + j * 0.203, milk);
    }
  }
  B(a + 0.172, 0.589, z - 0.254, doorL - 0.092, 1.082, z - 0.194, daylight);
  mould(doorR + 0.144, b - 0.139, 0.083, 0.202, 1.928, 2.338, vermilion);
  letters('POST', 0.5 * (doorR + b), 0.056, 2.142, b - doorR - 0.51, 0.193, white, 1, 0.022);
}
function till(x,y,z){
  B(x-.145,y-.087,z,x+.155,y+.116,z+.052,iron);
  B(x-.02,y,z+.047,x+.026,y+.04,z+.263,tin);
  B(x-.167,y-.024,z+.136,x+.164,y+.043,z+.358,ink);
  panel(x-.146,x+.143,y-.028,z+.158,z+.334,sea);
}
function souvenir({ l, r, a, b, t, z, doorL, doorR, d }, famous) {
  const x = (l + r) / 2;
  const frame = famous ? milk : claret;
  opening(a, doorL, d, z, frame, 1, 0.328, 0.341);
  opening(doorR, b, d, z, frame, famous ? 3 : 1, 0.278, 0.341);
  if (famous) {
    // Street-side white paired leaves and a stand of souvenirs behind
    // the right display. Merchandise styles and spacing are illustrative.
    const shade=[ruby,ink,milk,honey,blue,prussian];
    for(const x of [doorR+.191,b-.163])B(x-.022,.372,.145,x+.021,.634,1.123,tin);
    for(let j=0;j<2;j++){
      const z=.449+j*.353;
      B(doorR+.174,.358,z-.03,b-.14,.651,z,oak);
      for(let i=0;i<11;i++){
        const x=doorR+.343+i*(b-doorR-.66)/10,y=.493+.025*((i+j)%3),m=shade[(i+j*3)%6];
        if((i+3*j)%5<2){
          pole(x,y,z,z+.153,.067,m,8);
          rod(v(x+.07,y,z+.04),v(x+.116,y,z+.08),.013,tin,6);
          rod(v(x+.116,y,z+.08),v(x+.054,y,z+.137),.013,tin,6);
          pole(x,y,z+.149,z+.161,.071,milk,8);
        }else{
          const t=z+.175+.021*(i%3);
          B(x-.091,y-.082,z,x+.082,y+.076,t,m);
          panel(x-.067,x+.062,y-.085,z+.023,t-.017,m===milk?ruby:milk);
          leaf(x,y-.087,z+.111,.064,m===milk?milk:ruby);
        }
      }
    }
    mould(l, r, -0.242, 0.071, z, t, milk);
    signRail(l, r, z, 0.331, ruby);
    leaf(l + 0.538, -0.304, z + 0.527, 0.61, ruby);
    letters('FAMOUS CANADA INC.', x + 0.336, -0.326, z + 0.598, r - l - 1.618, 0.339, ruby, 2, 0.061);
    letters('SOUVENIRS    T-SHIRTS    GIFTS', x + 0.316, -0.321, z + 0.203, r - l - 1.638, 0.136, blue, 1, 0.029);
    const u = b - 0.631;
    const p = (dx, dz) => v(u + dx, 0.124, 1.926 + dz);
    quad(p(-0.442, 0), p(0, -0.429), p(0.446, 0), p(0, 0.431), lemon);
    letters('CANADA', u, 0.091, 1.927, 0.571, 0.132, ink, 1, 0.029);
    skinRack(doorR + 0.204, b - 0.148, 1.052, 1.837, [ruby, white, prussian, cream, ruby], 'sport');
    B(doorR + 0.148, 0.661, 0.145, b - 0.141, 1.336, 0.327, gunmetal);
    // The Chinatown BIA lists units 104 and 105 together. The unit plate
    // is on a fixed sidelight, leaving the mall's 222 door number intact.
    B(a+.108,.129,1.951,a+.739,.189,2.144,blue);
    letters('104-105',a+.423,.115,2.048,.55,.113,milk,1,.013);
    B(doorR+.231,2.986,.152,b-.13,3.446,z,oak);
    for(const [start,end,h,c] of [[.05,.33,1.29,ruby],[.365,.628,1.591,prussian],[.67,.95,1.118,moss]]){
      const u=doorR+start*(b-doorR),v=doorR+end*(b-doorR);
      panel(u,v,2.973,h,2.344,cream);
      panel(u+.05,v-.048,2.967,h+.092,2.228,c);
      leaf((u+v)*.5,2.958,2.014,.215,milk);
    }
    B(a+.088,1.898,.145,doorL-.046,2.524,1.087,prussian);
    B(a+.073,1.863,1.073,doorL-.028,2.56,1.148,oak);
    till(doorL-.328,2.125,1.148);
    showcase(a + 0.105, doorL - 0.091, 0.774, 0.681, 3, 4, 'jade');
  } else {
    mould(l, r, -0.224, 0.077, z, t, ruby);
    letters('HAPPY GO GIFT', x, -0.288, t - 0.274, r - l - 0.303, 0.362, white, 1, 0.071);
    letters('Souvenirs & Gifts', x, -0.285, z + 0.294, r - l - 0.693, 0.174, milk, 3, 0.02);
    pennant(a, b, z - 0.165, 0.328, ruby, milk, 0.876);
    for(const k of [a+.133,b-.134]){
      rod(v(k,-.015,z-.582),v(k,-.826,z-.179),.026,zinc,5);
      B(k-.048,-.053,z-.642,k+.052,.05,z-.507,iron);
    }
    for (const [p, q] of [
      [a + 0.06, doorL - 0.1],
      [doorR + 0.089, b - 0.059],
    ]) {
      if(p>doorR){
        B(p,.623,.154,q,1.39,.563,redOak);
        for(const [start,end,s,h,m] of [[0,.41,.563,.956,prussian],[.45,.98,.563,.804,honey],[.58,.953,.808,1.206,claret]]){
          const u=p+(q-p)*start,k=p+(q-p)*end;
          B(u,.78,s,k,1.255,h,m);
          panel((u+k)*.5-.03,(u+k)*.5+.03,.776,s,h,milk);
          panel(u,k,.772,h-.102,h-.053,milk);
        }
        B(p+.013,2.014,.15,q,2.764,1.187,oak);
        B(p,1.957,1.162,q+.013,2.777,1.242,cream);
        till((p+q)/2,2.156,1.242);
        for(const x of [p+.083,q-.082])pole(x,1.314,.553,2.174,.022,brass,6);
        B(p+.043,1.276,2.131,q-.061,1.359,2.207,oak);
        skinRack(p+.148,q-.137,1.311,2.141,[moss,claret,cream],'sport');
        continue;
      }
      const n = Math.floor((q - p) / 0.285);
      B(p, 0.643, 0.145, q, 1.076, 0.449, redOak);
      for (let i = 0; i < 4; i++) {
        const z = 0.444 + i * 0.389;
        B(p, 0.634, z, q, 1.21, z + 0.052, cream);
        for (let j = 0; j < n; j++) {
          const x = p + ((0.5 + j) * (q - p)) / n;
          if (i === 0 || i === 3) {
            pole(x, 0.855, z + 0.053, z + 0.253, 0.084, i ? milk : ruby, 7);
            leaf(x, 0.764, z + 0.149, 0.103, i ? ruby : cream);
          } else {
            pole(x, 0.821, z + 0.054, z + 0.082, 0.103, gunmetal, 9);
            bevel(x, 0.821, z + 0.081, 0.11, 0.201, j % 2 ? ruby : cream, 9);
          }
        }
      }
      B(p, 0.759, 2.212, q, 1.287, 2.294, daylight);
    }
  }
}
const blue = paint(0x1d3557);
function exchange({ l, r, a, b, t, z, doorL, doorR, d }) {
  const x = (l + r) / 2;
  opening(a, doorL, d, z, brass, 2, 0.62, 0.418);
  opening(doorR, b, d, z, brass, 1, 0.62, 0.418);
  mould(l, r, -0.306, 0.083, z, t, carbon);
  mould(l + 0.054, r - 0.056, -0.337, -0.221, z + 0.037, t - 0.041, black);
  letters('NHVN', x - 0.673, -0.408, z + 0.647, 2.147, 0.425, milk, 2, 0.068);
  letters('外幣兌換', x + 1.184, -0.391, z + 0.641, 1.38, 0.356, milk, 1, 0.042);
  letters('CURRENCY EXCHANGE', x, -0.414, z + 0.228, r - l - 0.913, 0.236, milk, 2, 0.051);
  signRail(l, r, z, 0.362, brass);
  for (const [p, q] of [
    [a + 0.084, doorL - 0.097],
    [doorR + 0.079, b - 0.097],
  ]) {
    const center=(p+q)/2, u= p===a ? p+.338 : q-.301;
    B(p, 0.729, 0.184, q, 1.291, 1.033, claret);
    B(p - 0.029, 0.634, 1.027, q + 0.026, 1.427, 1.127, limestone);
    panel(p,q,.885,1.19,2.417,glass);
    B(p,.826,2.342,q,.958,2.41,brass);
    for(const s of [-1,1])B(center+.244*s-.017,.84,1.128,center+.244*s+.015,.922,2.367,tin);
    B(center-.204,.641,1.128,center+.201,.789,1.144,slate);
    B(u-.147,1.069,1.128,u+.138,1.284,1.178,carbon);
    B(u-.03,1.148,1.176,u+.026,1.202,1.497,tin);
    B(u-.227,1.106,1.34,u+.224,1.18,1.687,carbon);
    panel(u-.206,u+.201,1.099,1.391,1.648,p===a?pine:frameBlue);
    if(p!==a){
      B(p,2.461,.155,q,2.896,2.483,honey);
      for(let j=0;j<5;j++){
        const h=.198+j*.424;
        panel(p+.045,q-.051,2.451,h,h+.395,oyster);
        B(p+.109,2.419,h+.252,p+.285,2.47,h+.289,cast);
      }
    }
    for (const u of [p, q]) mould(u - 0.023, u + 0.023, 0.844, 0.933, 1.131, 2.453, brass);
    B((p + q) * 0.5 - 0.138, 0.768, 1.112, (p + q) * 0.5 + 0.141, 0.996, 1.188, iron);
    roundel((p + q) * 0.5, 0.859, 1.54, 0.136, tin, 11);
    for (let n = 0; n < 4; n++) roundel((p + q) * 0.5 - 0.062 + n * 0.041, 0.841, 1.538, 0.013, carbon, 6);
  }
  B(a + 0.168, 1.982, 1.329, doorL - 0.191, 2.348, 2.957, black);
  for (let j = 0; j < 4; j++) {
    const p = a + 0.196,
      q = doorL - 0.212,
      z = 1.423 + 0.356 * j;
    panel(p, q, 1.967, z, z + 0.306, j % 2 ? ink : blue);
    letters(['USD', 'CAD', 'EUR', 'CNY'][j], p + 0.296, 1.944, z + 0.143, 0.482, 0.148, white);
    for (let k = 0; k < 2; k++)
      letters(['BUY', 'SELL'][k], q - 0.227 - k * 0.533, 1.938, z + 0.141, 0.405, 0.114, k ? lemon : kiwi);
  }
  const film=paint(0xacd1bf,.401);
  for(const [k,q]of [[a+.024,doorL-.053],[doorR+.054,b-.036]]){
    panel(k,q,d-.024,.808,1.162,film);
    panel(k,q,d-.027,1.19,1.246,film);
  }
  B(doorL+.044,d+.039,2.573,doorR-.047,d+.112,2.79,ruby);
  letters('UNIT 101 C',(doorL+doorR)/2,d+.026,2.681,doorR-doorL-.187,.116,milk);
}
function cosmetics(p, q, y, base, levels, sample=false) {
  const n = Math.max(3, Math.min(12, Math.floor((q - p) / 0.133)));
  B(p, y + 0.18, base - 0.12, q, y + 0.24, base + 0.354 * levels, oyster);
  for (let i = 0; i < levels; i++) {
    const z = base + i * 0.354;
    B(p, y - 0.061, z - 0.061, q, y + 0.228, z, brass);
    B(p + 0.021, y - 0.051, z - 0.087, q - 0.021, y - 0.009, z - 0.062, white);
    if(sample && i%2===0){
      const count=i===0?4:7;
      for(let j=0;j<count;j++){
        const x=p+(j+.5)*(q-p)/count,h=i===0?.088:.144+.019*(j%3);
        pole(x,y+.05,z,z+h,i===0?.086:.043,[grape,cream,pink,scarlet][(j+i)%4],7);
        pole(x,y+.05,z+h,z+h+(i===0?.033:.088),i===0?.088:.025,i?ink:milk,6);
      }
      continue;
    }
    bottles(p + 0.03, q - 0.03, y + 0.084, z, n, [pink, grape, scarlet, porcelaine, sea, orange, claret], true);
  }
}
function mirror(x, y, z, r) {
  roundel(x, y, z, r + 0.043, brass, 21);
  roundel(x, y - 0.026, z, r + 0.011, warm, 21);
  roundel(x, y - 0.039, z, r - 0.033, ice, 21);
}
function barber(x, y) {
  mirror(x, y + 0.707, 1.714, 0.622);
  B(x - 0.65, y + 0.343, 0.905, x + 0.65, y + 0.714, 0.988, oak);
  bottles(x - 0.58, x - 0.13, y + 0.498, 0.99, 4, [black, sea, cream]);
  pole(x, y - 0.22, 0.15, 0.22, 0.313, zinc, 10);
  pole(x, y - 0.22, 0.219, 0.615, 0.086, zinc, 8);
  B(x - 0.332, y - 0.521, 0.612, x + 0.33, y + 0.058, 0.737, ink);
  B(x - 0.312, y + 0.033, 0.726, x + 0.31, y + 0.17, 1.323, carbon);
  B(x - 0.178, y + 0.029, 1.34, x + 0.168, y + 0.194, 1.519, ink);
  for (const u of [x - 0.34, x + 0.34]) {
    pole(u, y - 0.294, 0.689, 0.921, 0.026, tin, 6);
    B(u - 0.053, y - 0.461, 0.899, u + 0.053, y + 0.112, 0.958, claret);
    rod(v(u, y - 0.45, 0.693), v(u, y - 0.83, 0.395), 0.024, zinc, 6);
  }
  B(x - 0.331, y - 0.883, 0.361, x + 0.33, y - 0.777, 0.401, iron);
}
function mail(p, q, y) {
  B(p, y, 0.364, q, y + 0.237, 2.117, oak);
  const n = Math.ceil((q - p) / 0.43);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < 6; i++) {
      const a = p + (j * (q - p)) / n,
        z = 0.481 + i * 0.259;
      mould(a + 0.012, a + (q - p) / n - 0.012, y - 0.045, y, z, z + 0.239, bronze);
      panel(a + 0.04, a + 0.176, y - 0.054, z + 0.117, z + 0.167, chalk);
      roundel(a + 0.217, y - 0.056, z + 0.134, 0.022, brass, 6);
    }
}
function easel(x, y, colour, study) {
  for (let dir of [-1, 1]) {
    rod(v(x + dir * 0.413, y, 0.151), v(x + dir * 0.055, y + 0.117, 2.017), 0.029, oak, 5);
  }
  rod(v(x, y + 0.704, 0.154), v(x, y + 0.114, 1.937), 0.032, redOak, 6);
  B(x - 0.505, y - 0.095, 0.621, x + 0.505, y + 0.116, 0.692, oak);
  B(x - 0.417, y - 0.04, 0.692, x + 0.412, y + 0.163, 1.773, cream);
  panel(x - 0.357, x + 0.36, y - 0.043, 0.762, 1.714, colour);
  // Colour studies, a still life and a bare primed canvas for the art store.
  if(study===1){
    panel(x-.334,x+.339,y-.049,.79,1.677,cream);
    for(let i=0;i<3;i++)for(let j=0;j<3;j++) {
      const u=x-.287+.207*i,z=.858+.278*j;
      panel(u,u+.155,y-.056,z,z+.226,[honey,orange,claret,moss,sea,frameBlue,tin,slate,ink][3*i+j]);
    }
    return;
  }
  if(study===2){
    panel(x-.357,x+.36,y-.049,.762,1.094,oak);
    roundel(x+.121,y-.054,1.236,.169,cream,19);
    panel(x+.049,x+.182,y-.06,1.269,1.529,cream);
    roundel(x-.117,y-.064,1.076,.102,vermilion,13);
    roundel(x-.24,y-.067,1.03,.08,honey,13);
    return;
  }
  if(study===3){
    panel(x-.357,x+.36,y-.05,.762,1.714,chalk);
    for(let i=0;i<2;i++)rod(v(x-.301,y-.058-i*.023,.703),v(x+.15+.076*i,y-.058-i*.023,.703),.011,i?oak:iron,4);
    return;
  }
  roundel(x + 0.084, y - 0.055, 1.408, 0.159, orange, 14);
  quad(
    v(x - 0.35, y - 0.066, 0.77),
    v(x + 0.36, y - 0.066, 0.77),
    v(x + 0.36, y - 0.066, 1.176),
    v(x - 0.35, y - 0.066, 0.909),
    moss,
  );
}
// The studio gives its location as 163 Spadina, second floor. Keep the
// existing glass entrance, but give the stair its own return and landing
// rather than selling jewellery across the whole street-level frontage.
// The layout beyond the surveyed 163A door is interpreted.
function studioAccess({ l, r, a, b, doorL, doorR, t, z, d }) {
  opening(a,doorL,d,z,iron,1);
  opening(doorR,b,d,z,iron,3);
  const x=(doorL+doorR)/2;
  const split=doorR+.273;
  mould(l,r,-.204,.073,z,t,carbon);
  signRail(l,r,z,.211,brass);
  for(const u of [a+.058,split-.083]) {
    B(u,.551,.148,u+.081,3.531,z,slate);
    B(u,.321,.323,u+.078,.569,z,iron);
  }
  letters('exotix',x,-.243,(z+t)*.5+.08,1.941,.344,gold,1,.035);
  letters('2ND FLOOR',x,-.243,z+.163,1.189,.129,milk,1,.035);
  B(doorL-.036,1.212,.148,doorR+.039,1.526,.194,oak);
  for(let j=0;j<7;j++){
    const y=1.512+j*.27,h=.36+j*.166;
    B(doorL-.036,y,.149,doorR+.039,y+.268,h,oak);
    B(doorL-.041,y-.018,h-.021,doorR+.042,y+.059,h+.012,brass);
  }
  B(doorL-.037,3.401,.15,doorR+.167,3.542,1.365,oak);
  const u=doorR+.107;
  rod(v(u,.934,1.091),v(u,1.507,1.091),.034,brass,7);
  rod(v(u,1.507,1.091),v(u,3.447,2.281),.034,brass,7);
  for(const [y,h]of [[1.067,1.091],[1.939,1.35],[3.323,2.203]]) {
    rod(v(u,y,h),v(split-.05,y,h-.098),.018,iron,5);
  }
  B(a+.18,.699,.336,doorL-.084,.822,2.459,oak);
  panel(a+.203,doorL-.113,.688,1.013,1.882,iron);
  for(let j=0;j<4;j++){
    const y=1.102+j*.196;
    panel(a+.267,doorL-.239,.674,y,y+.093,tin);
    roundel(doorL-.172,.67,y+.047,.027,brass,8);
  }
  // An independent street-level bay with a timber bench and a lithograph
  // on a suspended rail. The tenant of this bay is not identified.
  const left=split+.061,right=b-.069,mid=(left+right)/2;
  B(left,3.322,.149,right,3.531,z,redOak);
  B(left+.123,3.198,2.598,right-.114,3.351,2.688,tin);
  for(const x of [left+.426,right-.431]) {
    rod(v(x,3.228,2.613),v(x,3.226,2.287),.009,iron,4);
  }
  B(left+.222,3.197,.887,right-.218,3.272,2.326,ink);
  panel(left+.277,right-.273,3.191,.948,2.269,cream);
  roundel(mid+.437,3.174,1.909,.222,vermilion,15);
  for(const [u,vv,h,m]of [[left+.358,mid+.373,1.632,slate],[mid-.263,right-.333,1.492,pine]]) {
    const y=m===pine?3.149:3.155;
    quad(v(u,y,1.023),v(vv,y,1.023),v(vv,y,h-.314),v((u+vv)*.5,y,h),m);
  }
  B(left+.329,1.86,.558,right-.176,2.427,.645,oak);
  for(const x of [left+.466,right-.326])B(x-.049,1.916,.149,x+.049,2.373,.565,iron);
  for(const x of [left+.256,mid+.119,right-.265]){
    rod(v(x,2.735,z-.024),v(x,2.589,z-.357),.104,iron,8,.135);
    rod(v(x,2.589,z-.354),v(x,2.581,z-.374),.119,daylight,8);
  }
}
export function studioContents(width,l,r,height,name){
  studio({l:0,r:width,a:.032,b:width-.032,doorL:l,doorR:r,t:height,z:height,d:.224},name,true);
}
function studio({ l, r, a, b, doorL, doorR, t, z, d }, name, furnishedOnly=false) {
  const x = (l + r) / 2,
    salon = name === 'Beauté Box',
    nail = name === 'AMAZING NAILS',
    barberShop = name === 'NASIM BARBER',
    market = name === 'UNDER PRICE',
    art = name === 'DeSerres';
  const skin = salon ? oyster : nail ? claret : market ? frameBlue : art ? vermilion : ink;
  const frame = salon ? brass : nail ? chalk : iron;
  if(!furnishedOnly){
  mould(l, r, -0.217, 0.071, z, t, skin);
  signRail(l, r, z, market ? 0.467 : 0.276, frame);
  const sub = market ? 'CONVENIENCE' : '';
  const label = name;
  letters(
    label,
    x,
    -0.281,
    (t + z) / 2 + (sub ? 0.119 : 0),
    Math.min(r - l - 0.384, label.length * (art ? 0.54 : 0.359)),
    salon ? 0.423 : art ? 0.575 : 0.375,
    salon ? carbon : white,
    salon ? 4 : 1,
    0.057,
  );
  if (nail) {
    for (const i of [-1, 1]) {
      const h = z + 0.189;
      rod(v(x + i * 0.326, -0.261, h + 0.043), v(x, -0.261, h - 0.156), 0.018, chalk, 4);
      rod(v(x + i * 0.124, -0.261, h + 0.043), v(x, -0.261, h - 0.156), 0.013, chalk, 4);
      rod(v(x + i * 0.413, -0.261, t - 0.231), v(x + i * 0.248, -0.261, t - 0.076), 0.015, chalk, 4);
    }
    rod(v(x - 0.251, -0.261, t - 0.076), v(x + 0.251, -0.261, t - 0.076), 0.016, chalk, 4);
  }
  if(art){
    // The depth between the two independent paper racks reads as an
    // empty corridor from the shopfront. Turn the wrapping table across it.
    const u=(doorL+doorR)/2;
    B(u-.773,2.226,.154,u+.781,2.774,.951,oak);
    B(u-.814,2.188,.933,u+.829,2.802,1.003,cream);
    B(u-.648,2.303,1.001,u-.296,2.414,1.229,iron);
    B(u+.07,2.243,1.003,u+.643,2.608,1.102,claret);
    B(u+.088,2.248,1.099,u+.486,2.596,1.167,sea);
    for(const f of [-.242,.242])pole(u+f,2.494,2.413,z,.019,tin,5);
    B(u-.433,2.374,2.321,u+.433,2.568,2.418,daylight);
  }
  if(sub)letters(sub, x, -0.255, z + 0.178, r - l - 0.697, 0.135, chalk, 0, 0.026);
  }
  if (barberShop) {
    mould(l + 0.197, r - 0.181, 2.681, 3.417, 0.148, z, oak);
    flutes(l + 0.209, r - 0.189, 1.119, z - 0.032, 2.626, 61, honey, redOak);
    for (const p of [a + 0.786, b - 0.774]) {
      mould(p - 0.452, p + 0.458, 2.476, 2.643, 1.031, 2.474, tin);
      panel(p - 0.399, p + 0.401, 2.462, 1.081, 2.415, ice);
    }
    mould(a + 0.086, b - 0.064, 2.114, 2.749, 0.148, 0.952, redOak);
    mould(a + 0.041, b - 0.037, 2.089, 2.769, 0.942, 1.004, black);
  }
  for (let [p, q] of [
    [a, doorL],
    [doorR, b],
  ]) {
    const w = q - p,
      u = (p + q) * 0.5;
    if(!furnishedOnly)opening(p, q, d, z, frame, Math.ceil(w / 2.12), salon ? 0.207 : market ? 0.514 : 0.324, salon ? 0 : 0.411);
    if (w < 0.39) continue;
    if (salon) {
      // BodySafe 4481966 lists the nail studio in 222 Spadina 145B/C.
      // Keep its recorded door. Studio furnishings behind it are inferred.
      if(p===a){
        cosmetics(p+.074,q-.07,.718,.53,5);
        B(p+.133,2.411,.157,q-.158,2.789,2.346,redOak);
        for(const h of [.723,1.418,2.061])B(p+.17,2.194,h,q-.181,2.483,h+.065,cream);
        B(p+.152,2.334,2.305,q-.161,2.502,2.386,daylight);
      }
      else {
        // A backed mirror on brass feet, with a separate side worktop
        // for small nail supplies. Leave the aisle between the two open.
        const j=p+1.002;
        mirror(j,1.78,1.653,.621);
        B(j-.71,1.362,.816,j+.724,1.867,.892,cream);
        for(const u of [j-.613,j+.615])B(u-.042,1.421,.143,u+.047,1.786,.831,oak);
        for(const u of [j-.246,j+.246])B(u-.027,1.762,.885,u+.028,1.835,1.691,brass);
        stool(j,1.053,.164,pink);
        bottles(j-.562,j+.071,1.493,.894,5,[cream,pink,brass]);
        const k=q-1.107;
        B(k-.647,1.29,.148,k-.228,2.118,.798,oyster);
        for(const h of [.221,.402,.585]){
          B(k-.625,1.251,h,k-.261,1.319,h+.154,cream);
          B(k-.496,1.237,h+.099,k-.393,1.264,h+.137,brass);
        }
        B(k+.581,1.373,.147,k+.646,2.061,.824,oak);
        B(k-.726,1.227,.791,k+.73,2.124,.869,cream);
        B(k-.196,1.392,.865,k+.151,1.741,1.057,grape);
        panel(k-.148,k+.096,1.387,.896,1.031,ink);
        rod(v(k+.412,1.658,.866),v(k+.315,1.638,1.493),.021,tin,6);
        rod(v(k+.312,1.638,1.49),v(k-.017,1.379,1.329),.071,milk,8,.119);
        for(const [u,m] of [[k-.483,pink],[k-.307,scarlet]]){
          pole(u,1.519,.869,1.054,.061,m,7);
          pole(u,1.519,1.049,1.133,.027,brass,7);
        }
        stool(k+.165,.908,.161,claret);
        B(k-.602,1.962,.866,k+.552,2.044,2.146,brass);
        panel(k-.559,k+.506,1.958,.988,2.091,ice);
        mould(p+.065,q-.078,2.696,3.038,.155,z,oyster);
        mould(p+.131,q-.142,2.493,2.716,.699,.781,oak);
        B(j-.472,2.574,.955,j+.487,2.711,2.111,brass);
        panel(j-.408,j+.419,2.566,1.011,2.055,ice);
        B(j-.403,2.449,2.109,j+.412,2.612,2.177,daylight);
        // The wall beside the square mirror has a stepped polish rack,
        // set against the rear wall clear of both worktops.
        const left=j+.567,right=k+.429;
        if(right-left>.764){
          B(left,2.524,.785,right,2.699,2.367,claret);
          for(const [row,h] of [1.189,1.452,1.787,2.159].entries()){
            B(left+.044,2.307,h,right-.045,2.566,h+.049,brass);
            const pitch=(right-left-.309)/(row===1?4:5);
            for(let n=0;n<(row===1?4:5);n++){
              const p=left+.153+n*pitch;
              if(row===2&&n===3)continue;
              const top=h+.166+(row===1?.059:0);
              pole(p,2.401,h+.047,top,.058,[ink,scarlet,milk,pink,grape][(n+row)%5],7);
              pole(p,2.401,top,top+.051,.034,cream,5);
            }
          }
        }
        lightShade(u,1.244,z,z-.532,brass);
      }
    } else if (nail) {
      if (p === a) {
        cosmetics(p + 0.034, q - 0.034, 0.571, 0.564, 5, true);
      } else {
        B(p + 0.088, 1.021, 0.812, q - 0.062, 1.688, 0.913, chalk);
        for (const j of [p + 0.17, q - 0.17]) B(j - 0.036, 1.039, 0.149, j + 0.036, 1.611, 0.819, cream);
        stool(u, 1.999, 0.151, pink);
        B(u - 0.186, 1.106, 0.921, u + 0.187, 1.414, 1.079, oyster);
        panel(u - 0.152, u + 0.156, 1.102, 0.93, 1.033, grape);
        rod(v(u + 0.461, 1.537, 0.914), v(u + 0.287, 1.52, 1.465), 0.016, tin, 6);
        rod(v(u + 0.287, 1.52, 1.465), v(u, 1.251, 1.331), 0.038, white, 7);
        cosmetics(p + 0.037, q - 0.029, 2.37, 1.322, 3,true);
      }
    } else if (barberShop) {
      const cy=p===a?1.384:1.768;
      barber(u,cy);
      if(w>1.03){
        const k=p===a?p+.199:q-.229;
        B(k-.148,.59,.154,k+.145,.982,.836,carbon);
        for(let j=0;j<3;j++)B(k-.132,.565,.234+j*.198,k+.131,.617,.393+j*.198,tin);
        bottles(k-.148,k+.142,.71,.837,3,[sea,white,ruby]);
      }
      B(u-.551,2.067,.928,u-.137,2.292,1.017,ink);
      for(let j=0;j<3;j++)B(u-.518,2.049,1.017+j*.062,u-.172,2.238,1.077+j*.062,j===1?grape:cream);
      lightShade(u, 0.803, z, z - 0.36, iron);
      if (p === a)
        for (let j = 0; j < 3; j++) {
          const h = 1.26 + j * 0.254;
          quad(
            v(u - 0.341, 0.128, h),
            v(u + 0.341, 0.128, h + 0.263),
            v(u + 0.341, 0.128, h + 0.423),
            v(u - 0.341, 0.128, h + 0.164),
            [ruby, milk, frameBlue][j],
          );
        }
    } else if (market) {
      if(p===doorR){
        B(p+.054,.75,.151,q-.043,1.386,1.141,prussian);
        B(p+.027,.697,1.115,q-.022,1.411,1.197,cast);
        till(u,.988,1.197);
        for(const level of [.255,.483,.71]){
          B(p+.105,.476,level,q-.118,.778,level+.043,oak);
          for(let i=0;i<3;i++){
            const k=u+(i-1)*w*.225;
            B(k-.065,.535,level+.044,k+.063,.729,level+.169,[lemon,ruby,moss][i]);
          }
        }
        B(p+.082,2.585,.156,q-.073,3.241,2.123,oak);
        panel(p+.128,q-.116,2.577,.871,2.035,cream);
        continue;
      }
      const n = w > 2 ? 3 : 1;
      for (let j = 0; j < n; j++) {
        const m = p + 0.038 + (j * (w - 0.076)) / n,
          k = m + (w - 0.076) / n - 0.026;
        if(j===1){
          B(m,.776,.255,k,1.428,1.343,ink);
          B(m,.776,2.107,k,1.428,2.363,ink);
          for(const x of [m+.024,k-.028])B(x-.02,.78,1.338,x+.02,1.42,2.119,frameBlue);
          B(m+.056,2.417,.171,k-.081,2.842,2.537,oak);
          for(const z of [1.473,1.967]){
            B(m+.034,2.131,z,k-.067,2.461,z+.042,cast);
            for(const [n,v] of [ruby,sea,cream].entries()){
              const u=m+.118+n*.229;
              B(u,2.212,z+.039,u+.151,2.454,z+.271-.045*n,v);
            }
          }
        }else B(m, 0.776, 0.255, k, 1.428, 2.363, ink);
        panel(m + 0.019, k - 0.019, 0.773, 2.113, 2.299, [ruby, frameBlue, kiwi, orange][j]);
        for (let i = 0; i < 4; i++) {
          if(j===1&&i===3)continue;
          const h = 0.533 + i * 0.382;
          B(m, 0.492, h - 0.037, k, 0.835, h, chalk);
          if(j===2&&i===0){
            B(m+.09,.539,h,k-.342,.747,h+.237,sea);
            panel(m+.127,k-.389,.534,h+.054,h+.178,cream);
            pole(k-.179,.642,h,h+.188,.092,ruby,8);
          }else if(j===2&&i===2){
            for(const [f,z,c] of [[.208,.239,moss],[.416,.192,cream],[.74,.299,orange]]){
              const u=m+(k-m)*f;
              B(u-.081,.526,h,u+.081,.738,h+z,c);
              pole(u,.587,h+z,h+z+.026,.031,white,6);
            }
          }else if(j===1&&i<3){
            for(let f=0;f<(i===2?3:4);f++){
              const u=m+(k-m)*(f+.5)/4;
              if(i===1&&f>1){
                pole(u,.646,h,h+.181,.075,prussian,6);
                pole(u,.646,h+.18,h+.208,.077,brass,6);
                continue;
              }
              B(u-.082,.533,h,u+.081,.733,h+.226,cream);
              panel(u-.08,u+.081,.527,h+.039,h+.117,[orange,moss,sea][i]);
              pole(u+.038,.591,h+.226,h+.258,.033,white,5);
            }
          }else if(j===2&&i>0){
            const layout=i===1?[[.133,.087,.191,.604,prussian],[.36,.068,.267,.696,ruby],[.65,.082,.14,.611,orange],[.827,.055,.26,.727,moss]]:
              [[.128,.062,.22,.613,ruby],[.288,.061,.252,.645,lemon],[.613,.086,.149,.681,cream],[.869,.075,.166,.58,kiwi]];
            for(const [at,r,z0,y,c]of layout){
              const u=m+(k-m)*at,top=h+z0,rr=Math.min(r,(k-m)*.074);
              pole(u,y,h,top,rr,c,9);
              pole(u,y,h+.052,h+.101,rr+.003,chalk,9);
              if(z0>.21){
                pole(u,y,top,top+.047,rr*.51,c,8);
                pole(u,y,top+.047,top+.069,rr*.59,cream,8);
              }else pole(u,y,top,top+.014,rr+.003,tin,9);
            }
          }else if(j===0&&i===2){
            for(const [f,z,m0] of [[.166,.231,sea],[.501,.199,lemon],[.776,.266,pine]]){
              const u=m+(k-m)*f;
              B(u-.119,.507,h,u+.121,.749,h+z,m0);
              panel(u-.096,u+.094,.504,h+.053,h+.124,cream);
              B(u+.049,.526,h+z-.003,u+.096,.645,h+z+.031,white);
            }
          }else if(j===0&&i===1){
            for(let n=0;n<3;n++){
              const u=m+.173+n*.188;
              pole(u,.62,h,h+.121,.084,n?grape:porcelaine,8);
              pole(u,.62,h+.118,h+.168,.052,tin,8);
            }
          }else{
            for(const [at,height,width,c]of (i===0?[[.172,.166,.256,orange],[.453,.218,.163,ink],[.758,.281,.35,prussian]]:
              [[.156,.247,.187,moss],[.439,.217,.236,claret],[.847,.181,.19,ruby]])){
              const x=m+at*(k-m),r=width*(k-m)*.5,y=i===0?.513:.544;
              B(x-r,y,h,x+r,.791,h+height,c);
              panel(x-r*.73,x+r*.73,y-.004,h+.036,h+.106,chalk);
              if(height>.2)pole(x,.618,h+height,h+height+.032,.035,cream,6);
            }
          }

        }
        panel(m, k, 0.462, 0.511, 2.109, glass);
        mould(m, m + 0.026, 0.437, 0.522, 0.506, 2.102, white);
        mould(k - 0.043, k, 0.396, 0.496, 0.913, 1.453, zinc);
      }
    } else if (art) {
      const n = Math.floor(w / 1.355);
      for (let j = 0; j < n; j++) {
        const k = p + ((j + 0.5) * w) / n;
        if(p===doorR&&j===1){
          // Horizontal canvas on a splayed stand. The stacking bins on
          // the next bay show paper seen edge-on rather than a third easel.
          for(const s of [-1,1])
            rod(v(k+s*.487,1.284,.153),v(k+s*.084,1.457,1.708),.034,redOak,6);
          rod(v(k,1.946,.151),v(k,1.456,1.645),.032,oak,6);
          B(k-.654,1.14,.774,k+.657,1.474,.858,oak);
          B(k-.621,1.202,.857,k+.609,1.456,1.571,frameBlue);
          panel(k-.572,k+.571,1.199,.911,1.519,milk);
          panel(k-.511,k+.516,1.195,.968,1.441,sea);
          roundel(k-.231,1.189,1.298,.103,honey,11);
          quad(v(k-.51,1.18,.969),v(k+.517,1.18,.969),v(k+.517,1.18,1.307),v(k-.51,1.18,1.102),moss);
        }else if(p===doorR&&j===2){
          B(k-.536,.991,.151,k+.567,1.713,.287,oak);
          B(k-.554,1.53,.274,k+.581,1.731,1.918,redOak);
          for(const [j,m] of [chalk,frameBlue,claret,cream].entries()){
            const z=.281+j*.384;
            B(k-.556,.969,z,k+.59,1.552,z+.053,oak);
            B(k-.482,.993,z+.046,k+.368,1.507,z+.162,m);
            B(k-.351,1.081,z+.157,k+.414,1.489,z+.216,j===2?oak:cream);
          }
        }else if (j % 3 === 1) {
          B(k - 0.55, 0.651, 0.151, k + 0.55, 1.326, 0.758, chalk);
          // Flat tube ends in a paint tray beside an inclined pen
          // shelf. Keep both displays solid but avoid coincident caps.
          const inkTray=p===doorR;
          const n=inkTray?8:6;
          B(k-.52,1.108,.746,k+.52,1.212,1.749,oak);
          for(let row=0;row<3;row++){
            const h=.762+row*.334;
            B(k-.513,.679,h-.046,k+.517,1.119,h,redOak);
            B(k-.512,.67,h-.012,k+.518,.703,h+.047,brass);
            for(let col=0;col<n;col++){
              const x=k-.483+.97*(col+.5)/n;
              const colour=[grape,frameBlue,claret,lemon,sea,pine,orange][(row*2+col)%7];
              if(inkTray){
                B(x-.05,.719,h,x+.05,1.049,h+.171,colour);
                B(x-.044,.711,h+.038,x+.044,.721,h+.086,milk);
                pole(x,.775,h+.171,h+.195,.035,iron,6);
              }else{
                rod(v(x,.735,h+.013),v(x+.017,.802,h+.213),.042,colour,7);
                rod(v(x+.017,.802,h+.211),v(x+.022,.821,h+.269),.028,tin,6);
              }
            }
          }
        } else {
          if(p===doorR&&j>2){
            if(j===3){
              // Loose stretched canvases and uncut frame rails set on edge.
              B(k-.467,.744,.155,k+.421,1.482,.354,redOak);
              for(const [ii,m]of [oak,frameBlue,claret,sea,brass].entries()){
                const u=k-.371+ii*.152;
                B(u,.889,.354,u+.087,1.347,.913+ii*.218,m);
                panel(u+.01,u+.076,.881,.621,.774,cream);
              }
            }else if(j===5){
              B(k-.52,.832,.149,k+.487,1.458,.389,tin);
              for(let i=0;i<4;i++){
                const u=k-.397+i*.24,h=i===1?1.894:i===2?1.521:1.257;
                pole(u,.998,.387,h,.094,[honey,oak,iron,milk][i],8);
                pole(u,.998,h,h+.123,.033,oak,7);
              }
            }else easel(k,1.11,cream,3);
            continue;
          }
          const study = (j-Math.floor((j+1)/3)+(p===doorR?2:0))%4;
          easel(k, .742+.197*(j%3), [frameBlue,moss,sea,cream][study], study);
        }
      }
      for (let j = 0; j < 3; j++)
        surround(
          p + 0.247 + j * 0.126,
          q - 0.251 - j * 0.126,
          0.593 + j * 0.133,
          2.713 - j * 0.132,
          2.649,
          2.875,
          [oak, brass, iron][j],
          0.076,
        );
    }
  }
}
function innerDoors(x,y,b,t,m){
  for(const k of [x-.936,x,x+.936])B(k-.038,y,b,k+.038,y+.101,t,m);
  for(const k of [x-.468,x+.468]){
    panel(k-.43,k+.43,y+.06,b,t,glass);
    for(const z of [b,b+.825,b+2.111])B(k-.431,y-.013,z,k+.431,y+.092,z+.069,m);
    const u=k<x?x-.112:x+.112;
    pole(u,y-.051,b+.762,b+1.114,.018,brass,5);
    for(const z of [b+.769,b+1.105])B(u-.017,y-.059,z,u+.018,y+.049,z+.024,m);
  }
}
function lobby({ l, r, a, b, t, z, doorL, doorR, d }, name) {
  const mall = name === 'CHINATOWN CENTRE',
    stone = name === '130',
    x = (doorL + doorR) / 2;
  const frame = mall ? bronze : stone ? brass : ink,
    plinth = mall ? cream : stone ? limestone : slate;
  if(!stone)mould(l, r, -0.182, 0.077, z, t, plinth);
  if (mall) {
    signRail(l, r, z, 0.684, seal);
    letters('文華中心', (a + b) / 2, -0.283, z + 0.796, 3.414, 0.532, seal, 1, 0.091);
    letters('CHINATOWN CENTRE', (a + b) / 2, -0.253, z + 0.284, b - a - 1, 0.316, seal, 0, 0.057);
    for (const k of [a + 0.461, b - 0.463]) {
      roundel(k, -0.232, z + 0.63, 0.297, seal, 12);
      roundel(k, -0.249, z + 0.63, 0.211, brass, 12);
      roundel(k, -0.263, z + 0.63, 0.174, seal, 12);
    }
    // Recessed door pair and a continuous guide strip. No assumed
    // escalator direction behind the internal lobby.
    innerDoors(x,3.796,.154,z,bronze);
    for(const k of [x-.749,x+.749])B(k-.043,.678,.185,k+.043,3.786,.193,brass);
    for(const y of [1.811,2.927,3.539])B(x-.838,y,z-.098,x+.838,y+.126,z-.006,daylight);
    B(doorL - 0.639, 0.643, 0.157, doorR + 0.639, 2.711, 0.183, claret);
  } else if (stone) {
    const base=2.829,dx=(doorR-doorL)/2,rise=.791;
    for (const j of [a, doorL - .351, doorR, b - .351]) {
      courses(j,j+.351,.143,t,-.101,.398,limestone,cast);
      flutes(j,j+.351,.67,base-.196,-.133,5,cast,cream);
    }
    for(const j of [doorL-.367,doorR]){
      for(const [z,h,y]of [[.148,.345,-.231],[.493,.105,-.311],[base-.226,.091,-.269],[base-.135,.135,-.345]])
        mould(j,j+.367,y,.092,z,z+h,limestone);
    }
    mould(l,doorL-.35,-.182,.077,z,t,limestone);
    mould(doorR+.35,r,-.182,.077,z,t,limestone);
    mould(doorL,doorR,-.314,.462,2.636,base,milk);
    letters('THE FASHION BUILDING',x,-.333,2.705,doorR-doorL-.134,.126,black,1,.014);
    const arch=(k,f,y)=>v(x-(dx+.351*f)*Math.cos(Math.PI*k/24),y,base+(rise+.316*f)*Math.sin(Math.PI*k/24));
    for(let i=0;i<24;i++){
      const p=arch(i,0,.318),q=arch(i+1,0,.318);
      quad(v(x,.318,base),q,p,p,glass);
      quad(arch(i,0,-.242),arch(i+1,0,-.242),arch(i+1,1,-.242),arch(i,1,-.242),i%3?limestone:cream);
      quad(arch(i,0,-.242),p,q,arch(i+1,0,-.242),cast);
      const a=arch(i,1,-.143),b=arch(i+1,1,-.143);
      quad(a,b,v(b.x,-.143,t),v(a.x,-.143,t),limestone);
      quad(arch(i,1,-.242),arch(i+1,1,-.242),b,a,cream);
      const m=arch(i+.5,.729,-.297);
      B(m.x-.035,m.y,m.z-.042,m.x+.035,-.232,m.z+.042,cream);
      rod(arch(i,0,-.251),arch(i,1,-.251),.007,cast,4);
      if(i>0&&i%3===0)rod(v(x,.282,base),arch(i,0,.282),.018,brass,6);
      for(const f of [-.85,0])rod(arch(i,f,.283),arch(i+1,f,.283),.019,brass,5);
    }
    for(const u of [doorL-.203,doorR+.203]){
      B(u-.084,-.413,1.754,u+.086,-.127,2.239,black);
      pole(u,-.438,1.977,2.406,.116,daylight,8);
      for(const z of [1.92,2.389])pole(u,-.438,z,z+.063,.157,black,8);
      for(const s of [-1,1])pole(u+.093*s,-.533,1.936,2.418,.014,black,5);
      rod(v(u,-.438,2.448),v(u,-.438,2.588),.163,black,8,.033);
    }
  } else {
    for (let u = a + 0.287; u < b; u += 0.799) mould(u - 0.008, u + 0.008, -0.194, -0.171, z, t, tin);
    B(doorL - 0.973, -1.227, z - 0.28, doorR + 0.973, 0.009, z + 0.097, iron);
    mould(doorL - 0.925, doorR + 0.925, -1.246, -1.206, z - 0.245, z - 0.214, brass);
    letters('152', x, -1.272, z - 0.053, 1.04, 0.277, white, 4, 0.026);
    for (let k of [doorL - 0.583, doorR + 0.583]) rod(v(k, -1.042, z + 0.097), v(k, -0.158, t - 0.056), 0.024, zinc, 8);
  }
  for (const [p, q] of [
    [a, doorL],
    [doorR, b],
  ]) {
    const u = (p + q) / 2,
      w = q - p;
    opening(p, q, d, z, frame, stone&&p===doorR?2:Math.ceil(w / (stone ? 0.94 : 1.584)), stone ? 0.467 : 0.207, mall ? 0.684 : 0.448);
    if(stone&&p===doorR)artFilm(p+.351,q-.351,d-.009,.47,z-.448);
    if (mall) {
      if (p === a) {
        const k=p+.146,m=k+Math.min(1.076,w-.316),u=(k+m)/2;
        B(k+.116,1.167,.148,m-.114,1.328,.461,bronze);
        B(k, 1.128, 0.442, m, 1.373, 2.58, seal);
        surround(k, m, 0.442, 2.58, 1.059, 1.164, brass, 0.061);
        letters('222', u, 1.062, 2.273, 0.8, 0.239, gold);
        for (let i = 0; i < 5; i++) {
          const h = 0.692 + i * 0.279;
          panel(k + 0.153, m - 0.146, 1.096, h, h + 0.197, cream);
          letters(
            ['PARKING', 'SHOPS', 'SERVICES', 'FOOD', 'DIRECTORY'][i],
            u,
            1.072,
            h + 0.096,
            m-k-.317,
            0.108,
            seal,
          );
        }
      } else {
        florist(u + 0.48, 1.137, 0.149, 11, true);
        for (let j = 0; j < 3; j++) {
          let c = p + 0.471 + 0.68 * j;
          pole(c, 1.667, 2.729, z, 0.015, brass, 5);
          pole(c, 1.667, 2.238, 2.76, 0.201, vermilion, 11);
          for (let h of [2.221, 2.744]) pole(c, 1.667, h, h + 0.049, 0.198, brass, 12);
        }
        B(p + 0.044, 2.261, 0.166, q - 0.085, 2.718, 0.643, oak);
        B(p + 0.028, 2.222, 0.638, q - 0.035, 2.781, 0.723, cast);
      }
    } else if (p === a) {
      if(stone){
        const edge=p+.566*w;
        mail(p+.212,edge,2.044);
        B(p+.201,2.053,.147,edge,2.291,.386,redOak);
        B(edge+.011,2.002,.154,q-.179,2.303,2.124,oak);
        for(const [z,h] of [[.266,.622],[.935,.433],[1.417,.363],[1.838,.193]]){
          mould(edge+.058,q-.215,1.942,2.013,z,z+h,bronze);
          panel(edge+.094,edge+.216,1.932,z+h*.559,z+h*.729,cream);
          mould(q-.312,q-.269,1.92,1.946,z+h*.294,z+h*.718,brass);
        }
        mould(p+.172,q-.115,1.874,2.315,2.117,2.189,redOak);
        mould(p+.219,q-.182,1.905,2.049,2.09,2.119,daylight);
      }else mail(p+.202,q-.171,2.044);
      if (!stone) {
        // Tall glazed ceramic planter beside the mailboxes. Stagger
        // the stems so they pass clear of the vertical brass fins.
        florist(p + 1.093, 1.329, 0.149, 9, true);
        B(p + 0.34, 0.812, 0.164, p + 0.869, 1.324, 0.752, oak);
        B(p + 0.317, 0.794, 0.738, p + 0.894, 1.356, 0.824, limestone);
      }
      for (let j = 0; j < 3; j++) lightShade(p + ((j + 0.5) * w) / 3, 1.12, z, z - 0.383, stone ? brass : tin);
    } else if (stone) {
      innerDoors(x,3.22,.15,z,brass);
      // The single two-pane promotion is on the first bay beyond
      // the stone portal; leave the colourful art room visible behind.
      B(p+.157,d+.072,.148,p+.298,3.468,z,cream);
      easel(u,1.316,cream,3);
      B(p+.342,2.226,.148,q-.297,2.717,.942,redOak);
      B(p+.314,2.187,.939,q-.275,2.765,.981,cream);
      for(let j=0;j<8;j++){
        const r=p+.381+(w-.777)*j/8;
        B(r,2.258,.981,r+(w-.794)/9,2.507,1.589+(j%3)*.144,[sea,cream,vermilion,frameBlue,honey][j%5]);
      }
      B(p+.39,2.864,2.41,q-.36,2.98,2.47,daylight);
    } else {
      booth(u, 1.922, 0.175, w - 0.95, claret, oak);
      pole(u, 0.932, 0.149, 0.644, 0.097, brass, 8);
      pole(u, 0.932, 0.636, 0.709, 0.412, cast, 12);
      florist(q - 0.513, 0.947, 0.146, 8, true);
      B(p + 0.619, 3.289, 0.857, q - 0.58, 3.536, 2.514, oak);
      panel(p + 0.693, q - 0.645, 3.271, 0.94, 2.44, slate);
      roundel(u, 3.242, 1.754, 0.516, honey, 14);
    }
  }
}
export function merchant(l, r, doorL, doorR, z, t, bay, id, d, side, entry) {
  const name = bay[2],
    ctx = { l, r, a: l + side, b: r - side, t, z, doorL, doorR, d };
  let frame = bronze;
  if (queenWindow(name, l, r, doorL, doorR, z, t, ctx.a, ctx.b)) {
    frame = name === 'NAILS QUEEN' ? brass : name === 'PIZZA KARACHI' ? tin : iron;
    for (const [p, q] of [
      [ctx.a, doorL],
      [doorR, ctx.b],
    ])
      opening(
        p,
        q,
        d,
        z,
        frame,
        Math.ceil((q - p) / 1.716),
        name === 'CHIBAP' ? 0.47 : 0.319,
        name === 'SUMAQ' ? 0 : 0.428,
      );
  } else if (name === 'BAO') {
    bao(ctx);
    frame = tin;
  } else if (name === 'SUN WA') sunWa(ctx);
  else if (name === 'HAPPY GO GIFT' || name === 'FAMOUS CANADA') souvenir(ctx, name === 'FAMOUS CANADA');
  else if (name === 'NHVN') exchange(ctx);
  else if (['CHINATOWN CENTRE', '130', '152'].includes(name)) {
    lobby(ctx, name);
    frame = name === '152' ? iron : bronze;
  } else if (name === 'EXOTIX') {
    studioAccess(ctx);
    frame = brass;
  } else if (['Beauté Box', 'AMAZING NAILS', 'NASIM BARBER', 'UNDER PRICE', 'DeSerres'].includes(name)) {
    studio(ctx, name);
    frame = name === 'Beauté Box' ? brass : iron;
  } else return false;
  if(name==='FAMOUS CANADA')frame=milk;
  if(name==='130')frame=brass;
  entry(doorL, doorR, name==='130'?2.644:z, bay, frame, d);
  return true;
}

// The Empire Building bays are staged as a garment samples workroom.
// Program interpretation only, no claims to present-day tenancy.
export function empireWindow(a, b, base, h, i) {
  const x = (a + b) / 2,
    w = b - a;
  mould(a + 0.008, b - 0.008, 0.097, 0.177, h - 0.491, h - 0.437, bronze);
  for (const k of [a + 0.113, b - 0.117]) {
    mould(k - 0.041, k + 0.041, 0.057, 0.169, base, h, brass);
    mould(k - 0.083, k + 0.083, 0.045, 0.188, base, base + 0.159, bronze);
  }
  B(a + 0.172, 0.644, h - 0.148, b - 0.178, 0.879, h - 0.084, iron);
  for (let j = 0; j < 3; j++) {
    const u = a + ((j + 0.5) * w) / 3;
    pole(u, 0.753, h - 0.28, h - 0.13, 0.072, ink, 6);
    pole(u, 0.753, h - 0.29, h - 0.272, 0.069, white, 6);
  }
  if (i === 0) {
    B(a + 0.131, 0.779, base, b - 0.142, 1.673, base + 0.312, oak);
    const cols = [oyster, honey, claret, cream, slate, moss, frameBlue];
    for (let j = 0; j < 11; j++) {
      const u = a + 0.353 + ((w - 0.705) * j) / 10;
      const height = base + [1.629, 1.48, 1.542, 1.82][j % 4];
      pole(u, 1.046, base + 0.313, height, 0.146, cols[j % 7], 10);
      pole(u, 1.046, height, height + 0.11, 0.036, oak, 6);
      pole(u, 1.046, height - 0.25, height - 0.161, 0.151, chalk, 10);
      mould(u + 0.067, u + 0.101, 0.919, 0.995, base + 0.327, height, cols[j % 7]);
    }
    skinRack(a + 0.211, b - 0.223, 2.522, h - 0.628, [redOak, cream, brass, slate], 'coat');
  } else if (i === 1) {
    desk(x, 1.514, base, 2.216, 'tailor');
    stool(x + 0.317, 2.392, base, redOak);
    for (const q of [a + 0.991, b - 1.057]) {
      B(q - 0.67, 0.871, base, q + 0.68, 1.524, base + 0.679, oak);
      B(q - 0.73, 0.822, base + 0.676, q + 0.734, 1.533, base + 0.741, cast);
      for (let j = 0; j < 4; j++) {
        const u = q - 0.491 + 0.317 * j;
        pole(u, 1.144, base + 0.741, base + 1.043, 0.112, [claret, moss, sea, cream][j], 8);
        for (let height of [0.74, 1.04]) pole(u, 1.144, base + height, base + height + 0.032, 0.132, brass, 8);
      }
      lightShade(q, 1.175, h, h - 0.61, frameBlue);
    }
    for (let j = 0; j < 9; j++) {
      const u = a + 0.342 + (j * (w - 0.586)) / 9;
      B(u, 3.417, base + 0.48, u + 0.421, 3.621, h - 0.481, [cream, moss, ink, claret, slate][j % 5]);
      panel(u + 0.024, u + 0.398, 3.414, h - 0.736, h - 0.633, cream);
    }
  } else {
    skinRack(a + 0.131, b - 0.146, 1.912, h - 0.629, [moss, tin, ivoryFabric, pink, deep], 'blouse');
    B(a + 0.129, 0.771, base, b - 0.12, 1.42, base + 0.221, redOak);
    for (let j = 0; j < 4; j++) {
      const c = a + 0.607 + (j * (w - 1.216)) / 3;
      for (let k = 0; k < 3 + j; k++) {
        const z = base + 0.22 + k * 0.078;
        B(c - 0.309, 0.914, z, c + 0.293, 1.288, z + 0.076, [claret, chalk, frameBlue, slate, cream, redOak][k]);
      }
    }
  }
}
const ivoryFabric = paint(0xdfddcb);
export function spadinaDisplay(a, b, p, q, x, i) {
  if (i === 1) {
    mould(a + 0.133, b - 0.129, -0.406, -0.309, 2.699, 2.755, brass);
    mould(a + 0.133, b - 0.129, -0.398, -0.293, 3.346, 3.393, bronze);
    // Display stands stagger behind the shop glass. These collar forms
    // are reconstructed, not a claim about the exact current merchandise.
    for (let j = 0; j < 4; j++) {
      const u = a + .539 + [.014,.238,.628,.961][j]*(p-a-1.017);
      const y=[.799,1.018,.754,.941][j], z=[.584,.766,.407,.643][j];
      const col=[cream,slate,honey,redOak][j], trim=[brass,tin,bronze,cream][j];
      B(u-.21,y-.184,.166,u+.208,y+.156,z-.037,[bronze,oak,brass,redOak][j]);
      B(u-.247,y-.223,z-.043,u+.256,y+.204,z,glass);
      pole(u,y,z,z+.349,.034,brass,6);
      pole(u,y,z+.278,z+.417,.088,trim,8);
      const lean=[-.079,.111,-.038,.088][j];
      for(const side of [-1,1]){
        const shoulder=v(u+side*.179,y+side*lean,z+.486);
        rod(v(u,y,z+.402),shoulder,.055,trim,7);
        for(let n=0;n<3;n++){
          const end=v(u+side*.037,y-.134,z+.269+n*.038);
          rod(shoulder.add(v(0,.014*n,.028*n)),end,.066,col,7,.083);
          if(j===2||j===3)rod(end,v(u+side*.076,y-.139,z+.111+side*.043),.049,col,6,.077);
        }
      }
      roundel(u,y-.213,z+.283,.023,gold,6);
      if(j===1||j===2){
        B(u+.097,y-.229,z,u+.231,y-.21,z+.103,trim);
        panel(u+.103,u+.225,y-.231,z+.011,z+.084,cream);
      }
    }
    B(a+.223,3.233,.164,p-.352,3.791,.948,oak);
    B(a+.182,3.194,.946,p-.31,3.829,1.019,cream);
    for(const [k,m]of [redOak,cream,honey].entries()){
      B(a+.426+k*.079,3.267,1.019+k*.067,a+1.011+k*.049,3.669,1.086+k*.067,m);
    }
    for(const u of [a+.218,p-.38])B(u-.042,3.658,1.019,u+.037,3.811,2.732,bronze);
    B(a+.167,3.513,2.689,p-.32,3.815,2.769,redOak);
    B(a+.283,3.536,2.653,p-.451,3.708,2.698,daylight);
  } else if (i === 2) {
    mail(a + 0.207, p - 0.177, 2.677);
    B(q + 0.142, 1.828, 0.178, b - 0.182, 2.376, 1.173, oak);
    B(q + 0.078, 1.756, 1.143, b - 0.116, 2.392, 1.227, cream);
    for (let u = q + 0.182; u < b - 0.206; u += 0.131) mould(u - 0.022, u + 0.022, 1.781, 1.87, 0.209, 1.14, brass);
    for (const u of [p - 0.146, q + 0.146]) {
      mould(u - 0.069, u + 0.069, -0.133, 0.115, 0.171, 3.167, bronze);
      mould(u - 0.022, u + 0.022, -0.138, -0.128, 0.412, 2.89, brass);
      pole(u, -0.568, 3.123, 3.17, 0.081, white, 8);
    }
  } else if (i === 3) {
    const l = a + 0.437,
      r = p - 0.237;
    panel(l, r, 1.12, 1.096, 1.693, glass);
    B(l, 1.137, 1.678, r, 1.807, 1.728, glass);
    for (let u of [l, (l + r) / 2, r]) B(u - 0.027, 1.093, 1.088, u + 0.027, 1.179, 1.752, zinc);
    B(l, 1.076, 1.69, r, 1.167, 1.746, tin);
    for (let j = 0; j < 5; j++) {
      const u = l + 0.065 + (j * (r - l - 0.036)) / 5,
        w = (r - l - 0.036) / 5 - 0.087;
      B(u, 1.196, 1.097, u + w, 1.811, 1.207, cream);
      if(j===1||j===4){
        for(let k=0;k<(j===1?5:3);k++){
          const x=u+w*(.24+.47*(k%2)), y=1.322+Math.floor(k/2)*.188;
          pole(x,y,1.207,1.246,.079,j===1?claret:honey,7);
          pole(x,y,1.245,1.272,.064,j===1?vermilion:cream,7);
        }
      } else for (let k = 0; k < (j===2?2:3); k++)
        B(u + 0.042, 1.249 + k * 0.153, 1.207, u + w - 0.04, 1.376 + k * 0.153, 1.296+.022*j, [claret,pink,orange][(j+k)%3]);
      panel(u + 0.031, u + w - 0.04, 1.186, 1.118, 1.175, tin);
    }
    mould(a + 0.276, b - 0.267, -0.178, 0.071, 2.862, 3.189, moss);
    letters('PET FOOD PLATTERS', x, -0.217, 3.027, b - a - 1.07, 0.211, chalk, 1, 0.029);
    // Folded pouches on the returned gondola. Leave a clear space
    // between the end of the right display and the entrance jamb.
    const n=Math.max(2,Math.floor((b-q-.24)/.229));
    const span=(b-q-.247)/n;
    for(const x of [q+.087,b-.1])B(x-.022,.565,.191,x+.023,1.116,2.187,iron);
    for(let j=0;j<3;j++) {
      const z=.483+j*.521;
      B(q+.074,.55,z,b-.074,1.116,z+.044,oak);
      B(q+.061,.529,z,b-.061,.562,z+.027,brass);
      for(let k=0;k<n;k++){
        const u=q+.116+span*(k+.5), c=[kiwi,ruby,orange,ink][(j*2+k)%4];
        const d=z+.047, y=.657+.021*(k%2), w=span*.409;
        if(j===1 && k%2===0) {
          for(let i=0;i<3;i++){
            pole(u,y+.052,d+.122*i,d+.122*i+.119,.076,i===1?c:cream,9);
            pole(u,y+.052,d+.122*i+.112,d+.122*i+.122,.079,zinc,9);
          }
        } else {
          const top=d+.305+.046*((k+j)%3);
          B(u-w,y,d,u+w,y+.182,top-.085,c);
          quad(v(u-w,y,top-.085),v(u+w,y,top-.085),v(u+w*.87,y+.083,top),v(u-w*.87,y+.083,top),c);
          for(const s of [-1,1]){
            const x=u+s*w;
            quad(v(x,y,top-.086),v(x,y+.18,top-.086),v(x,y+.103,top),v(x,y+.083,top),c);
          }
          B(u-w*.894,y+.078,top-.006,u+w*.894,y+.101,top+.012,cream);
          panel(u-w*.758,u+w*.758,y-.006,d+.057,top-.122,cream);
          roundel(u,y-.009,d+.126,.028,c,7);
        }
      }
    }
    for(let k=0;k<3;k++){
      const u=l+.056+k*(r-l-.115)/3, end=u+(r-l-.115)/3-.039;
      B(u,1.095,.279,end,1.134,.874,k===0?tin:oak);
      if(k===0)for(let j=0;j<7;j++)panel(u+.036,end-.037,1.088,.341+j*.06,.366+j*.06,gunmetal);
      else B(u+.047,1.064,.751,end-.083,1.097,.782,zinc);
    }

  }
}
export function triangleLobby(a,b,x,z){
  innerDoors(x,3.392,.164,z,bronze);
  B(x-.935,.86,.166,x+.931,2.955,.185,slate);
  for(const k of [x-.783,x+.784])B(k-.018,.861,.184,k+.018,2.952,.189,brass);
  const k=b-.473;
  B(k-.256,2.29,.163,k+.221,3.833,z,slate);
  panel(k-.194,k+.159,2.284,.811,2.122,brass);
  for(const h of [1.08,1.226,1.375,1.766])panel(k-.146,k+.112,2.277,h,h+.049,ink);
  B(x-.61,2.189,z-.083,x+.624,2.573,z,daylight);
}
export function perimeter(p, q, name, z) {
  const x = (p + q) * 0.5,
    w = q - p;
  if (name === '140') {
    if (w > 1.11) {
      B(p + 0.09, 2.015, 0.23, q - 0.079, 2.327, z - 0.042, oak);
      flutes(p + 0.094, q - 0.091, 0.263, z - 0.189, 1.979, 12, redOak, brass);
      B(x - 0.344, 1.902, 1.097, x + 0.356, 1.989, 1.682, ink);
      letters('140', x, 1.852, 1.395, 0.531, 0.222, brass, 1, 0.047);
      booth(x, 1.063, 0.158, w - 0.203, moss, bronze);
      lightShade(x, 0.77, z, z - 0.447, brass);
    } else florist(x, 0.862, 0.158, 8, true);
  } else return false;
  return true;
}
