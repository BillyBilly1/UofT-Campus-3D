import { letters } from '../spadina-south/kit.js';
import { churchDoor } from './gospel-church.js';
import { inscription } from './dundas-inscriptions.js';
import { pole, B, rod, iron, silver, steel, ring, PI, black, quad, face } from '../core/geometry.js';
import { M } from '../../../engine/geometry/context.js';
import { V, duplicate, clamp } from '../../../engine/geometry/math.js';
import {
  concrete,
  brick,
  vitrine,
  foodStrip,
  entry,
  wares,
  sash,
  airUnit,
  lightbox,
  bone,
  ash,
  projecting,
  chinatownCanopy,
  section,
} from './china-blocks.js';
import { Panel, paper } from './china-signs.js';
import { X, Z, Y } from '../../../simulation/chinatown/coordinates.js';

export function rainpipe(x, h, z = 0.345) {
  pole(x, -0.066, z, h, 0.051, new M(0x625950, 0.27), 9);
  for (let t = z + 0.115; t < h - 0.065; t += 1.22) {
    B(x - 0.077, -0.055, t, x + 0.078, 0.025, t + 0.035, new M(0x806d5d, 0.36));
    pole(x, -0.066, t, t + 0.046, 0.058, new M(0x80756a, 0.3), 8);
  }
  rod(new V(x, -0.066, z), new V(x, -0.18, z - 0.142), 0.052, new M(iron), 8);
}

export function serviceDoor(x, c) {
  B(x - 0.055, -0.081, 0.15, x + 1.16, 0.052, 2.481, new M(0x353437));
  B(x - 0.006, -0.091, 0.16, x + 1.105, -0.082, 2.411, new M(c, 0.32));
  B(x - 0.097, -0.226, 2.458, x + 1.203, 0.018, 2.521, new M(0x68615d));
  B(x + 0.017, -0.098, 0.169, x + 1.072, -0.091, 0.326, new M(0x6f6a67));
  B(x + 0.228, -0.117, 0.492, x + 0.876, -0.092, 0.836, new M(0x39383c));
  for (let j = 0; j < 8; j++) {
    B(x + 0.246, -0.133, 0.521 + j * 0.039, x + 0.867, -0.111, 0.54 + j * 0.039, new M(0x6b6662));
  }
  pole(x + 0.147, -0.141, 1.014, 1.328, 0.018, new M(silver), 8);
  for (let z of [1.014, 1.328]) {
    rod(new V(x + 0.147, -0.149, z), new V(x + 0.147, -0.08, z), 0.018, new M(silver), 6);
  }
  for (let z of [0.37, 1.04, 2.17]) {
    pole(x + 1.123, -0.105, z, z + 0.107, 0.019, new M(steel), 6);
  }
  B(x - 0.063, -0.307, 0.116, x + 1.18, -0.048, 0.197, concrete(0xa49b8b));
}

