// 75–81 Elizabeth and the service courts on Hagerman. Clockwise source
// outline, without the repeated closure. See 141970 in the 2025 register.
import {courtsBlocked,parkStops,terrace,diversity,seftonMain,seftonUpper,courtyard}from './elizabeth-courts.js';
import {inside,beside,along,closeTo,within} from './navigation.js';
export const elizabethBounds=[[1228.47,-1147.453],[1273.25,-1146.313],[1273.25,-1148.898],[1276.9,-1148.87],[1276.9,-1145.608],[1328.22,-1145.608],[1328.22,-1121.47],[1281.68,-1121.47],[1281.68,-1097.639],[1229.905,-1097.639],[1228.47,-1120.615]];
export const office=[
 [1229.974,-1122.792],[1247.226,-1122.701],[1257.182,-1122.67],[1257.229,-1132.384],
 [1256.484,-1134.203],[1256.487,-1134.555],[1256.47,-1141.523],[1256.534,-1141.988],
 [1256.523,-1144.483],[1256.613,-1146.84],[1230.244,-1147.255],[1230.099,-1134.939]
];
export const western=[office[0],office[10]];
export const landing=[[.34,.216],[3.268,.412],[5.576,.412],[8.978,.216]];
export function ramp75(d){
  for(let i=1;i<landing.length;i++){
    const [a,z]=landing[i-1],[b,h]=landing[i];
    if(d>=a&&d<=b)return z+(h-z)*(d-a)/(b-a);
  }
  return .215;
}
export const shoulder=-1.352;
// 2023 stem/fixture returns and the CreateTO frontal observation.
// Yellow bollards are estimated from the photographed spacing.
export const chargeStem=[1227.44,-1110.53],greenKiosk=[1227.29,-1108.81];
export const guards75=[
 [1227.411,-1110.05],[1227.418,-1111.01],
 [1227.259,-1108.397],[1227.261,-1109.223]
];
export const elizabethSolids=[office];
export const elizabethStops=[['伊丽莎白街市政办公室','75–81 Elizabeth St',1229.124,-1126.868,92,1],...parkStops];
export function elizabethGrade(x,y){
  if(!within(x,y,1228.465,-1148.9,1328.225,-1097.634)||!inside(x,y,elizabethBounds))return;
  if(x<1230.2&&y< -1122.792&&y> -1131.97){
    const [d,u]=along(x,y,...western);
    if(u>shoulder-.013&&u<.16)return ramp75(d);
  }
  if(x>=1273.25&&x<=1276.9&&y< -1141.813)return .132;
  if(inside(x,y,terrace)||inside(x,y,diversity))return .252;
  if(inside(x,y,seftonMain))return .239;
  if(inside(x,y,seftonUpper))return .241;
  if(inside(x,y,courtyard))return .221;
  return .215;
}
export function elizabethBlocked(x,y){
  if(x>1226.69&&x<1228.234&&y> -1111.554&&y< -1107.955){
    if(within(x,y,1227.172,-1110.788,1227.643,-1110.242,.282))return true;
    if(within(x,y,1227.019,-1109.091,1227.561,-1108.548,.262))return true;
    if(guards75.some(([a,b])=>Math.hypot(a-x,b-y)<.317))return true;
  }
  if(!within(x,y,1228.145,-1149.21,1328.55,-1097.3))return false;
  if(x<1231.25){
    const [d,u]=along(x,y,...western);
    // Preserve the clear run between the sloping handrail and the wall.
    // Both end posts project farther than the tube centreline.
    if(Math.abs(u-shoulder)<.286&&d>.062&&d<9.259)return true;
    if(d>-.268&&d<24.721&&u>(d>9.12?-.422:-.364)&&u<.094)return true;
  }
  if(x>1229.53&&x<1257.741&&y> -1135.16&&y< -1122.274){
    // Northerly garden windows have raised sill pans. The east wall turns
    // back twice towards the service yard. Follow those turns, not a box.
    if(closeTo(x,y,office.slice(0,6),.383,false))return true;
  }
  return courtsBlocked(x,y);
}
