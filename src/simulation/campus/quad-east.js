// Storefront sections in the same surveyed frames as the visible colonnade.
// Only the public apron/arcade is traversable. Shop and lobby glass stays shut.
import { inside } from './axis.js';
import {
  elevenBase,greenP,plazaBeds,dropPosts,bollards,laneRetail,laneWalls,
} from '../../world/campus/buildings/quad/east/park-site.js';
import { villageEntry,binRow,courtSlope } from '../../world/campus/buildings/quad/east/lemon-site.js';
import { deliveryApron,salonApron,pastryPlot,milanoPlot,clinicPlot } from '../../world/campus/buildings/quad/east/grosvenor-site.js';
import { marketTile,marketBody,cornerPier,patio,archLevel } from '../../world/campus/buildings/quad/east/thai-site.js';
import { counterLine,dockHeight } from '../../world/campus/buildings/quad/east/grenville-site.js';
import { garageSouth,westGate,eastGate,laneEdge,laneRiser,garageFoot,courtWall,
  drew15,drew25,drewPlanters }
  from '../../world/campus/buildings/quad/east/drew-site.js';
import {
  podiumFoot,westColumns,bayStreet,doorway37,doorway38,lowBeds,lobbyDoors,
  garageGates,laneSouth,laneNorth,northPiers,southPiers,entranceCanes,
} from '../../world/campus/buildings/quad/east/murano-site.js';
function arcade(a,b,squares,rounds,depth,z) {
  const w = Math.hypot(b[0]-a[0],b[1]-a[1]);
  return {a,b,squares,rounds,depth,z,w,c:(b[0]-a[0])/w,s:(b[1]-a[1])/w};
}
export const centuryArcades = [
  arcade([1421.46,19.03],[1457.32,19.5],[0.351,5.54,15.998,25.673,35.582],[10.769,20.836,30.627],2.647,0.218),
  arcade([1457.76,19.53],[1464.46,19.62],[],[1.86,4.84],3.039,0.227),
  arcade([1464.91,19.6],[1483.09,19.84],[0.294,9.311,17.876],[4.803,13.594],2.656,0.218),
];
export const centuryBoards = [[11.642,.28,'Yee'],[26.476,.134,'Platis'],[31.501,.363,'Salon']];
function century(x,y) {
  if(x<1421.37||x>1483.19||y<16.8||y>23.27) return null;
  for (const [i,f] of centuryArcades.entries()) {
    const dx=x-f.a[0],dy=y-f.a[1],u=dx*f.c+dy*f.s,d=dy*f.c-dx*f.s;
    if(u<-.045||u>f.w+.045||d< -1.918||d>3.371)continue;
    if(i===0&&centuryBoards.some(([x,y])=>Math.abs(u-x)<.591&&Math.abs(d-y)<.639))return -1;
    if(d>f.depth-.245)return -1;
    if(i===1) {
      if(d>2.32&&(u<0.81||u>f.w-0.81||Math.abs(u-f.w/2)<0.583))return -1;
    } else {
      if(d>-.28&&d<1.11&&f.squares.some(t=>Math.abs(t-u)<0.632))return -1;
      if(i===0&&d>0.52&&(u<0.96||Math.abs(u-5.54)<0.52))return -1;
      if(i===2&&d>0.08&&u>f.w-0.723)return -1;
    }
    const t=d-(i===1?-.488:.401);
    if(f.rounds.some(r=>(r-u)**2+t*t<0.553**2))return -1;
    return f.z;
  }
  return null;
}
// Five 0.16 m risers and the parallel ramp share their datum and rail
// coordinates with the geometry of 20 Grosvenor. The sliding doors stay shut.
export const ymcaApron={
  x:1478.076,y:-189.395,plaza:.246,top:1.046,left:-7.43,right:4.814,rail:6.748,
  stepStart:-5.349,going:.339,rampToe:-13.245,
};
function centralYMCA(x,y){
  const {x:cx,y:cy,plaza,top,left,right,rail,stepStart,going,rampToe}=ymcaApron;
  const u=x-cx,t=y-cy;
  if(u<left-.55||u>rail+.53||t<rampToe-.06||t>.389)return null;
  const edge=stepStart+5*going;
  if(t>=-.233)return -1;
  if(t>stepStart-.29&&(u<left+.248||u>rail-.23))return -1;
  if(t>=rampToe-.091&&t<edge+.128&&u>right-.197&&u<rail+.203){
    if(u<right+.244||u>rail-.294)return -1;
    return plaza+(top-plaza)*Math.min(1,Math.max(0,(t-rampToe)/(edge-rampToe)));
  }
  if(t>stepStart-.771&&t<edge+.978&&[left+.122,-2.378,right-.107].some(a=>Math.abs(a-u)<.241))return -1;
  if(t>=edge)return top;
  if(t<stepStart)return plaza;
  return plaza+(top-plaza)*(Math.floor((t-stepStart)/going)+1)/5;
}
// Recessed public doors at both ends of the north face. The west
// ramp turns onto the landing beyond the last post, leaving the
// sculpture and the raised edge of the stair closed to through traffic.
function drewLevel(x,y){
  if(x>drew15.west-.32&&x<drew15.east+.32&&y<drew15.edge+.38&&y>drew15.door-.43){
    if(x<drew15.west+.303||x>drew15.east-.298||y<drew15.door+.29)return -1;
    return .223;
  }
  const {edge,tread,count,rise,pavement,toe,door,rampWest,rails}=drew25;
  if(x<1449.573||x>1461.336||y<door-.34||y>toe+.29)return null;
  const end=edge-count*tread;
  if(drewPlanters.some(([a,b])=>Math.abs(x-a)<.906&&Math.abs(y-b)<.74))return -1;
  if(y<=door+.273||y<edge+.54&&x>rails[3]-.227)return -1;
  if(x<rampWest+.249&&y<toe+.187){
    if(x>rampWest-.362||y< -228.366)return -1;
    if(y< -221.748&&x<1451.872)return -1;
    return pavement;
  }
  if(x<rails[0]+.276&&y> end-.263&&y<toe+.183){
    if(x>rails[0]-.313||x<rampWest+.268)return -1;
    return pavement+count*rise*Math.min(1,Math.max(0,(toe-y)/(toe-end)));
  }
  if(y<edge+.566&&y>end-.707&&rails.some(r=>Math.abs(r-x)<.244))return -1;
  if(y<=end)return pavement+count*rise;
  if(y<edge)return pavement+rise*(1+Math.floor((edge-y)/tread));
  return pavement;
}
import { branch,portal,side,bankDoor,coopDoor,laneDoor,roundLow }
  from '../../world/campus/buildings/quad/east/peregrine-site.js';