export function cornerReturn(w) {
  let wall = brick(0xd0c9bd),
    plinth = concrete(0xaea99e),
    alum = new M(0x87817a, 0.34);
  B(0.03, -0.008, 0.026, w, 0.262, 0.761, duplicate(plinth));
  B(0, -0.007, 0.7, 0.307, 0.358, 2.904, duplicate(wall));
  vitrine(0.297, 3.213, 0.015, 0.779, 3, 0x8c8580);
  foodStrip(0.351, 3.121, -0.068, 0.916, 4);
  B(0.329, -0.068, 1.525, 3.15, -0.037, 1.789, new M(0x6a2931));
  new Panel(new V(1.742, -0.069, 1.659), X.scale(2.42), Z.scale(0.207)).print(
    '新鴻發美食軒',
    0.5,
    0.5,
    0.843,
    0.784,
    new M(paper),
  );
  B(0.338, 0.019, 2.001, 3.18, 0.033, 2.799, new M(0xb5a679));
  B(3.206, -0.027, 0.16, 3.487, 0.637, 2.949, duplicate(wall));
  entry(3.487, 4.654, 0.339, 0x524b40);
  B(4.678, -0.037, 0.154, 4.861, 0.771, 2.912, duplicate(wall));
  vitrine(4.86, 7.51, 0.01, 0.697, 3, 0x484239);
  B(4.757, 0.39, 0.7, 7.687, 0.452, 2.864, new M(0x624737));
  for (let i = 0; i < 4; i++) {
    let z = 0.874 + 0.396 * i;
    B(4.866, 0.149, z, 7.522, 0.383, z + 0.039, new M(0xa48053));
    B(4.88, 0.132, z - 0.019, 7.49, 0.352, z, new M(0xe2c898, 1.71));
    if (i < 3) {
      wares(4.896, 0.123, z + 0.038, 10, 0.249, i);
    }
  }
  B(4.741, 0.275, 0.138, 5.028, 1.52, 3.178, duplicate(wall));
  B(7.51, -0.009, 0.071, w, 0.68, 4.293, duplicate(wall));
  B(0, -0.015, 2.87, w, 0.326, 4.285, duplicate(wall));
  B(0, 0.643, 3.016, w, 0.802, 6.641, duplicate(wall));
  B(0, -0.038, 6.167, w, 0.669, 6.664, duplicate(wall));
  B(0, -0.088, 6.623, w, 0.687, 6.714, new M(0x473f3c, 0.27));
  for (let [x, d] of [
    [0, 0.248],
    [1.96, 0.224],
    [3.791, 0.238],
    [5.353, 0.193],
    [7.314, 0.353],
  ]) {
    B(x, -0.021, 4.258, x + d, 0.665, 6.203, duplicate(wall));
  }
  sash(0.236, 1.976, 4.256, 6.18, 1, 1);
  sash(2.169, 3.803, 4.256, 6.18, 1, 4);
  sash(4.016, 5.372, 4.256, 6.18, 1, 2);
  sash(5.531, 7.333, 4.256, 6.18, 2, 6);
  B(7.562, -0.007, 4.262, w, 0.707, 6.248, duplicate(wall));
  for (let i = 0; i < 3; i++) {
    let a = 8.704 + i * 3.257;
    B(a - 0.119, -0.098, 4.241, a + 1.578, 0.022, 6.089, new M(0x625d59));
    B(a - 0.021, -0.125, 4.332, a + 1.48, -0.102, 5.987, new M(i % 2 ? 0x685950 : 0x516069, 0.59));
    for (let x of [a + 0.457, a + 0.953]) {
      B(x, -0.159, 4.33, x + 0.046, -0.119, 5.988, new M(0x27282a));
    }
    B(a - 0.104, -0.211, 4.217, a + 1.568, 0.015, 4.366, concrete(0xb0a597));
    B(a - 0.029, -0.155, 5.491, a + 1.475, -0.112, 5.541, new M(0x403735));
    if (i == 1) {
      airUnit(a + 0.304, 4.341);
    }
  }
  lightbox(0.042, 3.674, 2.928, 4.118, -0.152, 0x9f1d32, paper, '新鴻發美食軒', 'NEW HONG FATT BBQ RESTAURANT');
  B(3.765, -0.173, 2.968, 7.462, 0.021, 4.003, new M(0x201d23));
  for (let x = 3.801; x < 7.438; x += 0.114) {
    B(x, -0.189, 2.992, x + 0.017, -0.168, 3.966, new M(0x3b3537));
  }
  let cut = new Panel(new V(5.627, -0.201, 3.507), X.scale(3.43), Z.scale(0.9));
  cut.print('HAIR', 0.354, 0.504, 0.534, 0.521, new M(0xc4343d, 1.34), 0.004, 0.046);
  cut.print('CUT', 0.79, 0.672, 0.215, 0.184, new M(bone), 0.004, 0.017);
  cut.print('PERM', 0.794, 0.354, 0.254, 0.184, new M(bone), 0.004, 0.017);
  lightbox(0.068, 1.113, 4.176, 6.513, -0.108, 0x232940, 0xe2ddd2, 'HAIR', 'HAIR CUT');
  let han = new Panel(new V(1.899, -0.132, 5.208), X.scale(1.487), Z.scale(1.699));
  han.slab(0.5, 0.5, 1, 1, new M(0xd8d2bc));
  han.print('翰林', 0.5, 0.695, 0.804, 0.233, new M(0x463537));
  han.print('Hanlin Graphics', 0.5, 0.438, 0.896, 0.091, new M(0x2c504c));
  for (let j = 0; j < 3; j++) {
    han.slab(0.5, 0.311 - j * 0.081, 0.827 - 0.126 * j, 0.018, new M(0x62584e), 0.004, 0.006);
  }
  for (let j = 0; j < 8; j++) {
    let c = new V(1.311 + j * 0.242, -0.053, 6.364 + 0.058 * Math.sin(j * 2.11));
    ring(c.clone(), X.scale(0.702).add(Z.scale(0.288)), Z.clone(), 0.169, 0.027, new M(j % 2 ? 0xa14342 : 0x87393a), 9);
  }
  for (let x of [3.689, 7.692, 17.672]) {
    rainpipe(x, 6.591);
  }
  serviceDoor(8.729, 0x625c54);
  serviceDoor(15.038, 0x686360);
  for (let z of [2.786, 2.881]) {
    rod(new V(8.131, -0.129, z), new V(19.344, -0.129, z), 0.017, new M(0x6e6962, 0.31), 6);
  }
  for (let x of [10.66, 14.419, 16.71]) {
    pole(x, -0.112, 0.171, 2.866, 0.021, duplicate(alum), 6);
    B(x - 0.181, -0.198, 1.093, x + 0.166, -0.031, 1.476, new M(0x6f716d));
    rod(new V(x, -0.171, 1.326), new V(x, -0.24, 1.326), 0.106, new M(0x959388), 10);
    rod(new V(x, -0.241, 1.326), new V(x, -0.248, 1.326), 0.076, new M(0x555953, 0.55), 10);
  }
  B(11.072, -0.079, 0.169, 13.816, 0.022, 2.598, new M(iron));
  for (let j = 0; j < 22; j++) {
    B(11.149, -0.092, 0.192 + 0.107 * j, 13.747, -0.079, 0.289 + 0.107 * j, new M(0x87827a));
  }
  for (let x of [8.864, 14.971]) {
    B(x, -0.127, 2.647, x + 0.704, -0.008, 2.704, new M(iron));
    B(x + 0.037, -0.111, 2.612, x + 0.665, -0.02, 2.65, new M(0xf0e4c8, 1.8));
  }
}

