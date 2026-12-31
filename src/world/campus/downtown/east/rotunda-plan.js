// L2 leasing grid registered at the two exterior apertures. The two
// central stair heads are north of the roundel. Street-level frames
// 184:1466–1499 fix the approach columns, alcoves and construction.
import {within,closeTo,inside} from './navigation.js';
export const hubs=[[1512.104,-1297.211,.449],[1529.682,-1297.142,.391]];
export const standards=[1491.407,1501.472];
export const wayside=[1503.763,-1303.879];
export const bench=[1505.066,-1304.241,1507.946,-1303.575];
export const display=[1519.684,-1304.172];
export const displayBase=[[1518.741,-1303.768],[1520.511,-1304.743]];
export const liftRail=[1526.883,1529.312];
export const shafts=[[-1300.441,-1298.172],[-1295.374,-1293.038],[-1291.813,-1289.474]];
export const westLine=y=>1516.792-(y+1308.5)*.01657;
export const eastLine=y=>westLine(y)+8.508;
export const swCorner=[[1525.047,-1308.482],[1526.242,-1306.624]];
export const bins=[[1521.524,-1326.554],[1522.689,-1362.371]];
export const islands=[[1522.111,-1339.513,1.12],[1522.277,-1352.719,1.186]];
export const benches=[[1523.466,-1319.369,4.717],[1523.429,-1359.764,5.332]];
export const westStart=-1308.494,eastStart=-1308.512;
export const wBreak=-1374.146,eBreak=-1374.128;
export const westEnd=[1510.028,-1381.986],eastEnd=[1531.843,-1379.937];
const left=[[1515.464,-1306.624],[1516.227,-1306.864],[1516.63,-1307.435],
  [westLine(westStart),westStart],[westLine(wBreak),wBreak],westEnd,
  [1508.82,westEnd[1]],[1508.82,-1306.624]];
const right=[[1526.776,-1306.624],[1525.886,-1306.874],[1525.422,-1307.568],
  [eastLine(eastStart),eastStart],[eastLine(eBreak),eBreak],eastEnd,
  [1532.82,eastEnd[1]],[1532.82,-1306.624]];
export function shaftBlock(x,y){
  if(x<1526.197||x>1529.821||y> -1288.914||y< -1301.091)return false;
  for(const [l,r]of shafts)if(y>l-.536&&y<r+.536)return true;
  return false;
}
export function approachBlocked(x,y){
  if(x<1490.654||x>1508.437||y< -1306.955||y> -1297.112)return false;
  if(within(x,y,...bench,.335))return true;
  if(Math.abs(x-wayside[0])<.564&&Math.abs(y-wayside[1])<.914)return true;
  if(standards.some(u=>Math.hypot(x-u,Math.abs(y+1302.001)-4.375)<.596))return true;
  return false;
}
export function roundBlock(x,y,i){
  if(shaftBlock(x,y))return true;
  if(i===2&&hubs.some(([a,b,r])=>Math.hypot(x-a,y-b)<r+.301))return true;
  // The return of the glass bridge reaches beyond the filleted well.
  if(i===2&&x>=1517.592&&x<=1526.523&&Math.abs(y+1368.199)<.31)return true;
  if(i!==1)return false;
  if(y> -1307.031){
    if(y< -1302.493&&closeTo(x,y,displayBase,.639,false))return true;
    for(const [a,b,r]of hubs)if(Math.hypot(x-a,y-b)<r+.305)return true;
  }
  if(y<= -1306.187&&y> -1382.453){
    if((x<1518.711&&(inside(x,y,left)||closeTo(x,y,left,.427)))||
       (x>1524.373&&(inside(x,y,right)||closeTo(x,y,right,.427))))return true;
    // Deep bronze lettering on the medallion projects 0.506 m
    // beyond the A&F planks, on a 338 cm round lightbox.
    if(y> -1355.832&&y< -1343.061&&x>eastLine(y)-.574)return true;
    if(y>eBreak+.436&&y<eBreak+4.629&&x>eastLine(y)-.811)return true;
    for(const [a,b]of bins)if(Math.abs(x-a)<.725&&Math.abs(y-b)<.662)return true;
    for(const [a,b,r]of islands)if(Math.hypot(x-a,y-b)<r+.34)return true;
    for(const [a,b,w]of benches)if(Math.abs(x-a)<.987&&Math.abs(y-b)<w*.5+.343)return true;
  }
  return false;
}

