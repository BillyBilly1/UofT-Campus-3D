// North Toronto Subdivision. The single-lane maintenance bridge has its
// own deck, separated from the three railways by an open slot of daylight.
import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  quad,
  tri,
  span,
  place,
  rod,
  group,
  panel,
  face,
  perimeter,
  ink,
  iron,
  zinc,
  pewter,
  brass,
  chalk,
  concrete,
  cream,
  lamp,
  red,
  label,
  emitter,
  ash,
  lead,
  pair,
  plate,
} from '../buildings/axis-north/fabric.js';
import { hydro, median } from './plan.js';
import { howlandBridge } from '../../../simulation/spadina.js';

const steel = new M(0x4d5150, 0.485),
  oxide = new M(0x6d4532, 0.32),
  dark = new M(0x383634, 0.36),
  lightRust = new M(0x916042, 0.354),
  timber = new M(0x48372f, 0.0218),
  stone = new M(0x777468, 0.0214),
  shale = new M(0x746c60, 0.0213),
  dirt = new M(0x786755, 0.0217),
  herbs = new M(0x676e3d, 0.0217),
  cement = new M(0xa79f8d, 0.0214),
  caution = new M(0xf2be18, 0.32),
  alloy = new M(0x989682, 0.52);
const centre = 124.335,
  west = 113.58,
  east = 135.04;
