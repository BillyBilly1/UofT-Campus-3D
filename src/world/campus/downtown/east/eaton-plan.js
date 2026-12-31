// Trinity Square <> Yonge. Heights are local to one datum. The two flights
// are aligned to the independently mapped OSM w1449854333 and w1449854332.
// They are fixed steps in the game. The upper one starts inside the lip,
// so the 6 m public through-passage remains continuous above the lower one.
import { inside,within,closeTo,along,tread } from './navigation.js';
export const eastEnd=1568.27,westEnd=1503.351;
export const alley=[westEnd,-1177,eastEnd,-1163.52];
export const cellar=[1508.82,-1237.23,1528.71,-1165.36];
export const spine=[1508.62,-1237.4,1528.85,-1177];
export const terrazzo=.818,lower=-4.632,basement=-10.176;
export const crossings=[westEnd,1506.637,1565.152,eastEnd];
// Across the aisle the metal thresholds are almost flush. Stores face in
// from the north and south. One pair in each vestibule stands open.
export const westDoors=[-1170.147,-1169.084];
export const eastDoors=[-1169.338,-1170.41];
export const entry=westDoors[0],exit=eastDoors[0];
export const centre=1517.61;
export const crossAxis=x=>x<centre?entry+(x-westEnd)*.0142:-1169.944+(x-centre)*.01202;
export const galleryHeight=x=>terrazzo-(terrazzo-.218)*Math.max(0,Math.min(1,(x-1549.145)/(1566.17-1549.145)));
export const ramps=[
  [[1520.169,-1186.389],[1520.169,-1172.639],1.833,34,lower,terrazzo],
  [[1515.201,-1168.193],[1515.201,-1180.896],1.797,33,basement,lower],
];
// The continuous tiled floor between Boss, Zara and Aesop is visible
// in walk 184, 29:08–29:40. Only the northern escalator court is open.
export const upperCorners=[1513.149,-1194.435,1523.841,-1172.639];
export const upperPots=[[1517.01,-1218.343,.826],[1518.193,-1208.672,.824]];
export const upperSeating=[[1515.617,-1227.811,1516.617,-1224.738],[1515.663,-1214.446,1516.596,-1210.905]];
export const upperDirectory=[1519.598,-1203.976,1520.641,-1201.447];
export const nextCorners=[1513.88,-1180.896,1516.604,-1168.193];
export const lowerCorners=[1515.612,-1228.982,1521.814,-1194.835];
function roundRect([l,b,r,t],R,avoidTop=false) {
  const pts=[];
  for(const [n,[x,y]]of [[r-R,t-R],[l+R,t-R],[l+R,b+R],[r-R,b+R]].entries()){
    if(avoidTop&&n===0){pts.push([r,t]);continue}
    if(avoidTop&&n===1){pts.push([l,t]);continue}
    for(let j=0;j<=7;j++){
      const a=(n+j/7)*Math.PI/2;
      pts.push([x+R*Math.cos(a),y+R*Math.sin(a)]);
    }
  }
  return pts;
}
export const opening=roundRect(upperCorners,1.816);
export const lowerHole=roundRect(nextCorners,.294);
export const bottomHole=roundRect(lowerCorners,2.631);
export const plinths=[
  [1511.377,-1166.197,.462],[1513.077,-1166.030,.561],[1517.616,-1166.262,.492],
  [1526.438,-1165.906,.504],[1528.194,-1165.913,.534],[1530.723,-1166.058,.38],
  [1536.577,-1166.132,.58],[1538.531,-1166.094,.567],[1557.199,-1174.198,.537],
];
export const seating=[
  [1513.16,-1166.36,1517.536,-1165.848],
  [1528.332,-1166.318,1530.483,-1165.823],
  [1538.722,-1166.384,1542.234,-1165.831],
];
export const posts=[[1508.817,-1175.764],[1526.818,-1175.764],[1545.372,-1175.598],[1563.423,-1175.715]];
export const shopsWest=1509.649,shopsEast=1527.663;
const withinCellar=(x,y)=>within(x,y,...cellar,.005);
export function mallGrade(x,y,previous) {
  const z=previous??terrazzo;
  if(withinCellar(x,y)){
    for(const flight of ramps){
      const q=tread(x,y,flight,.005);
      if(q&&q[1]<q[2]-.069&&Math.abs(z-q[0])<.434)return q[0];
    }
    if(z<basement+.437)return basement;
    if(z<lower+.438)return lower;
    return terrazzo;
  }
  if(within(x,y,...alley))return galleryHeight(x);
  if(within(x,y,...spine))return terrazzo;
}
function edgeBarrier(x,y,z) {
  // Only the arrival/departure edges of an escalator puncture the
  // balustrades. The floor above or below the flight remains real.
  for(let i=0;i<ramps.length;i++){
    const flight=ramps[i];
    const [a,b,w,n,lo,hi]=flight;
    if(z<lo-.521||z>hi+.521||Math.abs(x-a[0])>1.328)continue;
    const [d,u,L]=along(x,y,a,b);
    if(d<-.693||d>L+.693)continue;
    const q=tread(x,y,flight,.366);
    if(!q||Math.abs(z-q[0])<.479){
      if(Math.abs(u)>w/2-.336){
        if(Math.abs(u)<w/2+.394)return true;
        continue;
      }
      if(q||Math.abs(z-(d<0?lo:hi))<.49)return false;
    }
    // Below the flight the soffit descends 62 cm. Require two metres
    // of clear height plus the radius of a player above the lower deck.
    if(Math.abs(lo-z)<.516&&Math.abs(u)<w/2+.402&&d<L*(2.714/(hi-lo)))return true;
  }
  if(z<basement+.503)return false;
  const section=z<lower+.503;
  if(section){
    if(within(x,y,...lowerCorners,.354)&&(inside(x,y,bottomHole)||closeTo(x,y,bottomHole,.28)))return true;
    if(within(x,y,...nextCorners,.392)&&(inside(x,y,lowerHole)||closeTo(x,y,lowerHole,.28)))return true;
    return false;
  }
  return within(x,y,...upperCorners,.336)&&(inside(x,y,opening)||closeTo(x,y,opening,.314));
}
export function mallBlocked(x,y,prev){
  const z=prev??terrazzo;
  if(withinCellar(x,y)&&z<lower+.583){
    if(x<shopsWest+.446||x>shopsEast-.447||y>cellar[3]-.68&&
      (z<basement+.522?(x<1516.999||x>1525.946):x<1519.045))return true;
    return edgeBarrier(x,y,z);
  }
  if(x>=1502.69&&x<eastEnd+.41&&y> -1177.45&&y< -1163.23){
    for(let i=0;i<4;i++){
      const c=i<2?entry:exit;
      const d=(i%2?-1:1)*(x-crossings[i]),u=Math.abs(y-c);
      if(Math.abs(d)<.475&&u>.799)return true;
      if(d>-.327&&d<1.416&&u>.648&&u<1.574)return true;
    }
    if(x<1506.905&&y< -1176.601)return true;
    if(x>westEnd-.309&&y> -1164.179&&(x<1531.734||x>1535.987)||x>1528.59&&y< -1176.48)return true;
    if(x<westEnd&&y< -1176.669)return true;
    if(x>1508&&x<1558.818){
      if(plinths.some(([u,v,r])=>Math.hypot(x-u,y-v)<r+.351))return true;
      if(seating.some(p=>within(x,y,...p,.367)))return true;
    }
    if(posts.some(([a,b])=>Math.hypot(x-a,y-b)<.632))return true;
  }
  if(within(x,y,...spine,.318)){
    if(x<shopsWest+.448||x>shopsEast-.447)return true;
    if(z>terrazzo-.53&&y< -1195.177){
      if(upperPots.some(([a,b,r])=>Math.hypot(x-a,y-b)<r+.456))return true;
      if(upperSeating.some(p=>within(x,y,...p,.318)))return true;
      if(within(x,y,...upperDirectory,.33))return true;
    }
  }
  return withinCellar(x,y)&&edgeBarrier(x,y,z);
}

