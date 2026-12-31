import {huronFinish,huronGarden,huronDeck,huronPorch} from './huron114.js';
import {glasgowPair} from './glasgow-pair.js';
import {cecilRoof} from './cecil-roofs.js';
import {nassauTwo} from './nassau-two.js';
import {darcyHall} from './darcy-hall.js';
import {huronB,westCourt,coachNorth} from './huron-annex.js';
import {frontGarden} from "./front-gardens.js";
import {easternLight} from './east-rooms.js';
import {filledBay} from './parcel-interiors.js';
import {marketAxis,bayEnds} from './market-axis.js';
import {darcyWest} from "./darcy-west.js";
import {glenFront,glenYard} from "./glen-baillie.js";
import {courtDoor,courtCourses,courtBay,workshopWall} from './court-fronts.js';
import {kensingtonWest} from './kensington-row.js';
import {oxfordWall} from './oxford.js';
import {openingTrim,porchCap,cap,porchDetail,rowDetails} from './huron-joinery.js';
import { streetRoom, utilityWall } from './market-rooms.js';
import { h160, coachHouse } from './huron-court.js';
import { plateNumber, hasVeranda, marketElevation } from './market-porches.js';
import { returnWall } from './returns.js';
import { lcboWall } from './feature-walls.js';
import {M,maple,roofPlate} from './detail.js';
import {raisedPlanting} from './garden-beds.js';
import { ShapeUtils, Vector2 } from 'three';
import { sites, roofStarts } from './survey.js';
import { sidePlaces, sideDepth, porchDepth, yards } from './addresses.js';
import { baysByWall } from './plan.js';
import {
  v,
  B,
  rod,
  tube,
  rail,
  stile,
  quad,
  tri,
  plate,
  span,
  panel,
  ledge,
  lights,
  side,
  under,
  oriel,
  paint,
  wall,
  ink,
  iron,
  brass,
  lead,
  cream,
  satin,
  stone,
  ash,
  limestone,
  sandstone,
  zinc,
  glow,
  shadow,
  deep,
  tar,
  roof,
  glass,
  enamel,
  pipe,
  casing,
  ellipse,
  line,
  pair,
  pull,
  meter,
  shade,
  flood,
} from './detail.js';
import { sash } from './upper.js';

export function houseTitle(id) {
  return sidePlaces[id]?.[0] || yards[id]?.[0] || 'Kensington Market Lofts / roof ' + id;
}
const bounds = (p) => {
  const a = p.map((q) => q[0]),
    b = p.map((q) => q[1]);
  return [Math.min(...a), Math.min(...b), Math.max(...a), Math.max(...b)];
};
function inside(x, y, p) {
  let hit = false;
  for (let j = 0, k = p.length - 1; j < p.length; k = j++) {
    const [a, b] = p[j],
      [c, d] = p[k];
    if (b > y !== d > y && x < a + ((c - a) * (y - b)) / (d - b)) hit = !hit;
  }
  return hit;
}
// For shared party walls clip the window runs to the visible portions.
// The exposed gable over a lower adjacent house is still solid masonry.
const parcels = Object.entries(sites)
  .filter(([id]) => !roofStarts[id])
  .map(([id, [h, p]]) => [+id, h, p, ...bounds(p)]);
