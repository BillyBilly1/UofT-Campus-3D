// Three short steps set back inside the wall line on Yonge. The real
// thresholds are visible obliquely. Riser heights are reconstructed.
export const landing=.638;
export const stepDepth=.329, entryWall=1572.15;
export const brassRails=[13.855,23.236,32.694];
// Local along/across coordinates of the actual Shuter opening. Positive
// u points north, d west. Match the render orientation, including the
// 0.22 m convergence of the west sidewalk over this storefront.
export const parkadeSouth=[1573.28,-1256.13],parkadeNorth=[1573.06,-1240.96];
export const portalLength=Math.hypot(.22,15.17);
const a=-.22/portalLength,b=15.17/portalLength;
export function parkadePoint(u,d){return [1573.28+a*u-b*d,-1256.13+b*u+a*d]}
export function parkadeLocal(x,y){return [a*(x-1573.28)+b*(y+1256.13),a*(y+1256.13)-b*(x-1573.28)]}
// Two outgoing lanes and a ticket reader on the right. The barrier arm
// positions behind the reader are inferred. Keep the mapped driveway
// (w34545733) clear to its endpoint, including the full player capsule.
export const portalRise=1.037;
export const portalFloor=d=>.196+Math.min(1,Math.max(0,d/portalRise))*.031;
export const arms=[[6.142,11.237,-1],[9.625,11.237,-1],[9.625,9.285,1]];
export const shoulders=[[6.142,10.913],[9.625,8.876]];
function shuterWall(u,d){
  if(d<-.426)return false;
  if(u<2.044||u>portalLength-2.049)return true;
  if(d>15.673)return true;
  for(const [k,t] of shoulders)if(d>t-.704&&Math.abs(u-k)<.682)return true;
  for(const [k,t,h] of arms)if(d>t+.968&&(u-k)*h>=-.273&&(u-k)*h<=4.104)return true;
  if(u>8.181&&u<9.661&&d>6.063)return true;
  return false;
}
export function doorHeight(x,y) {
  if(x>1556.89&&x<1573.41&&y>-1256.42&&y<-1240.79){
    const [u,d]=parkadeLocal(x,y);
    if(d>=0&&d<=16&&u>=1.69&&u<=portalLength-1.69)return portalFloor(d);
  }
  if(y<=-1211.46||y>=-1191.77||x>entryWall||x<1570.727)return;
  const d=entryWall-x;
  return landing-(2-Math.min(2,Math.floor(d/stepDepth)))*((landing-.19)/3);
}
export function doorSolid(x,y) {
  if(x>=1556.17&&x<1574.04&&y>=-1256.39&&y<=-1240.69){
    const [u,d]=parkadeLocal(x,y);
    if(u>-.23&&u<portalLength+.233)return shuterWall(u,d);
  }
  if(x<1570.21||x>1575.894||y> -1177||y< -1403.27)return false;
  // The lot line meets the shopfront. Include the physical depth of
  // transoms, stone jambs, door pulls and columns in the walk test.
  if(y>=-1225.141&&y< -1224.89&&x<1572.68)return true;
  if(y<=-1224.89){
    if(y> -1256.39&&y< -1240.69&&x<=1573.06-(y+1240.96)*.22/15.17+.344)return true;
    if(y>=-1240.96)return x<=1572.15-(y+1224.89)*.91/16.07+.262;
    if(y>=-1256.13)return x<=1573.06-(y+1240.96)*.22/15.17+.335;
    if(y>=-1289.988)return x<=1573.28-(y+1256.13)*.41/34.19+.262;
    if(y>=-1293.26)return x<=1573.69-(y+1290.32)*.43/20.24+.389;
    if(y>=-1307.593)return false;
    if(y>=-1310.81)return x<=1574.12-(y+1310.56)*.43/20.24+.389;
    if(y>=-1360.89){
      const reveal=y>-1348.466?.441:.266;
      return x<=1574.12-(y+1310.56)*.72/50.33+reveal;
    }
    return x<=1574.84-(y+1360.89)*.76/42.12+.267;
  }
  const a=y+1224.89;
  if(a<12.327&&x<1572.653)return true;
  if((a>=12.018&&a<13.728)||(a>=32.823&&a<34.003))return x<1572.771;
  if(a>=34.003&&a<37.212)return x<1573.012;
  if(a>=13.676&&a<32.87){
    if(x<1570.984)return true;
    if(x<1572.489)for(const u of brassRails)if(Math.abs(a-u)<.289)return true;
  }
  return false;
}
