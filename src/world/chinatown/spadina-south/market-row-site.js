// North face of Dundas W at Kensington and Augusta. City of Toronto 2025
// 3D Massing, One Address and orthophoto (OGL Toronto). 594 has a
// clipped street corner visible in HCD vol. 2, p. 96. Coordinates in metres.
// prettier-ignore
export const rowLots = [
  [140157,7.61,[[-178.05,31.52],[-178.31,1.04],[-166.3,0.96],[-166.11,14.06],[-166.24,25.61],[-166.13,31.78]]],
  [140165,6.82,[[-189.97,31.43],[-190.26,1.12],[-178.56,1.04],[-178.3,31.52]]],
  [140142,7.64,[[-212.59,19.08],[-212.4,1.5],[-206.68,1.59],[-206.66,0.47],[-190.87,0.64],[-191.14,12.71],[-192.01,12.68],[-192.22,17.95],[-191.12,18.0],[-191.48,30.2],[-197.51,30.17],[-197.4,19.26],[-201.44,19.21],[-201.5,24.44],[-206.99,24.37],[-206.93,19.09]]],
  [140161,10.79,[[-221.34,28.13],[-221.2,13.48],[-222.76,13.46],[-222.81,18.22],[-232.32,18.11],[-232.19,5.23],[-232.88,5.22],[-232.85,2.01],[-221.1,2.15],[-221.08,0.37],[-214.2,0.45],[-214.47,28.21]]],
  [140113,9.57,[[-253.65,4.78],[-253.657,1.713],[-252.241,0.25],[-235.9,0.26],[-235.9,5.46],[-237.1,5.46],[-237.09,18.21],[-242.07,18.21],[-242.07,19.54],[-234.26,19.55],[-234.24,33.37],[-224.79,33.37],[-224.79,38.01],[-253.23,38.13],[-254.57,37.86],[-257.57,35.83],[-257.58,25.39],[-253.26,25.29],[-252.91,14.28],[-253.42,14.28],[-253.42,9.79],[-252.34,9.79],[-252.34,4.78]]],
  [140335,7.76,[[-182.96,38.27],[-182.96,37.74],[-191.46,37.57],[-191.56,34.49],[-187.18,34.35],[-187.15,32.06],[-184.25,32.14],[-184.23,31.74],[-168.32,31.94],[-168.39,38.42]]],
  [140215,7.96,[[-188.78,43.86],[-188.75,41.22],[-182.99,41.37],[-182.97,38.52],[-168.39,38.67],[-168.4,39.7],[-166.37,39.72],[-166.47,49.81],[-169.72,49.77],[-169.74,51.18],[-182.84,51.05],[-182.84,50.54],[-188.09,50.48],[-188.05,47.2],[-182.75,47.24],[-182.84,43.93]]],
  [140598,5.11,[[-196.74,61.5],[-196.75,56.7],[-189.6,56.7],[-189.61,53.39],[-182.72,53.4],[-182.73,51.22],[-176.45,51.22],[-176.45,51.68],[-169.64,51.68],[-169.64,52.13],[-168.65,52.13],[-168.64,54.81],[-169.11,54.81],[-169.11,55.13],[-168.46,55.13],[-168.45,57.27],[-166.4,57.27],[-166.39,62.5],[-182.64,62.51],[-182.69,59.99],[-189.18,59.99],[-189.18,62.07],[-194.3,62.07]]],
  [140593,7.05,[[-305.81,24.01],[-305.93,10.48],[-305.76,.68],[-283.73,.57],[-283.73,.79],[-275.1,.92],[-273.27,2.87],[-273.55,23.45],[-283.85,23.51],[-283.92,23.74],[-294.8,23.82],[-294.81,24.03],[-300.24,23.94],[-300.24,24.21]]],
  // Redeveloped block. © OpenStreetMap contributors, ODbL. Exterior
  // shell of building:part ways 1582532232–49 at the lowest two levels.
  [140665,53.48,[[-344.39,-93.19],[-321.49,-93.29],[-321.25,-71.4],[-301.55,-71.01],[-301.88,-73.17],[-300.37,-73.43],[-302.2,-85.5],[-284.73,-87.85],[-275.42,-21.75],[-344.23,-21.69]]],
];
// Door centres along the numbered edge, depth of glass, clear leaf,
// and optional entrance platform. Openings and recesses use identical
// offsets in the geometry, the floor function, and the approach tests.
const schedule = [
  ['564', 140157, 1, 4.712, 0.584, 1.183],
  ['562A', 140157, 1, 6.328, 0.35, 1.063],
  ['562', 140157, 1, 10.702, 0.427, 1.195],
  // 2025 ortho gap between the two outdoor seating banks, verified
  // against the south arch in the El Rey frontage photos. The OAR
  // point at the north end is inside the building, not on this leaf.
  ['2A', 140157, 3, 5.196, 0.494, 1.327],
  ['570', 140165, 1, 0.926, 0.324, 1.156],
  ['568', 140165, 1, 8.766, 0.823, 1.854],
  ['580', 140142, 1, 4.586, 0.355, 1.186],
  // CHI Realty 578 Dundas front, Feb 2025. Customer access is right
  // of the yellow display. A separate black door is left of it.
  ['578', 140142, 3, 4.482, 0.637, 1.222],
  ['576', 140142, 3, 7.354, 0.423, 1.174],
  ['574', 140142, 3, 13.994, 0.443, 1.228],
  ['588', 140161, 7, 4.693, 0.256, 1.042, 4, 0.151, 0.294, 1.052],
  ['586', 140161, 7, 7.045, 0.267, 1.073, 4, 0.151, 0.294, 1.052],
  ['584', 140161, 9, 5.678, 1.035, 1.206, 3, 0.157, 0.293, 0.279],
  ['594', 140113, 1, 1.018, 0.461, 1.162],
  // Two brick risers visible at the red door in Whippersnapper's exterior
  // photograph. Keep the leading edge behind the inner pavement joint.
  ['594R', 140113, 2, 10.406, 0.312, 1.008, 2, .142, .264, .328],
  ['W', 140113, 2, 15.197, 0.181, 1.075, 2, 0.137, 0.266, 0.514],
  // HCD vol. 2 p. 15 shows the raised entrance. Riser count and run are estimates.
  ['141', 140113, 21, 4.043, 0.297, 1.119, 3, 0.15, 0.277, 0.746],
  ['143', 140113, 19, 0.892, 0.22, 1.116],
  ['145', 140113, 17, 10.106, 0.251, 1.14],
  ['147', 140113, 17, 0.918, 0.327, 1.139],
  ['149', 140113, 15, 9.486, 0.368, 1.143],
  ['151', 140113, 15, 4.286, 0.572, 1.146],
  ['2', 140335, 8, 0.973, 0.399, 1.019, 4, 0.154, 0.271, 1.08],
  ['4', 140215, 6, 3.581, 0.458, 1.059, 3, 0.143, 0.283, 0.868],
  ['8', 140598, 14, 1.121, 0.353, 1.094, 4, 0.155, 0.27, 0.836],
  ['10', 140598, 16, 0.937, 0.293, 1.139, 4, 0.156, 0.278, 0.938],
  ['6', 140215, 6, 5.982, 0.253, 1.074, 2, 0.166, 0.27, 0.986],
];
export const rowDoors = {};
export const rowLotsById = new Map(rowLots.map((lot) => [lot[0], lot]));
for (const [no, id, k, u, d, w, n = 0, rise = 0, tread = 0, pad = 0] of schedule) {
  const ring = rowLotsById.get(id)[2];
  const [x, y] = ring[k],
    [r, t] = ring[(k + 1) % ring.length];
  const l = Math.hypot(r - x, t - y),
    c = (r - x) / l,
    s = (t - y) / l;
  const ax = x + c * u,
    ay = y + s * u;
  rowDoors[no] = {
    no,
    id,
    k,
    u,
    d,
    w,
    n,
    rise,
    tread,
    pad,
    c,
    s,
    ax,
    ay,
    x: ax - s * d,
    y: ay + c * d,
    run: pad + (n - 1) * tread,
    half: w * 0.5 + 0.132,
    z: 0.145 + n * rise,
  };
}
// Unnumbered closed leaf in the north part of the striped façade.
// OAR 14209316 projects here from behind the wall. This is a second
// physical doorway, with no additional address or navigation target.
const [[px,py],[qx,qy]]=rowLotsById.get(140157)[2].slice(4,6);
const length=Math.hypot(qx-px,qy-py);
const u=2.228577,c=(qx-px)/length,s=(qy-py)/length,d=.281;
export const mezcalNorth={id:140157,k:4,u,c,s,d,w:1.226,z:.145,
  x:px+c*u-s*d,y:py+s*u+c*d};
