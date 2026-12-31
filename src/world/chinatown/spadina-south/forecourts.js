import {residentialWalks} from './grange-aprons.js';
import {paulLaneTrees,augustaWalkTrees} from './edge-plan.js';
import {courtTrees, richmondTree, fashionTree, trunkBounds} from './court-trees.js';
import { group, block } from '../../../engine/geometry/context.js';
import { M, B, roofPanel, pole, rod, v, oak, cast, iron, cream } from './kit.js';
import { bed } from './landmark.js';

const flag = new M(0xb3aca2, 0.0214),
  joint = new M(0x90877e, 0.0214),
  tar = new M(0x605e5b, 0.0213);
const depths = {
  '140698/6': 1.62,
  '141455/0': 1.79,
  '141335/1': 2.24,
  '141134/3': 8.59,
  '141462/0': 7.97,
  '140695/2': 0,
  '140695/3': 0,
  '140791/1': 0.88,
  '140792/1': 0.84,
  '140793/3': 0.84,
  '140793/4': 0,
  '141423/1': 7.94,
  '141433/1': 7.94,
  '141424/1': 7.94,
};
// Entrance slabs run just under the footway. The shop floor covers their
// inside ends, including the recess between the display cases and the door.
export function apron(w, id, k) {
  const d = depths[id + '/' + k] ?? 1.27;
  if (!d) return;
  B(0, -d, 0.002, w, 0.064, 0.138, flag);
  const nx = Math.ceil(w / 1.93),
    ny = Math.ceil(d / 1.87);
  for (let i = 1; i < nx; i++) roofPanel((w * i) / nx - 0.011, (w * i) / nx + 0.011, -d, 0, 0.14, joint);
  for (let i = 1; i < ny; i++) roofPanel(0, w, (-d * i) / ny - 0.011, (-d * i) / ny + 0.011, 0.14, joint);
}
function gravelCourt(x, y, r, t) {
  B(x, y, -0.012, r, t, 0.129, tar);
  const n = Math.floor((r - x - 3.8) / 2.62);
  for (let i = 0; i <= n; i++) {
    const u = x + 2.93 + i * 2.62;
    for (const s of [y, t - 4.99]) {
      roofPanel(u - 0.037, u + 0.037, s, s + 4.99, 0.135, cream);
      if (i < n) {
        const v = s === y ? y + 0.856 : t - 0.856;
        B(u + 0.54, v - 0.072, 0.129, u + 2.071, v + 0.072, 0.248, cast);
      }
    }
  }
  for (let s of [y + 0.54, y + 2.04, t - 0.54, t - 2.04]) {
    pole(x + 0.653, s, 0.118, 1.061, 0.082, iron, 7);
    pole(x + 0.653, s, 0.862, 0.976, 0.088, cream, 7);
  }
}
export function grounds() {
  group('士巴丹拿南段 奥乔旅馆停车场与侧院 · Hotel Ocho / drive and side court');
  gravelCourt(15.49, -381.39, 46.8, -365.22);
  B(15.41, -353.76, -0.013, 43.01, -343.68, 0.132, flag);
  for (let x = 16.48; x < 43; x += 1.79) roofPanel(x, x + 0.022, -353.74, -343.68, 0.137, joint);
  for (let y = -352.36; y < -343.7; y += 1.86) roofPanel(15.48, 42.94, y, y + 0.022, 0.137, joint);
  for (const x of [18, 25, 32, 39]) bed(x, -351.14, 0.132, 2.44, 0.77);
  group('士巴丹拿南段 沙利文街与格兰奇街前院 · Sullivan and Grange / front gardens');
  residentialWalks();
  // On the bare court and sidewalk shoulders the soil is flush.
  // Leave the Grange lawn and D’Arcy's existing bed uninterrupted.
  const soil=new M(0x574636,.0217);
  for(const tree of courtTrees){
    const [x,y,z]=tree;
    for(const box of trunkBounds(tree))block(...box);
    if(z<.15)continue;
    const dx=x<0?.55:.741,dy=x<0?.769:.676;
    B(x-dx,y-dy,.009,x+dx,y+dy,z-.005,cast);
    roofPanel(x-dx+.057,x+dx-.059,y-dy+.064,y+dy-.067,z,soil);
  }
  richmondFittings();
  fashionGuard();
  // Alexandra Park. Match the wall grade on each side of the corner.
  for(const tree of [...paulLaneTrees,...augustaWalkTrees]){
    const [x,y,z]=tree;
    for(const box of trunkBounds(tree))block(...box);
    const [dx,dy]=paulLaneTrees.includes(tree)?[.463,.422]:[.381,.436];
    B(x-dx,y-dy,z-.069,x+dx,y+dy,z-.004,joint);
    roofPanel(x-dx+.038,x+dx-.038,y-dy+.038,y+dy-.038,z,soil);
  }
  // Short paved return at the eastern end of Grange Court. Carry the
  // apron round the existing tree rather than paving across its root pit.
  for(let j=0;j<7;j++){
    const y=-139.014+j*1.543;
    const x=-131.823+j*.019;
    for(const [a,b]of [[x,-130.593],[-129.206,-127.513]]){
      B(a,y,.047,b,y+1.531,.14,flag);
      roofPanel(a,b,y+1.531,y+1.543,.142,joint);
    }
    if(j<=4)B(-130.593,y,.049,-129.206,y+1.532,.14,flag);
  }
  for(const v of [-130.464,-129.389])for(let j=0;j<13;j++){
    const y=-130.49+j*.106;
    B(v,y,.143,v+.051,y+.084,.182,iron);
  }
  for(const x of [-130.367,-129.633])for(let j=0;j<4;j++){
    const u=x+j*.056;
    B(u,-130.422,.152,u+.03,-129.193,.176,iron);
  }
  for(const y of [-130.481,-129.182])B(-130.457,y,.142,-129.343,y+.062,.181,iron);
  B(15.62, -253.48, -0.012, 60.99, -248.03, 0.141, flag);
  B(15.11, -237.43, -0.012, 59, -232.61, 0.141, flag);
  // House walks and plots use each door's axis and the setback of its
  // own survey wall in courts.js. These land strips meet the sidewalk.
  for (const [x, y, r, t] of [
    [65.49, -249.12, 146.31, -248.014],
    [80.54, -136.72, 126.03, -135.66],
    [91.52, -237.48, 120.29, -236.55],
  ]) {
    B(x, y, 0.006, r, t, 0.138, flag);
    for (let q = x + 0.952; q < r; q += 1.948) roofPanel(q, q + 0.014, y, t, 0.141, joint);
  }
  // The city ring for 52 runs beside the east return of 54.
  // Keep the public walk as a continuous strip only. Private yards
  // and the direct paths to 44–52 are in sullivan-east.js.
  B(120.295,-237.47,.012,148.91,-236.547,.138,flag);
  for(let x=121.136;x<148.91;x+=1.912)
    roofPanel(x,x+.019,-237.46,-236.559,.141,joint);
  B(119.03,-236.548,.012,120.218,-219.93,.132,flag);
  B(147.088,-236.548,.012,148.914,-219.93,.132,flag);
  for (const y of [-201.71, -194.64, -189.01]) bed(16.67, y, 0.138, 1.69, 0.81);
  group('士巴丹拿南段 皇后西街东口站前步道 · Queen West / station forecourt');
  B(15.33, -479.8, -0.013, 105.3, -472.05, 0.132, flag);
  for (let x = 16.15; x < 34; x += 1.79) roofPanel(x, x + 0.023, -479.8, -472.03, 0.135, joint);
  for (let y = -479; y < -472.05; y += 1.85) roofPanel(15.48, 34, y, y + 0.021, 0.135, joint);

  // Narrow patios are set back from the public path. Leave gaps at entries.
  for (const x of [35.52, 37.06, 40.08, 41.71, 77.81, 80.7]) {
    const y = -474.41;
    pole(x, y, 0.14, 0.775, 0.052, iron, 7);
    pole(x, y, 0.138, 0.202, 0.247, iron, 9);
    pole(x, y, 0.756, 0.817, 0.4, oak, 12);
    for (const s of [-1, 1]) {
      const a = y + s * 0.574;
      B(x - 0.208, a - 0.164, 0.54, x + 0.208, a + 0.164, 0.598, oak);
      for (const j of [-1, 1])
        B(x + j * 0.164 - 0.022, a - 0.026, 0.138, x + j * 0.164 + 0.022, a + 0.026, 0.549, iron);
      B(x - 0.206, a + s * 0.177, 0.552, x + 0.206, a + s * 0.209, 0.951, iron);
    }
  }
  group('士巴丹拿南段 沙利文街公共停车场 · Sullivan / surface parking');
  gravelCourt(64.24, -236.77, 91.4, -189.75);
  for (let i = 0; i < 2; i++) {
    const s = -225 + i * 17;
    for (let j = 0; j < 11; j++) {
      const u = 64.38 + j * 2.61;
      roofPanel(u, u + 0.072, s, s + 10, 0.136, cream);
      if (j < 10) B(u + 0.45, s + 4.9, 0.121, u + 2.1, s + 5.11, 0.257, cast);
    }
    roofPanel(64.38, 90.55, s + 4.96, s + 5.04, 0.136, cream);
  }
  group('士巴丹拿南段 奥格登小学球场与操场 · Ogden schoolyard and pitch');
  const grass = new M(0x78834d, 0.0217),
    field = new M(0x577e50, 0.0217);
  B(53.1, -380.6, -0.01, 151.22, -347.31, 0.083, grass);
  B(59, -379.1, 0.067, 122, -353.6, 0.099, tar);
  B(76.2, -381.71, -0.007, 79.76, -343.66, 0.132, flag);
  B(132.13, -370.62, 0.083, 151.1, -355.58, 0.116, field);
  for (let x of [132.82, 141.6, 150.38]) roofPanel(x - 0.042, x + 0.042, -369.8, -356.4, 0.122, cream);
  for (let y of [-369.8, -356.4]) roofPanel(132.81, 150.42, y - 0.044, y + 0.044, 0.122, cream);
  for (let x of [132.82, 150.38]) {
    for (let y of [-364.6, -361.6]) pole(x, y, 0.112, 2.1, 0.052, cream, 7);
    rod(v(x, -364.6, 2.1), v(x, -361.6, 2.1), 0.053, cream, 7);
  }
  for (const [a, b] of [
    [53.3, 75.84],
    [80.26, 121.88],
  ]) {
    for (let u = a; u <= b; u += 2.54) pole(u, -347.52, 0.047, 1.64, 0.04, iron, 5);
    for (let z of [0.18, 0.97, 1.57]) rod(v(a, -347.52, z), v(b, -347.52, z), 0.038, iron, 5);
  }
}