export function redReturn(w) {
  let paint = brick(0x89313d),
    old = brick(0x814638);
  for (const [a,b] of [[0,8.9],[11.58,w]]) {
    B(a,-0.031,0.024,b,0.093,3.044,paint);
    B(a,-0.034,3.044,b,0.093,3.416,old);
  }
  B(0,-0.034,3.416,w,0.093,8.25,old);
  churchDoor();
  B(0.003, -0.039, 3.044, 3.25, -0.034, 3.655, paint);
  B(0, -0.036, 8.25, w, 0.02, 12.048, new M(0x6e695e));
  for (let x = 0.036; x < w - 0.029; x += 0.119) {
    B(x, -0.077, 8.243, x + 0.036, -0.031, 11.858, new M(0x766e60));
  }
  for (let z of [8.19, 11.854]) {
    B(-0.046, -0.096, z, w + 0.017, 0.041, z + 0.082, new M(0x433c36));
  }
  for (let x of [5.261, 9.337]) {
    B(x, -0.109, 4.255, x + 1.034, -0.029, 6.413, new M(0x362e2c));
    for (let t of [4.314, 5.327]) {
      B(x + 0.063, -0.12, t, x + 0.98, -0.11, t + 0.951, new M(0x4b5253, 0.57));
    }
    B(x - 0.056, -0.161, 4.212, x + 1.097, -0.027, 4.299, new M(0x908276));
  }
  for (let x of [0.437, w - 0.227]) {
    rainpipe(x, 8.237);
  }
  let lamp = new V(0.582, -0.68, 5.028);
  rod(new V(0.544, -0.022, 4.845), lamp.clone(), 0.033, new M(0x433a33, 0.34), 7);
  B(0.465, -0.763, 4.983, 0.705, -0.622, 5.076, new M(iron));
  B(0.477, -0.76, 4.961, 0.695, -0.635, 4.988, new M(0xe7d9c1, 0.4));
  B(0.386, -0.08, 4.699, 0.779, -0.021, 5.004, new M(0x443733));
  for (let i = 0; i < 8; i++) {
    let c = (f) => {
      return new V(0.612, -0.033 - 0.59 * f, 4.926 - 0.23 * Math.sin(f * PI));
    };
    rod(c(i / 8), c((i + 1) / 8), 0.009, new M(black), 5);
  }
  B(1.247, -0.094, 1.594, 3.441, -0.035, 3.037, new M(0x572a27));
  let p = new Panel(new V(2.344, -0.097, 2.312), X.scale(2.119), Z.scale(1.352));
  p.slab(0.5, 0.5, 1, 1, new M(0xddd9cc));
  p.slab(0.5, 0.894, 0.935, 0.12, new M(0x364954), 0.002, 0.005);
  inscription('CHINESE GOSPEL CHURCH',1.43,-0.119,2.764,1.791,0.123,new M(paper));
  const ink=new M(0x3d4151);
  inscription('SUNDAY SERVICES',1.462,-0.119,2.525,1.7,0.136,ink);
  for (const [i,line] of ['ENGLISH','CANTONESE','MANDARIN'].entries()) {
    inscription(line,1.472,-0.119,2.308-i*0.186,0.877,0.105,ink);
    p.slab(0.689,0.532-i*0.138,0.213,0.022,ink,0.003,0.014);
    p.slab(0.878,0.532-i*0.138,0.06,0.022,ink,0.003,0.014);
  }
  inscription('ALL ARE WELCOME',1.77,-0.119,1.765,1.144,0.089,ink);
  for (let i = 0; i < 23; i++) {
    let x = 0.157 + i * 0.369;
    B(x, -0.04, 0.134, x + 0.348, -0.031, 0.17 + 0.066 * (i % 3), brick(i % 4 ? 0x682832 : 0x542e30));
    if (i % 3 == 0) {
      for (let j = -2; j < 3; j++) {
        let a = new V(x + 0.038 * j, -0.078, 0.148);
        quad(
          a.clone(),
          a.add(X.scale(0.028)),
          a.add(new V(-0.017 * j, -0.026, 0.211 - 0.008 * j * j)),
          a.clone(),
          new M(0x495125),
        );
      }
    }
  }
}

