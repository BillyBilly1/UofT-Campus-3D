import {cumberlandRoute} from '../../src/simulation/campus/cumberland-link.js';
import {bayJunctionZ} from '../../src/simulation/campus/bay-junctions.js';
import { grosvenorHeight, service } from '../../src/simulation/campus/grosvenor.js';
import {bedfordRows} from '../../src/simulation/campus/bedford-road.js';
import { annexZone, northGrade } from '../../src/simulation/spadina.js';
import { slope, turn, bluff, shift } from '../../src/simulation/campus/walmer-profile.js';
import { seamProfiles, seamLevel } from '../../src/simulation/campus/yonge-seams.js';
import { northRoutes } from '../../src/simulation/campus/yonge-extensions.js';
// Hand-authored road alignments outside the clipped HUD inventory. The
// third coordinate is the physical half-width (never the label radius).
import { links, axis, halfRoad } from '../../src/simulation/campus/plan.js';
import { crescentLength, crescentSample, streetWidth } from '../../src/simulation/campus/arc.js';
import { axisAt, sightlineAxis, curbAt, junctions as bloor, armX, walmer, southNormals, daltonDock } from '../../src/simulation/campus/bloor-road.js';
import { crown } from '../../src/simulation/campus/site-levels.js';
import { intersections, profile, roadHeight, armY, armRadius, armTaper, rise, axis as yonge } from '../../src/simulation/campus/yonge-profile.js';
import { paths } from "../../src/simulation/campus/north-routes.js";
import { mewsPath } from '../../src/simulation/campus/sussex-mews.js';
import { bend } from "../../src/simulation/campus/sussex.js";
import {richmond} from '../../src/simulation/campus/richmond-survey.js';
import { cumberlandRows, avenueReturns, boswell, branches, stations, hospitalAccess, axisHeight, junctions as crossStreets, crossY, profile as axisProfile } from '../../src/simulation/campus/axis-profile.js';
import { bridgeSurface, approachX, bridgeY } from '../../src/simulation/campus/bridge.js';
import { atVictoria, eastDundas, eastDeck, eastY, crossingGrade, victoriaX } from '../../src/world/campus/streets/yonge/dundas.js';

