// D'Arcy Street, north side. Surveyed rings are the actual limits of the
// roofs. Material breaks, hips and stacks are located on the 2025 colour
// orthophoto, not spaced by the number of front doors. Pitches, cappings,
// seams and flue shapes are estimates. Units here are in the Dundas frame.
import { M, v, B, quad, rod, pole, iron, tin, zinc, slate, cast } from './kit.js';

const coat = (c) => new M(c, 0.141);
const russet = coat(0x945546),
  apron = coat(0x855043);
const brick = new M(0x964f36, 0.0215),
  clay = new M(0xad6347, 0.0214);
const membrane = [0x86817a, 0x5e595a, 0xa5a2a0, 0x986c5b, 0x79716d, 0x98887a, 0x4a4142, 0x70625d].map(coat);
// Opposite terrace. These seams follow the nine rear kitchen wings.
// Front gables and the two pyramid roofs are part of darcy-court.js.
const kitchens=[208.687,214.121,218.876,223.363,227.842,232.889,237.768,242.791,246.395];
const tar=[0x8c6960,0xa7846a,0x676662,0xd2c9b4,0x97978d,0x837d73,0x5d5a56,0xaa8e78,0xb7aea0,0x7c7978].map(coat);
const seams = [209.96, 215.63, 220.015, 225.22, 230.75, 235.924, 240.583];

export function terraceTar(id) {
  if (id === 141055) return coat(0x958174);
  if (id === 141267) return membrane[4];
  if (id === 141074) return russet;
}

// Clip each triangle of the concave lot at every membrane joint. A long
// strip drawn edge-to-edge would bridge the narrow back yards.
export function terraceSheet(a, b, c, id) {
  const south=id===141298;
  const splits=south?kitchens:seams;
  let poly = [a, b, c];
  for (let j = 0; j <= splits.length && poly.length; j++) {
    const cut = splits[j] ?? Infinity,
      left = [],
      right = [];
    let p = poly.at(-1);
    const line = (q) => q.x + (south ? (96 - q.y)*.0038 : (q.y - 120)*.0296) - cut;
    for (const q of poly) {
      const u = line(p),
        w = line(q);
      if (u < 0 !== w < 0) {
        const t = p.add(q.sub(p).scale(u / (u - w)));
        left.push(t);
        right.push(t);
      }
      (w < 0 ? left : right).push(q);
      p = q;
    }
    for (let i = 2; i < left.length; i++) {
      const [o, r, s] = [left[0], left[i - 1], left[i]];
      if (r.sub(o).cross(s.sub(o)).z > 1e-5) quad(o, r, s, s, south?tar[j]:membrane[j]);
    }
    poly = right;
  }
}
function stack(x, y, z, top, dx, dy, n) {
  B(x - dx - 0.13, y - dy - 0.13, z - 0.032, x + dx + 0.13, y + dy + 0.13, z + 0.122, slate);
  B(x - dx, y - dy, z + 0.09, x + dx, y + dy, z + top, brick);
  for (const h of [top - 0.29, top - 0.13])
    B(x - dx - 0.043, y - dy - 0.045, z + h, x + dx + 0.043, y + dy + 0.045, z + h + 0.083, clay);
  B(x - dx - 0.069, y - dy - 0.084, z + top - 0.009, x + dx + 0.069, y + dy + 0.084, z + top + 0.083, cast);
  for (let j = 0; j < n; j++) {
    const p = y - dy + ((2 * j + 1) * dy) / n;
    pole(x, p, z + top + 0.072, z + top + 0.336, 0.119, clay, 8);
    pole(x, p, z + top + 0.31, z + top + 0.368, 0.141, brick, 8);
    pole(x, p, z + top + 0.363, z + top + 0.372, 0.098, iron, 8);
  }
}
function turbine(x, y, z, r) {
  B(x - r - 0.041, y - r - 0.041, z - 0.024, x + r + 0.041, y + r + 0.041, z + 0.094, slate);
  pole(x, y, z + 0.069, z + 0.287, r * 0.807, iron, 9);
  pole(x, y, z + 0.263, z + 0.348, r, zinc, 9);
  pole(x, y, z + 0.347, z + 0.384, r * 0.729, tin, 9);
}