// #164 04:11–04:18. This eatery follows the 444 glass bay. Its upper
// storey and party walls are supplied by the measured shop row.
export function dundasEast(w,i,side) {
  // 164 at 251–255s, looking east from the church platform. The shop
  // limits in the simplified eastern row are approximate, not surveyed.
  const lines=side<0?[
    ['SUNFLOWER HEALTH BEAUTY CENTRE',0x264785,0xe5ded0,''],
    ['CHINESE BAKERY',0xe2b977,0x7f2a23,'大龍鳳餅家'],
    ['RESTAURANT',0x4d312a,0xdaba88,'']
  ]:[
    ['MATSUTEI SUKIYAKI',0x203f5b,0xfaf5e9,''],
    ['99 PHARMACY',0xf1ece0,0x213753,''],
    ['FOUR SEASON CAFE',0x962123,0xf7e4ba,'']
  ];
  const [name,bg,fg,han]=lines[i];
    const lettering=new M(fg,-1.26),trim=new M(0x544840,.34);
    B(.09,-.39,3.215,w-.087,-.29,4.115,new M(bg,.26));
    for(const z of [3.218,4.077])B(.078,-.412,z,w-.078,-.356,z+.039,trim);
    const width=Math.min(6.99,name.length*.493);
    if(side>0 && i===0){
      // In dundas-east.js the projecting disc and its steel arm occupy
      // x=4.58..4.81. Keep its surveyed position between the two words.
      letters('MATSUTEI',2.062,-.447,3.652,3.306,.38,lettering,1,.029);
      letters('SUKIYAKI',6.664,-.447,3.652,2.681,.38,lettering,1,.029);
    }else if(side>0) letters(name,w/2,-.447,3.652,width,.38,lettering,1,.029);
    else inscription(name,(w-width)*.5,-.409,han?3.306:3.474,width,han?.21:.364,lettering);
    if(han) inscription(han,1.899,-.412,3.678,w-3.798,.305,lettering);
    if(side<0&&i===0) {
      projecting(.212,3.195,2.241,.501,bg,fg,[]);
      for(const s of [-1,1]) {
        const x=.212+s*.133;
        section(new V(x,s<0?-.395:-.816),new V(x,s<0?-.816:-.395),()=>{
          for(const [j,letter] of [...'BEAUTY'].entries())inscription(letter,.135,0,5.07-.312*j,.162,.213,lettering);
        });
      }
    }
    if(side>0&&i===2) {
      projecting(w-.231,2.835,.861,1.416,0xa32221,0xfefefe,[]);
      for(const s of [-1,1]){
        const x=w-.231+s*.132;
        section(new V(x,s<0?-.421:-1.694),new V(x,s<0?-1.694:-.421),()=>{
          inscription('SPA',.187,0,3.094,.864,.316,new M(0xf7ede1,-1.26));
        });
      }
    }
}