const peregrineEntries=[[localBasis(branch),bankDoor],[localBasis(portal),coopDoor],[localBasis(side),laneDoor]];
function peregrineLevel(x,y){
  for(const [frame,[a,b,set]] of peregrineEntries){
    const [u,d]=frame(x,y);
    if(u<a-.33||u>b+.33||d< -1.32||d>set+.51)continue;
    if(d>-.309&&(u<a+.283||u>b-.276||d>=set-.311))return -1;
    return .201;
  }
  if(x>1506&&y< -298&&[0,6,11].some(i=>Math.hypot(roundLow[i][0]-x,roundLow[i][1]-y)<.57))return -1;
  return null;
}
import { northIrwin,northStep,northPorch } from '../../world/campus/buildings/quad/east/irwin-site.js';
const northEntries=northIrwin.map(line=>({frame:localBasis(line),...northPorch(line)}));
function northIrwinLevel(x,y){
  const {start,going,base,top}=northStep;
  for(const {w,left:l,right:r,pair,frame} of northEntries){
    const [u,d]=frame(x,y);
    if(u<0||u>w||d<start-.18||d>.592)continue;
    if(d>-.89&&(u<l+.218||u>r-.218))return -1;
    if(d>-.106)return -1;
    const col=pair?r+.097:l-.094;
    if((col-u)**2+(d+1.413)**2<.451**2)return -1;
    const a=pair?r:0,b=pair?w:l;
    if(d> -2.153&&d<-.912&&u>a&&u<b)return -1;
    if(u<l+.212||u>r-.212)return null;
    return d<start?base:base+(top-base)*Math.min(3,1+Math.floor((d-start)/going))/3;
  }
  return null;
}
import { cottageFront,cottages,cottageStep } from '../../world/campus/buildings/quad/east/cottage-site.js';
const onCottages=localBasis(cottageFront);
function cottageLanding(x,y){
  const [u,d]=onCottages(x,y);
  if(u<0||u>55.014||d< -4.117||d>.31)return null;
  const {path,step,toe,post,going}=cottageStep;
  for(const e of cottages){
    if(u<e.l||u>e.r)continue;
    const offset=Math.abs(e.x-u),atBay=Math.abs(e.bay-u);
    if(d>-.064||d> -1.193&&atBay<1.871)return -1;
    if(e.iron&&offset>.523&&Math.abs(d+3.642)<.293)return -1;
    if(e.i!==0&&e.i!==9&&atBay<1.568&&d> -3.713&&d< -2.063)return -1;
    if(e.i===9&&u>e.r-.471&&d> -3.891)return -1;
    if(d>toe-.283&&Math.abs(offset-post)<.264)return -1;
    if(offset<post&&d>=toe)return path+step*Math.min(4,1+Math.floor((d-toe)/going));
    return path;
  }
  return null;
}
import { irwinShopFront,shopSteps,shopPlanters } from '../../world/campus/buildings/quad/east/irwin-shops-site.js';
const onIrwinShops=localBasis(irwinShopFront);
function irwinApproach(x,y){
  const [u,d]=onIrwinShops(x,y);
  if(u<0||u>27.696||d< -4.488||d>.996)return null;
  if(d>.595)return -1;
  if(shopPlanters.some(([x,y,r])=>(u-x)**2+(d-y)**2<(r+.219)**2))return -1;
  for(const [i,{x,radius:r,base,count,rise,toe,going,left:a,right:b}] of shopSteps.entries()){
    const w=Math.abs(x-u),edge=toe+count*going;
    if(d>=edge&&u>a+.228&&u<b-.228){
      if(i===0&&Math.abs(u-5.759)<.374&&d>-.271)return -1;
      return base+count*rise;
    }
    if((d>edge-.219&&u>a-.221&&u<b+.221&&w>r-.218)||
      (d>toe-.266&&d<edge+.167&&Math.abs(w-r)<.257))return -1;
    if(d>=toe&&w<r-.213)return base+rise*Math.min(count,1+Math.floor((d-toe)/going));
  }
  return d>-.253?-1:.211;
}
import { irwinSouthLine,irwinSouthEntries,irwinSouthBeds } from '../../world/campus/buildings/quad/east/irwin-south-site.js';
const onIrwinSouth=localBasis(irwinSouthLine);
function irwinSouthLevel(x,y){
  const [u,d]=onIrwinSouth(x,y);
  if(u<0||u>35.091||d< -4.392||d>.467)return null;
  // The small maple and the two porch posts stand outside the stair rails.
  if((x-1505.09)**2+(y-206.79)**2<.344**2)return -1;
  if(d>-.283||d>-.518&&u>13.52&&u<17.814)return -1;
  if(Math.abs(d+.942)<.292&&Math.min(Math.abs(u-10.831),Math.abs(u-13.754))<.303)return -1;
  if(irwinSouthBeds.some(([a,b,reach])=>u>a-.243&&u<b+.243&&d> -reach-.317))return -1;
  for(const {x,base,radius:r,count,rise,going,landing,no}of irwinSouthEntries){
    const offset=Math.abs(u-x),toe=-landing-going*count;
    if(count>1&&d>toe-.259&&Math.abs(offset-r)<.245)return -1;
    if(no===17&&d>-.602&&offset<.793)return -1;
    if(d>=toe&&(offset<r||no===19&&u>30.642&&u<34.842))
      return base+rise*Math.min(count,1+Math.floor((d-toe)/going));
  }
  return .204;
}
import { westIrwin,westStairAt,westToe,westGardens } from '../../world/campus/buildings/quad/east/irwin-west-site.js';
const westEntries=westIrwin.map(e=>({...e,on:localBasis(e.line),width:Math.hypot(e.line[1][0]-e.line[0][0],e.line[1][1]-e.line[0][1])}));
function westIrwinLevel(x,y){
  if((x-1437.55)**2+(y-225.44)**2<.409**2)return -1;
  for(const e of westEntries){
    const [u,d]=e.on(x,y);
    if(u<-.017||u>e.width+.017||d< -7.432||d>.091)continue;
    if(d>=-.265)return -1;
    const {base,count,r,landing,rise,going,no}=e,toe=westToe(e);
    if(westGardens.some(([n,a,y,b,t])=>n===no&&u>a-.243&&u<b+.243&&d>y-.271&&d<t+.256))return -1;
    const centre=westStairAt(e,(-d-landing)/(count*going)),off=Math.abs(u-centre);
    if(count>1&&d>=toe-.239&&Math.abs(off-r)<.237)return -1;
    if(d>=toe&&off<r)return base+rise*Math.min(count,1+Math.floor((d-toe)/going));
    return base;
  }
  return null;
}
function easternLevel(x,y){
  if(x>1436&&x<1460&&y>212&&y<228){
    const z=westIrwinLevel(x,y);
    if(z!==null)return z;
  }
  if(x>1488&&x<1524&&y>203&&y<210){
    const z=irwinSouthLevel(x,y);
    if(z!==null)return z;
  }
  if(x>1488&&x<1517&&y>219&&y<226){
    const z=irwinApproach(x,y);
    if(z!==null)return z;
  }
  if(x>1486&&x<1493&&y>252&&y<309){
    const z=cottageLanding(x,y);
    if(z!==null)return z;
  }
  if(x>1415&&x<1459&&y>234&&y<254){
    const z=northIrwinLevel(x,y);
    if(z!==null)return z;
  }
  if(x>1468&&x<1514&&y> -306&&y< -265){
    const z=peregrineLevel(x,y);
    if(z!==null)return z;
  }
  if(x>drew25.rampWest&&x<drew25.rails[0]&&y>= -217.863&&y<=drew25.crossing)
    return drew25.pavement+(drew25.gutter-drew25.pavement)*(y+217.863)/(drew25.crossing+217.863);
  if(x>1449.5&&x<1498.87&&y< -217.611&&y> -230.732){
    const z=drewLevel(x,y);
    if(z!==null)return z;
  }
  if(x>1361.778&&x<1395.544&&y< -221.659&&y> -306.366)return muranoLevel(x,y);
  if(x>1403.415&&x<1440.42&&y> -278.892&&y< -229.879){
    const z=garageApproach(x,y);
    if(z!==null)return z;
  }
  // The legacy 478 shell projected south into the loading cut of 476.
  // Follow the surveyed step and leave the western parking lane intact.
  if(x>1519.7&&x<1526.125&&y> -293.939&&y< -274.314){
    if(inside(x,y,counterLine))return -1;
    return dockHeight(x);
  }
  if(x>1552.24&&x<1555.37&&y> -201.62&&y< -198.48){
    if(inside(x,y,cornerPier)||inside(x,y,marketBody))return -1;
    if(inside(x,y,marketTile,0))return archLevel;
  }
  if(x>1515.94&&x<1524.78&&y> -181.32&&y< -172.7&&inside(x,y,salonApron,0)){
    if(inside(x,y,pastryPlot)||inside(x,y,milanoPlot)||inside(x,y,clinicPlot))return -1;
    return courtSlope(x);
  }
  if(x>1515.94&&x<1534.83&&y> -167.72&&y< -144.7&&inside(x,y,deliveryApron,0)){
    if(x>binRow[0][0]-.208&&x<binRow[1][0]+.215&&y>binRow[0][1]-.207&&y<binRow[2][1]+.21)return -1;
    if(y> -154.357&&(x>1520.822||y> -145.139))return -1;
    if(inside(x,y,villageEntry)||inside(x,y,pastryPlot))return -1;
    return courtSlope(x);
  }
  if (x>1463.68&&x<1508.491&&y> -66.93&&y<1.64) return parkLevel(x,y);
  if (x>1412.72&&x<1421.8&&y> -38.05&&y< -16.9) return driveLevel(x,y);
  if (x>1436.72&&x<1441.96&&y> -124.7&&y< -111.44) return houseLevel(x,y);
  if(y>=16.8&&y<=23.27)return century(x,y);
  if(y>=-202.78&&y<-188.89)return centralYMCA(x,y);
  if(x>1496.829&&x<1502.317&&y>-117.691&&y<-115.672){
    const u=1509.732-x,d=-117.341-y-.008284*u;
    if(d> -1.041)return -1;
    if(d> -1.456)return .214;
  }
  return null;
}
export const eastSurface = (x,y) => {
  if(x>1516.42&&x<1531.24&&y< -190.54&&y> -200.92&&inside(x,y,patio,0))return .219;
  const z=easternLevel(x,y);
  return z!==null&&z>=0?z:null;
};
export const eastLevel = eastSurface;
export function eastPassage(x,y) {
  const z=easternLevel(x,y);
  return z===null?null:z<0;
}
// Ground survey axes are shared with the two small park structures.
export const parkDrive=[[1413.19,-33.45],[1420.07,-33.37]];
export const leafHouse=[[1437.28,-121.44],[1441.14,-121.56]];
function localBasis([[x,y],[r,t]]){
  const w=Math.hypot(r-x,t-y),c=(r-x)/w,s=(t-y)/w;
  return (u,v)=>[(u-x)*c+(v-y)*s,(v-y)*c-(u-x)*s];
}
const onDrive=localBasis(parkDrive),onHouse=localBasis(leafHouse);
function driveLevel(x,y){
  const [u,v]=onDrive(x,y);
  if(v<0&&v> -4.41&&u>2.062&&u<5.656) return .323;
  if(u>-.249&&u<7.141&&v>-.277&&v<16.419) return -1;
  if(v<-.118&&((u-.891)**2+(v+.711)**2<.918**2||(u-.271)**2+(v+1.669)**2<.701**2||
    (u-6.579)**2+(v+1.331)**2<.596**2||(u-7.021)**2+(v+2.276)**2<.73**2||
    (u-7.482)**2+(v+2.939)**2<.951**2))return -1;
  return null;
}
function houseLevel(x,y){
  const [u,v]=onHouse(x,y);
  if(u>-.391&&u<4.217&&v>-.494&&v<5.951)return -1;
  if(Math.abs(u-1.928)<.426&&Math.abs(v+2.613)<.388)return -1;
  if(u>.583&&u<3.318&&v>5.929&&v<9.94)return .313;
  return null;
}
const screening=localBasis(laneRetail);
const laneGuards=[];
for(const i of [1,2,4]){
  const [a,b]=laneWalls[i],[x,y]=laneWalls[i+1];
  laneGuards.push([a+.296,b+.223],[x+.296,y-.267]);
}
function parkLevel(x,y){
  // The tower's corner and the west-wall terraces overhang a recessed
  // lobby. The southern loading return is a separate wall at street level.
  if(inside(x,y,elevenBase)||inside(x,y,greenP))return -1;
  if(y>-1.48&&plazaBeds.some(([x0,y0,x1,y1])=>x>x0-.249&&x<x1+.249&&y>y0-.249&&y<y1+.249))return -1;
  if(y>-18.17){
    if(dropPosts.some(([a,b,r])=>(x-a)**2+(y-b)**2<(r+.23)**2))return -1;
    if(bollards.slice(0,2).some(([a,b])=>(x-a)**2+(y-b)**2<.306**2))return -1;
    if((x-1507.955)**2+(y+4.862)**2<.306**2)return -1;
    if(x>1499.34&&x<1500.8&&y> -5.071&&y< -4.344)return -1;
    if(x>1480.013&&x<1485.211&&Math.min(Math.abs(x-1480.365),Math.abs(x-1484.87))<.415&&y<-5.235)return -1;
  }
  if(x>1507.32&&laneGuards.some(([a,b])=>(x-a)**2+(y-b)**2<.331**2))return -1;
  if(y<-60){
    const [u,d]=screening(x,y);
    if(u>3.53&&u<17.932&&d>-.639&&d<0)return -1;
  }
  // Only the surveyed public walk and through-passage override the
  // previous overhanging footprints. Retain the neighbouring park trees.
  if((y> -17.22&&y<1.217&&x<1507.873)||(x>1464.359&&x<1469.5&&y> -55.1)
    ||(x>1505.604&&x<1508.238&&y> -60.167))return .283;
  return null;
}