// Four slopes around the short ridge, expressed in the frontage frame.
function hip(ring, i, z, l, r, depth, rise, front, back, start=0) {
  const u = ring[i],
    axis = ring[i + 1].sub(u).unit();
  const pt = (a, b, k = 0) => v(u.x + a * axis.x - (b+start) * axis.y, u.y + a * axis.y + (b+start) * axis.x, z + k);
  const a = pt(l, -0.216),
    b = pt(r, -0.216),
    c = pt(r, depth),
    d = pt(l, depth);
  const x = (l + r) / 2,
    p = pt(x, 1.472, rise),
    q = pt(x, depth - 1.233, rise);
  quad(a, b, p, p, front);
  quad(b, c, q, p, back);
  quad(c, d, q, q, back);
  quad(d, a, p, q, front);
  for (const [s, t] of [
    [a, p],
    [b, p],
    [p, q],
    [c, q],
    [d, q],
  ])
    rod(s, t, 0.049, back, 5);
  for (const [s, t] of [
    [a, b],
    [b, c],
    [c, d],
    [d, a],
  ]) {
    const down = v(0, 0, 0.158);
    quad(s.sub(down), t.sub(down), t, s, slate);
  }
  rod(a, b, 0.069, zinc, 6);
}
function welt(x, y, t, z, mat) {
  const xAt = (p) => x - (p - 120) * 0.0296;
  const corner = (p, d, h) => v(xAt(p) + d, p, z + h);
  const a = corner(y, -0.073, 0.091),
    b = corner(y, 0.073, 0.091),
    c = corner(t, 0.073, 0.091),
    d = corner(t, -0.073, 0.091);
  quad(a, b, c, d, mat);
  for (const h of [-0.065, 0.065]) {
    const p = corner(y, h, 0),
      q = corner(t, h, 0),
      u = corner(y, h, 0.088),
      v = corner(t, h, 0.088);
    if (h < 0) quad(q, p, u, v, slate);
    else quad(p, q, v, u, slate);
  }
}
export function darcyRoof(id, h, ring) {
  if (id === 141046) {
    // One hip with a short N-S ridge in the municipal ortho. The two
    // projecting stair bays follow their separate survey returns. Their
    // shallow caps, the pitch and the vent finish are inferred.
    const a=v(163.14,81.993,h), b=v(174.96,82.078,h),
      c=v(174.81,96.79,h), d=v(163.04,96.691,h),
      p=v(169.042,87.341,h+1.444), q=v(169.017,91.441,h+1.444);
    quad(a,b,p,p,russet);
    quad(b,c,q,p,apron);
    quad(c,d,q,q,russet);
    quad(d,a,p,q,apron);
    for (const [u,w] of [[a,p],[b,p],[c,q],[d,q],[p,q]]) rod(u,w,.054,russet,7);
    for (const [u,w] of [[a,b],[b,c],[c,d],[d,a]]) rod(u,w,.062,zinc,7);
    // Close the underside at the wider west return.
    quad(a,v(163.13,82.734,h-.024),v(164.814,82.74,h-.024),v(164.814,82.005,h),slate);
    for (const i of [2,7]) {
      const L=ring[i], R=ring[i+1], l=v(L.x-.138,L.y-.149,h), r=v(R.x+.136,R.y-.149,h);
      const edge=x=>v(x,a.y+(x-a.x)*(b.y-a.y)/(b.x-a.x),h);
      const s=edge(l.x), t=edge(r.x), apex=v((l.x+r.x)*.5,(l.y+s.y)*.5,h+.415);
      for(const [u,w] of [[l,r],[r,t],[t,s],[s,l]]) {
        quad(u,w,apex,apex,apron);
        rod(u,apex,.036,russet,6);
        if (u!==t) rod(u,w,.057,zinc,7);
      }
    }
    B(168.502,86.535,h+.972,169.064,87.306,h+1.513,iron);
    B(168.48,86.511,h+1.506,169.094,87.327,h+1.626,zinc);
    turbine(168.797,86.917,h+1.621,.192);
    return true;
  }
  if (id === 141055) {
    // Low hipped rear plane begins behind the existing two front peaks.
    // The stair vents and paired scuppers sit on the exposed back strip.
    hip(ring,2,h,-.301,10.205,5.186,1.095,tar[1],membrane[0],5.641);
    for(const [x,y,r] of [[179.379,83.815,.163],[181.122,86.363,.196],[184.698,85.381,.165],[184.806,83.671,.116]])
      turbine(x,y,h,r);
    stack(177.395,85.566,h,1.084,.197,.329,2);
    // The projecting pair terminate at different setbacks. Form the
    // rim on the original corners and take both outlets to the yard.
    for(const i of [5,6,7,8,9,10,11,12,13,14]){
      const a=ring[i],b=ring[(i+1)%ring.length];
      rod(v(a.x,a.y,h+.039),v(b.x,b.y,h+.039),.071,zinc,6);
    }
    for(const [x,y,s] of [[178.384,80.954,1],[185.881,81.121,-1]]){
      B(x-.128,y-.216,h-.195,x+.13,y+.069,h+.052,slate);
      pole(x,y-.147,.204,h-.171,.064,zinc,7);
      for(let z=.71;z<h-.3;z+=2.43)B(x-.08,y-.23,z,x+.081,y+.012,z+.044,iron);
      rod(v(x,y-.147,.211),v(x+s*.194,y-.343,.163),.069,zinc,7);
    }
    for(let j=0;j<6;j++){
      const y=83.201+j*1.062;
      B(176.771,y,h,187.363,y+.042,h+.021,slate);
    }
    B(181.857,85.34,h,183.719,87.112,h+.167,slate);
    B(181.94,85.437,h+.166,183.634,87.025,h+.197,cast);
    for(const x of [182.008,182.558,183.102]){
      B(x,85.513,h+.197,x+.462,86.95,h+.218,iron);
      B(x+.026,85.562,h+.218,x+.433,86.899,h+.231,zinc);
    }
    for(const [x,y] of [[178.342,81.072],[184.063,81.234]]){
      B(x,y,h,x+2.006,y+.115,h+.147,slate);
      B(x+.076,y+.196,h,x+.402,y+.491,h+.069,iron);
      for(let n=0;n<5;n++)B(x+.093+n*.061,y+.207,h+.069,x+.112+n*.061,y+.478,h+.085,tin);
    }
    return true;
  }
  if (id === 141298) {
    // The party seams stop where the wings separate. Cap individual
    // parapets along the nine surveyed returns with their own drains.
    for(const [i,y] of [[0,87.64],[1,87.723],[2,83.84],[3,78.53],[4,83.952],
      [5,84.106],[6,74.553],[7,75.332],[8,75.427]]){
      const x=kitchens[i], t=[91.23,91.14,99.57,99.529,96.112,91.863,91.734,96.07,92.026][i];
      B(x-.055,y,h-.016,x+.056,t,h+.115,slate);
      B(x-.078,y,h+.111,x+.082,t,h+.167,i===5||i===2?brick:zinc);
    }
    for(const [i,rel,dx] of [[4,.73,.345],[6,.374,.27],[15,.641,.372],[21,.45,.21],[25,.62,.315],
      [31,.341,.29],[35,.79,.348],[38,.57,.34],[43,.741,.23]]){
      const a=ring[i], b=ring[i+1], x=a.x+(b.x-a.x)*rel;
      rod(v(a.x,a.y,h+.044),v(b.x,b.y,h+.044),.064,zinc,6);
      // Exposed ends only. A lead return and a corner downpipe on
      // each wing leave the kitchen doors clear along the centre.
      const side=(i===6||i===21||i===31||i===43)?-1:1;
      const px=side===1?a.x+.14:b.x-.14, py=a.y+(b.y-a.y)*(px-a.x)/(b.x-a.x);
      rod(v(px,py,h+.017),v(px,py-.132,h-.211),.062,zinc,6);
      pole(px,py-.132,.237,h-.194,.058,zinc,7);
      for(const z of [.494,2.943,5.168])B(px-.069,py-.207,z,px+.067,py+.016,z+.056,iron);
      rod(v(px,py-.132,.241),v(px+side*.123,py-.32,.137),.063,zinc,6);
      // The two western extensions have a masonry parapet. The
      // narrower stair wing has its flashings turned up on one side.
      const depth=[6.87,2.7,6.99,6.54,9.41,8.35,8.417,3.347,2.911][[4,6,15,21,25,31,35,38,43].indexOf(i)];
      for(let j=1;j<depth-.5;j+=1.137)
        B(a.x+.075,a.y+j,h,b.x-.089,a.y+j+.039,h+.024,slate);
      for(const q of (i===21?[a.x+.072]:[a.x+.087,b.x-.092])){
        const top=h+(i<7?.279:.134);
        B(q-.061,py+.013,h,q+.063,py+depth,top,i<7?brick:slate);
        B(q-.077,py+.009,top,q+.081,py+depth,top+.036,zinc);
      }
      B(x-dx,a.y+.162,h,x+dx,a.y+.568,h+.071,iron);
      for(let j=-2;j<=2;j++)B(x+j*dx*.346-.013,a.y+.167,h+.069,x+j*dx*.346+.016,a.y+.541,h+.094,tin);
    }
    for(const [x,y,r] of [[205.468,81.563,.174],[211.327,84.673,.181],[214.799,77.52,.143],
      [220.724,81.812,.122],[226.273,77.422,.231],[230.478,82.376,.18],[236.781,78.599,.119],
      [241.741,80.193,.157],[247.611,78.301,.191]])turbine(x,y,h,r);
    stack(208.387,86.207,h,1.214,.223,.439,2);
    stack(217.161,80.511,h,1.048,.181,.411,2);
    stack(235.147,86.517,h,1.319,.187,.333,2);
    stack(245.578,89.932,h,.814,.165,.225,1);
    return true;
  }
  if (id === 141074) {
    // 102. Two red roof fields divided at the setbacks; three breather
    // caps on each. The offset axes are visible from the eastern lane.
    B(196.835, 129.461, h - 0.026, 203.749, 129.602, h + 0.132, apron);
    for (const [x, y] of [
      [199.622, 121.401],
      [201.186, 123.823],
      [199.391, 126.392],
      [199.957, 130.712],
      [201.034, 133.481],
      [199.884, 137.193],
    ])
      turbine(x, y, h, 0.199);
    for (let j = 0; j < 10; j++) {
      const x = 197.089 + 0.663 * j;
      rod(v(x, 120.19, h + 0.014), v(x - 0.078, 129.47, h + 0.014), 0.017, apron, 4);
      rod(v(x - 0.094, 129.59, h + 0.014), v(x - 0.235, 139.75, h + 0.014), 0.014, apron, 4);
    }
    B(196.517, 119.913, h - 0.131, 204.252, 120.127, h + 0.095, clay);
    B(196.492, 119.889, h + 0.083, 204.273, 120.164, h + 0.133, tin);
    return true;
  }
  if (id !== 141267) return false;
  const tint = [0x736152, 0xada393, 0x78796a, 0x8e624e, 0x976c54, 0xa07c61, 0x866a57].map(coat);
  const [a, b] = [ring[4], ring[5]],
    w = b.sub(a).len();
  hip(ring, 4, h, -0.029, w * 0.5 - 0.021, 4.241, 0.944, tint[0], membrane[1]);
  hip(ring, 4, h, w * 0.5 + 0.019, w + 0.049, 4.076, 0.731, tint[1], membrane[2]);
  for (const [i, depth, rise, r, back] of [
    [8, 4.136, 1.276, 2, 0],
    [12, 4.407, 1.362, 3, 3],
    [16, 4.231, 1.056, 4, 5],
    [21, 4.442, 1.378, 5, 6],
    [24, 5.768, 1.133, 6, 7],
  ])
    hip(ring, i, h, -0.039, ring[i + 1].sub(ring[i]).len() + 0.053, depth, rise, tint[r], membrane[back]);
  for (const [x, y, t, k] of [
    [209.96, 123.996, 138.371, 1],
    [215.63, 124.143, 131.134, 2],
    [220.015, 124.26, 138.82, 3],
    [225.22, 124.33, 131.327, 4],
    [230.75, 124.44, 131.116, 5],
    [235.924, 124.54, 138.827, 6],
    [240.583, 124.614, 131.11, 7],
    [245.221, 124.614, 138.388, 0],
  ]) {
    welt(x, y, t, h, membrane[k]);
  }
  for (const [x, y, z, n] of [
    [205.391, 124.54, 0.82, 1],
    [214.697, 124.923, 1.109, 2],
    [225.18, 124.965, 1.449, 2],
    [230.127, 125.27, 1.153, 2],
    [240.044, 125.081, 1.247, 2],
    [249.536, 125.166, 0.816, 1],
  ])
    stack(x, y, h, z, 0.186, n === 1 ? 0.221 : 0.407, n);
  for (const [x, y, r] of [
    [210.186, 129.813, 0.158],
    [215.18, 125.113, 0.111],
    [220.591, 136.4, 0.126],
    [226.653, 124.84, 0.146],
    [229.078, 125.453, 0.183],
    [234.932, 138.66, 0.18],
    [244.953, 137.821, 0.191],
  ])
    turbine(x, y, h, r);
  return true;
}
