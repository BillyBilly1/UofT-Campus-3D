import {baldwinSouth} from '../../simulation/spadina-baldwin-lane.js';
import {joinedBeverley,endBlend} from '../../simulation/spadina-beverley.js';
// OSM ways 249842974 and 4652038 with the 2025 orthophoto. The south
// side of D'Arcy is parking, Beverley has two continuous bike lanes.
// Trees use the common instanced Campus grove. No aerial is embedded.
import {
  B,
  v,
  rod,
  tri,
  quad,
  group,
  panel,
  under,
  span,
  line,
  place,
  pipe,
  wall,
  paint,
  ash,
  lead,
  iron,
  cream,
  zinc,
  ink,
  stone,
  limestone,
  maple,
  turf,
  fir,
  lit,
} from '../campus/spadina-link/detail.js';
import { southParked } from '../campus/buildings/assets.js';
import { beverleyDoors } from '../campus/spadina-link/beverley-plan.js';
import { M, block } from '../../engine/geometry/context.js';
import { clippedLot, cecilExtension, difference, roadCuts } from './corridor-lots.js';
import { beverleyLane } from '../../simulation/spadina-beverley.js';
import { courtPanels, packedTop } from './court-boundaries.js';
import { sectionAt } from '../../simulation/spadina.js';
import { linkRoads } from '../../simulation/spadina-corridor.js';
import { shrubLine } from '../chinatown/spadina-south/border-leaves.js';
const pad = new M(0xa59c90, 0.0214),
  parking = new M(0x817b77, 0.0213),
  asphalt = new M(0x625f60, 0.0213);
const loam = new M(0x715440, 0.0217),
  soil = new M(0x68503d, 0.0217),
  lawn = new M(0x768157, 0.0217);
const yellow = new M(0xe2b349, 0.115),
  white = new M(0xeae4d4, 0.115),
  caution = new M(0xde5b2e, 0.291);
