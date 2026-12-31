import { grosvenorHeight } from './grosvenor.js';
import { charlesEntry } from './charles-porch.js';
import { elmsleyEntry } from './elmsley-stairs.js';
import { bayApron } from './quad-wellesley.js';
import { north as library,angle as bearing,origin as parliament,landing as platform } from './legislature.js';
const cLibrary=Math.cos(bearing),sLibrary=Math.sin(bearing),halfLibrary=library.width*.5;
// Local frame runs east from the north stair's axis, positive v toward
// Wellesley. Both curved walks arrive on the landing from the sides.
export const libraryApron={edge:library.edge-library.tread*library.count,limit:20.84,half:halfLibrary};
export function libraryGrade(u){
  const a=Math.min(1,Math.max(0,(Math.abs(u)-4.733)/(libraryApron.limit-4.733)));
  return platform(library)+(.174-platform(library))*a;
}
export function libraryRun(u){
  const t=Math.max(0,Math.min(1,(Math.abs(u)-halfLibrary)/(libraryApron.limit-halfLibrary)));
  return libraryApron.edge-.867+3.723*t*t;
}
export function libraryBank(u){
  return 1.12+1.798*(1-(Math.abs(u)-4.2)/14.307);
}
export function libraryPoint(u,v){
  return [parliament[0]+cLibrary*(u-.49)-sLibrary*v,parliament[1]+sLibrary*(u-.49)+cLibrary*v];
}
// East carriage doors remain flush with the drive. At the west porch
// each six-tread stair rises to the same recessed landing. The public
// lane runs uninterrupted between the outside arch and stone screen.
function carriage(x,y,hit){
  const dx=x-parliament[0],dy=y-parliament[1],east=dx>0;
  const u=dx*cLibrary+dy*sLibrary,v=Math.abs(dy*cLibrary-dx*sLibrary-36.79);
  const q=east?75.19-u:u+73;
  if(v>6.279||q< -1.327||q>(east?11.63:10.54))return null;
  if(v>5.389)return hit?false:.177;
  if(hit){
    if(q<1.033&&q> -1.004&&v>3.297)return true;
    // Paired engaged shafts either side of the vestibule. Their
    // centres project past the plane of the recessed glass on both
    // porte-cochères. Preserve the passage between stairs and screen.
    if ((v-2.257)**2+(q-(east?5.483:6.658))**2<(.141+.24)**2)return true;
    if(east)return q>5.487||(q>4.127&&v>3.538);
    if(q>6.564)return true;
    if(q>3.747&&q<5.104&&v<5.389)return true;
    return false;
  }
  if(east||q<4.931)return .182;
  return .182+.166*Math.max(0,Math.min(6,Math.ceil((4.986-v)/.355)));
}
function rearCourt(x,y){
  const dx=x-parliament[0],dy=y-parliament[1];
  const u=dx*cLibrary+dy*sLibrary,v=dy*cLibrary-dx*sLibrary;
  if(u< -55.871&&u> -62.409&&v>83.151&&v<87.258)return true;
  if(u>56.784&&u<62.763&&v>83.741&&v<87.877)return true;
  if(v>88&&v<109&&(
    Math.hypot(u-32.921,v-108.287)<.416||
    Math.hypot(u-59.413,v-108.287)<.416||
    Math.hypot(u-32.961,v-88.779)<.416))return true;
  return null;
}
function readingRoom(x,y,hit){
  const dx=x-parliament[0],dy=y-parliament[1];
  const u=Math.abs(dx*cLibrary+dy*sLibrary+.49),v=dy*cLibrary-dx*sLibrary;
  if(v<121.192||v>127.741||u>libraryApron.limit+.171)return null;
  const q=v-libraryRun(u);
  if(u<halfLibrary){
    if(!hit)return null;
    if(v<121.832&&u>1.814)return true;
    if(v>=library.edge+.256)return null;
    if(v>libraryApron.edge-.287&&(u>halfLibrary-.302||Math.abs(u-1.65)<.241))return true;
    if(v<121.703)return null;
    return false;
  }
  if(!hit)return Math.abs(q)<1.036?libraryGrade(u):null;
  if(u<halfLibrary+.914&&v>libraryApron.edge-.238&&v<library.edge+.252)return true;
  if(u<18.146&&q>.636&&q<libraryBank(u)+.181)return true;
  if(q< -1.481||q>1.36)return null;
  if(q<-.654||q>.635)return true;
  return false;
}
import { frostFlight, macdonaldLevel, whitneyFlight, landing, flightLength } from './civic-stairs.js';
// Shared stair cuts for the Queen's Park–Bay frontage. Normals point out
// from a closed door. Each tread is below the landing that follows it.
export const parkStairs = {
  frostNorth:{ x:1110.882, y:-230.78, nx:0, ny:1, half:2.655, depth:2.005, count:4, tread:.322, rise:.151, base:.194 },
  frostSurrey:{ x:1141.941, y:-237.609, nx:1, ny:0, half:1.347, depth:.932, count:3, tread:.313, rise:.158, base:.168 },
  wchTerrace: { x:1253.875, y:-302.119, nx:-1, ny:0, half:2.176, depth:1.955, count:8, tread:.488, rise:.138, base:.189 },
  wchServiceW: { x:1279.176, y:-304.474, nx:0, ny:-1, half:1.216, depth:1.19, count:3, tread:.315, rise:.158, base:.173 },
  wchServiceE: { x:1281.675, y:-304.474, nx:0, ny:-1, half:1.216, depth:1.19, count:3, tread:.315, rise:.158, base:.173 },
  nurses: { x:1220.52, y:-330.23, nx:-1, ny:0, half:1.32, depth:1.78, count:10, tread:.337, rise:.166, base:.161 },
  zionE:{ x:1190.786,y:-377.329,nx:0,ny:-1,half:1.192,depth:.655,count:5,tread:.306,rise:.1512,base:.54 },
  zionW:{ x:1177.633,y:-377.726,nx:0,ny:-1,half:1.226,depth:.716,count:5,tread:.305,rise:.1512,base:.54 },
  zionT:{ x:1193.376,y:-360.82,nx:0,ny:-1,half:1.042,depth:.535,count:2,tread:.301,rise:.165,base:.535 },
  zionN:{ x:1193.806,y:-343.668,nx:1,ny:0,half:.953,depth:.603,count:4,tread:.29,rise:.173,base:.183 },
  zionR:{ x:1193.806,y:-347.395,nx:1,ny:0,half:1.052,depth:.577,count:3,tread:.293,rise:.157,base:.184 },
  zionCorner:{ x:1194.156,y:-380.122,nx:1,ny:0,half:1.32,depth:.281,count:3,tread:.329,rise:.12,base:.18,pass:true },
  zionPath:{ x:1194.159,y:-362.47,nx:1,ny:0,half:1.107,depth:.221,count:2,tread:.309,rise:.1775,base:.18,pass:true },
  zionFront:{ x:1177.631,y:-384.141,nx:0,ny:-1,half:1.508,depth:.154,count:3,tread:.315,rise:.123,base:.171,pass:true },
  sound: { x:1168.14, y:-330.626, nx:0, ny:1, half:1.086, depth:1.689, count:8, tread:.324, rise:.16, base:.162 },
};
const entries=Object.values(parkStairs);
export const whitneyDoors={
  west:whitneyFlight,
  south:{x:1109.404,y:-126.524,dx:0,dy:-1,width:4.337,depth:1.516,count:13,tread:.333,rise:.154,base:.174},
  north:{x:1107.606,y:-9.677,dx:0,dy:1,width:4.097,depth:1.366,count:11,tread:.321,rise:.158,base:.172},
};
function whitneyDoor(x,y,hit){
  if(hit&&x>1074&&x<1084.692){
    if(y> -44.17&&y< -26.691&&x>1075.582)return true;
    if(y> -77.023&&y< -60.134&&x>1076.015)return true;
  }
  if(y> -110&&y< -93&&x>1073.37&&x<1100.08){
    if(hit){
      if(x>1098.834||y< -108.687||y> -94.212)return true;
      return Math.hypot(x-1079.846,y+100.664)<.625;
    }
    return .168;
  }
  const p=y< -115?whitneyDoors.south:y> -24?whitneyDoors.north:whitneyDoors.west;
  const t=landing(p),l=flightLength(p);
  const d=(x-p.x)*p.dx+(y-p.y)*p.dy,u=Math.abs((x-p.x)*p.dy-(y-p.y)*p.dx);
  if(u>p.width/2+.714||d<-.452||d>l+.88)return null;
  if(hit){
    if(d<-.118||u>p.width/2-.333)return true;
    if(d<.364&&u>.791)return true;
    return d>=p.depth+.013&&d<l+.204&&u<.246;
  }
  return d>=l?p.base:t-p.rise*Math.max(0,Math.floor((d-p.depth)/p.tread));
}
// The Grosvenor portal is below the gardens. Only the far end has
// automatic doors. The walk passes across the roof above them.
export const surreyCut={west:1149.73,east:1158.398,mouth:-200.352,back:-166.696};
export const surreyProfile=d=>d<=0?.17:d<=2.4?.17-.044*d:
  d<30.6?.0644-.148*(d-2.4):d<32.7?-4.1092-.062*(d-30.6):-4.2394;
