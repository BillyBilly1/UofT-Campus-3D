// Measured wall planes, with upper openings read separately from the
// street-level fenestration in the Madison Avenue inventory photographs.
// t triplet, s sash, h arched, c tall casement, w paired, f flat frieze.
// Ground-level *doors and projections* stay on their surveyed axes.
import {
  B,
  v,
  rod,
  quad,
  face,
  panel,
  cream,
  sill,
  timber,
  moss,
  white,
  stone,
  iron,
  bronze,
  band,
  shingles,
  soil,
  redbrick,
  ochre,
  lead,
  glazing,
} from './parts.js';
import { bracket, coursedPlinth } from './joinery.js';
import { shrub, species } from './gardens-detail.js';
import { railing } from './verandah.js';
const tops = {
  // pp 53–58: paired rectangular sash above the wide lower light at 28,
  // shared upper arcade over the green entrance at 30/32. Flat portico
  // at 58 and the three lights inside the green gable at 60.
  359903: ['s', 'ss', 's'],
  359902: ['s', 'w', 'hh', 'w'],
  359898: ['w', 's', 't'],
  359897: ['s', 'w', 'h', 'h', 'w', 's'],
  359899: ['sws'],
  357337: ['st', 's'],
  356981: ['s', 'sh', 'wssw'],
  359859: ['hh', 's', 'h'],
  357254: ['t', 's'],
  357291: ['t', 's'],
  357332: ['s', 'w', 's'],
  356967: ['s', 'sh'],
  359828: ['t', 's', 'wss'],
  359847: ['tw', 'w'],
  359830: ['ss', 'tss'],
  359848: ['tw'],
  359831: ['hhh'],
  359849: ['tt', 'sc'],
  357393: ['sw'],
  357174: ['ss', 'w', 's'],
  359826: ['s', 's', 'h'],
  357236: ['w', 't'],
  357320: ['tsw'],
  357167: ['t', 'ss'],
  357091: ['s', 'tt', 'tt', 'ww'],
  357275: ['w', 'tw', 'w', 's'],
  357175: ['s', 'ws'],
  357197: ['s', 'w'],
  // Odd numbered houses, pp 76–96.
  357378: ['ss', 's'],
  356990: ['hw', 't', 'w', 's'],
  357427: ['tt', 's'],
  356968: ['s', 'tst', 's'],
  359853: ['wssw', 'w'],
  357172: ['ss', 'ww'],
  359857: ['ss'],
  359854: ['shh', 's'],
  357000: ['ws', 's', 'sh'],
  356985: ['s', 'sw', 'hh'],
  359840: ['w', 'twtt'],
  357010: ['s', 'twt', 's'],
  357257: ['ss'],
  356992: ['s', 'ssww'],
  357024: ['wh', 'tw'],
  357253: ['ss'],
  357189: ['sts'],
  357110: ['hh', 's'],
  357088: ['s', 'ww', 's'],
  359814: ['w', 'ww'],
  357418: ['sts'],
  357419: ['s', 'wsw'],
  357086: ['hhsh'],
  357104: ['shhh'],
  357424: ['ww', 's'],
  357190: ['ws', 's', 'sw'],
  357308: ['ss', 't', 's'],
  // Dupont end. At 164 the dormer level rises above a broad double sash.
  357151: ['w', 'hw'],
  357349: ['ss', 's', 's'],
  357168: ['t', 'ww', 's'],
  357398: ['sts'],
  357399: ['sts'],
  357207: ['s', 'ww', 's'],
  357426: ['w', 'ww'],
};
export const housesWithDetail = new Set(Object.keys(tops).map(Number));
export function upperCode(id, r, b, c) {
  // Keep the projected bay and its cut-through glazing on the same plan
  // at both levels. Each wall gets its own unambiguous mullion schedule.
  if (!tops[id] || c === 'r' || c === 'b') return c;
  const symbols = tops[id][r.ordinal];
  if (!symbols || symbols.length !== r.cells.length) return c;
  return symbols[b];
}
export function courses(id, r, h, rise, step, m, t) {
  if (!tops[id]) return;
  const w = r.w,
    b = rise + step;
  if ([359903, 359902, 359898, 359897, 356990, 357378, 357427, 357419, 357104].includes(id)) {
    // Splayed stone corners and deep horizontal water table.
    for (const p of [0.146, w - 0.146])
      for (let i = 0; i < 10; i++) {
        const lo = rise + (step * i) / 10;
        B(p - 0.139, -0.115, lo, p + 0.139, 0.081, lo + step / 10 - 0.019, stone);
      }
    B(-0.045, -0.187, b - 0.231, w + 0.045, 0.031, b - 0.12, sill);
    B(-0.069, -0.223, b - 0.125, w + 0.063, 0.066, b - 0.061, cream);
  }
  if ([359902, 359897, 359830, 359848, 356985, 357110, 357104, 357086].includes(id)) {
    for (const z of [b - 0.121, b + 0.089, h - 0.37]) B(-0.021, -0.096, z, w + 0.021, 0.067, z + 0.059, m);
    for (let p = 0.164; p < w - 0.149; p += 0.267)
      B(p - 0.049, -0.139, b - 0.066, p + 0.049, 0.073, b + 0.097, m);
  }
  if ([357091, 357275, 357424, 357190].includes(id)) {
    // Smooth later alterations. The photographs show a low flat coping.
    B(-0.065, -0.139, h - 0.223, w + 0.067, 0.031, h + 0.183, bronze);
    B(-0.078, -0.195, h + 0.156, w + 0.081, 0.068, h + 0.224, lead);
    for (const x of [0.176, w - 0.171]) B(x - 0.094, -0.172, rise, x + 0.094, 0.088, h - 0.169, m);
    B(0, -0.071, b - 0.24, w, 0.062, b + 0.026, timber);
  }
  if ([359899, 357291, 357189, 357398, 357399, 356992, 357010, 357257, 357088, 359857].includes(id) && w > 2.3) {
    const colour = id === 357291 ? moss : id === 357399 ? timber : t;
    for (const z of [h - 0.451, h - 0.283]) {
      B(0, -0.183, z, w, 0.026, z + 0.081, colour);
      B(0.018, -0.194, z + 0.079, w - 0.018, -0.041, z + 0.103, sill);
    }
    for (const u of [0.244, w - 0.244]) bracket(u, -0.077, h - 0.289, 0.128, 0.32, colour);
  }
  if ([359903, 357254, 357398, 357399, 357151, 357010].includes(id) && w > 3.2) {
    // Deep hipped hood on the north approach and bracketed shed roofs on
    // the former private dwellings; no ground-floor porch posts added.
    const d = id === 357398 || id === 357399 ? 1.429 : id === 357010 ? 0.913 : 0.651;
    const height = b - 0.063,
      L = 0.029,
      R = w - 0.029;
    quad(
      v(L, -d, height),
      v(R, -d, height),
      v(R - 0.16, 0.044, height + 0.348),
      v(L + 0.16, 0.044, height + 0.348),
      shingles,
    );
    B(L, -d - 0.034, height - 0.092, R, -d + 0.071, height + 0.026, t);
    for (const u of [L + 0.196, R - 0.196]) bracket(u, -0.032, height - 0.033, 0.151, d, t);
  }
}
export function individualBed(id, r, l, b, extent, into, dir) {
  if (!tops[id] || b - l < 1.86 || extent < 3.62 || extent > 15.01) return;
  const mid = (b + l) * 0.5;
  const pt = (u, d) => r.a.add(dir.scale(u)).sub(into.scale(d));
  const f = extent * 0.49;
  if ([359903, 359902, 359898, 357349, 357091, 357275].includes(id)) {
    // The inventory shows a paved apron between the road and picture
    // windows at 28–34. Low cedars screen 164 from Madison.
    if (id === 357349) {
      for (let u = l + 0.43; u < b - 0.11; u += 0.829) {
        const p = pt(u, f);
        shrub(p.x, p.y, species.Yew, 1.02, 1.936, 0.164);
      }
    } else {
      B(l + 0.123, -extent + 0.363, 0.124, b - 0.149, -0.072, 0.169, band);
      if(id===357275){
        B(l+.181,-.657,.167,b-.193,-.478,.181,iron);
        for(let q=l+.207;q<b-.228;q+=.113)B(q,-.648,.18,q+.037,-.493,.186,sill);
        B(l+.156,-extent+.389,.164,b-.161,-extent+.469,.18,stone);
      }
      for (let d = 1.51; d < extent - 0.379; d += 1.388)
        B(l + 0.123, -d - 0.009, 0.164, b - 0.149, -d + 0.009, 0.172, stone);
    }
    return;
  }
  const stoneWall = [359899, 359859, 357167, 357151, 357175, 357253, 357010, 357399, 357024].includes(id);
  if (stoneWall || [359857, 357172, 357110].includes(id)) {
    const y = extent - 1.791;
    if (stoneWall) {
      B(l + 0.132, -y - 0.124, 0.126, b - 0.146, -y + 0.122, 0.589, band);
      B(l + 0.1, -y - 0.152, 0.586, b - 0.104, -y + 0.155, 0.666, sill);
      for (const u of [l + 0.203, b - 0.203]) {
        B(u - 0.13, -y - 0.159, 0.191, u + 0.13, -y + 0.166, 0.797, stone);
        B(u - 0.162, -y - 0.188, 0.772, u + 0.162, -y + 0.211, 0.861, sill);
      }
    } else railing(l + 0.118, b - 0.121, -y, 0.14, iron);
  }
  if (extent > 5.418) {
    // Break up the inner line of vegetation on approaches shared with
    // car pads and narrow driveways. The verge beds stay in place.
    if([356992,357207,357393,357086,357257].includes(id)) return;
    const n = Math.min(5, Math.floor((b - l) / 0.799));
    const rose = [357291, 357088, 357010, 357399, 357175].includes(id);
    if(id===357253){
      B(l+.214,-2.382,.143,b-.231,-1.684,.204,soil);
      for(const q of [l+.232,b-.281]) B(q,-2.396,.143,q+.047,-1.682,.287,band);
      const q=pt(mid,1.989);
      shrub(q.x,q.y,l>.1?species.Sedge:species.Hydrangea,.708,.673,.205);
      const left=pt(l+.673,2.125),right=pt(b-.662,1.876);
      shrub(left.x,left.y,l>.1?species.Lily:species.Yew,.832,l>.1?.763:1.21,.205);
      shrub(right.x,right.y,species.Hosta,.921,.658,.205);
      return;
    }
    if([359830,359854,359848,357172,357010,357189,357104,357088,359857].includes(id)){
      const index=Math.floor(l/(b-l))+(r.ordinal??0);
      const deep=(index===0?1.869:index===1?2.237:1.623);
      const left=l+(index===0?.382:.241),right=b-(index===1?.531:.319);
      B(left,-deep-.392,.13,right,-deep+.336,.202,soil);
      B(left,-deep-.447,.139,right,-deep-.361,.278,band);
      const plants=[
        [[.252,-.08,species.Lily,.872],[.673,.17,species.Spirea,.973]],
        [[.163,.09,species.Hosta,.595],[.517,-.149,species.Hydrangea,.844],[.826,.07,species.Sedge,.721]],
        [[.386,.088,species.Box,1.02],[.687,-.174,species.Violet,.638]]
      ][Math.min(index,2)];
      for(const [f,d,k,s]of plants){
        const u=pt(left+(right-left)*f,deep+d);
        shrub(u.x,u.y,k,s,s,.202);
      }
      return;
    }
    const y = Math.min(2.012, f);
    B(l + 0.285, -y - 0.478, 0.123, b - 0.291, -y + 0.419, 0.199, soil);
    for (let j = 0; j < n; j++) {
      const p = pt(l + 0.213 + ((b - l - 0.426) * (j + 0.5)) / n, y);
      shrub(
        p.x,
        p.y,
        rose ? species.Hydrangea : stoneWall ? species.Yew : species.Spirea,
        0.89,
        rose ? 1.026 : 1.319,
        0.199,
        Math.atan2(dir.y, dir.x),
      );
    }
  }
}
