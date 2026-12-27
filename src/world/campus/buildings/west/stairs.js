import { approaches } from '../../../../simulation/campus/west.js';
import { wall, stone, frame, steel, rod, quad, block } from './details.js';
export function stair(index,closed=false){
  const [u,v,a,b,r,l,n,w,h,z]=approaches[index];
  const f=wall(u-b*r,v+a*r,u+b*r,v-a*r);
  const high=z+n*h;
  f.ledge(0,2*r,-0.04,high,-0.15,l,stone);
  for(let j=0;j<n;j++){
    const t=l+j*w, top=high-j*h;
    f.ledge(0,2*r,z-0.09,top,t,t+w,stone);
    f.ledge(0.012,2*r-0.012,top-0.041,top-0.016,t+w,t+w+0.012,frame);
  }
  for(const x of [0,2*r]){
    if((index===5 && x===0) || (index===8 && x>0)){
      const p=f.at(x,0,l),q=f.at(x,0,l+w*n);
      rod(f.at(x,high+0.946,l),f.at(x,z+0.945,l+n*w),0.036,frame,7);
      for(let j=0;j<=n;j+=2)rod(f.at(x,high-h*j,l+w*j),f.at(x,high-h*j+0.96,l+w*j),0.027,frame,6);
      block(Math.min(p.x,q.x)-0.024,Math.min(p.y,q.y)-0.034,Math.max(p.x,q.x)+0.024,Math.max(p.y,q.y)+0.034);
      continue;
    }
    const metal=closed?steel:frame;
    const A=f.at(x,high+0.94,l),C=f.at(x,z+0.94,l+n*w);
    rod(A,C,0.037,metal);
    rod(A,f.at(x,high+0.94,0.28),0.037,metal);
    for(let j=0;j<=n;j++){
      const t=l+w*j,y=high-h*j;

      if(!(j%2))rod(f.at(x,y-0.08,t),f.at(x,y+0.947,t),0.022,metal);
    }
    if(closed){
      f.ledge(x-0.125,x+0.125,0,high+0.474,-0.18,l,stone);
      const k=l+n*w, a=x-0.125, b=x+0.125;
      const A=f.at(a,high+0.474,l),B=f.at(b,high+0.474,l),
        C=f.at(b,z+0.474,k),D=f.at(a,z+0.474,k);
      quad(A,B,C,D,stone);
      quad(A,D,f.at(a,0,k),f.at(a,0,l),stone);
      quad(B,f.at(b,0,l),f.at(b,0,k),C,stone);
      f.panel(a,b,0,z+0.474,k,stone);
    }
    const p=f.at(x,0,0.05),q=f.at(x,0,l+w*n);
    block(Math.min(p.x,q.x)-0.063,Math.min(p.y,q.y)-0.063,Math.max(p.x,q.x)+0.063,Math.max(p.y,q.y)+0.063);
  }
  return high;
}
