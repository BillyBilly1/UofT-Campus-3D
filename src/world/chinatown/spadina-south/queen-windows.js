import {jeans,flipBins,wallAlbums} from './queen-stock.js';
import {queenCounter} from './queen-counter.js';
import {shoesOnQueen} from './queen-footwear.js';
import {saffronDisplay} from './saffron-display.js';
import {
  B,
  v,
  quad,
  panel,
  roofPanel,
  pole,
  rod,
  letters,
  roundel,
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
import {
  bevel,
  bottles,
  booth,
  bowls,
  pennant,
  portal,
  orange,
  ruby,
  deep,
  lemon,
  sea,
  prussian,
  kiwi,
  grape,
} from './display.js';
import { desk, stool, ventilator } from './lofts.js';
import { florist, cycle, skinRack } from './fittings.js';
const salmon = paint(0xb86048, 0.0215),
  raked = paint(0xa64431, 0.0215),
  ochre = paint(0xc2874c, 0.0215),
  stone = paint(0xbea884, 0.0214),
  forest = paint(0x17463d),
  seal = paint(0x6c2228),
  sand = paint(0xbf985c, 0.0215),
  plum = paint(0x733839, 0.0215),
  haze = paint(0x70685c, 0.379);
// The signs and display arrangements are drawn from the references listed
// against the individual doors. Where only merchant and shell are known,
// the room is interpreted from its trade, not a claim about its furnishings.
const cobalt = paint(0x1155b1),
  lemonYellow = paint(0xffcc09),
  turquoise = paint(0x17add4),
  candy = paint(0xb33065),
  leather = paint(0x875236),
  sandstone = paint(0xbbaa93),
  olive = paint(0x727a57),
  heather = paint(0xb1a5a2),
  denim = paint(0x507492);
const sign = {
  'SAFFRON SPICE KITCHEN': [seal, milk, 0.41],
  CHIBAP: [iron, chalk, 0.56],
  'PIZZA KARACHI': [forest, chalk, 0.37],
  SUMAQ: [black, milk, 0.58],
  'BANH MI BOYS': [ink(), milk, 0.51],
  'NAILS QUEEN': [heather, plum, 0.38],
  POKITO: [black, milk, 0.538],
  'BORDERLINE +': [black, cream, 0.313],
  'KUPFERT & KIM': [milk, forest, 0.398],
  freshii: [milk, paint(0x709b34), 0.559],
  'FRESH BURRITO': [iron, milk, 0.416],
  'Cheffry’s': [deep, brass, 0.468],
  'LORNE’S': [deep, cream, 0.399],
  GARAGE: [black, milk, 0.513],
  'Brandy Melville': [limestone, iron, 0.383],
  'CLUB MONACO': [iron, cream, 0.365],
  lululemon: [black, milk, 0.422],
  BACKDOOR: [cobalt, milk, 0.458],
  mim: [milk, black, 0.584],
  'Downtown Fabrics': [plum, chalk, 0.326],
  EUROFAB: [candy, milk, 0.516],
  'KOPS RECORDS': [lemonYellow, milk, 0.599],
  'DUE WEST': [turquoise, black, 0.378],
  435: [haze, milk, 0.57],
  'Love Shop': [black, candy, 0.413],
  GETOUTSIDE: [iron, milk, 0.567],
};
function ink() {
  return paint(0x222127);
}
function over(x, y, t, b, m, r = 0.138) {
  pole(x, y, b, t, 0.011, iron, 5);
  bevel(x, y, b - 0.18, r, 0.237, m, 8);
  pole(x, y, b - 0.187, b - 0.169, r * 0.63, daylight, 7);
}
function tagPlate(name, l, r, z, t) {
  const [back, face, size] = sign[name],
    x = (l + r) / 2,
    w = r - l,
    h = t - z,
    mid = z + h * 0.481;
  mould(l, r, -0.176, 0.046, z, t, back);
  if (name === 'lululemon') {
    const p = x - w * 0.264;
    roundel(p, -0.197, mid, 0.294, ruby, 20);
    for (const side of [-1, 1]) {
      let prev = v(p, -0.206, mid + 0.149);
      for (let j = 1; j <= 7; j++) {
        const q = j / 7;
        const next = v(p + side * q * 0.174, -0.21, mid + 0.146 - 0.274 * Math.sin(1.911 * q));
        rod(prev, next, 0.024, milk, 5);
        prev = next;
      }
    }
    letters(name, x + w * 0.083, -0.232, mid, w * 0.525, h * 0.441, milk, 5, 0.032);
    // Left glass canopy. Cantilevered shoes close against the upper
    // door rail below the lettering, clear of the lighted sign return.
    mould(l + .226, x + .301, -.744, .021, z - .233, z - .197, glass);
    for (const u of [l + .272, x + .254]) {
      mould(u-.032,u+.032,-.769,.05,z-.27,z-.207,zinc);
      mould(u-.061,u+.061,-.089,.196,z-.465,z-.181,gunmetal);
      rod(v(u,-.654,z-.243),v(u,-.058,z-.417),.018,zinc,6);
    }
  } else if (name === 'KOPS RECORDS') {
    letters('KOPS', x + w * 0.124, -0.261, mid, w * 0.485, h * 0.723, cream, 0, 0.085);
    letters('RECORDS', x - w * 0.223, -0.257, mid, w * 0.177, h * 0.246, black, 1, 0.036);
    for (let p of [l + 0.087, r - 0.087]) mould(p - 0.084, p + 0.084, -0.131, 0.097, 0.113, z, back);
  } else if (name === '435') {
    letters(name, x, -0.252, mid, 1.351, 0.464, milk, 4, 0.072);
    for (const h of [z + 0.025, t - 0.068]) mould(l, r, -0.201, -0.093, h, h + 0.032, brass);
  } else if (name === 'Love Shop') {
    letters(name, x, -0.237, mid, 3.276, 0.427, candy, 1, 0.061);
    for (const p of [l + 0.842, r - 0.747]) {
      roundel(p - 0.086, -0.19, mid + 0.069, 0.122, candy);
      roundel(p + 0.086, -0.19, mid + 0.069, 0.122, candy);
      quad(
        v(p - 0.194, -0.197, mid + 0.021),
        v(p, -0.197, mid - 0.202),
        v(p + 0.194, -0.197, mid + 0.021),
        v(p, -0.197, mid + 0.099),
        candy,
      );
    }
  } else if (name === 'GETOUTSIDE') {
    letters('get', x - w * 0.254, -0.237, mid, w * 0.229, h * 0.623, turquoise, 5, 0.057);
    letters('outside', x + w * 0.101, -0.232, mid, w * 0.461, h * 0.58, milk, 5, 0.051);
    for (let p = 0; p < 4; p++) roundel(x + w * 0.365 + 0.092 * p, -0.234, mid + 0.146, 0.034, milk, 8);
  } else if (name === 'BANH MI BOYS') {
    for (const p of [x - 0.398 * w, x + 0.398 * w]) {
      for (let n = 0; n < 5; n++) {
        const star = (j) =>
          v(p + 0.215 * Math.sin(j * Math.PI * 0.4), -0.237, mid + 0.205 * Math.cos(j * Math.PI * 0.4));
        rod(star(n), star(n + 2), 0.032, ruby, 5);
      }
    }
    letters(name, x, -0.232, mid, w * 0.691, 0.463, face, 1, 0.063);
    mould(l, r, -0.185, 0.04, z, z + 0.046, ruby);
  } else if (name === 'EUROFAB') {
    const p = x - w * 0.331;
    for (let n = 0; n < 4; n++) {
      const a = 0.151 * (n === 0 ? 1 : n === 2 ? -1 : 0),
        b = 0.151 * (n === 1 ? 1 : n === 3 ? -1 : 0);
      quad(
        v(p + a - 0.089, -0.213, mid + b),
        v(p + a, -0.213, mid + b - 0.113),
        v(p + a + 0.089, -0.213, mid + b),
        v(p + a, -0.213, mid + b + 0.113),
        milk,
      );
    }
    letters(name, x + w * 0.064, -0.247, mid, w * 0.539, 0.373, milk, 1, 0.071);
    for (let j = 0; j < 3; j++) mould(l, r, -0.271, -0.083, t - 0.068 + j * 0.079, t - 0.027 + j * 0.079, tin);
  } else if (name === 'SUMAQ') {
    letters(name, x + 0.113, -0.241, mid, w * 0.481, h * 0.63, face, 1, 0.067);
    const p = x - 0.32 * w;
    roundel(p, -0.195, mid, 0.271, milk, 21);
    roundel(p, -0.203, mid, 0.242, ruby, 21);
    letters('S', p, -0.212, mid, 0.284, 0.305, milk, 0, 0.025);
    for (let j = 0; j < 3; j++)
      rod(
        v(x + 0.221 * w + j * 0.097, -0.252, mid + 0.197),
        v(x + 0.217 * w + j * 0.137, -0.252, mid + 0.361),
        0.024,
        ruby,
        5,
      );
  } else if (name === 'POKITO') {
    letters(name, x, -0.256, mid + 0.098, w * 0.578, h * 0.493, face, 0, 0.078);
    letters('POKE BOWLS & BURRITOS', x, -0.211, z + 0.193, w * 0.722, 0.104, milk);
  } else if (name === 'LORNE’S') {
    letters(name, x - 0.074, -0.246, mid + 0.077, w * 0.466, h * 0.446, milk, 4, 0.057);
    letters('COATS', x, -0.229, z + 0.143, w * 0.263, 0.127, milk, 4, 0.046);
  } else {
    const width = w * (name === 'mim' ? 0.242 : name === 'CLUB MONACO' ? 0.517 : name === 'freshii' ? 0.395 : 0.756);
    letters(
      name,
      x,
      -0.233,
      mid,
      width,
      h * size,
      face,
      name === 'Brandy Melville' || name === 'CLUB MONACO' ? 4 : 1,
      0.05,
    );
    if (name === 'PIZZA KARACHI') mould(l, r, -0.19, 0.004, z, z + 0.108, ruby);
    if (name === 'DUE WEST') {
      for (let p = l + 0.099; p < r - 0.144; p += 0.733) {
        const a = v(p, -0.194, t - 0.073),
          b = v(p + 0.366, -0.416, t + 0.17),
          c = v(p + 0.731, -0.194, t - 0.073);
        quad(a, b, c, c, turquoise);
        rod(a, b, 0.018, zinc, 5);
        rod(b, c, 0.018, zinc, 5);
      }
    }
    if (name === 'BACKDOOR')
      for (let i = 0; i < 5; i++) {
        const p = l + 0.127 + 0.134 * i;
        rod(v(p, -0.225, z + 0.083), v(p + 0.212, -0.241, t - 0.114), 0.047, i === 2 ? lemon : cream, 5);
      }
    if (name === 'FRESH BURRITO') roundel(l + .471, -.242, mid, .186, kiwi, 17);
    if (name === 'KUPFERT & KIM') flutes(l + 0.025, l + w * 0.117, z, t, -0.209, 7, redOak, oak);
  }
}
function oven(x, y, m) {
  const a = x - 0.564,
    b = x + 0.562;
  B(a, y, 0.168, b, y + 0.819, 1.947, m);
  for (const z of [0.498, 1.061]) {
    B(a - 0.019, y - 0.133, z, b + 0.023, y + 0.047, z + 0.471, tin);
    panel(a + 0.04, b - 0.049, y - 0.151, z + 0.067, z + 0.317, iron);
    panel(a + 0.088, b - 0.082, y - 0.165, z + 0.122, z + 0.188, orange);
    rod(v(a + 0.093, y - 0.222, z + 0.396), v(b - 0.086, y - 0.222, z + 0.395), 0.029, zinc, 6);
  }
  for (let p = -2; p < 3; p++) roundel(x + 0.19 * p, y - 0.023, 1.773, 0.052, p === -2 ? ruby : iron, 9);
}
function restaurant(name, l, r, t, first) {
  const x = (l + r) / 2,
    w = r - l;
  if (w < 0.707) {
    B(l + 0.023, 0.531, 0.153, r - 0.024, 1.042, 0.682, oak);
    florist(x, 0.759, 0.684, 5);
    return;
  }
  if (name === 'SAFFRON SPICE KITCHEN') {
    saffronDisplay(l,r,t,first);
  } else if (name === 'CHIBAP') {
    if (first && w > 1.2) oven(x, 1.416, black);
    else {
      mould(l, r, 1.787, 2.041, 0.159, t - 0.08, lemon);
      roundel(x, 1.767, 1.821, 0.413, ruby, 23);
      letters('CHIBAP', x, 1.741, 1.833, 0.692, 0.122, milk);
      B(l + 0.021, 0.823, 0.158, r - 0.016, 1.585, 0.948, black);
      mould(l, r, 0.756, 1.581, 0.946, 1.014, oak);
      for (let j = 0; j < 3; j++) bowls(x - 0.173, 1.078, 1.015 + j * 0.122, 2, milk);
    }
  } else if (name === 'PIZZA KARACHI') {
    if (!first && w > 1.3) oven(x, 1.991, zinc);
    else if(first&&w>1.439){
      mould(l+.061,r-.137,2.716,3.164,.149,2.676,forest);
      mould(l+.087,r-.153,1.981,2.85,.147,1.207,redOak);
      mould(l+.061,r-.12,1.959,2.937,1.197,1.273,tin);
      for(const [j,m] of [slate,cream,oak,cream,forest].entries()){
        const z=1.271+j*.069,p=x+.171-.023*j;
        B(p-.281,2.074,z,p+.237,2.572,z+.071,m);
      }
      const u=l+.383;
      pole(u,2.369,1.269,1.697,.045,iron,6);
      B(u-.202,2.232,1.503,u+.211,2.388,1.881,iron);
      panel(u-.174,u+.174,2.227,1.542,1.835,denim);
      for(const p of [l+.176,r-.346]){
        pole(p,2.698,1.274,2.287,.029,brass,6);
      }
      B(l+.11,2.245,2.244,r-.231,2.771,2.312,oak);
      B(l+.178,2.272,2.219,r-.288,2.391,2.249,daylight);
    }
    B(l + 0.05, 0.696, 0.157, r - 0.047, 1.314, 0.964, forest);
    for (const z of [0.958,1.337]) {
      mould(l,r,.597,1.46,z,z+.046,tin);
      // Offset the upper shelf and leave a bay for boxes at pickup.
      const hot=z>1, n=hot?2:3;
      for(let j=0;j<n;j++){
        const p=l+w*(j+.5)/n, h=z+.046;
        if(!first&&hot&&j===1){
          for(let k=0;k<3;k++){
            const d=h+.071*k;
            mould(p-.21,.21+p,.748,1.173,d,d+.071,oak);
            panel(p-.163,p+.159,.744,d+.018,d+.039,forest);
          }
          continue;
        }
        const radius=hot?.276:j===1?.219:.242;
        pole(p,.986,h,h+.028,radius+.024,slate,13);
        pole(p,.986,h+.026,h+.062,radius,orange,13);
        const topping=first?(hot?ruby:olive):(j===0?cream:leather);
        for(const d of [-.084,.089])pole(p+d,.885,h+.061,h+.087,.043,topping,6);
      }
    }
    panel(l, r, 0.626, 1.021, 1.683, glass);
    mould(l, r, 0.571, 1.342, 1.679, 1.728, zinc);
  } else if (name === 'SUMAQ') {
    if(first){
      mould(l,r,2.703,3.422,.146,1.116,zinc);
      mould(l,r,2.498,3.417,2.183,t,iron);
      mould(l+.05,r-.051,2.476,2.657,2.15,2.216,daylight);
      for(let p=l+.128;p<r-.116;p+=.113)mould(p,p+.046,2.747,3.153,1.106,1.202,slate);
      for(const p of [l+.09,r-.089])mould(p-.024,p+.026,2.72,2.812,1.115,2.189,tin);
    }else{
      for(const p of [l+.117,r-.122])mould(p-.078,p+.079,1.348,2.211,.147,t,redOak);
      mould(l+.191,r-.202,1.081,1.287,2.201,2.267,daylight);
      for(const p of [l+.237,r-.232])mould(p-.027,p+.026,1.146,1.212,2.262,t,iron);
    }
    if (first || w < 1.81) {
      B(l + 0.066, 1.194, 0.142, r - 0.063, 1.876, 1.037, slate);
      mould(l, r, 1.051, 1.978, 1.013, 1.082, tin);
      for (let p = l + 0.263; p < r - 0.186; p += 0.443) {
        B(p - 0.165, 1.271, 1.087, p + 0.154, 1.671, 1.156, zinc);
        B(p - 0.136, 1.283, 1.156, p + 0.131, 1.623, 1.192, moss);
      }
      over(x, 1.232, t, 2.289, iron, 0.249);
    } else {
      mould(l, r, 1.866, 2.415, 0.146, t - 0.072, black);
      for (const [d, m] of [
        [-0.398, ochre],
        [0.398, leather],
      ]) {
        const p = x + d;
        for (let k = -2; k <= 2; k++)
          mould(p - 0.053 + k * 0.13, p + 0.053 + k * 0.13, 1.71, 1.835, 0.911, 2.142, orange);
        pole(p, 1.266, 0.756, 2.329, 0.031, tin, 6);
        for (let j = 0; j < 6; j++)
          rod(
            v(p, 1.266, 0.961 + j * 0.179),
            v(p, 1.266, 1.146 + j * 0.179),
            0.18 + j * 0.021,
            j === 2 ? redOak : m,
            9,
            0.201 + j * 0.021,
          );
      }
      mould(l,r,.974,1.739,.146,.921,zinc);
      mould(l+.172,x-.804,.881,1.521,.921,.973,oak);
      mould(l+.31,x-.927,.962,1.182,.973,1.071,cream);
      for (const u of [x-.398,x+.398]){
        pole(u,1.266,.921,.972,.317,tin,10);
        pole(u,1.266,.969,1.004,.241,redOak,10);
      }
      for(const p of [l+.221,x,r-.227])mould(p-.021,p+.021,.952,.986,.222,.857,iron);
      for(const d of [.147,.369,.57])pole(r-.306,1.003+d,.921,1.208,.081,d<.3?ruby:milk,7);
      mould(l+.063,r-.076,.938,1.062,.879,.928,iron);
      mould(l, r, 0.761, 1.922, 2.242, 2.483, tin);
    }
  } else if (name === 'BANH MI BOYS') {
    if(!first) return queenCounter(name,l,r,t,first);
    booth(x, 1.637, 0.148, w - 0.082, ruby, black);
    mould(l+.083,r-.097,2.717,2.891,1.361,1.902,black);
    mould(l+.046,r-.054,2.478,2.981,1.344,1.409,tin);
    for (const u of [l+.347,l+.818,r-.497]){
      mould(u-.142,u+.143,2.503,2.753,1.409,1.567,cream);
      mould(u-.15,u+.148,2.481,2.718,1.562,1.586,u<x?seal:oak);
    }
    mould(l,r,2.834,3.257,.148,t,redOak);
    mould(l+.037,r-.035,2.697,2.901,2.211,2.27,daylight);
    for (let p = l + 0.359; p < r - 0.193; p += 1.055) {
      pole(p, 1.164, 0.152, 0.942, 0.049, iron, 6);
      B(p - 0.321, 0.849, 0.921, p + 0.327, 1.46, 0.972, milk);
      over(p, 1.095, t, 2.277, ruby, 0.184);
      if(p<x)bottles(p-.212,p+.09,1.331,.978,2,[ruby,lemon]);
      else {
        mould(p-.196,p+.226,.968,1.267,.972,.996,redOak);
        rod(v(p-.137,1.102,1.057),v(p+.137,1.102,1.057),.071,ochre,8);
        mould(p-.152,p+.158,1.033,1.097,1.041,1.068,olive);
      }
    }
  } else if (name === 'KUPFERT & KIM' && w > 2.071) {
    const service = l + Math.min(2.963, w * 0.414);
    mould(l, r, 3.113, 3.522, 0.168, t - 0.034, cream);
    flutes(l, service, 0.179, t - 0.164, 3.009, 16, oak, limestone);
    mould(l + 0.131, service, 1.47, 2.227, 0.164, 1.024, forest);
    mould(l + 0.101, service + 0.047, 1.411, 2.261, 1.018, 1.095, milk);
    for (let j = 0; j < 3; j++) bowls(l + 0.343, 1.727, 1.096 + j * 0.131, 1, cream);
    if (service - l > 1.721) {
      mould(service - 0.728, service - 0.158, 1.669, 1.799, 1.099, 1.462, iron);
      panel(service - 0.703, service - 0.187, 1.66, 1.126, 1.419, deep);
    }
    over((service + l) / 2, 1.85, t, t - 0.512, brass, 0.174);
    const h = (r - service) * 0.5;
    if (h > 1.157) {
      // Kitchen pass through the timber screen, with a raised rail and trays.
      mould(l+.165,service-.084,2.89,3.114,1.217,2.044,iron);
      mould(l+.157,service-.071,2.592,3.008,1.191,1.254,oak);
      mould(l+.157,service-.071,2.817,3.109,2.039,2.093,daylight);
      for(const u of [l+.482,l+.942,service-.359])bowls(u,2.722,1.254,1,cream);
      mould(service+.071,service+.143,1.594,3.277,.166,1.712,oak);
      mould(service+.027,service+.193,1.554,3.281,1.711,1.765,forest);
      booth(service + h, 2.243, 0.17, 2 * h - 0.572, olive, oak);
      for (const p of [service + h * 0.539, service + h * 1.402]) {
        pole(p, 1.923, 0.17, 0.896, 0.047, iron, 6);
        pole(p, 1.923, 0.886, 0.963, 0.427, oak, 12);
        stool(p, 1.187, 0.158, redOak);
        bowls(p, 1.941, 0.965, 1, milk);
        over(p, 1.921, t, t - 0.711, cream, 0.226);
      }
      letters('KUPFERT & KIM', service + h, 3.029, 1.992, 2 * h - 0.673, 0.237, forest);
    } else {
      florist(service + h, 1.061, 0.168, 6, true);
    }
  } else if (name === 'POKITO' || name === 'KUPFERT & KIM') {
    const food = name === 'POKITO';
    if(food && first){
      stool(x,1.451,.146,orange);
      mould(l,r,.512,1.033,.878,.946,milk);
      for(const p of [l+.021,r-.021])B(p-.022,.659,.146,p+.021,.897,.882,oak);
      over(x,.826,t,2.127,tin,.146);
      return;
    }
    if(food){
      mould(l+.02,r-.021,2.643,3.471,.144,1.086,tin);
      mould(l+.02,r-.021,2.743,3.42,2.096,t,slate);
      mould(l+.106,r-.108,2.629,2.791,2.068,2.112,daylight);
      for(const p of [l+.374,r-.447])over(p,1.017,t,2.213,brass,.151);
      for(const p of [l+.184,l+.593,l+.984]){
        B(p-.147,2.817,1.086,p+.147,3.106,1.329,p===l+.184?sea:orange);
        B(p-.153,2.808,1.31,p+.155,3.11,1.35,cream);
      }
      mould(r-.766,r-.192,1.243,1.582,1.021,1.562,black);
      panel(r-.721,r-.23,1.237,1.127,1.53,deep);
    }
    if(food) mould(l,l+.273,1.911,2.141,.144,t,black);
    else mould(l,r,1.911,2.141,.177,t-.116,cream);
    if (!food) flutes(l, r, 0.171, t - 0.189, 1.884, Math.ceil(w / 0.199), oak, cream);
    if (first && w > 1.073) {
      for (let p = l + 0.34; p < r - 0.211; p += 0.975) {
        stool(p, 1.283, 0.166, food ? orange : moss);
        over(p, 0.864, t, 2.193, food ? tin : lemon, 0.157);
      }
      mould(l, r, 0.424, 0.982, 0.873, 0.951, food ? milk : oak);
    } else {
      mould(l, r, 0.981, 1.654, 0.186, 0.934, food ? turquoise : cream);
      mould(l, r, 0.893, 1.744, 0.928, 1.032, food ? milk : oak);
      for (let p = l + 0.198; p < r - (food?.85:.126); p += 0.421) bowls(p, 1.154, 1.036, 1, food ? milk : forest);
      if (!food) for (let p = l + 0.253; p < r - 0.209; p += 0.706) florist(p, 1.519, 1.062, 6);
      else bottles(l + 0.14, r - 0.811, 1.614, 1.036, 5, [orange, lemon, sea]);
    }
  } else if (name === 'freshii') {
    if (first && w > 1.11) {
      const stop = l + Math.min(1.526, w - 0.139);
      mould(l + 0.024, stop, 1.543, 2.337, 0.178, 2.279, iron);
      for (let j = 0; j < 3; j++) {
        const z = 0.562 + j * 0.529;
        mould(l + 0.037, stop - 0.053, 1.079, 1.628, z, z + 0.051, cream);
        if (j === 1) {
          bowls(l + 0.279, 1.325, z + 0.053, 2, cream);
        } else if(j===2){
          for(const [f,h,m] of [[.14,.348,sea],[.318,.346,kiwi],[.599,.221,orange],[.772,.176,lemon]]){
            const u=l+f*(stop-l);
            pole(u,1.319,z+.051,z+h,h<.25?.089:.061,m,8);
            pole(u,1.319,z+h-.002,z+h+.043,h<.25?.091:.041,milk,8);
          }
        } else bottles(l + 0.203, stop - 0.181, 1.302, z + 0.053, 6, [sea, orange, kiwi, lemon]);
      }
      surround(l + 0.067, stop - 0.069, 0.412, 2.211, 1.015, 1.149, tin, 0.043);
      panel(l + 0.069, stop - 0.069, 1.047, 0.411, 2.202, glass);
      if (r - stop > 2.446) {
        const p = stop + 1.843,
          q = r - 0.19;
        mould(stop, r, 2.936, 3.324, 0.163, t - 0.153, milk);
        mould(stop + 0.073, p, 1.128, 1.793, 0.179, 1.144, kiwi);
        mould(stop + 0.039, p + 0.048, 1.047, 1.853, 1.116, 1.213, cream);
        mould(stop + 0.397, p - 0.546, 1.44, 1.546, 1.209, 1.619, black);
        panel(stop + 0.425, p - 0.582, 1.43, 1.259, 1.584, denim);
        for (const u of [stop + 0.221, stop + 0.355]) pole(u, 1.163, 1.212, 1.437, 0.057, milk, 8);
        over((stop + p) / 2, 1.36, t, 2.219, kiwi, 0.227);
        letters('freshii', (stop + r) / 2, 2.869, 2.13, Math.min(w * 0.44, 3.128), 0.421, kiwi, 5);
        if (q - p > 1.412) {
          mould(p+.026,q-.142,2.724,2.956,.178,1.328,olive);
          mould(p+.011,q-.136,2.658,2.956,1.319,1.385,oak);
          for(const u of [p+.715,q-1.472])over(u,1.774,t,2.131,milk,.132);
          mould(stop+.123,p-.146,2.779,2.958,1.503,1.891,forest);
          for(const u of [stop+.243,stop+.628,stop+1.013])panel(u,u+.286,2.762,1.588,1.823,cream);
          booth((p + q) / 2, 1.973, 0.164, q - p - 0.087, olive, iron);
          for (let i = p + 0.562; i < q - 0.259; i += 1.81) {
            pole(i, 1.55, 0.153, 0.783, 0.056, gunmetal, 6);
            B(i - 0.383, 1.197, 0.788, i + 0.368, 1.913, 0.867, oak);
            bowls(i, 1.566, 0.869, 1, kiwi);
            stool(i, 0.91, 0.176, black);
          }
          florist(q - 0.169, 2.423, 0.177, 9, true);
        }
      }
    } else {
      mould(l, r, 1.795, 2.091, 0.159, t - 0.128, kiwi);
      letters('freshii', x, 1.719, 1.857, w * 0.612, 0.474, milk, 5, 0.058);
      mould(l, r, 0.946, 1.565, 0.24, 1.073, cream);
      for (let p = l + 0.317; p < r - 0.211; p += 0.726) {
        stool(p, 0.59, 0.156, oak);
        bowls(p, 1.118, 1.077, 1, kiwi);
      }
    }
  } else if (name === 'FRESH BURRITO') {
    mould(l, r, 1.52, 1.989, 0.151, t - 0.016, orange);
    for (let p = l + 0.135; p < l+w*.312; p += 0.281) mould(p - 0.068, p + 0.061, 1.47, 1.534, 0.22, t - 0.101, ruby);
    if(w>1.853){
      const u=l+w*.324;
      B(u,1.452,1.13,r-.081,1.538,t-.127,gunmetal);
      B(u+.047,1.319,1.661,r-.118,1.471,1.734,tin);
      B(u+.051,1.301,2.277,r-.146,1.48,2.368,iron);
      B(u+.092,1.31,2.253,r-.192,1.359,2.282,daylight);
      for(let p=u+.141;p<r-.215;p+=.32){
        pole(p,1.383,1.731,1.941,.077,p<u+.625?cream:olive,8);
        pole(p,1.383,1.936,1.982,.08,tin,8);
      }
    }
    mould(l, r, 0.879, 1.477, 0.182, 0.932, slate);
    mould(l, r, 0.829, 1.617, 0.927, 1.012, tin);
    mould(l+.053,l+.758,.862,1.522,1.012,1.117,oak);
    mould(l+.237,l+.417,1.164,1.271,1.112,1.424,iron);
    mould(l+.136,l+.63,1.059,1.166,1.284,1.653,black);
    panel(l+.181,l+.589,1.052,1.324,1.606,tinBlue);
    let p=l+.828;
    for(const [size,m] of [[.513,olive],[.41,ruby],[.334,leather],[.453,cream],[.401,ochre],[.532,kiwi]]){
      if(p+size>r)break;
      mould(p,p+size-.032,.926,1.416,1.012,1.106,tin);
      mould(p+.036,p+size-.074,.958,1.371,1.105,1.128,m);
      rod(v(p+.09,1.306,1.12),v(p+.141,1.436,1.277),.014,zinc,4);
      p+=size;
    }
    for(const x of [l+.773,r-.036])mould(x-.022,x+.022,.814,.902,1.007,1.526,zinc);
    mould(l+.739,r-.012,.794,.927,1.486,1.531,black);
    panel(l+.769, r-.029, 0.841, 1.012, 1.491, glass);
    for (let p = l + 0.303; p < r - 0.159; p += 1.314) over(p, 0.969, t, 2.318, lemon, 0.175);
  } else if (name === 'Cheffry’s') {
    if (first) {
      const bar = l + Math.min(w - 0.12, 3.563);
      mould(l, r, 3.13, 3.464, 0.172, t - 0.077, deep);
      mould(l + 0.079, bar, 1.174, 1.93, 0.174, 1.071, redOak);
      mould(l + 0.018, bar + 0.069, 1.117, 2.003, 1.048, 1.143, limestone);
      flutes(l + 0.122, bar - 0.117, 0.263, 1.029, 1.142, 19, leather, brass);
      for (const p of [l + 0.517, l + 1.42, bar - 0.546]) if (p < bar - 0.169) stool(p, 0.691, 0.157, black);
      for (let j = 0; j < 2; j++) {
        const z = 1.254 + j * 0.61;
        mould(l + 0.137, bar - 0.237, 2.533, 2.873, z, z + 0.066, brass);
        bottles(
          l + 0.277,
          bar - 0.427,
          2.636,
          z + 0.071,
          j ? 5 : 8,
          j ? [cream, leather, black] : [forest, plum, oak, cream],
          true,
        );
      }
      for (const d of [0.15, 0.48]) {
        const p = bar - 0.847 + d;
        pole(p, 1.551, 1.144, 1.643, 0.051, brass, 7);
        rod(v(p, 1.551, 1.628), v(p, 1.408, 1.628), 0.043, brass, 7);
      }
      if (r - bar > 1.729) {
        roundel((bar + r) / 2, 2.962, 1.873, 0.616, brass, 23);
        roundel((bar + r) / 2, 2.931, 1.873, 0.558, seal, 23);
        letters('C', (bar + r) / 2, 2.904, 1.873, 0.479, 0.608, brass, 4, 0.024);
        booth((bar + r) / 2, 1.949, 0.156, r - bar - 0.411, plum, leather);
        for (let p = bar + 0.72; p < r - 0.422; p += 1.68) {
          pole(p, 1.487, 0.167, 0.891, 0.066, brass, 6);
          pole(p, 1.487, 0.871, 0.962, 0.461, cream, 11);
          bowls(p, 1.508, 0.966, 1, chalk);
          over(p, 1.46, t, 2.18, brass, 0.214);
        }
      }
    } else {
      mould(l+.108,r-.186,2.789,3.052,.179,1.382,redOak);
      mould(l+.096,r-.163,2.696,3.073,1.366,1.436,brass);
      for(const u of [l+.947,r-1.231]){
        mould(u-.441,u+.441,2.934,3.043,1.659,2.719,oak);
        panel(u-.387,u+.384,2.92,1.712,2.667,haze);
      }
      for (const [p,tea] of [[l+.628,true],[x-.197,false],[r-.926,true]]) {
        pole(p, 1.155, 0.137, 0.894, 0.047, brass, 7);
        pole(p, 1.155, 0.889, 0.989, 0.449, cream, 13);
        stool(p, 1.679, 0.176, deep);
        if(tea) bowls(p-.063,1.166,.992,1,milk);
        else for(const d of [-.097,.089]){
          const h=d<0?1.171:1.216;
          pole(p+d,1.263,.989,h,.068,d<0?forest:cream,7);
          rod(v(p+d,1.263,h-.003),v(p+d,1.263,h+.058),.068,d<0?forest:cream,7,.023);
          pole(p+d,1.263,h+.056,h+.114,.024,brass,6);
          panel(p+d-.041,p+d+.041,1.194,1.042,1.127,d<0?cream:forest);
        }
        over(p, 1.113, t, 2.236, brass, 0.175);
      }
    }
  }
}
const moss = paint(0x4c7743);
function folded(l, r, y, b, rows, colours) {
  for (let j = 0; j < rows; j++) {
    const z = b + 0.422 * j;
    mould(l, r, y, y + 0.518, z, z + 0.046, oak);
    for (let x = l + 0.237; x < r - 0.112; x += 0.521) {
      const step=Math.round((x-l-.237)/.521);
      const count=[2,4,1,3,4][(step+j)%5];
      for (let f = 0; f < count; f++) {
        const u = z + 0.046 + 0.068 * f;
        const inset=[0,.017,.009,.032][f];
        B(x - .184+inset, y + .049+inset, u, x + .201-inset*.541, y + .468-inset*.351, u + .068, colours[(f+j+step)%colours.length]);
        if(f===count-1)panel(x-.054,x+.017,y+.046+inset,u+.008,u+.047,milk);
      }
    }
  }
}
function denimLegs(p, y, z, m, width) {
  for (const s of [-1, 1]) {
    const u = p + width * 0.235 * s;
    B(u - width * 0.221, y, z, u + width * 0.221, y + 0.114, z + 0.853, m);
    panel(u - width * 0.221, u + width * 0.221, y - 0.006, z + 0.018, z + 0.041, heather);
  }
  B(p - width * 0.494, y - 0.014, z + 0.821, p + width * 0.494, y + 0.131, z + 1.082, m);
  mould(p - width * 0.494, p + width * 0.494, y - 0.028, y + 0.139, z + 1.067, z + 1.112, leather);
  roundel(p, y - 0.039, z + 1.084, 0.041, brass, 7);
}
function shoes(l, r, z, m, pair) {
  const x = (l + r) / 2;
  for (const s of pair ? [-0.133, 0.133] : [0]) {
    const p = x + s;
    B(p - 0.101, 0.522, z, p + 0.101, 0.939, z + 0.053, milk);
    B(p - 0.099, 0.677, z + 0.052, p + 0.098, 0.926, z + 0.191, m);
    B(p - 0.098, 0.532, z + 0.053, p + 0.097, 0.691, z + 0.116, m);
    for (let j = 0; j < 3; j++)
      rod(
        v(p - 0.069, 0.659 + 0.052 * j, z + 0.128 + j * 0.027),
        v(p + 0.072, 0.669 + 0.052 * j, z + 0.128 + j * 0.027),
        0.012,
        chalk,
        4,
      );
  }
}
function merchandise(name, l, r, t, first) {
  if (r - l < 0.172) return;
  const x = (l + r) / 2,
    w = r - l;
  if (w < 0.531) {
    for (let j = 0; j < 3; j++)
      mould(l, r, 0.568, 0.947, 0.724 + j * 0.521, 0.779 + j * 0.521, name === 'EUROFAB' ? candy : brass);
    return;
  }
  if (name === '435') {
    if (first) {
      mould(l, r, 2.036, 2.449, 0.177, t - 0.04, oak);
      for (let j = 0; j < 6; j++)
        for (let k = 0; k < 4; k++) {
          const a = l + 0.046 + ((w - 0.088) * k) / 4,
            b = a + (w - 0.088) / 4 - 0.012,
            z = 0.574 + 0.228 * j;
          B(a, 1.901, z, b, 2.065, z + 0.219, zinc);
          panel(a + 0.069, b - 0.063, 1.893, z + 0.141, z + 0.16, iron);
          roundel(b - 0.052, 1.889, z + 0.071, 0.021, brass, 7);
        }
      mould(l + 0.038, r - 0.096, 1.746, 2.176, 0.459, 0.542, cream);
      mould(l + 0.136, r - 0.158, 0.718, 1.203, 0.145, 0.486, seal);
      mould(l + 0.122, r - 0.147, 0.696, 1.224, 0.481, 0.571, leather);
      for(const [f,m] of [[.213,deep],[.443,leather]]){
        const p=l+w*f;
        mould(p-.254,p+.253,1.112,1.249,.562,.936,m);
        mould(p-.278,p+.271,.732,1.157,.57,.641,m);
      }
      const u=r-w*.211;
      B(u-.278,.769,.57,u+.267,1.19,.962,oak);
      B(u-.301,.722,.947,u+.286,1.216,1.01,cream);
      pole(u,1.021,1.008,1.572,.023,brass,7);
      rod(v(u,1.021,1.456),v(u,1.021,1.691),.194,daylight,9,.107);
      B(l+.083,1.777,1.956,r-.074,2.082,2.063,oak);
      B(l+.147,1.751,1.927,r-.129,1.847,1.962,daylight);
      panel(l+.084,r-.074,2.031,2.088,t-.112,deep);
    } else {
      B(l, 1.491, 0.147, r - 0.375, 2.068, 1.064, oak);
      flutes(l + 0.029, r - 0.408, 0.239, 0.988, 1.464, 19, redOak, leather);
      mould(l - 0.013, r - 0.346, 1.431, 2.132, 1.036, 1.115, milk);
      pole(x - 0.199, 1.91, 1.114, 1.362, 0.046, iron, 6);
      mould(x - 0.476, x + 0.102, 1.842, 1.967, 1.324, 1.679, iron);
      mould(l + 0.102, l + 0.411, 1.596, 1.791, 1.122, 1.166, cream);
      florist(r - 0.251, 1.783, 0.151, 8, true);
      mould(l+.032,r-.044,2.72,2.908,.164,t,oak);
      mould(l+.224,x+.186,2.608,2.764,.191,2.461,slate);
      panel(l+.302,x+.109,2.605,.257,2.39,haze);
      B(x-.086,2.537,.954,x-.04,2.649,1.294,brass);
      for(let j=0;j<4;j++)B(x+.328,2.507,.722+j*.36,r-.23,2.79,.771+j*.36,j===3?daylight:cream);
      mould(x+.366,r-.401,2.531,2.761,.772,1.007,leather);
      panel(x-.422,x+.057,1.837,1.371,1.616,haze);
      B(l+.187,1.532,1.167,l+.353,1.742,1.372,leather);
      for (const p of [l + 0.411, x + 0.147, r - 0.372]) over(p, 1.026, t, 2.483, brass, 0.162);
    }
  } else if (name === 'Love Shop') {
    // A backlit privacy screen with a narrow glazed sill and a separate neon motif.
    mould(l, r, 1.366, 1.618, 0.179, t - 0.122, plum);
    for (let p = l + 0.099; p < r - 0.026; p += 0.237)
      mould(p - 0.031, p + 0.026, 1.286, 1.451, 0.343, t - 0.191, seal);
    const pinkTube = paint(0xff6391, -1.495);
    const line = (i) => {
      const q = (i * Math.PI) / 16;
      return v(
        x + Math.pow(Math.sin(q), 3) * Math.min(0.624, w * 0.361),
        0.604,
        1.613 + 0.041 * (13 * Math.cos(q) - 5 * Math.cos(2 * q) - 2 * Math.cos(3 * q) - Math.cos(4 * q)),
      );
    };
    for (let i = 0; i < 32; i++) rod(line(i), line(i + 1), 0.018, pinkTube, 6);
    for (const p of [x - 0.235, x + 0.235]) pole(p, 0.625, 2.013, t - 0.066, 0.009, zinc, 5);
    for (let j = 0; j < (first ? 2 : 4); j++) {
      const p = l + 0.299 + j * 0.641,
        z = 0.443 + 0.208 * (j % 2);
      if (p + 0.191 >= r) continue;
      B(p - 0.239, 0.496, 0.148, p + 0.227, 1.154, z, black);
      B(p - 0.193, 0.533, z, p + 0.181, 0.972, z + 0.189, j % 2 ? cream : candy);
      B(p - 0.019, 0.521, z, p + 0.013, 1.002, z + 0.196, brass);
      for (const u of [-1, 1]) rod(v(p, 0.725, z + 0.189), v(p + 0.086 * u, 0.716, z + 0.242), 0.028, brass, 5);
    }
  } else if (name === 'EUROFAB') {
    const n = Math.max(1, Math.floor(w / 0.922));
    mould(l, r, 0.467, 1.291, 0.143, 0.694, cream);
    for (let i = 0; i < n; i++) {
      const a = l + (w * i) / n,
        b = l + (w * (i + 1)) / n,
        p = (a + b) / 2;
      if (first || i > 1) {
        const col = i === 1 ? candy : i === 0 ? cream : leather;
        if(i===2||first){
          const h=first?1.394:1.938;
          for(const d of [-.167,.146]){
            pole(p+d,.827,.694,h+(d<0?.216:0),.123,d<0?olive:cream,9);
            pole(p+d,.827,h+(d<0?.216:0),h+(d<0?.284:.062),.05,oak,7);
          }
          continue;
        }
        const swatch = (j) => v(a + 0.05 + (b - a - 0.107) * j, 0.542, 0.693);
        const up = (j) => v(a + 0.05 + (b - a - 0.107) * j, 1.48, 2.274);
        rod(up(0),up(1),.093,col,10);
        for(const u of [.062,.932])pole(a+u*(b-a),1.48,.167,2.274,.021,tin,5);
        quad(swatch(0), swatch(1), up(1), up(0), col);
        for (let d of [0.133, 0.21, 0.827]) rod(swatch(d), up(d), 0.019, d > 0.2 ? heather : cream, 4);
      } else {
        B(p - 0.31, 0.576, 0.704, p + 0.299, 1.09, 0.812, tin);
        B(p + 0.115, 0.707, 0.791, p + 0.251, 0.984, 1.169, limestone);
        B(p - 0.267, 0.719, 1.013, p + 0.258, 0.976, 1.213, cream);
        pole(p - 0.145, 0.849, 0.812, 1.087, 0.019, gunmetal, 6);
        pole(p + 0.141, 0.849, 1.209, 1.385, 0.039, ruby, 6);
        roundel(p + 0.16, 0.702, 1.081, 0.072, gunmetal, 9);
      }
    }
    if (!first) {
      mould(l, r, 2.432, 2.722, 0.192, t - 0.112, cream);
      for (let p = l + 0.28; p < r - 0.199; p += 0.563) {
        rod(v(p, 2.014, 0.472), v(p, 2.313, 2.352), 0.163, p < x ? olive : candy, 8);
      }
      for (let p of [l + 0.421, x + 0.398]) over(p, 1.291, t, t - 0.183, tin, 0.171);
    }
    if (!first) letters('HunterDouglas', x, 0.069, t - 0.217, w * 0.81, 0.142, milk);
  } else if (name === 'Downtown Fabrics') {
    if(first){
      mould(l,r,.669,1.447,.159,.529,oak);
      for(const [d,h,m] of [[-.154,1.831,cobalt],[.081,1.65,sea],[.144,2.009,ochre]])
        pole(x+d,d===.144?1.184:.893,.529,h,.101,m,10);
      return;
    }
    // Fabric bolt ends, a stack of folded remnants, a suspended
    // sample and a working cutting table. The 3.86 m bay is open
    // through to the rear stock. These are illustrative contents.
    const end=l+1.923;
    for(const p of [l+.037,end-.042])B(p-.037,.761,.164,p+.038,1.938,2.246,redOak);
    for(const [z,rolls] of [[.382,[[.209,.772,plum],[.133,.577,cream],[.184,.694,cobalt],[.161,.642,ochre],[.106,.893,grape]]],
      [1.106,[[.123,.628,sea],[.232,.812,orange],[.137,.671,cream]]]]){
      B(l,.746,z-.067,end,1.928,z,redOak);
      let u=l+.102;
      for(const [radius,y,colour] of rolls){
        const p=u+radius;
        rod(v(p,y,z+radius),v(p,1.822,z+radius),radius,colour,12);
        roundel(p,y-.011,z+radius,radius*.32,leather,9);
        roundel(p,y-.017,z+radius,radius*.227,iron,8);
        u+=radius*2+.039;
      }
      if(z>1){
        for(let i=0;i<5;i++)B(u+.017*i,.771+.032*i,z+i*.063,end-.12,1.37,z+.063*(i+1),[plum,cream,ochre,candy,cobalt][i]);
      }
    }
    B(l,.754,1.672,end,1.928,1.741,oak);
    for(const [i,n]of [4,1,5].entries()){
      const u=l+.126+.547*i;
      for(let j=0;j<n;j++){
        B(u+.017*j,.843+.02*j,1.741+.07*j,u+.492-.009*j,1.536,1.808+j*.07,[candy,ochre,plum,cream,sea,grape,cobalt][i+j]);
        panel(u+.16,u+.227,.84+.02*j,1.755+.07*j,1.802+j*.07,chalk);
      }
    }
    const a=end+.126,b=end+1.037,z=t-.206;
    rod(v(a,1.179,z),v(b,1.179,z),.106,sea,11);
    for(const u of [a+.034,b-.034])pole(u,1.173,z,t,.018,tin,6);
    for(let i=0;i<10;i++){
      const point=(j,q)=>v(a+(b-a)*j/10,q?1.108:.453+.083*Math.sin(j),q?z:.492+.039*Math.cos(j*.63));
      quad(point(i,0),point(i+1,0),point(i+1,1),point(i,1),i===2||i===8?cream:sea);
      if(i%2===0)rod(point(i,0),point(i,1),.009,brass,4);
    }
    // An extended sample turns over the front edge at the drawer.
    const u=b+.167,q=r-.161;
    B(u,1.134,.163,q,2.279,.932,oak);
    B(u-.079,.937,.932,q+.09,2.372,1.042,cream);
    for(let j=0;j<3;j++){
      const z=.227+j*.215;
      B(u+.057,1.087,z,u+.603,1.178,z+.186,redOak);
      B(u+.202,1.058,z+.093,u+.454,1.108,z+.121,brass);
    }
    const e=u+.701;
    rod(v(e,1.943,1.201),v(q-.041,1.943,1.201),.158,plum,12);
    B(e,.92,1.041,q-.085,1.926,1.061,plum);
    panel(e,q-.085,.919,.348,1.062,plum);
    for(let i=0;i<4;i++){
      const p=e+.087+.136*i;
      panel(p,p+.023,.914,.349,1.054,i===2?cream:ochre);
      roofPanel(p,p+.023,.924,1.798,1.064,i===2?cream:ochre);
    }
    B(u+.019,1.179,1.043,e-.063,1.617,1.089,tin);
    B(e-.234,1.309,1.078,e-.108,1.564,1.431,cream);
    B(u+.104,1.32,1.363,e-.139,1.56,1.498,chalk);
    pole(u+.186,1.391,1.097,1.369,.009,zinc,6);
    pole(e-.192,1.441,1.496,1.632,.042,plum,7);
    roundel(e-.171,1.296,1.379,.046,slate,9);
    for(let j=0;j<6;j++){
      const p=u+.079+j*.179;
      pole(p,.581,.163,.673,.084,[ochre,grape,cream,candy,sea,plum][j],9);
      pole(p,.581,.667,.749,.031,tin,7);
    }
    for(let i=0;i<11;i++){
      const p=end+.23+i*.331;
      if(p>r-.215)break;
      const h=[1.87,2.186,1.581,1.744,1.993,1.61,1.95,1.761,2.243,1.292,1.731][i];
      rod(v(p,3.127,.165),v(p+.114,3.218,h),.149,[cream,cobalt,leather,sea,ochre,plum][i%6],9);
      pole(p+.114,3.218,h-.019,h+.042,.047,oak,6);
    }
    B(end+.293,1.915,t-.069,r-.14,2.087,t,daylight);
  } else if (name === 'NAILS QUEEN') {
    mould(l, r, 1.656, 1.941, 0.188, t, cream);
    if (first)
      for (let p = l + 0.393; p < r - 0.263; p += 0.938) {
        B(p - 0.289, 0.922, 0.357, p + 0.286, 1.547, 0.734, sandstone);
        const high=p<x-.37?1.491:p>x+.37?1.736:1.622;
        B(p-.326,1.387,.689,p+.324,1.55,high,sandstone);
        B(p-.189,1.322,high-.221,p+.194,1.463,high-.053,p<x?leather:heather);
        if(p>x+.37){
          mould(p-.202,p+.183,.873,1.418,.742,.829,milk);
          mould(p-.179,p+.182,.953,1.109,.829,.852,seal);
        }
        for (const s of [-1, 1])
          mould(p + 0.292 * s - 0.051, p + 0.292 * s + 0.051, 0.886, 1.461, 0.669, 1.001, leather);
        pole(p, 0.696, 0.184, 0.441, 0.25, milk, 11);
        pole(p, 0.696, 0.439, 0.449, 0.203, turquoise, 11);
      }
    else
      for (let j = 0; j < 4; j++) {
        const z = 0.753 + j * 0.311;
        mould(l, r, 1.236, 1.728, z, z + 0.037, tin);
        if(j===1||j===3){
          for(const [f,c] of [[.179,candy],[.498,grape],[.767,turquoise]]){
            const u=l+w*f;
            pole(u,1.39,z+.037,z+.181,.084,c,7);
            pole(u,1.39,z+.181,z+.199,.087,cream,8);
          }
        }else bottles(l+.044,r-.041,1.399,z+.042,5,[candy,seal,grape,turquoise]);
      }
  } else if (name === 'KOPS RECORDS') {
    mould(l, r, 1.774, 1.926, 0.159, t, lemonYellow);
    for (let i = 0; i < 3; i++) {
      const z = 0.512 + i * 0.601;
      mould(l, r, 1.375, 1.823, z, z + 0.054, black);
      wallAlbums(l,r,z,i);
    }
    mould(l, r, 0.551, 1.113, 0.172, 0.911, black);
    flipBins(l,r);
  } else if (name === 'GETOUTSIDE' || name === 'BORDERLINE +') {
    shoesOnQueen(l,r,t,first,name);
  } else if (name === 'GARAGE' || name === 'BACKDOOR' || name === 'lululemon') {
    const yoga = name === 'lululemon',
      blue = name === 'GARAGE',
      m = yoga ? cream : blue ? black : cobalt;
    if(yoga){
      mould(l+.033,r-.054,3.121,3.557,.16,t,first?slate:cream);
      mould(l+.044,l+.211,2.391,3.219,.161,t,oak);
      if(first){
        mould(x-.501,x+.504,3.003,3.187,.161,2.44,black);
        panel(x-.456,x+.457,2.994,.253,2.39,heather);
        mould(x-.511,x+.514,2.914,3.081,2.429,2.483,daylight);
      }else{
        mould(l+.196,r-.187,2.271,2.826,.161,.672,oak);
        mould(l+.163,r-.166,2.242,2.873,.649,.754,heather);
        mould(l,r,.588,1.138,.16,.251,cream);
      }
    }
    if(!yoga){
      if(blue){
        mould(l+.073,r-.088,2.827,3.119,.161,t,first?heather:deep);
        if(first){
          mould(x-.473,x+.421,2.571,2.848,.308,2.433,oak);
          panel(x-.419,x+.368,2.567,.367,2.379,haze);
        }else{
          const p=l+w*.554;
          for(const u of [l+.061,p-.042])mould(u-.029,u+.028,.956,1.224,.163,1.534,iron);
          mould(l+.041,p-.025,1.213,1.296,.172,1.547,oak);
          mould(p+.103,r-.078,1.647,2.284,.157,.534,oak);
          mould(p+.063,r-.044,1.602,2.299,.529,.692,heather);
          mould(p+.071,r-.062,2.258,2.378,.682,1.078,plum);
          mould(p+.091,r-.078,2.623,2.899,1.184,2.469,tin);
          panel(p+.151,r-.138,2.619,1.241,2.417,haze);
          mould(p+.134,r-.088,2.527,2.826,2.417,2.488,daylight);
        }
      }else{
        mould(l+.031,r-.041,2.867,3.291,.165,t,deep);
        if(first){
          mould(l+.081,r-.071,1.963,2.481,.161,.53,slate);
          mould(l+.035,r-.043,1.928,2.561,.529,.683,heather);
        }else{
          for(const u of [l+.067,r-.079])mould(u-.034,u+.034,.981,1.161,.155,1.589,iron);
          mould(l+.045,r-.041,1.283,1.519,.162,1.811,deep);
          mould(l+.04,r-.035,1.221,1.499,1.802,1.883,daylight);
        }
      }
    }
    const shades = yoga ? [plum, black, heather] : blue ? [denim, deep, heather] : [black, cobalt, cream];
    if (first) {
      B(l + 0.011, 0.488, 0.139, r - 0.016, 1.212, 0.428, m);
      const n = Math.max(1, Math.floor(w / 0.685));
      for (let j = 0; j < n; j++) {
        const p = l + ((j + 0.5) * w) / n;
        if(blue&&j===1){
          mould(p-.272,p+.279,.535,1.19,.429,.829,oak);
          for(let k=0;k<3;k++)mould(p-.214,p+.218,.574,1.157,.829+k*.078,.907+k*.078,shades[k]);
          continue;
        }
        if(yoga&&j===0){
          pole(p,.796,.427,1.533,.022,tin,6);
          for(const d of [-1,1])rod(v(p,.731,1.771),v(p+d*.174,.743,1.621),.033,plum,6);
          mould(p-.199,p+.202,.649,.832,1.227,1.634,plum);
          mould(p-.206,p+.209,.632,.839,1.207,1.291,heather);
          continue;
        }
        if(blue){
          jeans(p,j,shades[j%3]);
        }else{
          denimLegs(p,.736,.657,shades[j%3],yoga?.302:.399);
          for(const d of [-.14,.14])rod(v(p+d,.788,1.739),v(p,.783,1.905),.017,brass,5);
        }
      }
      rod(v(l, 0.784, 1.912), v(r, 0.784, 1.912), 0.027, tin, 6);
      if(blue){
        for(const u of [l+.089,r-.091]){
          B(u-.061,.598,.419,u+.059,.927,.472,brass);
          pole(u,.784,.468,1.957,.029,iron,7);
          pole(u,.784,1.872,1.956,.043,brass,7);
        }
      }
    } else if (yoga) {
      const n = Math.max(1,Math.floor(w / 0.337));
      const spare=Math.min(3,Math.floor(n/2));
      for (let i = 0; i < n; i++) {
        const p = l + ((i + 0.5) * w) / n;
        if(i<spare){
          mould(p-.153,p+.153,.613,1.057,.251,.582,oak);
          for(let j=0;j<i+1;j++){
            rod(v(p,.622,.706+.248*j),v(p,1.109,.706+.248*j),.123,shades[i+j>2?0:i+j],10);
            roundel(p,.618,.706+.248*j,.05,cream,9);
            roundel(p,.614,.706+.248*j,.038,iron,9);
          }
          continue;
        }
        pole(p, 0.86, 0.243, i%2 ? 1.059 : 1.361, 0.123, shades[i % 3], 9);
        pole(p, 0.86, 0.581, 0.674, 0.127, iron, 9);
        pole(p, 0.86, 0.887, 0.981, 0.127, iron, 9);
      }
      for(const p of [l+.036,r-.038])mould(p-.028,p+.029,1.713,1.891,.16,2.069,oak);
      folded(l, r, 1.461, 1.533, 2, shades);
    } else if (!blue) {
      for (let i = 0; i < 3; i++) {
        const z = 0.536 + 0.454 * i;
        mould(l, r, 0.473, 1.262, z, z + 0.041, cobalt);
        for(let j=0;j<3;j++){
          const p=l+w*(j+.5)/3;
          if(i===1&&j===2)mould(p-.212,p+.212,.578,1.047,z+.041,z+.324,heather);
          else shoes(p-.251,p+.252,z+.041,shades[(i+j)%3],j===0||i===2);
        }
      }
    } else{
      const p=l+w*.554;
      folded(l+.041,p-.037,.768,.464,3,shades);
      B(p+.21,.777,.155,r-.199,1.366,.356,oak);
      for(const [j,m] of [deep,heather,plum].entries()){
        const y=.875+j*.196;
        rod(v(p+.258,y,.447),v(r-.231,y,.447),.094,m,8);
      }
    }
  } else if (name === 'LORNE’S') {
    mould(l+.038,r-.046,2.911,3.122,.161,t,first?leather:slate);
    if(!first){
      mould(x-.474,x+.472,2.798,2.927,.301,2.354,oak);
      panel(x-.422,x+.421,2.796,.359,2.276,haze);
    }else{
      mould(l+.112,r-.103,2.113,2.773,.158,.974,leather);
      folded(l+.145,r-.134,2.089,.974,1,[olive,seal,deep]);
    }
    for (let p = l + 0.319; p < r - 0.283; p += 0.703) {
      const m = p < x ? leather : first ? deep : olive;
      const short=first?p<x:p>x;
      const hem=short?.893:.454;
      B(p-.216,.819,hem,p+.219,1.038,1.696,m);
      if(short){
        mould(p-.218,p+.223,.786,.823,hem,hem+.059,brass);
        mould(p-.011,p+.012,.804,.82,hem+.059,1.416,tin);
      }else{
        for(const d of [-1,1])mould(p+d*.124-.064,p+d*.124+.064,.796,.824,.848,.972,deep);
      }
      for (const d of [-1, 1]) {
        rod(v(p + d * 0.203, 0.917, 1.626), v(p + d * 0.256, short?.974:.741, short?1.161:0.882), 0.088, m, 5);
        rod(v(p + d * 0.203, 0.792, 1.729), v(p, 0.796, 1.348), 0.054, leather, 4);
        rod(v(p + d * 0.182, 0.933, 1.647), v(p, 0.925, 1.861), 0.018, oak, 5);
      }
      if(!short)for (let j = 0; j < 5; j++) roundel(p + 0.034, 0.805, 0.704 + 0.151 * j, 0.022, brass, 7);
    }
    rod(v(l, 0.916, 1.861), v(r, 0.916, 1.861), 0.018, tin, 6);
    for (let p of [l, r]) pole(p, 0.916, 0.182, 1.891, 0.018, tin, 6);
  } else if (name === 'CLUB MONACO') {
    mould(l+.06,r-.065,3.374,3.696,.161,t,first?slate:heather);
    if(first){
      skinRack(l+.141,x-.21,1.153,1.974,[seal,cream,plum],'tailored');
      skinRack(x+.211,r-.244,2.071,2.084,[heather,deep,seal],'knit');
      mould(x+.216,r-.252,.584,1.352,.162,.631,oak);
      mould(x+.141,r-.191,.545,1.396,.604,.726,cream);
      folded(x+.341,r-.367,.773,.725,1,[heather,plum]);
    }else{
      for(const p of [l+.069,x+.713])mould(p-.043,p+.046,1.079,1.271,.161,1.346,iron);
      folded(l,x+.861,.907,.476,3,[cream,heather,deep]);
      for(const p of [x+1.157,r-.126])mould(p-.061,p+.063,1.293,3.496,.163,t,oak);
      mould(x+1.211,r-.182,2.986,3.384,.169,2.582,black);
      panel(x+1.29,r-.269,2.975,.253,2.493,heather);
      mould(l+.11,x+.426,2.327,2.892,.162,1.091,leather);
      mould(l+.067,x+.486,2.224,2.918,1.06,1.159,cream);
    }
    for (const p of [x - 0.21, x, x + 0.214]) over(p, 0.616, t, p === x ? 2.228 : 2.473, brass, 0.118);
  } else if (name === 'mim') {
    mould(l, r, 2.313, 2.661, 0.173, t - 0.153, heather);
    const c = first ? brass : leather;
    for (const [k, h, m] of [
      [0.262, 0.613, candy],
      [0.687, 1.021, c],
      [0.823, 0.491, deep],
    ]) {
      const p = l + w * k;
      if (w < 2.71 && h === 0.491) continue;
      pole(p, 1.003, 0.146, h, 0.237, cream, 12);
      pole(p, 1.003, h, h + 0.038, 0.251, brass, 12);
      B(p - 0.201, 0.867, h + 0.043, p + 0.197, 1.109, h + 0.329, m);
      roundel(p, 0.856, h + 0.186, 0.036, brass, 9);
      for (let d of [-1, 1]) rod(v(p + d * 0.132, 0.981, h + 0.319), v(p, 0.981, h + 0.494), 0.014, m, 6);
    }
    if (first) {
      roundel(x, 2.21, 1.524, 0.921, tin, 26);
      roundel(x, 2.19, 1.524, 0.867, limestone, 26);
      letters('mim', x, 2.137, 1.581, 1.073, 0.313, leather);
    } else skinRack(l + 0.114, r - 0.127, 1.837, 1.983, [cream, heather, terracotta], 'coat');
  } else if (name === 'Brandy Melville') {
    mould(l, r, 3.118, 3.311, 0.162, t - 0.193, oak);
    if (first) skinRack(l + 0.16, r - 0.146, 2.409, 1.952, [heather, iron, denim, cream], 'knit');
    else {
      mould(l, r, 2.477, 2.83, 0.169, 2.295, redOak);
      roundel(x, 2.39, 1.622, 0.432, brass, 17);
      roundel(x, 2.362, 1.622, 0.389, tin, 17);
    }
    const a = x - Math.min(0.991, w * 0.418),
      b = x + Math.min(0.991, w * 0.418);
    for (const p of [a + 0.117, b - 0.119]) {
      rod(v(p, 0.522, 0.156), v(p, 1.229, 0.947), 0.063, milk, 4);
      rod(v(p, 1.277, 0.156), v(p, 0.579, 0.95), 0.063, milk, 4);
    }
    mould(a, b, 0.449, 1.353, 0.898, 0.985, milk);
    folded(
      a + 0.116,
      b - 0.123,
      0.631,
      0.986,
      1,
      first ? [heather, cream, denim, cream] : [leather, plum, cream, heather],
    );
    for (let j = 0; j < 10; j++) {
      const p = l + 0.143 + (j * (w - 0.286)) / 9,
        y = 1.544,
        z = t - 0.162 - 0.372 * Math.sin((Math.PI * j) / 9);
      pole(p, y, z - 0.118, z, 0.043, daylight, 6);
      if (j)
        rod(
          v(p - (w - 0.286) / 9, y, t - 0.162 - 0.372 * Math.sin((Math.PI * (j - 1)) / 9)),
          v(p, y, z),
          0.012,
          iron,
          4,
        );
    }
  } else if (name === 'DUE WEST') {
    // Keep the blue fascia separate from the rail backdrop. Window
    // dressing is an interpretation, with a shorter knit rail recessed
    // behind the long coats, rather than an unbroken row of hangers.
    mould(l, r, 1.546, 1.911, 0.114, t, first ? redOak : slate);
    if(first){
      mould(l+.036,x-.086,1.525,1.553,.24,t-.11,cream);
      if(w>1.79){
        skinRack(l+.098,x-.141,.871,1.897,[deep,leather,plum],'tailored');
        skinRack(x+.069,r-.079,1.151,2.177,[cream,terracotta,denim],'knit');
        mould(x+.159,r-.143,.694,1.221,.156,.437,iron);
        for(const k of [x+.201,r-.205])mould(k-.018,k+.018,.733,1.189,.474,.863,iron);
        folded(x+.215,r-.233,.704,.437,2,[cream,denim,oak]);
      }else skinRack(l+.103,r-.087,.984,2.089,[deep,cream,terracotta],'tailored');
    }else{
      skinRack(x+.073,r-.064,1.056,2.131,[milk,plum,terracotta],'knit');
      mould(l+.111,x-.061,.716,1.315,.157,.814,oak);
      mould(l+.072,x-.024,.669,1.388,.806,.896,milk);
      folded(l+.136,x-.103,.763,.896,1,[denim,cream,black]);
      mould(l+.112,x-.062,1.416,1.558,1.299,2.343,black);
      panel(l+.179,x-.126,1.409,1.357,2.288,haze);
    }
    over(x, 0.763, t, t - 0.391, black, 0.163);
  } else restaurant(name, l, r, t, first);
}
const tinBlue = denim;
export function queenWindow(name, l, r, left, right, z, t, a, b) {
  if (!Object.hasOwn(sign, name)) return false;
  tagPlate(name, l, r, z, t);
  merchandise(name, a + 0.054, left - 0.061, z, true);
  merchandise(name, right + 0.058, b - 0.053, z, false);
  return true;
}