const linkNames = [
  'College Street', 'Spadina Avenue', 'Huron Street', 'Huron Street', 'Ursula Franklin Street',
  'Bancroft Avenue', 'St. George Street', 'College access 7', 'Ross Street', 'Beverley Street',
  'Henry Street', 'Galbraith Road', 'College access 12',
];
export function appendProfiles(add) {
  const route = (id, name, points) => add('profile-' + id, name, points, 'profile');
  // EOR 6974 / 7296 / 18453 / 18482 / 18483, between the Crescent
  // and the existing Bay tie. The below-grade garage uses a separate
  // surface test since both decks project to the same plan position.
  route('grosvenor-west','Grosvenor St',[
    [1051.1,-212.192,4.7],[1073.42,-212.365,4.935],[1144.3,-212.38,4.9],
    [1157.04,-212.39,4.895],[1169.9,-212.415,4.905],[1268.36,-212.375,4.835],
    [1277.9,-213.735,5.045],[1288.42,-215.39,5.32]]);
  route('surrey-place','Surrey Pl',[
    [1157.04,-212.39,4.2],...service.map(([x,y,,,u])=>[(x+u)/2,y,(u-x)/2]),
    [1156.822,-291.345,4.61],[1156.824,-303.917,4.61],[1157.267,-306.987,4.65],
    [1158.368,-309.926,4.62],[1160.053,-311.846,4.65],[1162.317,-313.707,4.44],
    [1165.19,-314.961,4.58],[1168.054,-315.438,4.9],[1174.23,-315.51,4.99],
    [1184.81,-315.5175,5.0025]]);
  // Two traffic lanes around the real raised median. Once the island
  // ends both lanes merge and the Austin Terrace bend is undivided.
  const rows=[...slope.slice(0,-1).map(([y,x,z])=>[x,y,z,0,6.66,.66]),...turn];
  for(const sign of [-1,1])route('walmer-rise-'+(sign<0?'W':'E'),'Walmer Road',
    rows.filter(p=>p[5]).map(([x,y,z,a,w,m])=>[x+sign*(w+m)*Math.cos(a)/2,y-sign*(w+m)*Math.sin(a)/2,(w-m)/2]));
  route('walmer-crest','Austin Terrace',turn.slice(4).map(([x,y,z,a,w])=>[x,y,w]));
  // The HUD clips the main carriageway and omits several cross streets.
  // Use the same offsets and terminal stations as the paving generators.
  for (const [lo,hi,suffix] of [[sightlineAxis[0][0],1555.91,'West'],[1555.91,sightlineAxis.at(-1)[0],'East']]) {
    const xs = [...new Set([...sightlineAxis.map(([x])=>x),102,125,1410,1440])].filter(x=>lo<=x&&x<=hi).sort((a,b)=>a-b);
    route('bloor-'+suffix, 'Bloor Street '+suffix, xs.map(x=>[x,axisAt(x),curbAt(x)]));
  }
  for (const [i,j] of bloor.entries()) for (const sign of [-1,1]) {
    const {x,y,r}=j, name=sign<0?j.south:j.north;
    if (!name || x===937.64 || x===1555.91 || (x===124.36 && sign>0)) continue;
    const repair=sign>0 && [219.95,318.36,460.03,664.19,1237.07,1330.34].includes(x);
    const start=curbAt(x),reach=sign<0?j.southLength:j.length;
    const end=x===124.36&&sign<0?y-613.76:name==='St Thomas St'?y-621.36:x>100&&x<1400&&!repair?Math.min(18,reach):reach;
    const bends=name==='Walmer Rd'?walmer.map(q=>q[1]-y).filter(t=>t>start&&t<end):[];
    const points=[start,...bends,end].map(t=>[
      x===1330.34&&sign>0?x-2.056*(t-start)/(reach-start):armX(j,sign,y+sign*t),y+sign*t,r]);
    if(name==='Spadina Ave'&&sign<0)points[points.length-1]=[126.68,613.76,9.05];
    const normal=sign<0&&southNormals.find(n=>n.x===x);
    if(normal)points[points.length-1]=[(normal.left+normal.right)/2,normal.end,(normal.right-normal.left)/2];
    if(name==='Bedford Rd')points.splice(0,points.length,...bedfordRows.map(([v,l,r])=>[(l+r)/2,v,(r-l)/2]));
    if(name==='Dalton Rd')points.splice(1,0,...daltonDock.stations.map(([y,w])=>[x-w/2,y,r-w/2]));
    route('bloor-arm-'+i+'-'+(sign<0?'S':'N'),name,points);
  }
  route('bathurst-south','Lennox Street at Bathurst',[[-594.7,478.95,5.505],[-396.7,478.95,5.505]]);
  for(const [i,j] of crossStreets.entries()){
    const [y,name,l,r,w]=j;
    if(!name)continue;
    const [c,outer]=axisProfile(y);
    for (const sign of [-1,1]){
      const a=Math.max(outer,j[9]||0),b=sign>0?r:l;
      if (a>=b)continue;
      if(name==='CUMBERLAND ST'){
        route('axis-arm-'+i+'-E',name,[[c+a,crossY(j,a),w],
          ...cumberlandRows.map(([x,lo,,hi])=>[Math.min(x,c+b),(hi+lo)/2,(hi-lo)/2]),
          ...cumberlandRoute]);
        continue;
      }
      if(name===boswell.name){
        route('axis-arm-'+i+'-W',name,boswell.points.filter(p=>p[0]>=843.7773).map(p=>p.slice(0,3)));
        continue;
      }
      const steps=Math.ceil((b-a)/4);
      route('axis-arm-'+i+'-'+(sign<0?'W':'E'),name,
        Array.from({length:steps+1},(_,k)=>{
          const d=sign*(a+(b-a)*k/steps);
          return [c+d,crossY(j,d),w];
        }));
    }
  }
  for (const {id,name,north,points} of avenueReturns)
    route('avenue-west-'+id,name,points.filter(p=>id!==6406||p[0]<=843.7773).map(([t,c,r])=>north?[c,t,r]:[t,c,r]));
  for (const { id, name, points } of northRoutes) route(id,name,points);
  route('yonge','Yonge Street',yonge.map(([y,x,w])=>[x,y,w]));
  let i=0;
  for (const j of intersections) for (const a of j.arms) {
    const end = atVictoria(a) ? victoriaX-j.x : a.length+armTaper(j,a);
    // Keep every change of tangent, including the two tight easterly bends.
    const cuts = [0,end,...[j.w,a.length,8,9,14,24,39,40,44,53,61,80,90].filter(d=>d<end)];
    if (j.y===-988.73 || j.y===1246.63) for (let d=40;d<end;d+=4) cuts.push(d);
    const points = [...new Set(cuts)].sort((a,b)=>a-b).map(d=>{
      const x=j.x+a.s*d;
      return [x,atVictoria(a)&&d>90 ? eastY(x) : armY(j,a,a.s*d),armRadius(j,a,a.s*d)];
    });
    route('yonge-'+(++i),a.name||('Yonge access '+j.y),points);
  }
  for (const [id,name,rows] of seamProfiles)
    route(id,name,rows.map(({south:[x,y],north:[u,t]})=>[(x+u)/2,(y+t)/2,(t-y)/2]));
  route('bay-central','Bay Street / Grosvenor and Grenville',[
    [1341.0095,-382.61,8.67],[1337.43,-353,8.4],[1336.93,-331.4,8.23],
    [1345.99,-292.45,9.92],[1347,-261,8.11],[1346.7,-217,8.26],[1346.38,-160,8.63]]);
  route('bay-grosvenor','Grosvenor Street / Bay to Yonge',[
    [1288.42,-215.39,5.32],[1302,-212.905,5.43],[1327.7,-211.93,6.2],
    [1368,-210.7,5.18],[1519.5,-210.34145,5.16735]]);
  route('bay-grenville','Grenville Street / Bay to Yonge',[
    [1299.64,-315.5175,5],[1318.66,-314.81,4.91],[1368,-314.73,6.12],[1519.5,-314.5692,6.1296]]);
  route('st-vincent','St Vincent Lane',[[1400.28,-314.73,2.51],[1399.42,-210.62,2.64]]);
  route('walton-turn','Walton Street / Chelsea loading court',[
    [1542,waltonCentre,3.98685],[1537,-715.97,3.79],[1532,-716.54,4.1],
    [1527.2,-717.58,3.31],[1526.91,-720.89,2.92],[1530.4,-722.13,2.58]]);
  route('dundas-east','Dundas Street East',eastDundas.slice(1).map(([x,y])=>[x,y,6.31]));
  route('victoria','Victoria Street',[[1679.35,-941.86],[1681.19,-1022.74],[1682.73,-1105.6],
    [1684.13,-1250.66],[1686.62,-1443.06]].map(([x,y])=>[x,y,4.28]));
  for(const s of [-1,1]) {
    const total=crescentLength(s), n=Math.ceil(total/6);
    const points=Array.from({length:n+1},(_,k)=>{
      const d=k*total/n, {p, n:normal}=crescentSample(s,d);
      const width=streetWidth(d), lane=p.add(normal.scale((1.54+width)/2));
      return [lane.x,lane.y,(width-1.54)/2];
    });
    route('crescent-'+(s<0?'w':'e'),'Spadina Crescent',points);
    // A route on the median would send the walk camera through planters.
    route('university-'+(s<0?'w':'e'),'University Avenue',
      stations.filter(([y])=>y<0).map(([y,x,r,m])=>[x+s*(m+r)/2,y,(r-m)/2]));
  }
  for (const [i,[x,y,u,t,w,k]] of links.entries()) route('college-'+i,linkNames[k],[[x,y,w],[u,t,w]]);
  route('willcocks','Willcocks Street / Common',[0,64.305,90.974,144.711,318.728,462.395].map(x=>[x,axis(x),halfRoad(x)]));
  route('harbord','Harbord Street',[[5.3,207.33],[64.47,206.64],[92.79,206.18],[97.49,206.11],
    [121.89,205.63],[126.7,205.72]].map(([x,y])=>[x,y,6.21]));
  route('sussex-south','Sussex Mews',[[64.575,158.36,1.645],[64.575,200.446,1.645]]);
  route('sussex-north','Sussex Mews',mewsPath);
  route('queens-deck',"Queen's Park Crescent West",Array.from({length:17},(_,k)=>{
    const d=-68.2+k*8.525, x=approachX(838.39,d);
    return [x,bridgeY(x,d),4.5];
  }));
  route('wellesley-under','Wellesley Street West',[[812.68,8.26,3.57],[819.9,bridgeY(819.9),4.7],
    [851.1,bridgeY(851.1),4.7],[854.18,5.27,3.61]]);
  for (const [i,[y,r,end]] of hospitalAccess.entries()) {
    const [c,w]=axisProfile(y);
    route('hospital-'+i,'University Avenue hospital access',[[c+w,y,r],[end,y,r]]);
  }
  for(const [i,path] of richmond.routes.entries())
    route('university-richmond-'+i,'University Avenue',[[970.2+(i?1:-1)*13.475,-1540,6.625],...path]);
  for (const [i,[name,w,points]] of branches.entries())
    route('branch-'+i,name,points.map(([x,y])=>[x,y,w]));
  route('avenue','Avenue Road',stations.filter(([y])=>y>0).map(([y,x,w])=>[x,y,w]));
  route('bloor-spadina','Spadina Road',[[124.36,640.21,8.26],[124.36,745.76,8.26]]);
  route('sussex-portal','Spadina Avenue',bend.filter(b=>b[0]<=613.76).map(([y,l,r])=>[(l+r)/2,y,(r-l)/2]));
  for(const [i,s] of paths.entries())if(s.kind===4)
    route('access-'+i,s.x<263?'Classic Avenue':'Campus service '+i,[[s.x,s.y,s.radius],[s.u,s.v,s.radius]]);
  route('mcgill','McGill Parkette',[[1615.17,-514.25],[1617.64,-566.72],[1624.7,-572.65],
    [1636.43,-573.8],[1696.4,-572.8]].map(p=>[...p,2.76]));
  route('sheard','Sheard Street',[[1636.43,-573.8,2.76],[1636.01,-601.68,2.76]]);

}

