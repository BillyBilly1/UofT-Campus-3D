import {willisonFront} from './willison-front.js';
import {dundasDoors} from '../../../simulation/dundas-entrances.js';
import {clubPlate,gate,kimAwning,kimSteps,rose,bayFrame,chalkBrick,shopBrick} from './hong-luck.js';
import {huronFront} from './huron-porches.js';
import {vintageRow} from './vintage-row.js';
import {churchWall} from './first-baptist.js';
import {shrubLine} from './border-leaves.js';
import {herbertFront,herbertGarden} from './darcy-herbert.js';
import { dundasCourt } from './atkinson.js';
import { darcyCourt, machineCourt } from './darcy-court.js';
// 84–100 D'Arcy Street, Frederick H. Herbert row. The paired arches,
// corbelled party walls, set-back top rooms and timber balconies follow
// the 88 D'Arcy exterior photo. Secondary doors, rooms and garden-side
// joinery use each parcel's measured lot breaks and are interpretations.
import { upperDundas } from './dundas-west.js';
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
import { florist, cycle } from './fittings.js';
const salmon = paint(0xb86048, 0.0215),
  raked = paint(0xa64431, 0.0215),
  ochre = paint(0xc2874c, 0.0215),
  stone = paint(0xbea884, 0.0214),
  forest = paint(0x17463d),
  seal = paint(0x6c2228),
  sand = paint(0xbf985c, 0.0215),
  plum = paint(0x733839, 0.0215),
  haze = paint(0x70685c, 0.379);
