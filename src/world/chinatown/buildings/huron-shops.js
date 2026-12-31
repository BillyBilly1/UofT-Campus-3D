// 75–81 Huron. Retail row in front of 141303, distinct from its two lane wings.
// BIA photographs of CMT8, Po Sung and Lemon Holistic; street view of
// Lait Night published on Corner. Ground storeys, measured extent and
// roof plant are separate from the inferred flats and shop interiors.
import { group, block } from '../../../engine/geometry/context.js';
import {
  faceX,
  northY,
  levels,
  nose,
  tread,
  count,
  high,
  low,
} from '../../../simulation/chinatown/huron-levels.js';
import {
  B,
  v,
  section,
  lamp,
  rod,
  pole,
  roundel,
  panel,
  roofPanel,
  letters,
  cream,
  red,
  zinc,
  tin,
  iron,
  cast,
  glass,
  oak,
  slate,
  windowGlass,
} from '../spadina-south/kit.js';
import { sill, surround, chamber, paint, mould, springDoor } from '../spadina-south/joinery.js';
import { brick } from './china-blocks.js';

const orange = brick(0xb7643d),
  brown = brick(0x875542),
  cobble = paint(0x968780, 0.0214);
const cobalt = paint(0x203770),
  skyBlue = paint(0x4768a6),
  royal = paint(0x183ca5, 0.341),
  wine = paint(0x952422);
const ivory = paint(0xffeed0, 1.461),
  steel = paint(0x67737b, 0.45),
  lemon = paint(0xe5b54b);
const white = paint(0xeeeade),
  noodle = paint(0xe3b66b),
  raisin = paint(0x523631);
const leaf = paint(0x608452),
  milk = paint(0xc9e3e6);
const frameEnd = nose + tread * count,
  lintel = 1.112;

function flights(l, m, r, no) {
  const paintReturn = no === '81' ? cobalt : no === '79' ? wine : no === '77' ? brown : cobble;
  // No box spans the flights. The bottom door has a level landing,
  // and remains visible below the street from the opposite kerb.
  for (const [a, b, rise] of [
    [l, m, 0.165],
    [m, r, -0.176],
  ]) {
    for (let j = 0; j < count; j++) {
      const d = nose + tread * j,
        h = 0.149 + rise * (j + 1);
      B(a, d, low - 0.21, b, d + tread, h, j === 0 ? cobble : cast);
      B(a + 0.005, d, h - 0.041, b - 0.005, d + 0.029, h + 0.003, j === count - 1 ? lemon : steel);
      for (const edge of [0.049, 0.074])
        roofPanel(a + 0.014, b - 0.014, d + edge, d + edge + 0.009, h + 0.001, iron);
    }
    const z = rise < 0 ? low : high;
    B(a, frameEnd, low - 0.214, b, 1.231, z, cast);
    for (const x of [a + 0.072, b - 0.072]) {
      const A = v(x, nose + 0.019, 0.149 + rise + 0.94),
        C = v(x, frameEnd, z + 0.94);
      rod(A, C, 0.027, tin, 8);
      rod(C, v(x, 0.837, z + 0.94), 0.027, tin, 8);
      for (const j of [0, 3, 6]) {
        const y = nose + j * tread + 0.087;
        pole(
          x,
          y,
          0.149 + (j + 1) * rise - 0.019,
          A.z + ((C.z - A.z) * (y - A.y)) / (C.y - A.y),
          0.024,
          tin,
          7,
        );
      }
      if (rise > 0)
        for (let i = 0; i < 13; i++) {
          const f = (i + 0.61) / 13,
            y = nose + f * count * tread;
          pole(x, y, 0.147 + rise * (1 + Math.floor(f * count)), A.z + (C.z - A.z) * f, 0.012, white, 5);
        }
    }
  }
  B(m - 0.055, nose, low - 0.17, m + 0.055, frameEnd, low + 0.104, paintReturn);
  for (let j = 0; j < count; j++) {
    const d = nose + tread * j,
      z = 0.149 + (j + 1) * 0.165;
    B(m - 0.051, d, low - 0.068, m + 0.049, d + tread, z + 0.021, paintReturn);
    B(m - 0.068, d, z - 0.014, m + 0.064, d + tread, z + 0.04, tin);
    if (no === '81') roundel(m + 0.01, d - 0.002, z - 0.056, 0.035, white, 8);
  }
  B(m - 0.062, frameEnd, low - 0.14, m + 0.062, 0.871, high + 0.033, paintReturn);
  B(l, nose, low - 0.217, l + 0.063, 0.997, 0.151, orange);
  B(r - 0.064, nose, low - 0.193, r, 0.997, 0.161, paintReturn);
  B(r - 0.052, -0.018, 0.146, r + 0.031, 1.148, high + 0.053, brown);
  // Projecting brick end walls and identification plaques.
  B(r - 0.12, 0.009, high, r + 0.102, 1.038, 4.13, orange);
  B(r - 0.139, -0.023, 1.463, r + 0.133, 0.012, 1.699, white);
  letters(no, r - 0.007, -0.034, 1.576, 0.182, 0.116, iron, 0, 0.008);
}

