// Joinery for the north block. X follows the oriented edge. The front
// plane of masonry is Y=0 and positive Y goes into the shop or dwelling.
import {
  B,
  v,
  quad,
  panel,
  roofPanel,
  pole,
  rod,
  section,
  letters,
  glass,
  windowGlass,
  cream,
  cast,
  tin,
  iron,
  zinc,
  slate,
  oak,
  daylight,
} from './kit.js';
import {
  paint,
  mould,
  chamber,
  springDoor,
  surround,
  sill,
  curved,
  limestone,
  black,
  redOak,
  milk,
  gunmetal,
  brass,
} from './joinery.js';
import { rowDoors } from './market-row-site.js';

export const warm = paint(0xa14a35, 0.0215),
  clay = paint(0x934334, 0.0215),
  soot = paint(0x593530, 0.0215),
  green = paint(0x1f4e43, 0.243),
  ochre = paint(0xc99a56, 0.0214),
  velvet = paint(0x582c31, 0.0218),
  white = paint(0xf3ebe0, 0.0212),
  night = paint(0x313338, 0.371),
  trim = paint(0xefe9d9, 0.21),
  panelBlue = paint(0x2e617a, 0.0218),
  stucco = paint(0xd8caba, 0.0214),
  felt = paint(0x474449, 0.142);

// Fixtures behind the surveyed leaf are inferred. Keep all fittings
// within the chamber so the entrance depth and navigation do not change.
function vestibule(f,a,k,y,z,leaf) {
  const mid=(a+k)/2;
  const fixture=(u,p,b,w,d,h,m)=>B(u-w*.5,y+p,z+b,u+w*.5,y+p+d,z+b+h,m);
  if(f==='564'){
    // Enamel buckets, stems and the florist's worktop on the back return.
    fixture(mid,1.1,.02,k-a-.117,.509,.856,green);
    fixture(mid,1.057,.876,k-a-.088,.573,.055,cream);
    for(const [j,shade]of [cream,ochre,velvet].entries()){
      const u=mid+(j-1)*.283;
      rod(v(u,y+1.258,z+.931),v(u,y+1.258,z+1.226),.077,zinc,8,.105);
      for(let i=0;i<4;i++){
        const p=v(u+(i-1.5)*.071,y+1.207+(i%2)*.093,z+1.436+.083*((i+2*j)%3));
        rod(v(u,y+1.258,z+1.21),p,.009,green,5);
        rod(p,v(p.x,p.y+.082,p.z+.017),.059,i===1?milk:shade,7,.037);
      }
    }
    fixture(mid,1.461,1.912,k-a-.142,.093,.047,brass);
    fixture(mid,1.465,1.894,k-a-.238,.066,.021,daylight);
  }else if(f==='562'){
    fixture(mid,1.199,.02,k-a-.161,.435,1.963,tin);
    for(const [s,side]of [[-1,gunmetal],[1,milk]]){
      const u=mid+s*.243;
      fixture(u,1.171,.233,.452,.051,1.602,side);
      fixture(u,1.166,.361,.401,.017,1.339,slate);
      for(let i=0;i<4;i++){
        const h=.445+.303*i;
        fixture(u,1.132,h,.414,.066,.024,cream);
        for(let j=0;j<3;j++)fixture(u+.115*(j-1),1.146,h+.024,.092,.04,.166+.021*i,[cream,ochre,green][(i+j)%3]);
      }
      fixture(mid+s*.046,1.092,.835,.02,.066,.497,zinc);
    }
  }else if(f==='578'||f==='10'){
    // Deep racks and two different sets of hanging garments.
    const long=f==='578';
    for(const u of [a+.114,k-.114]) fixture(u,1.201,.013,.034,.077,1.843,iron);
    fixture(mid,1.187,1.797,k-a-.157,.096,.046,brass);
    const fabrics=long?[green,ochre,velvet,iron]:[oak,soot,cream];
    fabrics.forEach((m,i)=>{
      const u=a+.148+(i+.5)*(k-a-.296)/fabrics.length;
      const p=y+1.231,h=z+1.698;
      rod(v(u,p,h),v(u,p,h+.124),.009,zinc,5);
      for(const s of [-1,1])rod(v(u,p,h),v(u+s*.122,p,h-.094),.014,oak,5);
      fixture(u,1.065,long?.441+i*.096:.836-i*.067,.198,.344,long?1.173-i*.096:.778+i*.067,m);
      fixture(u-.028,1.058,1.064,.012,.018,.541,brass);
    });
  }else{
    const left=['2','6','8','562A','586','594R','568','149','576'].includes(f);
    const double=k-a>1.52;
    const finish=f==='4'?ochre:f==='6'?redOak:f==='8'?oak:f==='2'?gunmetal:leaf;
    const rail=f==='141'||f==='586'?brass:iron;
    const l=a+.105,r=k-.105;
    fixture(mid,1.529,.007,k-a-.201,.104,2.006,finish);
    for(const u of [l,r]) fixture(u,1.478,.008,.067,.141,2.051,rail);
    fixture(mid,1.467,1.991,r-l+.115,.161,.073,rail);
    for(let j=0;j<=(double?1:0);j++){
      const s=double?j===0:left;
      const u=double?l+(r-l)*(.25+j*.5):mid, w=(r-l)/(double?2:1);
      const sill=f==='4'?.835:f==='6'?1.182:f==='8'?.531:f==='2'?1.376:left?.975:.736;
      fixture(u,1.512,sill,w-.166,.035,1.87-sill,brass);
      fixture(u,1.496,sill+.037,w-.231,.024,1.789-sill,f==='562A'?milk:night);
      if(f==='6'||f==='562A'||double)fixture(u,1.483,sill+.032,.028,.031,1.791-sill,finish);
      if(f==='4'||f==='8')for(let i=1;i<4;i++)fixture(u,1.477,sill+i*(1.874-sill)/4,w-.183,.027,.026,finish);
      fixture(u,1.501,.139,w-.131,.036,.158,rail);
      const grip=u+(s?1:-1)*(w*.5-.117);
      fixture(grip,1.434,.858,.032,.06,.258,brass);
      for(const t of [.868,1.094])fixture(grip,1.456,t,.024,.084,.024,brass);
    }
  }
}