function pediment(x, r, z, rise, m, trim) {
  const a = v(x - r, -0.118, z),
    b = v(x, -0.118, z + rise),
    c = v(x + r, -0.118, z);
  quad(a, c, b, b, m);
  for (const p of [a, c]) {
    quad(p, b, v(x, 2.266, z + 0.422), v(p.x, 2.266, z), slate);
    rod(p, b, 0.087, trim, 5);
    for (let j = 0; j < 5; j++) {
      const k = j * 0.19,
        xx = p.x * (1 - k) + b.x * k,
        zz = z + rise * k;
      B(xx - 0.063, -0.173, zz - 0.12, xx + 0.065, 0.038, zz - 0.027, trim);
    }
  }
  const l = x - 0.41,
    u = x + 0.41,
    h = z + rise * 0.469;
  chamber(l, u, z + 0.071, h, -0.534, -0.119, zinc, haze, stone, cream);
  panel(l, u, -0.417, z + 0.072, h, windowGlass);
  surround(l, u, z + 0.077, h, -0.501, -0.349, trim, 0.039);
  mould(x - 0.017, x + 0.017, -0.481, -0.36, z + 0.076, h, trim);
  mould(l - 0.089, u + 0.086, -0.586, -0.051, z - 0.036, z + 0.056, trim);
  quad(
    v(l - 0.066, -0.556, h),
    v(u + 0.066, -0.556, h),
    v(u + 0.066, 0.02, h + 0.243),
    v(l - 0.066, 0.02, h + 0.243),
    slate,
  );
}
function opening(l, r, b, t, m, frame, curve = 0, split = 1, finish = 'linen') {
  const x = (l + r) / 2,
    s = b + 0.711,
    h = t - 0.562 - curve;
  const half = Math.min((r - l) * 0.361, split === 2 ? 1.107 : 0.645),
    a = x - half,
    c = x + half;
  panel(l, a, 0, b, t, m);
  panel(c, r, 0, b, t, m);
  panel(a, c, 0, b, s, m);
  panel(a, c, 0, h, t, m);
  chamber(a, c, s, h, -0.003, 1.086, oak, haze, stone, milk);
  // Mitres wrap the panel edges. Keep a return through the full depth
  // of the jamb as an oblique line can clear the narrow sash reveal.
  for (const u of [a,c]) B(u-.012,-.007,s-.012,u+.012,1.094,h+.012,stone);
  panel(a, c, 0.147, s, h, windowGlass);
  surround(a, c, s, h, 0.065, 0.202, frame, 0.047);
  if (split > 1) mould(x - 0.038, x + 0.038, 0.049, 0.166, s, h, frame);
  const meeting = h - (h - s) * (curve ? 0.37 : 0.541);
  mould(a, c, 0.048, 0.159, meeting - 0.024, meeting + 0.039, frame);
  sill(a, c, s, stone, 0.178);
  if (curve) curved(a - 0.059, c + 0.058, h - 0.024, curve, -0.172, -0.004, 0.153, raked, cream, 11);
  else mould(a - 0.073, c + 0.073, -0.114, 0.026, h, h + 0.183, stone);
  if(finish==='lowseat'){
    B(a+.022,.689,s,c-.041,1.05,s+.273,forest);
    B(a+.037,.921,s+.248,c-.048,1.077,s+.697,sea);
    B(x-.429,.702,s+.278,x-.149,.951,s+.562,cream);
    panel(a+.073,c-.058,1.081,s+.714,h-.135,redOak);
    panel(a+.179,x+.09,1.076,s+.879,h-.287,cream);
    panel(a+.251,x-.043,1.071,s+.973,h-.513,forest);
    const p=c-.317;
    pole(p,.493,s,s+1.392,.023,brass,6);
    rod(v(p,.493,s+1.163),v(p,.493,s+1.468),.211,daylight,10,.102);
  }else if(finish==='sideboard'){
    B(a+.052,.58,s,c-.054,1.023,s+.508,redOak);
    for(const d of [a+.085,x+.032]){
      panel(d,d+half-.118,.574,s+.067,s+.432,oak);
      B(d+.116,.543,s+.364,d+.198,.598,s+.396,brass);
    }
    B(a+.033,.527,s+.506,c-.034,1.043,s+.571,milk);
    B(x-.347,.751,s+.569,x-.179,.932,s+1.047,forest);
    panel(a+.094,c-.126,1.079,s+.71,h-.139,sea);
    B(x+.11,.794,s+.569,x+.407,.946,s+.629,slate);
    B(x+.131,.782,s+.627,x+.411,.937,s+.713,cream);
  }else if (finish === 'studio') {
    // EyeDot's second-floor workspace above the kung fu club.
    // A roll of seamless paper, a camera with tripod, and a softbox.
    B(a+.036,.921,s+.017,c-.039,1.073,h-.049,cream);
    rod(v(a+.113,.833,h-.129),v(c-.112,.833,h-.129),.066,milk,9);
    panel(a+.137,c-.137,.884,s+.055,h-.103,milk);
    const t=x-.358,u=x+.557,cz=s+.738,lz=s+1.109;
    for(const [dx,dy] of [[-.247,-.082],[.221,-.116],[.053,.232]])
      rod(v(t+dx,.513+dy,s),v(t,.513,cz),.018,iron,5);
    pole(t,.513,cz-.06,cz+.064,.083,tin,8);
    B(t-.134,.413,cz+.048,t+.15,.594,cz+.227,iron);
    B(t-.063,.439,cz+.22,t+.047,.574,cz+.263,slate);
    rod(v(t,.451,cz+.135),v(t,.284,cz+.135),.085,black,11);
    rod(v(t,.282,cz+.135),v(t,.274,cz+.135),.071,sea,11);
    B(u-.158,.514,s,u+.15,.681,s+.043,iron);
    pole(u,.608,s+.035,lz,.021,iron,6);
    rod(v(u,.724,lz),v(u-.052,.391,lz),.078,iron,8,.369);
    rod(v(u-.052,.394,lz),v(u-.054,.375,lz),.344,daylight,8);
  } else if (finish === 'hall78' || finish === 'hall102') {
    const l78 = finish==='hall78';
    const z=h-(h-s)*(l78?.16:.34);
    panel(a+.021,c-.021,.349,z,h,l78?stone:cream);
    B(a+.02,.336,z-.031,c-.02,.373,z+.017,oak);
    if(l78){
      B(a+.083,.411,s,x+.13,.989,s+.272,forest);
      B(a+.071,.838,s+.205,x+.139,1.032,s+.701,forest);
      B(a+.151,.451,s+.269,x+.053,.873,s+.327,sea);
      const u=c-.256;
      pole(u,.73,s,s+.944,.025,tin,6);
      pole(u,.73,s+.852,s+1.038,.179,daylight,9);
      pole(u,.73,s+1.031,s+1.064,.19,cream,9);
    }else{
      B(a+.075,.719,s,c-.078,1.062,s+.614,oak);
      for(const d of [s+.084,s+.348]){
        B(a+.087,.483,d,c-.089,.752,d+.049,cream);
        for(const [n,m] of [slate,plum,ink,cream,sea].entries()){
          const p=(d<s+.2?a+.139:x+.053)+n*.074;
          B(p,.501,d+.045,p+.069,.74,d+.202+(n%3)*.023,m);
        }
      }
      B(a+.066,.458,s+.607,c-.079,1.067,s+.664,oak);
      B(a+.163,.514,s+.662,a+.48,.88,s+.729,sea);
    }
  } else if (finish === 'books' && half > 0.541) {
    mould(x - 0.476, x + 0.476, 0.526, 1.029, s, s + 0.273, redOak);
    for (let k = 0; k < 7; k++) {
      const p = x - 0.423 + k * 0.076;
      B(
        p,
        0.616,
        s + 0.273,
        p + 0.063,
        0.811,
        s + 0.485 + (k === 3 ? 0.097 : 0),
        [sea, deep, cream, redOak, oak, slate, plum][k],
      );
    }
    pole(x + 0.239, 0.687, s + 0.274, s + 0.648, 0.021, brass, 5);
    rod(v(x + 0.239, 0.687, s + 0.646), v(x + 0.239, 0.687, s + 0.807), 0.121, cream, 7, 0.085);
  } else if (finish === 'blind') {
    panel(a + 0.028, c - 0.027, 0.373, h - (h - s) * 0.671, h, cream);
    for (let z = h - (h - s) * 0.671; z < h - 0.03; z += 0.114) panel(a + 0.028, c - 0.027, 0.368, z, z + 0.017, tin);
  } else if (finish === 'fern') {
    pole(x - 0.093, 0.417, s, s + 0.172, 0.135, terracotta, 7);
    for (let i = -3; i <= 3; i++) {
      const p = v(x + i * 0.093, 0.389, s + 0.581 - 0.034 * Math.abs(i));
      quad(
        v(x - 0.094, 0.418, s + 0.164),
        p,
        v(p.x + 0.067, 0.411, p.z - 0.103),
        v(p.x + 0.067, 0.411, p.z - 0.103),
        i < 0 ? forest : sea,
      );
    }
  } else
    for (const [p, q] of [
      [a + 0.035, a + half * 0.416],
      [c - half * 0.461, c - 0.036],
    ])
      flutes(p, q, s, h, 0.366, 4, cream, stone);
}
function entrance(l, r, t, num, m, door, arch = true) {
  const x = (l + r) / 2,
    half = Math.min(0.666, (r - l) * 0.413),
    a = x - half,
    b = x + half,
    h = Math.min(t - 0.396, 2.713);
  panel(l, a, 0, 0.027, t, m);
  panel(b, r, 0, 0.027, t, m);
  panel(a, b, 0, h, t, m);
  chamber(a, b, 0.154, h, 0, 0.655, cast, haze, stone, milk);
  mould(a, b, -0.118, 0.664, 0.078, 0.198, stone);
  mould(a - 0.031, b + 0.028, -0.157, 0.629, 0.194, 0.234, chalk);
  const s = 0.241,
    head = h - 0.359;
  panel(a, b, 0.525, s, h, glass);
  surround(a, b, s, h, 0.396, 0.578, door, 0.051);
  mould(a, b, 0.403, 0.542, head - 0.037, head + 0.049, door);
  mould(a + 0.022, b - 0.024, 0.438, 0.556, s, 1.13, door);
  for (const p of [x - half * 0.473, x + half * 0.471]) {
    surround(p - half * 0.351, p + half * 0.353, s + 0.147, 0.976, 0.401, 0.478, door, 0.026);
    panel(p - half * 0.283, p + half * 0.28, 0.427, s + 0.221, 0.923, gunmetal);
  }
  mould(x - 0.017, x + 0.018, 0.413, 0.551, 1.119, head, door);
  mould(a + 0.021, b - 0.021, 0.438, 0.542, 1.688, 1.72, door);
  pole(b - 0.118, 0.343, 0.905, 1.266, 0.021, brass, 6);
  for (const z of [0.938, 1.243]) rod(v(b - 0.118, 0.346, z), v(b - 0.118, 0.486, z), 0.02, brass, 5);
  if (num) {
    mould(x - 0.277, x + 0.284, 0.405, 0.47, head + 0.067, head + 0.277, ink);
    letters(num, x, 0.384, head + 0.171, 0.432, 0.138, cream, 0);
  }
  if (arch) curved(a - 0.056, b + 0.049, h - 0.096, 0.312, -0.147, -0.004, 0.164, m, cream, 13);
  else {
    mould(a - 0.138, b + 0.144, -0.406, 0.048, h - 0.028, h + 0.128, door);
    for (const p of [a - 0.048, b + 0.044]) rod(v(p, 0, h - 0.347), v(p, -0.361, h + 0.027), 0.031, door, 5);
  }
}
const ink = paint(0x272426);
function arcy(l, r, h, num, reverse, brick, trim, finish, veranda) {
  const span = r - l,
    front = Math.min(h * 0.442, 3.467),
    upper = h > 8.23 ? h - 2.343 : h;
  const cut = l + span * (reverse ? 0.371 : 0.625);
  if (reverse) {
    entrance(l, cut, front, num, brick, trim);
    opening(cut, r, 0, front, brick, trim, 0.279, 2, finish);
  } else {
    opening(l, cut, 0, front, brick, trim, 0.279, 2, finish);
    entrance(cut, r, front, num, brick, trim);
  }
  const pair = span > 4.33;
  if (pair) {
    opening(l, cut, front, upper, brick, trim, 0.087, 1, finish === 'blind' ? 'linen' : 'blind');
    opening(cut, r, front, upper, brick, trim, 0.117, 1, 'linen');
  } else opening(l, r, front, upper, brick, trim, 0.165, 2, 'blind');
  if (upper < h) {
    opening(l, r, upper, h, brick, trim, 0.094, 2, 'linen');
    if (veranda) {
      mould(l + 0.136, r - 0.154, -0.943, 0.062, upper - 0.153, upper + 0.011, cream);
      rail(l + 0.179, r - 0.183, -0.847, upper, 0.878, trim);
      for (const p of [l + 0.226, r - 0.224]) {
        B(p - 0.055, -0.867, upper, p + 0.055, -0.747, h - 0.212, trim);
        rod(v(p, -0.826, h - 0.708), v(p, -0.096, h - 0.196), 0.033, trim, 6);
      }
      mould(l + 0.007, r - 0.014, -0.971, 0.092, h - 0.229, h - 0.091, cream);
    }
  }
  // The north and south terraces do not share a continuous rhythm
  // of twin gables. Keep the timber balconies along the Herbert row.
  if (!veranda) {
    if (['91', '85', '81', '100'].includes(num)) {
      mould(l + 0.027, r - 0.018, -0.237, 0.173, h - 0.191, h + 0.106, brick);
      mould(l + 0.015, r - 0.029, -0.295, 0.211, h + 0.088, h + 0.193, stone);
      for (const p of [l + 0.218, r - 0.223]) mould(p - 0.156, p + 0.153, -0.248, 0.179, h + 0.158, h + 0.412, stone);
      if (num === '91' || num === '81')
        for (const p of [l + 0.337, r - 0.329]) pole(p, 0.423, h - 0.071, h + 0.833, 0.136, terracotta, 6);
    } else if (num === '77' || num === '89') {
      pediment((l + cut) / 2, (cut - l) * 0.469, h - 0.201, 1.563, brick, cream);
      mould(cut, r, -0.242, 0.071, h - 0.176, h - 0.032, trim);
    } else pediment((l + r) / 2, Math.min(1.669, span * 0.371), h - 0.194, 1.197, brick, trim);
  }
  const a = reverse ? cut : l,
    b = reverse ? r : cut,
    win = (a + b) * 0.5;
  const dx = reverse ? (l + cut) * 0.5 : (cut + r) * 0.5;
  if (['96', '100', '90', '81', '85'].includes(num)) {
    mould(a + 0.087, b - 0.087, -0.114, 0.037, 0.144, 0.361, limestone);
    mould(a + 0.221, b - 0.22, -0.322, -0.001, 0.389, 0.631, num === '90' ? prussian : forest);
    for (const p of [win - 0.237, win + 0.279]) florist(p, -0.157, 0.637, 5);
    for (let z of [1.276, 1.457, 1.646]) mould(dx - 0.422, dx + 0.417, 0.34, 0.417, z, z + 0.037, trim);
  } else if (['98', '94', '87', '83', '79'].includes(num)) {
    for (const p of [a + 0.145, b - 0.156]) courses(p - 0.111, p + 0.114, 0.133, front - 0.097, -0.132, 0.228, stone);
    mould(a + 0.098, b - 0.108, -0.282, 0.095, front - 0.31, front - 0.176, trim);
    for (let j = -2; j <= 2; j++) rod(v(dx, 0.332, 2.137), v(dx + j * 0.219, 0.34, 2.334), 0.018, cream, 5);
    mould(dx - 0.222, dx + 0.221, 0.354, 0.419, 0.739, 0.813, brass);
  }
  if (['88', '92', '93', '89'].includes(num)) {
    mould(a + 0.041, b - 0.042, -0.179, 0.084, 0.136, 0.531, stone);
    for (let p of [win - 0.372, win + 0.376]) {
      mould(p - 0.258, p + 0.256, -0.207, -0.092, 0.224, 0.446, iron);
      for (let z of [0.243, 0.304, 0.368]) mould(p - 0.229, p + 0.228, -0.223, -0.196, z, z + 0.038, tin);
    }
    for (const p of [dx - 0.392, dx + 0.381]) pole(p, 0.351, 1.155, 2.297, 0.026, seal, 6);
  }
  for (const p of [l + 0.107, r - 0.111]) {
    mould(p - 0.089, p + 0.089, -0.073, 0.047, 0.18, h - 0.111, brick);
    for (const z of [0.779, front - 0.269, front, h - 0.667, h - 0.377])
      mould(p - 0.126, p + 0.126, -0.121, 0.048, z, z + 0.118, stone);
  }
  mould(l, r, -0.114, 0.016, front - 0.096, front + 0.023, stone);
  for (let p = l + 0.224; p < r - 0.073; p += 0.319)
    mould(p - 0.066, p + 0.067, -0.137, -0.005, h - 0.372, h - 0.192, trim);
}
function stairBay(w, h, m, trim, num, basement = false) {
  const top = Math.min(3.433, h * 0.506);
  entrance(0, w, top, num, m, trim, false);
  opening(0, w, top, h, m, trim, 0.165, 1, basement ? 'linen' : 'blind');
  if (basement) {
    for (const p of [0.159, w - 0.188]) courses(p - 0.11, p + 0.116, 0, top - 0.09, -0.086, 0.311, stone);
  } else scupper(w - 0.117, -0.137, h, tin);
}
function northStores(id, i, w, h) {
  // 548 Dundas. The 548A entrance point (OAR 14209322) aligns with
  // the narrow stair at the west end. Hong Luck occupies street level
  // (MUSICultures 42/1), with EyeDot above (luma.com/tg16x29q).
  // Use the right-hand paired door below the outer fascia of 548.
  let specs;
  if (id === 140184 && i === 1)
    specs = [
      [0, 2.087, '548A', 'EYE DOT STUDIO', iron, 'upstairs'],
      [2.087, 6.664, '548', 'HONG LUCK', bayFrame, 'dojo'],
      [6.664, w, '546', 'KIM VIETNAMESE', ruby, 'pho'],
    ];
  else if (id === 140634 && i === 2)
    specs = [
      [0, 3.164, '544', 'HAIR SALON', grape, 'hair'],
      [3.164, 7.124, '544', 'G.S. VIDEO', prussian, 'media'],
      [7.124, w, '542', 'SHINING GOLD', deep, 'herbs'],
    ];
  else if (id === 140633 && i === 2)
    specs = [
      [0, 6.697, '538', 'BANH MI BA LE 2', forest, 'bread'],
      [6.697, w, '536', 'KL KITCHEN', ruby, 'fish'],
    ];
  else return false;
  for (const [a, b, no, title, trim, type] of specs) {
    const x = (a + b) / 2,
      r = b - 0.102,
      l = a + 0.104,
      z = 2.861,
      top = 3.809;
    const m = id === 140634 ? salmon : id === 140633 ? ochre : type==='pho'?shopBrick:rose;
    chamber(l, r, type==="pho"?.396:.142, z, 0, 2.864, cast, m, deep, cream);
    for (const p of [a + 0.052, b - 0.051]) mould(p - 0.052, p + 0.052, -0.119, 0.252, 0.107, top, m);
    const door = type==='pho'?dundasDoors.kitchen.u:type==='dojo'?dundasDoors.club.u: type === 'upstairs' ? x : type === 'bread' || type === 'hair' || type === 'fish' ? l + 0.618 : r - 0.675;
    if(type==='dojo'){
      const {club,side}=dundasDoors;
      portal(l,5.106,.151,z,club.u-club.w/2,club.u+club.w/2,.125,trim,no,.37);
      B(5.13,-.086,.135,5.276,.632,z,rose);
      portal(5.314,r,.151,z,side.u-side.w/2,side.u+side.w/2,.125,iron,null,.38);
    }else if(type==='pho'){
      const {u,d,w,z:level}=dundasDoors.kitchen;
      portal(l,r,level,z,u-w/2,u+w/2,d-.419,iron,no,.861);
      kimSteps(l,r);
    }else portal(l,r,.151,z,door-.527,door+.527,.125,trim,no,.37);
    const u = type === 'bread' || type === 'hair' || type === 'fish' ? x + 0.562 : x - 0.57;
    if(type==='dojo')clubPlate(l,r);
    else if(type==='pho')kimAwning(l,r);
    else{
      mould(l, r, -0.188, 0.081, z, 3.664, trim);
      letters(title, x, -0.212, 3.288, r - l - 0.236, type === 'upstairs' ? 0.149 : 0.273, milk, 1, 0.024);
    }
    mould(a, b, -0.31, 0.104, 3.652, 3.745, iron);
    panel(a, b, 0, 3.736, top, m);
    if (type === 'upstairs') {
      gate();
      for (let j = 0; j < 7; j++) {
        const y=.927+j*.236,t=.28+j*.174;
        B(l+.061,y,.155,r-.065,y+.232,t,cast);
        B(l+.053,y-.025,t-.023,r-.058,y+.056,t+.011,oak);
      }
      rod(v(l+.117,.796,1.16),v(l+.117,2.643,2.397),.031,iron,7);
      for(const [y,t] of [[.96,1.261],[2.437,2.26]])
        rod(v(l,y,t-.088),v(l+.117,y,t),.019,tin,5);
      B(r-.103,.912,.93,r-.022,1.453,1.809,slate);
      B(l+.072,2.384,2.727,r-.079,2.632,2.858,daylight);
      letters('2ND FLOOR',x,-.232,3.057,1.066,.126,milk,1,.027);
    } else if (type === 'dojo') {
      // Red training drum on crossed frame with copper tacks and handles.
      // The particular arrangement of training equipment is inferred.
      // Side rack for practice pads and the support keeping the old
      // staff rail from appearing suspended in the back of the room.
      B(l+.059,2.714,.143,l+1.166,2.859,2.617,redOak);
      for(const z of [.593,1.183,2.354])B(l+.117,2.458,z,l+1.119,2.781,z+.041,brass);
      B(l+1.168,2.693,.141,l+2.764,2.862,2.651,stone);
      panel(l+1.221,l+2.621,2.68,1.993,2.553,seal);
      panel(l+1.307,l+2.569,2.666,2.075,2.481,cream);
      for(const u of [l+.136,l+1.11])B(u-.021,2.492,.209,u+.029,2.565,2.41,iron);
      for(const z of [.223,.656,1.096,1.477,1.864]){
        B(l+.009,1.693,z,l+.421,2.267,z+.047,oak);
        if(z<1.8){
          B(l+.088,1.733,z+.046,l+.361,2.169,z+.194,z>.8?iron:seal);
          B(l+.134,1.792,z+.19,l+.338,2.102,z+.303,z>.8?seal:stone);
        }
      }
      for(const y of [1.726,2.191])B(l+.036,y,.139,l+.107,y+.036,1.944,brass);
      const cx=l+.825,cy=1.068;
      for (const side of [-1,1]){
        for(const dy of [-.24,.24])
          rod(v(cx+side*.393,cy+dy,.147),v(cx-side*.299,cy+dy,.57),.045,redOak,4);
        rod(v(cx+side*.298,cy-.267,.523),v(cx+side*.298,cy+.264,.523),.056,redOak,4);
      }
      pole(cx,cy,.537,.581,.351,brass,16);
      rod(v(cx,cy,.564),v(cx,cy,.813),.36,ruby,16,.416);
      rod(v(cx,cy,.812),v(cx,cy,1.093),.416,seal,16,.365);
      pole(cx,cy,1.079,1.119,.373,oak,16);
      pole(cx,cy,1.117,1.149,.361,cream,16);
      for(let i=0;i<11;i++){
        const y=cy-.392*Math.sin(i*Math.PI/10),x=cx+.392*Math.cos(i*Math.PI/10);
        roundel(x,y,1.052,.019,brass,6);
      }
      for(const d of [-1,1])
        rod(v(cx+d*.308,cy-.131,1.183),v(cx-d*.289,cy+.101,1.157),.015,oak,7);
      // Wall-mounted practice post with three arms. Keep a clear route
      // from the glazed right door towards the rear of the hall.
      const px=l+.956;
      for(const h of [.519,1.647]){
        B(px-.51,1.882,h-.042,px+.493,2.058,h+.044,redOak);
        for(const d of [-1,1])B(px+d*.4-.059,1.965,h-.083,px+d*.4+.058,2.862,h+.091,slate);
      }
      pole(px,1.849,.314,1.967,.14,oak,11);
      for(const [dx,h] of [[-.322,1.477],[.333,1.382],[.05,.973]])
        rod(v(px,1.811,h),v(px+dx,1.495,h+.057),.044,redOak,8,.027);
      rod(v(px,1.826,.643),v(px-.058,1.533,.514),.054,redOak,8);
      rod(v(px-.058,1.533,.514),v(px-.044,1.577,.239),.049,redOak,8);
      B(l+.077,2.398,.146,l+1.079,2.808,.321,slate);
      for(let i=0;i<5;i++) {
        const a=l+.145+i*.143;
        rod(v(a,2.63,.307),v(a+.201,2.647,2.398-i*.138),.018,oak,7);
      }
      B(l+.074,2.491,1.152,l+1.125,2.581,1.224,redOak);
      B(l+.106,.688,2.735,door-.621,1.02,2.853,daylight);
      for(const p of [l+.245,door-.803])B(p-.031,.792,2.847,p+.031,.876,z,tin);
      B(door-.658,2.641,.16,r-.057,2.852,2.396,iron);
      panel(door-.544,r-.129,2.629,.257,2.329,redOak);
      panel(door-.493,r-.176,2.623,1.07,2.22,deep);
    } else if (type === 'pho' || type === 'fish') {
      const room=r-1.718,floor=type==='fish'?.156:.399;
      if(type==='pho')booth(room,1.659,floor,2.651,seal,oak);
      for (const p of type === 'fish' ? [u + 1.661] : [room-.656,room+.639]) {
        pole(p,1.173,floor,floor+.687,.052,iron,7);
        pole(p,1.173,floor+.665,floor+.768,.457,oak,10);
        bowls(p,1.164,floor+.77,2,milk);
        stool(p,.582,floor-.001,redOak);
        pole(p, 1.044, 2.42, z, 0.018, brass, 5);
        bevel(p, 1.044, 2.108, 0.162, 0.337, type === 'pho' ? ruby : lemon, 9);
      }
      if(type==='pho'){
        const g=door+.866;
        B(g,2.297,.395,r-.083,2.826,2.527,forest);
        B(g+.037,2.283,1.466,r-.059,2.521,1.532,oak);
        for(const u of [g+.302,g+.471,g+.696])pole(u,2.354,1.532,1.793,.059,u<g+.5?cream:lemon,6);
        B(g+.075,2.107,2.291,r-.063,2.543,2.39,deep);
        B(g+.167,2.136,2.259,r-.093,2.263,2.295,daylight);
      }
      if (type === 'fish') {
        B(l+1.248,2.768,.167,r-.198,2.868,2.514,deep);
        B(l+1.269,2.165,.161,u+.781,2.801,1.059,oak);
        B(l+1.232,2.097,1.049,u+.819,2.807,1.146,tin);
        B(l+1.263,2.144,2.164,u+.833,2.808,2.393,iron);
        B(l+1.313,2.171,2.131,u+.702,2.316,2.171,daylight);
        for(const p of [u-.627,u+.17]){
          pole(p,2.439,1.143,1.519,.257,tin,10);
          pole(p,2.439,1.517,1.578,.268,zinc,10);
          pole(p,2.439,1.576,1.659,.056,iron,7);
        }
        mould(u - 0.983, u + 0.966, 0.755, 1.311, 0.298, 0.911, prussian);
        surround(u - 0.992, u + 0.984, 0.858, 1.541, 0.719, 0.816, tin, 0.063);
        panel(u - 0.971, u + 0.977, 0.828, 0.867, 1.489, glass);
        for (let n = -2; n <= 2; n++)
          roundel(u + n * 0.338, 0.94, 1.063 + (n === 1 ? 0.197 : 0), 0.067, orange, 9, 0.118);
      }
    } else if (type === 'hair') {
      roundel(u, 1.646, 1.768, 0.599, brass, 17);
      roundel(u, 1.638, 1.767, 0.554, tin, 17);
      stool(u, 0.94, 0.166, deep);
      bottles(u - 0.574, u + 0.608, 1.447, 0.908, 7, [ruby, sea, milk]);
      B(u - 0.579, 1.377, 0.832, u + 0.612, 1.688, 0.903, black);
    } else if (type === 'bread') {
      const split=l+3.284;
      B(l+1.29,.628,.159,split,1.412,1.039,forest);
      B(l+1.246,.583,1.027,split+.049,1.463,1.112,cream);
      B(l+1.589,.948,1.112,l+1.67,1.055,1.388,tin);
      B(l+1.407,.886,1.241,l+1.845,.972,1.576,iron);
      panel(l+1.436,l+1.804,.88,1.279,1.542,sea);
      for(const p of [l+2.576,l+2.881])bowls(p,.936,1.112,3,cream);
      B(split,.658,.164,r-.236,1.198,.749,oak);
      for(let j=0;j<3;j++){
        const s=.744+j*.279;
        B(split,.596,s,r-.201,1.24,s+.032,zinc);
        for(let n=0;n<[6,4,5][j];n++){
          const p=split+.269+.433*n;
          if(j===1){
            const x=split+.429+n*.681;
            rod(v(x-.257,.782,s+.121),v(x+.257,.894,s+.153),.089,ochre,8);
            for(const d of [-.164,0,.163])rod(v(x+d,.728,s+.163),v(x+d+.049,.821,s+.224),.014,cream,4);
          }else{
            rod(v(p,.739,s+.113),v(p+.098,1.145,s+.186),.079,j?redOak:ochre,7);
            for(const d of [.043,.167])rod(v(p-.031,.752+d,s+.188),v(p+.081,.768+d,s+.194),.011,cream,4);
          }
        }
      }
      panel(split,r-.201,.558,.758,1.642,glass);
      B(split-.019,.547,1.615,r-.177,1.278,1.699,tin);
      for(const p of [split+.033,r-.236])B(p-.024,.536,.714,p+.024,.636,1.687,iron);
      B(l+1.351,2.456,.151,r-.149,2.863,1.191,slate);
      B(l+1.19,2.651,1.483,r-.124,2.846,2.478,forest);
      for(const p of [l+1.381,l+2.961,l+4.536]){
        panel(p,p+1.417,2.628,1.532,2.411,cream);
        const main=p<l+2, drinks=p>l+4;
        panel(p+.035,p+1.374,2.622,2.231,2.374,main?seal:drinks?forest:ochre);
        for(const [n,dz] of [1.631,1.757,1.976,2.103].entries()){
          panel(p+.078,p+.684+[.076,.181,.209,.132][n],2.616,dz,dz+.033,n===0?seal:iron);
          if(drinks)panel(p+.981,p+1.267,2.616,dz,dz+.041,forest);
        }
        if(main){
          for(const dz of [1.731,2.067]){
            roundel(p+1.111,2.617,dz,.146,redOak,10);
            roundel(p+1.111,2.609,dz,.103,ochre,10);
          }
        }else if(!drinks){
          for(const dz of [1.76,1.988])panel(p+.921,p+1.329,2.612,dz,dz+.086,ochre);
        }
      }
      B(r-.159,.618,.156,r-.077,2.857,2.854,forest);
      pennant(l, r, 2.821, 0.261, forest, milk, 0.827);
    } else {
      const p=door-.661;
      if(type==='media'){
        B(l+.124,.573,.155,p,1.071,.719,prussian);
        B(l+.104,.557,.697,p+.03,1.111,.779,oak);
        B(l+.178,1.449,.147,p-.167,1.881,2.187,iron);
        panel(l+.245,p-.236,1.439,.934,2.116,deep);
        B(l+.278,1.313,1.239,l+1.293,1.466,1.952,slate);
        panel(l+.325,l+1.244,1.306,1.313,1.91,prussian);
        for(const d of [1.423,1.613,1.781])panel(l+.416,l+.917,1.289,d,d+.059,d>1.7?lemon:cream);
        roundel(p-.481,1.414,1.713,.231,tin,16);
        roundel(p-.481,1.403,1.713,.073,iron,9);
        for(const [off,z,m] of [[.231,.779,redOak],[.656,.779,cream],[1.101,.779,forest]]){
          B(l+off,.725,z,l+off+.302,.856,z+.393,m);
          panel(l+off+.046,l+off+.25,.721,z+.239,z+.276,lemon);
        }
        for(let j=0;j<6;j++){
          const x=p-.635+j*.088;
          B(x,.641,.78,x+.074,.952,1.106,[plum,iron,tin,sea,cream,deep][j]);
        }
      }else{
        B(l+.117,.786,.16,p,1.504,.821,deep);
        panel(l+.107,p,.762,.822,1.708,glass);
        for(const z of [.817,1.684])B(l+.091,.714,z,p+.031,1.531,z+.043,brass);
        for(const q of [l+.189,p-.061])pole(q,.759,.821,1.707,.024,brass,6);
        for(const [x,m,h] of [[u-.636,cream,1.387],[u,deep,1.538],[u+.619,sand,1.295]]){
          rod(v(x,1.231,.861),v(x,1.244,h),.21,m,7,.114);
          for(const d of [-1,1])rod(v(x+d*.125,1.126,h-.053),v(x,1.003,h-.277),.011,brass,5);
          roundel(x,.991,h-.303,.032,lemon,7);
        }
        B(l+.146,2.432,.153,p,2.867,z,plum);
        B(l+.163,2.121,2.317,p-.019,2.471,2.402,daylight);
        for(const [offset,height] of [[.421,.176],[1.056,.239]]){
          const u=l+offset;
          B(u-.183,.794,.862,u+.177,.994,.923,seal);
          rod(v(u,.88,.924),v(u,.88,.924+height),.049,cream,7,.039);
          roundel(u,.834,.921+height,.055,brass,10);
          roundel(u,.827,.921+height,.034,forest,8);
        }
        for(const u of [l+.281,p-.22])B(u-.041,1.419,.86,u+.039,1.467,1.723,brass);
        B(l+.139,.797,1.664,p-.027,.865,1.693,daylight);
      }
    }
  }
  upperDundas(id, w, h, 3.809, id === 140634 ? salmon : id === 140633 ? ochre : chalkBrick, () => {
    for (const [a, b, , , trim, type] of specs) {
      const x = (a + b) / 2,
        l = a + 0.105,
        r = b - 0.104,
        top = 3.809;
      if (id === 140633) {
        panel(a, b, 0, top, h, ochre);
        for (let k = 0; k < 7; k++)
          mould(l + 0.044, r - 0.042, -0.057, 0.036, 4.304 + k * 0.097, 4.346 + k * 0.097, iron);
        if (type === 'fish') letters('SEAFOOD CUISINE', x, -0.075, 4.013, 3.535, 0.192, seal);
        else {
          for (let p of [1.179, 5.778]) ventilator(p, -0.097, 5.274, 1.127, 0.345);
          mould(a + 0.028, b - 0.026, -0.121, 0.016, 3.838, 3.941, trim);
        }
      } else if (id === 140634) {
        opening(a, b, top, 6.775, salmon, trim, 0.068, 2, type === 'hair' ? 'linen' : 'blind');
        opening(a, b, 6.775, h, salmon, trim, 0.063, 2, 'linen');
      } else {
        const kim=type==='pho';
        opening(a,b,top,h,kim?shopBrick:chalkBrick,kim?trim:bayFrame,0,type==='upstairs'?1:2,
          type==='dojo'?'studio':type==='upstairs'?'linen':'blind');
        const half=type==='upstairs'?.645:1.107;
        for(const p of [x-half,x+half])mould(p-.066,p+.066,-.051,.076,top+.703,h-.553,kim?trim:bayFrame);
        mould(x-half-.068,x+half+.068,-.077,.044,h-.649,h-.553,kim?trim:bayFrame);
      }
    }
    coping(0, w, h, stone, iron);
  });
  return true;
}
const white = chalk,
  terra = terracotta;
