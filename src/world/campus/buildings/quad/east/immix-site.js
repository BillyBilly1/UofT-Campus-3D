// 480–494 Yonge / 1 and 7 Grosvenor. This frontage changes depth
// three times. The glass screen, two historic walls, third-floor
// office door and residential door are all independent.
import { jambPoint } from './kitchen-site.js';
const ne=[1552.76,-221.23],nw=[1516.83,-221.37],sw=[1517.24,-268.24];
export const merchant=[[1555.31,-268.15],[1555.23,-259.05]];
export const clockEast=[[1552.68,-254.94],[1552.63,-250.16]];
export const clockBlock=[[1547.82,-254.99],...clockEast,[1547.77,-250.21]];
export const clockNorth=[clockEast[1],[1553.06,-250.156],[1552.99,-242.22],[1552.06,-242.23],
  [1552.05,-241.75],[1552.35,-241.74],[1552.33,-239.22],[1552.91,-239.21]];
export const clockSouth=[merchant[1],[1552.47,-259.08],[1552.5,-254.95],clockEast[0]];
export const marugame=[clockNorth[7],ne];
export const upperStreet=[ne,[1551.33,-221.25],[1551.32,-220.82],[1518.06,-221.1],[1518.06,-221.36],nw];
export const grosvenor=[upperStreet[2],upperStreet[3]];
export const loading=[nw,sw],southLine=[sw,[1555.3,-267.92],merchant[0]];
export const officeRoof=[sw,southLine[1],merchant[1],[1545.49,-259.14],[1545.34,-239.28],...marugame,...upperStreet.slice(1)];
export const twoDoors={bank:[4.635,5.671,1.041],clock:[1.36,3.444,.257],glass:[.648,2.441,3.899],
  restaurant:[10.438,11.724,.223],side:[6.234,7.451,.179],retail:[8.752,9.927,.089],sales:[15.087,17.594,.693],lobby:[21.489,24.072,1.219]};
const parts=(ends,holes)=>holes.flatMap(([l,r,d])=>[[l,0],[l,d],[r,d],[r,0]].map(([x,z])=>jambPoint(ends,x,z)));
const {clock,restaurant,side,retail,sales,lobby}=twoDoors;
export const immixFootprint=[...southLine,...[[3.158,0],[3.874,1.041],[6.398,1.041],[6.398,0]].map(([x,d])=>jambPoint(merchant,x,d)),...clockSouth,
  ...parts(clockEast,[clock]),...clockNorth,...parts(marugame,[side,restaurant]),...upperStreet.slice(0,3),
  ...parts(grosvenor,[retail,sales,lobby]),...upperStreet.slice(3)];
// Upper tower. The measured outside of each balcony, including the
// two strips above the low southern wing. Clock centre at 1550.22,-252.56.
export const westTip=[1517.24,-268.24],westStep=[1517.84,-258.29],westKnee=[1518.31,-249.84];
export const terraceWest=[1518.16,-229.7],terraceEast=[1544.02,-229.48];
export const eastKnee=[1544.18,-248.83],eastStep=[1544.27,-258.08];
export const roofSouth=[1546.81,-267.99],roofTip=[1546.73,-258.56],occupied=[1546.72,-258.06],lobbyNorth=[1546.86,-220.85];
export const notch=[1546.64,-248.81],corner=[1546.96,-231.85],terraceNE=[1544.04,-231.88];
export const penthouse=[[1517.84,-258.29],[1544.27,-258.08],[1544.18,-248.83],[1541.72,-248.85],
  [1541.63,-238.05],[1519.84,-238.24],[1519.94,-249.77],[1518.31,-249.84],[1517.77,-249.84]];
export const mechanical=[[1518.56,-251.49],[1518.61,-257.94],[1530.68,-257.84],[1530.73,-252.1],[1529.26,-252.11],[1529.26,-251.4]];
export const flyingBase=12.45;
