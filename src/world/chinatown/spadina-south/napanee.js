import {huronSouthPair,huronSouthReturn} from './huron-south-pair.js';
import { gallery401 } from './richmond-gallery.js';
import { napaneeRange } from './atkinson.js';
// End walls seen from the paths through the Atkinson courts. The plan,
// including wall orientation and height, comes from the survey. The small
// white casements and open brown parapets follow Alexandra Park references.
// The ends have no new entrances. Interior fittings and repair finishes
// are a reconstruction. Bay limits below are measured along each return.
import {
  B,
  v,
  roofPanel,
  roundel,
  section,
  letters,
  panel,
  pole,
  rod,
  glass,
  windowGlass,
  cream,
  iron,
  zinc,
  tin,
  cast,
  daylight,
  slate,
  oak,
} from './kit.js';
import {
  paint,
  milk,
  black,
  gunmetal,
  brass,
  chalk,
  redOak,
  terracotta,
  limestone,
  mould,
  chamber,
  surround,
  sill,
  springDoor,
  rail,
  curved,
  coping,
  flutes,
  courses,
  utility,
  scupper,
} from './joinery.js';
import { desk, stool, ventilator, factoryBay } from './lofts.js';
import { florist } from './fittings.js';
const russet = paint(0x874d31, 0.0215),
  brown = paint(0x775041, 0.0215),
  ochre = paint(0xc69969, 0.0215),
  tinBlue = paint(0x718086, 0.41),
  moss = paint(0x355142, 0.21),
  room = paint(0x93836d, 0.379);
