// 426 Spadina. Sloping red awning and wheeled street rack as observed
// from 424. The individual garments, stock and the fittings are estimates.
import {B,v,rod,pipe,quad,tri,wall,paint,iron,lead,cream,zinc,ink,line} from './detail.js';
const fabrics=[paint.white,paint.red,paint.leaf,paint.indigo,wall.grey,paint.black,
  paint.white,paint.cream,paint.blue,paint.mango,paint.black,paint.sky];
function shirt(x,y,h,j,angle){
  const c=Math.cos(angle),s=Math.sin(angle),half=.194+.012*(j%4);
  const z=h-.173,len=.522+.033*((7*j+4)%9);
  const main=fabrics[j%fabrics.length],rib=j%4?main:paint.ink;
  const at=(u,k,d=0)=>v(x+u*c-d*s,y+u*s+d*c,k);
  // Hook over the same horizontal rail, bent-wire hanger under the shoulders.
  for(const [a,b]of [[[0,h-.123],[.027,h-.038]],[[.027,h-.038],[.012,h+.024]],
    [[.012,h+.024],[-.031,h+.018]],[[-.031,h+.018],[-.042,h-.019]],
    [[0,h-.123],[-half,z-.073]],[[0,h-.123],[half,z-.073]]])
    rod(at(...a),at(...b),.007,zinc,4);
  // Folded front and back, variable hem, crew neckline and side seams.
  const stations=[[-1.03,-.064,.011],[-.386,-.002,.026],[0,-.059,.034],[.369,-.004,.029],[1.04,-.073,.016]];
  const cols=stations.map(([u,top,d],k)=>{
    const z0=z-len+.016*Math.cos(j*.91+k*2.13);
    const g=sign=>[at(half*u*1.067,z0,d*sign),at(half*u,z-.227,d*1.132*sign),at(half*u,z+top,d*sign)];
    return [g(1),g(-1)];
  });
  for(let k=1;k<cols.length;k++){
    const [p,a]=cols[k-1],[q,b]=cols[k];
    for(let i=0;i<2;i++){
      quad(a[i],b[i],b[i+1],a[i+1],main);
      quad(q[i],p[i],p[i+1],q[i+1],main);
    }
    quad(b[0],a[0],p[0],q[0],main);
    quad(a[2],b[2],q[2],p[2],rib);
  }
  for(const sign of [-1,1]){
    const [p,a]=cols[sign<0?0:4];
    const x=sign*(half+.094),f=z-.104-(j%3)*.021;
    const l=at(x,f,-.017),r=at(x,f,.017),b=at(x-.037*sign,f-.125,-.021),t=at(x-.037*sign,f-.125,.021);
    const side=(u,v,w,z,m)=>sign>0?quad(u,v,w,z,m):quad(z,w,v,u,m);
    side(a[0],p[0],p[1],a[1],main);
    side(a[1],b,l,a[2],main);
    side(p[1],p[2],r,t,main);
    side(b,t,r,l,rib);
    side(a[2],l,r,p[2],main);
    side(a[1],p[1],t,b,main);
  }
}
export function streetRack(q){
  const a=q.cells[1].b+.268,b=q.end-.276,y=-.592,h=1.592;
  if(b-a<.823)throw Error('426 passage');
  for(const p of [a,b]){
    pipe(p,y,.241,h+.042,.027,zinc,7);
    B(p-.036,y-.351,.217,p+.034,y+.354,.272,lead);
    for(const k of [-.305,.304]){
      rod(v(p-.026,y+k,.195),v(p+.026,y+k,.195),.048,iron,7);
      B(p-.061,y+k-.037,.194,p+.061,y+k+.036,.228,zinc);
    }
  }
  rod(v(a-.037,y,h),v(b+.041,y,h),.021,zinc,7);
  const n=Math.floor((b-a)/.129);
  for(let j=0;j<n;j++)shirt(a+.103+j*(b-a-.206)/(n-1),y,h,j,1.318+.023*(j%3));
  B(b-.32,y-.045,h-.023,b-.298,y-.028,h+.312,iron);
  B(b-.556,y-.06,h+.146,b-.071,y-.036,h+.409,paint.rose);
  line('SALE',b-.312,y-.066,h+.287,.372,.109,ink,2);
}
export function indoorRack(a,b){
  const y=.793,h=1.994,l=a+.115,r=b-.112;
  for(const x of [l,r]){
    pipe(x,y,.166,h,.023,iron,6);
    B(x-.055,y-.194,.167,x+.054,y+.207,.232,lead);
  }
  rod(v(l,y,h),v(r,y,h),.022,zinc,7);
  const n=Math.max(1,Math.floor((r-l)/.412));
  for(let j=0;j<n;j++)shirt(l+(r-l)*(j+.5)/n,y,h,2*j+3,n>1?1.064:.768);
}
export function cottonSign(a,b,z,t){
  const x=(a+b)/2,w=b-a;
  B(a+.021,-.226,z,b-.026,.052,t,paint.white);
  B(a+.022,-.238,t-.052,b-.024,-.102,t+.011,paint.red);
  B(a+.044,-.236,z+.019,b-.042,-.102,z+.077,paint.indigo);
  line('426',a+.436,-.246,z+.283,.62,.167,paint.red,2);
  line('COTTON BEST',x-.261,-.248,z+(t-z)*.647,w*.622,.315,paint.scarlet,3,.012);
  line('WHOLESALER  IMPORTER  RETAILER',x-.095,-.249,z+.216,w*.702,.139,paint.indigo,2);
  B(b-.967,-.245,z+.318,b-.083,-.221,t-.094,paint.blue);
  for(const [j,word]of ['T SHIRTS','SWEATS'].entries())line(word,b-.52,-.25,t-.231-j*.148,.681,.102,cream);
  const l=a+.056,r=b-.059;
  for(let j=0;j<8;j++){
    const p=k=>[.096+1.338*Math.sin(k*Math.PI/18),z-.606*(1-Math.cos(k*Math.PI/18))];
    const [y,h]=p(j),[v1,t1]=p(j+1);
    quad(v(l,-y,h),v(l,-v1,t1),v(r,-v1,t1),v(r,-y,h),paint.rose);
    for(const u of [l,x,r])rod(v(u,-y,h-.013),v(u,-v1,t1-.013),.019,iron,5);
  }
  const end=z-.606*(1-Math.cos(8*Math.PI/18)),y=-.096-1.338*Math.sin(8*Math.PI/18);
  B(l,y-.017,end-.107,r,y+.027,end,paint.rose);
  for(let j=0;j<24;j++){
    const a=l+(r-l)*j/24,b=l+(r-l)*(j+1)/24;
    tri(v(a,y-.019,end-.105),v((a+b)/2,y-.019,end-.162),v(b,y-.019,end-.105),paint.rose);
  }
}
