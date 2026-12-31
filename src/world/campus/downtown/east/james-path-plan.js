// Continuous OSM w42711339 from Bell Trinity Square to CF Level 1.
import {path2} from './bell-plan.js';
import {finish} from './south-plan.js';
import {along} from './navigation.js';
export const pathNodes=[
 [1434.837,-1291.1255], // midpoint of the two surveyed apron corners
 [1441.643,-1299.132],[1488.45,-1299.203],[1508.82,-1299.234],
];
export const pathFloors=[path2,path2,finish[0],finish[0]];
export function inPath(x,y,z){
  if(z==null||z> -4.352||x<1432.84||x>1509.508||y< -1301.418||y> -1289.286)return;
  // Project into the swept path, including the inside of both bends.
  let radius=Infinity,h;
  for(let i=0;i<3;i++){
    const [t,d,n]=along(x,y,pathNodes[i],pathNodes[i+1]);
    const b=Math.min(n,Math.max(0,t));
    const R=Math.hypot(d,b-t);
    if(R>2.478||R>=radius)continue;
    if(i===0&&t<-.881||i===2&&t>n+.477)continue;
    radius=R;
    h=pathFloors[i]+(pathFloors[i+1]-pathFloors[i])*b/n;
  }
  if(h==null||Math.abs(z-h)>.493)return;
  return [h,radius];
}