// Ten inferred trunk centres shifted parallel to the kerb where the
// mapped crown would otherwise put the pit on an entrance walk.
export const beverleyTrees = [
  [363.621, -811.776, 0.767],
  [370.574, -807.846, 0.836],
  [385.952, -811.309, 0.894],
  [389.237, -817.724, 0.712],
  [381.357, -799.481, 0.756],
  [355.371, -806.372, 0.713],
  [380.211, -789.014, 0.946],
  [389.137, -786.617, 0.873],
  [446.67, -781.83, 0.883],
  [452.168, -786.062, 0.754],
  [457.882, -775.745, 0.646],
  [482.842, -784.141, 0.797],
  [486.791, -788.211, 0.637],
  [482.573, -808.309, 0.769],
  [487.413, -832.194, 0.716],
  [511.364, -866.532, 0.921],
  [512.796, -873.399, 0.548],
  [514.017, -885.474, 0.68],
  [517.971, -891.438, 0.916],
  [519.116, -907.352, 1.137, .963],
  [524.126, -905.854, .913, .817],
  [512.852, -906.274, 1.081, 1.026],
  [570.112, -846.096, .858, .92],
  [590.458, -845.328, .736, .871],
  [543.059, -861.842, 0.823],
  [552.784, -861.234, 0.549],
  [560.225, -862.835, 0.776],
  // D’Arcy south. The canopies are visible in the 2025 orthophoto;
  // the trunk positions are estimates outside every stair and walk.
  [569.042,-861.813,1.087,1.045],
  [479.344, -866.628, 0.811],
  [484.36, -873.875, 0.783],
  [483.758, -885.727, 0.697],
  [454.821, -861.286, 0.67],
  [446.262, -863.934, 1.246, 1.145],
  [428.257, -861.183, 0.641],
  [416.115, -862.331, 1.173, 1.096],
  [394.751, -866.486, 0.75],
  [544.885, -846.304, 0.578],
  [536.428, -844.52, 0.566],
  [556.444, -847.162, 0.462],
  [562.121, -847.688, 0.619],
  // Keep the trunk and its pit in the strip south of the 157 steps.
  [508.127, -822.481, 0.648],
  [508.194, -815.829, 0.574],
  [508.719, -806.322, 0.652],
  [508.872, -802.144, 0.642],
  [509.622, -796.223, 0.826],
  [508.674, -786.515, 0.579],
  [509.214, -771.084, 0.628],
  [343.612, -747.383, 0.754],
  [352.916, -747.516, 0.667],
  [354.011, -747.812, 0.652],
  [370.271, -747.196, 0.638],
  [381.446, -747.375, 0.773],
  [387.724, -749.324, 0.7],
  [399.496, -748.412, 0.714],
  [406.846, -747.386, .851, .902],
  [420.73, -749.424, 0.768],
  [439.526, -748.075, 0.621],
  [449.073, -747.423, 0.6],
  [468.762, -749.048, 0.769],
  [479.371, -747.387, 0.733],
  [488.117, -746.806, 0.618],
  [357.817, -733.435, 0.865],
  [361.207, -730.298, 0.615],
  // Shaded Baldwin approach, based on 8 cm orthophotography. The
  // exact positions underneath the canopies are inferred off the stairs.
  [366.978, -732.362, 1.297, 1.133],
  [372.94, -732.476, 0.944, 1.048],
  [377.731, -733.018, .841, .912],
  [374.829, -748.716, 1.083, 1.167],
  [391.273, -747.196, .972, 1.092],
  [382.961, -733.652, 0.771],
  [399.685, -732.714, .914, 1.025],
  [407.063, -733.336, 0.605],
  [432.573, -732.977, 0.697],
  [451.611, -725.747, 0.936],
  [462.297, -732.575, 0.79],
  [476.599, -731.896, 1.071,.936],
  [471.186, -732.778, .914,.853],
  [487.278, -729.133, 0.718],
  [486.4, -723.793, 0.881],
  [523.707, -733.185, 0.587],
  // Crown centres from the 2025 orthophoto at Baldwin 90 and the
  // corner at 181/183 Beverley. Keep paths and the kerb ramps clear.
  [345.624, -733.616, 1.295,1.136],
  [350.192, -730.446, 1.097,1.043],
  [506.817, -719.552, 0.788],
  [510.131, -733.121, 0.844],
  // Broad canopies either side of the back lane, 2025 orthophoto.
  // Inferred trunk positions in planting beds, beyond the walk line.
  [544.613,-896.923,1.561,1.197],
  [567.734,-895.124,1.649,1.381],
  [561.971,-916.571,.782,.876],
];
function patch(l, r, y, t, z, m) {
  if (l < r && y < t) under(l, r, y, t, z, m);
}
// Turf at the same level as the exposed sidewalk joints must end at
// the actual walk, without the concealed overlap used by lower fill.
const beverleyWalk=roadCuts(linkRoads.filter(r=>r.name==='Beverley St'),(r,w)=>r+w);
function courtStrip(l,r,b,t,z,m){
  if(!cecilExtension)return patch(l,r,b,t,z,m);
  courtPaint([[l,b],[r,b],[r,t],[l,t]],z,m);
}
function courtPaint(cell,z,m){
  for(const [ring] of cecilExtension ? courtPanels(cell,true,0,0,'through') : [[cell]]){
    const pts=ring.map(p=>v(...p,z));
    for(let i=2;i<pts.length;i++)
      if(packedTop(pts[0],pts[i-1],pts[i]))tri(pts[0],pts[i-1],pts[i],m);
  }
}
// Clip the support, parking, grass and garage apron layers to the
// actual lane before triangulation. Joined downtown already owns it.
const schoolCuts=cecilExtension?[]:baldwinSouth.slice(1).map((b,i)=>{
  const a=baldwinSouth[i];
  return [[a[0],a[1]],[b[0],b[1]],[b[0],b[2]],[a[0],a[2]]];
});
function schoolLane(){
  const slab=new M(0xaa9f91,.0213);
  for(let i=0;i<schoolCuts.length;i++){
    const a=baldwinSouth[i],b=baldwinSouth[i+1];
    quad(v(a[0],a[1],a[3]),v(b[0],b[1],b[3]),
         v(b[0],b[2],b[3]),v(a[0],a[2],a[3]),slab);
    // The west verge is still on the lower Huron base. Close both
    // exposed vertical edges down to the actual parcel support.
    const z=b[0]<=335?-.0126:.121;
    quad(v(a[0],a[1],z),v(b[0],b[1],z),
         v(b[0],b[1],b[3]),v(a[0],a[1],a[3]),slab);
    quad(v(b[0],b[2],z),v(a[0],a[2],z),
         v(a[0],a[2],a[3]),v(b[0],b[2],b[3]),slab);
  }
}
function plot(l, b, r, t, z, m) {
  let parts=clippedLot(l,b,r,t);
  if(!cecilExtension && l<403.7 && r>326 && b< -792.39 && t> -801.28){
    for(const q of schoolCuts){
      if(l>=q[1][0]||r<=q[0][0]||b>=Math.max(q[2][1],q[3][1])||t<=Math.min(q[0][1],q[1][1]))continue;
      parts=parts.flatMap(poly=>difference(poly,q));
    }
  }
  // Split only the raised plots. Retain the foundation and the
  // surveyed parking bays outside the joined road and lane decks.
  if(cecilExtension){
    // Lane east of Beverley, south of Baldwin. These two older asphalt
    // strips cut across lot 12129, its verge and streetlight 129190.
    // At this seam retain only the portions without a surveyed finish.
    const baldwinReturn=m===asphalt&&((l===531.399&&b===-796.212)||(l===503.698&&b===-791.529));
    parts=parts.flatMap(poly=>courtPanels(poly,true,0,0,baldwinReturn?false:'through').map(([p])=>p));
  }
  if(m===turf && z===.136)for(const q of beverleyWalk){
    if(l>=q.r||r<=q.l||b>=q.t||t<=q.b)continue;
    parts=parts.flatMap(poly=>difference(poly,q.ring));
  }
  if(b< -906.84 && t> -932.744 && l<492 && r>316){
    if(cecilExtension)parts=parts.flatMap(poly=>courtPanels(poly,true).map(([p])=>p));
    for(const q of beverleyLane){
      if(cecilExtension&&q.index>=2)continue;
      if(l>=q.r||r<=q.l||b>=q.t||t<=q.b)continue;
      parts=parts.flatMap(poly=>difference(poly,q.ring));
    }
    // The general footway cut has a hidden 35 mm lap. Stop it at
    // the dropped lane entrance, including the two tapered shoulders.
    parts=parts.flatMap(poly=>difference(poly,[[491.791,-912.112],[492,-912.112],
      [492,-906.58],[491.791,-906.58]]));
  }
  for (const a of parts) {
    const pts = a.map(([x, y]) => v(x, y, z));
    for (let k = 2; k < pts.length; k++) {
      const p = pts[0],
        q = pts[k - 1],
        u = pts[k];
      if ((q.x - p.x) * (u.y - p.y) - (u.x - p.x) * (q.y - p.y) > 0.000012 && packedTop(p,q,u)) tri(p, q, u, m);
    }
  }
}
// The view past No. 141 opens onto a parking aisle, not an infill
// building. Leave the through lane open to D’Arcy in both directions.
// City of Toronto 2025 8 cm orthophoto and 2025 3D Massing. Paint,
// wheel stops and planter heights are estimates within the surveyed bays.
function parkingEastOf141(){
  plot(539.944,-906.847,548.686,-881.705,.126,lawn);
  plot(535.417,-908.881,554.174,-905.278,.132,pad);
  plot(548.686,-904.753,554.174,-881.936,.131,parking);
  plot(558.258,-908.013,575.824,-889.162,.128,pad);
  plot(564.108,-902.331,574.892,-889.256,.133,turf);
  plot(542.272,-918.441,570.181,-911.312,.126,parking);
  plot(546.315,-911.312,554.174,-908.013,.134,asphalt);
  plot(558.258,-911.312,584.269,-908.013,.134,asphalt);
  plot(540.167,-910.629,546.315,-908.881,.128,turf);
  plot(542.338,-918.34,545.683,-910.629,.129,turf);
  plot(559.84,-918.213,563.176,-914.641,.133,turf);
  const stops=[];
  for(let j=0;j<9;j++){
    const y=-882.19-j*2.748;
    courtStrip(548.694,554.117,y-.038,y+.038,.135,j===1?yellow:white);
    if(j===8)break;
    const l=548.882,r=549.069,b=y-2.222,t=y-.527;
    stops.push([[l,b],[r,b],[r,t],[l,t]]);
    B(l,b,.13,r,t,.255,stone);
  }
  for(let j=0;j<6;j++){
    const x=548.841+j*.846;
    const stripe=[[x,-884.801],[x+.101,-884.801],[x+.912,-882.344],[x+.811,-882.344]];
    // Keep the accessible aisle hatching clear of the actual wheel stops.
    let parts=[stripe];
    for(const stop of stops)if(x<stop[1][0] && stop[0][1]< -882.344 && stop[2][1]> -884.801)
      parts=parts.flatMap(poly=>difference(poly,stop));
    for(const poly of parts)courtPaint(poly,.136,yellow);
  }
  for(const y of [-891.764,-894.572,-897.411,-900.138,-902.843,-905.621]){
    courtStrip(558.334,563.809,y,y+.073,.134,white);
    B(563.441,y+.317,.127,563.625,y+2.312,.224,stone);
  }
  for(const x of [546.662,549.467,552.314,555.197,558.053])
    courtStrip(x,x+.083,-918.351,-912.594,.132,white);
  for(const [x,y,u,t]of [
    [545.464,-918.189,545.613,-911.811],[548.481,-904.799,548.675,-882.088],
    [564.091,-902.341,564.267,-890.141],[564.266,-902.341,574.835,-902.165]
  ])B(x,y,.122,u,t,.225,limestone);
  courtStrip(540.099,541.386,-905.278,-878.322,.132,stone);
  courtStrip(541.386,547.173,-882.744,-881.423,.133,stone);
  for(const [x,y]of [[544.613,-896.923],[567.734,-895.124],[561.971,-916.571]])
    pipe(x,y,.124,.134,.98,soil,11);
}
function parcels() {
  // Clip against BOTH street axes. Do not overfill the two ramps at a
  // crossing, especially the 486.08 station inherited from the first pass.
  for (let x = 335; x < 590; x += 36) {
    group('Beverley · parcel support ' + x);
    for (let y = -920.776; y < -680; y += 37) {
      const t = Math.min(-677, y + 37),
        r = Math.min(590.66, x + 36);
      patch(x, r, y, t, -0.022, parking);
      plot(x, y, r, t, 0.121, parking);
    }
  }
  // The last tiled parcel previously ended 323 mm short of the
  // downtown seam. Continue only the strip outside the east footway.
  if(joinedBeverley)plot(507.846,-921.099,508.869,-920.776,.121,parking);
  group('D’Arcy · service lane and garden aprons');
  if(!cecilExtension)schoolLane();
  plot(339, -834, 404.741, -794.217, 0.124, lawn);
  plot(341.108, -818.211, 355.488, -791.444, 0.127, turf);
  plot(351.852, -815.338, 402.74, -795.412, 0.126, soil);
  plot(335.033, -798.217, 403.967, -793.72, 0.129, asphalt);
  plot(397.614, -797.611, 408.331, -783.775, 0.131, parking);
  plot(410.938, -867.918, 447.378, -858.493, 0.131, lawn);
  plot(447.42, -890.743, 460.487, -858.726, 0.133, asphalt);
  plot(457.232, -868.747, 486.726, -858.691, 0.132, turf);
  plot(475.644, -888.941, 495.373, -863.853, 0.132, lawn);
  plot(473.663, -890.112, 492.314, -882.382, 0.136, pad);
  plot(410.824, -903.614, 449.785, -891, 0.133, parking);
  for (const y of [-871.429, -875.423, -879.589, -883.833, -888.113]) {
    patch(447.735, 453.158, y, y + 0.085, 0.144, white);
    B(447.946, y + 1.063, 0.127, 448.127, y + 2.805, 0.232, stone);
  }
  group('Beverley · school-side walk and garden returns');
  plot(486.089, -847.82, 492.3, -808.019, 0.13, lawn);
  plot(486.089, -823.351, 492.114, -815.41, 0.134, pad);
  plot(486.127, -845.791, 488.621, -825.64, 0.138, pad);
  plot(479.927, -846.968, 488.819, -844.331, 0.136, pad);
  plot(484.41, -834.599, 487.937, -829.761, 0.139, pad);
  plot(466.124, -784.327, 492.732, -748.51, 0.132, turf);
  plot(466.124, -748.51, 488.173, -745.59, 0.132, turf);
  plot(504.074, -906.847, 539.944, -856.127, 0.124, lawn);
  plot(504.319, -848.247, 533.434, -791.696, 0.131, turf);
  plot(531.481, -835.003, 577.115, -791.868, 0.124, soil);
  plot(531.567, -850.006, 575.294, -840.116, 0.128, lawn);
  plot(540.209, -866.263, 575.349, -858.424, 0.129, turf);
  plot(531.399, -796.212, 575.189, -786.374, 0.127, asphalt);
  plot(503.698, -791.529, 554.217, -788.61, 0.136, asphalt);
  plot(538.179, -786.374, 550.06, -744.282, 0.127, parking);
  plot(507.352, -786.951, 513.834, -747.87, 0.133, pad);
  for (let k = 0; k < 7; k++) {
    const y = -781.284 + 3.864 * k;
    patch(538.287, 542.876, y, y + 0.066, 0.137, white);
  }
  plot(554.174, -911.312, 558.258, -858.542, 0.136, asphalt);
  parkingEastOf141();
  plot(575.034, -846.998, 578.381, -826.61, 0.133, asphalt);
  group('Baldwin · south gardens / north schoolyard');
  plot(341.173, -755.849, 453.168, -744.583, 0.13, lawn);
  plot(452.054, -777.1, 463.075, -745.276, 0.127, turf);
  plot(339.911, -734.462, 410.11, -725.121, 0.129, lawn);
  plot(410.11, -734.735, 455.869, -720.882, 0.129, pad);
  plot(454.943, -735.081, 491.539, -708.393, 0.131, turf);
  plot(503.057, -736.487, 528.488, -719.144, 0.13, lawn);
  plot(488.173, -748.51, 498.222, -714.909, 0.132, pad);
  plot(431.053, -723.749, 443.412, -699.27, 0.133, turf);
  plot(416.056, -719.227, 432.038, -706.383, 0.132, parking);
  // Parking west of the ramp, offset from the brick mural. The old
  // sixth stripe ran between the handrails of the approach to 64.
  patch(410.338,422.572,-734.134,-727.172,.134,parking);
  // The 2025 aerial shows nose-in vehicles west of the entry and the
  // walking route east of that group. The mural and its planting occupy
  // the north strip. Keep the school ramp and the second bay unoccupied.
  for(const [x,y,turn,colour]of [[412.054,-730.161,1,0x2b3942],
    [417.886,-730.302,3,0x535656],[420.787,-730.154,1,0x343336]]){
    southParked(v(x,y,.133),turn*Math.PI*.5,colour,44);
    block(x-1.014,y-2.289,x+1.014,y+2.289);
  }
  for (let j = 0; j <= 4; j++) {
    const x = 410.542 + j * 2.934;
    patch(x, x + 0.075, -732.534, -727.865, 0.138, white);
    if(j!==4)patch(x+.071,x+2.942,-727.917,-727.824,.139,white);
  }
}
function gardens() {
  group('Beverley · forecourt paths and tree pits');
  for (const p of beverleyDoors) {
    const { id, i, s, at, out, width, x, y, a, b } = p;
    // Paths terminate in the outer 3.5 cm of the swept pedestrian
    // pavement. Non-axial entries use the side garden, not the car lane.
    const [u, v0] = at(s, 0),
      eastWest = Math.abs(a) > 0.707;
    const road = eastWest ? linkRoads[v0 < -807 ? 10 : u > 352 ? 12 : 8] : linkRoads[11];
    const [c, r, t] = sectionAt(road, road.north ? v0 : u);
    const d = (Math.abs(c - (road.north ? u : v0)) - r - t) / Math.max(Math.abs(a), Math.abs(b)) + 0.043;
    if (d < out - 0.019 || d > 21.3) continue;
    const l = s - width / 2 - 0.165,
      k = s + width / 2 + 0.165;
    const material = id === 141293 ? wall.honey : id === 141294 || id === 141025 ? stone : pad;
    const n = Math.max(1, Math.ceil((d - out) / 1.323));
    place(v(x, y), v(a, b), () => {
      for (let j = 0; j < n; j++) {
        const y1 = -d + (j * (d - out)) / n,
          y2 = -d + ((j + 1) * (d - out)) / n;
        if (y2 > y1 + 0.024) patch(l, k, y1 + 0.002, y2 - 0.008, 0.141, material);
        if (id === 141293 || id === 141052) {
          patch(l, l + 0.094, y1 + 0.003, y2 - 0.009, 0.144, limestone);
          patch(k - 0.094, k, y1 + 0.003, y2 - 0.009, 0.144, limestone);
        }
      }
    });
  }
  for (const [x, y, size] of beverleyTrees) {
    const z=x>505 && x<508 && y>-720 && y< -717 ?.14:.135;
    patch(x - 0.322, x + 0.322, y - 0.303, y + 0.303, z, loam);
    const k=size>1?.142*size*.88:.117;
    block(x-k,y-k,x+k,y+k);
  }
}
function fence(x, y, u, t, h, solid = false, shareLast = false) {
  const n = Math.ceil(Math.hypot(u - x, t - y) / 2.551);
  if (Math.abs(x - u) < 0.002 || Math.abs(t - y) < 0.002)
    block(Math.min(x, u) - 0.047, Math.min(y, t) - 0.047, Math.max(x, u) + 0.047, Math.max(y, t) + 0.047);
  span([x, y], [u, t], (w) => {
    for (let j = 0; j <= n - Number(shareLast); j++) {
      const p = (w * j) / n;
      B(p - 0.043, -0.045, 0.114, p + 0.046, 0.047, h + 0.063, solid ? fir : lead);
      B(p - 0.055, -0.056, h + 0.054, p + 0.057, 0.058, h + 0.092, solid ? maple : zinc);
    }
    for (const z of [0.241, h - 0.067]) B(0, -0.024, z, w, 0.026, z + 0.057, solid ? maple : lead);
    const count = Math.round(w / (solid ? 0.151 : 0.174)),
      half = (w / count) * 0.416;
    for (let j = 0; j < count; j++) {
      const p = (w * (j + 0.5)) / count;
      if (solid) {
        const u = j % 3 === 1 ? maple : fir;
        panel(p - half, p + half, -0.023, 0.183, h, u);
        quad(v(p + half, 0.021, 0.183), v(p - half, 0.021, 0.183), v(p - half, 0.021, h), v(p + half, 0.021, h), u);
        sideSlat(p - half, 0.183, h, u);
      } else {
        const l = p - 0.009,
          r = p + 0.009;
        panel(l, r, -0.016, 0.223, h, iron);
        quad(v(r, 0.015, 0.223), v(l, 0.015, 0.223), v(l, 0.015, h), v(r, 0.015, h), iron);
      }
    }
  });
}
function sideSlat(x, z, h, m) {
  quad(v(x, -0.023, z), v(x, -0.023, h), v(x, 0.021, h), v(x, 0.021, z), m);
}
function garage(l, r, y, t, z, m, back = false) {
  // Accessory roofs from the 2025 orthophoto; attached sheds occupy
  // the lane end of the yard, not the thresholds of the rear doors.
  block(l, y, r, t);
  B(l, y, 0.113, r, t, z, m);
  B(l - 0.079, y - 0.127, z - 0.052, r + 0.086, t + 0.139, z + 0.092, lead);
  B(l - 0.043, y - 0.087, z + 0.078, r + 0.047, t + 0.095, z + 0.118, ash);
  place(back ? v(r, t) : v(l, y), v(back ? -1 : 1, 0), () => {
    const w = r - l;
    for (const edge of [0.227, w - 0.238]) B(edge - 0.051, -0.12, 0.142, edge + 0.051, 0.024, z - 0.164, cream);
    B(0.227, -0.079, 0.134, w - 0.238, 0.051, z - 0.277, ash);
    for (let h = 0.196; h < z - 0.481; h += 0.341) {
      panel(0.299, w - 0.311, -0.084, h, h + 0.314, pad);
      panel(0.316, w - 0.323, -0.091, h + 0.017, h + 0.032, cream);
    }
    for (const s of [0.968, w - 1.037]) B(s - 0.141, -0.109, 0.952, s + 0.14, -0.078, 0.986, lead);
    B(0.206, -0.136, z - 0.304, w - 0.217, 0.04, z - 0.206, cream);
  });
}
function yards() {
  group('D’Arcy · rear courts along the Huron school lane');
  // Measured roof corners along the 795–803 service lane. Small gates
  // close individual yards while leaving the shared service road clear.
  for (const p of [
    [343.024, 349.841, -793.469, -786.446, 2.755, wall.brown],
    [349.962, 355.193, -793.446, -786.394, 2.779, wall.rust],
    [361.592, 366.125, -792.324, -783.539, 2.743, wall.rose],
    [366.201, 373.468, -792.338, -784.136, 2.902, wall.clay],
    [407.266, 411.907, -792.964, -781.676, 2.671, wall.grey],
    [361.931, 366.186, -804.617, -798.046, 2.988, wall.brown, true],
    [366.348, 371.282, -805.243, -798.261, 2.762, wall.grey, true],
    [371.468, 377.131, -804.49, -798.331, 2.687, wall.rust, true],
    [380.767, 386.834, -806.986, -798.47, 2.841, wall.ox, true],
    [387.262, 391.226, -808.078, -798.74, 2.966, wall.brown, true],
  ])
    garage(...p);
  for (const [x, y, t] of [
    [357.168, -819.171, -798.83],
    [361.661, -807.577, -798.119],
    [366.394, -817.568, -806.697],
    [376.923, -819.842, -806.151],
    [381.066, -820.996, -807.311],
    [387.044, -820.986, -807.672],
    [391.634, -820.007, -811.312],
    [397.051, -816.064, -798.443],
    [402.675, -816.543, -798.469],
  ])
    fence(x, y, x, t, 1.564, true);
  fence(358.581, -798.458, 361.622, -798.458, 1.573, true);
  fence(379.437, -798.486, 380.931, -798.486, 1.125);
  fence(394.074, -798.698, 396.967, -798.698, 1.414, true);
  fence(397.067, -798.517, 400.724, -798.517, 1.391, true);
  // Lane Edge 43559 / TCL 14674559. The north fence ends behind
  // the surveyed kerb at -792.673. The west return clears the bend.
  fence(402.573, -792.55, 402.573, -785.62, 1.314);
  for (const [x, y, a, b] of [
    [357.384, -801.864, 360.881, cecilExtension?-800.54:-799.271],
    [373.147, -812.331, 375.912, -808.418],
    [382.194, -818.951, 384.227, -812.864],
    [389.323, -814.336, 390.515, -809.227],
    [399.68, -807.666, 402.023, -799.731],
  ]) {
    patch(x, a, y, b, 0.137, lawn);
    shrubLine(x, a, b - 0.246, 0.135, 0.43);
  }
  // Open access at both sides of the service lane. The gardens stop
  // short of the last wall of the 84 kitchen wing.
  patch(399.978, 402.628, -816.062, -798.418, 0.131, parking);
  patch(387.334, 391.357, -820.567, -807.931, 0.132, pad);
  patch(374.349, 375.794, -821.868, -804.082, 0.14, pad);
  plot(338.78, -809.58, 357.118, -797.658, 0.13, turf);
  group('Beverley · south fenced gardens');
  fence(540.788, -881.372, 540.788, -859.406, 1.072);
  fence(538.997, -859.762, 540.628, -859.762, 1.08);
  fence(553.67, -881.621, 553.67, -862.77, 1.176);
  fence(553.741, -859.818, 554.346, -859.818, 1.172);
  fence(558.297, -880.039, 558.297, -861.414, 1.254, true);
  for (const [l, t] of [
    [-886.434, -880.768],
    [-876.013, -870.389],
  ]) {
    fence(510.233, l, 510.233, t, 1.134);
    place(v(510.625, l), v(0, 1), () => {
      shrubLine(0, t - l, -0.296, 0.131, 0.917);
      shrubLine(0, t - l, -0.597, 0.13, 1.103);
    });
  }
  for (const [a, b] of [
    [411.609, 414.26],
    [416.353, 418.049],
    [424.097, 428.017],
  ]) {
    fence(a, -859.653, b, -859.653, 1.067);
    shrubLine(a, b, -860.236, 0.143, 0.413, true);
  }
  fence(447.527, -878.757, 447.527, -861.359, 1.418);
  darcyApproaches();
  group('Beverley · eastern school approach');
  fence(487.121, -810.733, 487.121, -781.969, 2.199);
  fence(482.998, -781.964, 487.121, -781.964, 2.197);
  fence(487.061, -828.617, 487.061, -823.491, 1.876);
  for (const [a, b] of [
    [482.831, 486.931],
    [458.457, 468.924],
    [447.201, 455.082],
  ])
    fence(a, -846.694, b, -846.694, 1.061);
  // Do not connect the two side beds across the exit apron at 3.
  patch(479.164,482.426,-846.731,-841.602,.143,pad);
  for(const y of [-842.576,-843.761,-844.957,-846.191])
    patch(479.211,482.406,y,y+.026,.146,stone);
  patch(477.214,479.133,-845.633,-842.211,.139,lawn);
  patch(482.533,484.698,-845.577,-844.274,.14,lawn);
  patch(482.512,484.698,-844.274,-843.342,.14,lawn);
  shrubLine(477.371,478.944,-844.619,.139,.424,true);
  shrubLine(482.894,484.541,-844.284,.14,.311);
  for (const [x, t] of [
    [484.041, -826.53],
    [484.166, -822.301],
    [483.918, -818.414],
  ]) {
    patch(x - 0.529, x + 0.555, t - 0.94, t + 0.986, 0.137, loam);
    shrubLine(x - 0.449, x + 0.477, t, 0.14, 0.557, true);
  }
}

