// Flush tree grates on the higher footways around Elm and University.
// The original boulevard lies at +190 mm, its separate loam mesh at
// +196 mm. On a +215 mm walk only the ends of nine rods were visible.
// Keep the surveyed trunk exactly where it is. The cast ribs and frame
// have the same bearing as the original well. Casting details inferred.
import { M,B,v,quad,rod,pole } from '../geometry.js';
import { streetSurface } from '../../../../simulation/campus/downtown/surfaces.js';
const mulch=new M(0x533d30,.0217),frame=new M(0x454446,.341),
  rim=new M(0x676361,.422),steel=new M(0x514f4d,.373);
export function raisedGrate(x,y,dbh){
 if(y> -456||y< -1560)return false;
 const z=streetSurface(x,y);
 if(z===undefined||z<.193)return false;
 const r=Math.min(.817,.457+dbh*.005),b=z+.007;
 const radius=Math.min(.71*r,.105+dbh*.0048);
 B(x-r,y-r,z-.069,x+r,y+r,b,mulch);
 for(const s of [-1,1]){
   const d=r*s;
   B(x-r-.022,y+d-.022,z-.014,x+r+.022,y+d+.022,b+.012,frame);
   B(x+d-.022,y-r+.022,z-.014,x+d+.022,y+r-.022,b+.012,frame);
   for(const t of [-1,1])pole(x+s*(r-.043),y+t*(r-.043),b,b+.016,.017,rim,7);
 }
 const polar=(a,d,h)=>v(x+Math.cos(a)*d,y+Math.sin(a)*d,b+h);
 const at=(a,f,h)=>polar(a,radius+f*((r-.016)/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)))-radius),h);
 const n=24,tau=2*Math.PI/n;
 for(let i=0;i<n;i++){
   const a=i*tau,c=(i+1)*tau;
   for(const k of [0,.54]){
     const p=at(a,k,.012),q=at(c,k,.012);
     quad(p,at(a,k+.061,.012),at(c,k+.061,.012),q,rim);
     quad(at(c,k,.001),at(a,k,.001),p,q,frame);
   }
   rod(at(a,0,.006),at(a,1,.006),.0094,i%4?steel:frame,6);
 }
 return true;
}

