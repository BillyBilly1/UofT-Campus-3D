// Toronto City Council Appendix B, A-404 sets the floor differences.
// Align the 2023 laser crown at 87.97 m to 0.105. Different storey
// numbers in the two buildings refer to the same public connection.
// Axis w34587373. Its angled intersection with the two facades is kept.
// The mapped axis provides chainage, while the 13 independent laser
// strips correct its cross-track residual u=0.03083155*s+0.0492024.
// The northernmost 4.5 m are extrapolated behind the curtain wall.
export const hudson=[1517.6001,-1454.1145],queenDoors=[1525.294,-1423.516];
export const hudsonFloor=5.765,queenFloor=.325,tecFloor=5.025;
export const harbour=-1465.967, southSill=hudson[1]-9.2,northSill=queenDoors[1]+10.585;
export const run=queenDoors[1]-hudson[1],skew=(queenDoors[0]-hudson[0])/run;
export const expansion=Math.hypot(1,skew);
export const centreline=y=>hudson[0]+(Math.min(queenDoors[1],Math.max(hudson[1],y))-hudson[1])*skew;
export const bridgeSpan=(x,y)=>Math.abs(x-centreline(y))/(y<hudson[1]||y>queenDoors[1]?1:expansion);
// Dec 2016 project grades and 1,205 single and multiple returns on
// the 2023 public deck. Interpolate smooth inclinations between the
// outer four metre strips and the crown. Only s=0…27 has laser support.
const profile=[
  [0,94.09,.05],[3,94.242,.047],[5,94.332,.039],
  [7,94.387,.018],[8.47,94.403,0],[10,94.389,-.017],
  [12,94.351,-.029],[14,94.281,-.042],[18,94.106,-.046],
  [22,93.908,-.05],[27,93.654,-.05],[run*expansion,93.41925,-.05],
];
export const bridgeKnots=profile.map(([s,z,m])=>[hudson[1]+s/expansion,z-87.865,m*expansion]);
export function section(y,p){
  if(y<=p[0][0])return p[0][1];
  for(let i=1;i<p.length;i++){
    const [b,h,d]=p[i];
    if(y>b)continue;
    const [a,z,m]=p[i-1],k=(y-a)/(b-a),j=1-k;
    return z+(h-z)*k*k*(3-2*k)+k*j*(b-a)*(j*m-k*d);
  }
  return p.at(-1)[1];
}
export function deck(y){
  if(y<hudson[1])return hudsonFloor+Math.max(0,y-southSill)*.05;
  if(y>queenDoors[1])return tecFloor+Math.max(0,northSill-y)*.05;
  return section(y,bridgeKnots);
}
// Former department store. The reopened accessible passage bends west
// then south at the old gallery axis, to the lift lobby. No continuity
// with the pre-closure westbound escalator is assumed.
export const liftWall=-1490.923,westDoorX=hudson[0]-2.157;
export const hbcRoute=[[1517.625,-1463.472],[1479.503,-1463.482],[1479.677,-1489.803]];
export const hbcWidth=1.321;
export const postX=y=>1479.503+Math.max(0,Math.min(1,(-1463.482-y)/26.321))*.174;
export function hudsonAt(x,y){
  return hudsonFloor+Math.max(0,y-southSill)*.05*Math.max(0,Math.min(1,(x-1512.02)/3.429));
}
const lobby=(x,y,p)=>{
  if(y<liftWall+p||y> -1461.693-p||x<postX(y)-hbcWidth+p)return false;
  return x<=postX(y)+hbcWidth-p||y>= -1465.289+p;
};
export function bridgeGrade(x,y,previous){
  if(previous==null||previous<3.54||y>northSill)return;
  if(x<westDoorX+.348&&x>1478.029&&lobby(x,y,0))return hudsonAt(x,y);
  if(y<harbour)return;
  if(bridgeSpan(x,y)<=2.151)return deck(y);
}
export function bridgeBlocked(x,y,previous){
  if(previous>=3.54&&x>1477.79&&x<westDoorX+.348&&y< -1460.783&&y>=liftWall-.5){
    if(Math.abs(previous-hudsonAt(x,y))>.474)return true;
    return !lobby(x,y,.372);
  }
  if(y<harbour-.35||y>northSill||x<1513.993||x>1528.581)return false;
  if(y>queenDoors[1]&&bridgeSpan(x,y)>2.464)return false;
  if(previous==null||previous<3.54){
    // Match the two parts retained by the Queen Street collision plan.
    // The opening exists on the upper gallery only.
    return y< -1453.431&&x>=1514.509&&x<=1520.591;
  }
  if(y<harbour+.332||Math.abs(previous-deck(y))>.485)return true;
  const v=bridgeSpan(x,y);
  if(y<=hudson[1])return v>1.809;
  if(y< -1453.013||y> -1424.455)return v>1.698;
  return v>1.699;
}
