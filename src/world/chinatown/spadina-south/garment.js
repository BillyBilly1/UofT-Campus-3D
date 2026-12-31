import {phoebeCourt} from './phoebe-court.js';
import { empireWindow } from './merchants.js';
// The clothing factories are independent surveyed elevations. Dimensions
// use the 2025 outline. Cornices, piers and window rhythms are taken from
// business, building-owner and heritage photos (see docs/spadina-south.md).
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
  tin,
  cast,
  slate,
  iron,
  zinc,
  oak,
  daylight,
  bronze,
} from './kit.js';
import {
  paint,
  chalk,
  limestone,
  gunmetal,
  terracotta,
  brass,
  black,
  felt,
  milk,
  redOak,
  mould,
  surround,
  chamber,
  courses,
  coping,
  curved,
  utility,
  scupper,
  springDoor,
  litCase,
  nozzle,
} from './joinery.js';
import { millWindow, factoryBay, desk, stool } from './lofts.js';
const oxblood = paint(0x824634, 0.0215),
  ocho = paint(0xbe875e, 0.0215),
  pine = paint(0x254037, 0.225),
  sandstone = paint(0xc7b699, 0.0214),
  porter = paint(0x714029, 0.0218);
const fadedRed = paint(0xbf6136, 0.0215),
  ink = paint(0x273036, 0.246),
  ivory = paint(0xe7dcca, 0.0213),
  lane = paint(0x595650, 0.0213);
