// Stephenson and Law Houses at 63–65 Charles St West. The paired doors
// are visible in walk 201/950–956. The outer bays are unequal: two slim
// lights to the east, a single broad one to the west. Wikimedia 2022 and
// the city's roof photo show the returned mansard and low, flat rear wing.
import {
  B,
  M,
  v,
  rod,
  pole,
  tri,
  quad,
  place,
  slate,
  segment,
  shift,
  reveal,
  ash,
  plate,
  bronze,
  light,
  letters,
  lamp,
} from './common.js';
import { arc, archHead, glass, frame } from '../victoria/stone.js';
import { block } from '../../../../engine/geometry/context.js';
import { charlesPorch } from '../../../../simulation/campus/charles-porch.js';
import { rooms, band, eaves } from './heritage.js';
const clay = new M(0x85372b, 0.0215),
  buff = new M(0xd4b480, 0.0216),
  cream = new M(0xdbcbae, 0.0214),
  stone = new M(0xa79074, 0.0216),
  paint = new M(0xdddbc8, 0.211),
  dark = new M(0x3e312c, 0.259),
  iron = new M(0x2a2627, 0.31),
  lead = new M(0x71645c, 0.395),
  roof = new M(0x474849, 0.28),
  brick = new M(0x795040, 0.0215);