function neighbour(id, r, i, u) {
  const [x, y] = r[i],
    [a, b] = r[(i + 1) % r.length],
    k = Math.hypot(a - x, b - y);
  const px = x + ((a - x) * u + (b - y) * 0.43) / k,
    py = y + ((b - y) * u - (a - x) * 0.43) / k;
  for (const [key, h, p, l, f, m, t] of parcels) {
    if (key !== id && l < px && px < m && f < py && py < t && inside(px, py, p)) return h;
  }
  return 0;
}
export function eaves(id, h) {
  if(id===141118)return h-.793;
  if(id===141262)return h-.463;
  return h - (sidePlaces[id]?.[5]?.[2] || 0) * 0.51;
}
// Clip each measured roof triangle at both eaves and at the ridge. Even the
// narrow rear additions terminate on their own walls, including L-shaped lots.
function pitchRoof(id, r, h, roofData, m, trim) {
  const [axis, run, rise] = roofData,
    dim = axis === 'X' ? 1 : 0;
  const [l, f, b, t] = bounds(r),
    z = h - rise * 0.51;
  let mid = dim ? (t + f) / 2 : (b + l) / 2;
  let half = Math.min((dim ? t - f : b - l) / 2, run * 0.5);
  // On these terraces the rear wings project far beyond the roof
  // over the house. The front ridge is not at the lot's midpoint.
  if (id === 140914) mid = -837.49;
  if (id === 140916) mid = -724.51;
  if (id === 140895) mid = 218.48;
  if (id === 140153) mid = -544.123;
  if (id === 140942) mid = 287.223;
  if (id === 140880) return cecilRoof(r,z,trim);
  if (id === 141059) mid = 287.39;
  const breaks = [mid - half, mid, mid + half];
  const point = ([x, y]) => v(x, y, z + 0.009 + rise * Math.max(0, 1 - Math.abs((dim ? y : x) - mid) / half));
  const slice = (p, s) => {
    const ret = [[], []];
    for (let j = 0; j < p.length; j++) {
      const a = p[j],
        b = p[(j + 1) % p.length],
        u = a[dim] - s,
        t = b[dim] - s;
      if (u <= 0) ret[0].push(a);
      if (u >= 0) ret[1].push(a);
      if (u * t < 0) {
        const c = a.map((q, d) => q + ((b[d] - q) * u) / (u - t));
        ret[0].push(c);
        ret[1].push(c);
      }
    }
    return ret;
  };
  const contour = r.map((q) => new Vector2(...q));
  for (const abc of ShapeUtils.triangulateShape(contour, [])) {
    let panels = [abc.map((i) => r[i])];
    for (const s of breaks) panels = panels.flatMap((p) => slice(p, s)).filter((p) => p.length >= 3);
    for (const p of panels) for (let j = 2; j < p.length; j++) tri(point(p[0]), point(p[j - 1]), point(p[j]), id===140942?wall.brown:roof);
  }
  r.forEach((a, i) => {
    const b = r[(i + 1) % r.length];
    const cuts = breaks
      .map((q) => (q - a[dim]) / (b[dim] - a[dim]))
      .filter((k) => k > 0 && k < 1)
      .sort((a, b) => a - b);
    const edge = [a, ...cuts.map((k) => a.map((x, j) => x + (b[j] - x) * k)), b];
    for (let j = 1; j < edge.length; j++) {
      const p = point(edge[j - 1]),
        q = point(edge[j]);
      quad(v(p.x, p.y, z - 0.002), v(q.x, q.y, z - 0.002), q, p, m);
      if (q.sub(p).len() > 0.13) rod(p, q, 0.081, trim, 5);
    }
  });
  // City 2025 orthophotography. Street-facing cross gables on the projecting
  // bays terminate in the main slope. Height, eave detail and vents inferred.
  // Sample the actual wall edges, including their small skew. The left and
  // right valleys end where the shorter ridge meets the long one.
  const gables = id === 140914
    ? [[7,.45,.76,.77],[11,.726,.512,.855],[15,.506,.888,.684],[19,.668,.581,.897]]
    : id === 140916
      ? [[11,.481,.842,.928],[15,.526,.759,.876],[17,.186,.346,.904],[17,.818,.33,.831]]
      : [];
  for (const [edge, fraction, size, level] of gables) {
    const a=r[edge], q=r[edge+1];
    const at=k=>[a[0]+(q[0]-a[0])*k,a[1]+(q[1]-a[1])*k-.102];
    const [x,y]=at(fraction);
    const left=point(at(fraction-size*.5)), right=point(at(fraction+size*.5));
    const tip=v(x,y,z+.009+rise*level);
    const rear=v(x,mid-(1-level)*half,tip.z);
    const hip=p=>v(p.x,Math.max(p.y,mid-half),p.z);
    tri(left,right,tip,m);
    for (const [a,b,isLeft] of [[left,tip,true],[tip,right,false]]) {
      const foot=isLeft?a:b, corner=hip(foot);
      if (corner.y-foot.y>.001) {
        if (isLeft) tri(foot,tip,corner,roof);
        else tri(tip,foot,corner,roof);
      }
      if (isLeft) tri(corner,tip,rear,roof);
      else tri(tip,corner,rear,roof);
      rod(a,b,.074,trim,5);
      rod(corner,rear,.026,lead,5);
    }
    rod(tip,rear,.046,lead,6);
    const vent=tip.z-.438;
    if(vent>Math.max(left.z,right.z)+.28){
      B(x-.156,y-.053,vent-.187,x+.156,y+.018,vent+.126,iron);
      for(let k=0;k<4;k++)
        B(x-.14,y-.084,vent-.145+k*.071,x+.14,y-.05,vent-.118+k*.071,trim);
    }
  }
  if(id===140942){
    // Huron 114–118. The 2025 orthophoto places the ridge over the
    // eastern ten metres, with two short hips on the street side. Do
    // not centre it on the footprint including the long west addition.
    const clay=new M(0x8b5146,.021);
    const xAt=y=>292.21+(y+692.6)*.48/14.25;
    for(const [l,r,off,level] of [[-695.198,-690.412,.792,.79],[-685.174,-679.093,.854,.86]]){
      const y=(l+r)*.5, edge=t=>t< -692.62?292.69+.1*(t+695.5)/2.88:xAt(t);
      const a=point([edge(l)+.043,l]),b=point([edge(r)+.043,r]);
      const e=v(edge(y)-off,y,z+.009+rise*level),midpoint=v(mid+(1-level)*half,y,e.z);
      tri(a,b,e,clay);
      tri(a,e,midpoint,clay);tri(e,b,midpoint,clay);
      for(const p of [a,b]){
        rod(p,e,.051,lead,6);rod(p,midpoint,.028,zinc,6);
      }
      rod(e,midpoint,.054,lead,6);
    }
    for(const [x,y]of [[288.93,-689.61],[285.669,-681.49],[286.087,-686.61]]){
      const t=point([x,y]).z;
      pipe(x,y,t-.142,t+.349,.116,zinc,8);
      pipe(x,y,t+.333,t+.413,.174,lead,8);
    }
    // Low transverse west kitchen wing.
    const a=v(274.66,-687.011,z+.031),b=v(274.916,-679.598,z+.036);
    const g=v(275.416,-683.454,z+1.333),p=v(284.533,-683.454,z+1.333);
    tri(b,a,g,clay);
    quad(a,v(mid-half,-687.017,z+.019),p,g,clay);
    quad(b,g,p,v(mid-half,-679.839,z+.019),clay);
    rod(g,p,.062,lead,5);
  }
  if(id===141059){
    // Huron. Two hips meet the shared ridge well before the rear wings.
    // Keep the depressed facade in the middle below its own shorter peak.
    for(const [wall,l,r,level,run] of [
      [292.52,-633.47,-629.83,.84,.78],
      [291.74,-629.59,-623.61,.91,.86],
      [292.38,-623.32,-619.51,.796,.723]
    ]){
      const x=wall+.013, y=(l+r)*.5;
      const a=point([x,l]),b=point([x,r]);
      const top=v(x-run,y,z+.009+rise*level);
      const ridge=v(mid+(1-level)*half,y,top.z);
      tri(a,b,top,roof);
      tri(a,top,ridge,roof);
      tri(top,b,ridge,roof);
      for(const p of [a,b]){
        rod(p,top,.056,lead,5);
        rod(p,ridge,.027,zinc,5);
      }
      rod(top,ridge,.042,lead,6);
    }
  }
  if(id===140895){
    // Glasgow has a continuous pitched roof with individual flashings at
    // the party walls, not the series of cross gables on Baldwin.
    for(const y of [-552.98,-547.67,-542.42,-537.06,-531.68,-526.11,-521.29,-516.49]){
      const end=inside(222.61,y,r)?222.61:221.79;
      rod(point([mid,y]),point([end,y]),.046,lead,5);
    }
  }
  if(id===140895){
    // Continue the lane surface to the individual back steps. No
    // unmeasured sheds overlapping the rear wings.
    const green=new M(0x687744,.0217),dirt=new M(0x5b4938,.0217);
    under(199.868,203.55,-556.931,-511.759,.152,ash);
    for(const [a,b,y,w] of [[203.656,210.483,-557.109,5.119],[203.64,210.45,-548.846,5.062],
      [203.712,210.266,-540.306,2.626],[203.716,209.663,-537.523,3.871],
      [203.783,210.321,-528.99,2.96],[203.786,210.704,-524.988,4.561],
      [203.823,210.424,-517.711,5.603]]){
      under(a,b,y,y+w,.154,green);
      under(a+.059,b+.022,y+.132,y+1.176,.16,stone);
      const end=b-a;
      for(let j=0;j<4;j++){
        const p=a+.116+j*(end-.191)/4;
        under(p,p+(end-.191)/4-.025,y+.143,y+1.155,.163,limestone);
      }
      under(b-2.624,b-.12,y+w-.983,y+w-.054,.166,dirt);
      raisedPlanting(b-2.456,b-.191,.168,Math.abs(Math.round(y))%4,y+w+.327);
    }
    for(const [x,y]of [[202.123,-548.342],[202.313,-521.327],[206.135,-515.68]])
      pipe(x,y,.148,.177,.533,dirt,9);
    // Low roofs over the rear kitchens. Each section stays inside
    // its own return; the terrace ridge continues uninterrupted.
    for(const [x,y,end,back,k] of [
      [211.113,-557.119,-551.49,214.346,1],[211.012,-548.779,-543.217,214.245,0],
      [210.847,-540.396,-537.853,214.238,2],[210.179,-537.464,-533.71,214.201,0],
      [204.115,-533.315,-529.546,213.916,1],[210.922,-529.117,-526.364,214.285,2],
      [211.211,-524.949,-520.351,214.171,1],[211.146,-517.824,-512.113,214.141,0]]){
      const low=z+.153+.076*k,high=low+.417+.053*k;
      quad(v(x,y,low),v(back,y,high),v(back,end,high),v(x,end,low),k===2?ash:lead);
      for(const [u,j]of [[x,low],[back,high]])quad(v(u,y,z-.051),v(u,end,z-.051),v(u,end,j),v(u,y,j),wall.brown);
      for(const f of [y,end])quad(v(x,f,z-.037),v(back,f,z-.037),v(back,f,high),v(x,f,low),wall.ox);
      for(let f=y+.073;f<end;f+=.708)rod(v(x,f,low+.017),v(back,f,high+.017),.021,zinc,4);
      rod(v(x-.019,y,low),v(x-.019,end,low),.069,lead,6);
      pipe(x+.738,end-.636,z,high+.342,.108,lead);
      pipe(x+.738,end-.636,high+.29,high+.397,.139,zinc);
    }
  }
  const center = (l + b) / 2,
    cy = (f + t) / 2;
  for (const k of [0, -1, 1]) {
    const x = dim ? l + (center - l) * 0.616 : mid + k * 0.53,
      y = dim ? mid + k * 0.53 : f + (cy - f) * 0.703;
    if (!inside(x, y, r)) continue;
    B(x - 0.287, y - 0.232, z - 0.04, x + 0.281, y + 0.23, h + rise * 0.47 + 0.636, m);
    B(x - 0.334, y - 0.295, h + rise * 0.47 + 0.616, x + 0.331, y + 0.294, h + rise * 0.47 + 0.742, limestone);
    for (const q of [x - 0.14, x + 0.14]) pipe(q, y, h + rise * 0.47 + 0.736, h + rise * 0.47 + 0.93, 0.079, tar);
    break;
  }
}
function condenser(x, y, h) {
  B(x - 0.72, y - 0.598, h, x + 0.72, y + 0.59, h + 0.16, lead);
  B(x - 0.64, y - 0.524, h + 0.156, x + 0.638, y + 0.52, h + 0.826, enamel);
  for (let i = 0; i < 5; i++)
    panel(x - 0.576, x + 0.576, y - 0.528, h + 0.218 + i * 0.092, h + 0.257 + i * 0.092, iron);
  pipe(x, y, h + 0.821, h + 0.898, 0.411, shadow, 12);
  for (let j = -3; j <= 3; j++)
    B(x - 0.366, y + 0.093 * j, h + 0.897, x + 0.367, y + 0.093 * j + 0.013, h + 0.909, zinc);
}
// Aerial limits of the paved lane, meadow and clipped house returns.
// Crowns link to the same sites used by the route collision plan.
function glasgowYard(){
  const m=new M(0x718455,.0217),dark=new M(0x5b713d,.0217),soil=new M(0x694f39,.0217);
  under(231.931,250.714,-555.613,-536.791,.152,m);
  under(240.124,244.617,-536.766,-527.28,.152,dark);
  under(231.971,239.878,-539.64,-536.792,.159,ash);
  under(235.226,240.261,-549.82,-539.644,.16,stone);
  for(let k=0;k<6;k++){
    const y=-549.739+k*1.673;
    under(235.261,236.811,y,y+1.647,.166,limestone);
    under(236.837,240.223,y,y+1.647,.166,ash);
  }
  for(let k=0;k<7;k++){
    const x=232.101+k*1.107;
    under(x,x+1.082,-539.611,-536.828,.164,limestone);
  }
  for(const [x,y]of [[234.33,-548.915],[241.285,-537.948],[248.74,-551.077],
      [235.83,-542.16],[244.268,-541.398]]){
    pipe(x,y,.124,.174,.714,soil,11);
    pipe(x,y,.168,.179,.487,dark,10);
  }
  for(const [a,b,y]of [[241.284,247.553,-554.657]]){
    under(a,b,y-.544,y+.441,.167,soil);
    raisedPlanting(a,b,.168,y<-530?1:3,y+.76);
  }
}
export function roofs(id, r, h) {
  if(id===141166)westCourt();
  if(id===141118){
    // North gable, hipped south end and west roof light, east of
    // Glasgow. The survey height represents the roof, not the cornice.
    glasgowYard();
    const z=eaves(id,h),a=v(235.36,-527.11975,h+.982),b=v(235.416,-533.472,h+.982);
    const [p,q,u,k,t,y]=r.map(([x,y])=>v(x,y,z));
    quad(p,q,b,a,wall.rust);tri(p,a,y,wall.brick);
    tri(q,u,b,wall.ox);tri(u,k,b,wall.ox);
    tri(k,t,b,wall.clay);quad(t,y,a,b,wall.red);
    for(const [j,l]of [[a,p],[b,q],[a,y],[b,u],[a,b]])rod(j,l,.078,wall.brown,6);
    r.forEach((p,i)=>span(p,r[(i+1)%r.length],w=>{
      B(-.038,-.187,z-.113,w+.031,.091,z+.004,cream);
      B(-.037,-.211,z-.033,w+.038,.073,z+.025,lead);
      if(i!==0)return;
      for(const x of [.176,w-.159])pipe(x,-.102,.145,z,.063,lead);
      const l=3.586,u=5.704,mid=(l+u)/2;
      B(l,.319,z,u,2.356,z+.925,wall.rose);
      panel(l+.21,u-.21,.291,z+.198,z+.857,glass);
      for(const x of [l+.181,mid,u-.181])B(x-.036,.232,z+.16,x+.035,.325,z+.879,cream);
      B(l+.081,.163,z+.103,u-.091,.36,z+.227,limestone);
      const left=v(l-.126,.16,z+.896),right=v(u+.126,.16,z+.896),tip=v(mid,.16,z+1.355);
      tri(left,right,tip,cream);
      for(const [j,k]of [[left,tip],[tip,right]]){
        quad(j,k,v(k.x,3.1,k.z),v(j.x,3.1,j.z),wall.rust);
        rod(j,k,.066,lead,6);
      }
    }));
    B(237.83,-531.153,z,238.339,-530.574,h+.947,wall.brown);
    B(237.771,-531.219,h+.886,238.397,-530.491,h+1.031,limestone);
    pipe(238.063,-530.817,h+1.027,h+1.259,.116,lead);
    return;
  }
  if(glenYard(id,h))return;
  if(id===141258){
    // Four bright roof units and two runs across the membrane in the
    // City colour ortho (2025, 8 cm). Duct profile and heights inferred.
    for(const [x,y] of [[222.24,-825.8],[226.33,-825.48],[222.17,-831.77],[226.04,-831.64]])condenser(x,y,h);
    for(const [x,y,u,w]of [[222.24,-825.8,226.33,-825.48],[222.17,-831.77,226.04,-831.64]]){
      for(const dx of [.871,1.937,2.927])B(x+dx-.049,y-.243,h,x+dx+.048,y+.241,h+.127,zinc);
      for(const dz of [.184,.269])rod(v(x+.544,y,h+dz),v(u-.543,w,h+dz),.037,lead,7);
    }
    for(const [u,y] of [[217.871,-818.567],[219.63,-820.418],[220.431,-822.639]]){
      B(u-.206,y-.199,h,u+.203,y+.202,h+.218,iron);
      B(u-.241,y-.242,h+.193,u+.239,y+.233,h+.278,zinc);
    }
    r.forEach((p,i)=>span(p,r[(i+1)%r.length],w=>{
      B(0,.032,h-.022,w,.171,h+.132,stone);
      B(0,.016,h+.131,w,.197,h+.179,lead);
    }));
    return;
  }
  if(id===141262){
    // Keep the surveyed service strip and west rear membrane. The 119
    // extension covers the east half, with a separate dormer pair above.
    const z=h-.463;
    roofPlate(r,z,tar);
    r.forEach((p,i)=>span(p,r[(i+1)%r.length],w=>{
      B(0,.012,z-.099,w,.164,z+.246,wall.rust);
      B(0,-.04,z+.234,w,.193,z+.317,lead);
    }));
    B(261.557,-762.49,z,261.753,-753.978,z+.281,wall.brown);
    for(const [x,y,s]of [[258.43,-767.309,.712]]){
      B(x-s*.566,y-.501,z,x+s*.566,y+.534,z+.203,zinc);
      B(x-s*.478,y-.417,z+.189,x+s*.478,y+.443,z+.253,lead);
      B(x-s*.413,y-.35,z+.248,x+s*.413,y+.371,z+.276,glass);
      B(x-.023,y-.403,z+.261,x+.023,y+.428,z+.304,zinc);
    }
    for(const [x,y]of [[257.863,-762.84],[259.479,-770.314]]){
      pipe(x,y,z,z+.395,.088,zinc,8);pipe(x,y,z+.391,z+.471,.146,lead,8);
    }
    return;
  }
  const meta = sidePlaces[id];
  if (meta?.[5]) return pitchRoof(id, r, h, meta[5], wall[meta[1]], paint[meta[2]]);
  if (roofStarts[id]) return;
  const [x, y, a, b] = bounds(r);
  // Only place a fan if the four curb corners clear the complete roof.
  const free = (p, q) => pair.every((i) => pair.every((j) => inside(p + i * 0.87, q + j * 0.77, r)));
  for (const [u, t] of [
    [0.52, 0.51],
    [0.38, 0.74],
    [0.61, 0.29],
    [0.39, 0.31],
    [0.74, 0.61],
  ]) {
    const p = x + u * (a - x),
      q = y + t * (b - y);
    if (!free(p, q)) continue;
    if (Math.min(a - x, b - y) > 4.28) condenser(p, q, h);
    else pipe(p, q, h, h + 0.573, 0.106, zinc);
    break;
  }
  for (const [key, rows] of baysByWall) {
    if (!key.startsWith(id + '/')) continue;
    const i = Number(key.split('/')[1]);
    const [xx, yy] = r[i],
      [aa, bb] = r[(i + 1) % r.length],
      w = Math.hypot(xx - aa, yy - bb);
    for (const bay of rows) {
      if (
        !['pot', 'pho', 'noodle', 'bbq', 'dim', 'dumpling', 'pizza', 'donut', 'sub', 'burger', 'bakery'].includes(
          bay.use,
        )
      )
        continue;
      const s = (bay.start + bay.end) / 2,
        d = Math.min(9.5, Math.min(a - x, b - y) * 0.73);
      const p = xx + ((aa - xx) * s - (bb - yy) * d) / w,
        q = yy + ((bb - yy) * s + (aa - xx) * d) / w;
      if (!free(p, q)) continue;
      B(p - 0.406, q - 0.389, h, p + 0.401, q + 0.389, h + 0.38, ash);
      pipe(p, q, h + 0.38, h + 0.979, 0.213, zinc);
      pipe(p, q, h + 0.979, h + 1.134, 0.394, iron, 9);
      pipe(p, q, h + 1.136, h + 1.371, 0.291, zinc, 9);
    }
  }
}

