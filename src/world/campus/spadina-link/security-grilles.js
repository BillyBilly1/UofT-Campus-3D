// April street views between Nassau and St Andrew. The backing of
// the retracted shop doors is not visible. Fit the moving grilles to
// the existing glazing and preserve each recessed handle and landing.
import {v,quad,B,paint,iron,cream,zinc,brass,panel,satin,ellipse,shade} from './detail.js';
function flat(x,z,u,t,y,w,m){
  const k=w*.5/Math.hypot(t-z,u-x),a=(t-z)*k,b=(x-u)*k;
  quad(v(x-a,y,z-b),v(x+a,y,z+b),v(u+a,y,t+b),v(u-a,y,t-b),m);
}
function diamonds(l,r,y,z,h){
  const n=Math.ceil((r-l)/.163),step=(r-l)/n;
  const heights=Math.ceil((h-z)/.291);
  for(let i=0;i<n;i++){
    const x=l+i*step;
    for(let j=0;j<heights;j++){
      const a=z+(h-z)*j/heights,b=z+(h-z)*(j+1)/heights;
      flat(x,a,x+step,b,y,.024,paint.white);
      flat(x,b,x+step,a,y-.006,.023,cream);
      if(!(j%2))ellipse(x+step*.5,y-.009,(a+b)*.5,.013,.013,zinc,6);
    }
  }
  for(let i=0;i<=n;i+=3)B(l+i*step-.012,y+.002,z,l+i*step+.012,y+.017,h,cream);
}
function rolling(l,r,y,z,h,solid){
  const n=Math.ceil((h-z)/(solid?.079:.058));
  if(solid)panel(l,r,y+.018,z,h,satin);
  for(let i=0;i<n;i++){
    const s=z+i*(h-z)/n,t=z+(i+1)*(h-z)/n;
    panel(l,r,y,s,t-(solid?.012:.041),zinc);
    panel(l,r,y-.002,s,s+.005,iron);
  }
  if(!solid){
    for(let x=l+.097;x<r-.017;x+=.093)panel(x,x+.011,y-.004,z,h,satin);
    return;
  }
  // Blue paint on the rolled silver curtain. The marks are invented.
  for(let k=0;k<3;k++){
    const x=l+.034+k*(r-l)*.294;
    for(const [i,j,u,t]of [[0,0,.61,.8],[.61,.8,.49,.23],[.49,.23,.99,.59],[.99,.59,.81,.05]]){
      flat(x+i*.31,.786+j,x+u*.31,.786+t,y-.007,.056,paint.blue);
    }
  }
}
export function shopGuards(q,h){
  const watch=q.no==='352', gift=q.no==='356';
  const former=q.no==='366–366A';
  if(!watch&&!gift&&!former&&q.no!=='362')return;
  const start=q.start+.058,end=q.end-.06;
  if(watch){
    shade(start,end,-.048,h-.047,.616,.174,paint.indigo,zinc,.11);
    for(const x of [start+.055,end-.055])
      B(x-.029,-.279,h-.094,x+.031,.027,h+.011,brass);
  }
  for(const cell of q.cells){
    if(gift&&cell!==q.cells[0])break;
    const door=cell.depth>0,l=cell.a+(door?.095:.046),r=cell.b-(door?.095:.046);
    const y=door?cell.depth+.033:.054,z=door?.243:.371,t=door?2.297:2.371;
    for(const x of [l,r])B(x-.019,y-.012,z,x+.019,y+.022,t,watch?cream:iron);
    for(const j of [z,t-.054])B(l,y-.013,j,r,y+.021,j+.054,watch?cream:satin);
    if(former){
      // Painted boards behind black vertical bars in the green-sign bay.
      panel(l+.017,r-.017,y+.018,z+.039,t-.044,cream);
      const n=Math.ceil((r-l)/.106);
      for(let i=1;i<n;i++){
        const x=l+(r-l)*i/n;
        B(x-.008,y-.006,z+.048,x+.008,y+.011,t-.041,iron);
      }
      for(const h of [z+.313,z+.732,t-.486,t-.188])
        B(l,y-.008,h,r,y+.012,h+.021,iron);
      for(const s of [.27,.61,.83]){
        const x=l+(r-l)*s;
        panel(x-.003,x+.004,y+.012,z+.041,t-.046,satin);
      }
    }else if(watch)diamonds(l+.019,r-.019,y,z+.049,t-.049);
    else rolling(l+.018,r-.018,y,z+.051,t-.05,gift);
    if(!watch&&!former&&door){
      const x=(l+r)*.5;
      panel(x-.155,x+.157,y-.026,1.197,1.63,paint.white);
      for(let j=0;j<5;j++)panel(x-.116,x+(j===4?.058:.112),y-.028,1.531-j*.048,1.542-j*.048,iron);
    }
  }
}