function strip(l, r, b, t, s, h, brick, frame, n, interior) {
  const a = l + 0.195,
    c = r - 0.193,
    x = (l + r) / 2;
  panel(l, r, 0, b, s, brick);
  panel(l, r, 0, h, t, brick);
  panel(l, a, 0, s, h, brick);
  panel(c, r, 0, s, h, brick);
  chamber(a, c, s, h, 0, 1.866, oak, room, cream, milk);
  panel(a, c, 0.191, s, h, windowGlass);
  surround(a, c, s, h, 0.114, 0.229, frame, 0.049);
  const step = (c - a) / n;
  for (let j = 1; j < n; j++) {
    const p = a + step * j;
    mould(p - 0.029, p + 0.028, 0.099, 0.244, s, h, frame);
  }
  if (n > 1) mould(c - step, c, 0.081, 0.197, s + 0.32 * (h - s), s + 0.32 * (h - s) + 0.039, frame);
  mould(l + 0.124, r - 0.121, -0.122, 0.209, h, h + 0.111, brown);
  sill(a, c, s, cast, 0.124);
  if (interior === 'books') {
    B(a + 0.114, 0.627, s, c - 0.121, 1.194, s + 0.185, redOak);
    const colors = [moss, terracotta, cream, black, oak, slate, iron];
    for (let j = 0; j < colors.length; j++) {
      const p = x - 0.353 + j * 0.093;
      B(p, 0.77, s + 0.182, p + 0.081, 1.03, s + (j === 3 ? 0.493 : 0.437), colors[j]);
    }
    pole(c - 0.246, 0.889, s + 0.18, s + 0.642, 0.022, brass, 6);
    rod(v(c - 0.246, 0.889, s + 0.613), v(c - 0.246, 0.889, s + 0.813), 0.183, milk, 8, 0.114);
  } else if (interior === 'ledges') {
    mould(a, c, 0.478, 1.126, s, s + 0.113, oak);
    florist(x, 0.772, s + 0.119, 6);
    flutes(a + 0.044, a + 0.376, s, h, 0.409, 6, milk, limestone);
  } else if (interior === 'drape') {
    flutes(a + 0.015, a + step * 0.649, s, h, 0.464, 7, cream, limestone);
    flutes(c - step * 0.395, c - 0.016, s, h, 0.492, 5, cast, milk);
  } else {
    const q = h - (h - s) * (interior === 'shade' ? 0.729 : 0.408);
    panel(a + 0.019, c - 0.017, 0.39, q, h, cream);
    for (let p = q; p < h; p += 0.116) panel(a + 0.019, c - 0.017, 0.387, p, p + 0.011, cast);
  }
}
function post(l, r, h, brick, topping) {
  panel(l, r, 0, 0, h, brick);
  mould(l, r, -0.048, 0.039, 0.119, 0.41, cast);
  mould(l, r, -0.122, 0.164, h - 0.34, h - 0.094, topping);
}
function napanee(id, k, w, h) {
  if (napaneeRange(id, k, w, h)) return true;
  const heading = id + '/' + k;
  // Napanee south lawn is enclosed by the lower wings on the west and
  // east. Walls 18 and 16 continue *above* these abutments. Wall 17 faces
  // the lawn. Width of the survey target includes wraps around the corner.
  if (heading === '141452/1') {
    // Sullivan service side of the narrow 225 Spadina lot. Paired
    // sashes and a ventilated utility well. The door to the east is
    // on the adjacent factory, so do not add a second public door here.
    post(0, 0.382, h, ochre, redOak);
    strip(0.382, 2.502, 0, 2.933, 0.976, 2.488, ochre, moss, 2, 'books');
    post(2.502, 2.978, h, ochre, redOak);
    strip(2.978, w, 0, 2.933, 1.291, 2.396, ochre, iron, 3, 'shade');
    strip(0.382, 2.502, 2.933, h, 3.629, 5.223, ochre, moss, 2, 'drape');
    strip(2.978, w, 2.933, h, 3.629, 5.223, ochre, moss, 2, 'ledges');
    for (const x of [0.213, 2.764, w - 0.153]) mould(x - 0.115, x + 0.116, -0.095, 0.039, 0.141, h - 0.198, brown);
    mould(0.042, w - 0.046, -0.145, 0.178, 0.134, 0.38, limestone);
    mould(0.081, w - 0.043, -0.143, 0.102, 2.764, 2.945, cast);
    scupper(w - 0.169, -0.202, h, tin);
    ventilator(4.102, -0.109, 0.72, 1.277, 0.392);
    utility(0.392, -0.103, 0.705, 0.568);
    for (const u of [1.126, 1.86]) rod(v(u, -0.191, 2.504), v(u, -0.082, 2.802), 0.023, iron, 5);
    mould(0.471, 2.462, -0.357, 0.011, 2.477, 2.567, moss);
    roofPanel(0.742, 4.978, -1.293, -0.109, 0.148, cast);
    roofPanel(3.44, 4.731, -0.86, -0.137, 0.152, slate);
    for (let x = 3.484; x < 4.73; x += 0.083) roofPanel(x, x + 0.026, -0.853, -0.15, 0.157, zinc);
  } else if (heading === '141090/4') {
    huronSouthPair(w,h);
  } else if (heading === '141090/3') {
    huronSouthReturn(w,h);
  } else if (heading === '140711/18' || heading === '140711/16') {
    panel(0, w, 0, 0.021, 5.993, brown);
    strip(0, w * 0.491, 5.993, h, 6.923, 8.471, brown, milk, 2, 'blind');
    strip(w * 0.491, w, 5.993, h, 7.161, 8.471, brown, milk, 2, 'drape');
  } else if (heading === '140710/33') {
    strip(0, 3.037, 0, 2.892, 0.681, 2.411, russet, milk, 3, 'books');
    strip(0, 3.037, 2.892, h, 3.818, 5.117, russet, milk, 3, 'drape');
    flutes(0.176, 2.899, 2.529, 3.107, -0.057, 14, redOak, brown);
    panel(3.037, w, 0, 0, h, russet);
    // East wall looks into a work room, with a high back board,
    // narrow books and task lights behind the outer sash.
    schoolCase(0, 3.037, 0.684, 2.411);
    for (const x of [0.818, 2.238]) {
      pole(x, 0.862, 2.066, 2.405, 0.012, iron, 5);
      rod(v(x, 0.862, 1.962), v(x, 0.862, 2.129), 0.141, moss, 9, 0.076);
      pole(x, 0.862, 1.948, 1.969, 0.113, daylight, 8);
    }
    mould(0.131, 2.961, -0.172, 0.045, 0.134, 0.337, limestone);
    mould(0.017, 3.019, -0.493, 0.091, 2.559, 2.704, iron);
    for (let p of [0.161, 2.831]) rod(v(p, -0.42, 2.639), v(p, -0.091, 3.202), 0.023, cream, 5);
    scupper(2.978, -0.123, h);
  } else if (heading === '140710/30') {
    strip(0, w, 0, 2.916, 0.637, 2.327, brown, cream, 4, 'drape');
    strip(0, w, 2.916, h, 3.942, 5.258, brown, cream, 3, 'ledges');
    windowSeat(w * 0.5, 0.637, russet);
    mould(0, w, -0.154, 0.182, 2.674, 2.918, cream);
  } else if (heading === '140710/32') {
    post(0, w, h, brown, iron);
    for (let z of [1.061, 3.767]) ventilator(w * 0.482, -0.087, z, 1.174, 0.521);
    scupper(0.192, -0.147, h);
    utility(w - 0.423, -0.126, 1.614, 0.697);
  } else if (heading === '140712/1') {
    post(0, 1.778, h, terracotta, redOak);
    post(5.394, 6.263, h, terracotta, redOak);
    strip(1.778, 5.394, 0, 2.892, 0.591, 2.322, terracotta, milk, 4, 'drape');
    strip(1.778, 5.394, 2.892, h, 3.979, 5.107, terracotta, milk, 3, 'shade');
    strip(6.263, w, 0, 2.892, 1.12, 2.315, terracotta, tinBlue, 3, 'books');
    strip(6.263, w, 2.892, h, 3.727, 5.127, terracotta, tinBlue, 4, 'drape');
    scupper(5.871, -0.11, h, zinc);
    utility(0.544, -0.098, 1.012, 0.589);
    mediaUnit(3.562, 0.594);
    B(2.101,1.552,.592,2.831,1.871,2.32,tinBlue);
    for(const z of [.993,1.406,1.956])mould(2.11,2.844,1.313,1.58,z,z+.046,oak);
    B(2.198,1.368,1.038,2.416,1.548,1.31,cream);
    B(2.431,1.394,1.038,2.521,1.531,1.244,terracotta);
    panel(3.097,4.823,1.845,1.387,2.173,moss);
    panel(3.212,4.703,1.837,1.477,2.089,cream);
    B(4.783,.605,2.247,5.103,.952,2.323,daylight);
    mould(.353,1.45,-.022,.011,.18,2.399,iron);
    panel(.389,1.41,-.027,.242,2.334,tinBlue);
    mould(1.192,1.364,-.076,-.026,.999,1.053,tin);
    B(.617,-.116,2.468,1.081,.01,2.594,iron);
    panel(.648,1.056,-.122,2.478,2.567,daylight);
    windowBasket(8.922, slate);
    mould(1.762, 5.381, -0.339, 0.101, 2.638, 2.757, tinBlue);
    for (let p of [2.374, 7.127]) ventilator(p, -0.116, 2.721, 0.627, 0.313);
  } else if (heading === '140712/0') {
    strip(0, w, 0, 2.831, 1.186, 2.346, terracotta, tinBlue, 3, 'ledges');
    strip(0, w, 2.831, h, 3.786, 5.095, terracotta, tinBlue, 4, 'shade');
  } else if (heading === '140296/2') {
    post(0, 1.172, h, russet, redOak);
    post(4.43, 5.827, h, russet, redOak);
    post(7.94, w, h, russet, redOak);
    strip(1.172, 4.43, 0, 3.454, 0.842, 2.652, russet, milk, 3, 'books');
    strip(1.172, 4.43, 3.454, h, 4.573, 6.255, russet, milk, 3, 'shade');
    strip(5.827, 7.94, 0, 3.454, 1.686, 2.569, russet, iron, 2, 'blind');
    strip(5.827, 7.94, 3.454, h, 5.074, 6.209, russet, iron, 2, 'drape');
    for (const z of [3.211, 6.554]) mould(0, w, -0.118, 0.031, z, z + 0.231, redOak);
    courses(8.043, 8.587, 0.26, h - 0.13, -0.167, 0.248, russet, terracotta);
    scupper(8.745, -0.116, h, iron);
    ventilator(9.753, -0.107, 1.522, 1.081, 0.549);
    // West edge of the hard path. The little casement is high on the
    // service return, with an open slatted shelf behind the lower pane.
    for(const z of [1.704,1.963,2.282]){
      B(6.037,.795,z,7.684,1.321,z+.037,oak);
      B(6.041,.779,z+.03,7.682,.825,z+.058,redOak);
    }
    for(const y of [6.153,7.572])B(y,1.231,1.689,y+.052,1.367,2.552,iron);
    for(const [x,m]of [[6.233,chalk],[6.618,moss],[7.321,terracotta]]){
      pole(x,.992,1.741,1.911,.105,m,8);
      pole(x,.992,1.907,1.947,.084,zinc,7);
    }
    panel(1.536,2.419,1.772,1.432,2.339,redOak);
    panel(1.602,2.351,1.763,1.518,2.267,cream);
    B(1.399,1.747,1.499,2.511,1.865,1.594,oak);
    B(8.948,-.169,.419,9.385,.016,1.102,tinBlue);
    for(const z of [.496,.884])B(8.993,-.198,z,9.338,-.153,z+.038,iron);
    for(const x of [9.046,9.278])pole(x,-.127,.178,.47,.017,iron,6);
  } else if (heading === '141032/6') {
    post(0, 0.337, h, ochre, cream);
    post(2.212, 3.353, h, ochre, cream);
    post(5.278, w, h, ochre, cream);
    for (const [a, b] of [
      [0.337, 2.212],
      [3.353, 5.278],
    ]) {
      strip(a, b, 0, 3.122, 0.795, 2.621, ochre, moss, 2, a > 3 ? 'books' : 'ledges');
      strip(a, b, 3.122, 5.959, 3.827, 5.368, ochre, moss, 2, a > 3 ? 'shade' : 'drape');
      strip(a, b, 5.959, h, 6.633, 7.904, ochre, cream, 2, 'blind');
      for (const z of [2.606, 5.34, 7.886])
        curved(a + 0.053, b - 0.05, z, 0.209, -0.143, 0.009, 0.135, russet, cream, 11);
    }
    for (const z of [3.076, 5.822]) mould(0, w, -0.097, 0.015, z, z + 0.124, cream);
    mould(2.379, 3.108, -0.194, 0.051, 0, h + 0.876, russet);
    mould(2.273, 3.19, -0.24, 0.137, h + 0.822, h + 0.953, cream);
    scupper(w - 0.186, -0.127, h, iron);
    windowBasket(1.18, moss);
    windowSeat(4.239, 0.796, russet);
    for (const x of [2.496, 2.827]) pole(x, -0.031, h + 0.143, h + 1.374, 0.136, terracotta, 7);
    for (const x of [0.213, 5.431]) courses(x - 0.098, x + 0.095, 0.146, 3.122, -0.137, 0.245, cream);
    mould(0.04, w - 0.041, -0.108, 0.038, 0.161, 0.407, limestone);
  } else if (heading === '141032/0') {
    strip(0, w, 0, 3.122, 1.039, 2.791, ochre, moss, 2, 'books');
    strip(0, w, 3.122, 5.959, 3.879, 5.444, ochre, moss, 2, 'shade');
    strip(0, w, 5.959, h, 6.661, 7.864, ochre, cream, 2, 'drape');
    mould(0.034, w - 0.031, -0.082, 0.027, 0.137, 0.517, limestone);
    ventilator(w * 0.551, -0.115, 0.613, 0.896, 0.339);
    mould(0.041, w - 0.047, -0.393, 0.049, 2.896, 3.066, moss);
    for (const p of [0.173, w - 0.157]) rod(v(p, -0.042, 3.477), v(p, -0.352, 2.918), 0.025, iron, 6);
  } else return false;
  coping(0, w, h, cast, zinc);
  return true;
}
export { napanee };
// Victorian factory envelopes on Richmond: former Macdonald Manufacturing
// complex, and the narrower mills facing it. Loading, gallery contents and
// furniture are inferred. Fabrik uses the deep blue first storey grid.
function art(l, r, s, t, i) {
  const x = (l + r) / 2,
    m = [moss, russet, tinBlue, ochre][i % 4],
    w = r - l;
  if (i % 4 === 1) {
    desk(x, 1.169, s, Math.min(1.621, w - 0.128), 'archive');
    stool(x + 0.399, 2.196, s, redOak);
  } else if (i % 4 === 2) {
    B(l + 0.054, 1.734, s, r - 0.047, 2.419, t - 0.037, cream);
    for (const p of [x - 0.523, x + 0.527]) {
      mould(p - 0.438, p + 0.436, 1.637, 1.815, s + 0.723, s + 1.976, iron);
      panel(p - 0.403, p + 0.396, 1.625, s + 0.764, s + 1.939, p < x ? ochre : moss);
      for (let j = 0; j < 3; j++)
        rod(
          v(p - 0.243, 1.602, s + 1.056 + j * 0.116),
          v(p + 0.215, 1.614, s + 1.311 + j * 0.178),
          0.05,
          p < x ? milk : tin,
          4,
        );
    }
  } else if (i % 4 === 3) {
    B(x - 0.351, 0.841, s, x + 0.346, 1.554, s + 0.753, cream);
    for (let n = 0; n < 7; n++) {
      const d = 0.193 * Math.sin(n * 0.76),
        q = 0.109 * Math.cos(n * 0.77);
      rod(
        v(x + d, 1.124 + q, s + 0.752 + n * 0.121),
        v(x + 0.107 * q, 1.206 - d, s + 0.884 + n * 0.121),
        0.178,
        m,
        6,
        0.118,
      );
    }
  } else {
    flutes(l + 0.117, r - 0.133, s, t, 1.628, 14, limestone, milk);
    for (let p of [x - 0.481, x + 0.472]) {
      mould(p - 0.206, p + 0.208, 0.747, 1.321, s, s + 0.389, m);
      florist(p, 1.022, s + 0.391, 6);
    }
  }
}
function shutter(l, r, t, m) {
  panel(l, r, 0, 0, t, m);
  mould(l + 0.128, r - 0.122, -0.101, 0.149, 0.132, t - 0.296, iron);
  for (let z = 0.216; z < t - 0.428; z += 0.171) mould(l + 0.193, r - 0.189, -0.174, -0.096, z, z + 0.157, zinc);
  mould(l + 0.091, r - 0.087, -0.295, 0.123, t - 0.34, t - 0.126, gunmetal);
  for (let p of [l + 0.149, r - 0.148]) mould(p - 0.093, p + 0.091, -0.273, 0.108, 0.148, 0.901, cast);
}
export function richmond(id, k, w, t, skin) {
  const wall = id + '/' + k;
  function slots(edges, entrance, kind, arch, display, loading = -1) {
    for (let j = 0; j < edges.length - 1; j++) {
      const l = edges[j],
        r = edges[j + 1];
      if (j === loading) shutter(l, r, t, skin);
      else factoryBay(l, r, 0.134, t, skin, kind, j, entrance[j] || '', arch, display);
    }
    mould(0, w, -0.139, 0.034, t - 0.136, t - 0.013, cast);
  }
  switch (wall) {
    case '137079/19': {
      const target = w - 11.79;
      const a = target - 3.21,
        b = target + 3.21;
      const bays = Array.from({ length: 21 }, (_, j) => (a * j) / 20);
      const edges=[...bays,b,(b+w)*.5,w];
      for(let j=0;j<edges.length-1;j++){
        const l=edges[j],r=edges[j+1];
        if(j===20)factoryBay(l,r,.134,t,skin,'studio',j,'401',.249,gallery401);
        else if(j===10||j===14)loading401(l,r,t,skin,j===10);
        else front401(l,r,t,skin,j);
      }
      mould(0,w,-.139,.034,t-.136,t-.013,cast);
      flag401(edges[9],t);
      for(const x of [edges[11],edges[15],edges[17]])lantern401(x);
      for (let p of [a, b]) {
        courses(p - 0.221, p + 0.223, 0.143, t - 0.145, -0.124, 0.362, russet);
        mould(p - 0.278, p + 0.276, -0.231, 0.189, 0.11, 0.712, cast);
      }
      break;
    }
    case '136497/3':
      slots([0, 3.799, 6.067, 9.516, w], { 1: '457' }, 'tailor', 0.327, null, 3);
      scupper(0.252, -0.168, t, zinc);
      break;
    case '136466/1':
      slots([0, 3.435, 7.729, 11.42, 14.301, 18.171, 22.336, w], { 3: '460' }, 'studio', 0.183, art, 0);
      mould(11.057, 14.662, -0.953, 0.112, t - 0.273, t - 0.103, black);
      letters('460', 12.853, -0.961, t - 0.193, 0.517, 0.144, cream);
      break;
    case '137003/1':
      slots([0, 4.342, 8.318, 12.164, 16.358, 18.749, w], { 4: '372' }, 'archive', 0.097, printRoom);
      mould(15.906, 19.083, -0.779, 0.056, t - 0.304, t - 0.148, redOak);
      for (let p of [16.042, 18.949]) rod(v(p, -0.682, t - 0.192), v(p, -0.071, t + 0.196), 0.034, iron, 6);
      break;
    case '141422/7':
      // One Address SE 14207710 is on the centre bay axis. The 15
      // entrance lies 9.58 m farther west, off this opening.
      slots([0, 3.201, 7.317, 11.18, 13.457, 17.644, 21.923, w], { 3: '9' }, 'tailor', 0.116, tailorRoom, 1);
      scupper(7.448, -0.164, t, zinc);
      ventilator(23.721, -0.116, 2.33, 1.477, 0.59);
      break;

    case '137505/6':
    case '137508/3':
    case '137508/4': {
      // East return of the 375 Queen shell, seen from the Soho
      // crosswalk. Full-height partitions, leasing plan, track lights
      // and finished stone plinth. The north and east corner bays get
      // separate, shallow reveals to avoid clipping the adjoining case.
      const long = id === 137505,
        north = k === 4,
        split = long ? [0, 3.872, 7.367, 11.834, w] : [0, w],
        depth = long ? 2.897 : north ? 1.544 : 1.857;
      for (let j = 0; j < split.length - 1; j++) {
        const l = split[j],
          r = split[j + 1],
          x = (l + r) * 0.5;
        const a = l + (!long && north ? 1.862 : 0.204),
          b = r - (!long && !north ? 1.551 : 0.201);
        panel(l, a, 0, 0, t, skin);
        panel(b, r, 0, 0, t, skin);
        panel(a, b, 0, 0, 0.411, cast);
        panel(a, b, 0, t - 0.271, t, iron);
        chamber(a, b, 0.411, t - 0.271, 0, depth, limestone, j === 2 ? moss : cream, slate, cast);
        panel(a, b, 0.143, 0.411, t - 0.271, glass);
        surround(a + 0.019, b - 0.022, 0.411, t - 0.271, 0.071, 0.155, iron, 0.061);
        const c = (a + b) * 0.5;
        if (long) mould(c - 0.024, c + 0.025, 0.044, 0.16, 0.411, t - 0.271, iron);
        mould(a, b, 0.038, 0.155, t - 0.711, t - 0.654, iron);
        mould(a - 0.115, b + 0.112, -0.091, 0.065, 0.323, 0.42, cast);
        mould(l, r, -0.129, 0.068, t - 0.267, t - 0.16, zinc);
        const d = depth * 0.61;
        B(a + 0.201, d - 0.045, t - 0.552, b - 0.213, d + 0.048, t - 0.49, black);
        for (const u of [a + 0.424, c, b - 0.416]) {
          pole(u, d, t - 0.639, t - 0.537, 0.075, iron, 7);
          pole(u, d, t - 0.656, t - 0.631, 0.066, daylight, 7);
        }
        if (long && j === 0) {
          flutes(a + 0.107, b - 0.115, 0.422, t - 0.328, 1.786, 21, oak, redOak);
          B(a + 0.361, 0.729, 0.432, b - 0.411, 1.542, 0.713, cast);
          B(a + 0.308, 0.705, 0.704, b - 0.354, 1.573, 0.786, oak);
          florist(a + 0.615, 1.103, 0.79, 7);
        } else if (long && j === 3) {
          B(c - 0.993, 1.867, 0.415, c + 0.978, 2.317, t - 0.271, iron);
          letters('375', c, 1.819, 1.813, 1.191, 0.543, cream, 1, 0.042);
          for (const x of [a + 0.273, b - 0.265]) florist(x, 1.14, 0.415, 9);
        } else if (north || (long && j === 1)) {
          for (const x of [c - 0.522, c + 0.523]) pole(x, 0.519, 0.414, t - 0.328, 0.014, zinc, 4);
          mould(c - 0.683, c + 0.681, 0.453, 0.532, 0.818, 2.363, milk);
          panel(c - 0.68, c + 0.679, 0.445, 1.93, 2.361, tinBlue);
          letters(north ? '375 QUEEN' : 'FOR LEASE', c, 0.424, 2.141, 1.043, 0.161, milk, 1, 0.018);
          for (const [dx, dy, w, h] of [
            [-0.521, 0.977, 0.419, 0.831],
            [-0.061, 0.977, 0.556, 0.37],
            [-0.061, 1.402, 0.202, 0.406],
            [0.187, 1.402, 0.31, 0.406],
          ])
            panel(c + dx, c + dx + w, 0.439, dy, dy + h, dx === -0.521 ? moss : cast);
        } else {
          B(a + 0.079, depth - 0.287, 0.421, b - 0.083, depth - 0.071, 1.032, oak);
          B(a + 0.058, depth - 0.308, 0.989, b - 0.052, depth - 0.063, 1.052, limestone);
          florist(a + 0.376, depth - 0.226, 1.056, 9);
          for (const [u, m] of [
            [c, terracotta],
            [c + 0.226, tinBlue],
            [c + 0.421, slate],
          ])
            mould(u - 0.081, u + 0.081, depth - 0.214, depth - 0.083, 1.053, 1.331 + (u - c) * 0.54, m);
        }
        if (!long) {
          const u = north ? 0.958 : w - 0.775;
          flutes(u - 0.609, u + 0.609, 0.418, t - 0.299, -0.034, 13, slate, iron);
          mould(u - 0.298, u + 0.296, -0.087, 0.013, 1.374, 2.109, black);
          letters('375', u, -0.117, 1.802, 0.431, 0.184, cream);
        }
      }
      break;
    }
    default:
      return false;
  }
  return true;
}
function overDesk(a, b, t, m) {
  for (const p of [a, b]) {
    pole(p, 1.311, t - 0.94, t, 0.013, m, 5);
    rod(v(p, 1.311, t - 1.101), v(p, 1.311, t - 0.923), 0.145, m, 8, 0.049);
    pole(p, 1.311, t - 1.115, t - 1.09, 0.109, daylight, 8);
  }
}