// City of Toronto 2025 ortho, south side of D’Arcy. The shaded
// front gardens and the exact slab joints are interpreted. The two
// street approaches and the house thresholds remain independent.
function darcyApproaches(){
  // 73 and 71. The former cross-fence cut through the pale apron
  // where the aerial shows a vehicle. Turn it up the side of the
  // planted strip, keeping the straight path to each door open.
  fence(418.049,-864.684,418.049,-859.653,1.067,false,true);
  patch(416.012,417.977,-865.761,-860.619,.134,soil);
  pipe(416.115,-862.331,.121,.137,.597,loam,11);
  for(const [y,h] of [[-864.881,.53],[-864.323,.377],[-861.654,.307]])
    shrubLine(416.477,417.721,y,.134,h,y< -864.5);
  patch(418.142,423.784,-863.018,-859.375,.133,asphalt);
  for(const [l,r]of [[418.146,420.077],[420.095,421.955],[421.968,423.779]]){
    patch(l,r,-862.991,-861.236,.137,pad);
    patch(l,r,-861.215,-859.393,.137,limestone);
  }
  patch(418.137,418.265,-864.613,-859.376,.141,stone);
  patch(418.282,421.874,-865.193,-863.061,.134,turf);
  patch(421.741,421.873,-865.184,-863.069,.142,stone);
  shrubLine(418.603,420.257,-864.795,.134,.43,true);
  shrubLine(420.624,421.487,-864.452,.134,.277);
  // A rectangular lawn inside the rail. Stone on three sides and
  // the side branch of the walk to 69 are visible under the eaves.
  patch(424.191,428.991,-862.674,-861.667,.136,pad);
  patch(427.823,429.161,-861.654,-859.386,.136,pad);
  patch(424.214,427.794,-861.677,-860.625,.137,turf);
  patch(424.129,424.235,-861.812,-860.535,.139,stone);
  patch(424.235,427.739,-861.818,-861.706,.139,stone);
  patch(427.726,427.827,-861.711,-860.521,.14,stone);
  pipe(428.257,-861.183,.127,.139,.487,loam,10);
  for(let j=0;j<7;j++){
    const a=430.331+.446*j,b=-859.421-.507*j;
    quad(v(a,b-.219,.138),v(a+.424,b-.702,.138),
         v(a+.671,b-.486,.138),v(a+.247,b-.003,.138),j===3?stone:wall.honey);
  }
  // 67, next to the striped lot. The pale side path is about one
  // metre wide under the canopy and finishes at a short cross walk.
  const walk=[[-865.226,-864.448],[-864.423,-863.266],[-863.241,-862.119],
    [-862.098,-861.236],[-861.214,-860.197],[-860.179,-859.316]];
  for(const [b,t] of walk)patch(436.487,437.433,b,t,.14,pad);
  patch(436.627,439.268,-865.744,-865.244,.141,stone);
  for(const [l,r,b,t]of [[433.916,436.338,-864.651,-860.085],
    [437.517,438.783,-865.197,-860.236],[441.424,443.679,-865.122,-859.931]]){
    patch(l,r,b,t,.134,soil);patch(l+.052,r-.056,b+.074,t-.069,.137,turf);
    shrubLine(l+.166,r-.092,b+.39,.137,l<436?.347:.424,true);
    patch(l-.063,l,b,t,.14,stone);
  }
  patch(435.098,436.298,-860.083,-859.462,.136,loam);
  shrubLine(435.17,436.174,-859.786,.136,.332);
  pipe(446.262,-863.934,.123,.138,.844,loam,11);
  patch(443.708,447.321,-861.658,-860.444,.136,lawn);
  shrubLine(444.826,446.753,-861.249,.136,.429);
  // 41. Separate footway along the east side, with an offset return
  // to the south. The shades of the stone and the bed edges are inferred.
  for(const [b,t]of [[-862.946,-861.879],[-861.862,-860.311],[-860.295,-858.991]])
    patch(550.428,551.363,b,t,.14,limestone);
  quad(v(550.441,-862.971,.14),v(551.614,-864.041,.14),
       v(552.372,-864.041,.14),v(551.362,-862.971,.14),limestone);
  courtStrip(551.433,553.507,-862.727,-859.106,.132,lawn);
  patch(551.437,551.526,-862.721,-859.114,.141,stone);
  shrubLine(551.647,cecilExtension?553.1:553.262,-859.71,.132,.373,true);
  pipe(552.784,-861.234,.122,.136,.612,loam,9);
  patch(543.808,547.287,-863.683,-862.572,.134,loam);
  shrubLine(544.017,545.598,-863.252,.134,.522);
  patch(543.772,547.344,-862.625,-862.516,.14,limestone);
  // The paired steps at 39 and 37 open between separate trees.
  // Keep their short edging inside the 0.76 m gap between walks.
  for(const [x,y,r]of [[560.225,-862.835,.768],[569.042,-861.813,.911]])
    pipe(x,y,.122,.137,r,soil,12);
  patch(565.002,565.471,-863.285,-859.293,.133,loam);
  for(const x of [564.974,565.487])patch(x,x+.049,-863.312,-859.234,.144,limestone);
  for(const [y,h] of [[-862.707,.236],[-861.89,.429],[-860.337,.286]])
    shrubLine(565.048,565.389,y,.134,h);
  patch(567.554,571.368,-864.874,-863.48,.133,lawn);
  shrubLine(568.291,570.717,-864.328,.133,.362,true);
  patch(559.769,562.967,-861.214,-860.334,.132,lawn);
  patch(559.769,562.967,-860.387,-860.302,.138,pad);
  shrubLine(560.492,562.064,-860.763,.132,.508);
}