function letterbox(x, y, h, m) {
  B(x - 0.169, y - 0.131, h, x + 0.169, y, h + 0.238, m);
  B(x - 0.18, y - 0.149, h + 0.206, x + 0.18, y + 0.008, h + 0.259, m);
  panel(x - 0.112, x + 0.109, y - 0.133, h + 0.099, h + 0.143, brass);
  panel(x - 0.097, x + 0.094, y - 0.135, h + 0.11, h + 0.128, shadow);
}
function sconce(x, y, z, trim) {
  B(x - 0.042, y - 0.081, z - 0.13, x + 0.04, y + 0.037, z + 0.074, iron);
  pipe(x, y - 0.114, z - 0.127, z + 0.114, 0.078, glow, 6);
  for (const u of [z - 0.142, z + 0.096]) pipe(x, y - 0.114, u, u + 0.047, 0.101, trim, 6);
  rod(v(x, y - 0.114, z + 0.145), v(x, y - 0.114, z + 0.221), 0.104, trim, 6, 0.014);
}
// Common door leaf hardware is in metres. The above-door light, lock plate,
// hinges and mail flap are separate from the stiles and painted panels.
export function doorLeaf(x, y, z, t, width, trim, commercial = false, front = 0, lobby = 0) {
  const l = x - width / 2,
    r = x + width / 2,
    head = t - (t - z) * 0.18,
    gl = doorSill(z, t, commercial);
  B(l, y, z, r, y + 0.093, gl, trim);
  panel(l + 0.046, r - 0.044, y + 0.074, gl, head, glass);
  if(lobby){
    // 123 D’Arcy: both jambs return to the lobby door. No opaque panel
    // in the clear opening. Side lights and mail slots remain separate.
    const a=l+.044,b=r-.043;
    for(const s of [a,b])side(s,y+.441,y+lobby,gl,head,limestone,s===b);
    under(a,b,y+.441,y+lobby,gl,stone);under(a,b,y+.441,y+lobby,head,lead,true);
    panel(a,b,y+lobby,gl,head,maple);
    casing(a+.043,b-.047,y+lobby-.07,gl+.064,head-.064,paint.bottle,.067);
    panel(a+.092,b-.094,y+lobby-.023,gl+.293,head-.139,glass);
    B(a+.113,y+lobby-.105,gl+.427,b-.119,y+lobby-.044,gl+.481,brass);
    for(const d of [.64,1.344]){
      B(a+.041,y+d,head-.043,b-.04,y+d+.233,head,glow);
      panel(a+.103,b-.109,y+d+.012,head-.061,head-.038,glow);
    }
    for(const [x0,x1]of [[a,a+.066],[b-.075,b]]){
      B(x0,y+.773,gl,x1,y+.868,head,paint.bottle);
      B(x0,y+1.864,gl,x1,y+1.951,head,brass);
    }
  }else panel(l + 0.044, r - 0.043, y + 0.44, gl, head, deep);
  // Enclose all four reveals behind the lite. An oblique view above a
  // doorstep can otherwise miss the back entirely and exit the next wall.
  side(l+.044,y+.069,y+.441,gl,head,trim);
  side(r-.043,y+.069,y+.441,gl,head,trim,true);
  under(l+.044,r-.043,y+.069,y+.441,head,lead,true);
  under(l+.044,r-.043,y+.069,y+.441,gl,trim);
  casing(l, r, y - 0.006, z, head, trim, 0.082);
  for (const u of [l, r - 0.071]) stile(u, y - 0.019, z, u + 0.071, y + 0.101, head, trim);
  rail(l, y - 0.029, head - 0.094, r, y + 0.069, head + 0.022, trim);
  lights(l, r, head + 0.019, t, commercial ? 2 : 3, trim, y, 0.39);
  if(front){
    // Same clear opening and latch as the survey plan. Distinguish the
    // two Huron addresses from their secondary entrance and the much
    // narrower, south-facing Baldwin door. Panel design is inferred.
    const wood=front===120?maple:front===118?paint.spruce:front===116?cream:trim;
    if(front===116){
      for(let j=0;j<3;j++){
        const h=z+.141+.252*j;
        casing(l+.133,r-.14,y-.019,h,h+.206,wood,.018);
        panel(l+.152,r-.156,y-.014,h+.025,h+.182,trim);
      }
      for(const u of [x-.133,x+.133])stile(u-.014,y-.021,gl,u+.016,y+.079,head-.061,wood);
      rail(l+.083,y-.013,head-.301,r-.086,y+.083,head-.274,wood);
    }else if(front===118){
      for(const u of [l+.133,x+.038]){
        casing(u,u+width*.296,y-.014,z+.169,gl-.189,wood,.028);
        panel(u+.041,u+width*.296-.043,y-.018,z+.198,gl-.223,paint.bottle);
      }
      for(const u of [l+.162,r-.163])stile(u-.016,y-.017,gl,u+.016,y+.076,head-.031,wood);
      for(const h of [gl+.149,head-.207])rail(l+.078,y-.017,h,r-.081,y+.068,h+.023,wood);
    }else if(front===120){
      for(let j=0;j<5;j++){
        const u=l+.13+j*(width-.26)/5;
        B(u,y-.017,z+.139,u+(width-.26)/5-.009,y+.002,gl-.077,j%2?trim:ink);
      }
      casing(l+.104,r-.106,y-.021,z+.113,gl-.057,wood,.024);
      for(const [p,q]of [[l+.111,x],[x,r-.112]]){
        tube(v(p,y+.018,gl+.349),v(q,y+.018,head-.177),.014,wood,6);
        tube(v(p,y+.018,head-.177),v(q,y+.018,gl+.349),.014,wood,6);
      }
      rail(l+.068,y-.022,gl+.335,r-.068,y+.074,gl+.367,wood);
    }else{
      for(const h of [z+.163,z+.556])casing(l+.123,r-.126,y-.023,h,h+.318,wood,.024);
      rail(l+.07,y-.021,head-.314,r-.074,y+.069,head-.282,wood);
    }
    // Short reveal, closed room end and an offset reading light.
    const u=x+(front===118?.187:-.167);
    B(u-.112,y+.212,gl,u+.116,y+.39,gl+.048,wood);
    pipe(u,y+.311,gl+.043,gl+.216,.014,brass,6);
    rod(v(u,y+.311,gl+.189),v(u,y+.311,gl+.32),.086,front===120?ash:glow,8,.048);
  }else if (!commercial) {
    for (const q of [l + 0.114, x + 0.035]) {
      casing(q, q + width * 0.31, y - 0.013, z + 0.191, gl - 0.154, brass, 0.014);
      panel(q + 0.022, q + width * 0.31 - 0.022, y - 0.01, z + 0.219, gl - 0.179, trim);
    }
    panel(l + 0.042, r - 0.042, y - 0.015, gl + 0.349, gl + 0.381, trim);
    panel(x - 0.018, x + 0.018, y - 0.017, gl, head, trim);
    B(x - 0.112, y - 0.049, gl - 0.124, x + 0.11, y, gl - 0.067, brass);
    panel(x - 0.088, x + 0.088, y - 0.052, gl - 0.109, gl - 0.088, shadow);
  } else B(l, y - 0.026, z + 0.03, r, y, z + 0.194, satin);
  for (const u of [z + 0.285, head - 0.236]) pipe(l + 0.018, y - 0.047, u, u + 0.124, 0.014, brass, 5);
  B(r - 0.105, y - 0.037, z + 0.881, r - 0.028, y, z + 1.16, brass);
  pull(r - 0.067, y - 0.041, z + 0.974, commercial ? satin : brass, commercial ? 0.417 : 0.139);
  ellipse(r - 0.067, y - 0.04, z + 0.935, 0.026, 0.026, ink, 7);
}
function doorSill(z, t, isStore) {
  return isStore ? z + 0.264 : z + (t - z) * 0.435;
}
function porch(x, z, u, w, trim, continuous, type) {
  const half = Math.min(0.948, w * 0.483),
    left = x - half,
    right = x + half;
  const deck = 0.711;
  B(left, -0.646, 0.081, right, 0.09, deck, stone);
  for (let i = 0; i < 3; i++) {
    const y = -1.235 + 0.198 * i,
      t = 0.282 + 0.143 * i;
    B(left, y, 0.092, right, y + 0.201, t, ash);
    B(left - 0.008, y - 0.021, t - 0.041, right + 0.009, y + 0.225, t + 0.005, limestone);
  }
  for (const s of pair) {
    const p = x + s * (half - 0.071);
    B(p - 0.076, -0.601, deck, p + 0.073, -0.453, deck + 0.764, wall.brick);
    for (const h of [deck + 0.673, deck + 0.761, u - 0.395])
      B(p - 0.092, -0.616, h, p + 0.092, -0.431, h + 0.065, cream);
    B(p - 0.051, -0.574, deck + 0.789, p + 0.051, -0.478, u - 0.235, trim);
    rod(v(p, -0.539, deck + 0.753), v(p, -1.204, 1.104), 0.028, iron, 6);
    for (let k = 0; k < 4; k++) pipe(p, -0.651 - 0.18 * k, 0.558 - k * 0.113, 1.42 - k * 0.106, 0.015, iron, 5);
  }
  if (continuous||type&&cap(x,half,u,type,trim)) return;
  B(left - 0.064, -0.849, u - 0.253, right + 0.064, 0.014, u - 0.156, trim);
  tri(v(left - 0.056, -0.837, u - 0.149), v(right + 0.056, -0.837, u - 0.149), v(x, -0.837, u + 0.18), cream);
  for (const d of [left - 0.109, right + 0.109]){
    const a=v(d,-.938,u-.156), b=v(x,-.938,u+.183), c=v(x,.041,u+.183), t=v(d,.041,u-.156);
    if(d<x)quad(a,b,c,t,roof);else quad(a,t,c,b,roof);
  }
}
export function entrance(a, b, z, t, m, trim, no, mode = 'd', continuous = false, type='', site=0) {
  const w = b - a,
    x = (a + b) / 2,
    withPorch = mode === 'p',
    commerce = mode === 'g';
  const half = Math.min(w * 0.384, commerce ? 0.677 : 0.533),
    l = x - half,
    r = x + half;
  const depth = sideDepth[mode] || 0.324,
    deck = (site===140942 ? huronDeck(no) : undefined) ?? (withPorch ? 0.711 : commerce ? 0.167 : 0.309);
  // These openings sit on the surveyed door axes. Keep jambs, deck
  // and sill depth shared with the walking model. See HCD vol.2 p.124
  // for 71 and p.198 for the long low shop addition on Kensington.
  const k71=site===140110&&no==='71',
    k61=site===140653&&no==='61',
    kHalf=site===140653&&no==='61 1/2',
    b144=site===140515&&no==='144',
    b146=site===140515&&no==='146';
  if(k71)trim=ink;
  if(b144)trim=paint.bottle;
  if(b146)trim=paint.bronze;
  const top = Math.min(t - 0.245, deck + 2.426);
  panel(a, l, 0, z, t, m);
  panel(r, b, 0, z, t, m);
  panel(l, r, 0, top, t, m);
  panel(l, r, 0, z, deck, m);
  for (const u of [l, r]) side(u, 0, depth, deck, top, sandstone, u === r);
  under(l, r, 0, depth, top, limestone, true);
  B(l - 0.087, -0.176, 0.104, r + 0.087, depth + 0.166, deck, stone);
  B(l - 0.092, -0.204, deck - 0.047, r + 0.092, depth + 0.173, deck + 0.011, limestone);
  for (const u of [l, r]) stile(u - 0.047, depth - 0.043, deck, u + 0.048, depth + 0.07, top, trim);
  const local=site===140942?(Number(no)||-1):site===141067?120:0;
  doorLeaf(x, depth, deck + 0.009, top, half * 2 - 0.073, trim, commerce||k71||k61||b146,local);
  if(k71){
    // The fascia continues over the tucked-away left entrance. A
    // dark red header fills the interval between leaf and canopy.
    B(a+.012,-.086,top-.008,b+.006,.031,t-.884,paint.wine);
    for(const u of [a+.046,b-.048])
      stile(u-.03,-.102,deck,u+.031,.01,t-.891,iron);
    B(l-.031,-.129,top-.027,r+.042,.012,top+.037,iron);
    panel(l+.074,r-.088,depth-.043,deck+.266,deck+.401,lead);
  }else if(kHalf){
    // Upstairs access, with a narrow painted surround and a mail slot.
    for(const u of [l-.061,r+.059])stile(u-.041,-.079,deck,u+.041,.038,top+.238,paint.ivory);
    B(l-.102,-.091,top-.02,r+.101,.044,top+.196,paint.ivory);
    for(const u of [l+.065,r-.115])
      B(u,-.134,top+.043,u+.049,-.083,top+.139,lead);
    B(l+.087,depth-.066,deck+.736,r-.1,depth-.002,deck+.843,lead);
    panel(l+.144,r-.155,depth-.073,deck+.771,deck+.809,ink);
  }else if(k61||b144){
    B(a+.046,-.197,top-.046,b-.059,.035,top+.139,trim);
    rail(l-.018,-.204,top-.076,r+.024,-.18,top-.039,glow);
    for(const u of [l-.052,r+.036])
      B(u-.034,-.157,top-.217,u+.033,-.052,top-.039,trim);
  }else if(b146){
    B(l-.058,-.092,top-.006,r+.047,.044,top+.223,m);
    for(let k=0;k<9;k++){
      const u=l-.053+k*(r-l+.093)/9;
      B(u,-.116,top+.013,u+(r-l+.093)/9-.009,-.091,top+.212,k%3===1?wall.red:m);
    }
    ledge(l-.093,r+.083,.198,top+.22,.063,lead);
  }else B(l - 0.109, -0.112, top - 0.013, r + 0.108, 0.108, top + 0.154, limestone);
  const plateZ = Math.min(top - 0.113, deck + 2.278);
  if (no) B(x - 0.263, depth - 0.065, plateZ - 0.088, x + 0.263, depth - 0.026, plateZ + 0.087, ink);
  if (no==='61 1/2') {
    const y=depth-.07;
    line('61',x-.075,y,plateZ,.231,.109,cream,0);
    line('1',x+.108,y,plateZ+.043,.06,.058,cream,0);
    line('2',x+.108,y,plateZ-.043,.06,.058,cream,0);
    panel(x+.071,x+.145,y,plateZ-.005,plateZ+.005,cream);
  } else if (no) line(no.split('–')[0].split(' ')[0], x, depth - 0.07, plateZ, 0.435, 0.105, cream, 0);
  B(l - 0.085, -0.042, deck + 1.102, l + 0.007, 0.01, deck + 1.283, brass);
  ellipse(l - 0.037, -0.047, deck + 1.17, 0.04, 0.04, ink, 8);
  // Individual light fixtures and mail drops on the wall returns. Keep
  // brackets entirely outside the clear width of the opening.
  const leftLamp=site===140942&&no==='116'||site===140153||site===140987||site===141111||no==='26B'||site===140653&&no==='61'||site===140110&&no==='75'||site===140515&&no==='138';
  if(k71)return;
  if(site===140110&&no==='77'){
    const tone=no==='144'||no==='71'?iron:brass;
    if(no==='144'||no==='77'){
      B(l-.119,-.208,top+.033,r+.112,-.089,top+.134,tone);
      for(const u of [l-.056,r+.058])B(u-.049,-.182,top-.169,u+.049,-.053,top+.068,tone);
    }else{
      for(let j=-3;j<=3;j++){
        const u=x+j*half*.289;
        B(u-half*.129,-.144,top+.011,u+half*.13,-.081,top+.139,j===0?brass:stone);
      }
    }
  }
  if(site===140942&&no==='116'){
    for(const q of [l-.125,r+.036])B(q,-.132,deck,q+.091,.032,top+.177,cream);
    ledge(l-.178,r+.178,.229,top+.142,.124,lead);
    for(const q of [l+.062,r-.201])B(q,-.136,top-.177,q+.141,-.049,top+.117,stone);
  }
  const lamp=leftLamp?l-.117:r+.117;
  if(kHalf||b146){
    const u=l-.122, z=deck+1.716;
    B(u-.055,-.121,z-.036,u+.066,.028,z+.077,lead);
    pipe(u,-.15,z-.135,z+.096,.063,glow,8);
    pipe(u,-.15,z+.091,z+.14,.087,lead,8);
    return;
  }
  if(k61||b144){
    B(r+.044,-.066,deck+1.12,r+.145,.011,deck+1.347,lead);
    panel(r+.058,r+.131,-.069,deck+1.247,deck+1.319,ink);
    return;
  }
  if(leftLamp||site===140914||site===141263||no==='26A'){
    const h=deck+(leftLamp?1.812:1.931);
    const metal=leftLamp?brass:iron;
    B(lamp-.063,-.116,h-.178,lamp+.063,.017,h+.153,metal);
    B(lamp-.051,-.149,h-.117,lamp+.051,-.114,h+.122,glow);
    for(const g of [h-.133,h-.041,h+.134])B(lamp-.07,-.163,g,lamp+.07,-.096,g+.013,metal);
  }else sconce(r + 0.076, -0.046, deck + 1.85, iron);
  if(site===140942&&no==='114'||site===141122||site===140945||site===140880||no==='26C'||site===140653&&no==='63'||site===140110&&no==='71'||site===140515&&no==='144'){
    const u=a+(l-a)*.52;
    if(l-a>.273){
      B(u-.121,-.129,deck+.843,u+.121,.012,deck+1.247,iron);
      for(const h of [deck+.918,deck+1.117]){
        panel(u-.099,u+.099,-.132,h-.023,h+.033,brass);
        panel(u-.082,u+.084,-.136,h-.009,h+.015,ink);
      }
    }
  }else if (w > 1.74) letterbox(leftLamp?(b+r)*.5:a+(l-a)*.51,-.021,deck+(leftLamp?1.087:.982),leftLamp?iron:trim);
  if(site===140942&&huronDeck(no))huronPorch(no,top);
  else if (withPorch) porch(x, deck, top + 0.112, w, trim, continuous,type);
  else if (commerce) shade(a + 0.067, b - 0.067, -0.044, top + 0.243, 0.669, 0.113, trim, cream);
}
function sideBay(a, b, z, t, m, trim, kind, label, id,i,j) {
  const x = (a + b) / 2,
    w = b - a;
  if ((kind === 'd' || kind === 'p') && courtDoor(id,i,j,a,b,t,m,trim,label,kind==='p')){
    if(kind==='p') porch(x,.711,Math.min(t-.245,.711+2.426)+.112,w,trim,false,id===141260?'hip':i===30?'flat':'turned');
    return;
  }
  if (kind === 'd' || kind === 'p') return entrance(a, b, z, t, m, trim, label, kind, hasVeranda(id)||id===141262&&i===7||id===140880&&[55,59,63].includes(i),porchCap(id,i,j),id);
  if (kind === 'b') {
    const half = Math.min(w * 0.483, 1.126);
    panel(a, b, 0.022, z, t, m);
    B(x - half * 0.83, -0.435, 0.081, x + half * 0.83, 0.011, 0.614, stone);
    oriel(x, 0, 0.512, t - 0.282, half, porchDepth.b, trim);
    for (const sign of pair)
      B(x + sign * half * 0.585 - 0.043, -0.57, 0.542, x + sign * half * 0.585 + 0.041, -0.468, t - 0.231, trim);
    B(x - half - 0.023, -0.639, t - 0.314, x + half + 0.023, 0.053, t - 0.216, lead);
    return;
  }
  if (kind === 'g') {
    const baldwin=id===140515&&i===1, kensington=id===140110&&i===1;
    const frame=baldwin?(j===0?paint.bottle:j===4?lead:trim):kensington&&j===3?paint.bronze:trim;
    sash(a,b,z,t,m,'g',frame,baldwin?stone:limestone);
    if(id===140110&&i===3&&j===3){
      // One shared red valance over entry and display, no second hood.
      const bar=t-.986;
      rail(a+.146,-.086,bar-.038,b-.145,.087,bar+.042,iron);
      for(const u of [x-w*.192,x+w*.197])
        stile(u-.014,-.048,bar-.461,u+.014,.073,bar-.037,iron);
    }else if(baldwin){
      // Recessed lights above the display have a continuous rail, but
      // the side posts belong to the individual shop, not the whole row.
      const y=t-(t-z)*.098, r=Math.min(2.43,w*.446);
      const h=y-(j===6?.748:j===4?.534:.623);
      rail(x-r,.021,h-.035,x+r,.121,h+.032,frame);
      const count=j===6?6:j===2?2:3;
      for(let k=1;k<count;k++){
        const q=x-r+2*r*k/count;
        stile(q-.018,.022,h,q+.019,.098,y-.038,frame);
      }
      if(j===0||j===6)shade(a+.026,b-.024,-.073,t-.274,j===0?.837:.627,.31,frame,cream);
    }else if(kensington&&j===4){
      ledge(a+.069,b-.069,.278,t-.329,.076,lead);
      for(const q of [a+.204,b-.217])B(q-.052,-.172,t-.534,q+.052,.015,t-.328,cream);
    }else shade(a+.026,b-.024,-.073,t-.274,kensington&&j===3?1.038:.837,.31,frame,cream);
    return;
  }
  sash(a, b, z, t, m, kind, trim, limestone);
}
function serviceBay(a, b, h, m) {
  const width = b - a,
    l = a + 0.169,
    r = b - 0.169,
    t = Math.min(h - 0.184, 2.791);
  panel(a, l, 0, 0, h, m);
  panel(r, b, 0, 0, h, m);
  panel(l, r, 0, t, h, m);
  side(l, 0, 0.203, 0.11, t, zinc);
  side(r, 0, 0.203, 0.11, t, zinc, true);
  under(l, r, 0, 0.218, t, iron, true);
  B(l, 0.128, 0.036, r, 0.21, t, ash);
  for (let z = 0.242; z < t; z += 0.171) panel(l, r, 0.122, z - 0.023, z + 0.004, zinc);
  for (const x of [l, r]) B(x - 0.057, -0.073, 0.092, x + 0.057, 0.157, t + 0.061, lead);
  B(l - 0.112, -0.181, t - 0.071, r + 0.107, 0.091, t + 0.116, zinc);
  B(l + 0.136, 0.081, 0.873, l + 0.332, 0.128, 1.074, iron);
  ellipse(l + 0.231, 0.079, 0.971, 0.074, 0.074, brass, 8);
  if (width > 2.43) for (const x of [l + 0.159, r - 0.159]) pipe(x, -0.246, 0.132, 0.746, 0.056, paint.mango);
}
export function backWall(id, r, i, w, h, z = 0) {
  if(!z && id===141118 && i===5)return coachNorth(w,h);
  if(!z && id===141166 && huronB(i,w,h))return;
  if(!z)frontGarden(id,i,w);
  if(!z&&id===140942&&i===9)huronGarden();
  if(id===140470&&i===5)return nassauTwo(w,h);
  if(id===141258&&i===1)return darcyHall(w,h);
  if(id===141258&&i===3){
    // Interior party wall: the taller rear building owns the upper band.
    panel(0,w,0,.022,h,wall.scarlet);
    return;
  }
  if(id===141259&&i===1){
    panel(0,w,0,sites[141258][0],h,wall.clay);
    rail(0,-.041,h-.242,w,.068,h-.141,iron);
    return;
  }
  if(!z&&id===141067&&i===0){
    // 120 Baldwin. The front is only one bay wide. Its east wall
    // turns twice behind the shop line, along the local service passage.
    let a=0;
    for(const [b,kind]of [[2.281,'end'],[5.127,'dining'],[8.663,'masonry'],[13.738,'stair'],[w,'kitchen']]){
      if(kind==='end'||kind==='masonry'){
        panel(a,b,0,.016,h,wall.sand);
        if(kind==='masonry'){
          B(a+.378,-.13,.77,a+1.106,.048,1.463,lead);
          for(let j=0;j<7;j++)B(a+.426,-.167,.839+.074*j,a+1.062,-.119,.861+.074*j,zinc);
          for(const u of [a+.481,a+.956])pipe(u,-.077,1.41,h-.193,.035,zinc,6);
        }
      }else {
        const sill=kind==='stair'?1.523:kind==='kitchen'?1.154:.757;
        for(let j=0;j<3;j++){
          const z=h*j/3,t=h*(j+1)/3,l=a+.493,r=b-(kind==='stair'?1.795:.548);
          const lo=z+sill,hi=t-.482;
          panel(a,l,0,z,t,wall.sand);panel(r,b,0,z,t,wall.sand);
          panel(l,r,0,z,lo,wall.sand);panel(l,r,0,hi,t,wall.sand);
          lights(l,r,lo,hi,kind==='kitchen'?3:2,iron,.048,1.347);
          B(l-.061,-.134,lo-.098,r+.079,.214,lo,stone);
          B(l-.072,-.048,hi,r+.082,.127,hi+.161,wall.gold);
          B(l+.096,.493,lo+.284,r-.08,1.176,lo+.332,maple);
          for(const u of [l+.301,r-.348]){
            pipe(u,.682,lo+.32,lo+.513,.078,j?cream:wall.rose);
            pipe(u,.682,lo+.489,lo+.646,.026,j?iron:paint.bottle);
          }
        }
      }
      a=b;
    }
    for(const z of [3.41,6.943,h-.171])ledge(0,w,.092,z,.103,limestone);
    pipe(w-.154,-.084,.154,h,.058,lead);
    return;
  }
  if(!z&&id===140895&&(i===20||i===22))return glasgowPair(i,w,h,doorLeaf);
  if(!z&&glenFront(id,i,w,h,doorLeaf))return;
  if(!z&&darcyWest(id,i,w,h,doorLeaf))return;
  if (!z && workshopWall(id,i,w,h))return;
  if (!z && id===140653 && i===0) return kensingtonWest(w,h,entrance);
  if (!z && oxfordWall(id,i,w,h,entrance)) return;
  if (h160(id, i, w, h, entrance)) return;
  if (id === 140868 && i === 9) return lcboWall(w, h);
  if (returnWall(id, i, w, h)) return;
  const survey = sidePlaces[id],
    service = yards[id],
    model = survey || service;
  if (z) {
    if (w > 35) {
      const n = Math.ceil(w / 28);
      for (let k = 0; k < n; k++)
        span([(w * k) / n, 0], [(w * (k + 1)) / n, 0], (len) => backWall(id, r, i, len, h, z));
      return;
    }
    panel(0, w, 0, z, h, wall.grey);
    if (w > 4.4) {
      const n = Math.round(w / 1.14);
      panel(0.233, w - 0.233, -0.025, z + 0.265, h - 0.259, iron);
      for (let j = 0; j <= n; j++)
        B(
          0.232 + ((w - 0.464) * j) / n - 0.026,
          -0.061,
          z + 0.261,
          0.232 + ((w - 0.464) * j) / n + 0.027,
          0,
          h - 0.222,
          enamel,
        );
      for (let k = z + 0.376; k < h - 0.23; k += 0.173) panel(0.231, w - 0.231, -0.064, k, k + 0.026, zinc);
    }
    ledge(0, w, 0.074, h - 0.128, 0.151, lead);
    return;
  }
  const street = r.flatMap((_, k) => baysByWall.get(id + '/' + k) || []);
  const m =
    id === 140516
      ? paint.yellow
      : id === 140233
        ? wall.grey
        : id === 140221
          ? wall.scarlet
          : id === 141167
            ? wall.sand
            : wall[model?.[1] || street[0]?.wall || 'brick'];
  const trim = paint[survey?.[2]] || iron;
  const floors = survey?.[3] || service?.[2] || Math.max(1, Math.round(h / 3.62));
  const row = id === 140516 && i === 1 ? 'sdg' : survey?.[4]?.[i];
  rowDetails(id,i,w,h);
  if (row) {
    const axis=marketAxis[id+'/'+i];
    for (let j = 0; j < row.length; j++) {
      const [a,b]=bayEnds(axis,w,j,row.length),c=row[j];
      const top = floors === 1 ? h : Math.min(h - 1.89, Math.max(c === 'p' ? 3.465 : 3.014, h / floors + 0.109));
      const [brick,joinery,upperForm]=id===140942&&i===9?huronFinish(j):courtBay(id,i,j,m,openingTrim(id,i,j,trim),c);
      sideBay(a, b, 0.027, top, brick, joinery, c, plateNumber(id, i, row, j, survey[0]), id,i,j);
      filledBay(id,i,j,0,a,b,.027,top,c);
      if(!porchDetail(id,i,j,a,b,top,c))streetRoom(id, i, j, a, b, top, c);
      if(id===140153)continue; // Upper glazing belongs to the paired elevation.
      for (let k = 1; k < floors; k++) {
        const step = (h - top) / (floors - 1),
          base = top + (k - 1) * step;
        // 71 Kensington, HCD vol. 2 p.124. Two segmental heads share a
        // broad brick upper floor across the narrow entry and display.
        if(id===140110 && i===3 && j>=2){
          if(j===2){
            const x=axis.bounds[2], split=(x+w)*.5;
            for(const [l,u] of [[x,split],[split,w]]){
              sash(l,u,base,h,wall.brown,'a',iron,wall.ox);
              const c=(l+u)/2;
              B(c-.639,.411,base+.71,c+.64,.454,h-.726,shadow);
              B(c-.631,.243,base+1.775,c+.628,.295,base+1.811,cream);
            }
            ledge(x,w,.217,h-.584,.178,lead);
            for(let k=0;k<19;k++){
              const p=x+.133+k*(w-x-.246)/18;
              B(p-.066,-.108,h-.412,p+.066,.026,h-.209,wall.ox);
            }
          }
          continue;
        }
        if(id===141262&&i===7&&j===0){
          const x=(a+b)*.5;
          panel(a,b,.026,base,base+step,brick);
          oriel(x,0,base+.214,base+step-.491,1.128,.52,iron);
          B(a+.091,-.609,base-.404,b-.083,.06,base+.242,limestone);
          B(a+.058,-.64,base+step-.501,b-.051,.071,base+step-.341,lead);
          continue;
        }
        const upper = c === 'b' ? 't' : c === 'r' ? 'a' : c === 's' || c === 'p' ? 'w' : c === 'g' ? 't' : c;
        filledBay(id,i,j,k,a,b,base,base+step,upperForm===c?upper:upperForm);
        sash(a,b,base,base+step,brick,upperForm===c?upper:upperForm,
          [140880,140895,140942,141021,141101,141162,141164,141166,141238,141260,141262].includes(id)?joinery:trim, limestone);
      }
    }
    if(id===140110 && i===3){
      const x=axis.bounds[2], top=h/floors+.109;
      B(x,-.209,top-.774,w,.034,top+.061,paint.charcoal);
      for(let n=1;n<21;n++){
        const p=x+(w-x)*n/21;
        stile(p-.012,-.226,top-.737,p+.012,-.207,top+.029,lead);
      }
      B(x-.02,-.314,top-.944,w+.012,-.023,top-.742,paint.wine);
      B(x-.013,-.323,top-.969,w+.007,-.207,top-.944,wall.ox);
      ledge(x,w,.297,top+.056,.102,iron);
      B(axis.bounds[3]+.148,-.039,.033,w-.16,.01,.54,lead);
    }
    marketElevation(id, i, w, h, trim);
    coachHouse(id, i, w, h);
    courtCourses(id,i,w,h);
    ledge(0, w, 0.153, h - 0.182, 0.121, trim);
    if (w > 2.345) {
      pipe(w - 0.082, -0.139, 0.297, h - 0.092, 0.043, zinc, 6);
      rod(v(w - 0.082, -0.139, 0.323), v(w - 0.082, -0.292, 0.205), 0.04, zinc, 6);
      for (let k = 1; k < h; k += 2.412) B(w - 0.15, -0.197, k, w - 0.009, 0.016, k + 0.056, iron);
    }
    return;
  }
  utilityWall(id, i, w, h);
  if (w < 1.466) {
    panel(0, w, 0, 0.043, h, m);
    return;
  }
  const count = Math.max(1, Math.round(w / (survey ? 3.364 : 4.129)));
  const pitch = w / count;
  for (let j = 0; j < count; j++) {
    const a = j * pitch,
      b = a + pitch,
      x = 0.5 * (a + b);
    const block = Math.max(...[a + 0.16, x, b - 0.16].map((u) => neighbour(id, r, i, u)));
    const open = !block;
    if (!open && block > h - 1.71) {
      panel(a, b, 0, 0.014, h, m);
      continue;
    }
    const door = open && !survey && (service ? service[3] === i && j === 0 : j === Math.floor(count / 2) && w > 4.576);
    for (let k = 0; k < floors; k++) {
      const z = (k * h) / floors,
        t = ((k + 1) * h) / floors;
      if (!k && door && pitch > 1.82) {
        serviceBay(a, b, t, m);
        if (t > 3.06) flood(x, -0.025, t - 0.21, 0.107);
      } else if (block > z + 0.351 || (!k && !survey && service && service[4] !== i)) {
        panel(a, b, 0, z, t, m);
        if (open && w > 3.8 && j === 0) meter(a + 0.622, -0.092, 1.523);
      } else if (!k && survey && pitch < 2) {
        panel(a, b, 0, z, t, m);
      } else {
        const left = x - Math.min(0.783, pitch * 0.27),
          right = x + Math.min(0.783, pitch * 0.27);
        const s = z + (t - z) * 0.302,
          u = t - (t - z) * 0.151;
        panel(a, left, 0, z, t, m);
        panel(right, b, 0, z, t, m);
        panel(left, right, 0, z, s, m);
        panel(left, right, 0, u, t, m);
        const div=pitch>2.77?2:1;
        if(!easternLight(id,i,j,k,left,right,s,u,div,trim))
          lights(left,right,s,u,div,trim,0,.621);
        casing(left, right, 0.06, s, u, trim, 0.049);
        rail(left - 0.043, -0.087, s - 0.08, right + 0.046, 0.103, s + 0.032, stone);
      }
    }
    if (open && j === count - 1 && w > 3.8) {
      tube(v(b - 0.188, -0.113, 0.229), v(b - 0.188, -0.113, h), 0.05, zinc, 5);
      if (!survey && w > 7.33) meter(b - 0.507, -0.039, 1.471);
    }
  }
  ledge(0, w, 0.083, h - 0.162, 0.167, service ? lead : stone);
}