// The low loft windows at 372 and 15 look into workplaces, not rows of
// storefronts. Desks, cutting tables, hanging prints and fabric are inferred.
function printRoom(a, b, s, t, i) {
  const x = (a + b) / 2;
  if (b - a < 1.62) return flutes(a + 0.04, b - 0.04, s, t, 1.13, 8, cream, milk);
  if (i === 0) {
    flutes(a + 0.05, b - 0.05, s, t, 2.38, 18, redOak, oak);
    for (const p of [x - 0.421, x + 0.423]) {
      B(p - 0.328, 1.43, s, p + 0.328, 2.02, s + 0.364, tinBlue);
      B(p - 0.328, 1.943, s + 0.341, p + 0.328, 2.082, s + 0.895, tinBlue);
    }
    pole(x, 0.93, s, s + 0.394, 0.026, brass, 6);
    pole(x, 0.93, s + 0.394, s + 0.451, 0.337, cream, 14);
    florist(x, 0.93, s + 0.453, 6);
    return;
  }
  if (i === 2) return art(a, b, s, t, 2);
  if (i === 3) {
    B(a + 0.107, 1.31, s, b - 0.11, 1.988, s + 0.87, iron);
    B(a + 0.078, 1.277, s + 0.85, b - 0.081, 2.117, s + 0.931, oak);
    for (let j = 0; j < 3; j++) {
      const p = x - 0.582 + j * 0.498;
      B(p, 1.351, s + 0.933, p + 0.378, 1.8, s + 0.997 + 0.082 * j, milk);
      B(p, 1.349, s + 0.999 + 0.082 * j, p + 0.378, 1.801, s + 1.015 + 0.082 * j, [slate, moss, terracotta][j]);
    }
    for (const u of [a + 0.239, b - 0.237]) pole(u, 1.87, s + 0.914, s + 1.592, 0.04, iron, 6);
    rod(v(a + 0.238, 1.86, s + 1.544), v(b - 0.24, 1.86, s + 1.544), 0.089, cream, 8);
    return;
  }
  desk(x, 1.364, s, 1.354, 'archive');
  const p = x + (i === 1 ? 0.239 : -0.187);
  pole(p, 1.33, s + 0.743, s + 1.217, 0.029, iron, 6);
  mould(p - 0.315, p + 0.316, 1.292, 1.381, s + 0.934, s + 1.374, black);
  panel(p - 0.294, p + 0.292, 1.283, s + 0.958, s + 1.348, i === 1 ? tinBlue : daylight);
  stool(x - 0.232, 2.007, s, moss);
  overDesk(x - 0.459, x + 0.457, t, brass);
}
function tailorRoom(a, b, s, t, i) {
  const x = (a + b) / 2;
  if (b - a < 1.52) return flutes(a + 0.075, b - 0.073, s, t, 0.748, 7, cast, cream);
  // The red surface seen beyond the hanging textiles is the
  // existing terracotta rear wall at 3.58 m. The folds and ledges
  // below divide it into individual workspaces.
  if(i===2||i===4||i===6){
    const edge=i===2?b-.313:a+.167;
    B(edge,1.965,s,edge+.136,3.57,t,i===2?cream:slate);
    B(a+.114,3.167,s,b-.166,3.577,t-.092,i===4?moss:i===6?tinBlue:cream);
    for(const h of [s+.258,s+.75,s+1.327,s+1.881]){
      B(a+.373,2.891,h,b-.397,3.19,h+.046,oak);
      if(h>s+1.65)continue;
      const d=i===6?.38:.226;
      for(let u=a+.492;u<b-.787;u+=d+.093){
        const z=h+.043;
        B(u,2.946,z,u+d,3.15,z+.187,u<x?iron:milk);
        if(i===2||u<x)B(u+.034,2.928,z+.181,u+d-.019,3.152,z+.32,i===4?ochre:russet);
      }
    }
    B(a+.413,.902,t-.084,b-.381,1.196,t,daylight);
    if(i===2){
      B(x-.89,.69,s,x+.84,1.148,s+.312,tinBlue);
      B(x-.914,.658,s+.29,x+.862,1.174,s+.365,oak);
      for(const [u,z,m] of [[-.638,.478,milk],[-.118,.541,russet],[.148,.447,moss]])
        B(x+u,.739,s+.361,x+u+.242,1.09,s+z,m);
    }
  }
  if (i === 4 || i === 6) {
    const cloth = i === 4 ? [moss, milk, terracotta, slate, russet] : [ochre, brass, black];
    for (let j = 0; j < cloth.length; j++) {
      const p = x + (j - (cloth.length - 1) * 0.5) * 0.212;
      const h = s + (i === 4 ? 1.533 : 1.929) - [0.05, 0.108, 0.251, 0.073, 0.136][j];
      rod(v(p, 1.43, s), v(p + 0.081, 1.69, h), 0.102, cloth[j], 7);
      pole(p + 0.081, 1.69, h, h + 0.076, 0.033, oak, 6);
    }
    mould(a + 0.13, b - 0.12, 1.194, 1.283, s + 0.165, s + 0.27, oak);
    for (const p of [a + 0.163, b - 0.15]) pole(p, 1.241, s, s + 0.486, 0.03, iron, 5);
    return;
  }
  if (i === 2) {
    rod(v(a + 0.142, 1.616, s + 1.793), v(b - 0.142, 1.616, s + 1.793), 0.028, brass, 6);
    for (const p of [a + 0.142, b - 0.142]) pole(p, 1.616, s, s + 1.92, 0.035, iron, 6);
    for (const [p, m, d] of [
      [x - 0.624, ochre, 0.773],
      [x, russet, 0.112],
      [x + 0.632, moss, 0.418],
    ]) {
      pole(p, 1.616, s + 1.624, s + 1.795, 0.014, tin, 5);
      for (const k of [-1, 1]) rod(v(p, 1.616, s + 1.64), v(p + k * 0.21, 1.616, s + 1.552), 0.023, oak, 5);
      flutes(p - 0.205, p + 0.209, s + d, s + 1.552, 1.603, 7, m, m);
    }
    return;
  }
  if (i === 5) return art(a, b, s, t, 3);
  desk(x, 1.38, s, 1.42, 'tailor');
  for (let j = 0; j < 5; j++) {
    const p = x - 0.459 + 0.179 * j;
    pole(p, 1.158, s + 0.762, s + 1.206, 0.067, [cream, black, terracotta, tinBlue, ochre][j], 7);
  }
}
function schoolCase(l, r, s, t) {
  // Presentation board behind the clerestory.
  const x = (l + r) * 0.5;
  mould(l + 0.337, r - 0.327, 1.614, 1.799, s + 0.08, t - 0.113, oak);
  panel(l + 0.391, r - 0.38, 1.607, s + 0.135, t - 0.173, moss);
  const upper = Math.min(t - 0.288, s + 1.27);
  for (const [p, m, q] of [
    [x - 0.713, ochre, 0.072],
    [x + 0.044, milk, 0.139],
    [x + 0.68, tinBlue, 0.04],
  ]) {
    panel(p - 0.234, p + 0.236, 1.59, upper - 0.654 - q, upper - q, m);
    rod(v(p - 0.181, 1.578, upper - 0.466 - q), v(p, 1.578, upper - 0.243 - q), 0.023, russet, 4);
    rod(v(p, 1.578, upper - 0.243 - q), v(p + 0.171, 1.578, upper - 0.427 - q), 0.023, russet, 4);
  }
  mould(l + 0.283, r - 0.284, 1.412, 1.743, s + 0.063, s + 0.156, oak);
}