function upper(l, r, z, no) {
  const frame = no === '79' ? cream : iron;
  const cuts =
    no === '81'
      ? [0, 0.192, 0.482, 0.712, 1]
      : no === '79'
        ? [0, 0.346, 0.656, 1]
        : no === '77'
          ? [0, 0.283, 0.731, 1]
          : [0, 0.208, 0.467, 0.703, 1];
  const a = l + (no === '81' ? 0.325 : 0.413),
    b = r - (no === '75' ? 0.384 : 0.292);
  const bottom = no === '79' ? 4.97 : 4.829,
    top = no === '75' ? 6.705 : 6.871;
  const masonry = no === '77' ? brown : orange;
  panel(l, r, 0, z, bottom, masonry);
  panel(l, a, 0, bottom, top, masonry);
  panel(b, r, 0, bottom, top, masonry);
  panel(l, r, 0, top, 7.511, masonry);
  chamber(a, b, bottom, top, 0, 2.709, oak, no === '75' ? cobble : slate, cream);
  sill(a, b, bottom, cast, 0.179);
  mould(a - 0.117, b + 0.125, -0.083, 0.051, top, top + 0.175, cast);
  panel(a, b, 0.115, bottom, top, windowGlass);
  surround(a, b, bottom, top, 0.035, 0.147, frame, 0.041);
  for (const f of cuts.slice(1, -1)) {
    const x = a + f * (b - a);
    B(x - 0.032, 0.034, bottom, x + 0.032, 0.181, top, frame);
  }
  const rail = top - (no === '77' ? 0.725 : 0.526);
  B(a, 0.053, rail, b, 0.134, rail + 0.043, frame);
  if (no === '75') {
    for (let i = 0; i < 12; i++) {
      const x = a + 0.18 + i * 0.273;
      B(x - 0.012, 0.006, bottom, x + 0.01, 0.039, top, iron);
    }
    B(a + 0.233, 0.271, bottom + 0.144, b - 0.296, 0.443, bottom + 0.768, white);
    letters('普生藥材', (a + b) * 0.5, 0.264, bottom + 0.413, 1.953, 0.343, iron, 1);
  } else if (no === '79') {
    for (let s = 0; s < 9; s++)
      B(a + 0.057, 0.243, top - 0.12 - s * 0.086, (a + b) * 0.5, 0.298, top - 0.067 - s * 0.086, cream);
    B(b - 0.463, 0.794, bottom, b - 0.156, 1.203, bottom + 0.256, orange);
    for (let i = 0; i < 5; i++)
      rod(
        v(b - 0.318, 0.995, bottom + 0.21),
        v(b - 0.504 + i * 0.099, 0.93, bottom + 0.785 - i * 0.061),
        0.034,
        leaf,
        5,
      );
  } else {
    const cover = no === '81' ? 1.261 : 0.585;
    B(a + 0.009, 0.214, top - cover, a + (b - a) * 0.471, 0.268, top, no === '81' ? iron : cream);
    B(a + 0.018, 0.193, top - cover - 0.03, a + (b - a) * 0.47, 0.273, top - cover, oak);
    B(b - 1.237, 1.375, bottom, b - 0.138, 2.366, bottom + 0.461, oak);
    for (const t of [0.123, 0.276, 0.553])
      B(
        b - 0.44 - t,
        1.41,
        bottom + 0.462,
        b - 0.33 - t,
        1.656,
        bottom + 0.723 + t * 0.35,
        t > 0.4 ? cream : wine,
      );
  }
  mould(l, r, -0.132, 0.092, 7.241, 7.395, brown);
  B(l, -0.151, 7.367, r, 0.243, 7.58, steel);
}

