// The garage and PATH are independent decks below the public forecourt.
// Walls, door leaves, handrails and public landings share their model axes.
import {
  local,point,site,lobbyRing,well,paving,lobby,garage,path1,path2,landing,
  doorLines,depth,width,northBody,southBody,lowerDeck,stairs,returnLanding,
  bearings,loading,parkIntake,ramps,yardGrade,dockGrade,intakeGrade,depot,
  egress,liftOutline,pots,lobbyLights,wallSeats,cross,mainAxis,gardenAxis,jamesAxis,
} from './bell-plan.js';
import { corridor,eastApron } from './osm-trinity.js';
import { gardenGrade,gardenBlock } from './trinity-plan.js';
import { within,inside,closeTo,beside,along,tread } from './navigation.js';

export const bellStops=[
  ['贝尔三一广场 · 贝街','Bell Trinity Square · Bay Street',1365.024,-1277.925,43,13],
  ['贝尔三一广场 · 玻璃中庭','Bell Trinity Square · atrium',...point(17.639,19.917),121,14],
  ['三一广场 · 林荫径','Trinity Square · linden walk',1436.976,-1170.696,-90,-8],
];
export const bellSolids=[];
const isHere=(x,y)=>within(x,y,1356,-1296.8,1461.2,-1141.65)&&inside(x,y,site);
const ready=(x,y,a,w=0)=>within(x,y,...a,w);
const land=(x,y)=>inside(x,y,returnLanding);
function belowGrade(x,y,z) {
  for(let j=0;j<stairs.length;j++) {
    if(j===2&&z>path1+.423)continue;
    const q=tread(x,y,stairs[j],.019);
    if(q&&q[1]<q[2]-.073&&Math.abs(q[0]-z)<.521)return q[0];
  }
  if(Math.abs(z-landing)<.396&&land(x,y))return landing;
  if(z<path1+.414&&(inside(x,y,corridor)||closeTo(x,y,corridor,.034)))return path1;
  if(z<path2+.396&&(inside(x,y,eastApron)||closeTo(x,y,eastApron,.041)))return path2;
}
export function bellGrade(x,y,previous) {
  if(!isHere(x,y))return;
  const z=previous??paving;
  if(ready(x,y,parkIntake))return intakeGrade(x);
  if(ready(x,y,loading))return dockGrade(x);
  if(z< -2.769&&inside(x,y,lowerDeck))return garage;
  if(inside(x,y,depot))return yardGrade(x,y);
  if(y< -1175.65){
    const low=belowGrade(x,y,z);
    if(low!=null)return low;
  }
  if(inside(x,y,lobbyRing))return lobby;
  return gardenGrade(x,y)??paving;
}
function routeBlock(x,y,z) {
  for(let j=0;j<stairs.length;j++) {
    if(j===2&&z>path1+.46)continue;
    const [a,b,w,k,lo,hi]=stairs[j];
    // Step-on from the landing is legal. A side approach from the flat
    // PATH gallery is not the same floor, even at identical XY. Include
    // the full 0.412 m flight soffit, headroom and the projecting rail.
    const [d,s,n]=along(x,y,a,b),v=Math.abs(s);
    if(d<-.281||d>n+.281||v>w*.5+.338)continue;
    const lower=lo+(hi-lo)*Math.max(0,Math.min(1,(d-.245)/n));
    const upper=lo+(hi-lo)*Math.max(0,Math.min(1,(d+.245)/n));
    if(z+1.797<lower-.413||z+.333>upper+.994)continue;
    if(v>w*.5-(j===2?.403:.334))return true;
    const q=tread(x,y,stairs[j],.114);
    if(q&&Math.abs(q[0]-z)<.48)return false;
    if(d<0&&Math.abs(z-lo)<.218||d>n&&Math.abs(z-hi)<.218)continue;
    return true;
  }
  if(Math.abs(z-landing)<.446)return !land(x,y)||[1,2,3].some(i=>beside(x,y,returnLanding[i],returnLanding[(i+1)%4],.324,.255));
  if(z<path2+.473)return !inside(x,y,eastApron)||closeTo(x,y,eastApron,.501)&&
    !beside(x,y,...stairs[2].slice(0,2),1.082,.642);
  if(z<path1+.463){
    if(!inside(x,y,corridor)&&!closeTo(x,y,corridor,.04))return true;
    if(beside(x,y,...stairs[2].slice(0,2),1.084,.621))return false;
    if(beside(x,y,...egress.slice(0,2),1.352,.449))return true;
    return closeTo(x,y,corridor,.427);
  }
}
function threshold(x,y,span,opening,axis,mirror=false){
  const sign=mirror?-1:1;
  // Signed distances into the building and transverse to the door line.
  if(y>=-.378&&y<=.414&&x>-.281&&x<span+.281&&Math.abs(x-opening)>.424)return true;
  if(y>-.278&&y<1.812&&Math.abs(x-(axis-(mirror?2.873:2.938)))<.397)return true;
  if(Math.hypot(x-axis,y-1.068)<1.474)return true;
  if(Math.hypot(x-axis-sign*3.265,y+.827)<.434)return true;
  return false;
}
function lobbyBlocked(x,y,u,t,z) {
  if(within(u,t,10.237,27.842,14.52,28.66,.286))return true;
  if(inside(x,y,liftOutline)||closeTo(x,y,liftOutline,.693))return true;
  if(inside(x,y,well))return true;
  for(let i=0;i<well.length;i++){
    if(i===2&&u>12.176&&u<13.263)continue;
    if(beside(x,y,well[i],well[(i+1)%well.length],.304,.287))return true;
  }
  if(u<.429||u>width-.425&&u<width+.427&&(t<cross[0]+.424||t>cross[1]-.425))return true;
  if(u>width-.432)for(const [i,j]of [[2,3],[3,4],[5,6],[6,7]]){
    if(beside(x,y,lobbyRing[i],lobbyRing[j],.421,.364))return true;
  }
  if(pots.some(([a,b])=>Math.hypot(a-u,b-t)<.786))return true;
  if(lobbyLights.some(([a,b])=>Math.hypot(a-u,b-t)<.319))return true;
  for(let j=0;j<wallSeats.length;j++){
    const [l,b,r,v]=wallSeats[j];
    if(within(u,t,l-(j===3?.76:0),b,r+(j===1?.75:0),v,.345))return true;
  }
  if([6.777,10.74].some(v=>within(u,t,15.753,v-.594,20.22,v+.611,.289)))return true;
  if(within(u,t,17.335,8.261,18.922,9.061,.276))return true;
  if(u<3.62&&[12.902,42.336].some(v=>Math.abs(t-v-.094)<.377))return true;
  return false;
}
function bayBlock(x,y,z) {
  if(ready(x,y,parkIntake,.41)){
    const [l,b,r,t]=parkIntake;
    if(y<b+.418||y>t-.428)return true;
    if(Math.min(Math.hypot(x-1357.47,y-b-.529),Math.hypot(x-1357.47,y-t+.488))<.424)return true;
    return false;
  }
  if(ready(x,y,loading,.414)){
    const [l,b,r,t]=loading;
    if(y<b+.633||y>t-.625&&x<1371.112||x>1376.786)return true;
    if(Math.min(Math.hypot(x-1357.47,y-b-.529),Math.hypot(x-1357.47,y-t+.488))<.423)return true;
    return false;
  }
  if(z< -2.863&&inside(x,y,lowerDeck)){
    if(x<1379.032&&y>-1166.127&&y<-1158.926)return false;
    if(closeTo(x,y,lowerDeck,.256))return true;
    if(within(x,y,1379.967,-1162.938,1385.692,-1162.129,.236))return true;
    if(within(x,y,1380.56,-1165.812,1380.677,-1162.537,.248))return true;
    if(within(x,y,1384.69,-1162.54,1384.833,-1159.243,.248))return true;
    return within(x,y,1386.226,-1171.492,1394.922,-1166.61,.232);
  }
  if(inside(x,y,depot))return x<1371.111||x>(y< -1211.849?1376.786:1376.961)||y>-1196.47;
}
export function bellBlocked(x,y,previous) {
  if(!isHere(x,y))return false;
  const z=previous??paving;
  const drive=bayBlock(x,y,z);
  if(drive!=null)return drive;
  if(y< -1175.647){
    const path=routeBlock(x,y,z);
    if(path!=null)return path;
  }
  if(z< -1.12)return true;
  const [u,t]=local(x,y);
  if(threshold(u,t-3,width,doorLines[0][0],mainAxis)||
    threshold(u,depth-t,width,doorLines[1][0],gardenAxis,true)||
    threshold(t-37.426,59.357-u,11.749,doorLines[2][1]-37.426,jamesAxis-37.426))return true;
  if(inside(x,y,lobbyRing))return lobbyBlocked(x,y,u,t,z);
  // The surveyed south shell projects 16 mm beyond the James facade.
  // Keep the whole physical opening clear through the wall and its
  // approach margin. The glass, jambs and revolving drum still govern.
  const [face,centre]=doorLines[2];
  const jamesDoor=u>=face-.015&&u<=face+.527&&Math.abs(t-centre)<.42;
  if(inside(x,y,northBody)||closeTo(x,y,northBody,.443))return true;
  if(!jamesDoor&&(inside(x,y,southBody)||closeTo(x,y,southBody,.459)))return true;
  if(bearings.some(q=>inside(x,y,q)||closeTo(x,y,q,.286)))return true;
  if(within(x,y,1403.005,-1179.91,1404.822,-1175.961,.281))return true;
  // Albert terrace. The middle of the two planter runs is an open
  // route to the restaurant door. Keep the right row off the pier.
  if(y<-1290.43&&y>-1293.317){
    const [d,s]=along(x,y,southBody[1],southBody[2]);
    if(s> -3.136&&s<-.423&&(d>13.01&&d<17.151||d>19.633&&d<24.226))return true;
  }
  return gardenBlock(x,y);
}