function windowSeat(x, z, m) {
  mould(x - 0.639, x + 0.642, 0.877, 1.489, z, z + 0.209, oak);
  mould(x - 0.662, x + 0.659, 1.394, 1.576, z + 0.204, z + 0.62, m);
  for (const p of [x - 0.316, x + 0.316]) mould(p - 0.303, p + 0.302, 0.853, 1.379, z + 0.197, z + 0.319, m);
  mould(x + 0.238, x + 0.543, 1.194, 1.309, z + 0.318, z + 0.558, cream);
}
function windowBasket(x, m) {
  mould(x - 0.398, x + 0.402, -0.259, -0.006, 0.241, 0.466, m);
  mould(x - 0.424, x + 0.426, -0.278, -0.002, 0.448, 0.505, limestone);
  for (const p of [x - 0.195, x + 0.18]) florist(p, -0.128, 0.507, 5);
}
function mediaUnit(x, b) {
  mould(x - 0.869, x + 0.838, 0.911, 1.423, b, b + 0.345, redOak);
  pole(x, 1.126, b + 0.336, b + 0.665, 0.035, iron, 6);
  mould(x - 0.514, x + 0.517, 1.087, 1.175, b + 0.523, b + 1.133, black);
  panel(x - 0.491, x + 0.49, 1.074, b + 0.553, b + 1.104, tinBlue);
  for (const p of [x - 0.713, x + 0.702]) {
    mould(p - 0.084, p + 0.085, 1.066, 1.251, b + 0.343, b + 0.705, black);
    for (let z of [b + 0.461, b + 0.593]) rod(v(p, 1.047, z), v(p, 1.085, z), 0.054, slate, 7);
  }
}