// The tree guard and post-and-ring stands are aligned with the south
// edge of Richmond. Keep the loading doors and the footway clear.
function richmondFittings(){
  const [x,y,z]=richmondTree;
  const point=(i,h,r)=>v(x+r*Math.sin(i*Math.PI/9),y+r*Math.cos(i*Math.PI/9),h);
  for(let i=0;i<18;i++){
    const foot=point(i,z+.012,.372),top=point(i,z+1.467,.32);
    rod(foot,top,.011,iron,5);
    for(const [height,r]of [[.033,.372],[.184,.367],[1.159,.332],[1.42,.323]]){
      rod(point(i,z+height,r),point(i+1,z+height,r),.016,iron,5);
    }
    if(i%3===0)pole(foot.x,foot.y,z-.044,z+.098,.041,iron,6);
  }
  for(let i=-2;i<=2;i++){
    const h=.081,w=Math.sqrt(.389**2-(Math.max(0,Math.abs(i)-.5)*.162)**2);
    block(x-w,y+2*h*i-h,x+w,y+2*h*i+h);
  }
  const metal=new M(0x8b8b84,.468);
  for(const a of [121.121,122.133]){
    const q=-604.694+(a-121.121)*.014;
    pole(a,q,.123,.247,.084,iron,8);
    pole(a,q,.231,1.021,.036,metal,8);
    const p=i=>v(a+.287*Math.cos(i*Math.PI/10),q,.641+.287*Math.sin(i*Math.PI/10));
    for(let j=0;j<20;j++)rod(p(j),p(j+1),.024,metal,6);
    for(const u of [-.287,.287])rod(v(a,q,.667),v(a+u,q,.667),.016,metal,6);
    B(a-.121,q-.032,.598,a+.127,q+.035,.691,metal);
    block(a-.311,q-.042,a+.311,q+.042);
  }
}

// Low iron curbside fence around the Fashion Building tree bed.
function fashionGuard(){
  const [x,y,z]=fashionTree;
  const a=.504,b=.721;
  const corners=[[-a,-b],[a,-b],[a,b],[-a,b]];
  for(let i=0;i<4;i++){
    const [l,v0]=corners[i], [r,v1]=corners[(i+1)%4];
    const point=(t,h)=>v(x+l+(r-l)*t,y+v0+(v1-v0)*t,z+h);
    rod(point(0,-.034),point(0,.554),.029,iron,7);
    rod(point(0,.544),point(0,.602),.043,iron,7);
    for(const h of [.094,.51])rod(point(0,h),point(1,h),.017,iron,6);
    const n=i%2===0?8:11;
    for(let j=1;j<n;j++)rod(point(j/n,.084),point(j/n,.52),.011,iron,5);
  }
  block(x-a-.03,y-b-.03,x+a+.03,y+b+.03);
}
