// 27 Grosvenor occupies three half-levels to either side of the
// fixed middle stair. North, south and lane walls are separate surveys.
export const garageNorth=[[1449.6,-221.7],[1407.33,-221.79]];
export const garageSouth=[[1407.07,-258.67],[1448.99,-258.59]];
export const laneEdge=[[1406.1,-232.49],[1406.216,-248.15]];
export const eastGate=[10.875,14.976,1.219];
export const westGate=[3.142,9.771,1.196];
export const laneRiser=[8.317,1.914];
export const intakeFoot=[[1406.2,-237.52],[1405.93,-237.53],[1404.93,-238.11],
  [1404.351,-239.08],[1404.208,-240.51],[1404.272,-242.417],[1404.92,-243.36],
  [1406.21,-243.91],[1406.21,-248.15],[1407.05,-248.15],[1407.07,-258.67]];
import { jambPoint } from './kitchen-site.js';
const gateCut=([a,b,d])=>[[a,0],[a,d],[b,d],[b,0]].map(([u,z])=>jambPoint(garageSouth,u,z));
export const garageFoot=[...garageNorth,[1407.35,-232.44],laneEdge[0],...intakeFoot,
  ...gateCut(westGate),...gateCut(eastGate),garageSouth[1],[1448.93,-228.73],[1449.62,-228.72]];
export const courtWall=[[1413.89,-279.85],[1420.43,-279.84],[1420.53,-270.71],
  [1464.41,-270.47],[1464.47,-267.67],[1462.72,-267.66],[1462.5,-258.52],
  [1460.27,-258.43],[1459.8,-257.91],[1459.38,-257.26],[1458.73,-254.06],
  [1451.5,-253.99],[1451.52,-252.66],[1448.99,-252.56],[1448.99,-258.59],
  [1440.15,-258.6],[1440.11,-264.25],[1414.6,-264.11]];
export const lowerTop=4.511,upperTop=5.489;
export const stairBase=[[1421.53,-240.65],[1435.26,-240.66],[1435.15,-235.58],[1421.42,-235.79]];

// Datum at the sidewalk. The six granite nosings and the rails use the
// same offsets for the controller, graph and built mesh.
export const drew25={
  edge: -224.962, tread: .333, count: 6, rise: .155, pavement: .205,
  toe: -217.924, crossing: -216.716, gutter: .01, door: -230.293, rampWest:1451.983,
  rails:[1453.877,1456.179,1458.481,1460.783],
};
export const drew15={west:1492.798,east:1498.526,door:-227.889,edge:-226.323};
export const drewPlanters = [[1460.223,-223.011],[1454.511,-222.971]];