function alleyRoom(l, r, h, m, frame, door, fit) {
  const top = h > 5.88 ? Math.min(h * 0.521, 3.722) : h;
  const inset = (r - l) * 0.174;
  if (door) entrance(l, r, top, door === '-' ? '' : door, m, frame, false);
  else opening(l, r, 0, top, m, frame, 0, 2, fit);
  if (h > top) {
    if (h > 8.8) {
      const a = top + (h - top) * 0.5;
      opening(l, r, top, a, m, frame, 0.117, 1, fit==='lowseat'?'books':'linen');
      opening(l, r, a, h, m, frame, 0.184, 1, fit==='lowseat'?'linen':'blind');
    } else opening(l, r, top, h, m, frame, 0.093, 2, fit==='sideboard'?'books':fit==='lowseat'?'linen':fit === 'blind' ? 'linen' : 'blind');
  }
  if (door && inset > 0.483) utility(l + 0.298, -0.098, 1.382, 0.677);
}
function pent(w, h, trim, no, tool) {
  const d = Math.min(3.21, h - 0.353);
  const x = w * 0.5;
  chamber(0.108, w - 0.12, 0.138, d, 0, 1.856, cast, limestone, cream);
  portal(0.101, w - 0.118, 0.164, d, w * 0.5 - 0.568, w * 0.5 + 0.568, 0.121, trim, no, 0.61);
  for (const u of [0, w - 0.113]) mould(u, u + 0.116, -0.092, 0.148, 0.068, d, trim);
  panel(0, w, 0, d, h, stone);
  mould(0.061, w - 0.073, -0.566, 0.01, d - 0.066, d + 0.119, trim);
  if (w > 4.22) {
    for (const u of [x * 0.469, w - x * 0.436])
      if (tool) {
        B(u - 0.355, 0.401, 0.611, u + 0.357, 1.166, 1.071, zinc);
        B(u - 0.337, 0.357, 1.068, u + 0.358, 1.214, 1.123, black);
        for (let j = -1; j <= 1; j++) pole(u + 0.146 * j, 0.761, 1.125, 1.347, 0.055, iron, 6);
      } else florist(u, 0.592, 0.613, 5);
  }
  if (h > 5.74) ventilator(x, -0.136, 4.053, w * 0.591, 0.83);
}
// Aprons use the old court's 19 mm grade. Only the edge of
// Grange Court meets the raised sidewalk from the new street.
function landing(w, d, x, m, z = 0.019) {
  const a = Math.max(0.021, x - 0.771),
    b = Math.min(w - 0.02, x + 0.772);
  B(0.007, -d, z - 0.011, w - 0.007, -0.014, z + 0.011, stone);
  const n = Math.ceil(d / 0.843);
  for (let j = 0; j < n; j++) {
    const y = -d + (j * d) / n;
    roofPanel(a, b, y + 0.012, y + d / n - 0.016, z + 0.015, m);
    if (a > 0.231) roofPanel(0.017, a - 0.037, y + 0.019, y + d / n - 0.014, z + 0.015, cast);
    if (b < w - 0.211) roofPanel(b + 0.019, w - 0.025, y + 0.014, y + d / n - 0.019, z + 0.015, cast);
  }
  roofPanel(0.018, w - 0.018, -d, -d + 0.066, z + 0.019, slate);
  if (z < 0.1) {
    // Three shallow paver lifts up to the old raised doorway.
    for (let j = 0; j < 3; j++) B(a, -0.795 + j * 0.255, z + 0.012, b, -0.024, z + 0.053 + j * 0.035, m);
  }
}
export function courtFront(id, i, w, h, k) {
  if(id===140302&&willisonFront(i,w,h))return true;
  if(huronFront(id,i,w,h))return true;
  if (id === 140925) return churchWall(i,w,h);
  if (northStores(id, i, w, h)) return true;
  if(id===141354 && w>29 && w<31 && k.normal.x<-.97){
    // West service wall. Fit the narrow drain to the wall return
    // rather than projecting new paving over the entire lane.
    const cuts=[.026,2.326,4.492,6.924,9.023,11.62,13.592,15.904,17.981,
      20.446,22.52,24.772,27.091,w-.036];
    for(let n=1;n<cuts.length;n++){
      const a=cuts[n-1]+.009,b=cuts[n]-.01;
      B(a,-.786,.001,b,-.063,.047,cast);
      roofPanel(a+.007,b-.008,-.749,-.124,.051,n===4||n===7?slate:stone);
      B(a,-.127,.043,b,-.049,.112,limestone);
      if(n===4||n===7||n===11){
        roofPanel(a+.144,a+.768,-.651,-.325,.057,iron);
        for(let i=0;i<7;i++)roofPanel(a+.181+i*.082,a+.207+i*.082,-.642,-.329,.06,zinc);
      }
    }
    B(.032,-.87,.002,w-.039,-.789,.061,slate);
  }
  if (id === 141267) {
    if(herbertFront(i,w,h,opening)||herbertGarden(i,w,h,opening))return true;
    // The municipal ring has six projecting fronts for nine addresses.
    // 96 and 90 are sheltered in the narrower, recessed wall segments.
    // Recess use is inferred. Keep the measured party-wall breaks.
    if(i===6||i===14){
      const is96=i===6, cut=is96?3.386:3.529;
      const colour=is96?salmon:plum,trim=is96?milk:sea;
      entrance(0,w,cut,is96?'96':'90',colour,trim);
      opening(0,w,cut,h-2.607,colour,trim,.108,1,is96?'books':'linen');
      opening(0,w,h-2.607,h,colour,trim,0,1,is96?'blind':'fern');
      mould(.052,w-.057,-.918,.119,cut-.377,cut-.31,slate);
      for(const a of [.138,w-.149]){
        rod(v(a,-.843,cut-.337),v(a,-.119,cut+.184),.018,iron,6);
        mould(a-.033,a+.034,-.131,-.033,cut-.627,cut+.22,trim);
      }
      pole(w*.5,-.461,cut-.471,cut-.369,.084,daylight,8);
      return true;
    }
    const homes = {
      4:[['100',false,raked,seal,'books',false],['98',true,raked,sea,'linen',true]],
      8:[['94',false,salmon,prussian,'fern',true]],
      12:[['92',true,raked,deep,'books',false]],
      24:[['84',false,raked,sea,'fern',false]]
    }[i];
    if(!homes)return false;
    const pitch=w/homes.length;
    homes.forEach(([no,reverse,colour,trim,fit,balcony],j)=>{
      const l=j*pitch,r=l+pitch;
      arcy(l,r,h,no,reverse,colour,trim,fit,balcony);
      const x=l+pitch*(reverse?.1855:.8125);
      if(no==='84'){
        const a=x-.857;
        mould(a-.163,a+.158,-.202,.036,.922,1.371,trim);
        mould(a-.186,a+.181,-.224,-.016,1.34,1.429,slate);
        panel(a-.111,a+.112,-.206,1.181,1.242,iron);
        roundel(a,-.212,1.089,.024,brass,7);
        pediment(x,1.011,2.883,.417,plum,cream);
      }
    });
    return true;
  }
  if (id === 140667 && dundasCourt(i, w, h)) return true;
  if (darcyCourt(id, i, w, h)) return true;
  switch (id + '/' + i) {
    case '141074/7':
      arcy(0, w, h, '102', false, plum, cream, 'hall102', true);
      break;
    case '141295/6':
      arcy(0, 0.47 * w, h, '', true, salmon, forest, 'fern', false);
      arcy(0.47 * w, w, h, '', false, raked, iron, 'books', true);
      break;
    case '141046/2':
      // Two short edges at the back of the recess are below the 1.57 m
      // threshold used by lanewayBlock. Detail the return from this bay.
      mould(w-.005,w+2.651,1.021,1.17,.137,.522,stone);
      mould(w-.009,w+2.64,.987,1.163,.516,.588,limestone);
      mould(w-.035,w+.131,-.053,1.142,.141,.517,stone);
      B(w+.421,.909,.133,w+.536,1.147,2.475,iron);
      B(w+.402,.841,.189,w+.556,1.116,.406,tin);
      B(w+.38,.884,2.421,w+.591,1.168,2.654,tin);
      roofPanel(w+.064,w+2.547,-.813,1.093,.15,cast);
      roofPanel(w+.139,w+.903,.365,.966,.155,iron);
      for(let n=0;n<8;n++)roofPanel(w+.172+.086*n,w+.203+.086*n,.373,.949,.159,zinc);
      // Keep the measured notch and continue the coping over both
      // returns. This is a solid recess, not an inferred third dwelling.
      for(const [y,z,m] of [[.936,2.713,limestone],[.984,5.191,cream]]){
        if(z<h-.28)B(w+.023,y,z,w+2.613,1.163,z+.114,m);
      }
      for(const x of [w+.238,w+2.367]){
        mould(x-.092,x+.096,.957,1.171,.596,h-.256,terracotta);
        mould(x-.124,x+.124,.921,1.164,h-.414,h-.214,limestone);
      }
      mould(w+.168,w+2.457,.934,1.157,.806,2.415,stone);
      B(w+.817,.875,.917,w+2.242,.974,1.712,seal);
      for(let z=.967;z<1.677;z+=.085)B(w+.86,.853,z,w+2.199,.895,z+.032,iron);
      // Recess behind the projecting rear bays. Keep the service
      // louvre solid, with a surrounding hood and a connected downpipe.
      for(const p of [w+.781,w+2.234])B(p,.814,.849,p+.058,.96,1.776,zinc);
      for(const z of [.845,1.725])B(w+.762,.792,z,w+2.306,.972,z+.063,tin);
      B(w+.687,.658,1.784,w+2.369,1.092,1.887,slate);
      for(const p of [w+.864,w+2.146])rod(v(p,.696,1.829),v(p,.96,2.132),.031,zinc,5);
      pole(w+.474,.938,2.636,h-.24,.053,iron,7);
      for(const z of [3.149,5.873])B(w+.386,.867,z,w+.56,1.246,z+.073,tin);
      rod(v(w+.485,.918,.258),v(w+.476,.712,.191),.071,iron,7);
      B(w+.728,.969,3.334,w+2.175,1.186,4.748,stone);
      for(const u of [w+.799,w+1.472]){
        B(u,.827,3.471,u+.612,.991,4.596,slate);
        for(let n=0;n<10;n++)B(u+.031,.79,3.536+n*.105,u+.577,.834,3.584+n*.105,tin);
      }
      stairBay(w, h, terracotta, forest, '', true);
      // Roof over both projecting bays is continuous with the shared hip.
      break;
    case '141046/7':
      stairBay(w, h, terracotta, iron, '', true);
      break;
    case '141315/2':
      alleyRoom(0, w * 0.313, h, raked, ink, '133R');
      alleyRoom(w * 0.313, w * 0.681, h, raked, ink, null, 'books');
      alleyRoom(w * 0.681, w, h, raked, ink, '-');
      mould(0.074, w - 0.104, -0.247, 0.076, 3.431, 3.669, ink);
      ventilator(w * 0.861, -0.121, 4.243, 1.276, 0.684);
      break;
    case '141339/2':
      landing(w, 2.849, w * 0.5, limestone);
      machineCourt();
      pent(w, h, seal, '', true);
      // Bench vice and a panel of spanners on the fixed side, the
      // opposite pane carries boxed parts on a slotted metal shelf.
      const u = w * 0.2345;
      B(w*.512-.546,1.623,.141,w*.512+.561,1.867,2.486,seal);
      panel(w*.512-.488,w*.512+.49,1.619,1.107,2.389,deep);
      B(w*.512+.298,1.561,.977,w*.512+.477,1.643,1.037,tin);
      for(const p of [w*.262,w*.771]){
        B(p-.391,.761,2.535,p+.399,1.017,2.634,iron);
        B(p-.326,.778,2.491,p+.33,.988,2.536,daylight);
        for(const v of [p-.312,p+.304])pole(v,.914,2.611,Math.min(3.21,h-.353),.016,tin,5);
      }
      B(w*.68,1.309,.146,w*.701,1.866,2.452,forest);
      B(w*.724,1.591,.148,w-.147,1.847,2.437,oak);
      mould(u - 0.412, u + 0.393, 1.277, 1.411, 1.099, 2.349, oak);
      for (let j = 0; j < 5; j++) {
        const p = u - 0.271 + j * 0.13,
          b = 1.397 + 0.071 * j;
        pole(p, 1.234, b, 2.104, 0.016, zinc, 6);
        roundel(p, 1.217, b, 0.046, tin, 7);
        for (const sign of [-1, 1]) rod(v(p, 1.233, 2.071), v(p + 0.047 * sign, 1.235, 2.14), 0.018, iron, 5);
      }
      mould(u - 0.33, u - 0.164, 0.368, 0.748, 1.143, 1.366, sea);
      for (let z of [1.442, 1.944, 2.237]) {
        const p = w * 0.782;
        mould(p - 0.371, p + 0.382, 0.529, 1.277, z, z + 0.061, iron);
        for (const q of [p - 0.146, p + 0.148]) {
          mould(q - 0.13, q + 0.128, 0.568, 1.125, z + 0.062, z + 0.249, z === 1.944 ? forest : seal);
          panel(q - 0.056, q + 0.068, 0.553, z + 0.103, z + 0.194, cream);
        }
      }
      mould(0, u + 0.416, -0.148, 0.283, 0.142, 0.433, stone);
      mould(w * 0.669, w, -0.139, 0.258, 0.143, 0.38, stone);
      scupper(0.145, -0.119, h);
      break;
    case '141073/4':
      arcy(0, w * 0.512, h, '78', true, stone, ink, 'hall78', false);
      arcy(w * 0.512, w, h, '76', false, ochre, seal, 'books', false);
      break;
    case '141678/0': {
      landing(w, 1.71, w * .503, cast);
      const l=w*.395,r=w*.609;
      alleyRoom(0,l,h,plum,seal,null,'books');
      alleyRoom(l,r,h,plum,seal,'-','linen');
      alleyRoom(r,w,h,plum,seal,null,'lowseat');
      for (const z of [3.689, 7.833]) mould(0, w, -0.111, 0.037, z, z + 0.164, cream);
      for (const p of [0.164, w - 0.17]) courses(p - 0.132, p + 0.135, 0, h - 0.17, -0.121, 0.381, terracotta);
      break;
    }
    case '141303/2': {
      B(0.018, -0.694, 0.013, w - 0.018, -0.001, 0.034, stone);
      if (k.covered(0.5) > 0.2) return false;
      alleyRoom(0, w * 0.479, h, raked, ink, null, 'books');
      alleyRoom(w * 0.479, w, h, raked, ink, null, 'fern');
      ventilator(w * 0.172, -0.164, 3.053, 1.39, 0.482);
      scupper(w * 0.477, -0.149, h);
      break;
    }
    case '141354/0':
      alleyRoom(0, w, h, plum, brass, null, 'books');
      const p=w*.5;
      B(p+.535,.47,.714,p+.843,1.087,2.371,forest);
      for(const h of [1.193,1.678,2.15])mould(p+.563,p+.814,.338,.533,h,h+.051,tin);
      B(.249,-.074,.981,.563,.029,1.647,zinc);
      roundel(.401,-.083,1.477,.094,black,9);
      roundel(.401,-.089,1.477,.063,cream,9);
      pole(.417,-.04,1.644,3.382,.024,tin,5);
      scupper(w - 0.194, -0.149, h);
      for (let j = 0; j < 3; j++) mould(0.327, w - 0.369, -0.244, 0.048, 1.226 + j * 0.216, 1.27 + j * 0.216, gunmetal);
      break;
    case '140671/26':
      if (k.covered(0.5) > 2) return false;
      for (let j = 0; j < 3; j++) {
        const a = (w * j) / 3,
          b = (w * (j + 1)) / 3;
        if (j === 0) entrance(a, b, 3.576, '', ochre, forest, false);
        else opening(a, b, 0, 3.576, ochre, iron, 0, 2, 'blind');
        for (let m = 0; m < 5; m++)
          opening(a, b, 3.576 + m * (h - 3.576) * 0.2, 3.576 + (m + 1) * (h - 3.576) * 0.2, stone, iron, 0, 2, 'linen');
      }
      mould(0, w, -0.638, 0.043, 3.327, 3.538, seal);
      break;
    case '140624/21':
      vintageRow(37,0,w*.497,h);
      vintageRow(35,w*.497,w,h);
      break;
    case '140130/23':
    case '140130/2':
    case '140130/3':
    case '140130/4':
      vintageRow(({23:33,2:31,3:29,4:27})[i],0,w,h);
      break;
    case '140624/9':
    case '140624/4':
    case '140130/6':
    case '140130/5': {
      const red = id === 140130,
        skin = red ? raked : sand;
      const n = w > 14 ? 5 : w > 6 ? 3 : 1;
      for (let j = 0; j < n; j++) {
        const a = (w * j) / n,
          b = (w * (j + 1)) / n;
        if (red && j === 2) {
          const z = Math.min(3.66, h - 0.262);
          mould(a, b, 0, 0.044, 0.079, h, skin);
          mould(a + 0.201, b - 0.189, -0.095, 0.081, 0.131, z, iron);
          for (let s = 0.211; s < z - 0.126; s += 0.169)
            mould(a + 0.224, b - 0.211, -0.126, -0.085, s, s + 0.142, slate);
          mould(a + 0.092, b - 0.081, -0.211, 0.044, z, z + 0.214, zinc);
          mould(b-.517,b-.161,-.241,-.021,z-.305,z+.088,iron);
          roundel(b-.336,-.25,z-.099,.097,tin,9);
          B(b-.153,-.111,1.215,b-.048,.028,1.463,forest);
          pole(b-.106,-.073,1.461,z-.127,.014,tin,5);
        } else{
          if(red&&j===1){
            const p=(a+b)/2;
            // High light on the service-court return. A tall wall
            // rail, shaded light and reading ledge occupy the right
            // reveal, clear of the opposing low shelf.
            const side=p+.774;
            B(side-.114,.697,.711,side+.11,1.083,3.721,redOak);
            for(const h of [1.139,1.648,2.485,3.098])
              B(side-.256,.543,h,side+.139,.823,h+.046,oak);
            for(const [u,h,m] of [[-.177,.23,sea],[-.103,.303,deep],[-.042,.242,cream]])
              B(side+u,.568,1.181,side+u+.059,.748,1.179+h,m);
            pole(side-.147,.665,1.683,2.105,.017,brass,6);
            rod(v(side-.147,.665,2.024),v(side-.147,.665,2.257),.134,daylight,8,.061);
            panel(p-.8,p+.577,.369,3.759,4.774,stone);
            B(p-.816,.333,3.745,p+.581,.422,3.813,oak);
            B(p-.877,.623,.716,p-.529,1.084,2.212,forest);
            for(const z of [1.161,1.604,2.014])B(p-.899,.552,z,p-.498,.784,z+.043,oak);
            panel(p-.406,p+.467,1.075,1.689,2.446,oak);
            panel(p-.354,p+.414,1.071,1.744,2.392,cream);
            B(p+.151,.976,2.069,p+.288,1.075,2.253,plum);
          }
          alleyRoom(
            a,
            b,
            h,
            skin,
            red ? forest : seal,
            j === (red ? 0 : n - 1) ? '-' : null,
            j === 1 ? 'books' : 'blind',
          );
        }
      }
      if (w > 5) ventilator(w - 0.823, -0.131, 3.637, 1.236, 0.672);
      scupper(0.162, -0.149, h);
      break;
    }
    default:
      return false;
  }
  return true;
}
