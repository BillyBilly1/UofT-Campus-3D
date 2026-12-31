// John David Eaton Building. Clockwise City of Toronto 3D Massing rings.
// Only the outward parts of the two wings reach the court. The Elizabeth
// forecourt wraps the clinical tower at grade. The canopy is overhead.
export const eatonNorth = [
  [1091.62,-534.86],[1091.15,-504.06],[1119.23,-503.63],[1119.81,-541.91],
  [1114.92,-538.09],[1114.45,-506.58],[1096.36,-506.85],[1096.72,-530.63],
];
export const eatonSouth = [
  [1082.8,-550.44],[1097.27,-561.58],[1097.55,-580.88],[1115.59,-580.61],
  [1115.34,-564.24],[1128.9,-552.5],[1131.87,-552.46],[1131.97,-554.81],
  [1120.33,-564.88],[1120.64,-591.28],[1111.94,-591.41],[1112.01,-595.82],
  [1101.55,-595.97],[1101.48,-591.81],[1092.66,-591.94],[1092.26,-565.2],[1082.91,-557.92],
];
// At the two service cores use the exact m2411 south edge for the junction.
const seam = x=>[x,-553.32+(x-1017.53)*0.92/60.84];
export const liftWest = [
  [1030.09,-560.2],[1030.14,-563.1],[1020.8,-563.28],[1020.74,-560],
  [1020.67,-556.28],[1019.99,-556.3],seam(1019.94),seam(1030.04),
];
export const liftEast = [[1030.19,-561.7],seam(1030.04),seam(1037.9),[1038.06,-561.55]];
export const forecourtNorth = [
  eatonNorth[2],[1128.86,-503.48],[1129.57,-544.72],[1129.69,-549.65],eatonNorth[3],
];
export const forecourtSouth = [
  eatonSouth[7],[1132.01,-557.06],[1132.71,-602.01],[1120.72,-602.28],eatonSouth[9],eatonSouth[8],
];
export const entrance = [
  forecourtNorth[2],[1136.78,-544.62],[1136.98,-556.99],forecourtSouth[1],
  forecourtSouth[0],eatonSouth[6],[1134.67,-552.41],[1136.38,-550.82],[1134.61,-549.58],forecourtNorth[3],
];
export const baySouthRings = [
  eatonNorth,eatonSouth,liftWest,liftEast,forecourtNorth,forecourtSouth,entrance,
  [[1141.37,-545.39],[1141.37,-545.01],[1141.76,-545.01],[1141.76,-545.39]],
  [[1141.55,-556.64],[1141.55,-556.26],[1141.94,-556.26],[1141.94,-556.64]],
];