export function noodleBay(w) {
  const finish=new M(0x594844,0.17), blackened=new M(0x232329,0.31);
  const metal=new M(0xc7bfb5,0.49);
  for (const x of [0.032,w-0.351]) {
    B(x,-0.067,0.113,x+0.329,0.667,4.324,brick(0x8e4936));
    for (let i=0;i<4;i++) B(x+0.079*i,-0.089,0.132,x+0.079*i+0.068,0.017,4.13,brick(0x8d4e3e));
  }
  B(0.313,-0.017,0.134,w-2.091,0.229,0.541,finish);
  vitrine(0.318,w-2.089,0.057,0.536,4,0xc7c3bb);
  B(0.297,-0.038,1.642,w-2.067,0.181,1.721,metal);
  B(0.282,0.012,2.866,w-0.209,2.144,3.182,new M(0xd1c5ae));
  entry(w-2.092,w-0.329,0.743,0x958e85);
  // Keep the menu at sill level. Use small separate placards on the
  // outer panels so eye level views can reach the two dining tables.
  const pitch=(w-2.407)/4;
  for(const i of [0,3]){
    const u=.318+(i+.5)*pitch;
    const board=new Panel(new V(u,.052,.827),X.scale(pitch-.139),Z.scale(.423));
    board.slab(.5,.5,1,1,i?finish:new M(0xe3ceb0),.006);
    if(i){
      board.dish(.731,.498,.422,.772,2);
      for(let j=0;j<3;j++)board.slab(.251,.274+j*.195,j===1?.315:.273,.038,new M(paper),.003,.008);
    }else{
      board.disc(.244,.467,.362,.561,metal);
      board.disc(.244,.527,.336,.461,new M(0x9d3520),.011);
      board.line(.198,.548,.387,.884,.012,finish,.015);
      board.line(.241,.529,.431,.83,.012,finish,.015);
      board.disc(.667,.497,.292,.441,finish);
      board.disc(.667,.572,.289,.377,new M(0x748044),.012);
      board.slab(.664,.169,.396,.051,finish,.004,.008);
    }
  }
  for (const x of [1.154,2.737,5.083]){
    const p=new Panel(new V(x,0.054,1.358),X.scale(0.841),Z.scale(0.459));
    if(x===2.737){
      p.slab(.5,.5,.68,.93,new M(0x923d31),.005);
      p.dish(.5,.55,.477,.71,3);
      p.slab(.5,.125,.32,.043,new M(paper),.004,.009);
    }else{
      const right=x>3;
      p.slab(.5,.5,1,1,new M(0xe5ddd0),.005);
      p.dish(right?.327:.71,.461,right?.531:.47,.722,Math.floor(x));
      for(let j=0;j<(right?3:4);j++)p.slab(right?.786:.228,.251+j*(right?.204:.162),j%2?.245:.31,.039,new M(0x563735),.004,.009);
    }
  }
  B(0.217,-0.233,3.016,w-0.244,0.057,4.136,blackened);
  B(w-3.114,-0.256,3.046,w-0.271,-0.211,4.105,new M(0xf2ebdf,1.352));
  inscription('QING SHU',w-2.863,-0.271,3.718,2.286,0.277,blackened);
  inscription('HOT POT',w-2.747,-0.271,3.279,2.048,0.255,new M(0xbe4346));
  inscription('MALATANG',0.838,-0.252,3.349,3.375,0.417,new M(paper,-1.412));
  projecting(0.341,3.287,0.944,1.658,0xdedbcd,0x282c2f,['NON-SPICY','SOUP BASE'],'NOW AVAILABLE');
  // The second projecting menu sits below the tall blue neighbouring
  // sign (#164 251 and 255 s). Both remain clear of the entrance canopy.
  const x=w-.162;
  projecting(x,2.93,1.05,1.969,0xf5eee3,0x332b2a,[]);
  projecting(x,4.027,2.842,.931,0x20334d,0xfdf7ed,[]);
  for(const side of [-1,1]){
    const q=x+side*.137;
    const front=(a,b,draw)=>section(new V(q,side<0?b:a),new V(q,side<0?a:b),draw);
    front(-2.258,-.419,()=>{
      for(const [i,name] of ['MALA HOT POT','MALA MIX','MALA DRY POT'].entries()){
        const z=3.679-.289*i;
        inscription(name,.048,0,z,1.093,.127,blackened);
        for(let j=0;j<5;j++) B(.065+j*.092,-.01,z-.065,.134+j*.092,.003,z-.033,finish);
      }
      inscription('青蔬',1.217,0,3.651,.555,.195,finish);
      const dish=new Panel(new V(1.48,.004,3.343),X.scale(.674),Z.scale(.47));
      dish.dish(.5,.5,.939,.88,3);
    });
    front(-1.216,-.417,()=>{
      const m=new M(0xe8e6da,-1.25);
      inscription('松',.129,0,6.196,.55,.459,m);
      inscription('亭',.129,0,5.61,.55,.452,m);
      for (const [col,word] of ['MATSUTEI','SUKIYAKI'].entries()){
        for (const [i,ch] of Array.from(word).entries()) {
          inscription(ch,.213+col*.219,0,5.346-i*.172,.155,.117,m);
        }
      }
    });
  }
  const p=new Panel(new V(3.492,0.15,2.604),X,Z);
  p.print('OPEN',0.5,0.5,0.439,0.127,new M(0xe36170,1.66),0.014,0.014);
  for(let j=0;j<24;j++){
    const f=(i)=>new V(3.492+0.365*Math.cos(i*Math.PI/12),0.126,2.604+0.151*Math.sin(i*Math.PI/12));
    rod(f(j),f(j+1),0.008,new M(0x52b4a3,1.697),5);
  }
  // The generic shop room starts 2.26 m inside the glass. Continue the
  // floor under the near tables and leave the whole door width clear.
  const timber=new M(0x81432b),warm=new M(0xffd998,1.42);
  B(.123,.061,.061,w-.131,2.283,.15,new M(0xaca39b));
  B(.168,5.996,.148,5.513,6.437,2.716,timber);
  B(.179,5.538,.147,5.53,6.041,1.014,blackened);
  B(.141,5.487,1.008,5.566,6.101,1.079,metal);
  for(const z of [1.376,1.917,2.487])B(.246,5.691,z,5.464,6.121,z+.053,finish);
  B(.302,5.729,2.453,5.365,5.846,2.49,warm);
  for(const [x,z,size] of [[.684,1.429,.193],[1.345,1.429,.122],[1.721,1.429,.121],[2.851,1.97,.136],[3.464,1.97,.161]]){
    for(let k=0;k<3;k++)pole(x,5.861,z+.06*k,z+.063+.06*k,size-k*.012,new M(paper),9);
  }
  B(4.021,.843,.147,5.831,2.937,1.159,timber);
  B(3.985,.784,1.157,5.861,3,1.239,metal);
  B(4.078,1.336,1.237,4.412,2.783,1.292,blackened);
  for(let j=0;j<4;j++){
    const d=1.405+j*.342;
    B(4.097,d,1.291,4.389,d+.304,1.336,new M([0xa37d31,0x49704f,0xc45c31,0xf9dab2][j]));
  }
  // Small vessels and a covered pot sit on the front tables.
  for(const [x,y]of [[1.504,1.177],[2.724,1.393],[3.269,1.207]]){
    rod(new V(x,y,.96),new V(x,y,1.083),.073,new M(paper),11,.14);
    pole(x,y,1.081,1.099,.146,metal,11);
    pole(x,y,1.099,1.103,.126,finish,10);
  }
  for(const s of [-1,1]){
    rod(new V(2.706+s*.023,1.422,1.1),new V(2.841+s*.043,1.448,1.349),.008,timber,6);
  }
  for(const [x,h]of [[2.959,1.102],[3.078,1.227]]){
    pole(x,1.621,.96,h,.046,h>1.2?finish:new M(paper),8);
    pole(x,1.621,h,h+.036,.052,blackened,8);
  }
  // Show the terminal and raised serving shelf above the menu strip.
  B(5.167,1.138,1.231,5.411,1.369,1.651,blackened);
  B(4.874,1.069,1.551,5.657,1.193,2.038,blackened);
  B(4.921,1.052,1.599,5.615,1.08,1.999,new M(0x41646e,.32));
  for(const x of [4.058,4.601])for(const y of [.879,2.832])B(x,y,1.231,x+.033,y+.05,1.872,metal);
  B(4.045,.821,1.858,4.648,2.893,1.927,finish);
  B(4.106,.85,1.836,4.536,2.84,1.864,warm);
  for(let i=0;i<3;i++) {
    const x=[1.232,3.002,4.968][i];
    for (const d of [1.364,3.127,4.873]) {
      if(i===2&&d<4)continue;
      pole(x,d,0.156,0.907,0.073,blackened,7);
      B(x-0.497,d-0.465,0.899,x+0.493,d+0.469,0.96,finish);
      pole(x,d,0.951,0.973,0.161,metal,14);
      if(i===0||d>4){
        pole(x,d,.972,1.208,.139,metal,11);
        pole(x,d,1.207,1.244,.148,blackened,11);
        pole(x,d,1.243,1.311,.032,finish,7);
      }
      for(const s of [-1,1]){
        const px=x+0.655*s;
        pole(px,d,0.149,0.643,0.064,blackened,7);
        B(px-0.184,d-0.21,0.593,px+0.184,d+0.21,0.659,new M(0x752922));
        B(px+.176*s-.028,d-.21,.615,px+.176*s+.028,d+.21,1.148,new M(0x842e2a));
      }
      pole(x,d,2.135,3.17,0.013,new M(iron),6);
      rod(new V(x,d,1.998),new V(x,d,2.266),0.212,new M(0xc5823a),10,0.081);
      pole(x,d,1.969,2.009,0.127,new M(0xe6c297,1.647),10);
    }
  }
}