function mural() {
  // The school name and canopy are on 64 Baldwin. Its low freestanding
  // wall is painted with a strip of blue water, green banks and flowers.
  // Approximate the colour fields on the actual bricks, without a decal.
  group('Beverley School · painted garden wall');
  const x = 410.243,
    u = 421.554,
    y = -725.773;
  B(x, y, 0.129, u, y + 0.268, 1.454, wall.rust);
  B(x - 0.086, y - 0.047, 1.433, u + 0.074, y + 0.306, 1.497, stone);
  block(x, y, u, y + 0.268);
  const greens = [paint.bottle, paint.spruce, turf],
    flowers = [paint.gold, paint.rose, paint.orange, paint.ivory];
  for (let j = 0; j < 14; j++) {
    for (let k = 0; k < 39; k++) {
      const a = x + 0.098 + k * 0.282 + (j % 2) * 0.138,
        h = 0.183 + j * 0.086;
      const bank = 3.197 + 1.528 * Math.sin(k * 0.364) + 0.626 * Math.sin(k * 0.847);
      const crest = 10.819 + 1.337 * Math.sin(k * 0.389 + 0.661);
      const m = j < bank ? greens[k % 3] : j < bank + 3.628 ? paint.sky : j < crest ? greens[(k + j) % 3] : undefined;
      if (m) panel(a, a + 0.273, y - 0.004, h, h + 0.078, m);
    }
  }
  for (const [q, t, m] of [
    [0.734, 0.605, 2],
    [1.092, 0.491, 1],
    [3.781, 0.763, 0],
    [4.059, 0.816, 2],
    [4.371, 0.561, 1],
    [5.819, 0.529, 0],
    [8.264, 0.608, 1],
    [8.936, 0.55, 3],
    [9.197, 0.694, 0],
  ]) {
    for (const s of [-1, 1]) {
      panel(x + q + 0.061 * s - 0.054, x + q + 0.061 * s + 0.054, y - 0.012, t - 0.049, t + 0.045, flowers[m]);
      panel(x + q - 0.042, x + q + 0.042, y - 0.014, t + s * 0.062 - 0.036, t + s * 0.062 + 0.036, flowers[m]);
    }
    panel(x + q - 0.027, x + q + 0.03, y - 0.017, t - 0.041, t + 0.021, cream);
  }
  for (const x of [423.052, 427.246]) {
    pipe(x, -725.846, 0.13, 1.584, 0.046, iron, 8);
    block(x - 0.044, -725.89, x + 0.044, -725.802);
    rod(v(x, -725.846, 1.503), v(x, -731.264, 0.991), 0.033, iron, 6);
    pipe(x, -731.264, 0.15, 0.987, 0.032, iron, 6);
    block(x - 0.034, -731.264, x + 0.034, -725.849);
  }
  for (const [x, y] of [
    [418.283, -726.39],
    [421.432, -726.219],
    [427.734, -725.383],
    // Keep the three shrubs inside the Brown House ironwork, away
    // from Baldwin's public paving. Only the lawn is visible from above.
    [464.979, -733.007],
  ])
    shrubLine(x - 0.617, x + 0.742, y, 0.137, 0.449, true);
}
function stripedCrossing(x, y, vertical, l) {
  place(v(x, y), v(vertical ? 1 : 0, vertical ? 0 : 1), () => {
    const n = Math.round((l - 0.724) / 0.943);
    for (let j = 0; j < n; j++) {
      const q = ((j + 0.5) * l) / n - l * 0.5;
      patch(-1.173, 1.164, q - 0.231, q + 0.231, 0.012, white);
    }
    for (const s of [-1, 1]) patch(1.274 * s - 0.054, 1.274 * s + 0.054, -l / 2, l / 2, 0.012, white);
  });
}
function streetPost(x, y, angle, name, flasher = false) {
  block(x - 0.088, y - 0.085, x + 0.088, y + 0.085);
  place(v(x, y), v(Math.cos(angle), Math.sin(angle)), () => {
    pipe(0, 0, 0.116, flasher ? 4.362 : 3.934, 0.054, zinc, 8);
    pipe(0, 0, 0.125, 0.473, 0.088, lead, 8);
    B(-0.497, -0.079, 3.481, 0.511, 0.053, 3.73, paint.indigo);
    line(name, 0, -0.086, 3.609, 0.882, 0.103, paint.white, 1, 0.007);
    for (let j = 0; j < 8; j++) {
      const p = (k, y, r) =>
        v(r * Math.cos(((k + 0.5) * Math.PI) / 4), y, 2.652 + r * Math.sin(((k + 0.5) * Math.PI) / 4));
      tri(v(0, -0.12, 2.652), p(j, -0.12, 0.449), p(j + 1, -0.12, 0.449), paint.red);
      quad(p(j, -0.123, 0.406), p(j, -0.123, 0.429), p(j + 1, -0.123, 0.429), p(j + 1, -0.123, 0.406), cream);
      tri(v(0, 0.047, 2.652), p(j + 1, 0.047, 0.449), p(j, 0.047, 0.449), zinc);
    }
    line('STOP', 0, -0.124, 2.649, 0.598, 0.142, paint.white, 1, 0.005);
    if (flasher) {
      B(-0.184, -0.177, 3.914, 0.183, 0.086, 4.351, yellow);
      rod(v(0, -0.209, 4.117), v(0, -0.164, 4.117), 0.131, ink, 8);
      rod(v(0, -0.221, 4.117), v(0, -0.206, 4.117), 0.097, lit.red, 8);
    }
  });
}
function temporary(x, y, angle, w) {
  // Visible terminal beyond the houses. No orange rail remains in
  // front of the school, nor across either of the two junctions.
  place(v(x, y), v(Math.cos(angle), Math.sin(angle)), () => {
    const n = Math.ceil(w / 3.41);
    for (let i = 0; i < n; i++) {
      const a = -w / 2 + (i * w) / n,
        b = a + w / n;
      for (const s of [a + 0.186, b - 0.186]) {
        B(s - 0.062, -0.064, 0.039, s + 0.064, 0.058, 1.213, iron);
        B(s - 0.079, -0.319, 0.008, s + 0.081, 0.28, 0.084, lead);
      }
      for (const h of [0.37, 0.833]) {
        B(a + 0.012, -0.117, h, b - 0.009, 0.034, h + 0.256, white);
        for (let s = a + 0.021; s < b - 0.471; s += 0.582)
          quad(
            v(s, -0.121, h + 0.017),
            v(s + 0.236, -0.121, h + 0.017),
            v(s + 0.449, -0.121, h + 0.236),
            v(s + 0.213, -0.121, h + 0.236),
            caution,
          );
      }
    }
  });
  const a = (Math.abs(Math.cos(angle)) * w) / 2 + 0.068,
    b = (Math.abs(Math.sin(angle)) * w) / 2 + 0.077;
  block(x - a, y - b, x + a, y + b);
}
function lane() {
  const through = linkRoads[11],
    pt = (y) => sectionAt(through, y)[0];
  group('Beverley · cycle lanes and D’Arcy pedestrian crossings');
  // TCL 14020907 and 7795670. The paint follows the asymmetric
  // centreline even where the kerbs are not equidistant. Match both
  // corners of each stripe to the normal of the first adjoining span.
  const ends=[
    [500.292,-921.099,.097,2.303,6.915,5.398],
    [498.826,-704.001,-.024,2.368,7.398,4.802]
  ];
  function mark(t,x,side) {
    const blend=endBlend(through,t);
    if(!blend)return v(pt(t)+x+side*.053,t,.009);
    const [c,y,dx,dy,left,right]=ends[t< -800?0:1];
    const d=(x<0?left-1.67:x>0?1.67-right:0)-side*(x?.067:.058);
    const factor=d/Math.hypot(dx,dy);
    const r=c-dy*factor, h=y+dx*factor;
    const z=(x?.0073:.0068)+.105*Math.max(0,h+704,-921.1-h)/5.5;
    return v(pt(t)+x+side*.053+blend*(r-pt(y)-x-side*.053),
      t+blend*(h-y),.009+blend*(z-.009));
  }
  // End all three stripes before the two transverse Baldwin markings.
  const baldwin=[-745.763,-735.033], clear=1.274+.054+.05;
  for (const [b, t] of [
    [joinedBeverley?through.start:-921.08, -857.866],
    [-848.573, baldwin[0]-clear],
    [baldwin[1]+clear, joinedBeverley?through.end:-704.011],
  ]) {
    const n = Math.ceil((t - b) / 4.031);
    const cuts=Array.from({length:n+1},(_,j)=>b+j*(t-b)/n);
    cuts[n]=t;
    for(const {rows} of through.returns??[])for(const [t0] of rows)
      if(t0>b+.001&&t0<t-.001)cuts.push(t0);
    cuts.sort((a,b)=>a-b);
    for(let j=1;j<cuts.length;j++){
      const y=cuts[j-1], Y=cuts[j];
      for(const x of [-4.297,0,4.263]){
        quad(mark(y,x,-1),mark(y,x,1),mark(Y,x,1),mark(Y,x,-1),x?white:yellow);
      }
    }
  }
  // Single chevrons and cycle diamonds are paired to follow each
  // painted lane. They are optical markings, not traffic objects.
  for (const y of [-896.29, -867.38, -838.931, -800.131, -763.036, -724.016]) {
    for (const s of [-1, 1]) {
      const tangent=(pt(y+1)-pt(y-1))/2;
      place(v(pt(y)+s*5.071,y,.009),v(s,-s*tangent).unit(),()=>{
        // A 52 mm hollow diamond with mitred corners. All twelve
        // markings share the road paint plane and follow the lane.
        const w=.347,h=.669,k=.026*Math.hypot(w,h)/(w*h);
        const ring=f=>[v(0,h-h*f),v(w*f,h),v(0,h+h*f),v(-w*f,h)];
        const outer=ring(1+k),inner=ring(1-k);
        for(let i=0;i<4;i++){
          const j=(i+1)%4;
          quad(outer[i],outer[j],inner[j],inner[i],white);
        }
        const l=v(-.043,2.174),r=v(.043,2.174),tip=v(0,2.485);
        quad(v(-.043,1.622),v(.043,1.622),r,l,white);
        tri(v(-.209,2.174),l,tip,white);
        tri(l,r,tip,white);
        tri(r,v(.209,2.174),tip,white);
      });
    }
  }
  for (const [x, y] of [
    [492.648, -853.598],
    [506.942, -853.536],
    [490.471, -740.367],
    [505.457, -740.431],
  ])
    stripedCrossing(x, y, true, 6.638);
  for (const y of baldwin) stripedCrossing(pt(y), y, false, 11.739);
  streetPost(509.856, -857.568, Math.PI * 0.5, 'D’ARCY');
  streetPost(507.957, -744.433, Math.PI * 0.5, 'BALDWIN', true);
  streetPost(488.389, -736.351, -Math.PI * 0.5, 'BALDWIN', true);
  streetPost(504.666, -747.851, 0, 'BEVERLEY');
  streetPost(491.258, -732.81, Math.PI, 'BEVERLEY');
  for (const [x, y] of [
    [493.315, -862.416],
    [505.118, -798.354],
    [491.781, -758.829],
    [505.713, -837.251],
  ]) {
    block(x - 0.123, y - 0.123, x + 0.123, y + 0.123);
    pipe(x, y, 0.114, 8.318, 0.087, lead, 9);
    pipe(x, y, 0.114, 0.466, 0.117, ink, 9);
    const dir = x < pt(y) ? 1 : -1;
    rod(v(x, y, 7.438), v(x + dir * 1.823, y, 8.171), 0.054, zinc, 7);
    rod(v(x, y, 8.188), v(x + dir * 2.038, y, 8.186), 0.049, zinc, 7);
    B(x + dir * 2.11 - 0.421, y - 0.193, 8.091, x + dir * 2.11 + 0.423, y + 0.192, 8.238, lead);
    B(x + dir * 2.11 - 0.324, y - 0.147, 8.056, x + dir * 2.11 + 0.334, y + 0.138, 8.094, lit.white);
  }
  // Beverley, Baldwin and D'Arcy now continue into the next district.
}
// Forecourt ends and planting pockets at the transitions visible from
// the six outer rows. The gates do not cross an approach or side lane.
function edgeGardens(){
  group('比弗利街 · 181–185 Beverley / side gardens');
  plot(503.918,-731.385,509.073,-708.009,.136,turf);
  plot(507.648,-717.064,508.844,-713.182,.137,pad);
  fence(505.638,-720.958,508.805,-720.958,.811);
  fence(505.408,-730.847,508.624,-730.847,.846,true);
  shrubLine(505.678,508.662,-721.437,.136,.741,true);
  shrubLine(505.643,508.688,-730.261,.137,.422);
  for(const y of [-723.667,-727.482]){
    for(let i=0;i<6;i++)patch(505.417+i*.421,505.811+i*.421,y-.717,y+.722,.144,pad);
  }
  // Small recessed garden between the two offsets of the Hydro
  // Block at 181/183. Stop at the actual corners of the paired stairs.
  patch(506.072,508.91,-726.382,-724.738,.139,soil);
  patch(508.834,510.423,-725.945,-725.004,.141,loam);
  for(const y of [-726.409,-724.752])patch(506.064,508.906,y,y+.071,.145,limestone);
  patch(506.071,506.156,-726.323,-724.763,.146,stone);
  for(const [x,u,y,h]of [[506.328,506.794,-725.912,.329],
    [506.927,507.508,-725.318,.689],[507.664,508.742,-725.64,.426],
    [509.107,510.168,-725.531,.597]])
    shrubLine(x,u,y,.14,h,h>.5);
  patch(506.053,508.532,-729.892,-728.617,.138,pad);
  for(const x of [506.53,507.306,508.075])
    patch(x,x+.018,-729.876,-728.622,.142,asphalt);
  patch(506.101,508.635,-722.69,-721.916,.138,lawn);
  shrubLine(506.553,507.609,-722.302,.138,.358);
  // 182 Beverley looks across the return of the garden at Baldwin.
  fence(486.148,-755.461,490.872,-755.461,.971);
  shrubLine(486.314,490.624,-756.013,.131,.762,true);
  // The unusually deep set-back at 141 continues towards the adjoining lot.
  fence(512.232,-904.709,516.914,-904.709,1.274,true);
  fence(512.232,-904.709,512.232,-900.228,.927);
  shrubLine(512.508,516.713,-903.971,.129,1.036,true);
  // Bend behind the fence to the southern side yard of 141. Carry the
  // short branch through to both the main path and the rear court.
  patch(512.334,517.203,-900.547,-899.874,.137,stone);
  patch(512.337,513.029,-899.882,-898.604,.139,pad);
  patch(516.547,517.204,-903.386,-900.545,.14,pad);
  patch(516.541,525.867,-903.572,-902.799,.142,stone);
  // The south walk is T-shaped and gives onto an unpaved yard
  // between the two jogged party returns, not a continuation of the drive.
  plot(510.126,-909.131,527.328,-904.971,.139,turf);
  plot(517.276,-905.153,527.163,-902.753,.136,lawn);
  for(const [x,y]of [[519.116,-907.352],[524.126,-905.854],[512.852,-906.274]]){
    patch(x-.479,x+.482,y-.433,y+.471,.144,loam);
    shrubLine(x-.814,x+.739,y+.631,.141,.477,true);
  }
  for(let i=0;i<6;i++){
    const l=517.232+1.23*i;
    patch(l,l+.027,-903.569,-902.796,.144,lead);
    patch(l,l+1.218,-904.193,-903.639,.141,soil);
  }
  shrubLine(518.124,521.472,-903.887,.142,.462,true);
  plot(513.156,-902.689,516.341,-900.697,.134,turf);
  plot(513.143,-897.127,517.111,-895.294,.134,soil);
  shrubLine(513.361,516.686,-895.74,.136,.644,true);
  group('达西街 · 35–42 D’Arcy / end enclosures');
  fence(575.717,-860.238,575.717,-865.321,1.138);
  fence(570.868,-846.981,574.713,-846.981,1.092,true);
  shrubLine(571.007,574.293,-846.437,.13,.672);
  // Paving strips and a narrow separator beside the #42 driveway.
  // Toronto 2025 orthophoto, 35–42 D’Arcy. This is the unmarked
  // school access with transverse joints. Its two pours meet the
  // parking court at different stations. Cut each joint into the pour.
  for(const [l,r,t,count] of [
    [575.757,579.543,-838.121,4],
    [579.543,582.006,-840.199,3],
  ]){
    let start=-846.869;
    for(let i=0;i<count;i++){
      const y=-846.687+1.973*i;
      plot(l,start,r,y,.141,pad);
      plot(l,y,r,y+.021,.141,asphalt);
      start=y+.021;
    }
    plot(l,start,r,t,.141,pad);
    plot(Math.max(l,575.765),t,r,-823.611,.137,parking);
  }
  plot(582.006,-845.221,582.147,-823.611,.137,parking);
  plot(572.192,-846.094,575.473,-822.741,.138,pad);
  plot(572.177,-823.192,582.134,-816.314,.133,parking);
  for(const x of [572.234,575.393])courtStrip(x,x+.086,-845.962,-822.77,.142,stone);
  for(let j=0;j<11;j++)courtStrip(572.343,575.378,-845.343+2.066*j,-845.318+2.066*j,.141,asphalt);
  plot(563.061,-845.991,565.477,-838.601,.136,turf);
  shrubLine(563.288,565.199,-843.294,.137,.348);
  patch(582.176,592.301,-846.781,-844.627,.142,turf);
  patch(582.211,592.308,-844.711,-844.623,.144,limestone);
  patch(584.881,587.461,-846.791,-842.294,.145,stone);
  for(const [x,y]of [[570.112,-846.096],[590.458,-845.328]]){
    patch(x-.457,x+.438,y-.465,y+.458,.146,soil);
  }
  shrubLine(588.136,589.922,-845.086,.143,.473);
  // 93 and 75 Baldwin overlook narrow slots in the terrace.
  group('鲍德温街 · garden partitions');
  fence(357.207,-750.986,357.207,-746.518,.966,true);
  fence(357.207,-746.518,358.377,-746.518,.966);
  fence(412.794,-751.264,412.794,-746.199,1.187);
  easternBaldwin();
  fence(446.326,-752.523,446.326,-749.438,.78);
  fence(371.628,-750.987,371.628,-746.353,.717);
  baldwinForecourts();
  brownGarden();
  fence(345.401,-732.578,349.512,-732.578,.826);
  shrubLine(345.624,349.281,-732.052,.13,.533,true);
  fence(359.332,-731.627,359.332,-728.614,1.024);
  // 84 and 86 share the short green approach behind this curb.
  for(let j=0;j<7;j++)patch(359.48+.313*j,359.77+.313*j,-731.676,-730.723,.143,pad);
}
// The hard standing at Baldwin 65/67 and the much narrower opening
// west of 73 are visible on the 2025 orthophoto. The widths below the
// trees, planting and surface joints are estimates, not surveyed edges.
function easternBaldwin(){
  // Separate the setback of 77 from the projecting porch of 75.
  patch(403.823,404.466,-752.947,-748.336,.134,loam);
  patch(404.422,404.496,-752.958,-748.332,.143,stone);
  for(const y of [-752.35,-751.681,-750.414,-749.397])
    shrubLine(403.914,404.371,y,.134,y< -751?.613:.339,y< -752);
  pipe(406.846,-747.386,.123,.136,.721,loam,12);
  patch(406.283,409.753,-751.672,-750.583,.137,lawn);
  patch(406.271,409.786,-750.607,-750.508,.142,limestone);
  shrubLine(406.531,407.831,-751.266,.137,.288);
  shrubLine(408.147,409.299,-751.028,.137,.514,true);
  patch(406.272,406.36,-750.482,-747.965,.139,pad);
  // The light surface follows the gap and does not cover either
  // threshold. The existing long fence ends along its western edge.
  patch(412.897,415.852,-755.148,-746.299,.134,parking);
  patch(413.006,415.691,-748.984,-746.315,.138,pad);
  patch(413.006,415.689,-747.682,-747.661,.142,asphalt);
  for(const x of [413.014,415.645])patch(x,x+.089,-751.947,-746.326,.143,stone);
  shrubLine(413.037,414.498,-751.86,.135,.455,true);
  patch(412.907,414.678,-752.37,-751.372,.138,soil);
  patch(412.926,414.717,-751.377,-751.286,.141,stone);
  patch(415.931,417.878,-751.891,-746.503,.136,lawn);
  patch(415.933,416.031,-751.902,-746.513,.142,limestone);
  patch(416.032,417.914,-746.602,-746.512,.141,limestone);
  shrubLine(416.283,417.613,-747.309,.136,.39);
  patch(420.064,424.718,-751.862,-750.667,.134,loam);
  patch(420.054,424.743,-750.708,-750.614,.139,stone);
  shrubLine(420.373,421.349,-751.335,.134,.421,true);
  shrubLine(422.626,424.3,-751.087,.134,.357);
  pipe(420.73,-749.424,.121,.137,.63,soil,9);
  // Offset shallow beds on the two sides of 67's stoop. Stop the
  // timber return west of the service drive, short of the pavement.
  patch(441.157,444.199,-752.902,-749.587,.135,turf);
  patch(441.136,444.226,-749.591,-749.498,.143,stone);
  shrubLine(441.483,442.779,-751.32,.135,.544);
  shrubLine(443.058,443.857,-750.337,.135,.284,true);
  patch(446.101,446.591,-752.514,-749.316,.135,loam);
  patch(448.501,451.176,-752.937,-749.812,.137,lawn);
  patch(448.495,448.571,-752.94,-749.804,.143,limestone);
  patch(448.585,451.091,-749.869,-749.796,.142,stone);
  fence(451.13,-753.13,451.13,-749.218,1.117,true);
  shrubLine(449.335,450.829,-750.542,.137,.469);
  patch(440.988,451.351,-749.204,-746.214,.134,asphalt);
  for(const [l,r,m]of [[441.016,443.397,pad],[443.421,446.261,stone],
                         [446.294,448.458,limestone],[448.476,451.325,pad]]){
    patch(l,r,-749.175,-747.671,.138,m);
    patch(l,r,-747.645,-746.241,.138,m);
  }
  patch(448.53,449.644,-747.986,-746.832,.144,loam);
  for(const x of [448.46,449.661])patch(x,x+.059,-748.067,-746.772,.147,stone);
  for(const y of [-748.055,-746.828])patch(448.526,449.647,y,y+.051,.147,stone);
  patch(451.37,461.829,-764.016,-746.165,.133,parking);
  patch(451.376,451.524,-763.976,-746.188,.139,limestone);
  for(let j=0;j<6;j++){
    const y=-763.314+2.87*j;
    patch(451.536,456.197,y,y+.018,.136,asphalt);
  }
}