// Murano. The west storefront is set behind two rows of columns.
// The 37 and 38 doors project beyond the lobby glass. The public lane
// has distinct shallow garage ramps on either side of the pool hall.
const bayWest=localBasis(bayStreet);
const rearGarage=localBasis(garageSouth),intakeSide=localBasis(laneEdge);
function garageApproach(x,y){
  if(x<1407.44&&y> -248.63&&y< -232.183){
    const [u,d]=intakeSide(x,y);
    if(inside(x,y,garageFoot))return -1;
    if(u>.598&&u<1.423&&d>-.41)return -1;
    if(u>0&&u<15.688&&d<.022){
      if(((u-laneRiser[0])/3.053)**2+(d/2.217)**2<1)return .281;
      return .186;
    }
  }
  if(x<1407.95||y< -264.699||y> -257.253)return null;
  if(inside(x,y,garageFoot)||inside(x,y,courtWall))return -1;
  const [u,d]=rearGarage(x,y);
  if(d>-.606){
    for(const [a,b]of [westGate,eastGate]){
      if(Math.min((u-a-.126)**2,(u-b+.128)**2)+(d+.242)**2<.344**2)return -1;
      if(d>.047&&u>a&&u<b)return -1; // Closed ticket arm and delivery shutter.
    }
  }
  if(x>1414.4&&y< -263.574&&y> -264.511)return null;
  return x>1413.844?.184:.169;
}
const muranoLandings=[
  [localBasis(doorway37),lobbyDoors.north,northPiers,-1.332],
  [localBasis(doorway38),lobbyDoors.south,southPiers,1.319],
];
const muranoBays=[
  [localBasis(laneSouth),garageGates.south],[localBasis(laneNorth),garageGates.north],
];
function muranoLevel(x,y){
  if(inside(x,y,podiumFoot))return -1;
  if(x<1366){
    const [u,d]=bayWest(x,y);
    if(d> -1.41&&d<.071&&westColumns.some(p=>Math.abs(u-p)<.559))return -1;
    if(u> -.141&&u<83.297&&d>=-2.277&&d<.397)return .201;
  }
  if(y> -229||y< -299){
    if(lowBeds.some(([l,a,r,b])=>x>l-.239&&x<r+.239&&y>a-.239&&y<b+.239))return -1;
    if(entranceCanes.some(([a,b,r])=>(x-a)**2+(y-b)**2<(r+.235)**2))return -1;
    for(const [coords,[l,r],posts,offset]of muranoLandings){
      const [u,d]=coords(x,y),c=(l+r)*.5;
      if(u<-.14||u>20.696||d< -5.71||d>.086)continue;
      if(d> -1.314&&posts.some(p=>Math.abs(u-p)<.59))return -1;
      if(d> -2.564&&d< -1.812&&Math.abs(u-c-offset)<.335)return -1;
      if(d> -1.572&&d<-.533&&u>c-2.583&&u<c-1.556)return -1;
      return .201;
    }
  }
  if(x>1391){
    for(const [coords,[a,b]]of muranoBays){
      const [u,d]=coords(x,y);
      if(u<a-.271||u>b+.283||d< -1.072||d>1.37)continue;
      if(d>-.416&&(u<a+.372||u>b-.372))return -1;
      if(Math.min((u-a-.742)**2,(u-b+.744)**2)+(d+.433)**2<.321**2)return -1;
      return .221;
    }
  }
  return null;
}
