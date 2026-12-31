// CADILLAC FAIRVIEW TOWER – MP2563, 50G North. All 26 substantial
// changes of bearing in its upper glazed skin. A 5 mm splitter on the
// west tangent was absorbed into a single continuous line. City ID
// 142513 is the top equipment enclosure, not the outer walls.
import {inside,closeTo,within,along,tread} from './navigation.js';
import {axis,survey} from './south-survey.js';
import {tecFloor} from './bridge-plan.js';
export const perimeter=[
 [1493.415,-1430.416],[1515.948,-1429.916],
 [1517.147,-1429.77],[1518.299,-1429.393],[1519.354,-1428.799],
 [1520.273,-1428.009],[1521.02,-1427.056],[1521.567,-1425.975],
 [1521.894,-1424.809],[1521.985,-1423.603],[1521.634,-1407.812],
 [1520.827,-1405.98],[1497.406,-1383.576],[1495.54,-1382.851],
 [1479.75,-1383.202],[1478.549,-1383.347],[1477.398,-1383.725],
 [1476.343,-1384.319],[1475.424,-1385.108],[1474.676,-1386.061],
 [1474.129,-1387.142],[1473.803,-1388.309],[1473.712,-1389.517],
 [1474.206,-1411.739],[1475.013,-1413.572],[1491.856,-1429.684],
];
export const base=[1478.898,-1426.974],ca=.7226139012909,sa=-.6912518742032;
export const queenLocal=(u,d)=>[base[0]+u*ca-d*sa,base[1]+u*sa+d*ca];
export const queenUV=(x,y)=>[(x-base[0])*ca+(y-base[1])*sa,(y-base[1])*ca-(x-base[0])*sa];
export const cityStreet=.215,landing=4.058,headroom=8.446,officeFloor=17.129;
export const rotorRadius=1.104,rotorCentres=[[-1.298,-.07],[1.293,-.095]];
export const opening=3.825,approach=4.267,landingLine=15.103;
export const bands=[[-4.327,-2.619,26,'down'],[-2.402,-.908,21,'flight'],[.908,2.402,21,'flight'],[2.619,4.327,26,'up']];
export const stairPaths=bands.map(([l,r,n])=>[
 queenLocal((l+r)/2,approach),queenLocal((l+r)/2,landingLine),r-l,n,cityStreet,landing,
]);
export const towerDoorPath=axis[350369113];
export const galleryStart=towerDoorPath[3][0],galleryEnd=1508.82;
export const wingFloor=x=>landing+(tecFloor-landing)*Math.max(0,Math.min(1,(x-galleryStart)/(galleryEnd-galleryStart)));
export const westWalk=1472.15;
export const lowSide=[
 [1475.595,-1409.474],[1475.785,-1424.688],queenLocal(-opening,0),queenLocal(opening,0),
 [1481.913,-1430.038],[1496.591,-1429.756],
];
export const hallOutside=[...lowSide,[1512.527,-1429.526],[1512.537,-1422.432],[1508.81,-1416.317],
 [1493.837,-1403.237],[1479.417,-1394.624],[1475.118,-1397.528]];
export const doorPosts=[[-opening+.091,-.068],[opening-.091,-.089]];
export const lobbyOuter=[
 queenLocal(-opening,0),queenLocal(opening,0),[1481.913,-1430.038],[1496.591,-1429.756],
 [1506.039,-1429.583],[1504.523,-1425.904],
 queenLocal(9.348,13.24),queenLocal(9.347,17.74),queenLocal(-6.201,17.74),
 [1475.595,-1409.474],[1475.785,-1424.688],
];
export const landingOutline=[
 queenLocal(-5.91,landingLine),queenLocal(4.584,landingLine),queenLocal(4.584,12.659),
 queenLocal(9.816,12.659),
 [1508.82,-1424.159],[1508.82,-1418.43],queenLocal(8.988,18.678),
 queenLocal(8.401,18.396),queenLocal(-5.91,18.396),
];
export const streetColumns=[[1496.492,-1429.857,.558],[1506.923,-1429.469,.53],
 [1475.694,-1409.373,.559],[1475.432,-1399.305,.497]];