// Baldwin. The 2025 ortho shows a brick apron next to 89 and a
// continuous canopy at 90–88. The shaded joints, plants and the pit
// margins below those crowns are estimates. The previous backing of
// the western block (z=.137) stopped at x=352 and covered both pits.
function baldwinForecourts(){
  group('Baldwin · 89 paving and side planting');
  // The two pale forecourts east of the blue construction cover are
  // hard standing, broken by a dark planting strip, not a single lawn.
  // Retain the three independent pedestrian approaches above these.
  for(const [l,r,y,finish]of [[387.572,390.826,-730.998,limestone],
    [391.381,392.481,-730.988,stone],[394.104,398.517,-730.858,pad]]){
    const half=(r-l)*.5;
    patch(l,r,-734.149,y,.135,soil);
    for(let i=0;i<2;i++){
      const x=l+i*half;
      patch(x+.014,x+half-.014,-734.137,-732.437,.139,finish);
      patch(x+.014,x+half-.014,-732.418,y-.011,.139,finish);
    }
    patch(l,r,-734.141,-734.042,.142,stone);
  }
  // A continuous planter edge at the north side of the two drives.
  patch(390.843,391.362,-734.137,-731.031,.134,soil);
  for(const y of [-733.889,-733.366,-732.707,-732.121,-731.557])
    shrubLine(390.923,391.275,y,.134,.291,y> -732);
  patch(398.536,400.973,-734.071,-731.424,.131,turf);
  patch(398.538,398.634,-734.066,-731.431,.142,stone);
  for(const [x,y,r]of [[366.978,-732.362,1.071],[372.94,-732.476,.654],
      [377.731,-733.018,.816],[374.829,-748.716,.871],[391.273,-747.196,.853],
      [399.685,-732.714,.669]]){
    pipe(x,y,.124,.133,r,soil,11);
  }
  // Differentiate shallow beds and paving on the two sides of the
  // carriageway. Low edging stays inside the planting, off the paths.
  patch(370.193,373.21,-730.623,-728.713,.133,soil);
  patch(370.205,373.192,-730.617,-730.544,.139,limestone);
  shrubLine(370.319,372.814,-730.273,.133,.366);
  patch(375.346,379.269,-731.589,-730.392,.134,loam);
  shrubLine(375.563,379.035,-731.047,.134,.302,true);
  patch(373.296,376.142,-751.416,-750.488,.138,soil);
  patch(373.312,376.187,-750.518,-750.417,.144,stone);
  shrubLine(373.589,375.873,-750.894,.138,.454);
  patch(358.417,359.151,-751.839,-746.491,.134,loam);
  for(const y of [-750.773,-750.282,-749.628,-748.967])
    shrubLine(358.604,358.984,y,.134,.278,true);
  patch(363.152,363.211,-750.203,-746.229,.143,limestone);
  patch(394.867,396.603,-751.131,-746.246,.133,loam);
  for(const x of [394.897,396.498])patch(x,x+.071,-751.118,-746.259,.14,stone);
  for(const [x,y,h]of [[395.382,-749.963,.286],[395.874,-748.445,.428],[395.459,-747.328,.303]])
    shrubLine(x-.276,x+.217,y,.133,h,true);
  patch(398.58,403.762,-752.984,-751.375,.137,turf);
  patch(398.58,403.784,-751.483,-751.369,.144,wall.honey);
  shrubLine(398.895,400.735,-752.232,.137,.442);
  shrubLine(401.134,403.518,-752.164,.137,.37,true);
  patch(363.22,367.95,-749.96,-746.26,.134,loam);
  for(let j=0;j<14;j++){
    const y=-749.93+j*.259;
    for(let i=0;i<9;i++){
      const x=363.249+(i-(j&1)*.5)*.57;
      const a=Math.max(363.25,x),b=Math.min(367.895,x+.557);
      if(b>a)patch(a,b,y,y+.245,.138,[wall.honey,wall.rose,wall.rust][(i*3+j*7+i*j)%3]);
    }
  }
  // The low metal boundary between 91 and 89 is set back from both
  // paths. Leave the western brick apron accessible at the pavement.
  fence(367.006,-750.874,367.006,-746.411,.572);
  patch(367.103,367.98,-749.641,-746.41,.14,soil);
  patch(366.176,367.981,-746.562,-746.399,.142,stone);
  patch(367.874,367.966,-749.626,-746.507,.143,limestone);
  for(const [x,y,h]of [[367.42,-749.044,.664],[367.583,-748.211,.399],[367.466,-747.768,.51],[367.347,-746.973,.735]])
    shrubLine(x-.209,x+.222,y,.14,h,h>.5);

  group('Baldwin · 90 and 88 shaded front courts');
  patch(341.292,342.143,-732.245,-727.401,.14,soil);
  patch(342.138,342.207,-732.245,-727.401,.144,stone);
  for(const [y,h]of [[-727.918,.443],[-728.39,.352],[-729.197,.596],[-729.659,.444],[-731.398,.389]])
    shrubLine(341.471,342.003,y,.14,h);
  // Two independently edged beds stop at the side of the concrete
  // walks. Leave the passage behind the existing fence open at both ends.
  patch(343.974,351.13,-728.366,-727.259,.14,loam);
  patch(343.939,351.168,-728.431,-728.359,.145,stone);
  for(const [x,u,h]of [[344.133,345.597,.53],[345.924,346.467,.761],[347.95,348.489,.44],[349.517,350.938,.621]])
    shrubLine(x,u,-727.899,.141,h);
  patch(345.327,349.557,-732.631,-731.593,.14,turf);
  patch(349.554,351.192,-732.076,-728.464,.14,lawn);
  patch(349.554,349.621,-732.076,-728.442,.144,limestone);
  patch(351.136,351.192,-732.076,-728.449,.144,limestone);
  patch(345.111,346.233,-734.117,-732.716,.14,lawn);
  for(const [x,y]of [[345.624,-733.616],[350.192,-730.446]]){
    const h=.427;
    patch(x-h,x+h,y-h,y+h,.143,loam);
    for(const s of [-1,1]){
      const u=x+s*(h+.034),t=y+s*(h+.034);
      patch(u-.031,u+.031,y-h-.063,y+h+.063,.146,stone);
      patch(x-h,x+h,t-.031,t+.031,.146,stone);
    }
  }
  for(let i=0;i<3;i++){
    const a=343.99+1.793*i;
    for(let j=0;j<3;j++){
      const y=-731.543+1.016*j;
      patch(a,a+1.768,y,y+.997,.1395,(i+j)%4===1?stone:pad);
    }
  }
}

