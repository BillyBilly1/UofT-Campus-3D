// Business-specific fitouts. Keep aisles either side of an entry clear.
// Rear frames, raised plinths, freestanding fixtures, tiled counters and
// light sources are in the unit's own box, never applied to the outside pane.
import {
  B,
  v,
  quad,
  section,
  panel,
  pole,
  rod,
  letters,
  roundel,
  glass,
  cream,
  tin,
  cast,
  iron,
  zinc,
  oak,
  daylight,
  bronze,
} from './kit.js';
import { paint, chalk, limestone, gunmetal, brass, black, milk, redOak, mould } from './joinery.js';
import { desk, stool } from './lofts.js';
import {
  bevel,
  bottles,
  booth,
  showcase,
  bowls,
  orange,
  lemon,
  pink,
  ruby,
  deep,
  sea,
  prussian,
  kiwi,
  sage,
  grape,
} from './display.js';
const fabrics = [ruby, prussian, chalk, sea, orange, grape, black, brass],
  walnut = paint(0x643d2c, 0.0218);
function frameCircle(x, y, z, rad, d, material, n = 14, sy = 1) {
  const p = (q, r) => v(x + r * Math.cos((q * 2 * Math.PI) / n), y, z + sy * r * Math.sin((q * 2 * Math.PI) / n));
  for (let i = 0; i < n; i++) quad(p(i, rad), p(i + 1, rad), p(i + 1, rad - d), p(i, rad - d), material);
}
export function cycle(x, y, z, size, indoor) {
  const p = (dx, dz) => v(x + dx * size, y, z + dz * size);
  const frame = indoor ? tin : orange;
  for (let u of [-0.522, 0.522]) {
    if (indoor && u < 0) {
      rod(p(-0.529, 0.579), p(-0.623, 0.112), 0.047 * size, iron, 5);
    } else {
      frameCircle(x + u * size, y, z + 0.354 * size, size * 0.347, 0.047 * size, black, 18);
      const hub = p(u, 0.354);
      if (indoor) roundel(hub.x, y, hub.z, size * 0.301, zinc, 16);
      else
        for (let j = 0; j < 8; j++)
          rod(
            hub,
            p(u + 0.325 * Math.cos((j * Math.PI) / 4), 0.354 + 0.325 * Math.sin((j * Math.PI) / 4)),
            0.007 * size,
            tin,
            3,
          );
    }
    if (indoor)
      B(
        x + (u - 0.156) * size,
        y - 0.243 * size,
        z,
        x + (u + 0.176) * size,
        y + 0.254 * size,
        z + 0.056 * size,
        gunmetal,
      );
  }
  const a = p(-0.522, 0.354),
    b = p(0.522, 0.354),
    c = p(-0.176, 0.751),
    d = p(0.333, 0.754),
    t = p(-0.067, 0.331);
  for (let [u, v] of [
    [a, c],
    [a, t],
    [t, c],
    [c, d],
    [d, t],
    [p(0.281, 0.988), b],
    [c, p(-0.218, 0.927)],
    [p(0.281, 0.988), p(0.488, 1.043)],
  ])
    rod(u, v, 0.025 * size, frame, 5);
  roundel(t.x, y - 0.046, t.z, size * 0.094, black, 9);
  B(x - 0.339 * size, y - 0.094 * size, z + 0.896 * size, x - 0.071 * size, y + 0.096 * size, z + 0.953 * size, black);
  rod(
    v(x + 0.471 * size, y - 0.181, z + 1.033 * size),
    v(x + 0.471 * size, y + 0.181, z + 1.033 * size),
    0.022 * size,
    black,
    5,
  );
  rod(p(0.006, 0.203), p(-0.155, 0.457), 0.019 * size, iron, 4);
}
export function skinRack(l, r, y, z, palette, style) {
  const n = Math.max(1, Math.floor((r - l) / 0.614)),
    dx = (r - l) / n;
  for (let x of [l + 0.019, r - 0.016]) {
    pole(x, y, 0.159, z + 0.012, 0.023, tin, 5);
    B(x - 0.042, y - 0.22, 0.153, x + 0.047, y + 0.219, 0.211, zinc);
  }
  rod(v(l, y, z), v(r, y, z), 0.021, tin, 6);
  for (let i = 0; i < n; i++) {
    const x = l + dx * (i + 0.5),
      color = palette[i % palette.length],
      width = Math.min(0.236, dx * 0.37);
    if(style==='kit'&&n>=3&&i===(n===3?0:2)){
      B(x-.232,y-.223,.296,x+.236,y+.234,.672,iron);
      for(const [j,m] of [prussian,cream,ruby].entries()){
        const h=.671+j*.063;
        B(x-.21+j*.014,y-.196,h,x+.206,y+.173,h+.066,m);
        panel(x-.086,x+.017,y-.201,h+.017,h+.048,m===cream?prussian:milk);
      }
      continue;
    }
    const tailored=['fur','knit','tailored'].includes(style);
    const long=style==='fur'||style==='tailored';
    const bottom = z - (tailored?(long?[1.402,.908,1.076,1.249,.837]:[.682,.922,.741,.762])[i%(long?5:4)]:style === 'coat' ? 1.353 : style === 'sport' ? 0.959 : style === 'kit' ? (i % 2 ? .872 : .941) : 0.826);
    if(tailored){
      // Fur coats turn on their hooks. The metal hanging bar remains straight.
      const garment=(x,y)=>{
        const m=style==='fur'?brass:style==='knit'?milk:bronze;
        const drop=z-bottom;
        const cuff=Math.min(drop-.092,i===1?.503:.97);
        const q=(u,h,d)=>v(x+u*width,y+d,z-h);
        pole(x,y,z-.119,z+.011,.011,zinc,4);
        for(const side of [-1,1]){
          rod(q(0,.094,0),q(side*.889,.251,0),.016,oak,5);
          rod(q(side*.795,.263,0),q(side*1.13,cuff,i%2?.098:-.135),.096,color,6,.062);
          rod(q(side*.593,.193,-.073),q(0,style==='fur'?.413:.269,-.092),style==='fur'?.053:.023,m,6);
        }
        B(x-width*.78,y-.071,bottom,x+width*.78,y+.076,z-.21,color);
        if(i%2===0){
          B(x-width*.823,y-.083,bottom,x+width*.801,y+.061,bottom+.086,m);
          B(x-.012,y-.079,bottom+.09,x+.012,y-.068,z-.313,m);
        }else if(long){
          for(let j=0;j<3;j++)roundel(x+.013,y-.08,bottom+.105+j*.132,.015,brass,6);
          B(x-width*.861,y-.102,z-.657,x+width*.849,y+.083,z-.597,m);
        }else panel(x-.143,x+.143,y-.074,z-.489,z-.409,ruby);
        if(style==='fur'){
          for(const sign of [-1,1]){
            // A flared edge, welt and a second soft roll over the lapel.
            rod(q(sign*.604,.247,.035),q(sign*.698,drop-.091,.02),.071,color,7,.089);
            rod(q(sign*.408,.159,-.051),q(sign*.135,.371,-.118),.06,i===1?redOak:color,7,.039);
            rod(q(sign*.325,drop*.741,-.08),q(sign*.681,drop*.693,-.08),.014,i%2?walnut:cream,5);
          }
        }
      };
      if(style==='fur'){
        const theta=[-.53,-.28,.163,.629,.811,-.113,.41][i%7];
        section(v(x,y),v(x+Math.cos(theta),y+Math.sin(theta)),()=>garment(0,0));
      }else garment(x,y);
      continue;
    }
    const p = (u, h, d = 0) => v(x + u * width, y + d, z - h);
    rod(p(0, 0.158), p(0, -0.019), 0.012, zinc, 4);
    for (let sign of [-1, 1]) {
      rod(p(0, 0.084), p(sign, 0.279), 0.021, walnut, 4);
      quad(
        p(sign * 0.964, 0.191, -0.046),
        p(sign * 1.461, 0.396, -0.043),
        p(sign * 1.389, style === 'coat' ? 1.034 : 0.537, -0.057),
        p(sign * 0.841, 0.467, -0.078),
        color,
      );
      quad(
        p(sign * 0.841, 0.467, 0.057),
        p(sign * 1.389, style === 'coat' ? 1.034 : 0.537, 0.048),
        p(sign * 1.461, 0.396, 0.048),
        p(sign * 0.964, 0.191, 0.045),
        color,
      );
    }
    B(x - width, y - 0.063, bottom, x + width, y + 0.062, z - 0.216, color);
    quad(p(-1, 0.229, -0.069), p(1, 0.229, -0.069), p(0.15, 0.107, -0.038), p(-0.152, 0.107, -0.037), color);
    const hem = color === milk || color === cream || color === chalk ? ruby : milk;
    if (style === 'kit') {
      // Queen West football shop. Keep the souvenir text out of this bay.
      const stripe = color === prussian ? ruby : prussian;
      if (i % 2 === 0) {
        panel(x - .067, x + .067, y - .066, bottom, z - .217, stripe);
        for (const dx of [-.076, .072]) panel(x + dx, x + dx + .005, y - .067, bottom, z - .218, hem);
      } else {
        panel(x - width, x + width, y - .068, z - .364, z - .316, stripe);
        panel(x - .009, x + .009, y - .07, bottom, z - .192, iron);
      }
      for (const sign of [-1, 1])
        rod(p(sign * .52,.171,-.063),p(0,.267,-.078),.017,hem,4);
      roundel(x + width * .59, y - .075, z - .437, .029, hem, 8);
    } else if (style === 'sport') {
      panel(x - width, x + width, y - 0.073, bottom + 0.103, bottom + 0.183, hem);
      letters('CANADA', x, y - 0.084, z - 0.423, width * 1.641, 0.084, hem, 3);
      roundel(x, y - 0.086, z - 0.569, 0.04, hem, 6);
    } else {
      panel(x - 0.016, x + 0.016, y - 0.073, bottom + 0.026, z - 0.233, style === 'coat' ? brass : walnut);
      panel(x + 0.079, x + 0.163, y - 0.073, z - 0.442, z - 0.361, hem);
    }
  }
}
export function florist(x, y, z, n, gold = false) {
  rod(v(x, y, z), v(x, y, z + 0.38), 0.134, gold ? brass : oak, 8, 0.195);
  pole(x, y, z + 0.374, z + 0.42, 0.2, gold ? bronze : redOak, 8);
  for (let i = 0; i < n; i++) {
    const a = v(x, y, z + 0.414),
      b = v(x + 0.18 * Math.sin(i * 2.551), y + 0.18 * Math.cos(i * 2.551), z + 0.691 + i * 0.067);
    rod(a, b, 0.012, sage, 4);
    for (let s of [-1, 1]) {
      const mid = a.add(b.sub(a).scale(0.34));
      quad(
        mid,
        mid.add(v(0.142 * s, 0, 0.116)),
        mid.add(v(0.167 * s, 0.078, 0.216)),
        mid.add(v(0.083 * s, 0.071, 0.161)),
        kiwi,
      );
    }
    if (!gold) bevel(b.x, b.y, b.z, 0.071, 0.143, [pink, orange, lemon, ruby][i % 4], 5);
  }
}
export function workout(l, r, spin) {
  const w = r - l,
    x = (l + r) / 2;
  panel(l, r, 3.374, 0.373, 2.608, gunmetal);
  if (spin) {
    const n = Math.max(1, Math.floor(w / 1.864));
    for (let j = 0; j < n; j++) {
      const u = l + (w * (j + 0.5)) / n;
      cycle(u, 1.171, 0.168, Math.min(0.93, w * 0.481), true);
      B(u - 0.717, 1.412, 2.551, u + 0.725, 1.484, 2.608, daylight);
    }
  } else {
    for (let u = l + 0.469; u < r - 0.317; u += 1.193) {
      B(u - 0.393, 0.722, 0.174, u + 0.382, 2.664, 0.328, black);
      B(u - 0.348, 0.74, 0.334, u + 0.341, 2.264, 0.369, gunmetal);
      for (let s of [-1, 1]) {
        rod(v(u + s * 0.367, 1.029, 0.323), v(u + s * 0.367, 1.403, 1.574), 0.044, tin, 5);
        rod(v(u + s * 0.363, 1.344, 1.432), v(u + s * 0.355, 2.017, 1.178), 0.035, black, 5);
      }
      B(u - 0.403, 1.193, 1.376, u + 0.413, 1.552, 1.697, gunmetal);
      panel(u - 0.176, u + 0.196, 1.182, 1.452, 1.636, paint(0x6aa5cb, 0.516));
      for (let j = 0; j < 3; j++) roundel(u - 0.104 + j * 0.094, 1.183, 1.423, 0.018, j === 1 ? ruby : kiwi, 6);
    }
    if (w > 2.41) {
      for (let z of [0.648, 1.231]) {
        B(l + 0.051, 2.651, z, r - 0.044, 3.126, z + 0.052, tin);
        for (let u = l + 0.177; u < r - 0.151; u += 0.527) {
          rod(v(u - 0.12, 2.873, z + 0.164), v(u + 0.113, 2.873, z + 0.164), 0.026, tin, 6);
          for (let s of [-1, 1])
            rod(v(u + s * 0.161, 2.873, z + 0.164), v(u + s * 0.093, 2.873, z + 0.164), 0.108, black, 7);
        }
      }
    }
  }
}
function dentistry(l, r) {
  const w = r - l,
    x = (r + l) / 2;
  if (w < 1.63) {
    florist(x, 1.388, 0.163, 6, true);
    return;
  }
  B(l + 0.117, 3.041, 0.183, r - 0.132, 3.454, 1.058, tin);
  for (let u = l + 0.213; u < r - 0.361; u += 0.501) panel(u, u + 0.426, 3.034, 0.274, 1.007, milk);
  B(l + 0.064, 2.939, 1.021, r - 0.054, 3.461, 1.107, cream);
  for (let i = 0; i < 3; i++) {
    const u = l + 0.186 + i * 0.241;
    pole(u, 3.131, 1.112, 1.324, 0.066, prussian, 7);
  }
  pole(x, 1.657, 0.156, 0.763, 0.171, cast, 10);
  B(x - 0.395, 1.129, 0.711, x + 0.393, 2.054, 0.849, teal);
  const u = v(x - 0.371, 1.946, 0.749),
    q = v(x + 0.372, 1.946, 0.749),
    f = v(0, 0.733, 0.846);
  quad(u, q, q.add(f), u.add(f), teal);
  B(x - 0.211, 2.653, 1.542, x + 0.207, 2.823, 1.813, teal);
  const a = v(x - 0.753, 1.579, 1.923),
    b = v(x - 0.58, 1.773, 2.481),
    c = v(x + 0.108, 1.21, 2.131);
  rod(v(a.x, a.y, 0.158), a, 0.039, tin, 6);
  rod(a, b, 0.054, cream, 6);
  rod(b, c, 0.044, tin, 6);
  rod(c, c.add(v(0, 0.073, -0.194)), 0.14, tin, 8, 0.244);
  pole(c.x, c.y + 0.068, c.z - 0.221, c.z - 0.194, 0.183, daylight, 8);
}
const teal = paint(0x477c84);
function books(l, r, y, style) {
  const n = Math.max(2, Math.floor((r - l) / 0.433)),
    dx = (r - l) / n;
  B(l, y + 0.429, 0.174, r, y + 0.503, 2.329, style === 'mart' ? prussian : oak);
  for (let j = 0; j < 4; j++) {
    const z = 0.484 + j * 0.407;
    B(l, y, z, r, y + 0.451, z + 0.034, style === 'mart' ? milk : walnut);
    for (let i = 0; i < n; i++) {
      const x = l + dx * (i + 0.5),
        col = fabrics[(j * 3 + i) % 8];
      if (style === 'boot') {
        B(x - 0.143, y + 0.064, z + 0.033, x + 0.147, y + 0.244, z + 0.087, black);
        B(x - 0.132, y + 0.074, z + 0.081, x + 0.112, y + 0.233, z + 0.138, j % 2 ? walnut : iron);
        B(x + 0.006, y + 0.087, z + 0.131, x + 0.131, y + 0.234, z + 0.328, j % 2 ? walnut : black);
        for (let k = 0; k < 3; k++)
          panel(x + 0.022, x + 0.104, y + 0.078, z + 0.15 + k * 0.041, z + 0.163 + k * 0.041, brass);
      } else if (style === 'record') {
        B(x - 0.152, y + 0.136, z + 0.032, x + 0.155, y + 0.182, z + 0.333, col);
        roundel(x, y + 0.128, z + 0.186, 0.116, black, 11);
        roundel(x, y + 0.121, z + 0.187, 0.039, milk, 6);
      } else if (style === 'glass') {
        const tilt=[.452,.023,-.531,-.061][(j+i)%4];
        const h=z+[.112,.163,.126][(i+j*2)%3], u=y+.172+(j%2)*.058;
        const metal=[black,bronze,gunmetal,col][(i+2*j)%4];
        B(x-.052,u-.056,z+.034,x+.051,u+.081,z+.052,tin);
        pole(x,u,z+.052,h-.01,.009,brass,5);
        section(v(x,u),v(x+Math.cos(tilt),u+Math.sin(tilt)),()=>{
          const rad=j===1?.046:j===3?.039:.042, rise=j===0?.642:j===3?.977:.817;
          for(const side of [-1,1]){
            const p=side*(rad+.011);
            frameCircle(p,0,h,rad,.009,metal,j===0?8:10,rise);
            const hinge=p+side*rad;
            rod(v(hinge,0,h+.009),v(hinge,.12,h+.011),.0065,metal,5);
            rod(v(hinge,.119,h+.011),v(hinge-side*.016,.169,h-.009),.006,black,5);
            rod(v(hinge-side*.004,0,h+.012),v(hinge+side*.007,.018,h+.011),.007,tin,4);
            if(j===1)rod(v(p-side*rad,.002,h+.01),v(hinge,.003,h+.021),.006,metal,5);
          }
          rod(v(-.015,0,h+.004),v(.015,0,h+.004),.007,metal,6);
          B(-.012,-.01,h-.017,.012,.007,h,brass);
        });
      } else if (style === 'phone') {
        B(x - 0.079, y + 0.047, z + 0.032, x + 0.084, y + 0.234, z + 0.069, cream);
        B(x - 0.053, y + 0.093, z + 0.071, x + 0.052, y + 0.118, z + 0.281, gunmetal);
        panel(x - 0.046, x + 0.045, y + 0.088, z + 0.091, z + 0.268, col);
      } else {
        B(x - 0.116, y + 0.089, z + 0.035, x + 0.121, y + 0.356, z + 0.313, col);
        panel(x - 0.092, x + 0.092, y + 0.079, z + 0.159, z + 0.211, j % 3 ? milk : lemon);
      }
    }
  }
}
export function fittings(l, r, name, kind) {
  const w = r - l,
    x = (l + r) * 0.5;
  if (w < 0.46) return false;
  const a = l + 0.096,
    b = r - 0.101;
  if (name === 'LUSH' || name === 'SAJE') {
    if (w > 1.041) {
      B(a, 0.781, 0.153, b, 1.876, 0.609, black);
      showcase(
        a,
        b,
        0.763,
        0.612,
        name === 'LUSH' ? 4 : 3,
        Math.max(2, Math.floor((b - a) / 0.347)),
        name === 'LUSH' ? 'bath' : 'cream',
      );
      B(a, 2.945, 0.18, b, 3.329, 2.415, name === 'LUSH' ? black : oak);
      for (let i = 0; i < 3; i++) {
        mould(a, b, 2.676, 2.957, 0.739 + i * 0.522, 0.774 + i * 0.522, oak);
        bottles(
          a + 0.021,
          b - 0.026,
          2.804,
          0.774 + i * 0.522,
          Math.min(8, Math.ceil(w / 0.349)),
          name === 'LUSH' ? [black, black, pink] : [sea, sage, bronze],
        );
      }
    }
  } else if (name === 'MEC') {
    const n = Math.max(1, Math.floor(w / 2.27));
    for (let i = 0; i < n; i++) {
      const u = l + (w * (i + 0.5)) / n;
      if (i % 3 === 1) {
        const a = v(u - 1.042, 0.927, 0.248),
          b = v(u + 1.042, 0.927, 0.248),
          p = v(u, 0.937, 1.791),
          d = v(0, 1.899, 0);
        quad(a, b, p, p, orange);
        quad(a, p, p.add(d), a.add(d), lemon);
        quad(p, b, b.add(d), p.add(d), orange);
        quad(v(u - 0.617, 0.919, 0.245), v(u + 0.616, 0.919, 0.245), v(u, 0.916, 1.596), v(u, 0.916, 1.596), prussian);
        for (let [start, end] of [
          [a, p],
          [p, b],
          [p, p.add(d)],
        ])
          rod(start, end, 0.024, tin, 4);
      } else if (i % 3 === 0) cycle(u, 1.389, 0.276, 1.074, false);
      else {
        for (let q = 0; q < 3; q++) {
          const v0 = u - 0.491 + q * 0.448;
          B(v0 - 0.07, 1.097, 0.147, v0 + 0.073, 1.176, 2.244, fabrics[q]);
          B(v0 - 0.08, 1.057, 0.856, v0 + 0.081, 1.129, 1.313, black);
          B(v0 - 0.093, 1.024, 0.919, v0 + 0.092, 1.114, 1.033, tin);
        }
      }
      B(u - 1.077, 0.634, 0.16, u + 1.071, 2.883, 0.239, oak);
    }
    B(a, 3.207, 0.159, b, 3.287, 2.731, green);
    return true;
  } else if (name === 'DENTAL' || name === 'SOHO DENTAL') dentistry(a, b);
  else if(name==='Ollie Quinn'){
    if(w>2.41){
      const edge=a+(b-a)*.619,x=(edge+b)*.5;
      books(a,edge,1.216,'glass');
      // Two separate stands in front of the recessed sample rack.
      // The hanging bridge and both folded temples rest on each peg.
      for(const [f,h,theta,mat]of [[.231,1.343,-.37,black],[.719,1.653,.221,bronze]]){
        const u=a+(edge-a)*f;
        B(u-.168,.411,.159,u+.157,.759,.874,walnut);
        B(u-.189,.386,.854,u+.18,.778,.927,milk);
        pole(u,.581,.927,h,.014,brass,7);
        // A matte insert and shaded strip separate each narrow frame
        // from the busier rear shelves through reflective outer glass.
        B(u-.153,.758,.909,u+.154,.781,h+.136,brass);
        panel(u-.146,u+.148,.755,.949,h+.113,f<.5?milk:cream);
        B(u-.18,.478,h+.127,u+.177,.794,h+.168,walnut);
        B(u-.141,.488,h+.116,u+.14,.61,h+.128,daylight);
        section(v(u,.581),v(u+Math.cos(theta),.581+Math.sin(theta)),()=>{
          for(const z of [h,h-.236]){
            rod(v(0,-.083,z),v(0,.016,z),.013,brass,6);
            rod(v(-.029,-.076,z+.007),v(.029,-.076,z+.007),.007,mat,6);
            for(const sign of [-1,1]){
              const p=sign*.054;
              frameCircle(p,-.078,z,.044,.008,mat,f<.5?9:14,z===h?.724:.981);
              if(z===h)roundel(p,-.076,z,.029,gunmetal,10,.039);
              rod(v(p*1.778,-.077,z+.008),v(p*1.72,.058,z+.008),.006,mat,5);
              rod(v(p*1.72,.058,z+.008),v(p*1.586,.106,z-.008),.006,mat,5);
            }
          }
        });
      }
      B(edge+.04,2.552,.168,b-.053,2.807,2.512,oak);
      B(edge+.11,2.497,.527,b-.113,2.561,2.346,iron);
      panel(edge+.172,b-.17,2.491,.609,2.281,zinc);
      for(const u of [edge+.09,b-.125])B(u-.019,2.458,.614,u+.017,2.534,2.275,daylight);
      B(edge+.081,1.873,1.038,b-.093,2.626,1.124,milk);
      for(const u of [edge+.166,b-.177])B(u-.038,1.987,.156,u+.04,2.444,1.062,iron);
      stool(x,1.489,.163,teal);
      B(x-.191,1.99,1.124,x+.204,2.209,1.173,black);
      // Swivel mirror and folded spare pair on a felt pad at the fitting desk.
      pole(x+.071,2.095,1.173,1.646,.021,tin,6);
      section(v(x+.071,2.095),v(x+.968,2.537),()=>{
        B(-.171,-.039,1.458,.171,.021,1.849,black);
        panel(-.149,.149,-.043,1.478,1.826,zinc);
        for(const k of [-.16,.16])B(k-.008,-.05,1.468,k+.008,-.028,1.84,brass);
      });
      for(const u of [x-.142,x-.048]){
        frameCircle(u,2.029,1.213,.04,.008,cream,9,.8);
        rod(v(u-.038,2.03,1.22),v(u+.064,2.105,1.194),.006,bronze,5);
      }
      rod(v(x-.114,2.029,1.217),v(x-.081,2.029,1.217),.006,cream,6);
      for(const u of [edge+.149,b-.177]){
        B(u-.019,1.823,2.198,u+.022,2.511,2.246,iron);
        B(u-.036,1.794,2.148,u+.043,1.927,2.208,daylight);
      }
      // A narrow angled rack leaves an open strip to the mirror.
      // Its rims are independently suspended from the posts.
      B(b-.281,.369,.159,b-.046,.878,.402,walnut);
      B(b-.296,.344,.4,b-.035,.894,.443,milk);
      pole(b-.169,.579,.439,1.71,.019,iron,7);
      for(const [z,m]of [[.87,walnut],[1.199,cream],[1.621,black]]){
        const cx=b-.172;
        rod(v(cx,.419,z),v(cx,.592,z),.012,tin,7);
        rod(v(cx-.027,.431,z),v(cx+.027,.431,z),.006,m,6);
        for(const sign of [-1,1]){
          const u=cx+sign*.055;
          frameCircle(u,.431,z,.046,.007,m,11,z===.87?.769:.888);
          rod(v(u+sign*.042,.432,z),v(u+sign*.041,.602,z-.012),.006,iron,5);
        }
      }
      for(const z of [.396,.624,.812]){
        B(edge+.183,2.06,z,b-.196,2.461,z+.152,walnut);
        B(x-.081,2.042,z+.064,x+.082,2.069,z+.09,brass);
      }
    }else if(w>.326){
      // Right pier return is much narrower than the main display.
      const x=(a+b)*.5;
      B(a+.039,1.266,.171,b-.039,1.402,2.541,walnut);
      for(const z of [.56,.918,1.283,1.639,1.998,2.354]){
        B(a+.029,.954,z,b-.024,1.298,z+.036,milk);
        B(a+.06,1.013,z+.109,a+.084,1.286,z+.138,brass);
        B(b-.087,1.01,z+.109,b-.066,1.286,z+.138,brass);
        for(const sign of [-1,1]){
          const p=x+.054*sign;
          frameCircle(p,.997,z+.091,.045,.008,z>1.6?iron:bronze,10,.746);
          rod(v(p+.041*sign,.997,z+.105),v(p+.043*sign,1.149,z+.078),.006,iron,5);
        }
        rod(v(x-.023,.999,z+.093),v(x+.022,.999,z+.093),.007,iron,5);
      }
    }

  }
  else if (['24 MART', 'CIRCLE K', 'MINISO', 'UNDER PRICE', 'PETVIEW', 'L & M TRADING', 'POP CORE'].includes(name)) {
    if (w > 1.24) books(a, b, 1.794, 'mart');
    if (name === 'CIRCLE K' || name === '24 MART' || name === 'UNDER PRICE') {
      const count = Math.max(1, Math.round(w / 0.946));
      for (let j = 0; j < count; j++) {
        const u = a + ((b - a) * (j + 0.51)) / count;
        B(u - 0.353, 0.661, 0.158, u + 0.36, 1.215, 1.204, j % 2 ? prussian : ruby);
        mould(u - 0.378, u + 0.386, 0.616, 1.241, 0.967, 1.206, milk);
        bottles(u - 0.34, u + 0.334, 0.953, 1.207, 3, [orange, sage, ruby]);
      }
    }
  } else if (name === 'Dr. Martens' || name === 'GETOUTSIDE' || kind === 'shoes') books(a, b, 0.741, 'boot');
  else if (name === 'KOPS RECORDS') books(a, b, 0.856, 'record');
  else if (name === 'Bell' || name === 'FREEDOM MOBILE' || name === 'YES ELECTRIC') books(a, b, 1.013, 'phone');
  else if (name === 'CENTURY 21') {
    const cols = Math.max(1, Math.ceil(w / 0.93)),
      dx = (b - a) / cols;
    for (let u = 0; u <= cols; u++) {
      const at = a + dx * u;
      pole(at, 0.866, 0.161, 2.601, 0.011, zinc, 4);
      if (u === cols) continue;
      for (let j = 0; j < 3; j++) {
        const z = 0.756 + 0.552 * j;
        B(at + 0.067, 0.842, z, at + dx - 0.055, 0.879, z + 0.472, cream);
        panel(at + 0.097, at + dx - 0.087, 0.84, z + 0.196, z + 0.44, teal);
        panel(at + 0.129, at + dx - 0.129, 0.837, z + 0.194, z + 0.296, limestone);
        const p = v(at + dx * 0.5, 0.827, z + 0.411);
        quad(v(at + 0.113, 0.827, z + 0.291), v(at + dx - 0.111, 0.827, z + 0.291), p, p, black);
        panel(at + 0.103, at + dx - 0.146, 0.831, z + 0.127, z + 0.147, black);
        panel(at + 0.103, at + dx - 0.235, 0.831, z + 0.061, z + 0.078, iron);
      }
    }
    if (w > 1.481) desk(x, 2.041, 0.161, 1.401, 'office');
  } else if (name === 'SPINCO' || name === 'HONE FITNESS') workout(a, b, name === 'SPINCO');
  else if (['KING TEXTILES', 'Downtown Fabrics', 'EUROFAB', 'LEO’S TEXTILES'].includes(name)) {
    for (let i = 0; i < Math.floor(w / 0.279); i++) {
      const u = a + 0.118 + i * 0.27,
        h = 1.284 + 0.14 * (i % 4);
      pole(u, 1.098, 0.167, h, 0.117, fabrics[i % 8], 7);
      pole(u, 1.098, h, h + 0.092, 0.062, cream, 6);
    }
    if (w > 1.648) desk(x, 2.238, 0.16, 1.524, 'tailor');
  } else if (name === 'Ultra Lighting' || name === 'DeSerres') {
    const n = Math.max(1, Math.floor(w / 0.88));
    for (let i = 0; i < n; i++) {
      const u = a + ((b - a) * (i + 0.5)) / n;
      if (name === 'Ultra Lighting') {
        const h = 1.348 + 0.217 * (i % 4);
        pole(u, 1.279, h, 2.739, 0.014, zinc, 5);
        rod(v(u, 1.279, h - 0.217), v(u, 1.279, h + 0.071), 0.186, i % 2 ? milk : brass, 9, 0.078);
        pole(u, 1.279, h - 0.246, h - 0.214, 0.138, daylight, 7);
      } else {
        const p = v(u, 1.229, 1.982);
        for (let s of [-1, 1]) rod(v(u + s * 0.325, 0.852, 0.147), p, 0.029, oak, 4);
        B(u - 0.311, 0.933, 0.75, u + 0.308, 1.019, 1.604, cream);
        panel(u - 0.262, u + 0.268, 0.924, 0.789, 1.568, fabrics[(i + 1) % 8]);
        roundel(u, 0.918, 1.263, 0.179, fabrics[(i + 3) % 8], 8);
      }
    }
  } else if (name === 'ALEX FURS' || kind === 'coat')
    skinRack(a, b, 1.072, 2.157, [walnut, cream, bronze, gunmetal], 'coat');
  else if (kind === 'shirts' || kind === 'sport' || kind === 'apparel') {
    const sport = kind === 'sport' || name.includes('Gift') || name === 'PSG';
    skinRack(
      a,
      b,
      1.029,
      2.162,
      name === 'PSG' ? [prussian, ruby, cream, prussian] : sport ? [ruby, prussian, cream, ruby] : [iron, milk, walnut, teal],
      name === 'PSG' ? 'kit' : sport ? 'sport' : 'blouse',
    );
    B(a, 0.797, 0.16, b, 1.361, 0.296, redOak);
    if(name==='PSG'&&w>1.201){
      B(a+.037,2.647,.161,b-.051,2.837,2.544,prussian);
      for(const z of [.736,1.194,1.821]){
        B(a+.061,2.234,z,b-.066,2.721,z+.051,milk);
        for(const f of (z<1?[.26,.46,.71]:z>1.7?[.2,.78]:[.52])){
          const p=a+w*f;
          B(p-.151,2.282,z+.049,p+.157,2.62,z+.287,z===1.194?cream:f<.5?ruby:iron);
          panel(p-.121,p+.102,2.279,z+.086,z+.127,brass);
        }
      }
    }else if (w > 1.201) skinRack(a, b, 2.852, 2.079, [walnut, prussian, redOak, black], 'coat');
  } else if (kind === 'lobby' && w > 1.18) {
    if (w > 2.026) {
      desk(x, 2.187, 0.164, Math.min(w - 0.248, 1.801), 'office');
      florist(a + 0.226, 1.267, 0.163, 5, true);
    } else {
      B(a, 1.972, 0.16, b, 2.548, 1.111, oak);
      for (let i = 0; i < 6; i++) mould(a + 0.038, b - 0.044, 1.893, 1.964, 0.237 + i * 0.13, 0.325 + i * 0.13, bronze);
    }
  } else if (kind === 'restaurant') {
    const n = Math.max(1, Math.floor(w / 1.828));
    const plant = ['Fresh', 'freshii', 'KUPFERT & KIM', 'Belle Bud'].includes(name);
    const bar = ['Watson’s', 'Caffeo'].includes(name);
    if (plant) for (let u of [a + 0.221, b - 0.221]) florist(u, 1.001, 0.165, 6, true);
    if (bar) {
      for (let i = 0; i < 3; i++) {
        const z = 0.843 + i * 0.421;
        B(a, 2.731, z, b, 3.173, z + 0.039, oak);
        bottles(a, b, 2.877, z + 0.046, Math.min(10, n * 3), [grape, sea, bronze, black], true);
      }
      B(a, 1.377, 0.162, b, 2.028, 1.084, redOak);
      B(a - 0.03, 1.314, 1.056, b + 0.032, 2.073, 1.132, milk);
      for (let j = 0; j < n; j++) stool(l + (w * (j + 0.5)) / n, 0.958, 0.164, black);
    } else {
      booth(x, 2.762, 0.162, w - 0.204, plant ? sea : deep, oak);
      for (let j = 0; j < n; j++) {
        const u = l + (w * (j + 0.5)) / n;
        pole(u, 2.11, 0.155, 0.826, 0.048, tin, 6);
        pole(u, 2.11, 0.806, 0.884, 0.492, oak, 10);
        if (plant) bevel(u, 2.11, 0.883, 0.163, 0.166, sage, 7);
        else bowls(u, 2.143, 0.883, 1, milk);
        stool(u, 1.364, 0.16, plant ? milk : walnut);
      }
    }
  } else return false;
  return true;
}
const green = paint(0x264736, 0.21);