function surreyDoor(x,y,hit){
  const {west,east,mouth,back}=surreyCut;
  if(x<west-.417||x>east+.427||y<mouth-.382||y>back+.871)return null;
  if(hit)return x<west+.896||x>east-.889||y>back-.472;
  if(y>back+.078||x<west||x>east)return null;
  return surreyProfile(y-mouth);
}
// Street end, surveyed side-wall bearing and retained length of the
// Wellesley garage. Along the driveway, positive d descends south.
const row=Math.hypot(.63,39.13);
export const parkRamp={
  x:1149.854,y:-7.214,c:39.13/row,s:.63/row,width:10.321,length:38.963,gate:34.668,
};
export function rampPoint(u,d){
  const p=parkRamp;
  return [p.x+u*p.c+d*p.s,p.y+u*p.s-d*p.c];
}
export function rampGrade(d){
  if(d<=0)return .167;
  if(d<3.8)return .167-d*.071;
  if(d<29.7)return -.1028-(d-3.8)*.152;
  if(d<33.1)return -4.0396-(d-29.7)*.069;
  return -4.2742;
}
function driveway(x,y,hit){
  const p=parkRamp,dx=x-p.x,dy=y-p.y;
  const u=dx*p.c+dy*p.s,d=dx*p.s-dy*p.c;
  if(d< -1.6||d>p.length+.217||u<-.233||u>p.width+.212)return null;
  if(hit){
    if(d>p.gate-.242)return true;
    if(d<-.306){
      for(const k of [.212,.863])if(Math.hypot(u-k,d+.456)<.31)return true;
      if(u<1.138&&u>-.049&&d>-.903)return true;
      return false;
    }
    if(u<.974||u>p.width-.879)return true;
    return d>10.618&&Math.abs(u-p.width*.5)<.481;
  }
  return rampGrade(d);
}
const fergusonWidth=Math.hypot(79.7,.78);
export const fergusonEntry={
  x:1205.51,y:-26.18,c:79.7/fergusonWidth,s:.78/fergusonWidth,
  pitch:fergusonWidth/13,base:.182,rise:.144,tread:.395,depth:16.032,
  back:-5.681,half:7.838,rail:2.239,post:20.692,
};
function galleria(x,y,hit){
  const p=fergusonEntry,dx=x-p.x,dy=y-p.y;
  const u=p.c*dx+p.s*dy,d=p.c*dy-p.s*dx,w=Math.abs(u);
  const z=p.base+4*p.rise;
  if(w>9.748&&w<27.82&&d>19.106&&d<21.729)return hit?false:p.base;
  if(d<p.back-.238||d>22.023||w>9.748)return null;
  if(d<.467){
    if(hit){
      const pier=Math.abs(w-(w<p.pitch?p.pitch*.5:p.pitch*1.5));
      return d<p.back+.226||w>9.185||d> -1.476&&d<.263&&pier<.709;
    }
    return z;
  }
  if(d>19.163){
    if(hit)return Math.abs(d-p.post)<.366&&Math.abs(u-1.059-Math.round((u-1.059)/2.118)*2.118)<.369;
    return p.base;
  }
  if(u>7.941){
    if(hit)return u>9.372||u<8.363&&d>4.711&&d<17.911;
    return p.base+.576*Math.max(0,Math.min(1,(17.518-d)/12.807));
  }
  if(hit){
    if(u< -7.698&&d<17.842)return true;
    if(u>7.472&&d>4.693&&d<17.913)return true;
    if(d>15.171&&d<18.151&&Math.abs(w-p.rail*(.5+Math.floor(w/p.rail)))<.248)return true;
    return false;
  }
  return z-p.rise*Math.max(0,Math.min(4,Math.ceil((d-p.depth)/p.tread)));
}
// Hepburn's south end and the open sides under the first part of
// the slab. The glazing starts one bay back from Grosvenor.
export const hepburnCourt={x:1200.05,y:-191.63,c:.999857,s:.016914,
  width:Math.hypot(25.42,.43),east:Math.hypot(86.03,1.44)/14,west:Math.hypot(86.34,.93)/14,
  grade:.194,depth:6.147};
