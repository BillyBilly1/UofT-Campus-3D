import { macdonaldFlight as p,landing } from '../../../../../simulation/campus/civic-stairs.js';
import { M,B,v,Z,rod,aluminium } from '../../park-east/common.js';
import { fit } from './manufactured.js';
import { lobbyFace as f } from './mac-lobby.js';

export const steel = new M(0xb4b8b8,.61);
const dark = new M(0x706e67,.39), button = new M(0xaba79b,.54), plate = new M(0xafafa6,.0216);

// Each pair has a closed upper and lower loop and three central dowels.
// Keep a single double-rail outline in the distant pass.
function doubleRail(fine){
  const fall = p.rise*3, run = p.tread*2;
  const s = fine ? 7 : 4;
  for(const [d,b] of [[-.477,0],[p.tread*1.5,-2*p.rise],[run+.523,-fall]]){
    if(fine)rod(v(0,d,b),v(0,d,b+.03),.066,steel,9);
    const height = d<0?.899:d>run?.899-fall:.899-fall*.68;
    rod(v(0,d,b+.009),v(0,d,height),.022,steel,s);
    for(const t of fine?[height-.302,height]:[height])rod(v(-.09,d,t),v(.09,d,t),.017,steel,s);
  }
  const heights=fine?[.612,.912]:[.912];
  for(const h of heights){
    const path=[[-.613,h],[-.054,h],[.07,h-.019],[run+.234,h-fall+.011],[run+.33,h-fall],[run+.748,h-fall]];
    for(const x of [-.096,.096])for(let j=1;j<path.length;j++) {
      rod(v(x,...path[j-1]),v(x,...path[j]),.021,steel,s);
    }
    for(const [d,z] of [path[0],path.at(-1)]){
      const point=(a)=>v(.096*Math.cos(a),d+.096*(d<0?-1:1)*Math.sin(a),z);
      const n=fine?6:2;
      for(let j=0;j<n;j++)rod(point(j*Math.PI/n),point((j+1)*Math.PI/n),.021,steel,s);
    }
  }
}
export function tile(fine){
  B(-.452,-.226,-.008,.451,.218,.004,plate);
  if(!fine)return;
  for(let i=0;i<14;i++)for(let j=0;j<7;j++){
    const x=(i-6.5)*.063,y=(j-3)*.063;
    rod(v(x,y,.002),v(x,y,.009),.016,button,5,.012);
  }
}
export function macOrders(){
  const heading=Math.atan2(f.u.y,f.u.x);
  p.runs.forEach(({start,rails},j)=>{
    const z=landing(p)-j*p.rise*3;
    for(const x of rails)fit(doubleRail,f.at(x,z,start),heading,1,1,45);
    for(let k=-8;k<=8;k++)fit(tile,f.at(k*.906,z,start-.517),heading,1,1,15);
  });
}
export function wallRails() {
  for(const side of [-1,1]){
    const x=side*(p.width/2-.125);
    p.runs.forEach(({start},j)=>{
      const z=landing(p)-j*p.rise*3;
      for(const h of [.612,.912]){
        const points=[[-.56,h],[-.102,h],[.039,h-.018],[1.079,h-.406],[1.17,h-.408],[1.585,h-.408]];
        let last=null;
        for(const [d,b] of points){
          const q=f.at(x,z+b,start+d);
          if(last)rod(last,q,.023,steel,7);
          last=q;
        }
      }
      for(const [d,k] of [[-.56,.612],[1.585,.204]]) {
        const a=f.at(x,z+k,start+d);
        rod(a,a.add(Z.scale(.3)),.021,steel,7);
        rod(a,f.at(x+.142*side,z+k,start+d),.025,steel,6);
      }
    });
  }
}
export function rampRails(){
  const {left,right,start,end}=p.ramp;
  const z=landing(p);
  for(const x of [left+.048,right-.039]){
    for(const h of [.619,.921]) {
      rod(f.at(x,z+h,start),f.at(x,p.base+h,end),.024,steel,7);
      for(const [d,y,s] of [[start,z,-.39],[end,p.base,.297]])rod(f.at(x,y+h,d),f.at(x,y+h,d+s),.024,steel,7);
    }
    for(let i=0;i<=13;i++){
      const d=start+(end-start)*i/13,h=z-(z-p.base)*i/13;
      rod(f.at(x,h,d),f.at(x,h+.931,d),.024,steel,7);
      rod(f.at(x,h,d),f.at(x,h+.042,d),.063,aluminium,7);
      rod(f.at(x,h+.482,d),f.at(x,h+.521,d),.026,dark,7);
    }
  }
}