function fold(l, r, z, h, steps) {
  const dz = h - z;
  for (let j = 0; j < steps; j++) {
    const a = l + ((r - l) * j) / steps,
      b = l + ((r - l) * (j + 1)) / steps;
    const p = v(a, -0.114, h),
      q = v(b, -0.114, h),
      mid = v((a + b) / 2, -0.366, z + 0.016),
      back = v(a, -0.148, z);
    quad(back, mid, p, p, tin);
    quad(mid, q, p, p, cream);
    quad(mid, v(b, -0.148, z), q, q, zinc);
    quad(back, v(a, -0.078, z), v(b, -0.078, z), mid, slate);
  }
  mould(l, r, -0.19, 0.041, z - 0.077, z, tin);
  mould(l, r, -0.24, 0.012, h, h + 0.069, cream);
}
function robertson(k, w, h) {
  const main = k === 3,
    side = k === 2;
  const count = main ? 7 : side ? 9 : k === 1 ? 8 : 10;
  const lower = 4.551,
    top = h - 0.791,
    rise = (top - lower) / 4,
    pitch = w / count;
  for (let i = 0; i < count; i++) {
    const a = pitch * i,
      b = a + pitch,
      x = (a + b) / 2;
    if (main || side) {
      // The corner returns into the Sullivan elevation. Its lintel is a
      // continuous sequence of folded zinc plates above rusticated piers.
      const record = main ? i < 3 : i >= 5;
      factoryBay(
        a,
        b,
        0.132,
        lower,
        sandstone,
        record ? 'record' : 'coffee',
        i,
        main ? (i === 1 ? 'SONIC BOOM' : i === 3 ? '215' : i === 5 ? 'DARK HORSE' : '') : i === 6 ? '215' : '',
        0.481,
      );
      courses(a - 0.015, a + 0.405, 0.151, lower - 0.22, -0.19, 0.525, ivory, sandstone);
      courses(b - 0.406, b + 0.013, 0.151, lower - 0.22, -0.192, 0.525, ivory, sandstone);
      if (main && i === 3) {
        const s = lower - 0.428;
        curved(a + 0.21, b - 0.21, s - 0.033, 0.779, -0.233, -0.018, 0.265, sandstone, limestone, 17);
        B(x - 0.206, -0.279, s + 0.527, x + 0.205, -0.036, s + 1.004, limestone);
        letters('215', x, -0.31, s + 0.762, 0.346, 0.165, black, 0, 0.021);
        B(x - 0.327, -0.242, 0.162, x + 0.334, -0.003, 0.209, slate);
      }
      if (main && i < 3) {
        roundel(x, 0.098, 2.617, 0.55, paint(0xd35427, 0.209), 26);
        letters('SONIC', x, 0.062, 2.742, 0.87, 0.168, ink, 0, 0.026);
        letters('BOOM', x, 0.058, 2.512, 0.762, 0.156, ink, 0, 0.026);
        letters('RECORDS', x, 0.055, 2.338, 0.531, 0.081, ink);
      }
      if (main && i > 3) {
        letters('DARK HORSE', x, 0.076, 2.721, 2.371, 0.233, milk, 3, 0.014);
        letters('ESPRESSO BAR', x, 0.075, 2.142, 1.672, 0.118, milk, 0);
        for (let j = 0; j < 3; j++)
          for (let sign of [-1, 1]) {
            const at = (a, z) => v(x + a * sign, 0.068, 2.263 + z);
            quad(
              at(0.071, 0.124 - j * 0.056),
              at(0.634 - j * 0.105, 0.224 - j * 0.085),
              at(0.45 - j * 0.082, 0.126 - j * 0.07),
              at(0.07, 0.091 - j * 0.056),
              brass,
            );
          }
        roundel(x, 0.064, 2.374, 0.119, paint(0xbe5034), 16);
      }
    } else {
      millWindow(a, b, 0.113, lower, terracotta, gunmetal, 3, i, 'factory', 0.144);
    }
    for (let j = 0; j < 4; j++) {
      const z = lower + j * rise;
      const tall = main && (i === 0 || i === 6) && j < 3;
      if (tall) {
        panel(a, a + 0.951, 0, z, z + rise, terracotta);
        panel(b - 0.953, b, 0, z, z + rise, terracotta);
        chamber(a + 0.95, b - 0.95, z, z + rise, 0, 1.872, oak, paint(0x686867, 0.3793), cast, slate);
        panel(a + 0.951, b - 0.953, 0.147, z, z + rise, windowGlass);
        mould(x - 0.051, x + 0.05, 0.086, 0.178, z, z + rise, tin);
        mould(a + 0.948, b - 0.948, 0.075, 0.194, z, z + 0.628, zinc);
        mould(a + 0.948, b - 0.948, 0.061, 0.194, z + 0.617, z + 0.684, tin);
        panel(a + 1.114, b - 1.241, 0.649, z + rise - 0.532, z + rise - 0.456, daylight);
      } else millWindow(a, b, z, z + rise, terracotta, tin, 3, 5 * i + 2 * j, 'loft');
    }
    mould(a - 0.054, a + 0.197, -0.168, 0.066, lower, top + 0.167, terracotta);
    mould(b - 0.187, b + 0.018, -0.164, 0.056, lower, top + 0.183, terracotta);
    if (main || side) {
      mould(a + 0.15, b - 0.15, -0.047, 0.073, top - 0.016, top + 0.236, oxblood);
      for (let p of [a + 0.256, b - 0.38]) mould(p, p + 0.109, -0.118, 0.011, top - 0.183, top + 0.421, cream);
      if (!main || i !== 3) fold(a, b, lower - 0.261, lower + 0.344, 10);
    }
  }
  panel(0, w, 0, top, h, terracotta);
  mould(0.013, w - 0.012, -0.102, 0.195, h - 0.312, h - 0.244, oxblood);
  coping(0, w, h, terracotta, cast);
  if (side || k === 0) {
    scupper(0.406, -0.291, h);
    scupper(w - 0.422, -0.303, h);
    utility(1.241, -0.21, 1.031);
  }
}
// The street-facing workshop is inferred; avoid extending one identical
// file wall through the Phoebe frontage or into the separate 197 lobby.
function phoebeWork(a,b,s,z,i){
  const x=(a+b)/2,w=b-a;
  const light=(p,y)=>B(p-.407,y,z-.109,p+.414,y+.211,z,daylight);
  // Inferred work rooms on the Phoebe side. Preserve the factory
  // window axes and the sightline to the separately recessed 197 entry.
  if(i===3||i===5){
    const left=i===3?a+.854:a+.1;
    const right=i===3?b-.122:b-.792;
    const deep=i===3?3.662:3.428;
    const cut=left+(right-left)*(i===3?.391:.577);
    B(left,deep-.031,s,right,deep+.049,z-.198,i===3?pine:porter);
    for(const u of [left,cut,right-.043])B(u,deep-.322,s,u+.038,deep+.016,z-.187,oak);
    for(let j=0;j<3;j++){
      const h=s+1.262+j*.381;
      B(left,deep-.352,h,cut,deep+.017,h+.043,oak);
      for(const [f,m] of [terracotta,cream,brass,gunmetal].entries()){
        const x=left+.089+f*(cut-left-.178)*.25;
        if(i===3)B(x,deep-.299,h+.043,x+.097,deep-.042,h+.236+.056*(f%2),m);
        else pole(x+.038,deep-.19,h+.043,h+.24+.074*(f%2),.062,m,8);
      }
    }
    B(cut+.085,deep-.113,s+1.251,right-.116,deep-.01,z-.455,ivory);
    panel(cut+.123,right-.166,deep-.118,s+1.296,z-.496,i===3?slate:pine);
    const dx=(right-cut-.453)/3;
    for(let j=0;j<3;j++){
      const q=cut+.186+j*dx;
      panel(q,q+dx*.83,deep-.125,s+1.42+j*.086,z-.649-j*.171,[sandstone,terracotta,ivory][j]);
    }
    const u=i===3?cut+.412:left+.219;
    pole(u,deep-.477,z-.519,z,.012,iron,5);
    rod(v(u,deep-.477,z-.671),v(u,deep-.477,z-.497),.153,gunmetal,8,.056);
    pole(u,deep-.477,z-.68,z-.664,.124,daylight,8);
  }else if(i===1||i===4||i===7){
    const start=i===1?a+.809:a+.225,end=i===1?b-.186:b-.842;
    const pitch=(end-start)/3;
    for(let j=0;j<3;j++){
      const u=start+(j+.5)*pitch;
      const h=s+.942+.118*j;
      B(u-.383*pitch,2.886,h,u+.391*pitch,2.94,h+.719,oak);
      panel(u-.346*pitch,u+.35*pitch,2.878,h+.031,h+.687,[ivory,slate,terracotta][j]);
      if(i===1||i===7)panel(u-.227*pitch,u+.198*pitch,2.872,h+.114,h+.444,i===1?porter:ivory);
      else for(let k=0;k<4;k++)panel(u-.288*pitch,u+.219*pitch,2.87,h+.168+k*.112,h+.207+k*.112,k<2?cream:pine);
    }
    B(start,2.604,s+.756,end,2.953,s+.811,redOak);
    for(const u of [start+.059,end-.066])B(u-.028,2.678,s,u+.028,2.814,s+.757,gunmetal);
  }
  if(i===0||i===3||i===5){
    const u=i===3?a+.371:b-.352;
    B(u-.225,1.835,s,u+.225,3.294,z,oak);
    for(let n=0;n<4;n++){
      const h=s+.416+n*.418;
      B(u-.227,1.536,h,u+.226,1.857,h+.044,brass);
      B(u-.186,1.603,h+.044,u+.124,1.834,h+.204,[slate,cream,terracotta,cast][n]);
    }
    if(w>1.882){
      const d=i===3?b-.519:a+.512;
      B(d-.314,2.679,s,d+.313,3.212,s+1.406,i===3?terracotta:slate);
      for(let j=0;j<3;j++){
        const h=s+.172+j*.392;
        panel(d-.279,d+.271,2.673,h,h+.339,oak);
        B(d-.073,2.626,h+.191,d+.073,2.71,h+.224,brass);
      }
      B(d-.231,2.754,s+1.407,d+.254,3.11,s+1.521,cream);
    }
    if(i!==5)desk(x,1.146,s,w*.64,i?'tailor':'archive');
    else{
      B(a+.152,.887,s,b-.18,1.461,s+.337,slate);
      B(a+.152,1.438,s+.312,b-.18,1.71,s+.794,gunmetal);
    }
    light(x,1.14);
  }else{
    const m=i===1?brass:i===2?terracotta:i===4?slate:cream;
    B(a+.089,2.964,s,b-.123,3.348,z,m);
    panel(a+.146,b-.172,2.948,s+.872,z-.412,cast);
    if(i===2||i===7){
      desk(x,1.918,s,w*.762,'tailor');
      stool(i===2?x-.456:x+.537,1.16,s,gunmetal);
    }else{
      B(a+.154,.946,s,b-.178,1.504,s+.284,oak);
      for(let j=0;j<(i===1?5:3);j++){
        const p=a+.439+j*w*.146,t=s+1.26+(.102*j);
        pole(p,1.213,s+.284,t,.153,[cream,slate,brass,m,cast][j],8);
        pole(p,1.213,t,t+.057,.049,oak,5);
      }
    }
    const half=i===1?a+.432:b-.429;
    B(half-.196,2.183,s,half+.192,2.973,s+1.982,oak);
    for(let n=0;n<4;n++){
      const h=s+.481+n*.378;
      B(half-.178,2.049,h,half+.174,2.271,h+.032,cream);
      B(half-.126,2.07,h+.032,half+.125,2.219,h+.168,n===1?terracotta:slate);
    }
    light(i===1?x:x+.37,1.876);
  }
}
// South face. Preserve bay and sash spacing. Roller heights and
// furnishings reflect mixed studio use and are not occupancy records.
const phoebeLights=[
  [[0,0,.4,.45],[.22,.22,0,.07],[.53,0,0,0],[.8,.77,0,.65],[0,.4,.53,0],[0,.19,.18,.12],[.34,0,.07,.09],[0,0,.15,.34]],
  [[.29,.29,.34,0],[.58,.64,.66,.34],[0,.09,.18,.23],[0,0,0,0],[.1,.1,.76,.72],[.36,.19,0,0],[0,.61,.43,.08],[.18,.17,.13,0]],
  [[.68,.55,.18,.08],[0,0,0,.12],[.68,.79,.52,.51],[.23,.12,.11,.27],[.61,.77,.25,.22],[0,.29,0,.33],[.63,0,.18,.18],[.43,.35,.19,.23]],
  [[0,0,.07,.08],[.46,.56,.46,.18],[0,.39,.42,.08],[.37,.44,.08,.07],[.61,.54,.74,.68],[0,.18,.36,.28],[.23,.12,.1,0],[.55,.57,0,0]],
  [[.81,.8,.22,.29],[.12,.42,.29,.08],[.58,.6,.63,.55],[.29,0,0,.46],[0,.2,0,.21],[.73,.65,.29,0],[0,.17,.14,.15],[0,.11,.11,.42]]
];
function studioAt(l,r,s,t,i,j){
  const x=(l+r)/2;
  if((i===1||i===3||i===4||i===7)&&j<3)return;
  if((j===0&&(i===0||i===5))||(j===1&&i===2)||(j===2&&i===6))return;
  if((i===2&&j===0)||(i===6&&j===1)||(i===1&&j===4)||(i===5&&j===3)){
    B(l+.133,.823,s,r-.189,1.411,s+.397,oak);
    B(l+.094,.752,s+.389,r-.121,1.412,s+.473,cast);
    for(const [p,m,w]of [[l+.32,redOak,.231],[x,ink,.392],[r-.63,ivory,.29]]){
      B(p,.811,s+.473,p+w,1.163,s+.805,m);
      panel(p+.046,p+w-.054,.799,s+.584,s+.64,tin);
    }
    B(x-.818,.624,t-.218,x+.831,.949,t-.113,daylight);
    for(const p of [x-.743,x+.728])pole(p,.873,t-.136,t,.012,tin,5);
  }else if((i+j)%2===0){
    const p=i%3===0?r-1.04:l+.156;
    B(p,.722,s,p+.767,1.427,t-.119,j===1?slate:oak);
    for(let n=0;n<4;n++){
      B(p+.067,.699,s+.149+n*.355,p+.716,.764,s+.458+n*.355,ivory);
      B(p+.276,.672,s+.387+n*.355,p+.523,.727,s+.424+n*.355,gunmetal);
    }
    const a=p<x?p+.921:l+.18,b=p<x?r-.164:p-.152;
    panel(a,b,1.406,s+.092,t-.251,p<x?pine:chalk);
  }else{
    B(l+.129,.972,s,l+.188,1.419,t,cast);
    B(l+.14,.92,t-.21,r-.123,1.23,t-.113,gunmetal);
    B(x-.431,.962,t-.23,x+.474,1.16,t-.204,daylight);
    B(l+.234,.788,s,r-.211,1.392,s+.252,j===4?redOak:gunmetal);
    B(x+.067,.91,s+.201,r-.29,1.19,s+.674,j===3?ivory:ink);
    B(l+.247,.847,s+.241,x-.177,1.26,s+.334,oak);
  }
}
// South return facing Phoebe. The lower black-framed lights sit just
// above the wheel stops. Preserve the deep workrooms in the existing
// masonry bays while splitting off the low glazing and grey spandrel.
function phoebeBasement(l,r,t,wall,i){
  const a=l+.427,b=r-.419,top=1.227;
  panel(l,a,0,.108,t,wall);
  panel(b,r,0,.108,t,wall);
  panel(a,b,0,.108,.308,wall);
  panel(a,b,0,top,1.941,wall);
  panel(a,b,0,3.478,t,wall);
  chamber(a,b,.308,3.478,0,3.922,oak,limestone,cast,slate);
  for(const [s,h,n]of [[.308,top,4],[1.941,3.478,4]]){
    panel(a,b,.212,s,h,windowGlass);
    surround(a+.027,b-.024,s+.017,h-.019,.112,.232,black,.059);
    for(let j=1;j<n;j++){
      const x=a+(b-a)*j/n;
      B(x-.034,.117,s,x+.033,.235,h,black);
    }
    if(s>1)B(a,.129,2.984,b,.227,3.039,black);
    B(a-.036,-.094,s-.075,b+.039,.168,s+.009,cast);
  }
  for(let j=0;j<3;j++){
    const q=top+.034+j*.218;
    B(a-.143,-.041,q,b+.14,.041,q+.204,wall);
  }
  const offset=i===0||i===3||i===7?.92:.14;
  B(a+offset, .319,.31,b-.402,.641,.409,slate);
  for(const x of [a+offset+.093,b-.516])B(x-.036,.363,.398,x+.037,.602,1.158,iron);
  B(a+offset-.013,.308,1.138,b-.377,.65,1.202,oak);
  for(let j=0;j<(i===3?3:i===4?5:2);j++){
    const x=a+offset+.067+j*.287;
    B(x,.349,.408,x+.219,.629,.638+.071*((j+i)%4),[tin,slate,redOak,terracotta][(i+j)%4]);
  }
  phoebeWork(a,b,.308,3.478,i);
}
function empire(k, w, h) {
  const main = k === 5,
    isCorner = k === 0;
  const brick = paint(0x934b39, 0.0215),
    band = paint(isCorner ? 0x98928b : 0xb7987d, 0.0214);
  const stops = main
    ? [0, 0.187, 0.484, 0.614, 0.825, 1]
    : isCorner
      ? [0, 0.123, 0.255, 0.376, 0.489, 0.616, 0.752, 0.883, 1]
      : k === 1
        ? [0, 0.174, 0.38, 0.633, 0.808, 1]
        : k === 2
          ? [0, 0.14, 0.31, 0.474, 0.656, 0.828, 1]
          : [0, 0.5, 1];
  // The municipal points (14207146, 10494212) are ~12 m back inside
  // the footprint. Keep 205 on the centre line of the factory front
  // per the Wood Design & Building description. The southern entrance
  // position is inferred from the last bay, not surveyed at the door.
  const panes = [2, 6, 2, 4, 2],
    base = 3.821,
    top = h - 0.87,
    high = (top - base) / 5;
  if (w < 3.6) {
    panel(0, w, 0, 0, h, brick);
    return;
  }
  for (let i = 0; i < stops.length - 1; i++) {
    const l = w * stops[i],
      r = w * stops[i + 1],
      x = (l + r) / 2;
    const shop = main || isCorner || k === 4;
    if (shop) {
      const address = main ? (i === 2 ? '205' : i === 4 ? '197' : '') : isCorner && i === 6 ? '197' : '';
      if(isCorner&&!address)phoebeBasement(l,r,base,band,i);
      else factoryBay(
        l,
        r,
        0.142,
        base,
        band,
        isCorner && i >= 4 ? 'tailor' : 'archive',
        i,
        address,
        0,
        main ? empireWindow : isCorner ? phoebeWork : null,
        !!address,
      );
      mould(l + 0.027, l + 0.169, -0.131, 0.128, 0.161, base, limestone);
      mould(r - 0.166, r - 0.031, -0.126, 0.116, 0.164, base, limestone);
      if (address) {
        const mainDoor = main && address === '197';
        B(l + 0.081, -0.726, base - 0.471, r - 0.086, 0.049, base - 0.219, mainDoor ? bronze : gunmetal);
        if(isCorner){
          // Deep vestibule of the end bay, seen directly from Phoebe.
          const u=r-.597;
          B(u-.554,2.723,.168,u+.128,3.391,2.483,redOak);
          B(u-.507,2.686,.869,u+.074,2.733,2.286,ink);
          for(const z of [.944,1.221,1.498,1.775,2.052]){
            B(u-.471,2.65,z,u+.044,2.714,z+.184,slate);
            panel(u-.43,u-.218,2.642,z+.072,z+.127,ivory);
          }
          B(x-.714,1.814,3.316,x+.704,2.162,3.429,gunmetal);
          B(x-.686,1.862,3.298,x+.681,2.117,3.326,daylight);
          panel(x-.336,x+.336,3.441,1.048,2.057,zinc);
          B(x+.218,3.386,.877,x+.261,3.491,1.119,brass);
        }
        if (mainDoor) {
          B(x+.98,1.837,.169,r-.347,3.86,3.398,oak);
          panel(x+1.036,r-.414,1.832,.816,2.412,gunmetal);
          for(const q of [1.072,1.347,1.623,1.912])panel(x+1.079,r-.499,1.826,q,q+.081,brass);
          B(x-.57,3.696,.173,x+.57,3.869,2.517,bronze);
          panel(x-.494,x+.489,3.691,1.007,2.376,slate);
          B(x-.482,2.191,3.274,x+.481,2.464,3.428,daylight);
          for (let u of [x - 1.198, x + 1.198]) {
            mould(u - 0.079, u + 0.081, -0.097, 0.612, 0.168, base - 0.476, brass);
            mould(u - 0.123, u + 0.123, -0.128, 0.625, 0.144, 0.407, bronze);
            B(u - 0.074, -0.172, 1.738, u + 0.074, -0.084, 2.298, daylight);
            for (let z of [1.718, 2.289]) B(u - 0.093, -0.191, z, u + 0.092, -0.041, z + 0.041, gunmetal);
          }
          mould(l + 0.103, r - 0.11, -0.734, -0.445, base - 0.515, base - 0.469, brass);
          letters('SPADINA', x, 0.456, 2.71, 1.318, 0.118, chalk, 4, 0.024);
          B(l + 0.496, 1.672, 0.173, x - 1.198, 2.722, 0.634, oak);
          B(l + 0.463, 1.613, 0.631, x - 1.158, 2.804, 0.704, cast);
          for (const u of [l + 0.449, x, r - 0.469]) pole(u, -0.436, base - 0.506, base - 0.462, 0.084, daylight, 8);
        } else {
          B(l + 0.042, -0.03, 0.324, l + 0.252, 0.091, 2.872, oak);
          mould(l + 0.051, l + 0.235, -0.057, -0.019, 1.127, 1.474, gunmetal);
          for (let z of [1.202, 1.309, 1.413]) roundel(l + 0.138, -0.071, z, 0.026, tin, 7);
        }
        letters(address, x, -0.75, base - 0.344, 1.07, 0.193, chalk, 0, 0.014);
        for (let u of [l + 0.33, r - 0.31]) rod(v(u, -0.712, base - 0.188), v(u, -0.038, base + 0.337), 0.018, zinc, 5);
        litCase(l + 0.162, l + 0.738, -0.24, 1.235, 'OFFICES', bronze);
      }
      if (isCorner && i === 0) nozzle(l + 0.177, -0.376, 0.816);
    } else millWindow(l, r, 0.112, base, brick, slate, 3, i, 'factory', 0.124);
    for (let j = 0; j < 5; j++) {
      const z = base + high * j;
      millWindow(l,r,z,z+high,brick,gunmetal,main?panes[i]:isCorner?4:3,3*i+5*j,'factory',0,undefined,false,
        isCorner?phoebeLights[j][i]:undefined);
      if(isCorner)studioAt(l+(r-l)*.109,r-(r-l)*.109,z+high*.192,z+high*.844,i,j);
      if (main || isCorner) {
        const d = (r - l) * 0.109;
        if(main){
          const s=z+high*.192,t=z+high*.844;
          // Keep the surveyed pier rhythm. Flanking studio bays read
          // through open lights towards plan storage and a work bench.
          if(i===0&&(j===0||j===2||j===3)){
            const p=l+d+.132;
            B(p,.627,s,p+.621,1.37,t-.178,j===2?cast:redOak);
            for(let u=s+.149;u<t-.547;u+=.374){
              B(p+.043,.59,u,p+.575,.642,u+.278,slate);
              B(p+.069,.581,u+.038,p+.117,.596,u+.221,cream);
            }
            panel(p+.709,r-d-.04,1.389,s+.048,t-.173,j===0?cream:bronze);
          }else if(i===1&&j===1){
            B(l+d+.141,.624,s+.49,x-.881,1.13,s+.567,oak);
            for(const u of [l+d+.253,x-1.027])B(u,.648,s,u+.069,1.121,s+.546,iron);
            for(const [n,m] of [cream,zinc,terracotta,oak].entries()){
              const u=l+d+.391+n*.14;
              B(u,.777,s+.566,u+.115,1.071,s+.964-(n%3)*.071,m);
            }
          }else if(i===2){
            const p=j===1||j===4?x+.194:x-.497;
            B(p-.081,.557,s,p+.078,1.42,t,cast);
            B(p+.072,1.146,s,r-d-.076,1.396,s+.653,j<2?redOak:slate);
            if(j===0||j===3)panel(l+d+.064,p-.088,.572,s+.872,t,cream);
          }else if((i===3||i===4)&&j===3){
            const q=i===3?x+.474:x-.426;
            B(q-.062,.658,s,q+.057,1.425,t,i===3?oak:iron);
            panel(i===3?l+d+.046:q+.069,i===3?q-.069:r-d-.044,.58,t-(i===3?.58:1.17),t,cream);
          }
        }
        if(isCorner&&((j===0&&(i===0||i===5))||(j===1&&i===2)||(j===2&&i===6))){
          const u=i===0||i===2?l+d+.17:r-d-1.126;
          const b=z+high*.192;
          B(u,.642,b,u+.936,1.392,b+1.203,j===1?redOak:slate);
          for(const h of [b+.128,b+.444,b+.76]){
            B(u+.038,.591,h,u+.89,.658,h+.267,oak);
            B(u+.335,.561,h+.117,u+.61,.611,h+.148,tin);
          }
        }
        if(j<3&&(i===1||i===3||i===4||i===7)){
          const u=i===1||i===7?x-.081*(r-l):x+.102*(r-l);
          B(u-.072,.627,z+high*.192,u+.074,1.426,z+high*.844,j===1?oak:cast);
          const a=i===1||i===4?l+d+.085:u+.104,b=i===1||i===4?u-.131:r-d-.081;
          panel(a,b,1.402,z+high*.231,z+high*.71,j===2?slate:cream);
        }
        for (const u of [l + d, r - d]) {
          for (let dz of [0.15, 0.724])
            mould(u - 0.109, u + 0.109, -0.082, 0.018, z + high * dz, z + high * dz + 0.203, band);
        }
        if (main || j < 2) panel(l + d, r - d, 0.169, z + high * 0.44, z + high * 0.463, gunmetal);
      }
    }
    if (main || isCorner) {
      const u = i === 0 ? l + 0.347 : l;
      for (const d of [-0.219, 0.217]) {
        mould(u + d - 0.053, u + d + 0.052, -0.176, 0.047, top - 0.507, top + 0.311, band);
        mould(u + d - 0.103, u + d + 0.102, -0.246, 0.047, top - 0.178, top + 0.173, chalk);
      }
    }
  }
  panel(0, w, 0, top, h, brick);
  mould(0, w, -0.273, 0.147, base - 0.132, base + 0.001, band);
  mould(0, w, -0.176, 0.089, top - high - 0.091, top - high + 0.031, band);
  mould(0, w, -0.234, 0.125, top + 0.023, top + 0.198, limestone);
  mould(0, w, -0.323, 0.122, top + 0.198, top + 0.314, chalk);
  coping(0, w, h, brick, cast);
  if (isCorner) {
    phoebeCourt(w);
    scupper(w - 0.273, -0.219, h);
    scupper(w * 0.377, -0.208, h);
    utility(w - 0.63, -0.223, 1.142);
    B(0, -0.689, 0.094, w, 0.112, 0.132, cast);
    for (let x of [2.712, 17.646, 27.354]) {
      B(x, -1.579, 0.128, x + 1.441, -0.826, 0.236, cast);
      for (let i = 0; i < 6; i++) roofPanel(x + 0.132, x + 1.328, -1.531 + i * 0.105, -1.5 + i * 0.105, 0.24, iron);
    }
  }
}
function ochoHotel(k, w, h) {
  const front = k === 4,
    north = k === 3,
    south = k === 7;
  const count = front ? 3 : north ? 7 : south ? 7 : k === 0 ? 3 : 1;
  const span = w / count;
  for (let i = 0; i < count; i++) {
    const a = i * span,
      b = a + span,
      x = (a + b) / 2;
    if (north && i === count - 1) {
      panel(a, b, 0, 0.01, h, ocho);
      roundel(x, -0.018, 6.731, 1.426, chalk, 36);
      roundel(x, -0.023, 6.731, 1.353, fadedRed, 36);
      letters('OCHO', x, -0.039, 6.75, 2.128, 0.486, chalk, 4, 0.011);
      continue;
    }
    const entrance = (front && i === 1) || (north && i === 4);
    if (entrance || front) {
      const left = a + 0.391,
        right = b - 0.376;
      panel(a, left, 0, 0, 4.887, ocho);
      panel(right, b, 0, 0, 4.887, ocho);
      chamber(left, right, 0.135, 4.887, 0, 3.758, oak, redOak, ocho, felt);
      if (entrance) {
        springDoor(left + 0.171, right - 0.171, 0.831, 0.171, 3.004, black, '195', true);
        for (const [l, r] of [
          [left, left + 0.181],
          [right - 0.179, right],
        ])
          panel(l, r, 0.831, 0.148, 3.004, glass);
        panel(left, right, 0.166, 3.004, 4.84, windowGlass);
        panel(left, right, 0.831, 2.936, 3.142, black);
        roundel(x, 0.127, 3.654, 0.406, fadedRed, 22);
        letters('OCHO', x, 0.111, 3.654, 0.651, 0.137, cream, 3, 0.012);
        B(a + 0.192, -0.439, 0.133, b - 0.192, 0.051, 0.173, cast);
        litCase(right - 0.446, right + 0.098, -0.21, 1.099, 'OCHO');
        desk(x, 2.584, 0.135, 1.96, 'archive');
      } else {
        panel(left, right, 0.176, 0.156, 4.887, glass);
        B(left + 0.086, 2.619, 0.171, right - 0.058, 3.089, 0.643, redOak);
        B(left + 0.074, 2.581, 0.648, right - 0.036, 3.121, 0.765, cream);
        pole(x, 1.976, 0.141, 1.006, 0.087, iron, 8);
        pole(x, 1.976, 0.955, 1.006, 0.509, oak, 16);
        for (const x0 of [x - 0.686, x + 0.686]) stool(x0, 1.875, 0.151, black);
        pole(x, 1.746, 2.739, 4.881, 0.022, brass, 6);
        pole(x, 1.746, 2.579, 2.866, 0.215, paint(0xffd196, 1.513), 12);
      }
      surround(left + 0.006, right - 0.007, 0.184, 4.871, 0.069, 0.223, tin, 0.043);
      mould(x - 0.036, x + 0.036, 0.093, 0.175, entrance ? 3.019 : 0.226, 4.855, tin);
      mould(left, right, 0.077, 0.217, 2.956, 3.051, tin);
      curved(left - 0.074, right + 0.068, 4.633, 0.199, -0.089, 0.092, 0.153, ocho, limestone, 11);
    } else {
      millWindow(a, b, 0, 1.911, ocho, gunmetal, 2, i, 'ocho', 0.122);
      millWindow(a, b, 1.911, 4.887, ocho, tin, 2, i + 9, 'ocho', 0.166);
    }
    millWindow(a, b, 4.887, 7.143, ocho, tin, 2, i + 6, 'ocho', 0.137);
    millWindow(a, b, 7.143, h - 0.297, ocho, tin, 2, i + 3, 'ocho', 0.144);
    mould(a - 0.032, a + 0.126, -0.07, 0.031, 0.263, h - 0.15, ocho);
  }
  coping(0, w, h, limestone, tin);
  if (front || north) {
    mould(0, w, -0.128, 0.044, 0.122, 0.271, cast);
    mould(0, w, -0.196, 0.022, h - 0.412, h - 0.334, cream);
    if (front) {
      letters('HOTEL OCHO', w / 2, -0.088, 4.987, 2.074, 0.157, black, 3, 0.028);
      nozzle(w - 0.201, -0.289, 0.739);
    } else utility(1.106, -0.213, 1.191);
  }
  if (k === 0 || south) scupper(w - 0.127, -0.177, h);
}

export function garment(id, k, w, h, run, exposure) {
  if (id === 140882) empire(k, w, h);
  else if (id === 140939 && w > 2.9) ochoHotel(k, w, h);
  else if (id === 140869) robertson(k, w, h);
  else return false;
  return true;
}
