// North entrance of 123 Queen West. Keep both the public bridge and the
// sidewalk below it usable. These are different vertical occupancy bands.
export {gradeRings} from './sheraton-cut.js';
export const portalX=1207.5055,portalY=-1468.878;
export const posts=[1200.69,1202.49,1204.24,1205.98,1207.73,1209.48,1211.23,1212.98];
export const garageRows=[-1482.927,-1491.831,-1500.833,-1509.61,-1518.229];
export const garageLines=[1126.11,1136.496,1146.591,1156.441,1166.721];
export const bridgeLanding=8.018,approach=.233;
export function hotelGrade(x,y,previous){
  if(x<1120||x>1312||y> -1453.71||y< -1525)return;
  if(previous>5.74&&y<= -1458.22&&y> -1460.736&&x>1195.38&&x<1198.49)return bridgeLanding;
  if(x>1201.84&&x<1213.19&&y< -1455.956&&y> -1469.05)return approach;
}
export function hotelBarrier(x,y,previous){
  if(x<1120||x>1312||y> -1453.71||y< -1525)return false;
  if(previous>5.74&&previous<9){
    if(x>1194.7&&x<1199.04&&y< -1458.191)
      return x<1195.582||x>1198.209||y< -1460.033;
    return false;
  }
  if(previous>2.71||previous<-.18)return false;
  if(x<1167.5&&y< -1481){
    for(const u of garageLines)if(Math.abs(x-u)<.451){
      for(const v of garageRows)if(Math.abs(y-v-(u-1126)*.006)<.449)return true;
    }
    return false;
  }
  if(x<1195||x>1300)return false;
  if(y>-1457.69&&y< -1456.57&&posts.some(a=>(x-a)**2+(y+1457.072)**2<.091))return true;
  // Both outer leaves are set 102 mm ahead of the revolving axis.
  // Include push bars and the player's 240 mm clearance.
  const side=Math.abs(x-portalX);
  if(side<5.865&&y>portalY-.24&&y<portalY+(side>1.856&&side<4.461?.625:.459))return true;
  if((x-portalX)**2+(y+1468.776)**2<4.15)return true;
  if(x>1213.19&&x<1293.75){
    const d=-(y+1457.061)+(x-1213.133)*.007176;
    if(d> -1.458&&d<.12){
      for(let a=1221.23;a<1293;a+=9.65)if(Math.abs(x-a)<.486)return true;
    }
  }
  return Math.abs(x-1199.785)<.363&&Math.abs(y+1456.831)<.378;
}
