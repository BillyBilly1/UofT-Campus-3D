import { M,v,basis,frame,group,quad,iron,steel,ink,pole,amber,two } from '../geometry.js';
import { fabric,roadZ } from '../../../../simulation/campus/downtown/surfaces.js';
import { lanePlan } from './lane-plan.js';
import { bikeMarks } from './bicycle-marks.js';
import { covers } from './covers.js';

const reflective=new M(0xf1efe5,.123), yellow=new M(0xeac053,.131),
  green=new M(0x43866d,.0213), brake=new M(0x57514c,.0221);
function stripe(a,b,t,from,to,w,z,paint){
  const left=from>=0?2:3,right=to>=0?2:3;
  const p=(s,d)=>{
    const x=a[0]+(b[0]-a[0])*s-t.y*d,y=a[1]+(b[1]-a[1])*s+t.x*d;
    return v(x,y,roadZ(x,y)+z);
  };
  quad(p(0,from-w),p(1,to-w),p(1,to+w),p(0,from+w),paint);
}
function glyph(x,y,dx,dy,route) {
  const {p}=basis(x,y,dx,dy);
  const z=roadZ(x,y)+.016;
  function inkLine(a,b,c,d,r=.027){
    const L=Math.hypot(c-a,d-b),u=-(d-b)*r/L,w=(c-a)*r/L;
    quad(p(a-u,b-w,z),p(c-u,d-w,z),p(c+u,d+w,z),p(a+u,b+w,z),reflective);
  }
  for(const centre of [-.486,.458]){
    for(let i=0;i<15;i++){
      const a=i*Math.PI*2/15,b=(i+1)*Math.PI*2/15;
      inkLine(centre+.294*Math.cos(a),.245*Math.sin(a),centre+.294*Math.cos(b),.245*Math.sin(b));
    }
  }
  inkLine(-.49,0,-.276,.41);
  inkLine(-.49,0,.023,-.014);
  inkLine(.023,-.014,-.293,.474);
  inkLine(.023,-.014,.279,.331);
  inkLine(.46,0,.208,.49);
  inkLine(.279,.331,-.24,.331);
  inkLine(-.42,.451,-.174,.451,.037);
  inkLine(.192,.473,.375,.468);
  for(let i=0;i<(route===3?2:1);i++){
    const k=1.41+i*.431;
    inkLine(k-.35,-.344,k,0,.067);
    inkLine(k-.35,.344,k,0,.067);
  }
}
export function markings() {
  group('路面 · lane dividers, painted bicycle lanes and sharrows');
  for(const [id,name,count,one,bike,track,q] of lanePlan){
    let dist=0;
    for(let j=1;j<q.length;j++){
      const a=q[j-1],b=q[j];
      const dt=Math.hypot(b[0]-a[0],b[1]-a[1]);
      if(dt<.12 || dt>6)continue;
      const t=v((b[0]-a[0])/dt,(b[1]-a[1])/dt);
      if(!track && !one && count>=2 && (a[2]+a[3]>7.62 || /Beverley|Gerrard|Edward|Orde/.test(name))){
        stripe(a,b,t,0,0,.058,.0068,yellow);
      }
      if(count>=3 && ((Math.floor(dist/3.1)%3)!==1)){
        for(const s of two){
          if(s===1 && count===3)continue;
          const k=s>0?2:3;
          const inset=bike===1||bike===2?1.7:.19;
          const side=d=>s*(track?Math.min(3.27,d-inset-1.7):(d-inset)*.51);
          const from=side(a[k]),to=side(b[k]);
          if(Math.min(Math.abs(from),Math.abs(to))>2.38)stripe(a,b,t,from,to,.049,.0062,reflective);
        }
      }
      if((bike===1||bike===2) && Math.min(a[2],a[3])>3.15){
        for(const s of two) {
          const k=s>0?2:3;
          const from=s*(a[k]-1.67),to=s*(b[k]-1.67);
          stripe(a,b,t,from,to,.067,.0073,reflective);
          if(bike===2){
            if(j<=3||j>=q.length-3)stripe(a,b,t,from+s*.82,to+s*.82,.683,.0051,green);
            stripe(a,b,t,from-s*.371,to-s*.371,.044,.0066,reflective);
          }
        }
      }
      dist+=dt;
    }
  }
  for(const m of bikeMarks)glyph(...m);
  group('市中心街道 · foundry rings and inspection lids');
  for(const [x,y] of covers){
    const z=roadZ(x,y);
    pole(x,y,z-.017,z+.006,.375,brake,16);
    pole(x,y,z+.005,z+.011,.339,iron,18);
    pole(x,y,z+.010,z+.013,.291,steel,16);
    const f=basis(x,y,.90897,.41685);
    for(let i=-4;i<=4;i++){
      const u=i*.054,w=Math.sqrt(.0658-u*u);
      f.cap(-w,w,u-.014,u+.014,z+.0148,ink);
    }
  }
}