// George Brown House, 186 Beverley. Ironwork and converging front
// walk are visible from Beverley and on the municipal aerial. Keep
// the gate clear of the steps and outside the travelled sidewalk.
function brownGarden(){
  group('George Brown House · forecourt and ironwork');
  for(const [x,y,u,t]of [[487.938,-733.815,487.938,-719.706],[487.938,-717.017,487.938,-709.821],
                         [469.127,-733.815,487.932,-733.815],[460.389,-733.815,466.851,-733.815]]){
    fence(x,y,u,t,.973,false,u===487.932);
    for(const [a,b]of [[x,y],[u,t]]){
      if(a===487.932)continue;
      block(a-.087,b-.087,a+.087,b+.087);
      pipe(a,b,.141,1.139,.071,iron,8);
      pipe(a,b,.979,1.06,.087,lead,8);
      rod(v(a,b,1.128),v(a,b,1.291),.089,iron,6,.013);
    }
  }
  for(const s of [-1,1]){
    const y=-718.42;
    const p=(x,d)=>v(x,y+s*d,.143);
    const stripe=(x,a,t,b,m)=>s>0?quad(p(x,0),p(t,0),p(t,b),p(x,a),m):quad(p(t,0),p(x,0),p(x,a),p(t,b),m);
    stripe(482.894,1.169,484.391,2.349,limestone);
    stripe(484.391,2.349,486.285,2.349,limestone);
    stripe(486.285,2.349,487.688,1.157,limestone);
    patch(480.578,482.754,y+s*2.758-.509,y+s*2.758+.507,.136,soil);
    shrubLine(480.875,482.612,y+s*2.758,.137,.798,true);
  }
  for(const [l,r,h]of [[459.225,463.067,.464],[464.098,466.885,.627],
                        [469.132,471.392,.732],[473.386,477.964,.438],[478.753,480.28,.541]]){
    patch(l,r,-728.018,-727.138,.136,soil);
    patch(l-.019,r+.017,-728.101,-728.01,.14,stone);
    // Small groups with bare soil in the gaps. Individual crowns
    // and species against the plinth cannot be measured under the trees.
    const clusters=l<460?[[.12,.21,.351],[.323,.783,.526],[.838,.93,.252]]:
      l<466?[[.104,.688,.542],[.748,.884,.293]]:
      l<472?[[.113,.316,.411],[.367,.919,.284]]:
      l<478?[[.044,.286,.55],[.418,.532,.325],[.587,.746,.621],[.806,.939,.253]]:
      [[.138,.391,.254],[.468,.887,.496]];
    for(const [a,b,k] of clusters)
      shrubLine(l+a*(r-l),l+b*(r-l),-727.915+.71*k,.137,h*(k+.518),k>.46);
  }
  for(const [y,t]of [[-729.027,-720.556],[-716.211,-710.36]]){
    patch(487.021,487.861,y,t,.136,loam);
    for(let d=y+.148;d<t;d+=.499)shrubLine(487.224,487.707,d,.138,.793+.109*Math.cos(d));
  }
}

export function beverleyGround() {
  parcels();
  gardens();
  edgeGardens();
  yards();
  mural();
  lane();
}