function dining(l, r, z, shade, tea = false) {
  for (const p of [l + 0.42, r - 0.536]) {
    B(p - 0.24, 1.584, z, p + 0.242, 2.293, z + 0.42, shade);
    B(p - 0.259, 2.219, z + 0.33, p + 0.261, 2.317, z + 0.951, shade);
    B(p - 0.229, 1.534, z + 0.392, p + 0.259, 2.19, z + 0.465, cream);
    pole(p, 1.351, z, z + 0.741, 0.043, iron, 7);
    B(p - 0.295, 1.123, z + 0.738, p + 0.299, 1.584, z + 0.791, oak);
    pole(p - 0.111, 1.328, z + 0.791, z + 0.963, 0.064, tea ? milk : white, 9);
    if (tea) pole(p - 0.113, 1.331, z + 0.944, z + 1.089, 0.011, iron, 5);
  }
}
function service(l, r, z, herbs) {
  const a = l + 0.178,
    b = r - 0.186;
  B(a, 1.772, z, b, 2.289, z + 0.723, herbs ? raisin : oak);
  B(a - 0.042, 1.732, z + 0.721, b + 0.043, 2.31, z + 0.795, cream);
  for (let i = 0; i < 3; i++) {
    const t = z + 0.863 + 0.323 * i;
    B(a, 2.272, t, b, 2.624, t + 0.036, herbs ? oak : steel);
    for (let j = 0; j < 6; j++) {
      const x = a + ((j + 0.52) * (b - a)) / 6;
      pole(
        x,
        2.377,
        t + 0.037,
        t + 0.212,
        0.077,
        herbs ? [raisin, orange, noodle][i] : [leaf, milk, wine][i],
        7,
      );
      pole(x, 2.377, t + 0.21, t + 0.246, 0.08, herbs ? red : tin, 7);
      panel(x - 0.049, x + 0.047, 2.297, t + 0.081, t + 0.163, cream);
    }
  }
}
function house(l, m, r, no) {
  const end = 4.114;
  flights(l, m, r, no);
  // Recessed back walls close the glazing. The high masonry above the
  // lower stairs carries the upper display window and its sill.
  chamber(l + 0.066, r - 0.075, high, end, 0.792, 3.772, oak, slate, cream);
  chamber(m + 0.083, r - 0.088, low, lintel, 0.858, 4.253, slate, no === '81' ? lemon : cream, cream);
  B(l + 0.063, 0.832, low - 0.16, m + 0.09, 1.056, high, orange);
  B(m, 0.437, lintel, r, 1.177, high, cast);
  B(m + 0.064, 0.859, low - 0.082, m + 0.097, 4.121, lintel, iron);
  B(r - 0.111, 0.868, low - 0.12, r - 0.06, 4.134, lintel, orange);
  springDoor(l + 0.138, l + 1.348, 0.79, high, 3.804, iron, no);
  panel(l + 0.058, l + 0.141, 0.787, high, end, iron);
  panel(l + 0.137, l + 1.36, 0.787, 3.804, end, slate);
  const sillTop = no === '81' ? 1.657 : no === '79' ? 1.764 : 1.889;
  B(l + 1.345, 0.727, high, r - 0.07, 0.858, sillTop, orange);
  const l1 = l + 1.347,
    r1 = r - 0.062;
  panel(l1, r1, 0.805, sillTop, end, glass);
  surround(l1, r1, sillTop, end, 0.704, 0.854, iron, 0.048);
  B(l1, 0.713, 3.337, r1, 0.879, 3.38, iron);
  const mullion = no === '75' ? 3 : no === '79' ? 2 : 1;
  for (let j = 1; j <= mullion; j++) {
    const x = l1 + ((r1 - l1) * j) / (mullion + 1);
    B(x - 0.029, 0.712, sillTop, x + 0.031, 0.869, end, tin);
  }
  const dLeft = m + 0.106,
    dRight = r - 0.11,
    c = (dLeft + dRight) * 0.5;
  B(m + 0.051, 0.729, low, dLeft, 0.889, lintel, iron);
  B(dRight, 0.781, low, r - 0.051, 0.936, lintel, iron);
  springDoor(dLeft, dRight, 0.888, low, lintel, no === '81' ? cobalt : iron, '', true);
  if (no === '81') {
    B(r - 0.126, -0.031, 1.179, r + 0.101, 0.014, 1.394, tin);
    panel(r - 0.104, r + 0.079, -0.034, 1.206, 1.371, cream);
    for (let i = 0; i < 4; i++)
      panel(r - 0.081, r + 0.049, -0.037, 1.232 + i * 0.029, 1.242 + i * 0.029, slate);
    // Exposed blue sheathing and the horizontal conduits above the stairs.
    for (const x of [m + 0.082, r - 0.103]) {
      B(x - 0.019, 0.649, low, x + 0.026, 0.884, lintel, cobalt);
      pole(x, 0.631, -0.977, 0.754, 0.022, steel, 7);
    }
    for (let j = 0; j < 6; j++) {
      const d = nose + j * tread;
      const z = 0.149 - 0.176 * (j + 1);
      B(m + 0.048, d, z, m + 0.067, d + tread, 0.149 + (j + 1) * 0.165, cobalt);
      for (const t of [0.186, 0.411]) B(m + 0.063, d, z + t, m + 0.085, d + tread, z + t + 0.024, skyBlue);
    }
    // Lait Night. Keep the view from the stair through the door open.
    // The order desk is to the right, with cup sealer and stacked cups.
    B(m+.126,1.419,high,r-.157,2.075,high+.897,slate);
    B(m+.078,1.384,high+.885,r-.091,2.12,high+.953,white);
    B(r-.849,1.574,high+.944,r-.419,2.021,high+1.496,iron);
    roundel(r-.631,1.569,high+1.303,.134,tin,16);
    for(const x of [m+.36,m+.561,m+.752]){
      for(let j=0;j<6;j++)
        rod(v(x,1.751,high+.952+j*.034),v(x,1.751,high+1.076+j*.034),.047,cream,9,.071);
      pole(x,1.751,high+1.244,high+1.255,.077,royal,10);
    }
    for(const x of [m+.474,m+1.331]){
      B(x-.388,2.566,2.746,x+.388,2.712,3.465,iron);
      for(let k=0;k<5;k++){
        panel(x-.326,x+.134,2.556,2.839+.118*k,2.869+.118*k,white);
        panel(x+.208,x+.291,2.551,2.839+.118*k,2.869+.118*k,skyBlue);
      }
    }
    // Keep the readable sign inside the first fixed light, between
    // the hinge jamb and the mullion. Rear fixtures stay behind it.
    const first=l1+(r1-l1)*.5;
    B(l1+.069,.966,2.664,first-.076,1.022,3.198,iron);
    for(const p of [l1+.156,first-.161])pole(p,.995,3.193,3.783,.013,steel,5);
    letters('LAIT NIGHT',(l1+first)*.5,.951,2.926,first-l1-.309,.214,ivory,1);
    B(l+.143,3.481,high,m+.073,3.768,3.686,oak);
    for(const z of [1.947,2.449,3.013]){
      B(l+.187,3.148,z,m-.13,3.534,z+.041,slate);
      for(const p of [l+.539,l+.917,l+1.836]){
        if(z>3&&p<l+.95)continue;
        pole(p,3.326,z+.041,z+.304,.112,p>l+1?milk:royal,8);
        pole(p,3.326,z+.304,z+.347,.116,iron,8);
      }
    }
    B(m+.162,2.637,high,r-.158,2.835,2.741,oak);
    for(const p of [m+.474,m+1.331]){
      B(p-.343,2.509,3.471,p+.341,2.742,3.512,ivory);
      B(p-.024,2.623,3.456,p+.021,2.719,3.769,tin);
    }
    // CMT8. A cobalt-painted brick return under the stair rail with a
    // white round decal, menu cards and a right-hand yellow address plate.
    section(v(m+.092,nose+.016),v(m+.092,.729),()=>{
      for(let j=0;j<16;j++){
        const z=-1.042+j*.123;
        const a=Math.max(0,(-z+.023)*1.511);
        if(a>=2.14)continue;
        panel(a,2.153,0,z,z+.121,cobalt);
        panel(a,2.153,-.002,z,z+.006,skyBlue);
        for(let x=(j%2)*.153;x<2.14;x+=.306)
          if(x>a)panel(x,x+.005,-.003,z,z+.121,skyBlue);
      }
      roundel(1.133,-.009,.433,.118,white,15);
      roundel(1.133,-.011,.433,.067,skyBlue,14);
      for(const [x,z]of [[1.451,.244],[1.874,.653],[1.702,.085]]){
        panel(x,x+.128,-.009,z,z+.101,white);
        panel(x+.015,x+.098,-.012,z+.029,z+.043,royal);
      }
    });
    // Projecting menu on the party pier faces down the north flight.
    // Its food thumbnails are drawn on the panel, inside the rail line.
    section(v(r-.132,.414),v(r-.132,-.769),()=>{
      B(.03,0,-.523,1.142,.036,.846,wine);
      panel(.062,1.106,-.004,-.493,.462,raisin);
      letters('Yummy Yummy Dumplings',.582,-.011,.775,.98,.066,cream,1,.004);
      letters('口口香餃子館',.582,-.012,.619,.886,.153,lemon,1,.005);
      for(const [c,z,food,count]of [[.336,.294,white,5],[.835,.294,noodle,4],
          [.336,-.012,lemon,7],[.835,-.012,red,6],[.336,-.327,leaf,4],[.835,-.327,white,6]]){
        roundel(c,-.011,z,.136,cream,13,.229);
        roundel(c,-.014,z,.111,food===white?oak:raisin,13,.195);
        for(let j=0;j<count;j++){
          const a=j*Math.PI*2/count;
          const u=c+.118*Math.cos(a),p=z+.057*Math.sin(a);
          if(food===white||food===noodle){
            // Crescent-shaped wrappers, folded seam and pleats.
            roundel(u,-.018,p,.036,food,11,.056);
            roundel(u,-.019,p-.014,.023,cream,10,.043);
            for(const k of [-1,0,1]){
              const v=u+.019*k;
              panel(v-.003,v+.003,-.021,p+.011,p+.03-.005*Math.abs(k),noodle);
            }
            roundel(u+.019,-.022,p-.018,.006,leaf,5,.009);
          }else{
            roundel(u,-.018,p,.036,food,9,.057);
            for(const k of [-1,1]){
              const s=k*.009;
              roundel(u+s,-.019,p+s,.019,k===1?orange:leaf,6,.028);
            }
            panel(u-.017,u+.029,-.021,p-.004,p+.004,noodle);
          }
        }
        roundel(c,-.021,z,.031,leaf,7,.044);
        panel(c-.108,c+.108,-.019,z-.149,z-.133,white);
      }
    });
    // Put 81 above the projecting menu. The old plate pierced the
    // Chinese title and the edge of the dumpling illustration.
    B(r-.198,-.062,.926,r+.09,.082,1.116,lemon);
    letters('81',r-.056,-.077,1.036,.21,.121,cobalt,1);
    B(m+.091,1.067,low,m+.586,3.581,low+.866,iron);
    B(m+.078,1.051,low+.854,m+.632,3.624,low+.929,oak);
    for(let j=0;j<5;j++){
      const y=1.293+j*.441;
      B(m+.119,y,low+.927,m+.418,y+.285,low+.969,tin);
      pole(m+.464,y+.08,low+.928,low+1.078,.041,j%2?lemon:wine,7);
      B(r-.252,y,low+.176,r-.121,y+.377,low+1.462,slate);
      B(r-.327,y,low+.476,r-.107,y+.379,low+.533,tin);
    }
    for(const x of [m+.683,r-.574])
      B(x-.223,3.722,low+.947,x+.221,3.839,low+1.542,cobalt);
    mould(m + 0.079, r - 0.084, 0.325, 0.529, 0.781, 1.152, cobalt);
    panel(m + 0.113, r - 0.121, 0.318, 0.817, 1.11, ivory);
    letters('CMT8', m + 0.429, 0.309, 0.969, 0.52, 0.196, cobalt, 1, 0.007);
    letters('SAIGON STREET EATS', c + 0.284, 0.31, 1.029, 1.089, 0.095, cobalt, 1);
    letters('VIETNAMESE', c + 0.284, 0.31, 0.911, 0.623, 0.057, iron, 2);
    lamp(c, 0.979, 0.924, 2.328, 0.481, 0xffc777);
  } else if (no === '79') {
    // Bamboo steamers form separate short stacks on the red takeaway bench.
    B(l+1.649,1.492,high,r-.229,2.192,high+.766,wine);
    B(l+1.586,1.451,high+.76,r-.177,2.214,high+.801,oak);
    for(const [x,n]of [[l+1.92,3],[l+2.44,4],[r-1.334,2],[r-.737,3]]){
      for(let j=0;j<n;j++){
        const z=high+.802+j*.103;
        pole(x,1.769,z,z+.098,.223,noodle,14);
        pole(x,1.769,z+.082,z+.099,.227,oak,14);
      }
      B(x-.051,1.723,high+.802+n*.103,x+.045,1.813,high+.838+n*.103,oak);
    }
    dining(m+.073,r,low,red);
    for(const x of [m+.398,r-.436]){
      B(x-.285,2.956,low,x+.281,3.555,low+.422,wine);
      B(x-.301,3.548,low,x+.293,3.612,low+.942,red);
    }
    B(m + 0.118, 0.396, 0.826, r - 0.11, 0.751, 1.291, wine);
    letters('口口香餃子館', c, 0.387, 1.054, 1.864, 0.243, ivory, 1);
    for (let i = 0; i < 3; i++) {
      const x = m + 0.382 + i * 0.652;
      B(x - 0.231, 0.667, 1.883, x + 0.231, 0.716, 2.467, wine);
      roundel(x, 0.658, 2.219, 0.159, white, 12);
      for (const q of [-1, 0, 1]) roundel(x + 0.077 * q, 0.652, 2.22, 0.061, noodle, 7, 0.037);
    }
  } else if (no === '77') {
    dining(l + 1.172, r, high, wine);
    // Tian Jin. A right-hand preparation bench, stacked bowls, steam hood
    // and a short shelf leave more than a metre between bench and wall.
    B(r-.632,1.213,low,r-.18,3.697,low+.884,steel);
    B(r-.693,1.194,low+.872,r-.132,3.733,low+.931,tin);
    for(let i=0;i<4;i++){
      const y=1.446+.512*i;
      for(let j=0;j<3+i%2;j++)
        rod(v(r-.431,y,low+.933+j*.052),v(r-.431,y,low+1.021+j*.052),.061,cream,9,.121);
    }
    B(r-.861,1.623,low+1.646,r-.118,3.754,low+1.814,zinc);
    B(m+.367,3.471,low+.316,r-.774,3.85,low+.751,iron);
    B(m+.268,3.462,low+.748,r-.702,3.981,low+.834,oak);
    letters('TIAN JIN',m+.743,3.453,low+1.31,.89,.157,red,2);
    mould(m + 0.068, r - 0.056, 0.427, 0.775, 0.788, 1.253, wine);
    letters('TIAN JIN', c, 0.416, 1.023, 1.406, 0.243, white, 2);
    for (const x of [m + 0.293, r - 0.389]) {
      pole(x, 1.151, 3.367, 4.081, 0.014, iron, 6);
      pole(x, 1.151, 3.108, 3.432, 0.137, red, 12);
      pole(x, 1.151, 3.042, 3.109, 0.057, lemon, 8);
    }
  } else {
    service(l + 1.239, r, high, true);
    // Po Sung Herbs. The barred window sits in front of the amber sill.
    // Include horizontal spacers, the vinyl number and the soffit lights.
    for(let x=l+1.434;x<r-.095;x+=.171)pole(x,.662,sillTop,3.344,.012,tin,5);
    for(const z of [sillTop+.086,2.668,3.247])
      B(l+1.382,.646,z,r-.095,.677,z+.027,tin);
    for(const x of [l+1.381,l+2.742,r-.104]){
      B(x-.034,.592,sillTop,x+.034,.723,3.414,steel);
      B(x-.011,.584,sillTop,x+.012,.597,3.411,cream);
    }
    letters('75 HURON',r-.852,.576,2.384,1.104,.166,white,1,.006);
    for(const x of [l+.644,l+1.847,r-1.011]){
      pole(x,-.623,3.691,3.744,.09,iron,10);
      pole(x,-.623,3.68,3.696,.069,ivory,10);
    }
    // Lemon Holistic. Non-photographic emblem on the separate picture
    // panel. The right panel carries both lines and an address strip.
    const a=m+.066,b=r-.068,p=a+(b-a)*.301,k=(p+b)*.5;
    B(a,.388,.784,b,.846,1.382,wine);
    panel(a+.008,p,.371,.802,1.364,noodle);
    // Illustrated spa emblem on the board. Profile above a rolled towel.
    const rose=paint(0xd6b496), petal=paint(0xc4a3c5);
    panel(a+.012,p-.008,.368,.807,1.354,milk);
    roundel(a+.235,.365,1.176,.169,raisin,20,.197);
    roundel(a+.284,.361,1.114,.13,rose,21,.141);
    roundel(a+.356,.36,1.082,.047,rose,9,.091);
    roundel(a+.156,.356,1.199,.131,raisin,17,.096);
    roundel(a+.268,.355,1.139,.017,raisin,15,.045);
    roundel(a+.266,.353,1.15,.018,rose,15,.051);
    roundel(a+.37,.354,1.033,.008,wine,9,.03);
    for(let i=0;i<4;i++){
      roundel(a+.396+i*.034,.355,1.257-.018*i,.083-i*.008,rose,9,.014);
    }
    roundel(a+.283,.35,.965,.055,white,18,.239);
    for(const [u,z] of [[.093,.92],[.38,.893],[.219,.859]]){
      roundel(a+u+.038,.345,z,.021,leaf,9,.066);
      for(let j=0;j<5;j++){
        const k=j*1.257;
        roundel(a+u+.034*Math.cos(k),.343,z+.036*Math.sin(k),.022,petal,7,.024);
      }
      roundel(a+u,.338,z,.013,lemon,7);
    }
    letters('LEMON HOLISTIC',k,.371,1.255,b-p-.039,.113,lemon,1);
    letters('檸檬健康中心',k,.372,1.066,b-p-.147,.121,white,1);
    panel(p,b,.374,.798,.956,lemon);
    letters('75 HURON ST',p+.311,.361,.886,.563,.073,wine,1);
    letters('416 901 8689',b-.321,.357,.886,.592,.071,wine,1);
    B(m+.128,1.388,low,m+.503,3.569,low+.575,oak);
    B(m+.103,1.364,low+.572,m+.521,3.601,low+.644,cream);
    for(let j=0;j<5;j++)pole(m+.319,1.546+j*.146,low+.643,low+.819,.056,j%2?raisin:white,9);
    for(let j=0;j<8;j++)B(r-.247,1.349+j*.309,low,r-.141,1.54+j*.309,low+1.834,j%2?cream:noodle);
  }
  // Light boxes and brickwork separating upper apartments from the shops.
  const x = (l + r) / 2;
  panel(l, r, 0.014, end, 4.524, orange);
  B(l, -1.617, 3.743, r, 0.814, end, white);
  for (const a of [l + 0.357, x, r - 0.345]) pole(a, -1.113, 3.721, 3.745, 0.079, ivory, 8);
  lamp(x, -0.805, 3.647, 3.227, 0.517, 0xffda9b);
  if (no === '81') {
    mould(l + 0.034, m + 0.424, -1.72, -1.46, 3.715, 4.407, iron);
    panel(l + 0.087, m + 0.377, -1.741, 3.781, 4.356, royal);
    letters('Lait Night', (l + m + 0.427) * 0.5, -1.758, 4.067, 2.174, 0.379, ivory, 0, 0.012);
    B(l + 0.208, 0.718, 2.117, l + 1.263, 0.749, 2.193, white);
    letters('OPEN', l + 0.696, 0.706, 2.294, 0.467, 0.12, red, 2);
  } else if (no === '79') {
    B(l + 0.081, -1.788, 3.533, r - 0.113, -1.556, 4.311, wine);
    letters('Yummy Yummy Dumplings', x, -1.807, 4.062, r - l - 0.632, 0.194, cream, 1);
    letters('口口香餃子館', x, -1.807, 3.739, 2.034, 0.243, ivory, 1);
  } else if (no === '77') {
    B(l + 0.192, -1.673, 3.689, m + 0.496, -1.549, 4.402, slate);
    letters('天津家鄉風味', (l + m + 0.473) * 0.5, -1.686, 4.172, 2.319, 0.244, red, 1);
    letters('HOMEMADE FLAVOUR', (l + m + 0.473) * 0.5, -1.686, 3.886, 2.374, 0.152, cream, 1);
  } else {
    B(l + 0.12, -1.706, 3.675, r - 0.155, -1.522, 4.469, wine);
    panel(l + 0.164, r - 0.201, -1.732, 3.712, 4.417, ivory);
    letters('普生藥材', x, -1.75, 4.203, 2.813, 0.326, red, 1);
    letters('PO SUNG HERBS & HEALTH FOOD', x, -1.759, 3.896, r - l - 0.614, 0.149, wine, 1);
    // Double-faced blade below the soffit, projected towards the kerb.
    // Leave the full width of the top landing clear on the south side.
    B(l + 0.008, -1.568, 2.614, l + 0.124, 0.097, 3.549, steel);
    for (const side of [-1, 1]) {
      const px = l + (side < 0 ? 0.008 : 0.124);
      section(v(px, -0.751 - 0.817 * side), v(px, -0.751 + 0.817 * side), () => {
        panel(0.021, 1.613, -0.003, 2.638, 3.522, white);
        letters('PO SUNG HERBS', 0.817, -0.014, 3.377, 1.456, 0.177, wine, 1, 0.005);
        letters('& HEALTH FOOD STORE', 0.817, -0.013, 3.181, 1.438, 0.099, iron, 1, 0.005);
        panel(0.041, 1.593, -0.009, 3.061, 3.079, wine);
        letters('普生藥材行', 0.817, -0.013, 2.849, 1.463, 0.233, red, 1, 0.006);
      });
    }
    for (const p of [-1.424, -0.223]) pole(l + 0.066, p, 3.538, 3.753, 0.021, tin, 6);
  }
  upper(l, r, 4.524, no);
}