function hepburn(x,y,hit){
  const p=hepburnCourt,dx=x-p.x,dy=y-p.y,u=-p.c*dx-p.s*dy,d=-p.s*dx+p.c*dy;
  if(d>1.492&&d<5.917&&u<-.241&&u> -2.435)return hit?false:p.grade;
  if(d< -1.229||d>p.west*8+.612||u<-.249||u>p.width+.294)return null;
  if(!hit)return p.grade;
  if(d<1.501&&d>-.241){
    const m=p.width/4;
    if(u<1.287||u>p.width-1.301||Math.abs(u-Math.round(u/m)*m)<.747)return true;
  }
  if(d>p.depth-.317&&u>5.724&&u<19.681)return true;
  if(d>p.east*7-.369&&u<6.33)return true;
  if(u>19.63&&d>p.west*8-.292)return true;
  if(u<1.542&&Math.abs(d-Math.round(d/p.east)*p.east)<.695)return true;
  return u>p.width-1.566&&Math.abs(d-Math.round(d/p.west)*p.west)<.757;
}
// The low flight on Hearst's east side extends for nine bays. One
// freestanding stainless rail stands at each third of a structural bay.
export const hearstSteps={
  x:1294.12,y:-6.81,nx:.999898,ny:.014293,
  pitch:Math.hypot(1295.09-1294.12,74.67-6.81)/11,
  base:.183,rise:.143,tread:.376,depth:.719,glass:-5.579,
};
// One raised landing wraps the north end of the block. The only public
// access from grade is through the long stair on the Bay Street side.
function hearstReturn(x,y,hit){
  const p=hearstSteps,ox=x-p.x,oy=y-p.y;
  const d=ox*p.nx+oy*p.ny,u=ox*p.ny-oy*p.nx;
  if(d< -25.8||d>.225||u<-.243||u>4*p.pitch+.063)return null;
  if(d>=p.glass-.269&&u>=p.pitch-.033)return null;
  if(u>p.pitch+.015&&d> -20.65)return null;
  if(hit){
    if(d>-.193||u<.123||d< -24.978)return true;
    if(u<1.309&&(d> -1.194||d< -23.967||Math.abs(d-Math.round(d/6.289)*6.289)<.697))return true;
    if(u>p.pitch-.291&&d> -20.974&&d<p.glass+.129)return true;
    if(d< -23.809&&Math.abs(u-Math.round(u/p.pitch)*p.pitch)<.749)return true;
    return u>4*p.pitch-.551;
  }
  return p.base+3*p.rise;
}
function hearstPassage(x,y,hit){
  if(x<1288||x>1298.11||y< -69.12||y> -12.52)return null;
  const p=hearstSteps,ox=x-p.x,oy=y-p.y,dx=p.pitch;
  const d=ox*p.nx+oy*p.ny,u=ox*p.ny-oy*p.nx;
  if(d<p.glass-.269||d>2.619||u<dx-.033||u>10*dx+.034)return null;
  if(hit){
    if(d<p.glass+.177||u<dx+.126&&d> -1.569||u>10*dx-.141)return true;
    const pier=Math.abs(u-Math.round(u/dx)*dx);
    if(d> -1.486&&d<.116&&pier<.714)return true;
    if(d> -.095&&d<2.423&&Math.abs(u-Math.round(3*u/dx)*dx/3)<.23)return true;
    return false;
  }
  const k=Math.max(0,Math.min(3,Math.ceil((d-p.depth)/p.tread)));
  return p.base+(3-k)*p.rise;
}
function mclaughlin(x,y) {
  if(x<1324.98||x>1327.92||y< -305.624||y> -302.35)return null;
  const ax=x-1326.355,ay=y+303.975;
  const d=.653066*ax-.757301*ay,u=.757301*ax+.653066*ay;
  if(d<-.476||d>.844||Math.abs(u)>1.531)return null;
  if(Math.abs(u)>1.021)return d<.383?-1:null;
  if(d<-.178)return -1;
  return d<.331?.193:.161;
}
function step(x,y) {
  if(x>1324.98)return mclaughlin(x,y);
  if(x<1107 || x>1285 || y< -389 || y> -224) return null;
  if(y> -291) {
    if(x>=1112.927&&x<=1122.353&&y>=-230.166&&y<=-225.526) {
      // The ramp runs parallel to Grosvenor then turns twice onto the
      // landing. Its inner rail stops before the top step.
      if(x<=1114.947&&x>=1113.504&&y<=-225.612){
        if(y< -229.95||y> -225.874||x<1113.717&&y> -228.899||x>1114.734&&y< -227.424)return -1;
        return .798;
      }
      if(x<1113.508&&y< -228.899&&y> -229.95)return .798;
      if(x>1114.849&&y> -227.437){
        if(y< -227.202||y> -225.889)return -1;
        return .194+.604*(1122.353-x)/(1122.353-1114.947);
      }
    }
    if(y< -241||x>1147)return null;
  }
  for(const p of entries) {
    const dx=x-p.x,dy=y-p.y;
    const d=dx*p.nx+dy*p.ny;
    if(d<-.122 || d>p.depth+p.tread*p.count) continue;
    const u=Math.abs(dx*p.ny-dy*p.nx);
    if(u>p.half+.128) continue;
    if((d<.117 && !p.pass) || u>p.half-.121) return -1;
    return p.base+p.rise*(p.count-Math.max(0,Math.ceil((d-p.depth)/p.tread-1e-7)));
  }
  return null;
}
export function parkLevel(x,y) {
  if(x>1052&&x<1289&&y> -321&&y< -150){
    const road=grosvenorHeight(x,y);
    if(road!=null)return road;
  }
  if(x>1237.89&&x<1243.52&&y>444.41&&y<448.1){
    const h=charlesEntry(x,y,false);
    if(h!==null)return h;
  }
  if(x>1171&&x<1214&&y>176&&y<239){
    const h=elmsleyEntry(x,y,false);
    if(h!==null)return h;
  }
  if(x>1300.25&&x<1334.21&&y>16.71&&y<82.114){
    const apron=bayApron(x,y,false);
    if(apron!==null)return apron;
  }
  if(x>1252&&x<1303.01&&y>16.21&&y<81.74)return queenPlace(x,y,false);
  if(y> -105.016&&y< -89.939&&((x>864&&x<877)||(x>1002&&x<1016)))return carriage(x,y,false);
  if(x>915.02&&x<959.713&&y> -13.71&&y< -5.226){
    const h=readingRoom(x,y,false);
    if(h!==null)return h;
  }
  if(x>1070&&x<1112.728&&y> -134&&y< -2.713){
    const h=whitneyDoor(x,y,false);
    if(h!==null)return h;
  }
  if(x>1149&&x<1159&&y< -165&&y> -201)return surreyDoor(x,y,false);
  if(x>1172&&x<1202.56&&y> -193.54&&y< -141.48)return hepburn(x,y,false);
  if(x>1177&&x<1234&&y> -32.221&&y< -3.96)return galleria(x,y,false);
  if(x>1149&&x<1162&&y> -47&&y< -5.34)return driveway(x,y,false);
  if(x>1268.1&&x<1294.65&&y> -32.16&&y< -6.44) {
    const h=hearstReturn(x,y,false);
    if(h!==null)return h;
  }
  if(x>=1288&&x<1298.11&&y> -69.12&&y< -12.52)return hearstPassage(x,y,false);
  if(x>1289&&x<1315&&y> -97&&y< -77)return macdonaldLevel(x,y);
  if(x>=989.33&&x<=994.678&&y>=-384.389&&y<=-379.932)return .211;
  const h=step(x,y);
  if(h!==null)return h>=0?h:null;
  if(x>1116&&x<1149.51&&y> -267.932&&y< -262.168)return .165;
  if(x>=1173.45&&x<=1194.655&&y>=-384.309&&y< -356.312)
    return y< -361.126?.53:.432;
  return null;
}
export function parkPassage(x,y) {
  if(x>1237.89&&x<1243.52&&y>444.41&&y<448.1){
    const h=charlesEntry(x,y,true);
    if(h!==null)return h;
  }
  if(x>1171&&x<1214&&y>176&&y<239){
    const h=elmsleyEntry(x,y,true);
    if(h!==null)return h;
  }
  if(x>1300.25&&x<1334.21&&y>16.71&&y<82.114){
    const apron=bayApron(x,y,true);
    if(apron!==null)return apron;
  }
  if(x>1252&&x<1303.01&&y>16.21&&y<81.74)return queenPlace(x,y,true);
  if(y> -52.567&&y< -23.73&&((x>874&&x<883)||(x>969&&x<1003))){
    const h=rearCourt(x,y);
    if(h!==null)return h;
  }
  if(y> -105.016&&y< -89.939&&((x>864&&x<877)||(x>1002&&x<1016)))return carriage(x,y,true);
  if(x>915.02&&x<959.713&&y> -13.71&&y< -5.226){
    const h=readingRoom(x,y,true);
    if(h!==null)return h;
  }
  if(x>1070&&x<1112.728&&y> -134&&y< -2.713){
    const h=whitneyDoor(x,y,true);
    if(h!==null)return h;
  }
  if(x>1149&&x<1159&&y< -165&&y> -201)return surreyDoor(x,y,true);
  if(x>1172&&x<1202.56&&y> -193.54&&y< -141.48)return hepburn(x,y,true);
  if(x>1177&&x<1234&&y> -32.221&&y< -3.96)return galleria(x,y,true);
  if(x>1149&&x<1162&&y> -47&&y< -5.34)return driveway(x,y,true);
  if(x>1268.1&&x<1294.65&&y> -32.16&&y< -6.44) {
    const h=hearstReturn(x,y,true);
    if(h!==null)return h;
  }
  if(x>=1288&&x<1298.11&&y> -69.12&&y< -12.52)return hearstPassage(x,y,true);
  if(x>1289&&x<1315&&y> -97&&y< -77)return macdonaldLevel(x,y,true);
  if(x>1042.351&&x<1056.932&&y> -296.789&&y< -282.514) {
    const p=frostFlight,ox=x-p.x,oy=y-p.y;
    const d=ox*p.dx+oy*p.dy,u=Math.abs(ox*p.dy-oy*p.dx);
    if(d>=-2.961&&d<2.968&&u<5.316) {
      if(d< -2.453||u>4.808)return true;
      if(d< -.193&&u>2.478&&u<3.771)return true;
      if(d> -.083&&u>1.283&&u<2.037)return true;
      return false;
    }
  }
  // Enter the pair of open passages on the east. Keep the central
  // fixed pane, lift doors, stair barrier and sloping piers solid.
  if(x>988.86&&x<994.284&&y> -384.698&&y< -379.566) {
    if(y< -384.176||y> -379.992||x<989.674)return true;
    if(x<991.751&&y< -383.108)return true;
    if(x>993.189&&x<993.979&&y> -383.214&&y< -380.493)return true;
    return false;
  }
  const h=step(x,y);
  if(h!==null)return h<0;
  // The southern end of the Frost east wing bridges the vehicle lane.
  if(x>1116.012&&x<1143.19&&y>=-268.605&&y<=-261.635) {
    if(y>=-267.931&&y<=-262.169)return false;
    if(x>1118.011&&x<1140.253)return true;
  }
  if(x>=1193.79&&x<1196.776&&y> -349.278&&y< -337.314)return false;
  if(x>1176.274&&x<1178.991&&y>=-384.177&&y<=-380.038)return false;
  if(x>=1173.415&&x<=1194.689&&y>=-384.331&&y< -356.312) {
    if(x<1173.781&&y< -357.002||x>1194.317&&y< -357.01||y< -383.991)return true;
  }
  return null;
}