// Only edges exposed to the intersection get windows and roof trim, avoiding
// opaque red towers in long views without adding full distant interiors.
export function distant(a, b, h, id) {
  let m = a.add(b).scale(0.5);
  let west = m.x > -64 && m.x < 46 && Math.abs(m.y) < 107;
  if ((!west && (m.x < 125 || m.x > 330 || Math.abs(m.y) > 170)) || h < 3 || h > 18 || b.sub(a).len() < 2.09) {
    return;
  }
  let n = b.sub(a).cross(Z).unit();
  if (n.x * ((west ? 16 : 162) - m.x) + n.y * (-7 - m.y) < 0.5) {
    return;
  }
  section(a.clone(), b.clone(), (w) => {
    let floors = clamp(Math.trunc(h / 2.677), 1, 5),
      cols = Math.max(1, Math.trunc(w / 2.53));
    let close = (west ? Math.abs(m.x - 16) < 37 : m.x < 205) && Math.abs(m.y) < 67;
    let step = h / floors,
      span = w / cols;
    let c = [0xa3967e, 0x884937, 0x91604c, 0x867364, 0xac8a67, 0x816761][id % 6];
    B(0.008, -0.021, 0.012, w - 0.005, 0.017, h - 0.022, brick(c));
    B(-0.046, -0.097, h - 0.144, w + 0.051, 0.143, h + 0.077, new M(0x4b433c));
    B(0.021, -0.065, 0.013, w - 0.017, 0.014, 0.459, concrete(0x756b5f));
    for (let j = 0; j < floors; j++) {
      for (let i = 0; i < cols; i++) {
        let door = j == 0 && i % 5 == 1;
        let x = span * (i + 0.211),
          r = x + 0.517 * span,
          low = door ? 0.143 : step * (j + 0.277),
          high = step * (j + 0.827);
        face(
          new V(x - 0.078, -0.097, low - 0.042),
          X.scale(r - x + 0.159),
          Z.scale(high - low + 0.106),
          new M(0x453d37),
        );
        if (close) {
          let edge = n.x * (162 - m.x) > 0 ? x - 0.078 : r + 0.081;
          face(new V(edge, -0.097, low - 0.042), Y.scale(0.079), Z.scale(high - low + 0.106), new M(0x605449));
        }
        face(
          new V(x, -0.109, low),
          X.scale(r - x),
          Z.scale(high - low),
          new M(door ? 0x653f2d : [0x526069, 0x464742, 0x736960, 0x38434d][(id + 2 * i + j) % 4], 0.522),
        );
        if (close) {
          B(x - 0.108, -0.162, low - 0.073, r + 0.113, -0.033, low + 0.059, new M(0x9f917b));
          face(new V(x, -0.157, high - 0.352), X.scale(r - x), Z.scale(0.038), new M(0x463e35));
          let q = (x + r) * 0.5;
          if (!door) {
            face(new V(q - 0.022, -0.154, low), X.scale(0.049), Z.scale(high - low), new M(0x433730));
          } else {
            B(x - 0.151, -0.627, high + 0.05, r + 0.185, -0.045, high + 0.167, new M(0x403732, 0.27));
          }
        }
      }
    }
    if (close && w > 5) {
      rainpipe(w - 0.228, h - 0.14);
    }
  });
}
