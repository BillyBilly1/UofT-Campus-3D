import {
  M,
  v,
  B,
  wall,
  paint,
  iron,
  lead,
  ink,
  zinc,
  brass,
  satin,
  stone,
  limestone,
  cream,
  lights,
  lit,
  deep,
  pair,
  stile,
  rail,
  ledge,
  panel,
  side,
  line,
  casing,
  rod,
  pipe,
  quad, tri,
  ellipse,
  ring,
  chinese,
  tube,
} from './detail.js';
const parchment = new M(0xe4d8bd, 0.0212),
  tile = new M(0x8f9493, 0.481),
  hickory = new M(0x6f5038, 0.0218),
  chalk = new M(0xe8e4d5, 0.0214),
  brownstone = new M(0x622e29, 0.0215),
  purple = new M(0x462035, 0.0215);
function parapet(l, r, h, t, m, cap = cream) {
  panel(l, r, -0.012, h - 0.071, t, m);
  side(l, -0.012, 0.213, h - 0.048, t, m, true);
  side(r, -0.012, 0.213, h - 0.048, t, m);
  panel(l, r, 0.211, h, t, m);
  B(l - 0.031, -0.152, t - 0.088, r + 0.029, 0.247, t + 0.074, cap);
}
function blind(l, r, z, t, y, m, slats) {
  panel(l, r, y, z, t, m);
  if (slats) for (let k = t - 0.021; k > z; k -= 0.132) panel(l, r, y - 0.013, k - 0.025, k, cream);
}
function terrace(a, b, z, t, m, trim, count, railHeight = 1.094) {
  const w = b - a;
  for (let j = 0; j < count; j++) {
    const l = a + (j * w) / count + 0.129,
      r = a + ((j + 1) * w) / count - 0.129;
    panel(l - 0.129, l, 0, z, t, m);
    panel(r, r + 0.129, 0, z, t, m);
    panel(l, r, 0, z, z + 0.449, m);
    panel(l, r, 0, t - 0.439, t, m);
    lights(l, r, z + 0.449, t - 0.439, 2, trim, 0, 1.116);
    casing(l, r, 0.023, z + 0.449, t - 0.439, trim, 0.066);
    rail(l, 0.023, t - 0.872, r, 0.116, t - 0.814, trim);
    blind(
      l + 0.077,
      r - 0.096,
      t - (j === 1 ? 0.929 : 1.448),
      t - 0.489,
      0.304,
      j === 0 ? stone : paint.cream,
      j !== 1,
    );
  }
  const p = z + 0.374;
  ledge(a + 0.027, b - 0.031, 0.428, p - 0.164, 0.211, m);
  for (let j = 0; j <= Math.ceil(w / 0.127); j++) {
    const x = a + 0.087 + ((w - 0.174) * j) / Math.ceil(w / 0.127);
    panel(x - 0.014, x + 0.014, -0.364, p, p + railHeight, trim);
  }
  for (const k of [p + 0.153, p + railHeight - 0.178, p + railHeight])
    rail(a + 0.064, -0.389, k, b - 0.071, -0.326, k + 0.044, trim);
  for (const x of [a + 0.074, b - 0.078]) side(x, -0.361, 0.041, p, p + railHeight, trim, x < (a + b) / 2);
}
function mullions(l, r, z, t, m, trim, n) {
  const x = l + 0.179,
    y = r - 0.181;
  panel(l, x, 0, z, t, m);
  panel(y, r, 0, z, t, m);
  panel(x, y, 0, z, z + 0.332, m);
  panel(x, y, 0, t - 0.342, t, m);
  lights(x, y, z + 0.332, t - 0.342, n, trim, 0, 0.899);
  casing(x, y, 0.012, z + 0.302, t - 0.318, trim, 0.099);
  for (let k = 1; k < n; k++) {
    const u = x + ((y - x) * k) / n;
    stile(u - 0.034, 0.021, z + 0.33, u + 0.036, 0.144, t - 0.34, trim);
  }
  panel(x, y, 0.022, t - 0.913, t - 0.862, trim);
  for (let k = 0; k < n; k++) {
    let a = x + ((y - x) * k) / n,
      b = x + ((y - x) * (k + 1)) / n;
    if (k === 1 || k === n - 1)
      blind(
        a + 0.033,
        b - 0.038,
        t - (k === 1 ? 1.021 : 1.32),
        t - 0.344,
        0.42,
        k === 1 ? stone : paint.gray,
        false,
      );
  }
  ledge(x - 0.032, y + 0.042, 0.117, z + 0.231, 0.119, stone);
}
function marketWatch(a, b, z, t) {
  const u = a + (b - a) * 0.648;
  mullions(a, u, z, t, paint.indigo, iron, 3);
  panel(u, b, 0, z, t, wall.ink);
  const x = (u + b) / 2,
    y = z + (t - z) * 0.52,
    r = (b - u) * 0.35;
  ellipse(x, -0.139, y, 2 * r, 2 * r, cream, 28);
  ring(x, -0.161, y, r, r, brass, 0.093, 28);
  for (let k = 0; k < 12; k++) {
    const angle = (k * Math.PI) / 6;
    const p = (d) => v(x + r * d * Math.cos(angle), -0.169, y + r * d * Math.sin(angle));
    tube(p(0.691), p(0.811), 0.018, iron, 4);
  }
  for (const [u, v1] of [
    [-0.267, 0.149],
    [0.137, 0.371],
  ])
    tube(v(x, -0.176, y), v(x + u, -0.176, y + v1), 0.018, ink, 4);
}
function lanternPane(a, b, z, t, m) {
  const w = b - a,
    x = (a + b) / 2;
  panel(a, b, 0, z, t, m);
  for (let j = 0; j < 3; j++) {
    const p = a + (w * (j + 0.5)) / 3;
    const k = z + 1.491;
    rod(v(p, 0, k + 0.239), v(p, -0.386, k + 0.376), 0.023, iron, 5);
    tube(v(p, -0.383, k + 0.371), v(p, -0.383, k), 0.014, brass, 4);
    rod(v(p, -0.382, k - 0.602), v(p, -0.382, k - 0.044), 0.247, paint.red, 12);
    for (const h of [k - 0.65, k - 0.523, k - 0.186, k - 0.062])
      pipe(p, -0.382, h, h + 0.047, 0.253, brass, 12);
    pipe(p, -0.382, k - 0.909, k - 0.644, 0.032, paint.gold, 6);
  }
  for (let q = a + 0.074; q < b; q += 0.143) stile(q, -0.093, z, q + 0.038, 0.012, t, lead);
  rail(a, -0.133, z + 0.061, b, 0.02, z + 0.146, hickory);
}
function lace(l, r, h) {
  for (let x = l + 0.216; x < r - 0.086; x += 0.322) {
    B(x - 0.094, -0.226, h - 0.27, x + 0.095, 0.05, h - 0.066, wall.ox);
    B(x - 0.071, -0.257, h - 0.146, x + 0.068, 0.029, h - 0.042, wall.red);
    panel(x - 0.069, x + 0.069, -0.234, h - 0.251, h - 0.193, stone);
  }
}
function masonryOrder(a, b, z, t) {
  for (const x of [a + 0.134, b - 0.138]) {
    stile(x - 0.12, -0.154, z, x + 0.12, 0.052, t - 0.069, wall.brick);
    for (let k = z + 0.191; k < t - 0.138; k += 0.377)
      rail(x - 0.134, -0.19, k, x + 0.132, -0.033, k + 0.061, wall.rust);
    B(x - 0.168, -0.223, t - 0.626, x + 0.161, 0.109, t - 0.479, limestone);
  }
}
function medallion(x, y, z, m) {
  const p = [v(x - 0.269, y, z), v(x, y, z - 0.348), v(x + 0.269, y, z), v(x, y, z + 0.348)];
  quad(...p, m);
  ellipse(x, y - 0.005, z, 0.246, 0.246, wall.ox, 11);
}
function mission(a, b, z, h, sash) {
  const w = b - a,
    m = wall.sand,
    c = paint.charcoal,
    x = a + w * 0.5;
  for (const d of pair) {
    const p = x + d * w * 0.314;
    for (let k = 0; k < 2; k++)
      for (let j = 0; j < 3; j++) {
        const l = p - w * 0.171 + w * 0.114 * j;
        sash(l, l + w * 0.114, z + (h - z) * k * 0.5, z + (h - z) * (k + 1) * 0.5, m, 'w', c, limestone);
      }
    const u = p + w * 0.171 * d;
    stile(u - 0.107, -0.18, z, u + 0.119, 0.086, h, m);
    for (const q of [z + 0.467, h - 0.808, h - 0.332])
      rail(u - 0.163, -0.205, q, u + 0.178, 0.074, q + 0.082, limestone);
  }
  const l = x - w * 0.143,
    r = x + w * 0.143;
  panel(l, r, 0, z, h, m);
  B(l, -0.246, z, r, 0.12, h + 0.527, wall.honey);
  for (let j = 0; j < 4; j++) {
    const u = l + 0.701 + (j * (r - l - 1.402)) / 3;
    B(u - 0.248, -0.301, z + 0.662, u + 0.249, -0.244, h - 1.816, lead);
    for (let k = 0; k < 5; k++)
      panel(u - 0.212, u + 0.212, -0.309, z + 0.754 + k * 0.819, z + 1.471 + k * 0.819, deep);
  }
  ledge(l, r, 0.391, h - 1.533, 0.112, limestone);
  for (let j = 0; j < 3; j++)
    ledge(l - 0.054 * j, r + 0.057 * j, 0.354 + j * 0.051, h + 0.277 + j * 0.129, 0.119, limestone);
  ledge(a, l, 0.199, h - 0.184, 0.193, limestone);
  ledge(r, b, 0.199, h - 0.184, 0.193, limestone);
  line('346', x, -0.293, h - 0.581, 1.138, 0.473, cream, 3, 0.026);
}
function duo(a, b, z, h, m, frame, sash, order) {
  const split = z + (h - z) * 0.539;
  for (let j = 0; j < 2; j++) {
    const row = order[j];
    for (let k = 0; k < row.length; k++) {
      const p = a + (k * (b - a)) / row.length,
        u = a + ((k + 1) * (b - a)) / row.length;
      sash(p, u, j ? split : z, j ? h : split, m, row[k], frame, j ? limestone : stone);
    }
  }
  ledge(a, b, 0.173, split - 0.173, 0.094, m);
}
function ginseng(a, b, z, h) {
  const w = b - a;
  for (let j = 0; j < 3; j++) {
    const x = a + (j * w) / 3,
      l = x + 0.19,
      r = x + w / 3 - 0.192;
    panel(x, l, 0, z, h, wall.pale);
    panel(r, x + w / 3, 0, z, h, wall.pale);
    let prev = z;
    for (let k = 0; k < 2; k++) {
      const y = z + 0.651 + (k * (h - z - 0.951)) / 2,
        t = y + (h - z - 0.951) / 2 - 0.412;
      panel(l, r, 0, prev, y, paint.bronze);
      lights(l, r, y, t, 1, paint.bronze, 0, 1.284);
      casing(l, r, -0.113, y, t, satin, 0.063);
      panel(l, r, -0.103, t - 0.47, t - 0.423, brass);
      blind(l + 0.081, r - 0.077, t - 0.683, t - 0.081, 0.41, stone, true);
      prev = t;
    }
    panel(l, r, 0, prev, h, paint.bronze);
  }
  ledge(a, b, 0.149, h - 0.281, 0.196, paint.bronze);
}
function cinema(a, b, z, h, sash) {
  const w = b - a,
    x = (a + b) / 2,
    y = z + (h - z) * 0.509;
  for (let j = 0; j < 2; j++) {
    const l = a + j * w * 0.5;
    sash(l, l + w * 0.5, z, y, wall.ox, 'r', iron, wall.ox);
    sash(l, l + w * 0.5, y, h, wall.ox, 'a', cream, wall.warm);
  }
  masonryOrder(a, b, z, h);
  ledge(a - 0.044, b + 0.046, 0.246, y - 0.125, 0.117, wall.red);
  for (const p of [a + 0.256, x, b - 0.259]) medallion(p, -0.219, y + 0.163, limestone);
  lace(a, b, h);
  parapet(a, b, h, h + 0.339, wall.red, wall.ox);
  parapet(x - 0.925, x + 0.923, h + 0.33, h + 0.682, wall.ox, stone);
}
function floristPanel(a, b, z, h, sash) {
  const w = b - a,
    open = z + (h - z) * 0.49;
  for (let k = 0; k < 3; k++) {
    const u = a + (k * w) / 3;
    sash(u, u + w / 3, z, open, wall.rust, 'a', iron, wall.ox);
    sash(u, u + w / 3, open, h, wall.rust, 'w', cream, wall.rust);
  }
  B(a, -0.143, h - 0.415, b, 0.071, h - 0.203, brownstone);
  for (let x = a + 0.19; x < b - 0.14; x += 0.356)
    B(x - 0.103, -0.182, h - 0.446, x + 0.101, 0.017, h - 0.173, wall.red);
}
export function streetAbove(q, z, h, sash) {
  const { start: a, end: b, no } = q,
    w = b - a,
    x = (a + b) / 2;
  const mid = z + (h - z) * 0.512;
  switch (no) {
    case '301':
      mullions(a, b, z, mid, wall.grey, iron, 3);
      sash(a, b, mid, h, wall.ox, 'a', paint.charcoal, stone);
      parapet(a, b, h, h + 0.23, wall.ox, iron);
      break;
    case '303':
      terrace(a, b, z, mid, wall.rose, paint.bronze, 2);
      sash(a, b, mid, h, wall.rose, 't', paint.bronze, stone);
      B(a + 0.039, -0.516, z + 0.17, b - 0.074, -0.384, z + 0.721, paint.ivory);
      line('HONG KONG', x, -0.531, z + 0.519, w - 0.738, 0.167, paint.maroon, 0);
      line('hair design', x, -0.531, z + 0.318, w - 0.95, 0.143, ink, 4);
      parapet(a, b, h, h + 0.202, wall.brown, iron);
      break;
    case '305':
      mullions(a, b, z, h, paint.gray, paint.black, 5);
      for (let k = 0; k < 5; k++)
        panel(
          a + 0.158 + (k * (w - 0.27)) / 5,
          a + 0.173 + (k * (w - 0.27)) / 5,
          -0.067,
          z + 0.152,
          h - 0.173,
          iron,
        );
      ledge(a, b, 0.214, h - 0.144, 0.219, iron);
      break;
    case '307':
      lanternPane(a, b, z, h, paint.black);
      parapet(a, b, h, h + 0.612, paint.ink, iron);
      ledge(a, b, 0.457, z - 0.057, 0.141, paint.black);
      break;
    case '309':
      mullions(a, x - 0.062, z, h, wall.honey, cream, 3);
      mullions(x - 0.062, b, z, h, wall.honey, cream, 3);
      for (const p of [a + 0.104, x - 0.066, b - 0.102])
        B(p - 0.102, -0.119, z, p + 0.102, 0.072, h, wall.sand);
      ledge(a, b, 0.237, h - 0.173, 0.182, wall.sand);
      parapet(a, b, h, h + 0.341, wall.honey, stone);
      break;
    case '311':
      mullions(a,b,z,h,wall.cream,cream,5);
      ledge(a+.106,b-.106,.177,z+.209,.109,limestone);
      parapet(a,b,h,h+.218,wall.cream,lead);
      break;
    case '318':
      terrace(a, b, z, mid, wall.clay, paint.ink, 3);
      sash(a, b, mid, h, wall.clay, 'g', paint.ink, limestone);
      ledge(a, b, 0.291, h - 0.129, 0.166, paint.ink);
      break;
    case '322':
      duo(a, b, z, h, wall.warm, paint.ivory, sash, ['tw', 'aa']);
      masonryOrder(a, b, z, h);
      parapet(a, b, h, h + 0.519, wall.warm, limestone);
      for (let k = 0; k < 4; k++) medallion(a + 0.688 + ((w - 1.376) * k) / 3, -0.026, h + 0.149, cream);
      break;
    case '324':
      ginseng(a, b, z, h);
      break;
    case '326':
      mullions(a, b, z, mid, wall.ox, iron, 5);
      sash(a, x, mid, h, wall.ox, 'r', iron, wall.ox);
      sash(x, b, mid, h, wall.ox, 'r', iron, wall.ox);
      lace(a, b, h);
      parapet(a, b, h, h + 0.317, wall.ox, wall.rust);
      B(a + 0.223, -0.139, z + 0.024, b - 0.222, 0.051, z + 0.529, paint.blue);
      line('ZHEN ZHEN HEALTH CENTRE', x, -0.15, z + 0.274, w * 0.814, 0.183, lit.white);
      break;
    case '328':
      cinema(a, b, z, h, sash);
      B(a + 0.142, -0.278, z + 0.037, b - 0.124, 0.083, z + 0.747, paint.bronze);
      line('Catherine Hair Salon', x, -0.293, z + 0.522, w * 0.756, 0.198, cream, 3);
      chinese('櫻都髮廊', x, -0.294, z + 0.238, w * 0.541, 0.241, cream);
      break;
    case '332':
      duo(a, b, z, h, wall.brown, iron, sash, ['gg', 'twt']);
      parapet(a, b, h, h + 0.207, wall.brown, ink);
      for (const u of [a + 0.269, b - 0.271]) stile(u - 0.112, -0.199, z, u + 0.112, 0.067, h, paint.bronze);
      break;
    case '334':
      floristPanel(a, b, z, h, sash);
      parapet(a, b, h, h + 0.251, wall.ox, paint.bronze);
      break;
    case '336':
      mullions(a, b, z, mid, wall.ox, iron, 4);
      sash(a, x, mid, h, wall.ox, 'r', cream, wall.warm);
      sash(x, b, mid, h, wall.ox, 'r', cream, wall.warm);
      B(a + 0.088, -0.198, z + 0.012, b - 0.087, 0.064, z + 0.824, paint.violet);
      line('ALICE HAIR SALON', x, -0.208, z + 0.398, w * 0.835, 0.306, lit.white, 2);
      parapet(a, b, h, h + 0.37, wall.ox, wall.red);
      break;
    case '338':
      duo(a, b, z, h, wall.red, paint.ivory, sash, ['ta', 'aaa']);
      ledge(a, b, 0.201, mid - 0.262, 0.147, stone);
      masonryOrder(a, b, z, h);
      lace(a, b, h);
      break;
    case '340':
      terrace(a, b, z, mid, wall.cream, paint.leaf, 3);
      mullions(a, b, mid, h, wall.cream, paint.leaf, 5);
      parapet(a, b, h, h + 0.453, wall.cream, paint.leaf);
      break;
    case '346':
      mission(a, b, z, h, sash);
      break;
    case '341':
      sash(a, b, z, h, wall.ox, 'g', iron, wall.rust);
      ledge(a, b, 0.283, h - 0.133, 0.261, wall.ox);
      break;
    case '343':
      sash(a, x, z, h, wall.grey, 'a', paint.cream, stone);
      sash(x, b, z, h, wall.grey, 'a', paint.cream, stone);
      parapet(a, b, h, h + 0.361, wall.grey, stone);
      break;
    case '357':
      mullions(a, b, z, mid, wall.cream, satin, 4);
      mullions(a, b, mid, h, wall.grey, satin, 4);
      for (let p = a; p < b; p += 0.264) panel(p, p + 0.013, -0.013, mid - 0.318, mid + 0.211, zinc);
      break;
    case '361':{
      // Paired wood sashes under one stone lintel. The upper lights
      // remain glazed. The two lower lights show partial boarding.
      const l=a+w*.115,r=b-w*.115;
      panel(a,l,0,z,mid,wall.ox);
      panel(r,b,0,z,mid,wall.ox);
      for(const [j,p]of [l,x].entries()){
        const q=p+(r-l)/2,u=(p+q)/2;
        sash(p,q,z,mid,wall.ox,'w',satin,stone);
        const half=(q-p)*.307;
        const low=z+.188*(mid-z),top=z+.83*(mid-z);
        for(const [k,base,end]of [[0,.01,.317],[1,.344,.695]]){
          const y=low+base*(top-low),t=low+end*(top-low);
          if(!(j===1&&!k)){
            B(u-half,-.049,y,u+half,.018,t,k===1?wall.sand:stone);
            for(let m=0;m<6;m++){
              const r=y+(t-y)*(.055+m*.146);
              panel(u-half+.013,u+half-.019,-.053,r,r+.009+m%3*.004,m%2?hickory:cream);
            }
            for(const v of [u-half+.049,u+half-.051])for(const z of [y+.062,t-.063])
              B(v-.012,-.067,z-.012,v+.012,-.048,z+.012,iron);
          }
          B(u-half-.056,-.073,t,u+half+.056,.047,t+.055,satin);
        }
        for(const v of [u-half-.053,u+half])B(v,-.074,low,v+.054,.031,top,lead);
      }
      B(l-.051,-.122,mid-.467,r+.046,.087,mid-.294,limestone);
      for(const p of [a,x])sash(p,p+w/2,mid,h,wall.ox,'w',ink,stone);
      pipe(a+.085,-.144,z+.05,h-.087,.039,zinc,8);
      parapet(a,b,h,h+.303,wall.ox);
      break;
    }
    case '365':
      for(const p of [a,x]){
        mullions(p,p+w/2,z,mid,wall.red,cream,2);
        B(p+.143,-.182,mid-.408,p+w/2-.141,.021,mid-.189,limestone);
        ledge(p+.147,p+w/2-.154,.241,mid-.217,.054,cream);
      }
      for(let j=0;j<3;j++){
        const p=a+w*j/3;
        mullions(p,p+w/3,mid,h,wall.red,cream,2);
      }
      for(const p of [a+.048,x,b-.048])B(p-.047,-.068,z,p+.047,.004,h,wall.ox);
      parapet(a,b,h,h+.353,wall.red,stone);
      break;
    case '376–378':
      for (const [l, r] of [
        [a, x],
        [x, b],
      ])
        cinema(l, r, z, h, sash);
      break;
    case '386':
      sash(a, b, z, h, wall.red, 'g', paint.ivory, stone);
      parapet(a, b, h, h + 0.441, wall.red, lead);
      break;
    case '392':
      marketWatch(a, b, z, h);
      break;
    case '396': {
      // The print shop has three shallow arches in buff masonry.
      for(let j=0;j<3;j++)sash(a+j*w/3,a+(j+1)*w/3,z,h,wall.cream,'a',paint.white,limestone);
      parapet(a,b,h,h+.217,wall.cream,stone);
      const u=a+w/6,k=z+.218*(h-z);
      B(u-.299,-.318,k,u+.299,.12,k+.418,cream);
      for(let j=0;j<7;j++)panel(u-.251,u+.25,-.321,k+.061+j*.044,k+.094+j*.044,lead);
      B(a+.021,-.129,h-.071,b-.018,.017,h+.113,limestone);
      break;
    }
    case '398': {
      const m=wall.ink;
      sash(a,x,z,h,m,'a',paint.charcoal,stone);
      sash(x,b,z,h,m,'a',paint.charcoal,stone);
      const u=a+w*.25,k=z+.218*(h-z);
      B(u-.271,-.286,k,u+.271,.14,k+.402,zinc);
      for(let j=0;j<6;j++)panel(u-.225,u+.212,-.289,k+.044+j*.052,k+.081+j*.052,lead);
      for(let j=0;j<14;j++)B(a+.083+j*w/14,-.261,h-.181,a+.169+j*w/14,.011,h-.083,m);
      B(a,-.346,h-.095,b,.046,h+.013,iron);
      // Hip visible from Spadina and the Nassau corner. The massing
      // height follows the eave here. Ridge setback is estimated.
      const lo=a+.039,hi=b+.152,t=h+.047,d=3.067,peak=t+1.173;
      const p=v(lo,-.313,t),q=v(hi,-.313,t),r=v(hi,6.019,t),s=v(lo,6.019,t);
      const left=v(lo,d,peak),right=v(hi-2.786,d,peak);
      quad(p,q,right,left,hickory);
      tri(q,r,right,hickory);
      quad(r,s,left,right,hickory);
      tri(s,p,left,wall.ink);
      for(const [u,w]of [[left,right],[right,q],[right,r]])tube(u,w,.059,lead,7);
      B(lo,-.318,h+.009,hi,.103,t,ink);
      B(hi-.122,-.308,h-.119,hi,6.019,t,iron);
      B(lo,5.959,h,hi,6.019,t,ink);
      for(let i=1;i<15;i++){
        const f=i/15,k=t+1.173*f+.006,y=-.313+3.38*f,x=hi-2.786*f;
        quad(v(lo,y,k),v(x,y,k),v(x-.022,y+.029,k+.01),v(lo,y+.029,k+.01),i%3?wall.brown:lead);
      }
      break;
    }
    case '431':
      duo(a, b, z, h, wall.warm, ink, sash, ['wgw', 'aaa']);
      lace(a, b, h);
      masonryOrder(a, b, z, h);
      break;
    case '421–423':
      for (let j = 0; j < 3; j++)
        mullions(a + (j * w) / 3, a + ((j + 1) * w) / 3, z, h, wall.pale, paint.cream, 3);
      ledge(a, b, 0.141, h - 0.057, 0.226, cream);
      break;
    default:
      return false;
  }
  return true;
}