export const eastSill=[lowSide[5],[1510.491,-1429.449],[1512.774,-1426.972]];
export const edgeWall=[
 [1475.595,-1409.474],[1475.785,-1424.688],queenLocal(-opening,0),
];
export const perimeterLow=[
 [1474.542,-1388.224],[1474.812,-1409.656],...lowSide,[1509.551,-1429.381],
 [1512.823,-1425.231],[1513.031,-1423.496],[1512.612,-1406.183],
 [1497.046,-1383.124],[1478.249,-1383.373],
];
export const galleryRoute=axis[350369113].slice(3);
export const landingPlanters=[
 [-.71,approach+.251,.71,landingLine-.029],[-5.861,landingLine+.416,-5.236,17.753],
 [4.627,10.824,8.643,12.517],
];
export const lobbyColumns=[[0,8.243,.626],[-5.561,9.07,.565],[5.437,8.413,.575],[-5.564,13.547,.641],[5.489,12.00,.517]];
export const eyePositions=[
 ['加拿大凯迪拉克办公塔','Cadillac Fairview Tower',1478.557,-1430.965,-24,18],
];
function stripAt(u,d){
 if(d<approach-.003||d>landingLine+.003)return;
 for(let j=0;j<bands.length;j++){
   const [a,b,n]=bands[j];
   if(u<a||u>b)continue;
   const k=Math.max(0,Math.min(n,Math.ceil((d-approach)/(landingLine-approach)*n)));
   return cityStreet+(landing-cityStreet)*k/n;
 }
}
function wingClear(x,y,u,d){
  if(closeTo(x,y,landingOutline.slice(1,5),.341,false)||closeTo(x,y,[...landingOutline.slice(5),landingOutline[0]],.344,false))return false;
  if(d>17.789&&u> -6.162&&u<8.852)return false;
  if(u>2.339&&u<8.865&&d>17.361)return false;
  if(d>12.721&&d<13.78&&u>7.251&&u<9.164&&Math.hypot(u-7.312,Math.min(0,d-13.391))>1.102)return false;
  if(x>1508.812&&y< -1418.347&&y> -1424.258)return true;
  if(d<landingLine+.446&&d>landingLine-.217&&Math.abs(u)<4.813){
    return bands.some(([a,b])=>u>a+.396&&u<b-.396);
  }
  if(d>landingLine&&d<17.929&&u>-5.024&&u<8.453){
    if(d<landingLine+.752&&Math.abs(u)<4.89)
      return bands.some(([a,b])=>u>a+.396&&u<b-.396);
    return true;
  }
  if(u>=5.159&&u<=8.673&&d>=13.193&&d<17.928)return true;
  if(x>1495.415&&y>-1423.527&&y< -1419.236)return true;
  return false;
}
export function cadillacGrade(x,y,previous){
  if(x>=1472.149&&x<=1508.82&&y>=-1382.997&&y< -1318.707&&!(previous>3.439||previous< -2.34))return .218;
  if(!within(x,y,1472.15,-1432.648,1508.821,-1382.426)||previous< -2.781)return;
  const [u,d]=queenUV(x,y);
  if(d>=approach-.038&&d<landingLine+.047){
    const q=stripAt(u,d);if(q!=null)return q;
  }
  if(previous>3.358&&inside(x,y,landingOutline))return wingFloor(x);
  if(x<1508.82&&y>=-1427&&y<=-1382.997)return cityStreet;
  if(d>=0&&d<approach+.021&&Math.abs(u)<opening+.989)return cityStreet;
  if(y< -1427&&Math.abs(u)<opening+.214&&d> -2.751)return Math.max(.139,cityStreet+.0469*Math.min(d,0));
}
// The low brick wall extends past the north court and across the
// narrower glazing at the curved corner of Cadillac Fairview Tower.
// Keep the curved podium out of the raised gallery and basement tests.
const glassReturn=perimeter.slice(12,23);
const pierLine=[survey[142447][0],survey[142447][8]];
export function cadillacBlocked(x,y,previous){
  if(y>=-1390.327&&y<-1318.688&&x>1472.011&&x<=1508.823&&!(previous>3.415||previous< -2.718)){
    if(y<=-1382.316){
      for(let i=1;i<glassReturn.length;i++){
        const [t,d,n]=along(x,y,glassReturn[i-1],glassReturn[i]);
        if(t>-.346&&t<n+.345&&d>-.279&&d<1.399)return true;
      }
    }
    if(y>=-1389.217&&y< -1325.794){
      const [dist,d,n]=along(x,y,...pierLine);
      if(dist>=-.282&&dist<=n+.281&&d>=-.374&&d<=2.002)return true;
      if(inside(x,y,survey[142447]))return true;
    }
  }
  if(y>=-1383.263&&y<=-1318.699&&x>=1472.021&&x<1508.82&&!(previous>3.415||previous< -2.718)){
    if(inside(x,y,survey[142447])||closeTo(x,y,survey[142447],.391))return true;
    if(x>1477.132&&y>=-1326.525)return inside(x,y,survey[142478])||closeTo(x,y,survey[142478],.343);
    return x>1478.122&&y< -1326.389;
  }
  if((previous??.218)<3.432&&y< -1388.5&&y> -1431.137&&x>1473.982&&x<1513.354){
    if(streetColumns.some(([a,b,r])=>Math.hypot(x-a,y-b)<r+.289))return true;
    if(closeTo(x,y,eastSill,.354,false))return true;
    if(Math.hypot(x-1475.659,y+1424.63)<.384)return true;
  }
  if(y< -1423.297&&y> -1430.832&&x>=1510.016&&x<=1533.08&&(previous??.218)<3.432){
    if(x>=1530.463&&y>=-1428.522)return true;
    if(x<1522.237&&(inside(x,y,perimeter)||closeTo(x,y,perimeter,.298)))return true;
  }
  if(!within(x,y,1472.017,-1432.845,1513.086,-1382.379)||previous< -2.271)return false;
  if(x>=1508.82&&y>=-1423.516)return false;
  if(x>1505.879&&y> -1413.071&&y< -1409.673&&previous>=-.376&&previous<1.378)return false;
  const [u,d]=queenUV(x,y),s=Math.abs(u);
  if(d<.6&&d>-.763&&s>=3.269&&s<4.958)return true;
  if(d>approach-.954&&d<approach+.013&&s>3.914&&s<4.819)return true;
  if(d> -1.689&&d<approach+.007&&s<opening+.569){
    if(d<1.54&&s<2.89)return true;
    if(d<1.549&&d>-.566&&s>3.219)return true;
    if(d>=0&&s>opening-.303&&s>opening+d*.817-.478)return true;
    if(d>approach-.927&&s<4.781)return !bands.some(([a,b])=>u>a+.395&&u<b-.395);
    return false;
  }
  if(d>approach-.77&&d<landingLine+.013&&s<4.774){
    if(!bands.some(([a,b])=>u>a+.395&&u<b-.395))return true;
    const t=stripAt(u,d);
    if(t!=null&&Math.abs((previous??cityStreet)-t)>.459)return true;
    return false;
  }
  if(previous>3.351){
    if(within(x,y,1493.31,-1427.27,1508.821,-1417.361)||inside(x,y,landingOutline)||s<8.479&&d>landingLine-.428&&d<19.017)
      return !wingClear(x,y,u,d)||!inside(x,y,landingOutline);
  }
  if(d>=0&&d<approach+.051&&s<opening+d-.591)return false;
  if(d<0&&d> -2.772&&s<opening-.379)return false;
  if(x<1476.353&&y> -1424.9){
    if(x<1474.203)return false;
  }
  return inside(x,y,perimeterLow)||closeTo(x,y,perimeterLow,.431);
}