export function huronShops() {
  group('休伦街分层商铺 · 75–81 Huron');
  section(v(faceX, northY), v(faceX, northY - 19.416), () => {
    B(0, 4.727, 0.004, 19.416, 16.39, 7.511, brown);
    B(0, 0, low - 0.27, 0.115, 4.727, 7.511, orange);
    B(19.29, 0, low - 0.27, 19.416, 4.727, 7.511, orange);
    B(0.115, 0.804, 7.06, 19.29, 4.731, 7.511, brown);
    roofPanel(0.115, 19.29, 0.001, 4.742, 7.511, slate);
    // Lane return. Tapered downspout, mechanical louvres, low brick
    // plinth and coping. Small fittings are inferred from servicing needs.
    B(-0.034, 0.21, 0.124, 0.017, 16.39, 0.412, cobble);
    B(-0.061, 0.094, 7.403, 0.176, 16.386, 7.649, steel);
    B(-0.055, 1.833, 2.148, 0.004, 3.182, 2.887, iron);
    for (let j = 0; j < 9; j++) {
      const z = 2.165 + j * 0.078;
      B(-0.091, 1.869, z, -0.037, 3.148, z + 0.039, zinc);
    }
    for (const d of [4.449, 14.65]) {
      pole(-0.115, d, 0.295, 7.253, 0.062, tin, 9);
      rod(v(-0.115, d, 0.303), v(-0.262, d, 0.191), 0.062, tin, 9);
      rod(v(-0.115, d, 7.239), v(0.114, d, 7.489), 0.062, tin, 9);
      for (const z of [0.537, 2.77, 5.883, 7.038]) B(-0.184, d - 0.079, z, 0.023, d + 0.079, z + 0.043, iron);
    }
    for (const u of [4.938, 9.804, 14.567]) {
      B(u - 0.069, 0.271, 7.506, u + 0.073, 16.36, 7.648, brown);
      B(u - 0.091, 0.249, 7.638, u + 0.095, 16.381, 7.693, tin);
    }
    for (const row of levels) house(...row);
    for (const x of [2.317, 6.211, 11.421, 16.279]) {
      const y = x < 4 ? 3.506 : x < 9 ? 9.472 : x < 14 ? 12.462 : 6.267;
      B(x - 0.544, y - 0.491, 7.506, x + 0.671, y + 0.43, 7.863, steel);
      B(x - 0.572, y - 0.516, 7.839, x + 0.71, y + 0.49, 7.953, tin);
      pole(x, y, 7.943, 8.117, 0.218, iron, 12);
    }
  });
  block(faceX + 0.864, 29.554, 180.48, northY);
  for (const [l, m, r] of levels) {
    for (const p of [l, m, r]) block(faceX + nose, northY - p - 0.071, faceX + 0.869, northY - p + 0.071);
    // Each door stops on its own strike rail. The lower pair has
    // two projecting handles and a narrower central meeting stile.
    const box=(a,b,d)=>block(faceX+d,northY-b,faceX+.873,northY-a);
    box(l,m,l===levels[0][0]?.693:.721);
    box(l+1.168,l+1.212,.599);
    box(m,r,.824);
    const c=(m+r)*.5;
    box(c-.04,c+.04,.812);
    for(const x of [c-.179,c+.179])box(x-.021,x+.021,.697);
  }
}