const flights = Object.values(rowDoors).filter((f) => f.n);
export const kCurb = -159.19;
export const northLip = -2.048;
// Ramp continues into the return with the same fall. The drain rim and
// the timber mast feet stay on the level surfaces either side of it.
export const riseRun = 0.316;
// EOR 31928, TCL 14673107. The 2.69 m opening at Dundas fans
// into the wider service court between 618 and 620. Heights refer
// to the same triangular faces used by the pavement, in Chinatown m.
export const augustaX=[-310.621,-310.206,-307.517,-305.921];
export const augustaY=[-2.042,-1.881,.92];
export function augustaHeight(i,j) {
  if(!i||i===3)return j?.145:.148;
  return [.008,.018,.151][j];
}
function augustaLevel(x,y) {
  if(y>=.92)return .151;
  const i=x<augustaX[1]?0:x<augustaX[2]?1:2,j=y<augustaY[1]?0:1;
  const u=(x-augustaX[i])/(augustaX[i+1]-augustaX[i]);
  const v=(y-augustaY[j])/(augustaY[j+1]-augustaY[j]);
  const a=augustaHeight(i,j),c=augustaHeight(i+1,j+1);
  return u>v?a*(1-u)+augustaHeight(i+1,j)*(u-v)+c*v:
    a*(1-v)+augustaHeight(i,j+1)*(v-u)+c*u;
}
export function marketRowGrade(x, y) {
  if (y < northLip || x >= kCurb) return 0;
  if(x>=augustaX[0]&&x<=augustaX[3]&&y>=augustaY[0]&&y<=77.411)return augustaLevel(x,y);
  if (y > -0.6) {
    for (const f of flights) {
      if (Math.abs(f.ax - x) + Math.abs(f.ay - y) > 3.3) continue;
      const delta = (x - f.ax) * f.c + (y - f.ay) * f.s;
      if (Math.abs(delta) > f.half + 0.004) continue;
      const inward = -(x - f.ax) * f.s + (y - f.ay) * f.c;
      if (inward < -f.run - 0.001 || inward > f.d + 0.046) continue;
      return 0.145 + f.rise * Math.min(f.n, 1 + Math.floor((inward + f.run + 0.001) / f.tread));
    }
  }
  if(x< -258.294&&y<38.484){
    if(x<=-269.184)return .143;
    if(x< -269.04)return .144;
    if(x<=-258.458)return .003;
    return .143;
  }
  return .001+.144*Math.min(1,(kCurb-x)/riseRun,(y-northLip)/riseRun);
}