function interpolate(rows,y,k){
  let j=1;while(j<rows.length-1&&rows[j][0]<y)j++;
  const a=rows[j-1],b=rows[j];
  return a[k]+(b[k]-a[k])*Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0])));
}
function northElevation(x,y){
  if(y<=1895&&annexZone(x,y))return northGrade(x,y);
  if(x>=-96&&x<=-10&&y>1895){
    if(y<=2000&&x<=-57)return interpolate(slope,y,2);
    if(y>2000){
      let distance=Infinity,value=0;
      for(let i=1;i<turn.length;i++){
        const [a,b,z]=turn[i-1],[u,v,w]=turn[i],dx=u-a,dy=v-b;
        const t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)));
        const d=(x-a-t*dx)**2+(y-b-t*dy)**2;
        if(d<distance){distance=d;value=z+(w-z)*t;}
      }
      return value;
    }
  }
  return x>-57&&y>=1879?interpolate(bluff,y-shift(x),1):0;
}
// World metres. Supply the optional route ID when two streets share the
// same XY on different bridge levels. Default to the upper road on deck.
import { inWalton, waltonCentre } from '../../src/simulation/campus/walton.js';
import { waltonGrade } from '../../src/world/campus/streets/yonge/dundas.js';
export function cameraGrade(x,y,id='') {
  if(inWalton(x,y))return waltonGrade();
  const bay=bayJunctionZ(x,y);
  if(bay!=null)return bay;
  if(x>=1052&&x<=1289&&y>=-321&&y<=-150){
    const z=grosvenorHeight(x,y);
    if(z!=null)return z;
  }
  if(x>=-250&&x<390&&y>=745.76&&y<2080)return northElevation(x,y);
  if (x>810&&x<862&&y>-70&&y<86) {
    const z=bridgeSurface(x,y,id.includes('wellesley-under')?0:4.5);
    if (z!=null) return z;
  }
  if(x>=-801&&x<=1862&&Math.abs(y-axisAt(x))<=curbAt(x)) return crown(y-axisAt(x));
  if (x>1316&&x<1826&&y>=-1528&&y<=2164) {
    const deck=seamLevel(x,y) ?? eastDeck(x,y);
    if (deck!=null) return deck;
    const [cx,w]=profile(y);
    if (Math.abs(x-cx)<w+.3) return roadHeight(y);
    for (const j of intersections) if (Math.abs(y-j.y)<75)
      for (const a of j.arms) {
        const d=(x-j.x)*a.s;
        if(d<0||d>a.length+armTaper(j,a)+.0002||Math.abs(y-armY(j,a,x-j.x))>armRadius(j,a,x-j.x)+1) continue;
        const h=roadHeight(y);
        return crossingGrade(j,a,d,h) ?? h+.136*Math.min(1,Math.max(0,(d-a.length+8)/8));
      }
    if (y>800) return rise(y)+.201;
  }
  if(x>=815&&x<1090&&((y>=703.56&&y<=1418)||(y>=-1540&&y<=-458))) return axisHeight(x,y);
  return 0;
}