function opening(f, x, r, sill, spring, rise, top, isDoor = false, material = clay) {
  const a = x - r,
    b = x + r;
  place(f.at(x, 0), f.u.scale(-1), () => {
    archHead(0, r, spring, rise, top, material, 0.199, 16);
    arc(0, 0.033, spring, r, rise, 0.184, 0.124, buff, 16);
    arc(0, 0.069, spring, r + 0.181, rise + 0.187, 0.069, 0.156, cream, 16);
    arc(0, 0.167, spring, r - 0.052, rise - 0.037, 0.055, 0.078, paint, 16);
    const p = (i) => v(r * Math.cos((Math.PI * i) / 16), 0.199, spring + rise * Math.sin((Math.PI * i) / 16));
    for (let i = 0; i < 16; i++) tri(v(0, 0.199, spring), p(i), p(i + 1), isDoor ? paint : glass);
    B(-r, 0.321, spring, r, 0.337, spring + rise + 0.011, frame);
    B(-0.091, -0.163, spring + rise + 0.047, 0.089, -0.087, spring + rise + 0.349, cream);
  });
  // Radial cream brick joints in the segmental heads. They continue
  // down as short stack-bonded returns beside the street windows.
  for(let i=1;i<20;i++){
    const t=Math.PI*i/20;
    rod(f.at(x+r*Math.cos(t),spring+rise*Math.sin(t),.096),
      f.at(x+(r+.224)*Math.cos(t),spring+(rise+.222)*Math.sin(t),.098),.0068,stone,4);
  }
  if (isDoor) {
    const law=x<f.width*.5, hand=law?-1:1;
    f.ledge(a,b,sill,spring,-.522,-.193,paint);
    f.ledge(x-.531,x+.531,sill+.062,spring-.192,-.199,-.151,cream);
    f.ledge(x-.495,x+.495,sill+.112,spring-.236,-.161,-.131,paint);
    for(const side of [-1,1]){
      const c=x+side*.221;
      f.ledge(c-.183,c+.183,sill+.132,sill+.927,-.143,-.114,cream);
      f.ledge(c-.156,c+.156,sill+.18,sill+.879,-.127,-.086,paint);
      f.ledge(c-.136,c+.136,sill+.212,sill+.833,-.093,-.077,light);
    }
    const low=sill+1.063,high=spring-.36;
    f.ledge(x-.408,x+.408,low-.047,high+.062,-.151,-.067,paint);
    f.ledge(x-.369,x+.369,low,high,-.083,-.049,frame);
    f.panel(x-.364,x+.364,low+.021,high-.019,-.029,glass);
    for(const t of [-.135,.135])f.ledge(x+t-.008,x+t+.008,low,high,-.048,-.019,bronze);
    f.ledge(x-.361,x+.361,low+.377,low+.398,-.038,-.011,bronze);
    f.ledge(x-.289,x+.29,low+.148,low+.454,-.016,.013,paint);
    for(let i=0;i<4;i++)f.panel(x-.212,x+.166+i*.011,low+.201+i*.049,low+.212+i*.049,.018,stone);
    if(!law)f.ledge(x-.111,x+.118,low-.227,low-.046,-.034,.018,paint);
    const u=x+hand*.452;
    f.ledge(u-.059,u+.059,sill+.894,sill+1.238,-.17,-.061,lead);
    f.ledge(u-.034,u+.034,sill+1.079,sill+1.181,-.079,-.023,iron);
    rod(f.at(u,sill+.997,-.049),f.at(u,sill+.997,.042),.029,metalPost,8);
    rod(f.at(u,sill+.997,.042),f.at(u-hand*.144,sill+.997,.042),.023,metalPost,7);
    f.ledge(a,b,spring-.109,spring+.036,-.208,.019,paint);
    letters(f,law?'65':'63',x,spring+.217,.324,.213,-.132,iron);
    const z=spring+rise+.1;
    f.ledge(x-.134,x+.134,z,z+.264,-.037,.187,iron);
    f.ledge(x-.095,x+.095,z+.022,z+.216,.152,.218,lamp);
    f.ledge(x-.154,x+.154,z+.226,z+.279,-.028,.248,bronze);
    if(law)f.ledge(x-1.102,x-.829,1.314,1.476,.01,.174,iron);
  } else {
    reveal(f,a,b,sill,spring,{frame:paint,transom:.529,plane:-.185,depth:1.766,blind:false,tint:0x35322e});
    f.ledge(a+.009,b-.009,spring-.416,spring+.008,-.537,-.332,dark);
    f.panel(a+.036,b-.036,spring-.396,spring-.036,-.291,new M(0x585751,.218));
    f.ledge(a - 0.143, b + 0.139, sill - 0.143, sill, -0.122, 0.164, cream);
  }
  for (const u of [a, b]) {
    f.ledge(u - 0.058, u + 0.061, sill, spring, -0.224, 0.057, paint);
    f.ledge(u - 0.136, u + 0.134, spring - 0.336, spring + 0.008, -0.093, 0.109, buff);
    for (const t of [spring - 0.282, spring - 0.124]) f.ledge(u - 0.138, u + 0.14, t, t + 0.033, 0.047, 0.124, cream);
  }
}
function bow(f, a, b, double) {
  const p = [
    [a, 0],
    [a + 0.821, 0.891],
    [b - 0.809, 0.891],
    [b, 0],
  ];
  for (let j = 0; j < 3; j++) {
    const pt = (k) => {
      const q = f.at(p[k][0], 0, p[k][1]);
      return [q.x, q.y];
    };
    const s = segment(pt(j), pt(j + 1)),
      w = s.width,
      n = j === 1 && double ? 2 : 1,
      d = w / n;
    s.panel(0, w, -0.11, 0.863, 0, brick);
    s.ledge(-0.037, w + 0.034, 0.124, 0.331, -0.075, 0.069, stone);
    for (let k = 0; k < n; k++) {
      const u = d * (k + 0.5),
        r = j === 1 && !double ? 0.605 : 0.331;
      s.panel(d * k, u - r, 0.861, 3.921, 0, clay);
      s.panel(u + r, d * (k + 1), 0.861, 3.921, 0, clay);
      opening(s, u, r, 0.861, 2.859, j === 1 && !double ? 0.621 : 0.408, 3.919);
    }
    for(let j=0;j<3;j++){
      const z=.273+j*.15;
      for(let i=0;i<4;i++){
        const x=w*i/4;
        s.ledge(x+.014,x+w/4-.009,z,z+.141,-.052,.079,(i+j)%2?stone:buff);
      }
    }
    // Dark slate lozenges set between the white cornice rails.
    s.ledge(-.047,w+.045,3.686,3.795,-.048,.147,cream);
    s.ledge(-.047,w+.045,3.789,4.101,-.117,.105,roof);
    const count=Math.max(3,Math.round(w/.287));
    for(let n=0;n<count;n++){
      const x=w*(n+.5)/count,r=.47*w/count;
      quad(s.at(x,3.799,.122),s.at(x-r,3.916,.122),s.at(x,4.044,.122),s.at(x+r,3.916,.122),n%2?lead:metalPost);
    }
    for(const x of [0,w])s.ledge(x-.031,x+.038,3.72,4.243,-.052,.163,cream);
    band(s, 4.066, 0.117, buff, 0.143);
    band(s, 4.151, 0.083, cream, 0.184);
    s.ledge(-0.042, w + 0.04, 4.053, 4.214, -0.167, 0.057, lead);
    s.ledge(-0.053, w + 0.058, 4.212, 4.274, -0.314, 0.139, cream);
  }
  plate(p.map(([x,d])=>{const q=f.at(x,0,d);return[q.x,q.y]}),4.268,lead);
}
function dormer(f, x, eave, wide = false) {
  const r = wide ? 0.494 : 0.301;
  const g = shift(f, -0.048, x - r - 0.211, x + r + 0.211),
    w = g.width;
  for (const u of [0.053, w - 0.057]) g.ledge(u - 0.092, u + 0.093, eave + 0.055, eave + 1.983, -1.29, 0.044, cream);
  opening(g, w * 0.5, r, eave + 0.151, eave + 1.593, 0.391, eave + 2.07, false, lead);
  g.ledge(-0.055, w + 0.064, eave + 0.021, eave + 0.177, -1.148, 0.116, paint);
  g.ledge(-0.122, w + 0.125, eave + 1.943, eave + 2.083, -1.276, 0.124, buff);
  g.ledge(-0.152, w + 0.151, eave + 2.081, eave + 2.138, -1.324, 0.167, slate);
  // Returned cream moulding and the scroll rising over each window.
  for(const side of [-1,1]){
    const a=w/2+side*(r+.134);
    g.ledge(a-.047,a+.046,eave+.258,eave+1.744,-.046,.151,cream);
    for(let i=0;i<8;i++){
      const p=j=>g.at(w*.5+side*(r+.215)*Math.cos(j*Math.PI/16),eave+1.827+.428*Math.sin(j*Math.PI/16),.223);
      rod(p(i),p(i+1),.063,cream,7);
    }
  }
  g.ledge(w*.5-.068,w*.5+.068,eave+2.091,eave+2.461,-.314,.301,buff);
}
function street(f, z, h) {
  const w = f.width,
    c = w / 2;
  const bottom = charlesPorch.sill,
    spring = 2.897,
    eave = 7.406;
  const a = c - charlesPorch.half,
    b = c + charlesPorch.half;
  f.panel(a, b, z, bottom, 0, stone);
  for (const x of [c - 0.879, c + 0.879]) {
    const r = 0.643;
    f.panel(x - 0.884, x - r, bottom, 4.176, 0, clay);
    f.panel(x + r, x + 0.884, bottom, 4.176, 0, clay);
    opening(f, x, r, bottom, spring, 0.716, 4.176, true);
  }
  // Walk 201 at 953 s. The railing spans the front. Doors are
  // approached from the two sides past the bowed windows.
  f.ledge(a-.166,b+.166,.122,.346,-.071,1.602,stone);
  f.ledge(a-.191,b+.191,.312,charlesPorch.landing,-.096,charlesPorch.edge,light);
  f.ledge(a,b,.341,bottom,-.223,charlesPorch.step,stone);
  for(const x of [a+.119,c,b-.119]){
    rod(f.at(x,.349,charlesPorch.rail),f.at(x,1.251,charlesPorch.rail),.026,iron,6);
    f.ledge(x-.042,x+.042,1.164,1.266,1.451,1.535,iron);
  }
  for(const z of [.418,1.196])rod(f.at(a+.1,z,charlesPorch.rail),f.at(b-.1,z,charlesPorch.rail),.024,iron,6);
  for(let i=0;i<21;i++){
    const x=c+(i-10)*.159;
    rod(f.at(x,.418,charlesPorch.rail),f.at(x,1.19,charlesPorch.rail),.012,iron,5);
    if(i%2)for(let j=0;j<11;j++){
      const p=t=>f.at(x+.089*Math.cos(t*.59),.526+.083*Math.sin(t*.59),charlesPorch.rail);
      rod(p(j),p(j+1),.009,iron,4);
    }
  }
  bow(f, 0, a, false);
  bow(f, b, w, true);
  const centers = [a * 0.534, c - 0.88, c + 0.88, w - a * 0.529];
  let left = 0;
  for (let j = 0; j < 4; j++) {
    const x = centers[j],
      r = j === 0 || j === 3 ? 0.472 : 0.441;
    f.panel(left, x - r, 4.17, eave, 0, clay);
    f.panel(x - r, x + r, 4.17, 4.682, 0, clay);
    opening(f, x, r, 4.681, 6.349, 0.477, eave);
    left = x + r;
    dormer(f, x, eave, j === 0 || j === 3);
  }
  f.panel(left, w, 4.17, eave, 0, clay);
  for (const u of [a, b]) {
    f.ledge(u - 0.083, u + 0.078, 0.316, eave, -0.019, 0.098, buff);
    for (let j = 0; j < 18; j++)
      f.ledge(u - 0.126, u + 0.125, 0.411 + j * 0.376, 0.562 + j * 0.376, 0.025, 0.143, cream);
  }
  for(const u of [a-.151,b+.151]){
    rod(f.at(u,.354,.204),f.at(u,7.153,.204),.051,lead,7);
    rod(f.at(u,.411,.204),f.at(u,.298,.441),.051,lead,7);
    for(const z of [1.29,3.329,5.726])f.ledge(u-.068,u+.073,z,z+.041,-.02,.263,stone);
  }
  for (let j = 0; j <= 13; j++) {
    const x = (w * j) / 13;
    f.ledge(x - 0.091, x + 0.089, eave - 0.533, eave - 0.093, -0.13, 0.246, dark);
    f.ledge(x - 0.075, x + 0.076, eave - 0.49, eave - 0.118, 0.13, 0.297, cream);
  }
  for(const side of [-1,1]){
    const x=c+side*1.276;
    for(let j=0;j<12;j++){
      const p=t=>f.at(x+side*.068*t,eave+1.652-.0115*t*t,.182);
      rod(p(j),p(j+1),.068,cream,6);
    }
  }
  band(f, eave - 0.213, 0.139, buff, 0.261);
  band(f, eave - 0.048, 0.129, paint, 0.346);
  band(f, eave + 0.067, 0.08, lead, 0.378);
  for (let i = 0; i < 5; i++) {
    const z0 = eave + 0.093 + i * 0.47;
    const taper=i*.213;
    let start=0;
    // The slate slopes terminate at the dormer cheeks. No roof behind
    // the panes. The outer two slopes turn to meet the hip at the side.
    for(let k=0;k<=4;k++){
      const r=k===0||k===3?.609:.411;
      const end=k===4?w:centers[k]-r;
      quad(
        f.at(k===4?w-taper:end,z0,.061-i*.219),
        f.at(k===0?taper:start,z0,.061-i*.219),
        f.at(k===0?taper+.214:start,z0+.482,-.161-i*.219),
        f.at(k===4?w-taper-.214:end,z0+.482,-.161-i*.219),roof);
      f.ledge(k===0?taper+.161:start,k===4?w-taper-.161:end,z0+.396,z0+.439,-.191-i*.219,-.091-i*.219,lead);
      if(k<4)start=centers[k]+r;
    }
    // Fish-scale slates between the four dormers.
    for(let j=0;j<36;j++){
      const x=(j+.5)*w/36;
      if(x<taper+.284||x>w-taper-.284||centers.some((c,k)=>Math.abs(c-x)<(k===0||k===3?.907:.693)))continue;
      const d=.093-i*.219;
      const p=(dx,h)=>f.at(x+dx,z0+h,d-.466*h);
      quad(p(.151,.124),p(.116,.028),p(-.115,.03),p(-.151,.124),j%2?lead:metalPost);
      quad(p(-.151,.124),p(-.151,.441),p(.15,.441),p(.151,.124),j%2?lead:metalPost);
    }

  }
  f.ledge(.869,w-.861,9.785,9.979,-1.329,-.809,cream);
  for(const s of [0,1]){
    const x=t=>s?w-t:t;
    rod(f.at(x(0),7.453,.081),f.at(x(1.072),9.887,-1.016),.076,lead,6);
  }
}
export function stephenson(f, z, h, p) {
  if (f.n.y > 0.957 && f.width > 10) return street(f, z, h);
  const wing = f.o.y < 436.47 && f.at(f.width, 0).y < 436.47;
  const top = wing ? 7.212 : 7.433;
  rooms(
    f,
    z,
    top,
    p,
    clay,
    [
      [4.12, 1.032, 3.122, 3.63, 0.311, 1, 1],
      [0, 4.574, 6.53, 3.526, 0.327, 1, 1],
    ],
    cream,
    paint,
  );
  eaves(f, top, paint, 0.267);
  if (!wing) {
    const w = f.width;
    const north=f.o.y>440;
    const a=north?1.054:0,b=north?w:w-1.054;
    quad(f.at(w,top,.024),f.at(0,top,.024),f.at(a,9.923,-1.037),f.at(b,9.923,-1.037),roof);
    f.ledge(a-.072,b+.071,9.814,9.979,-1.314,-.882,cream);
  }
}
export function houseRoof() {
  // Rear service volume and main roof are both flat at their centres.
  const deck=[[1233.06,436.04],[1248.13,436.24],[1248.19,430.07],[1233.12,429.91]];
  plate(deck,7.237,lead);
  for(let i=0;i<4;i++){
    const s=segment(deck[i],deck[(i+1)%4]);
    s.ledge(-.027,s.width+.037,7.189,7.386,-.219,.015,brick);
    s.ledge(-.038,s.width+.047,7.368,7.424,-.252,.056,stone);
  }
  // Roof over each rear wing is lower than the top of the mansard.
  B(1234.988,436.041,7.175,1246.566,436.217,7.461,brick);
  const rear=segment([1246.567,436.222],[1235.009,436.055]);
  quad(rear.at(0,7.422),rear.at(1.017,9.925),rear.at(rear.width-1.018,9.925),rear.at(rear.width,7.422),brick);
  B(1235.924,436.115,9.831,1245.592,443.928,9.934,roof);
  for(const x of [1235.203,1245.631]){
    B(x,436.192,8.809,x+.569,438.418,10.582,clay);
    B(x-.071,436.122,10.524,x+.633,438.492,10.681,buff);
    for(const y of [436.621,437.814])pole(x+.28,y,10.677,10.888,.177,lead,8);
  }
  for(const x of [1233.536,1240.573,1247.768]){
    const y=429.91+(x-1233.12)*.0106-.104;
    pole(x,y,.177,7.319,.047,lead,8);
    for(const z of [1.46,3.797,6.331])B(x-.059,y-.048,z,x+.058,y+.138,z+.053,stone);
  }
  for(const y of [431.434,434.011])for(const x of [1235.42,1244.46]){
    B(x,y,7.184,x+.674,y+.674,7.522,lead);
    pole(x+.337,y+.337,7.521,7.685,.25,iron,10);
  }
  for(const x of [1236.191,1240.737,1245.112])rod(v(x,436.355,9.95),v(x,443.827,9.95),.025,lead,5);
  // Low fence and paired service yard gates shown beside the house.
  for(const [l,r,y] of [[1232.568,1234.916,443.29],[1246.542,1251.219,442.163]]){
    const f=segment([l,y],[r,y+.027]);
    for(const x of [0,f.width*.51,f.width])rod(f.at(x,.164),f.at(x,2.376),.043,lead,8);
    for(const h of [.297,2.161])rod(f.at(0,h),f.at(f.width,h),.032,lead,7);
    for(let x=.052;x<f.width;x+=.139)rod(f.at(x,.311),f.at(x,2.162),.011,lead,4);
    block(l,y-.046,r,y+.066);
  }
  B(1231.72, 435.961, 0.064, 1252.531, 446.542, 0.187, new M(0x5a493e, 0.0218));
  // Concrete sidewalk outside the private planting, 201 at 952–958.
  B(1231.785, 446.522, 0.137, 1258.266, 448.361, 0.218, new M(0xbeb7ac, 0.0214));
  for (let x = 1232.362; x < 1258.189; x += 1.767) B(x, 446.561, 0.213, x + 0.016, 448.342, 0.223, ash);
  for (const x of [1238.544, 1242.766]) {
    B(x - 0.482, 445.603, 0.127, x + 0.492, 446.594, 0.226, light);
    B(x - 0.408, 445.894, 0.219, x + 0.463, 445.911, 0.232, ash);
  }
  // Edging and the low irrigation covers in the mulched bed.
  for(const [x,a] of [[1231.764,1237.985],[1239.096,1242.18],[1243.211,1252.476]])
    B(x,446.493,.173,a,446.529,.224,lead);
  for(const x of [1238.791,1242.179])pole(x,446.473,.187,.213,.097,lead,10);
  for(const x of [1235.302,1246.201]){
    const y=444.794+.00951*(x-1234.92);
    pole(x,y+.114,.214,4.209,.041,lead,8);
  }
  const signal = new M(0x9f2c2f, 0.343);
  for (const [x, y] of [
    [1234.143, 445.669],
    [1243.327, 446.167],
  ]) {
    const poleFace = segment([x - 0.178, y - 0.177], [x + 0.176, y + 0.173]),
      c = poleFace.width * 0.5;
    pole(x + 0.053, y - 0.064, 0.122, 2.153, 0.027, metalPost, 6);
    poleFace.ledge(0, poleFace.width, 1.486, 2.188, -0.047, 0.021, paint);
    letters(poleFace, 'PRIVATE PROPERTY', c, 2.063, 0.413, 0.052, 0.039, dark);
    letters(poleFace, 'NO DOGS', c, 1.606, 0.317, 0.073, 0.042, iron);
    letters(poleFace, 'ALLOWED', c, 1.522, 0.336, 0.068, 0.043, iron);
    const point = (i) =>
      poleFace.at(c + 0.123 * Math.cos((i * Math.PI) / 8), 1.861 + 0.123 * Math.sin((i * Math.PI) / 8), 0.054);
    for (let j = 0; j < 16; j++) rod(point(j), point(j + 1), 0.014, signal, 5);
    rod(point(2), point(10), 0.014, signal, 5);
    poleFace.panel(c - 0.073, c + 0.063, 1.843, 1.901, 0.036, iron);
    poleFace.panel(c + 0.046, c + 0.088, 1.883, 1.932, 0.041, iron);
    for (const a of [-0.06, 0.043]) poleFace.panel(c + a, c + a + 0.021, 1.804, 1.853, 0.039, iron);
  }
}
const metalPost = new M(0x585f63, 0.431);
