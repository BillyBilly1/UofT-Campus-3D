// Castle Memorial Hall. The paired upper arches, blind red-brick panels
// and drum on Bloor are distinct from the long recital windows to the east.
import {
  B,
  M,
  X,
  Y,
  v,
  place,
  quad,
  tri,
  rod,
  panel,
  span,
  arch,
  row,
  lip,
  cream,
  basalt,
  brick,
  lead,
  slate,
  brass,
} from './detail.js';

import { castleDoor } from './conservatory-castle.js';
import { beam,quarry,roof,base,grey,field,foundation,cap,red,accent,bevel,iron,ashlar,dark } from './conservatory-fabric.js';
import { splitFace } from '../../../../engine/materials/masonry.js';
const stone = new M(0x896961,splitFace),
  lintel = new M(0xbea288, 0.0216);
const earthy = [0x8c685e, 0x966f62, 0x805e56, 0x957565, 0x987361].map((c) => new M(c,splitFace));
const oxidised = new M(0x7c9c8b, 0.39);
function drum() {
  const centre = v(5.12, 0.01, 0);
  const point = (i, r, z) => centre.add(v(Math.sin((i * Math.PI) / 12) * r, -Math.cos((i * Math.PI) / 12) * r, z));
  for (let i = -6; i < 6; ++i) {
    const a = point(i, 2.16, 0),
      b = point(i + 1, 2.16, 0);
    const w = b.sub(a).len();
    place(a, b.sub(a).unit(), () => {
      if (i !== -2) panel(0, w, 0, 0.01, 2.795, basalt);
      panel(0, w, 0, 2.795, 5.389, stone);
      panel(0, w, 0, 6.752, 8.57, stone);
      if ([-6,0,3].includes(i)) {
        row(0, w, 0, 5.389, 6.752, 1, 0.401, 5.459, 6.506, brick, lintel, false, 1);
        B(-0.053, -0.085, 6.484, w + 0.053, 0.082, 6.68, cream);
        B(-0.066, -0.111, 5.364, w + 0.066, 0.091, 5.497, lintel);
      }else {
        panel(0,w,0,5.389,6.752,stone);
        if(i===-3){
          panel(.031,w-.027,-.023,5.539,6.29,red);
          B(-.067,-.103,6.277,w+.048,.031,6.448,bevel);
        }
      }
      if (i === -2) row(0, w, 0, 0.01, 2.795, 1, 0.386, 0.591, 2.269, basalt, cream);
      for (let j = 0; j < 21; j++) {
        const h = j * 0.394 + 0.201;
        if (h > 5.05 && h < 6.9) continue;
        if (j < 6 && i === -2) continue;
        const t = (j * 7 + i + 26) % 5;
        const m = j < 6 ? basalt : earthy[t];
        const p = 0.006 + t * 0.004;
        panel(0.002, w - 0.002, -p, h, h + 0.377, m);
      }
      for(const z of [2.673,2.811,7.8,7.976])B(-.019,-.061,z,w+.018,.032,z+.091,z<4?bevel:red);
      B(-0.022, -0.088, 8.126, w + 0.019, 0.037, 8.28, brick);
      B(-0.041, -0.144, 8.289, w + 0.045, 0.055, 8.471, lead);
    });
  }
  rod(v(5.12, 0.01, 8.451), v(5.12, 0.01, 10.975), 2.34, oxidised, 24, 0.09);
  for (let i = -6; i <= 6; i++) rod(point(i, 2.333, 8.469), point(i, 0.082, 10.984), 0.023, lead, 4);
  rod(v(5.12, 0.01, 10.925), v(5.12, 0.01, 11.353), 0.052, brass, 7, 0.018);
}
function blockedPair(){
  // Film 170, 994 s. Both tall recesses are blind in 2026. Keep the
  // reveal, archivolts and centre impost, with actual glazing below.
  const r=.86,spring=9.31;
  let u=-7.33;
  for(const x of [-.902,1.162]){
    const l=x-r,b=x+r;
    panel(u,l,0,5.63,10.593,field);
    panel(l,b,0,5.63,6.027,field);
    panel(l,b,.237,5.995,spring,accent);
    for(const a of [l,b]){
      B(a-.071,.003,6.014,a+.068,.259,spring,red);
      B(a-.145,-.108,6.03,a+.138,.102,spring,red);
    }
    for(let j=0;j<18;j++){
      const p=(k,d)=>v(x+r*Math.cos(k*Math.PI/18),d,spring+r*Math.sin(k*Math.PI/18));
      const a=p(j,0),c=p(j+1,0);
      quad(c,a,v(a.x,0,10.596),v(c.x,0,10.596),stone);
      quad(a,c,p(j+1,.237),p(j,.237),accent);
      tri(v(x,.237,spring),p(j,.237),p(j+1,.237),accent);
    }
    arch(x,-.013,spring,r,.148,.116,red,23);
    arch(x,-.027,spring,r+.149,.122,.057,brick,25);
    u=b;
  }
  B(-.144,-.154,9.018,.399,.09,9.284,bevel);
  B(-.166,-.188,9.239,.427,.14,9.329,ashlar);
  panel(u,3.121,0,5.631,10.594,stone);
  B(-2.129,-.178,5.812,2.349,.33,6.029,bevel);
  B(-2.218,-.19,5.888,2.461,.163,5.946,cap);
}
function lantern(){
  // Open-louvred square timber lantern. The four triangular hips meet
  // above the real opening in the covering of the north ridge.
  const l=.743,z=14.198,h=15.314;
  B(-.86,1.396,13.425,1.077,3.274,13.977,lead);
  B(-.823,1.411,13.894,1.063,3.259,14.219,grey);
  B(-.86,1.351,14.128,1.099,3.288,14.282,lintel);
  place(v(.13,2.35),X,()=>{
    for(const dir of [X,Y,X.scale(-1),Y.scale(-1)])place(v(0,0),dir,()=>{
      B(-l,-l,z,-l+.147,-l+.178,h,cream);
      B(-l-.036,-l-.046,h-.137,-l+.211,-l+.231,h+.022,bevel);
      B(-l+.119,-l+.232,z,l-.093,-l+.267,h,dark);
      for(let i=0;i<8;i++){
        const t=z+.117+i*.117;
        quad(v(-l+.138,-l+.153,t),v(l-.099,-l+.153,t),
          v(l-.099,-l+.079,t+.09),v(-l+.138,-l+.079,t+.09),lead);
      }
      B(-1.067,-1.097,h-.098,1.069,-.718,h,lead);
      const a=v(-1.077,-1.077,h),b=v(1.077,-1.077,h),p=v(0,0,17.462);
      tri(a,b,p,roof);beam(a,p,.066,.057,lead);
      for(let i=1;i<11;i++){
        const t=1-i/11,j=1.083*t;
        beam(v(-j,-j,h+i*.195),v(j,-j,h+i*.195),.017,.026,lead);
      }
    });
    rod(v(0,0,17.394),v(0,0,17.797),.043,brass,6,.017);
  });
}
function northGable() {
  const l = -7.33,
    r = 3.12,
    axis = (l + r) / 2;
  row(l, r, 0, -0.141, 2.851, 5, 1.046, 0.519, 2.412, basalt, lintel, false, 2);
  panel(l, r, 0, 2.851, 5.636, stone);
  // Former blocked windows are clearly visible at street level in both
  // the 2005 pre-restoration photograph and KPMB's finished project.
  for (let i = 0; i < 5; i++) {
    const x = axis + (i - 2) * 1.219;
    B(x - 0.484, -0.033, 3.627, x + 0.484, 0.003, 4.848, new M(0x763826, 0.0215));
    for (const p of [-0.534, 0.534]) B(x + p - 0.081, -0.068, 3.563, x + p + 0.081, 0.06, 4.924, brick);
  }
  for (const h of [3.642, 4.893]) lip(axis - 3.22, axis + 3.22, 0, h, 0.128, lintel);
  lip(l, r, 0, 2.922, 0.175, lintel);
  blockedPair();
  const holes=Array.from({length:5},(_,i)=>{
    const middle=l+(i+.5)*(r-l)/5;
    return [middle-.56,middle+.56,.358,2.681];
  });
  quarry(l,r,-.006,.131,2.832,holes,true);
  quarry(l,r,-.001,2.948,5.633,[[axis-3.266,axis+3.277,3.421,5.053]],false,true);
  quarry(l,r,-.002,5.633,10.579,[[-2.237,2.475,5.774,10.562]]);
  for(let i=0;i<5;i++){
    const x=axis+(i-2)*1.219;
    B(x-.543,-.125,4.717,x+.547,.064,4.919,ashlar);
    B(x-.539,-.107,3.539,x+.53,.093,3.677,cap);
  }
  // Close the shoulders of the stair tower behind its curved front.
  panel(r, 7.59, 0.06, 8.41, 10.591, stone);
  panel(7.19, 7.59, 0.01, -0.06, 8.46, stone);
  B(7.191, -0.05, -0.042, 7.591, 0.18, 8.474, stone);
  const center = 0.13;
  const peak = v(center, 0, 14.215),
    back = peak.add(Y.scale(23.333));
  tri(v(-7.33, 0, 10.591), v(7.59, 0, 10.591), peak, stone);
  tri(v(7.59, 23.333, 10.591), v(-7.33, 23.333, 10.591), back, stone);
  for (const side of [-1, 1]) {
    const a = v(center + side * 7.506, 0, 10.563);
    const b = a.add(Y.scale(23.333));
    if (side < 0) quad(a, peak, back, b, roof);
    else quad(a, b, back, peak, roof);
    rod(a, peak, 0.106, lintel, 6);
    rod(b, back, 0.083, lead, 5);
    for (let i = 0; i < 33; i++) {
      const n = v(0, ((i + 0.5) * 23.333) / 33, 0.016);
      rod(a.add(n), peak.add(n), 0.017, lead, 4);
    }
    const p = v(center + side * 7.28, -0.038, 10.422);
    rod(p, v(center, -0.038, 13.978), 0.089, stone, 5);
  }
  rod(peak, back, 0.078, lead, 6);
  // Brick oculus in the gable.
  for (let i = 0; i < 20; i++) {
    const p = (j, r, d) => v(center + r * Math.cos((j * Math.PI) / 10), -d, 11.827 + r * Math.sin((j * Math.PI) / 10));
    tri(v(center, -0.032, 11.827), p(i, 0.525, 0.032), p(i + 1, 0.525, 0.032), new M(0x6a3026, 0.0215));
    quad(p(i, 0.521, 0.04), p(i, 0.733, 0.138), p(i + 1, 0.733, 0.138), p(i + 1, 0.521, 0.04), brick);
    rod(p(i, 0.736, 0.123), p(i + 1, 0.736, 0.123), 0.041, brick, 4);
  }
  lantern();
  // Street-facing stone shoulders to either side of the brick oculus.
  for(const s of [-1,1]){
    for(let j=0;j<15;j++){
      const u=.114+j*.0645;
      const x=.13+s*u*7.359;
      if(u>=.991)continue;
      B(x-.156,-.083,10.491,x+.157,.1,10.701,cap);
    }
    B(.13+s*7.33-.171,-.23,10.273,.13+s*7.33+.171,.271,10.853,ashlar);
    B(.13+s*7.33-.198,-.318,10.802,.13+s*7.33+.198,.329,10.921,lead);
  }
  B(-.117,-.214,14.019,.338,.232,14.32,lintel);
}
function flank(w, link) {
  // The north end of the west wall meets the stone link. The ground
  // floor clears it before the upper gallery does.
  const first = link ? 2 : 0,
    firstHigh = link ? 3 : 0;
  if (link) {
    panel(0, (w * first) / 6, 0, -0.089, 2.913, basalt);
    panel(0, (w * firstHigh) / 6, 0, 2.913, 10.595, stone);
  }
  row((w * first) / 6, w, 0, -0.089, 2.913, 6 - first, 1.158, 0.447, 2.517, basalt, lintel, false, 2);
  row((w * firstHigh) / 6, w, 0, 2.913, 10.595, 6 - firstHigh, 1.703, 3.369, 8.837, stone, brick, true, 1);
  for (let i = 0; i < 6; i++) {
    const x = (w * (i + 0.5)) / 6;
    if (i >= firstHigh) B(x - 0.931, -0.112, 7.927, x + 0.931, 0.116, 8.046, lintel);
    const t = (i * w) / 6;
    B(t - 0.101, -0.097, 2.871, t + 0.101, 0.067, 10.551, stone);
    for (let j = 0; j < 17; j++) {
      const y = 3.014 + j * 0.408;
      for (const side of [-1, 1]) {
        const k = (i * 23 + j * 5 + side * j + 44) % 5;
        const a = x + side * 1.399;
        panel(a - 0.361, a + 0.361, -0.012 - k * 0.005, y, y + 0.397, earthy[k]);
      }
    }
  }
  // Stone piers between the recital lights, a contrasted triple
  // blind niche at the rear and deep divided transoms on the ravine.
  const holes=[];
  for(let i=first;i<6;i++){
    const x=(i+.5)*w/6;
    holes.push([x-.609,x+.609,.204,2.788]);
    if(i>=firstHigh){
      for(const side of [-1,1]){
        const u=x+side*.91;
        B(u-.095,-.09,3.161,u+.092,.062,7.997,red);
        B(u-.113,-.165,7.86,u+.113,.029,8.044,bevel);
      }
      for(const z of [3.743,4.027,5.134])B(x-.801,.142,z,x+.812,.204,z+.031,iron);
      for(const d of [-.62,-.313,0,.313,.62])B(x+d-.014,.121,3.41,x+d+.016,.197,6.007,iron);
      B(x-.923,-.166,3.144,x+.924,.207,3.35,bevel);
    }
  }
  quarry(0,w,-.003,.135,2.836,holes,true);
  for(const x of [.16,w-.16]){
    for(const z of [1.598,3.522,6.11,8.824])B(x-.094,-.214,z,x+.089,-.076,z+.067,lead);
  }
  lip(0, w, 0, 2.944, 0.152, lintel);
  lip(0, w, 0, 10.409, 0.218, brick);
  B(-0.127, -0.294, 10.515, w + 0.127, 0.089, 10.62, lead);
  for (const a of [0.148, w - 0.148]) rod(v(a, -0.155, 0.231), v(a, -0.155, 10.46), 0.061, lead, 7);
}
export function recitalHall() {
  castleDoor();
  place(v(778.99, 608.49), X.scale(-1), () => {
    northGable();
    drum();
    for (const s of [-1, 1]) place(v(s > 0 ? 7.59 : -7.33, s > 0 ? 0 : 23.33), Y.scale(s), () => flank(23.33, s > 0));
    span([7.59, 23.33], [-7.33, 23.33], (w) => {
      row(0, w, 0, -0.1, 2.922, 5, 1.021, 0.609, 2.329, basalt, lintel);
      panel(0, w, 0, 2.922, 10.595, stone);
      for (let i = 0; i < 3; i++)
        for (let j = -1; j <= 1; j++) {
          const x = (w * (i + 0.5)) / 3 + j * 0.728;
          B(x - 0.266, -0.025, 8.582, x + 0.266, 0.053, 9.399, brick);
          arch(x, 0, 9.399, 0.266, 0.122, 0.047, brick, 9);
        }
      const holes=Array.from({length:5},(_,i)=>[(i+.5)*w/5-.551,(i+.5)*w/5+.551,.38,2.707]);
      quarry(0,w,-.003,.119,2.827,holes,true);
      quarry(0,w,-.002,2.931,10.571,[[0,w,8.398,9.897]],false,false);
      for(const k of [0,1,2]){
        const x=(k+.5)*w/3;
        B(x-1.146,-.089,8.401,x+1.147,.124,8.544,cap);
        for(const d of [-.728,0,.728]){
          B(x+d-.261,-.061,8.524,x+d+.256,-.032,9.304,accent);
          for(const side of [-1,1])B(x+d+side*.255-.043,-.077,8.517,x+d+side*.255+.043,.067,9.411,red);
        }
      }
      lip(0, w, 0, 2.935, 0.143, lintel);
    });
  });
}
