import {block} from '../../../engine/geometry/context.js';
// The eastern four-storey addition and the older loading range have different
// bay rhythms. Exterior reference: WTF Group, 26 Soho, pictures 2–4.
// Interior furniture is indicative of the leasing gallery, not a floor plan.
import {
  B,
  v,
  panel,
  roofPanel,
  quad,
  pole,
  rod,
  tin,
  zinc,
  cream,
  cast,
  iron,
  slate,
  oak,
  daylight,
  windowGlass,
  glass,
  letters,
} from './kit.js';
import { paint, chalk, black, mould, surround, chamber, springDoor, sill, rail, scupper } from './joinery.js';
const safety = paint(0xd9a339,.18), timber = paint(0x6a4635,.23);
const brick = paint(0x964e3d, 0.0215),
  brick2 = paint(0x844733, 0.0215),
  china = paint(0xece8df, 0.0214),
  rubber = paint(0x26272a, 0.144),
  tarmac = paint(0x696763, 0.0213),
  grain = paint(0xb8936c, 0.0218),
  shadow = paint(0x665d50),
  birch = paint(0xe6cc9e, 0.0218);
function meeting(x, b) {
  B(x - 1.36, 1.54, b + 0.38, x + 1.36, 2.38, b + 0.46, birch);
  for (const s of [-1, 1]) B(x + s - 0.09, 1.63, b, x + s + 0.09, 2.29, b + 0.4, iron);
  for (const u of [-0.9, -0.3, 0.3, 0.9]) {
    const q = x + u;
    B(q - 0.18, 1.12, b + 0.09, q + 0.18, 1.53, b + 0.14, slate);
    B(q - 0.18, 1.09, b + 0.13, q + 0.18, 1.15, b + 0.42, iron);
    for (const t of [-0.137, 0.137]) pole(q + t, 1.25, b, b + 0.11, 0.019, tin, 4);
  }
  B(x - 0.88, 3.37, b + 0.54, x + 0.88, 3.51, b + 1.52, black);
  panel(x - 0.83, x + 0.83, 3.353, b + 0.59, b + 1.47, paint(0x374349));
  for (const y of [1.78, 2.26]) {
    B(x - 0.83, y, b + 1.97, x + 0.83, y + 0.065, b + 2.04, cream);
    roofPanel(x - 0.8, x + 0.8, y + 0.062, y, b + 1.958, daylight);
    for (const off of [-0.64, 0.64]) pole(x + off, y + 0.03, b + 2, b + 2.51, 0.009, slate, 4);
  }
}
function stacks(x, b) {
  B(x - 1.31, 1.28, b, x + 1.31, 1.88, b + 0.44, oak);
  for (const q of [-1.28, -0.61, 0.05, 0.72, 1.28]) B(x + q - 0.017, 1.22, b, x + q + 0.017, 1.88, b + 0.98, grain);
  for (const z of [0.436, 0.705, 0.96]) B(x - 1.3, 1.23, b + z, x + 1.3, 1.87, b + z + 0.04, birch);
  for (const [p, q, col] of [
    [-1.24, -0.78, 0x474543],
    [-0.58, -0.39, 0xc9b684],
    [-0.32, -0.18, 0x493932],
    [0.1, 0.62, 0x515151],
    [0.76, 1.14, 0x644638],
  ]) {
    B(x + p, 1.28, b + 0.48, x + q, 1.53, b + 0.694, paint(col));
    for (let u = p + 0.019; u < q; u += 0.047) panel(x + u, x + u + 0.009, 1.274, b + 0.49, b + 0.685, tin);
  }
  panel(x + 0.794, x + 1.206, 1.282, b + 0.747, b + 0.951, cream);
  for (const [p, z, col] of [
    [-0.89, 0.87, 0xad5a31],
    [-0.56, 1.13, 0xc09057],
    [-0.23, 0.76, 0x586866],
  ]) {
    B(x + p - 0.096, 2.784, b + z, x + p + 0.09, 2.868, b + z + 0.191, paint(col));
  }
}
// The Soho elevation has paired sashes, with a common blind line under
// the cornice. Keep the timber posts behind the glass. Interior layouts
// are inferred from the owner's suite photos, not individual tenancies.
function loftBay(l,r,b,t,room) {
  const x=(l+r)/2;
  const post=room===3?l+.12:r-.12;
  B(post-.083,2.18,b,post+.083,2.37,t,oak);
  B(l,2.118,t-.136,r,2.442,t,grain);
  B(post-.119,2.143,t-.196,post+.119,2.411,t-.132,iron);
  if(room===3){
    for(const u of [l+.104,r-.119])B(u-.017,1.124,b,u+.019,1.474,b+1.025,iron);
    for(const z of [.12,.54,.98]){
      B(l+.075,1.05,b+z,r-.061,1.48,b+z+.037,birch);
      for(const [d,w,h,m] of [[.17,.125,.26,brick2],[.31,.148,.29,cream],[.482,.069,.25,slate],[.57,.093,.314,oak]]){
        const p=z===.54?r-d-w:l+d;
        B(p,1.114,b+z+.038,p+w,1.365,b+z+h,m);
        panel(p+.009,p+w-.009,1.107,b+z+.123,b+z+.152,tin);
      }
    }
  } else {
    B(l+.08,.795,b+.142,r-.06,1.572,b+.203,birch);
    for(const u of [l+.15,r-.14])B(u-.022,.823,b,u+.022,1.426,b+.143,slate);
    pole(x,1.23,b+.204,b+.531,.041,iron,6);
    B(x-.338,1.12,b+.34,x+.338,1.186,b+.765,black);
    panel(x-.31,x+.31,1.116,b+.365,b+.734,paint(0x586a76));
    rod(v(l+.151,.95,b+.205),v(l+.207,.939,b+.85),.015,tin,5);
    rod(v(l+.207,.939,b+.85),v(x,.888,b+.985),.016,tin,5);
    pole(x,.888,b+.889,b+.992,.101,cream,8);
  }
  panel(l+.016,r-.013,.423,t-(room===3?.231:.126),t,china);
}
// Soho return looking onto the loading court. Separate translucent
// block masonry from operable steel lights and the dark storage room.
function southWork(l,r,b,t,room){
  const x=(l+r)/2;
  if(room===5){
    const n=7,rows=8,dx=(r-l-.091)/n,step=(t-b-.092)/rows;
    const frost=paint(0x83948c,.307),aqua=paint(0x93a6a3,.387);
    B(l+.043,.183,b+.044,r-.043,.328,t-.044,china);
    for(let i=0;i<n;i++)for(let j=0;j<rows;j++){
      const a=l+.049+i*dx,z=b+.045+j*step;
      B(a,.109,z,a+dx-.015,.193,z+step-.016,(i===0||j===3||i+j===7)?aqua:frost);
      panel(a+.011,a+dx-.024,.104,z+.012,z+step-.031,windowGlass);
      panel(a+.039,a+dx-.042,.102,z+step-.047,z+step-.039,tin);
    }
    return;
  }
  panel(l,r,.184,b,t,windowGlass);
  const z=room===6?t-.323:b+.617;
  B(l,.086,z,r,.186,z+.048,iron);
  if(room===6){
    B(l+.032,.277,b,r-.039,.354,t-.33,slate);
    for(let p=b+.133;p<t-.379;p+=.098)B(l+.072,.242,p,r-.07,.306,p+.039,shadow);
    B(l+.043,.83,t-.486,r-.029,1.214,t-.414,iron);
    B(l+.063,.956,t-.421,r-.057,1.101,t-.382,daylight);
    return;
  }
  B(x-.026,.093,b,x+.026,.191,t,iron);
  for(const p of [l+.106,r-.132])pole(p,1.299,b,b+1.042,.041,zinc,6);
  for(let j=0;j<3;j++){
    const h=b+.11+j*.427;
    B(l+.065,.962,h,r-.057,1.654,h+.056,grain);
    for(let i=0;i<3;i++){
      const q=l+.122+i*.389;
      if(q+.251>r-.048||i+j===1)continue;
      B(q,1.091,h+.053,q+.251,1.511,h+.339,[slate,brick,oak][(i+j)%3]);
      panel(q+.031,q+.189,1.081,h+.131,h+.221,cream);
    }
  }
  B(l+.165,1.477,t-.268,r-.164,1.788,t-.197,daylight);
  for(const p of [l+.221,r-.214])pole(p,1.612,t-.22,t,.016,zinc,6);
}
function office(l, r, b, t, room) {
  const x = (l + r) / 2;
  chamber(l, r, b, t, 0, 3.56, grain, room === 1 ? brick : shadow, brick2, cream);
  surround(l + 0.045, r - 0.045, b + 0.044, t - 0.032, 0.081, 0.216, iron, 0.044);
  if(room>=5)return southWork(l,r,b,t,room);
  panel(l, r, 0.184, b, t, windowGlass);
  const split = b + (t - b) * 0.29;
  mould(l, r, 0.111, 0.189, split, split + 0.048, iron);
  if (r - l > 1.22) mould(x - 0.018, x + 0.018, 0.103, 0.19, b, split, black);
  if(room===3 || room===4) loftBay(l,r,b,t,room);
  else if (room === 1) {
    panel(l, r, 0.47, b + 0.27, t, paint(0xd2cfbe));
    for (let z = t - 0.084; z > b + 0.27; z -= 0.134) panel(l, r, 0.464, z, z + 0.014, cast);
  } else {
    panel(l, r, 0.415, t - (room === 2 ? 0.19 : 0.38), t, cast);
    B(l + 0.08, 1.24, b + 0.039, r - 0.09, 2.04, b + 0.113, grain);
    B(x - 0.286, 1.58, b + 0.208, x + 0.286, 1.63, b + 0.543, slate);
    B(x - 0.057, 1.59, b + 0.102, x + 0.057, 1.68, b + 0.24, tin);
    panel(l + 0.049, l + 0.112, 1.367, b + 0.114, b + 0.283, cream);
    rod(v(l, 2.46, t - 0.258), v(r, 2.46, t - 0.258), 0.111, tin, 6);
  }
}
function clerestory(w, h, n, double, south = false) {
  const pitch = w / n,
    base = 4.122,
    step = (h - base - 0.84) / 3;
  for (let i = 0; i < n; i++) {
    const l = i * pitch,
      r = l + pitch,
      x = (l + r) / 2,
      a = l + (double ? 0.59 : 0.41),
      c = r - (double ? 0.59 : 0.41);
    panel(l, a, 0, base, h, brick);
    panel(c, r, 0, base, h, brick);
    if (double || !i || i === n - 1) {
      const d = double ? 0.386 : 0.199;
      if (!i || double) mould(l, l + d, -0.146, 0.035, base, h, brick);
      if (i === n - 1 || double) mould(r - d, r, -0.146, 0.035, base, h, brick);
    }
    for (let level = 0; level < 3; level++) {
      const start = base + level * step,
        b = start + 0.206,
        t = start + step - 0.832;
      panel(a, c, 0, start, b, brick);
      panel(a, c, 0, t, start + step, brick);
      if (double) {
        panel(x - 0.278, x + 0.278, 0, b, t, brick);
        const pair=[
          [[1,1],[4,1],[3,0],[4,2],[2,3]],
          [[4,2],[0,3],[1,4],[2,0],[3,4]],
          [[1,1],[1,2],[1,1],[2,1],[1,1]]
        ][level][i];
        office(a, x - 0.278, b, t, pair[0]);
        office(x + 0.278, c, b, t, pair[1]);
      } else office(a, c, b, t, south && level < 2 ? 1 : 2);
      const p = double ? 0.384 : 0.049;
      mould(l + p, r - p, -0.077, 0.057, t, t + 0.297, china);
      mould(l + p, r - p, -0.121, 0.093, b - 0.079, b, china);
    }
    panel(a, c, 0, h - 0.841, h + 0.02, brick);
    if (!south)
      for (let tooth = 0; tooth < 8; tooth++) {
        const x = a + ((tooth + 0.47) * (c - a)) / 8;
        mould(x - 0.11, x + 0.11, -0.097, 0.003, h - 0.61, h - 0.045, brick2);
        mould(x - 0.093, x + 0.093, -0.158, -0.06, h - 0.419, h - 0.063, brick);
        mould(x - 0.086, x + 0.086, -0.237, -0.14, h - 0.238, h - 0.036, brick);
      }
  }
  B(-0.044, -0.243, h - 0.065, w + 0.044, 0.114, h + 0.017, zinc);
}
function valance(l, r, main) {
  const top = main ? 3.631 : 3.292,
    bot = main ? 2.69 : 2.402;
  const a = v(l, -0.956, bot),
    b = v(r, -0.956, bot),
    c = v(r, -0.052, top),
    d = v(l, -0.052, top);
  if (!main) {
    quad(a, b, c, d, rubber);
    quad(a, d, c, b, slate);
    quad(a, d, v(l, -0.052, bot), v(l, -0.052, bot), black);
    quad(b, v(r, -0.052, bot), c, c, black);
    for (const x of [l + 0.061, r - 0.061]) rod(v(x, -0.89, bot), v(x, -0.068, top - 0.043), 0.026, tin, 5);
  } else B(l, -0.937, bot, r, 0.02, bot + 0.061, rubber);
  B(l, -0.974, bot - 0.109, r, -0.89, bot + 0.041, black);
  for (let x = l + 0.437; x < r; x += 1.05) {
    B(x - 0.09, -0.856, bot - 0.105, x + 0.09, -0.699, bot - 0.063, daylight);
  }
}
function soho(w, h) {
  const step = w / 5;
  for (let i = 0; i < 5; i++) {
    const l = i * step,
      r = l + step,
      x = (l + r) / 2,
      a = l + 0.5,
      d = r - 0.5,
      door = i === 2;
    for (const [p, q] of [
      [l, a],
      [d, r],
    ]) {
      panel(p, q, 0, 0, 4.122, china);
      mould(p, q, -0.056, 0.014, 0, 0.625, black);
    }
    const b = door ? 0.283 : 0.664,
      t = door ? 3.82 : 3.34;
    panel(a, d, 0, t, 4.122, china);
    panel(a, d, 0, 0, b, black);
    chamber(a, d, b, t, 0.0, 3.58, grain, door ? brick : shadow, door ? oak : china, cream);
    if (door) {
      springDoor(x - 1.031, x + 1.031, 0.225, b, t, black, '', true);
      for (const [m, n] of [
        [a, x - 1.03],
        [x + 1.03, d],
      ]) {
        panel(m, n, 0.223, b, t, glass);
        surround(m + 0.021, n - 0.021, b + 0.034, t - 0.039, 0.13, 0.239, black, 0.035);
      }
      for (let j = 0; j < 3; j++)
        mould(a - 0.09, d + 0.09, -0.903 + j * 0.274, 0.203, 0.131 + j * 0.05, 0.186 + j * 0.05, slate);
      panel(a, d, 0.103, 2.62, 2.69, black);
      B(a, -0.989, 2.48, d, -0.809, 2.79, black);
      letters('26 SOHO', x, -1.008, 2.636, 1.37, 0.218, china, 1, 0.011);
      for (let p = a + 0.07; p < d; p += 0.129) panel(p, p + 0.043, 3.526, 0.31, 3.82, grain);
      B(a + 0.11, 2.221, b, a + 1.857, 2.86, 1.18, grain);
      B(a + 0.04, 2.172, 1.176, a + 1.891, 2.934, 1.238, cream);
      B(x + 0.066, 3.342, 1.271, x + 1.38, 3.574, 2.583, iron);
      panel(x + 0.11, x + 1.345, 3.328, 1.321, 2.538, china);
      for (let z = 1.55; z < 2.41; z += 0.146) panel(x + 0.193, x + 1.073, 3.323, z, z + 0.023, black);
    } else {
      panel(a, d, 0.191, b, t, glass);
      surround(a + 0.04, d - 0.04, b + 0.041, t - 0.041, 0.09, 0.21, black, 0.044);
      mould(x - 0.041, x + 0.041, 0.084, 0.208, b, t, iron);
      sill(a, d, b, black);
      if (i === 0)
        for (const [u, p] of [
          [a, x],
          [x, d],
        ]) {
          panel(u, p, 0.377, b + (u === a ? 0.054 : 0.385), t, paint(0xb7baba));
          mould(p - 0.089, p - 0.061, 0.353, 0.387, b + 0.153, t, tin);
        }
      else if (i === 3) meeting(x, b);
      else if (i === 1) stacks(x, b);
      else {
        B(a + 0.1, 1.21, b, d - 0.1, 1.73, b + 0.198, slate);
        for (const q of [a + 0.78, x + 0.694]) {
          B(q - 0.56, 1.364, b + 0.182, q + 0.56, 1.42, b + 0.911, black);
          panel(q - 0.53, q + 0.53, 1.356, b + 0.215, b + 0.87, paint(0x455661));
          B(q - 0.38, 1.08, b + 0.195, q + 0.38, 1.289, b + 0.245, zinc);
        }
        rod(v(a, 2.363, 2.693), v(d, 2.363, 2.693), 0.168, tin, 8);
      }
    }
    valance(a - 0.031, d + 0.031, door);
  }
  for (let i = 0; i <= 5; i++) {
    const x = i ? (i < 5 ? step * i : w - 0.273) : 0.273;
    rod(v(x, -0.118, 1.689), v(x, -0.118, 1.946), 0.028, black, 6, 0.177);
    pole(x, -0.118, 1.945, 1.97, 0.135, daylight, 6);
    if (i === 2 || i === 3) {
      mould(x - 0.301, x + 0.301, -0.067, 0.014, 1.15, 1.391, black);
      for (let z = 1.218; z < 1.345; z += 0.043) panel(x - 0.157, x + 0.163, -0.072, z, z + 0.009, cream);
    }
  }
  mould(-0.104, w + 0.132, -0.205, 0.021, 3.969, 4.123, china);
  for (let x = step; x < w - 0.1; x += step) B(x - 0.167, -0.225, 4.08, x + 0.167, -0.016, 4.233, black);
  clerestory(w, h, 5, true);
}
function landmark(w, h) {
  const step = w / 3;
  for (let i = 0; i < 3; i++) {
    const l = i * step,
      r = l + step,
      x = (l + r) / 2,
      a = x - 1.12,
      c = x + 1.12,
      b = i === 1 ? 0.176 : 0.781,
      t = 3.056;
    panel(l, a, 0, 0, 4.122, brick);
    panel(c, r, 0, 0, 4.122, brick);
    panel(a, c, 0, 0, b, china);
    panel(a, c, 0, t, 4.122, brick);
    for (const [left, right] of [
      [l, a],
      [c, r],
    ])
      mould(left, right, -0.019, 0.038, 0, 0.55, china);
    for (const [u, s] of [
      [a, -1],
      [c, 1],
    ]) {
      for (let j = 0; j < 8; j++) {
        const e = u + s * (j % 2 ? 0.285 : 0.421);
        mould(Math.min(u, e), Math.max(u, e), -0.063, 0.022, 0.354 + j * 0.368, 0.359 + (j + 1) * 0.368, china);
      }
    }
    chamber(a, c, b, t, 0, 2.932, birch, brick2, china, china);
    if (i === 1) {
      springDoor(a, c, 0.207, b, t, black, '', true);
      B(a - 0.407, -0.309, 0.125, c + 0.407, 0.174, 0.178, cast);
      panel(x - 0.34, x + 0.579, 2.926, 0.18, 2.37, oak);
      for (let z = 0.41; z < 2.31; z += 0.165) B(a + 0.18, 2.4, z, x - 0.563, 2.866, z + 0.148, grain);
      for (let q = 0; q < 3; q++)
        B(x + 0.281, 1.487 + q * 0.351, 0.238 + q * 0.082, c - 0.171, 1.83 + q * 0.351, 0.32 + q * 0.082, cast);
    } else {
      panel(a, c, 0.186, b, t, windowGlass);
      surround(a + 0.041, c - 0.041, b + 0.053, t - 0.051, 0.105, 0.2, black, 0.049);
      sill(a, c, b, china);
      if (i === 2) {
        // Lowered Roman blind with the sample binders still in view.
        for(let j=0;j<6;j++)mould(a+.031,c-.032,.425-j*.014,.483,2.045+j*.168,2.208+j*.168,j%2?china:birch);
        B(a+.111,.641,b,c-.11,1.119,b+.067,grain);
        for(const [dx,m,ht] of [[.211,black,.36],[.325,brick,.312],[.445,china,.399],[.859,zinc,.244],[.981,slate,.239],[1.084,tin,.251]]){
          B(a+dx,.689,b+.067,a+dx+.093,.991,b+.067+ht,m);
          panel(a+dx+.013,a+dx+.081,.679,b+.13,b+.176,cream);
        }
      }
      else {
        B(a + 0.226, 1.764, b, c - 0.28, 2.04, b + 1.44, oak);
        for (const z of [b + 0.163, b + 0.224, b + 1.24]) panel(a + 0.298, c - 0.352, 1.754, z, z + 0.083, grain);
      }
    }
    // Flat lower edge and unbroken inscription under the shallow segmental crown.
    mould(a - 0.29, c + 0.29, -0.066, 0.021, t, 3.44, china);
    for (let j = 0; j < 18; j++) {
      const pt = (i, bias, y) => v(a - 0.29 + (2.82 * i) / 18, y, 3.432 + 0.215 * Math.sin((Math.PI * i) / 18) + bias);
      quad(
        v(pt(j, 0, 0).x, -0.066, 3.419),
        v(pt(j + 1, 0, 0).x, -0.066, 3.419),
        pt(j + 1, 0, -0.066),
        pt(j, 0, -0.066),
        china,
      );
      quad(pt(j, 0, -0.119), pt(j + 1, 0, -0.119), pt(j + 1, 0.062, -0.119), pt(j, 0.062, -0.119), cream);
      quad(pt(j, 0, 0.01), pt(j + 1, 0, 0.01), pt(j + 1, 0, -0.119), pt(j, 0, -0.119), cast);
      quad(pt(j, 0.062, -0.119), pt(j + 1, 0.062, -0.119), pt(j + 1, 0.062, 0.01), pt(j, 0.062, 0.01), cream);
    }
    if (i === 1) {
      letters('ROBERT ELDER CARRIAGE WORKS', x, -0.082, 3.387, 2.11, 0.091, shadow, 0, 0.004);
      letters('LIMITED', x, -0.082, 3.244, 0.403, 0.068, shadow);
      letters('ESTD      1872', x, -0.082, 3.157, 1.197, 0.077, shadow);
    }
  }
  for (const x of [step, step * 2]) {
    pole(x, -0.068, 2.263, 3.816, 0.019, brick2, 5);
    B(x - 0.063, -0.172, 2.037, x + 0.063, 0, 2.39, black);
    rod(v(x, -0.14, 2.231), v(x, -0.378, 2.231), 0.061, iron, 6);
    for (let s = 0; s < 6; s++) {
      const z = (i) => 2.502 - 0.177 * Math.cos((i * Math.PI) / 6),
        r = (i) => 0.018 + 0.163 * Math.sin((i * Math.PI) / 6);
      rod(v(x, -0.37, z(s)), v(x, -0.37, z(s + 1)), r(s), china, 9, r(s + 1));
    }
  }
  rod(v(0.04, -0.049, 3.815), v(w - 0.04, -0.049, 3.815), 0.023, brick2, 5);
  mould(0, w, -0.048, 0.039, 3.9, 4.122, china);
  mould(-0.093, w, -0.195, 0.03, 4.031, 4.121, china);
  clerestory(w, h, 5, false);
}
function mill(k, w, h) {
  const number = { 0: 8, 1: 5, 5: 6, 9: 1, 11: 4, 12: 2, 13: 1, 14: 2, 15: 6 }[k],
    n = number || 0;
  if (!n) {
    panel(0, w, 0, 0, h, brick2);
    return;
  }
  for (let i = 0; i < n; i++) {
    const l = (w * i) / n,
      r = (w * (i + 1)) / n,
      x = (l + r) / 2,
      shutter = k === 13 || (k === 11 && i === 2),
      service = (k === 15 && i === 2) || (k === 0 && i === 1),
      low = k === 14 || k === 12,
      d = shutter ? 1.245 : service ? 0.565 : low ? 0.46 : Math.min(0.799, (r - l) * 0.329);
    const b = shutter || service ? 0.155 : low ? 1.71 : k === 15 ? 1.261 : 1.007,
      t = shutter ? 3.429 : 2.973;
    panel(l, x - d, 0, 0, 3.81, brick2);
    panel(x + d, r, 0, 0, 3.81, brick2);
    panel(x - d, x + d, 0, t, 3.81, brick2);
    panel(x - d, x + d, 0, 0, b, cast);
    if (shutter) {
      chamber(x - d, x + d, b, t, 0, 0.401, cast, zinc, brick2, cream);
      for (let z = b + 0.044; z < t; z += 0.157) mould(x - d, x + d, 0.361, 0.396, z, z + 0.129, timber);
      B(x-d,-.152,.149,x+d,.307,.184,safety);
      B(x-d,-.127,.183,x+d,.213,.188,slate);
      if(k===11){
        // The service frontage next to the green hopper. The lip remains
        // flush with the loading approach. Span and brackets are inferred.
        B(x-d-.043,-.394,.123,x+d+.044,-.148,.181,safety);
        B(x-d-.023,-.341,.179,x+d+.025,-.134,.188,slate);
        B(x-d-.207,-1.187,t-.057,x+d+.208,-.105,t+.057,black);
        B(x-d-.219,-1.231,t-.123,x+d+.224,-1.162,t+.059,iron);
        for(let p=x-d-.1;p<x+d+.14;p+=.334)
          B(p-.014,-1.171,t+.055,p+.014,-.17,t+.073,slate);
        for(const p of [x-d-.112,x+d+.127]){
          B(p-.026,-.129,t-.622,p+.026,.038,t-.042,iron);
          rod(v(p,-.906,t-.035),v(p,-.068,t-.553),.023,black,7);
          B(p-.031,-1.164,t-.102,p+.032,-.074,t-.034,iron);
        }
        B(x-.49,-.788,t-.096,x+.483,-.651,t-.054,cast);
        B(x-.432,-.779,t-.104,x+.429,-.677,t-.084,daylight);
      }
      for (const u of [x - d - 0.143, x + d + 0.143]) {
        mould(u - 0.082, u + 0.082, -0.134, 0.044, 0.171, 1.18, black);
        for (const z of [0.64, 0.92]) panel(u - 0.081, u + 0.082, -0.14, z, z + 0.105, paint(0xca9d40));
      }
      B(x - d - 0.154, -0.203, t, x + d + 0.154, 0.082, t + 0.194, cast);
      B(x-d+.083,.136,t-.262,x+d-.09,.371,t-.041,iron);
      B(x-.305,.139,t-.302,x+.301,.251,t-.256,daylight);
      for(const p of [x-d+.052,x+d-.056])B(p-.038,.298,b,p+.038,.408,t-.24,zinc);
      // The outer delivery bay and the recessed bay use separate
      // bump stops. Keep the guide rails inside the shutter recess.
      for(const u of [x-d+.223,x+d-.223]){
        B(u-.098,.198,b,u+.107,.385,b+.421,iron);
        B(u-.083,.173,b+.074,u+.094,.208,b+.331,cast);
      }
      B(x-.183,.227,b+.037,x+.185,.379,b+.244,iron);
      B(x-.097,.189,b+.141,x+.091,.257,b+.185,zinc);
      // Each switch station fits on its own brick pier. Keep the
      // controls inside the depth of the black post below them.
      const u = k === 13 ? x + d + .161 : x - d - .139;
      B(u-.08,-.109,1.337,u+.08,.016,1.817,zinc);
      panel(u-.069,u+.069,-.111,1.349,1.805,slate);
      for (const [z,color] of [[1.437,0xb74836],[1.574,0xebe5d2],[1.707,0x347660]]) {
        rod(v(u,-.107,z),v(u,-.118,z),.037,iron,9);
        rod(v(u,-.117,z),v(u,-.132,z),.026,paint(color,.15),9);
      }
      for (const x of [u-.055,u+.055]) for (const z of [1.371,1.782])
        rod(v(x,-.108,z),v(x,-.116,z),.007,tin,6);
      pole(u,-.064,1.807,t,.018,iron,6);
      for (const z of [2.067,3.097]) B(u-.031,-.089,z,u+.031,.018,z+.034,zinc);
    } else if (service) {
      chamber(x - d, x + d, b, t, 0, 1.971, cast, brick2, brick2, cream);
      springDoor(x - d, x + d, 0.21, b, t, black, '');
      panel(x - d, x + d, 0.301, b, 1.14, slate);
      mould(x - d - 0.28, x + d + 0.28, -0.656, 0.022, 2.612, 2.782, slate);
      for (const u of [x - 0.692, x + 0.692]) rod(v(u, -0.621, 2.723), v(u, -0.057, 3.241), 0.023, zinc, 6);
    } else {
      const fitted={11:[3,7,null,5],15:[6,2,null,3,4,7],9:[4],0:[3,null,2,4,1,7,2,4]};
      const room=fitted[k]?.[i]??(low?1:2);
      office(x-d,x+d,b,t,room);
      if((k===11||k===15||k===0)&&room===2){
        const p=x+(i===3?.214:-.153);
        B(x-d+.062,2.931,b,x+d-.042,3.524,b+.685,i===3?brick:grain);
        B(x-d+.041,2.841,b+.671,x+d-.024,3.549,b+.739,cast);
        B(p-.257,2.906,b+.733,p+.283,3.342,b+1.196,slate);
        panel(p-.214,p+.226,2.892,b+.851,b+1.103,cream);
        for(const u of [x-.313,x+.31])B(u-.029,1.318,b,u+.029,1.902,b+.073,iron);
        if(i===3||i===1)B(x-.309,.964,t-.093,x+.321,1.152,t,daylight);
      }
      sill(x - d, x + d, b, cast);
    }
    mould(x - d - 0.12, x + d + 0.12, -0.073, 0.048, t, t + 0.22, china);
    for (const base of [3.81, 7.851]) {
      const b = base + 0.774,
        t = base + 3.406,
        d = low ? 0.543 : k === 15 ? 0.56 : 0.73;
      panel(l, x - d, 0, base, base + 4.041, brick);
      panel(x + d, r, 0, base, base + 4.041, brick);
      panel(x - d, x + d, 0, base, b, brick);
      panel(x - d, x + d, 0, t, base + 4.041, brick);
      const code={11:['2021','1202'],12:['01','21'],13:['2','1'],14:['20','10'],15:['102221','221012']}[k]?.[base===3.81?0:1][i];
      office(x-d,x+d,b,t,code===undefined?(k===1||k===5||low?1:2):Number(code));
      if(code==='0'||code==='2'){
        const u=code==='0'?x-d+.178:x+d-.146;
        B(u-.041,2.728,b,u+.046,3.56,t,code==='0'?grain:cast);
        panel(x-d+.066,x+d-.074,3.544,b+.695,t-.53,base===3.81?birch:slate);
        if(code==='0')B(x-d+.067,1.317,t-.18,x+d-.057,1.492,t,daylight);
      }
      sill(x - d, x + d, b, cast);
      mould(x - d - 0.128, x + d + 0.128, -0.078, 0.048, t, t + 0.231, china);
    }
    panel(l, r, 0, 11.892, h, brick);
    if (k === 15 || k === 11) {
      for (let j = 0; j < 5; j++)
        mould(l + ((j + 0.18) * (r - l)) / 5, l + ((j + 0.63) * (r - l)) / 5, -0.114, 0.019, 11.834, 12.422, brick2);
      if (!i || i === n - 1) {
        const axis=i ? w - 0.195 : 0.181;
        scupper(axis, -0.161, 3.81, zinc);
        roofPanel(axis-.147,axis+.147,-.514,-.158,.143,iron);
        for(let j=0;j<7;j++){
          const u=axis-.129+j*.041;
          B(u,-.497,.144,u+.016,-.173,.153,zinc);
        }
      }
    }
  }
  mould(0, w, -0.111, 0.021, 3.689, 3.813, china);
  mould(0, w, -0.163, 0.027, h - 0.139, h + 0.015, cast);
}
export function elder(id, k, w, h) {
  if (id === 141414) mill(k, w, h);
  else if (id === 141415) {
    if (k === 4) soho(w, h);
    else if (k === 5) landmark(w, h);
    else if (k === 7) (mill(9, w, 12.44), panel(0, w, 0, 12.44, h, brick));
    else {
      panel(0, w, 0, 0, h, brick2);
      if (k === 3 || k === 2) {
        mould(0, w, -0.153, 0.044, h - 0.219, h, brick);
        mould(0, w, -0.201, 0.055, h - 0.079, h + 0.056, zinc);
      }
    }
  } else return false;
  return true;
}
export function elderCourt() {
  // North service court. The entrance is on the limestone arch axis.
  B(166.9, -353.79, 0.051, 237.97, -342.817, 0.128, tarmac);
  B(167.398, -378.34, 0.061, 178.421, -353.713, 0.132, tarmac);
  for (let y = -376.437; y < -353.4; y += 2.813) roofPanel(173.11, 177.481, y, y + 0.077, 0.14, cream);
  for (let x = 178.744; x < 216.8; x += 2.78) roofPanel(x, x + 0.062, -352.5, -347.29, 0.135, safety);
  // Old brick jambs end at x=192.77 and 197.11. The downpipes
  // discharge on the two edges, outside the roll-up door opening.
  B(192.78, -361.327, 0.073, 197.052, -352.52, 0.136, cast);
  for(const [x,m] of [[192.941,iron],[196.936,zinc]]){
    pole(x,-361.135,.303,3.773,.076,m,9);
    for(const z of [.427,1.743,3.526])pole(x,-361.135,z,z+.098,.092,black,8);
    rod(v(x,-361.135,.31),v(x,-360.88,.218),.077,m,9);
    roofPanel(x-.13,x+.13,-360.941,-359.637,.153,slate);
  }
  for(const x of [193.227,196.523]){
    roofPanel(x,x+.116,-360.29,-353.657,.156,tarmac);
    for(let y=-360.23;y< -353.75;y+=.298)roofPanel(x,x+.116,y,y+.034,.157,cast);
  }
  // The loading apron follows the actual recess. The expansion joints,
  // catch basin and flush grate are inferred from the two downpipes.
  for(const y of [-359.113,-356.971,-354.679,-352.631]){
    for(const [x,r] of [[192.773,193.226],[193.346,196.51],[196.65,197.018]])
      roofPanel(x,r,y-.046,y+.037,.158,shadow);
  }
  for(const y of [-359.165,-357.023,-354.731,-352.683])
    roofPanel(192.789,197.029,y,y+.019,.139,slate);
  roofPanel(194.907,194.928,-361.26,-352.546,.14,slate);
  for(const x of [192.913,196.867])
    roofPanel(x,x+.078,-361.117,-352.595,.141,tarmac);
  B(193.034,-360.577,.135,196.823,-360.303,.144,iron);
  for(let j=0;j<63;j++){
    const x=193.058+j*.0598;
    B(x,-360.567,.144,x+.025,-360.313,.151,zinc);
  }
  for(const x of [193.037,194.922,196.79])
    B(x,-360.59,.145,x+.032,-360.296,.154,tin);
  for (const [x, width] of [
    [186.742, 1.44],
    [222.142, 2.721],
  ]) {
    B(x - width / 2, -353.647, 0.074, x + width / 2, -342.82, 0.14, paint(0xc7beb0, 0.0214));
    for (let y = -353; y < -343; y += 1.159) roofPanel(x - width / 2, x + width / 2, y, y + 0.021, 0.144, slate);
  }
  for (const x of [181.34, 191.47, 206.341, 216.917, 227.662]) {
    pole(x, -347.773, 0.125, 0.92, 0.075, black, 7);
    pole(x, -347.773, 0.764, 0.82, 0.081, tin, 7);
  }
  // The steel bin must sit OUTSIDE the north wall (y=-353.05).
  // Four castors touch the asphalt. The inset control remains on the pier.
  B(197.574,-352.909,.271,199.608,-351.745,1.425,paint(0x2e5543));
  B(197.508,-352.969,1.399,199.682,-351.705,1.542,slate);
  for(const x of [197.724,199.412])for(const y of [-352.752,-351.899]){
    pole(x,y,.197,.286,.054,iron,6);
    rod(v(x-.042,y,.204),v(x+.042,y,.204),.077,black,9);
  }
  for(const x of [197.671,198.379,198.782,199.490])B(x-.036,-352.014,.345,x+.032,-351.709,1.393,paint(0x214435));
  B(198.265,-351.747,.891,198.925,-351.732,1.16,china);
  for(let i=0;i<9;i++)B(197.716+i*.224,-352.961,1.537,197.761+i*.224,-351.739,1.573,black);
  block(197.508,-352.969,199.682,-351.705);
  for(const x of [181.34,191.47,206.341,216.917,227.662])block(x-.075,-347.848,x+.075,-347.698);
  B(228.49, -388.027, 0.067, 238.207, -353.723, 0.133, tarmac);
  for (const y of [-377.65, -375.13, -372.62, -370.11, -367.61, -362.586, -360.073, -357.56, -355.04, -352.53, -350.02])
    roofPanel(230.89, 236.18, y, y + 0.074, 0.141, paint(0xdac28a));
  B(228.589, -367.461, 0.078, 238.123, -362.968, 0.145, paint(0xbaa68c, 0.0214));
  for (let x = 229.005; x < 238.09; x += 0.267) roofPanel(x, x + 0.012, -367.46, -362.964, 0.149, cast);
  for (const y of [-372.548, -367.611, -362.739, -357.81]) {
    const x = 230.168;
    // On the long return two beds carry high stems, one ornamental
    // grass and the one nearest Phoebe a close-clipped box.
    if(y< -370 || y> -355){
      for(const [dx,dy,h] of [[-.306,.194,.872],[0,-.211,1.175],[.303,.172,.591]]){
        const stem=v(x+dx,y+dy,.856);
        rod(stem,v(stem.x,stem.y,.856+h),.033,grain,6,.012);
        for(let j=0;j<6;j++){
          const u=stem.x+.17*Math.cos(j*2.39),p=stem.y+.17*Math.sin(j*2.39);
          rod(v(stem.x,stem.y,.908+(j+2)*h*.103),v(u,p,1.073+(j+2)*h*.096),.082,
            paint(j%2?0x536435:0x899049),5,.019);
        }
      }
    }else if(y> -359){
      for(const dx of [-.263,0,.263])pole(x+dx,y,.858,1.352-.876*dx*dx,.249,paint(0x4c613c),8);
    }else{
      for(let j=0;j<15;j++){
        const dx=.355*Math.cos(j*2.4),dy=.389*Math.sin(j*2.4);
        rod(v(x+dx*.6,y+dy*.55,.858),v(x+dx,y+dy,1.29+.119*Math.sin(j)),.027,paint(0x958343),5,.003);
      }
    }
    B(x - 0.549, y - 0.589, 0.124, x + 0.549, y + 0.589, 0.834, iron);
    B(x - 0.621, y - 0.651, 0.769, x + 0.62, y + 0.651, 0.846, black);
    roofPanel(x - 0.524, x + 0.524, y - 0.524, y + 0.524, 0.856, shadow);
    for(const s of [-1,1]){
      B(x-.57,y+s*.532-.032,.847,x+.57,y+s*.532+.032,.885,slate);
      for(let j=0;j<5;j++){
        const u=x-.45+j*.207;
        const a=v(u,y+s*.32,.852);
        rod(a,v(u+s*.129,y+s*.394,.967+.027*(j%3)),.024,paint(j%2?0x657141:0x82663c),5,.005);
      }
    }
    for (const s of [1, -1]) pole(x + 0.605, y + s * 0.936, 0.136, 0.982, 0.062, iron, 7);
  }
}
export function elderRoof(id, h) {
  if (id === 141415) {
    for (const [x, y, w, d] of [
      [222.918, -357.89, 2.72, 1.94],
      [219.105, -363.475, 1.23, 2.876],
      [218.734, -356.284, 2.333, 2.13],
    ]) {
      B(x, y, h, x + w, y + d, h + 0.896, cast);
      B(x - 0.077, y - 0.078, h + 0.808, x + w + 0.072, y + d + 0.076, h + 0.984, tin);
      pole(x + w / 2, y + d / 2, h + 0.973, h + 1.001, 0.456, slate, 12);
      for (let z = h + 0.15; z < h + 0.78; z += 0.116) panel(x + 0.116, x + w - 0.111, y - 0.018, z, z + 0.041, slate);
    }
    for (const x of [219.633, 223.597]) B(x, -355.94, h + 0.28, x + 0.625, -354.42, h + 0.979, china);
    B(219.633, -354.854, h + 0.28, 224.242, -354.006, h + 0.979, china);
  } else if (id === 141414) {
    // Aerial outlines two long skylights on the west wing's deck and a
    // maintenance run crossing the roof. Guard and furnishings inferred.
    B(196.914, -377.02, h - 0.01, 208.79, -362.355, h + 0.105, grain);
    for (let y = -376.92; y < -362.359; y += 0.34) roofPanel(196.933, 208.714, y, y + 0.014, h + 0.109, shadow);
    for (const [l, r, b, t] of [
      [199.33, 202.512, -374.865, -369.834],
      [204.43, 207.753, -370.114, -364.771],
    ]) {
      B(l, b, h, r, t, h + 0.61, slate);
      const m = (l + r) / 2;
      quad(v(l, b, h + 0.61), v(m, b, h + 1.37), v(m, t, h + 1.37), v(l, t, h + 0.61), paint(0x4c575c, 0.451));
      quad(v(m, b, h + 1.37), v(r, b, h + 0.61), v(r, t, h + 0.61), v(m, t, h + 1.37), paint(0x535e66, 0.453));
      for (const y of [b, t]) {
        const a = y === b ? l : r,
          c = y === b ? r : l;
        quad(v(a, y, h + 0.61), v(c, y, h + 0.61), v(m, y, h + 1.37), v(m, y, h + 1.37), iron);
      }
      for (let i = 0; i <= 5; i++)
        for (const x of [l, r]) {
          const y = b + ((t - b) * i) / 5;
          rod(v(x, y, h + 0.628), v(m, y, h + 1.389), 0.039, zinc, 4);
        }
    }
    for (const y of [-376.97, -362.454]) rail(196.963, 208.637, y, h + 0.112, 0.978, iron, 0.327);
    for (const x of [196.958, 208.728]) {
      for (let y = -376.894; y < -362.3; y += 1.311) pole(x, y, h + 0.08, h + 1.109, 0.034, iron, 5);
      for (const z of [h + 0.51, h + 1.091]) rod(v(x, -377, z), v(x, -362.445, z), 0.036, iron, 5);
    }
    for (const x of [198.48, 201.326]) {
      pole(x, -365.371, h + 0.116, h + 0.792, 0.092, iron, 7);
      pole(x, -365.371, h + 0.771, h + 0.848, 0.642, cream, 11);
      for (const s of [-1, 1])
        B(x - 0.244, -365.61 + 0.97 * s, h + 0.126, x + 0.244, -365.121 + 0.97 * s, h + 0.549, oak);
    }
    B(178.989, -364.134, h - 0.008, 196.416, -363.355, h + 0.163, slate);
    for (let x = 179.041; x < 196.2; x += 1.65) B(x, -364.143, h + 0.16, x + 0.111, -363.305, h + 0.231, tin);
    for (const [x, y] of [
      [179.66, -365.31],
      [192.114, -371.26],
      [205.64, -359.2],
      [210.351, -357.99],
    ]) {
      B(x - 0.636, y - 1.09, h, x + 0.762, y + 1.211, h + 0.957, tin);
      pole(x, y, h + 0.939, h + 0.986, 0.448, iron, 11);
    }
  } else return false;
  return true;
}