// 372 Richmond looks across at the loading side of 401. A raised
// shutter, three windows and another raised door. The bay numbers,
// dimensions and opening heights are estimates along the City footprint.
function loading401(l,r,t,skin,roller){
  const x=(l+r)/2,a=l+.49,b=r-.49,z=roller?.968:.848,head=t-.434;
  panel(l,a,0,.112,t,skin);
  panel(b,r,0,.112,t,skin);
  panel(a,b,0,head,t,skin);
  B(a-.075,-.115,.096,b+.075,.369,z-.222,skin);
  B(a-.161,-.279,z-.226,b+.161,.431,z,cast);
  B(a-.132,-.304,z-.082,b+.127,-.201,z-.043,iron);
  chamber(a,b,z,head,0,2.219,cast,slate,skin,cast);
  curved(a-.091,b+.091,head-.119,.133,-.123,.068,.181,skin,cast,11);
  for(const u of [a+.057,b-.057]){
    B(u-.068,.071,z,u+.068,.221,head,iron);
    B(u-.044,.026,z,u+.043,.092,head,tin);
    B(u-.223,-.204,z-.593,u+.216,-.108,z-.244,black);
    for(const p of [-.166,.15])roundel(u+p,-.21,z-.419,.024,zinc,6);
  }
  if(roller){
    B(a+.133,.223,z,b-.133,.312,head,slate);
    for(let p=z+.022;p<head-.074;p+=.103)
      B(a+.112,.159,p,b-.119,.229,p+.092,zinc);
    B(a+.074,.111,head-.174,b-.078,.33,head,tin);
    B(x-.252,.109,z+.238,x+.248,.178,z+.309,iron);
  }else{
    for(const [u,w]of [[a+.103,x-.009],[x+.01,b-.109]]){
      B(u,.171,z,w,.251,z+1.043,gunmetal);
      for(let q=u+.023;q<w-.102;q+=.117)B(q,.162,z+.074,q+.107,.178,z+.986,zinc);
      panel(u,w,.214,z+1.04,head,windowGlass);
      surround(u+.026,w-.021,z+1.083,head-.029,.118,.238,iron,.044);
      B(u,.132,head-.484,w,.227,head-.425,iron);
      B((u+w)/2-.023,.144,z+1.052,(u+w)/2+.024,.229,head,iron);
    }
    B(x-.056,.117,z,x+.055,.254,head,iron);
    B(a+.813,1.237,z,b-.624,1.922,z+1.241,oak);
    B(a+.381,1.534,z+1.234,b-.981,1.975,z+1.614,cast);
    for(const p of [x-.14,x+.14])pole(p,.099,z+.843,z+1.189,.022,brass,6);
  }
}
function front401(l,r,t,skin,i){
  const a=l+.391,b=r-.391,h=t-.392,z=.922;
  // Retain the studio room behind each real light. The smaller grey
  // infills below are set into their own shallow brick returns.
  panel(l,r,0,.108,.169,skin);
  panel(l,a,0,.169,z-.405,skin);
  panel(b,r,0,.169,z-.405,skin);
  chamber(a,b,.169,z-.405,0,.191,cast,slate,skin,skin);
  panel(a+.029,b-.029,.114,.179,z-.406,zinc);
  for(let k=1;k<4;k++){
    const u=a+(b-a)*k/4;
    B(u-.02,.066,.17,u+.021,.131,z-.392,iron);
  }
  curved(a-.032,b+.032,z-.471,.117,-.039,.119,.093,skin,cast,9);
  factoryBay(l,r,z-.405,t,skin,'studio',i,'',.203,gallery401);
  for(const f of [.167,.5,.833]){
    const x=a+(b-a)*f;
    B(x-.018,.148,z,x+.019,.223,h,iron);
  }
  for(const q of [.23,.478]){
    const p=z+(h-z)*q;
    B(a,.137,p,b,.208,p+.041,iron);
  }
  B(a-.137,-.098,z-.153,b+.148,.047,z-.094,cast);
}
function lantern401(x){
  B(x-.089,-.092,2.184,x+.092,.021,2.771,iron);
  rod(v(x,-.071,2.611),v(x,-.479,2.748),.029,iron,6);
  rod(v(x,-.072,2.399),v(x,-.388,2.719),.021,iron,6);
  pole(x,-.465,2.571,2.766,.029,iron,6);
  rod(v(x,-.465,2.137),v(x,-.465,2.501),.107,daylight,6,.153);
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3,c=Math.cos(a),s=Math.sin(a);
    rod(v(x+c*.116,-.465+s*.116,2.126),v(x+c*.16,-.465+s*.16,2.512),.012,iron,4);
  }
  rod(v(x,-.465,2.488),v(x,-.465,2.608),.193,iron,6,.044);
  pole(x,-.465,2.092,2.143,.128,iron,6);
  pole(x,-.465,2.041,2.107,.039,iron,5);
}
function flag401(x,t){
  for(const z of [t-.21,t+1.747]){
    B(x-.094,-.094,z-.149,x+.097,.043,z+.146,iron);
    rod(v(x,-.074,z),v(x,-1.206,z),.028,iron,8);
  }
  // Two readable faces on the projecting panel. Number only, as the
  // street reference does not establish the smaller lettering.
  B(x-.019,-1.148,t-.198,x+.019,-.154,t+1.738,black);
  for(const sign of [-1,1]){
    const u=x+sign*.019;
    section(v(u,-.651-sign*.497),v(u,-.651+sign*.497),width=>{
      for(const [i,digit]of ['4','0','1'].entries())
        letters(digit,width*.5,-.005,t+1.318-i*.566,.485,.451,cream,1,.009);
      for(const z of [t-.154,t+1.656])B(.057,-.012,z,width-.058,.004,z+.017,cream);
    });
  }
}
