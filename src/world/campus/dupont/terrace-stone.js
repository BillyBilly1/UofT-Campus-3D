import { furnish, volumes, readingLight } from '../spadina-north/room-fittings.js';
import { sittingRoom, upperRoom, gardenReturn } from './castle-sitting.js';
// The 211 Walmer and 262 Spadina views show rusticated entry level,
// individual short guardrails, and a pierced balustrade over smooth render.
// Only the entries in the photographs are directly supported. Per-dwelling
// recesses, blind drops and the hidden landscaping are interpreted.
import {
  B,
  v,
  quad,
  panel,
  rod,
  face,
  X,
  Y,
  Z,
  glazing,
  ink,
  cream,
  stone,
  ash,
  lead,
  iron,
  brass,
  lamp,
  concrete,
  oak,
  M,
} from '../buildings/axis-north/fabric.js';
import { sill, white, band, bronze, soil, gravel, plum } from '../spadina-north/parts.js';
import { shrub, species } from '../spadina-north/gardens-detail.js';
const limestone = new M(0xd5caba, 0.0216),
  pearl = new M(0xeeebe1, 0.39);
const stucco = new M(0xbbaa95, 0.0214),
  putty = new M(0xc9bdad, 0.0214);
const pavers = new M(0xac8e76, 0.0214);
const pewter = new M(0x8b887f, 0.33);
// Order follows the street tangent, not the order of civic numbers.
// The first address and count identify a wall. At 226, Spadina has
// four properties while Walmer has six. Reveal depth in metres, upper
// window width, sill, short return of the terrace garden, parapet slots.
export const streetProfiles = {
  205: [0.376, 1.19, 0.853, 2.27, 5, stucco],
  213: [0.488, 1.26, 0.798, 2.44, 6, putty],
  217: [0.584, 1.24, 0.764, 2.35, 6, putty],
  221: [0.554, 1.23, 0.791, 2.79, 6, putty],
  225: [0.662, 1.29, 0.826, 3.75, 7, putty],
  494: [0.328, 1.32, 0.972, 1.81, 4, stucco],
  226: [0.484, 1.19, 1.023, 2.74, 5, stucco],
  234: [0.515, 1.29, 0.914, 2.84, 6, stucco],
  242: [0.437, 1.31, 0.971, 2.73, 5, putty],
  248: [0.61, 1.269, 0.818, 2.63, 6, putty],
  256: [0.698, 1.224, 0.886, 2.551, 6, putty],
  235: [0.493, 1.31, 0.831, 3.69, 7, putty],
  237: [0.671, 1.34, 0.939, 2.62, 5, putty],
  200: [0.439, 1.288, 0.957, 2.28, 4, stucco],
  206: [0.521, 1.202, 0.913, 2.84, 5, stucco],
  214: [0.404, 1.291, 0.754, 2.27, 6, stucco],
  '226W': [0.416, 1.271, 0.823, 1.957, 6, stucco],
  238: [0.571, 1.207, 0.914, 3.155, 5, putty],
};
function rusticate(l, r, z, h, depth = 0.112) {
  if (r - l < 0.066 || h - z < 0.07) return;
  const step = 0.362;
  for (let k = Math.floor(z / step); k * step < h; k++) {
    const b = Math.max(z, k * step + 0.018),
      t = Math.min(h, (k + 1) * step - 0.016);
    if (t - b < 0.036) continue;
    const a = v(l, -depth, b),
      x = X.scale(r - l),
      u = Z.scale(t - b);
    face(a, x, u, limestone);
    face(a.add(u), x, Y.scale(depth + 0.014), sill);
    face(a, Y.scale(depth + 0.014), x, sill);
  }
  face(v(l, -depth, z), Z.scale(h - z), Y.scale(depth + 0.012), sill);
  face(v(r, -depth, z), Y.scale(depth + 0.012), Z.scale(h - z), sill);
}
export function stoneJamb(x, rad, start, end, z, recess, t) {
  const q = rad + 0.108;
  for (const [l, r] of [
    [start, x - q],
    [x + q, end],
  ]) {
    rusticate(l, r, 0.134, 3.281, 0.142);
    if (r - l > 0.198) B(l, -0.187, 0.156, r, 0.023, 0.329, sill);
  }
  for (const s of [-1, 1]) {
    const a = x + s * (rad + 0.081);
    B(a - 0.102, -0.165, z, a + 0.102, recess + 0.112, 2.975, limestone);
    for (let h = z + 0.298; h < 2.894; h += 0.36) {
      const u = x + s * (rad - 0.035);
      B(u - 0.009, -0.141, h, u + 0.009, recess - 0.01, h + 0.016, band);
    }
    B(x + s * rad - 0.046, recess - 0.017, z, x + s * rad + 0.046, recess + 0.087, 2.891, pearl);
    B(a - 0.077, recess - 0.131, 0.126, a + 0.077, recess + 0.184, z + 0.093, sill);
  }
  B(x - rad, 0.095, 0.147, x + rad, recess + 0.288, z - 0.014, stone);
  B(x - rad, -0.183, 2.918, x + rad, recess + 0.277, 2.983, cream);

  B(x - q, -0.14, 2.984, x + q, 0.092, 3.216, limestone);
  const p = (s, a, z) => v(x + s * a, -0.198, z);
  quad(p(-1, 0.092, 2.953), p(1, 0.092, 2.953), p(1, 0.148, 3.257), p(-1, 0.148, 3.257), sill);
}
function juliet(x, d, z) {
  for (const a of [x - d, x + d]) {
    B(a - 0.025, -0.243, z, a + 0.025, -0.192, z + 0.497, iron);
    B(a - 0.022, -0.215, z + 0.384, a + 0.022, 0.008, z + 0.421, iron);
    rod(v(a, -0.213, z + 0.482), v(a, -0.213, z + 0.557), 0.041, lead, 5, 0.006);
  }
  for (const b of [z + 0.063, z + 0.394]) B(x - d, -0.247, b, x + d, -0.203, b + 0.036, ink);
  const n = Math.ceil((d * 2) / 0.157);
  for (let i = 1; i < n; i++) {
    const a = x - d + (2 * i * d) / n;
    panel(a - 0.012, a + 0.012, -0.223, z + 0.084, z + 0.413, ink);
  }
}
// Ordered lower, first pair and upper pair. The existing surveyed
// blinds still control their own visible drops. Furniture in those bays
// stays beyond them. No changes to the Castle Hill casement dimensions.
const walmerRooms = {
  207:'TLVRS',209:'BRSLH',211:'HLSRV',213:'HSNRL',
  215:'NRHSV',217:'TSRHL',219:'BLVSR',221:'RVHLS',
  223:'BRVNT',225:'TRLNH',237:'NTRSB',
  229:'TRSHV',231:'BVLRH',233:'NTRVS',235:'SLBNR',
  200:'TSRHL',202:'NHLVR',204:'BLVSR',206:'TRHLS',208:'BSLVR',
  210:'NLHRS',212:'BTNSH',214:'BNVRS',216:'RLSNH',218:'NSHLR',
  220:'HRLSV',222:'BVHLS',224:'NRLVS',226:'TNLRS',228:'BHNTR',
  230:'NTBHL',232:'BLNTV',234:'HTBNR',236:'TLRSH',238:'BNLRS',
  240:'NVSHT',242:'RBRSL',244:'HNTRL',246:'BLTHR',248:'NRSVH',
};
export function townhouseWindow(l, r, lo, hi, j, profile, number, side, spadina = false) {
  const [, width, bottom, , , upper] = profile;
  const x = (l + r) * 0.5,
    d = Math.min((r - l) * 0.355, (width + (j === 2 ? -0.072 : j ? 0 : 0.031)) * 0.5);
  const a = x - d,
    b = x + d;
  const z = j ? lo + (j === 1 ? 0.433 : 0.728) : bottom,
    t = hi - (j === 2 ? 0.687 : j ? 0.524 : 0.541);
  const m = j ? upper : stone;
  // Keep the documented casements and surveyed blind drops. The room
  // returns behind the visible glass are estimates. Do not carry these
  // across the back courts or the independent Spadina elevations.
  const layout=!spadina&&walmerRooms[number];
  const style=layout&&layout[j ? 2*j-(side?1:0) : 0];
  const depth=style?({T:1.89,L:1.48,R:1.72,B:1.898,V:1.412,N:1.741,H:1.584,S:1.629}[style]+(!j?.28:0)):1.416;
  const reveal=depth+.014;
  panel(l, a, 0, lo, hi, m);
  panel(b, r, 0, lo, hi, m);
  panel(a, b, 0, lo, z, m);
  panel(a, b, 0, t, hi, m);
  if (!j) {
    rusticate(l, a, 0.127, hi);
    rusticate(b, r, 0.127, hi);
    rusticate(a, b, 0.128, z - 0.033);
    rusticate(a, b, t, hi);
  }
  // Paired, uninterrupted casements. The upper row uses a bevelled
  // reveal and a flat lintel. None of these is a transomed shop window.
  for (const u of [a, b]) {
    if (u === a) face(v(u, 0, z), Y.scale(reveal), Z.scale(t - z), concrete);
    else face(v(u, 0, z), Z.scale(t - z), Y.scale(reveal), concrete);
    B(u - 0.036, 0.081, z, u + 0.036, 0.182, t, pearl);
  }
  face(v(a, 0, z), X.scale(b - a), Y.scale(reveal), stone);
  face(v(a, 0, t), Y.scale(reveal), X.scale(b - a), ash);
  panel(a, b, depth, z, t, ink);
  panel(a, b, 0.181, z, t, glazing(-7));
  for (const u of [z, t - 0.049]) B(a, 0.082, u, b, 0.189, u + 0.049, pearl);
  B(x - 0.033, 0.063, z, x + 0.033, 0.187, t, pearl);
  B(a - 0.054, -0.151, z - 0.089, b + 0.054, 0.126, z, sill);
  if (j === 1) juliet(x, d + 0.058, z - 0.086);
  if (j === 2) {
    B(a - 0.069, -0.058, t, b + 0.069, 0.046, t + 0.133, limestone);
    B(x - 0.084, -0.079, t - 0.012, x + 0.084, 0.03, t + 0.146, sill);
  }
  if (j && spadina) return upperRoom(number,a,b,z,t,j,side);
  if (!j && spadina) {
    sittingRoom(number, a, b, z, t);
    return;
  }
  if(style){
    const pendant = {200:[1,1],202:[2,0],204:[1,1],207:[2,1],211:[1,0],213:[2,0],
        215:[2,0],217:[1,1],221:[1,0],223:[2,1],225:[1,1],237:[2,0],226:[1,0],228:[2,0],229:[1,0],
        233:[2,0],235:[2,1],236:[2,1],238:[2,0],242:[1,1],244:[2,0],248:[1,1]}[number];
    if(pendant&&j===pendant[0]&&+side===pendant[1]){
      const u=x+(side?.147:-.108);
      rod(v(u,.904,t),v(u,.904,t-.368),.012,iron,5);
      rod(v(u,.904,t-.507),v(u,.904,t-.363),.154,lamp,9,.105);
    }
    furnish(style,a+.034,b-.034,0,z+.052,t-.051,depth-.004);
    if(j&&[207,211,213,215,219,221,214,216,220,222,224,238,242,246,248].includes(number)){
      const floor=side?z+.388:z+.679;
      const q=side?a+.166:b-.504;
      B(q,depth-.288,floor,q+.362,depth,floor+.038,oak);
      if((side&&j===1)||(!side&&j===2))volumes(q+.024,depth-.263,floor+.038,.292);
      else{
        B(q+.042,depth-.139,floor+.038,q+.324,depth,floor+.272,brass);
        panel(q+.052,q+.31,depth-.147,floor+.061,floor+.257,plum);
      }
    }
    if(!j){
      B(a+.034,.202,z+.042,b-.037,.279,z+.082,oak);
      for(const q of [a+.06,b-.06])B(q-.016,.224,z+.084,q+.016,.267,z+.182,ink);
      // Give the facing pairs different sightlines. A high return behind
      // the bookcase, grouped framed prints and a freestanding reading
      // stand occupy separate planes from the front-drawn shades.
      if(style==='B') {
        for (const [q,h] of [[a+.132,.711],[a+.231,1.152]]) {
          B(q,depth-.337,z+h,q+.541,depth,z+h+.038,oak);
          volumes(q+.042,depth-.323,z+h+.038,.391);
        }
      }else if(style==='H'||style==='N'||style==='R') {
        const q=style==='H'?x-.172:a+.313;
        for(const [sx,sy,k,m] of [[0,.91,.313,putty],[.363,1.027,.226,plum]]){
          const l=q+sx;
          B(l,depth-.079,z+sy,l+k,depth+.006,z+sy+.437,oak);
          panel(l+.024,l+k-.024,depth-.083,z+sy+.024,z+sy+.411,m);
        }
      }else if(style==='T') {
        const q=b-.464;
        B(q,.638,z+.113,q+.334,1.101,z+.423,oak);
        B(q-.015,.601,z+.417,q+.346,1.132,z+.462,pearl);
        volumes(q+.019,.653,z+.462,.257);
      }
      if([207,215,223,233,237,200,204,208,222,228,230,246].includes(number)){
        // One held-open reading or music stand at the inner sill. The
        // angled sheets, lamp head and glazing occupy independent planes.
        const u=[207,215,208,228,246].includes(number)?x-.223:x+.198;
        const at=number===237?.671:.581;
        rod(v(u,at,z+.068),v(u,at,z+.512),.019,iron,6);
        rod(v(u,at,z+.062),v(u,at,z+.091),.094,brass,7);
        for(const s of [-1,1]){
          const q=u+.181*s;
          const p=v(u,at-.086,z+.469),r=v(q,at-.061,z+.466),d=v(0,.123,.228);
          if(s>0)quad(p,r,r.add(d),p.add(d),sill);else quad(r,p,p.add(d),r.add(d),pearl);
          rod(r,p,.018,oak,5);
        }
        B(u-.028,at-.103,z+.447,u+.028,at+.013,z+.519,iron);
      }
      if([211,213,234].includes(number))readingLight(x+.078,1.006,z+.157,.732);
      if([214,220,242,244].includes(number)){
        B(a+.107,.681,z+.166,a+.534,.993,z+.397,oak);
        B(a+.081,.644,z+.397,a+.549,1.013,z+.448,pearl);
        volumes(a+.141,.692,z+.448,.37);
      }
    }else if(style==='S'||style==='V'){
      B(a+.038,.252,t-.091,b-.038,.326,t,limestone);
      const u=side?a+.136:b-.136;
      rod(v(u,.284,t-.119),v(u,.284,z+.264),.009,brass,4);
      B(u-.022,.259,z+.224,u+.022,.304,z+.277,oak);
    }
  }
  // Blinds are behind the operable sash. Heights vary specifically at
  // 211/213 and along the south return visible from the 262 approach.
  const blinds =
    (number === 213 && j === 1) ||
    (number === 223 && side) ||
    (number === 225 && j === 2) ||
    (number === 262 && !j) ||
    ([232, 236, 238, 252].includes(number) && !j) ||
    (number === 248 && j === 1);
  if (!j && [211, 213, 234, 244, 250, 252, 260].includes(number)) {
    for (const side of [-1, 1]) {
      const u = x + side * d * 0.769;
      for (let k = -1; k <= 1; k++)
        B(u + k * 0.079 - 0.032, 0.311, z + 0.018, u + k * 0.079 + 0.032, 0.47, t - 0.023, cream);
    }
    B(a + 0.012, 0.876, z + 0.031, b - 0.014, 1.37, z + 0.157, oak);
    B(a + 0.012, 1.229, z + 0.155, b - 0.014, 1.36, z + 0.592, putty);
  }
  if (blinds) {
    const height = number === 213 ? 0.942 : number === 223 ? 0.675 : 1.327;
    panel(a, b, 0.399, t - height, t, pewter);
    for (let u = t - 0.058; u > t - height; u -= 0.085) panel(a, b, 0.379, u - 0.035, u + 0.025, white);
  }
}
export function parapet(l, r, h, count, first, last) {
  const edge = h - 0.068;
  B(l - 0.018, -0.234, edge - 0.168, r + 0.018, 0.129, edge + 0.016, limestone);
  const split = (r - l) * 0.5;
  for (const p of [l, l + split]) {
    const a = p + 0.393,
      b = p + split - 0.393;
    B(p, -0.095, edge, a, 0.175, edge + 0.625, cream);
    B(b, -0.095, edge, p + split, 0.175, edge + 0.625, cream);
    for (let i = 1; i < count; i++) {
      const x = a + ((b - a) * i) / count;
      B(x - 0.051, -0.081, edge, x + 0.051, 0.153, edge + 0.591, limestone);
    }
    B(a, -0.104, edge + 0.527, b, 0.173, edge + 0.631, cream);
  }
  B(l - 0.024, -0.14, edge + 0.618, r + 0.024, 0.241, edge + 0.719, sill);
  for (const x of [first ? l : null, last ? r : null])
    if (x !== null) {
      B(x - 0.123, -0.161, 3.253, x + 0.123, 0.017, edge + 0.721, limestone);
      B(x - 0.163, -0.206, edge + 0.702, x + 0.163, 0.251, edge + 0.803, sill);
    }
}
export function rainline(u, head, h) {
  for (const [x, y] of [[u, -0.131]]) {
    rod(v(x, y, 0.206), v(x, y, h - 0.184), 0.051, bronze, 5);
    for (const z of [1.147, head - 0.262, head + 0.216, h - 0.401])
      B(x - 0.069, y - 0.063, z, x + 0.069, 0.016, z + 0.052, lead);
  }
}
export function court(b, c, x, right, world, profile, number, depth, plant, slab, dw, z, spadina = false) {
  const [, , , distance] = profile;
  const reach = Math.min(distance, depth - 0.385);
  const inset={207:[.16,.25],209:[.342,.156],211:[.17,.325],213:[.241,.241],
    226:[.244,.163],228:[.158,.294],229:[.273,.146],230:[.153,.327],231:[.283,.166],
    232:[.196,.283],233:[.208,.254],234:[.152,.266],235:[.332,.134],236:[.193,.184],
    238:[.273,.154],240:[.19,.252],248:[.31,.152],250:[.203,.268],252:[.142,.297],254:[.251,.154]
  }[number];
  const a = b + (inset?.[0]??.137),
    e = c - (inset?.[1]??.137);
  if (e - a < 0.613 || reach < 1.07) return;
  const hedged = number === 225 || number === 223 || number === 227 || number === 229 || number === 221;
  const well = depth > 2.977;
  const post = hedged ? 0.171 : 0.084;
  const n = Math.ceil((e - a) / 0.149);
  B(a, -reach - 0.077, 0.137, e, -reach + 0.11, 0.388, stone);
  B(a - 0.019, -reach - 0.102, 0.389, e - 0.001, -reach + 0.136, 0.442, sill);
  for (let i = 1; i < n; i++) {
    const p = a + ((e - a) * i) / n;
    panel(p - 0.014, p + 0.014, -reach, 0.419, 1.239, ink);
  }
  for (const t of [0.572, 1.141, 1.228]) B(a, -reach - 0.024, t, e, -reach + 0.027, t + 0.036, ink);
  for (const u of [a, e]) {
    B(u - 0.028, -reach - 0.029, 0.319, u + 0.028, -reach + 0.029, 1.329, iron);
    rod(v(u, -reach, 1.285), v(u, -reach, 1.401), 0.05, iron, 5, 0.014);
  }
  if (spadina) gardenReturn(a,e,reach,right);
  if (hedged) {
    const u = right ? a : e;
    for (let j = 0; j < 5; j++)
      B(u - post, -reach - post, 0.154 + 0.244 * j, u + post, -reach + post, 0.381 + 0.244 * j, limestone);
    B(u - post - 0.041, -reach - post - 0.046, 1.355, u + post + 0.041, -reach + post + 0.046, 1.469, sill);
  }
  if (well) {
    B(a, -reach + 0.156, 0.117, e, -0.264, 0.244, soil);
    const layout={
      207:'lhv',209:'vs',211:'slb',213:'hv',215:'bs',217:'vlh',219:'hl',221:'sbv',
      226:'bh',228:'lhs',229:'vl',230:'hbv',231:'bsh',232:'vls',233:'lhb',234:'hs',235:'sv',
      236:'bs',238:'vlh',240:'sv',
      242:'lh',244:'bvh',246:'sl',248:'hlb',250:'vs',252:'blv',254:'sh',256:'vb',258:'hlv',260:'bh',262:'slh'
    }[number];
    const rows={l:species.Lily,h:species.Hosta,v:species.Violet,b:species.Box,s:species.Spirea};
    const stations = layout?.length??Math.max(2, Math.round((e - a) / 0.967));
    for (let i = 0; i < stations; i++) {
      const k=layout?.[i],height={l:.878,h:.657,v:.542,b:1.16,s:1.083}[k];
      const p = world(a + ((e - a) * (i + 0.5)) / stations, reach - (k?(i===1?.913:.508):.481));
      shrub(p.x,p.y,k?rows[k]:plant,Math.min(k?.837:1.039,(e-a)/stations),height??(hedged?1.195:.839),.239);
    }
    const crossing = hedged ? 6.03 : 5.049;
    if (depth > reach + 1.444) {
      const n = Math.max(1, Math.floor((e - a) / 0.811));
      // Keep the transverse walk and both edge strips free. The
      // Spadina path in the mews ends at X=102.88. Walmer 229–235
      // has a deeper front court, with room on the street side.
      const offset = spadina ? Math.max(reach+.588,103.315-world(0,0).x) : reach+.588;
      const outside = (spadina || profile===streetProfiles[235]) && depth>10 && offset > crossing-1.31;
      const row = outside ? crossing+1.409 : offset;
      const bed = outside || spadina || profile===streetProfiles[235];
      if(bed){
        const l=a+.041,r=e-.041;
        B(l,-row-.279,.129,r,-row+.279,.218,soil);
        for(const v of [-.311,.311])B(l,-row+v-.032,.131,r,-row+v+.032,.247,stone);
        for(const u of [l,r])B(u-.036,-row-.276,.141,u+.036,-row+.276,.246,stone);
      }
      for (let j = 0; j < n; j++) {
        const p = world(a + ((e - a) * (j + 0.5)) / n, row);
        shrub(p.x, p.y, hedged ? species.Box : species.Hosta, bed?.762:.913, hedged ? 1.182 : 0.758, bed?.216:.169);
      }
    }
    if (depth > 10) {
      // Continuous transverse footpath between the front walks. Keep
      // adjacent plantings on the garden side of the shared crossing.
      const d = crossing;
      const l = Math.min(a, x - dw * 0.5) - 0.23,
        r = Math.max(e, x + dw * 0.5) + 0.23;
      B(l, -d - 0.824, 0.131, r, -d + 0.826, 0.172, concrete);
      for (const h of [d - 0.823, d + 0.819]) B(l, -h - 0.082, 0.161, r, -h + 0.082, 0.178, pavers);
      const u = right ? a + .361 : e - .361;
      const row = spadina || profile===streetProfiles[235];
      if(row && depth-1.171>d+2.04) {
        B(u-.286,-depth+.869,.111,u+.286,-d-1.765,.202,soil);
        for(const s of [-1,1]) B(u+s*.314-.028,-depth+.852,.117,u+s*.314+.028,-d-1.731,.226,stone);
      }
      for (let y = depth - 1.171; y > d + 2.04; y -= 1.121) {
        const p = world(u, y);
        shrub(p.x,p.y,hedged?species.Hydrangea:species.Box,1.174,hedged?1.219:.933,row?.201:.167);
      }
    }
  }
  if ([211, 213, 219, 223, 225, 229, 233, 242, 252, 260, 262].includes(number)) {
    const u = x + (right ? -1 : 1) * (dw * 0.5 + 0.143),
      d = slab + 0.189;
    const z0 = z - 0.136;
    B(u - 0.223, -d - 0.246, 0.126, u + 0.223, -d + 0.233, z0, limestone);
    rod(v(u, -d, z0), v(u, -d, z0 + 0.39), 0.147, stone, 10, 0.264);
    rod(v(u, -d, z0 + 0.382), v(u, -d, z0 + 0.427), 0.279, sill, 10);
    const p = world(u, d);
    shrub(p.x, p.y, number === 211 || number === 262 ? species.Spirea : species.Violet, 0.749, 1.058, z0 + 0.423);
  }
}