export function pass(l, r, z, t, f, siding, leaf, head = null) {
  const e = rowDoors[f];
  const { u: x, d, w, n, rise, tread, pad, half, z: b } = e;
  const a = x - w / 2,
    k = x + w / 2;
  const cap = head || b + 2.557;
  panel(l, a, 0, z, t, siding);
  panel(k, r, 0, z, t, siding);
  panel(a, k, 0, z, b, siding);
  panel(a, k, 0, cap, t, siding);
  // Lift the floor clear of the continuous pavers and mortar joints.
  chamber(a, k, b + .007, cap, -0.003, d + 1.645, slate, redOak, stucco, cream);
  for (const q of [a - 0.046, k + 0.046]) B(q - 0.049, -0.062, b, q + 0.047, d + 0.052, cap + 0.072, leaf);
  B(a - 0.112, -0.097, cap - .009, k + 0.116, 0.124, cap + 0.115, leaf);
  B(a - 0.027, -0.071, b - 0.069, k + 0.028, d + 0.029, b + .012, cast);
  const shortLight = f === '141';
  if(f==='594R'){
    // In the gallery's frontage photograph the horizontal 594 is on a
    // red solid leaf. Only the upper light opens onto the inner vestibule.
    const rail=b+2.004;
    B(a,d-.054,b+.013,k,d+.031,rail,leaf);
    panel(a+.032,k-.032,d,rail,cap-.027,glass);
    B(a,d-.078,rail-.029,k,d+.057,rail+.049,redOak);
    for(const q of [a+.003,k-.051])B(q,d-.086,b+.009,q+.048,d+.034,cap,redOak);
    B(x-.049,d-.07,b+1.422,x+.411,d-.051,b+1.65,milk);
    letters('594',x+.181,d-.081,b+1.537,.396,.171,leaf,1,.009);
    B(x+.074,d-.072,b+1.198,x+.128,d-.049,b+1.333,zinc);
    for(const z of [b+.811,b+.916,b+1.041])
      rod(v(a+.19,d-.051,z),v(a+.19,d-.119,z),.036,brass,8,.023);
    B(a-.015,d-.089,b-.038,k+.012,d+.073,b+.025,tin);
  }else springDoor(a,k,d,b+.008,cap,leaf,f==='W'||shortLight?'':f,w>1.5);
  if (shortLight) {
    // The three-step landing leaves a narrow transom. Fix the address to
    // the front of the top rail, clear of its overlap with the head trim.
    const rail = Math.min(b + .008 + 2.197, cap - .208);
    B(x-.263,d-.104,rail-.154,x+.263,d-.057,rail+.049,green);
    panel(x-.245,x+.245,d-.108,rail-.141,rail+.037,brass);
    panel(x-.234,x+.234,d-.111,rail-.13,rail+.026,green);
    letters(f,x,d-.129,rail-.054,.382,.119,milk,0,.013);
  }
  // A visible inner door, trimmed wainscot, and ceiling fixture.
  if (f === '588') {
    // A short stair return behind the closed outer leaf. Layout inferred.
    for (let i = 0; i < 4; i++) {
      const p = d + .397 + i * .276, h = b + .163 * (i + 1);
      B(a, p, b, k, p + .276, h, cast);
      B(a, p - .016, h - .026, k, p + .266, h + .006, oak);
    }
    B(a, d + 1.5, b, k, d + 1.645, b + .658, oak);
    rod(v(a+.082,d+.414,b+1.012), v(a+.082,d+1.622,b+1.731),.027,brass,7);
    for (const p of [.445,1.486]) B(a,d+p,b+.947+.595*(p-.414),a+.102,d+p+.023,b+1.021+.595*(p-.414),iron);
    B(k-.045,d+.026,b,k,d+.397,b+.162,redOak);
    B(k-.048,d+.437,b+1.262,k,d+.576,b+1.655,daylight);
  } else {
    vestibule(f,a,k,d,b,leaf);
  }
  if (f === '586' || f === '141') {
    B(a,d-.092,b,k,d+.048,b+.028,brass);
    B(k-.209,d+.022,b+.917,k-.089,d+.048,b+1.218,brass);
    if (f === '586') {
      B(a,d+.041,b,a+.043,d+1.56,b+.138,redOak);
      B(k-.046,d+.021,b,k,d+1.56,b+.138,redOak);
      B(x-.149,d+.455,cap-.037,x+.154,d+.858,cap,gunmetal);
      B(k+.013,-.107,b+1.159,k+.158,-.052,b+1.424,gunmetal);
      panel(k+.028,k+.145,-.111,b+1.299,b+1.391,daylight);
      for(const p of [.049,.092,.132]) panel(k+p-.014,k+p+.014,-.112,b+1.21,b+1.244,zinc);
    } else {
      for(const q of [a-.013,k+.013]) B(q-.016,-.081,b,q+.016,d-.023,cap,ochre);
      B(a-.044,-.083,cap-.029,k+.043,d,cap+.018,ochre);
      B(k-.197,d-.092,b+.861,k-.126,d-.032,b+.969,brass);
    }
  }
  B(x - 0.112, d + 0.496, cap - 0.083, x + 0.117, d + 0.813, cap - 0.009, daylight);
  if (!n) return;
  const high = b + 0.879;
  for (let j = 0; j < n; j++) {
    const y = -pad - j * tread,
      h = b - j * rise;
    B(x - half, y, 0.094, x + half, j === 0 ? d + 0.041 : y + tread, h - 0.042, f==='594R'?redOak:cast);
    B(x - half - (f==='594R'?.004:.006), y - (f==='594R'?.001:.021), h - 0.042, x + half + (f==='594R'?.004:.006), j === 0 ? d + 0.041 : y + tread, h, limestone);
    if(f==='594R'){
      for(let m=1;m<7;m++){
        const q=x-half+m*2*half/7;
        panel(q-.004,q+.004,y-.003,h-rise+.004,h-.043,cream);
      }
      continue;
    }
    for (const s of [-1, 1]) {
      const q = x + (half - 0.04) * s;
      if (n === 2 && j === 1) continue;
      pole(q, y + 0.067, h, h + 0.895, 0.021, iron, 6);
      if (n === 2) continue;
      if (j) rod(v(q, y + 0.067, high - j * rise), v(q, y + 0.067 + tread, high - (j - 1) * rise), 0.028, iron, 6);
      else rod(v(q, y + 0.067, high), v(q, 0.009, high), 0.028, iron, 6);
    }
  }
}
// One opening may contain a multi-light ribbon or a single double-hung
// sash. Keep the reveals cut to the actual profile of a segmental head.
export function light(l, r, z, t, sillZ, head, m, frame, fit, run = 0, panes = 1, gap = 0.231) {
  const p = (r - l) * gap,
    u = l + p,
    vv = r - p,
    x = (u + vv) / 2;
  panel(l, u, 0, z, t, m);
  panel(vv, r, 0, z, t, m);
  panel(u, vv, 0, z, sillZ, m);
  const top = head + run;
  if (run) {
    curved(u, vv, head, run, -0.118, 0.001, 0.151, fit === 'tall' ? ochre : m, m, 11);
    panel(u, vv, 0, top + 0.194, t, m);
    for (let j = 0; j < 11; j++) {
      const at = (k, b) => v(u + (vv - u) * k, 0.126, head + (b ? run * 4 * k * (1 - k) : 0));
      const a = j / 11,
        b = (j + 1) / 11;
      quad(at(a, 0), at(b, 0), at(b, 1), at(a, 1), windowGlass);
    }
  } else {
    panel(u, vv, 0, head, t, m);
    mould(u - 0.088, vv + 0.088, -0.115, 0.042, head, head + 0.145, frame === iron ? zinc : cast);
  }
  chamber(u, vv, sillZ, top, 0, 1.456, oak, fit === 'warm' ? ochre : night, stucco, cream);
  panel(u, vv, 0.126, sillZ, head, windowGlass);
  surround(u + 0.018, vv - 0.018, sillZ + 0.019, head - 0.027, 0.055, 0.155, frame, 0.042);
  const h = head - sillZ;
  for (let j = 1; j < panes; j++) {
    const q = u + ((vv - u) * j) / panes;
    mould(q - 0.028, q + 0.028, 0.039, 0.157, sillZ, head, frame);
  }
  const transom = fit === 'tall' ? 0.741 : fit === 'shade' ? 0.655 : 0.492;
  mould(u, vv, 0.034, 0.165, sillZ + h * transom - 0.027, sillZ + h * transom + 0.024, frame);
  sill(u, vv, sillZ, fit === 'tall' ? ochre : cast, 0.171);
  if (fit === 'shade') {
    for (let j = 0; j < 7; j++)
      B(u + 0.011, 0.236, head - j * 0.076 - 0.054, vv - 0.008, 0.267, head - j * 0.076, cream);
  } else if (fit === 'warm' || fit === 'tall') {
    for (const q of [u + 0.024, vv - 0.195]) {
      B(q, 0.294, sillZ + 0.091, q + 0.166, 0.36, head, fit === 'warm' ? cream : velvet);
      for (let j = 0; j < 3; j++)
        B(q + j * 0.051, 0.273, sillZ + 0.132, q + j * 0.051 + 0.026, 0.301, head, fit === 'warm' ? milk : soot);
    }
    B(x - 0.179, 0.616, sillZ + 0.285, x + 0.184, 0.959, sillZ + 0.346, redOak);
    pole(x, 0.782, sillZ + 0.341, sillZ + 0.621, 0.026, brass, 5);
    rod(v(x, 0.782, sillZ + 0.547), v(x, 0.782, sillZ + 0.769), 0.135, daylight, 8, 0.08);
  } else if (fit === 'box') {
    B(x - 0.284, -0.174, sillZ, x + 0.284, 0.133, sillZ + 0.342, milk);
    for (let j = 0; j < 6; j++)
      panel(x - 0.237, x + 0.113, -0.181, sillZ + 0.051 + j * 0.045, sillZ + 0.077 + j * 0.045, zinc);
    B(x + 0.161, -0.185, sillZ + 0.058, x + 0.241, -0.172, sillZ + 0.231, iron);
  } else if (fit === 'office') {
    B(u + 0.062, 0.616, sillZ + 0.018, vv - 0.064, 1.115, sillZ + 0.086, oak);
    B(x - 0.244, 0.833, sillZ + 0.223, x + 0.253, 0.901, sillZ + 0.57, black);
    B(x - 0.016, 0.845, sillZ + 0.081, x + 0.016, 0.872, sillZ + 0.228, zinc);
  }
}
// A shop window above a solid kickboard, with an independently divided
// fanlight. Furniture is chosen by the individual tenant module.
export function display(l, r, t, s, frame, base, divs, transom, depth = 2.86, colour = stucco, bevel = 0) {
  const a = l + 0.118,
    b = r - 0.118,
    y = 0.104;
  B(l, -0.031, 0.077, a, 0.127, t, base);
  B(b, -0.031, 0.077, r, 0.127, t, base);
  B(a, -0.018, 0.104, b, 0.121, s, base);
  if(!bevel)chamber(a, b, s, t, -0.003, depth, oak, colour, colour, white);
  else {
    // The 594 doorway cuts diagonally across the west and south rooms.
    // Splay both shop returns away from its actual full-depth vestibule.
    const x=a+Math.max(0,bevel),u=b+Math.min(0,bevel);
    panel(x,u,depth,s,t,colour);
    const floor=[v(a,-.003,s),v(b,-.003,s),v(u,depth,s),v(x,depth,s)];
    const top=[v(a,-.003,t),v(b,-.003,t),v(u,depth,t),v(x,depth,t)];
    quad(...floor,oak);
    quad(...top.slice().reverse(),white);
    for(const [j,k]of [[0,3],[2,1]])quad(floor[j],floor[k],top[k],top[j],colour);
  }
  panel(a, b, y, s, t, glass);
  surround(a + 0.022, b - 0.022, s + 0.029, t - 0.028, -0.013, 0.161, frame, 0.058);
  B(l + 0.03, -0.131, s - 0.082, r - 0.03, 0.179, s + 0.022, frame);
  for (let j = 1; j < divs; j++) {
    const x = a + ((b - a) * j) / divs;
    mould(x - 0.027, x + 0.027, -0.016, 0.151, s, t, frame);
  }
  if (transom) mould(a, b, -0.042, 0.165, transom, transom + 0.068, frame);
  B(a + 0.211 + Math.max(0,bevel)*.66, 1.127, t - 0.065, b - 0.211 + Math.min(0,bevel)*.66, 1.261, t - 0.003, daylight);
}
// Three straight glazed faces share an open floor. The backs of the bay
// do not cross the angled return panes.
export function bay(l, r, b, t, skin, frame, y, tall = false) {
  const inset = (r - l) * 0.224,
    path = [
      [l, 0],
      [l + inset, -y],
      [r - inset, -y],
      [r, 0],
    ];
  const z = b + (t - b) * 0.212,
    cap = t - (tall ? 0.472 : 0.526);
  chamber(l, r, z, cap, 0, 1.354, oak, night, stucco, cream);
  for (let i = 0; i < 3; i++)
    section(v(...path[i]), v(...path[i + 1]), (w) => {
      const a = i === 1 ? 0.119 : 0.093;
      B(0, -0.001, b, w, 0.046, z, skin);
      B(0, -0.003, cap, w, 0.079, t, skin);
      for (const x of [0, w - a]) B(x, -0.009, z, x + a, 0.158, cap, skin);
      panel(a, w - a, 0.091, z, cap, windowGlass);
      surround(a, w - a, z + 0.019, cap - 0.011, -0.04, 0.109, frame, 0.041);
      B(a, -0.016, z + (cap - z) * 0.52, w - a, 0.163, z + (cap - z) * 0.52 + 0.055, frame);
      if (tall) curved(a, w - a, cap, 0.123, -0.084, 0, 0.099, skin, cast, 9);
      else mould(a - 0.069, w - a + 0.067, -0.093, 0.068, cap, cap + 0.136, cast);
      B(-0.038, -0.106, z - 0.079, w + 0.047, 0.093, z, limestone);
      B(-0.069, -0.113, t - 0.153, w + 0.063, 0.147, t - 0.068, frame);
    });
  for (const [h, down, m] of [
    [z, false, oak],
    [cap, true, cream],
    [t, false, felt],
    [b, true, skin],
  ]) {
    const pts = path.map(([x, y]) => v(x, y, h));
    if (down) pts.reverse();
    quad(...pts, m);
  }
  B(l + 0.112, 0.309, z + 0.06, l + 0.512, 0.373, cap, cream);
  B(r - 0.462, 0.269, z + 0.121, r - 0.051, 0.358, cap, cream);
  const x = (l + r) / 2;
  B(x - 0.311, 0.631, z + 0.042, x + 0.342, 0.938, z + 0.266, redOak);
  pole(x, 0.767, z + 0.265, z + 0.625, 0.028, brass, 6);
  rod(v(x, 0.767, z + 0.591), v(x, 0.767, z + 0.782), 0.151, daylight, 7, 0.092);
}
// A framed attic light is cut through the gable, with no solid triangular
// backing between the sash and the street.
export function gable(l, r, z, rise, run, m, frame, arched = false) {
  const x = (l + r) / 2,
    half = (r - l) * 0.5,
    c = 0.308 * half,
    cap = z + rise * (1 - c / half);
  const lt = v(l, 0, z),
    rt = v(r, 0, z),
    hi = v(x, 0, z + rise);
  const tl = v(x - c, 0, cap),
    tr = v(x + c, 0, cap);
  quad(lt, v(x - c, 0, z), tl, tl, m);
  quad(v(x + c, 0, z), rt, tr, tr, m);
  quad(tl, tr, hi, hi, m);
  light(
    x - c,
    x + c,
    z,
    cap,
    z + 0.134,
    cap - (arched ? 0.486 : 0.233),
    m,
    frame,
    'warm',
    arched ? 0.235 : 0,
    1,
    0.173,
  );
  const a = v(l - 0.119, -0.268, z - 0.083),
    b = v(x, -0.268, z + rise + 0.151),
    q = v(r + 0.119, -0.268, z - 0.083);
  const d = v(0, run + 0.268, 0);
  for (const [p, t] of [
    [a, b],
    [b, q],
  ]) {
    const back = v(0, 0, -0.141);
    quad(p, t, t.add(d), p.add(d), felt);
    quad(p.add(back), t.add(back), t, p, frame);
    quad(t.add(back), p.add(back), p.add(back).add(d), t.add(back).add(d), frame);
    rod(p, t, 0.044, zinc, 6);
    rod(p.add(back), t.add(back), 0.03, frame, 5);
  }
  const rear = v(0, run, 0);
  quad(lt.add(rear), hi.add(rear), rt.add(rear), rt.add(rear), m);
}