// Wellesley, north curb. Use the separate condominium entrance under
// the west corner instead of blocking the full parcel at the sidewalk.
export const traderSteps={l:1282.371,r:1286.682,start:17.063,tread:.337,count:5,rise:.167,base:.18};
function queenPlace(x,y,hit){
  const f=traderSteps,h=f.base+f.count*f.rise,end=f.start+f.tread*f.count;
  if(y<16.26||y>81.736||x<1252.287||x>=1303.01)return null;
  if(!hit){
    if(x>=f.l&&x<=f.r&&y>=f.start&&y<end)return f.base+f.rise*(1+Math.floor((y-f.start)/f.tread));
    if(x>=f.l&&x<=1299.889&&y>=end&&y<=22.97)return h;
    if(x>=1281.031&&x<f.l&&y>21.113&&y<=22.411)return h;
    return x<1281.141&&y<61.639?.194:.177;
  }
  if(y>66.64)return false;
  if(x<1255.049&&y>20.012)return Math.hypot(x-1254.938,y-30.52)<.511||Math.hypot(x-1252.464,y-53.169)<.566;
  if(x>=1269.412&&x<=1281.373&&y>61.471)return true;
  if(y>61.695)return false;
  if(y>37.613&&x>1264.429&&x<1294.758)return true;
  if(x>1294.288&&x<1298.339&&y>25.501&&y<44.735)return true;
  if(x>1274.571&&x<1298.275&&y>29.199&&y<37.917)return true;
  if(x>1280.807&&x<1298.332&&y>22.093&&y<29.598)return true;
  if(y>28.817&&y<29.283&&(Math.abs(x-1274.945)<.562||Math.abs(x-1280.853)<.542))return true;
  if(x>1298.115&&x<1300.046&&y>21.779&&y<25.868)return true;
  if(y>37.215&&y<60.986){
    if(Math.abs(x-1257.631)<.759)for(const v of [38.249,45.686,53.15,60.249])if(Math.abs(y-v)<.657)return true;
    if(Math.abs(x-1263.934)<.741)for(const v of [39.246,45.702,53.199,60.278])if(Math.abs(y-v)<.647)return true;
  }
  if(y>16.862&&y<25.444&&x>1260.532&&x<1268.577)return true;
  if(y>16.759&&y<26.382&&x>1275.313&&x<1279.522)return true;
  if(y>16.786&&y<21.182&&x>1279.47&&x<f.l+.303)return true;
  if(x>1279.361&&x<f.l+.187&&y>19.271&&y<24.67)return true;
  if(y>31.926&&y<33.874&&(Math.abs(x-1265.339)<.922||Math.abs(x-1273.243)<.917))return true;
  if(y>28.154&&y<30.088&&(Math.abs(x-1260.339)<.936||Math.abs(x-1264.49)<.934))return true;
  if(y>16.842&&y<20.429&&x>f.r-.322&&x<f.r+.792)return true;
  if(y>16.924&&y<18.817&&x>=f.r+.543&&x<1300.029)return true;
  if(y>17.153&&y<22.341&&x>1299.658&&x<1300.064)return true;
  if(Math.hypot(x-1291.613,y-20.347)<.323||Math.hypot(x-1297.589,y-20.211)<.301)return true;
  if(Math.hypot(x-1288.273,y-18.893)<.368||Math.hypot(x-1298.572,y-18.663)<.368)return true;
  return false;
}