const tracks = [1642.03, 1646.21, 1650.18];
function ballast(a, b, side) {
  // An open surface only where it meets the fill. Slope extends to the
  // actual rail fence instead of ending at the edge of the bridge deck.
  const profile = [
    [1625, 0.12, herbs],
    [1629, 3.32, dirt],
    [1632, 5.35, shale],
    [1636.66, 5.35, dirt],
    [1639.4, 5.465, shale],
    [1652.68, 5.465, dirt],
    [1654.93, 3.35, herbs],
    [1658.2, 0.12],
  ];
  for (let j = 0; j < profile.length - 1; j++) {
    const [l, z, m] = profile[j],
      [r, h] = profile[j + 1];
    quad(v(a, l, z), v(b, l, z), v(b, r, h), v(a, r, h), m);
    if (side) {
      const x = side === 1 ? a + 0.23 : b - 0.23;
      quad(v(x, l, 0), v(x, r, 0), v(x, r, h), v(x, l, z), stone);
    }
  }
  for (const y of [1625.3, 1657.74]) {
    for (let x = a; x < b; x += 3.61) B(x - 0.033, y - 0.034, 0.25, x + 0.033, y + 0.034, 1.976, zinc);
    for (const z of [0.68, 1.29, 1.94]) B(a, y, z, b, y + 0.036, z + 0.04, iron);
  }
}
function trackbed(a, b, near) {
  for (const y of tracks) {
    for (let x = centre + Math.ceil((a - centre) / 0.63) * 0.63; x < b; x += 0.63) {
      // Ballast covers the lower half of each tie. Keep the exposed
      // heads on the span and use only the exposed upper web in the cut.
      face(v(x - 0.111, y - 1.306, 5.581), X.scale(0.222), Y.scale(2.612), timber);
      if (near) {
        panel(x - 0.111, x + 0.111, y - 1.306, 5.462, 5.581, oxide);
        face(v(x - 0.111, y - 1.306, 5.462), Y.scale(2.612), Z.scale(0.119), dark);
        face(v(x + 0.111, y + 1.306, 5.462), Y.scale(-2.612), Z.scale(0.119), dark);
      }
    }
    for (const s of pair) {
      const t = y + s * 0.755;
      B(a, t - 0.081, 5.565, b, t + 0.081, 5.61, lightRust);
      B(a, t - 0.022, 5.61, b, t + 0.022, 5.718, oxide);
      B(a, t - 0.0375, 5.717, b, t + 0.0375, 5.771, pewter);
      if (near) {
        B(a + 3.5, t - s * 0.161 - 0.033, 5.56, b - 3.5, t - s * 0.161 + 0.033, 5.74, oxide);
        for (const x of [110.7, 137.69]) {
          B(x - 0.23, t - 0.059, 5.637, x + 0.23, t + 0.059, 5.697, steel);
          for (const d of pair)
            B(x + d * 0.134, t - 0.068, 5.651, x + d * 0.134 + 0.03, t + 0.068, 5.679, iron);
        }
      }
    }
  }
}
function spans() {
  group('史巴丹拿路铁路桥与养护桥 · Spadina Road / North Toronto Subdivision');
  // Local steelwork sits above the two clear sidewalks, with a centre
  // island between carriageways. The street surface continues underneath.
  for (const s of pair) {
    const x = s < 0 ? west : east;
    place(v(x, 1642.13), Y.scale(-s), () => {
      B(-10.77, 0, 0.1, 10.77, 0.74, 5.344, cement);
      B(-11.27, -0.12, 0.064, 11.27, 0.77, 0.66, stone);
      B(-10.78, -0.18, 3.74, 10.78, 0.69, 4.041, ash);
      B(-10.78, -0.112, 3.48, 10.78, 0.46, 3.725, concrete);
      for (let j = 0; j <= 10; j++) {
        const t = -10.25 + j * 2.05;
        B(t - 0.019, -0.018, 0.673, t + 0.019, 0.034, 3.483, stone);
        for (let h of [1.08, 2.628]) panel(t + 0.127, t + 0.169, -0.026, h, h + 0.046, stone);
      }
      for (const q of pair) {
        const a = q * 10.77,
          b = q * 16.98;
        quad(v(a, 0, 0.13), v(b, 0, 0.13), v(b, 0, 0.734), v(a, 0, 5.43), cement);
        quad(v(a, 0, 5.43), v(b, 0, 0.734), v(b, 0.685, 0.734), v(a, 0.685, 5.43), stone);
        B(Math.min(a, b), -0.092, 0.095, Math.max(a, b), 0.36, 0.6, stone);
      }
    });
  }
  const [[l, a], [r], [, b]] = median;
  B(l, a, 0.012, r, b, 0.308, cement);
  for (const j of [1626.36, 1657.43]) {
    B(l + 0.043, j - 0.054, 0.304, r - 0.043, j + 0.054, 0.84, ink);
    for (let i = 0; i < 3; i++)
      B(l + 0.061, j - 0.059, 0.34 + i * 0.175, r - 0.061, j + 0.059, 0.413 + i * 0.175, caution);
    B(centre - 0.031, j - 0.03, 0.81, centre + 0.031, j + 0.03, 1.625, iron);
    B(centre - 0.197, j - 0.037, 1.113, centre + 0.197, j + 0.037, 1.63, chalk);
    for (const t of pair)
      place(v(centre, j - 0.043 * t), X.scale(t), () => {
        rod(v(-0.102, 0, 1.54), v(0.115, 0, 1.224), 0.033, ink, 4);
        tri(v(0.133, -0.009, 1.18), v(0.124, -0.009, 1.349), v(-0.014, -0.009, 1.264), ink);
      });
  }
  for (const y of [1632.28, 1636.36, 1639.71, 1642.66, 1646.19, 1649.55, 1652.28]) {
    const x = centre;
    B(x - 0.278, y - 0.43, 0.302, x + 0.278, y + 0.43, 0.797, stone);
    B(x - 0.219, y - 0.33, 0.794, x + 0.219, y + 0.33, 0.979, oxide);
    B(x - 0.128, y - 0.206, 0.978, x + 0.128, y + 0.206, 3.927, steel);
    for (const s of pair) {
      B(x - 0.203, y + s * 0.216 - 0.031, 0.963, x + 0.203, y + s * 0.216 + 0.031, 3.941, dark);
      rod(v(x, y, 3.198), v(x + s * 0.936, y, 4.095), 0.086, iron, 5);
    }
    B(x - 0.43, y - 0.39, 3.927, x + 0.43, y + 0.39, 4.109, dark);
  }
  for (const [y, t, roof] of [
    [1631.97, 1636.7, 5.35],
    [1639.39, 1652.66, 5.465],
  ]) {
    B(west - 0.27, y, 4.89, east + 0.27, t, roof, roof === 5.35 ? ash : shale);
    for (let j = y + 0.13; j < t; j += 1.17) {
      B(west, j - 0.041, 4.13, east, j + 0.041, 4.91, dark);
      B(west, j - 0.16, 4.071, east, j + 0.16, 4.16, steel);
      B(west, j - 0.154, 4.782, east, j + 0.154, 4.894, oxide);
      for (const x of [116.08, 121.74, 126.88, 132.55])
        B(x - 0.09, j - 0.14, 4.14, x + 0.09, j + 0.14, 4.78, steel);
    }
    for (const x of [115.036, 119.25, 129.34, 133.61]) {
      B(x - 0.071, y, 4.262, x + 0.071, t, 4.86, iron);
      for (let j = y + 2; j < t - 0.57; j += 4.71) {
        B(x - 0.263, j - 0.592, 4.106, x + 0.263, j + 0.592, 4.213, iron);
        B(x - 0.168, j - 0.512, 4.047, x + 0.168, j + 0.512, 4.107, lamp);
      }
    }
    for (const s of pair) {
      const x = s < 0 ? west - 0.406 : east + 0.406;
      place(v(x, s < 0 ? y : t), X.scale(-s), () => {
        const w = east - west + 0.812,
          roofline = roof + 0.28;
        B(0, -0.126, 4.064, w, 0.155, roofline, oxide);
        B(-0.045, -0.19, 4.039, w + 0.045, 0.198, 4.154, dark);
        B(-0.045, -0.214, roofline - 0.128, w + 0.045, 0.197, roofline + 0.027, steel);
        for (let j = 0; j <= 18; j++) {
          const a = (w * j) / 18;
          B(a - 0.037, -0.229, 4.154, a + 0.037, -0.128, roofline - 0.128, steel);
          B(a - 0.114, -0.153, 4.155, a + 0.114, -0.127, roofline - 0.139, lightRust);
          for (const z of [4.256, 4.672, 5.155, roofline - 0.205])
            panel(a + 0.053, a + 0.093, -0.157, z, z + 0.046, dark);
          if (j % 2 === 0) B(a - 0.036, -0.04, roofline, a + 0.036, 0.038, roofline + 1.09, iron);
        }
        for (const z of [roofline + 0.323, roofline + 0.658, roofline + 1.078])
          B(0, -0.025, z, w, 0.025, z + 0.041, zinc);
        if ((y === 1631.97 && s === -1) || (t === 1652.66 && s === 1)) {
          // 4.0 m signed height. Use vector strokes for the decimal and
          // both opposing clearance arrows on a separate warning board.
          const cx = w * 0.692,
            z = 4.879;
          B(cx - 0.695, -0.284, z - 0.41, cx + 0.695, -0.227, z + 0.41, ink);
          panel(cx - 0.658, cx + 0.658, -0.29, z - 0.376, z + 0.376, caution);
          label('4 0 M', cx, -0.3, z - 0.12, 1, 0.263, ink);
          panel(cx - 0.247, cx - 0.194, -0.31, z - 0.115, z - 0.066, ink);
          for (const q of pair)
            tri(
              v(cx, -0.302, z + q * 0.162),
              v(cx - 0.106, -0.302, z + q * 0.31),
              v(cx + 0.106, -0.302, z + q * 0.31),
              ink,
            );
        }
      });
    }
  }
  for (const x of [115.22, 133.3])
    for (const y of [1634.2, 1642.4, 1650.71]) emitter(v(x, y, 3.871), 5.72, 25, 0xffe9bf, 2);
}
function spadinaLine() {
  group('史巴丹拿路桥下光影装置 · Spadina Line / solar index');
  place(v(west, 1642.83), Y, () => {
    B(-1.25, -0.126, 0.778, 1.25, 0.01, 2.548, dark);
    B(-1.18, -0.191, 0.857, 1.18, -0.12, 2.476, alloy);
    B(-0.856, -0.199, 1.029, 0.856, -0.193, 2.236, pewter);
    for (const q of pair)
      for (let j = 0; j < 6; j++)
        rod(v(1.053 * q, -0.19, 1.045 + j * 0.247), v(1.053 * q, -0.228, 1.045 + j * 0.247), 0.035, iron, 6);
    const words = ['COAL', 'CHESTNUT', 'SCHEDULE', 'WHISTLE', 'STEAM'];
    for (let j = 0; j < words.length; j++) label(words[j], 0, -0.207, 2.017 - j * 0.213, 1.278, 0.127, ink);
    B(-0.69, -0.152, 2.688, 0.69, 0.013, 3.137, dark);
    label('12 00', 0, -0.16, 2.777, 0.869, 0.232, red);
    for (const h of [2.845, 2.946]) panel(-0.016, 0.016, -0.165, h, h + 0.03, red);
    for (const y of [3.25, 4.54, 6.038]) B(y, -3.112, 0.141, y + 0.064, -0.039, 0.161, brass);
  });
}
function utilityYard() {
  group('麦克弗森大道南侧电力场 · Macpherson hydro corridor');
  // Railside work compound, service surface and a through transmission line.
  plate(hydro, 0.167, stone);
  perimeter(hydro, (w) => {
    for (let u = 0; u < w; u += 2.71) B(u - 0.038, -0.039, 0.149, u + 0.038, 0.039, 2.17, zinc);
    for (const z of [0.38, 1.94, 2.14]) B(0, -0.021, z, w, 0.021, z + 0.042, steel);
    for (let u = 0.14; u < w; u += 0.91) {
      const right = Math.min(w, u + 0.81);
      rod(v(u, 0, 0.315), v(right, 0, 1.944), 0.012, iron, 3);
      rod(v(right, 0, 0.315), v(u, 0, 1.944), 0.012, iron, 3);
    }
  });
  for (const x of [138.92, 142.295, 145.57]) {
    B(x, 1662.8, 0.16, x + 1.96, 1666.51, 2.26, zinc);
    for (let j = 0; j < 9; j++) B(x + j * 0.218, 1662.695, 0.68, x + 0.064 + j * 0.218, 1662.87, 1.897, steel);
    for (let j = 0; j < 3; j++) {
      const t = x + 0.38 + j * 0.601;
      rod(v(t, 1665.17, 2.24), v(t, 1665.17, 3.043), 0.066, lead, 6);
      for (let k = 0; k < 4; k++)
        rod(v(t, 1665.17, 2.363 + k * 0.155), v(t, 1665.17, 2.425 + k * 0.155), 0.134, cream, 6);
    }
  }
  // The four surveyed tower sites share the wire geometry with the
  // parking courts, not the plant storage bins east of the bridge.
  B(160.61, 1658.5, 0.091, 248.58, 1679.26, 0.158, dirt);
  for (let j = 0; j < 8; j++) {
    const a = 163.84 + j * 5.07;
    B(a, 1659.16, 0.16, a + 3.76, 1661.42, 0.61, ash);
    for (let i = 0; i < 4; i++)
      B(
        a + 0.073,
        1659.26 + i * 0.544,
        0.61,
        a + 3.68,
        1659.688 + i * 0.544,
        1.183,
        i < 2 ? concrete : cement,
      );
  }
  for (let i = 0; i < 10; i++)
    rod(v(188.32, 1670 + 0.58 * i, 0.421), v(202.6, 1670 + 0.58 * i, 0.421), 0.268, i % 3 ? steel : oxide, 8);
  // West parking and its connection to the court beyond Kendal are
  // modelled together in macpherson-west.js.

}
// Street and island edges are from EOR 7358 and walks 11819/11820.
// The 2025 ortho shows the service deck separate from the tracks. Pier
// detailing and clear height are estimates tied to the adjacent railway.
function howlandSpan() {
  group('霍兰大道铁路桥与分隔岛 · Howland / North Toronto Subdivision');
  const l=-290.89, r=-270.16;
  trackbed(l,r,false);
  const turn=(a,b,i)=>v(a[i]+b,a[0],0);
  for(let j=1;j<howlandBridge.length;j++){
    const a=howlandBridge[j-1], b=howlandBridge[j];
    // Only the two exterior edges have footways. The narrow island
    // gets its own kerb walls instead of an asphalt deck underneath.
    const point=(q,i,d,z)=>turn(q,d,i).add(Z.scale(z));
    const panel=(lo,hi,mat)=>{
      const p=(q,f)=>point(q,...f(q));
      quad(p(a,lo),p(a,hi),p(b,hi),p(b,lo),mat);
    };
    const edge=(i,d,z)=>()=>[i,d,z];
    for(const s of pair){
      const i=s<0?1:4;
      const curb=edge(i,0,.145),back=q=>[i,s*q[5],.145];
      if(s<0) panel(back,curb,concrete);
      else panel(curb,back,concrete);
      const low=edge(i,0,.002);
      if(s<0)panel(curb,low,stone);
      else panel(low,curb,stone);
      panel(edge(i,Math.min(0,-s*.235),.004),
        edge(i,Math.max(0,-s*.235),.004),ash);
    }
    panel(edge(2,0,.002),edge(2,0,.278),stone);
    panel(edge(2,0,.278),edge(3,0,.278),cement);
    panel(edge(3,0,.278),edge(3,0,.002),stone);
  }
  for(const [y,s] of [[1626.35,-1],[1659.44,1]]){
    const row=howlandBridge[s<0?0:howlandBridge.length-1];
    const x=(row[2]+row[3])/2;
    const p=(q,z)=>v(x+q*(row[3]-row[2])/2,y,z);
    quad(p(s,.002),p(-s,.002),p(-s,.278),p(s,.278),stone);
    B(x-.33,y-s*.328,.278,x+.33,y-s*.328+.11,.713,ink);
    for(let h=.314;h<.699;h+=.155)
      B(x-.28,y-s*.328-.014,h,x+.28,y-s*.328+.124,h+.055,caution);
  }
  for(const x of [l,r]){
    const offset=x===l?-.38:.38;
    B(x-.158,1626.04,.08,x+.158,1658.11,4.052,cement);
    for(let y=1627.43;y<1658;y+=2.75)
      B(x-.17,y-.017,.151,x+.17,y+.017,3.971,stone);
    for(const [a,b,h] of [[1631.97,1636.70,5.35],[1639.39,1652.66,5.465]]){
      B(x-.21,a,3.943,x+.21,b,h,stone);
      B(x+offset-.052,a,3.783,x+offset+.052,b,4.077,dark);
    }
  }
  for(const [a,b,h] of [[1631.97,1636.70,5.35],[1639.39,1652.66,5.465]]){
    B(l,a,4.92,r,b,h,shale);
    for(let y=a+.16;y<b-.01;y+=1.35){
      B(l,y-.042,4.069,r,y+.042,4.927,steel);
      B(l,y-.151,4.01,r,y+.151,4.125,dark);
    }
    for(const y of [a,b]){
      B(l-.24,y-.082,4.008,r+.24,y+.082,h+.245,oxide);
      for(const z of [h+.222,h+.607,h+1.263])B(l,y-.036,z,r,y+.036,z+.051,zinc);
      for(let x=l;x<=r;x+=1.482)B(x-.029,y-.031,h+.098,x+.029,y+.031,h+1.31,iron);
    }
    const n=a<1638?2:5;
    for(let j=0;j<n;j++){
      const y=a+.38+(b-a-.76)*j/(n-1),x=-280.53;
      B(x-.423,y-.46,.278,x+.423,y+.46,.74,stone);
      B(x-.217,y-.224,.74,x+.217,y+.224,4.014,steel);
      B(x-.538,y-.377,3.887,x+.538,y+.377,4.069,dark);
      for(const s of pair)rod(v(x,y,3.12),v(x+s*.876,y,4.05),.081,iron,5);
    }
    for(const x of [l+2.52,r-2.52]){
      B(x-.122,(a+b)*.5-.353,4.004,x+.122,(a+b)*.5+.353,4.142,lamp);
    }
  }
}
export function railway() {
  for (const [i, [l, r]] of [
    [-1, 62],
    [62, west],
    [east, 191],
    [191, 259],
    [-66,-1],[-204,-66],[259,368],
    [-405,-290.89],[-270.16,-204],
  ].entries()) {
    group('北多伦多铁路路基 · CPKC trackbed ' + (i + 1));
    // Stay below the shared-packet threshold, including the long fences.
    const n=Math.ceil((r-l)/36);
    for(let k=0;k<n;k++) {
      const a=l+(r-l)*k/n, b=l+(r-l)*(k+1)/n;
      ballast(a,b,b===west?-1:a===east?1:0);
      trackbed(a,b,false);
    }
  }
  group('北多伦多铁路桥面 · CPKC span / two main lines and siding');
  trackbed(west, east, true);
  spans();
  spadinaLine();
  utilityYard();
  howlandSpan();
}

export { railway as previewSelection };
