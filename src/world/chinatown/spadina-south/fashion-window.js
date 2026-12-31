// 130 Spadina. The art promotion is on the north side of the stone
// entrance. Shapes, palette and framing are an interpretation of the
// April 2026 sightline; no unverified promotional wording or offer.
import {B,v,rod,quad,roundel,windowGlass,red,cream,cast,iron,panel,tin} from './kit.js';
import {milk,paint,curved} from './joinery.js';

const cool=paint(0xb8bbc1,.18),rose=paint(0xc63139,.16),dark=paint(0x7d172a,.17);
export function artFilm(left,right,y,lo,hi){
  const x=(left+right)/2, h=hi-lo,w=(right-left)/2;
  const a=left+.051,b=x-.031,p=x+.031,q=right-.053;
  const z=lo+.044,t=hi-.051;
  panel(a,b,y,z,t,milk);
  panel(p,q,y,z,t,cool);
  // Split the motif on the centre mullion; no film on the stone piers.
  const r=(a+b)/2;
  roundel(r,y-.004,z+.693*h,.218,red,19,.219);
  roundel(r,y-.008,z+.694*h,.154,milk,17,.157);
  for(let j=0;j<4;j++){
    const base=z+(.216+j*.059)*h;
    for(let n=0;n<3;n++){
      const l=a+(.123+.26*n)*w;
      panel(l,l+w*(.151+.034*((j+n)%3)),y-.005,base,base+(j===3?.033:.019)*h,iron);
    }
  }
  quad(v(p,y-.002,z+.653*h),v(q,y-.002,z+.527*h),v(q,y-.002,z+.928*h),v(p,y-.002,t),rose);
  panel(p,q,y-.004,z+.169*h,z+.329*h,dark);
  roundel(x+w*.478,y-.009,z+.756*h,.136,milk,16,w*.17);
  for(let j=0;j<3;j++)panel(p+w*.116,q-w*(.156+.079*j),y-.007,z+(.203+j*.038)*h,z+(.214+j*.038)*h,milk);
}
// Glazed lunette with curved masonry return. The interior closes at
// the actual back of each room, leaving no daylight over the sash.
export function fashionHead(a,b,z,t,depth,skin,back){
  const x=(a+b)*.5;
  const rise=.377;
  curved(a,b,z,rise,-.148,.038,.128,cream,cast,14);
  const cap=z+rise+.128+.047;
  panel(a,b,.038,cap,t,skin);
  B(a,.015,z-.029,b,.132,z+.021,iron);
  panel(a,b,depth,z,t,back);
  B(a,.113,t-.051,b,depth,t,iron);
  for(let i=0;i<14;i++){
    const p=i/14,u=(i+1)/14,l=a+(b-a)*p,r=a+(b-a)*u;
    // A narrow glass edge sits below the stone reveal.
    const h=z+4*rise*p*(1-p),q=z+4*rise*u*(1-u);
    const A=v(l,.107,z),B=v(r,.107,z),C=v(r,.107,q),D=v(l,.107,h);
    quad(A,B,C,D,windowGlass);
  }
  for(const i of [1,2,3]){
    const r=a+(b-a)*i*.25;
    B(r-.031,.034,z,r+.031,.122,z+4*rise*i*.25*(1-i*.25),iron);
  }
  // Low relief on the spandrel between the two glazed levels.
  B(a-.062,-.093,z+.583,b+.062,.029,t-.041,cast);
  for(let j=0;j<6;j++){
    const u=x+(j-2.5)*(b-a)/6;
    rod(v(u,-.111,t-.212),v(u,0,t-.212),.105,cream,10);
    roundel(u,-.112,t-.212,.107,cream,10,.127);
    roundel(u,-.126,t-.212,.049,tin,8,.059);
  }
}
