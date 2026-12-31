// Junction with Willcocks. Nasmith, Harbord Village HCD ch. 7.3.4,
// and the municipal row boundaries. The joinery, lead patterns and what
// can be seen beyond the glazing are reconstructions.
import { M } from '../../../engine/geometry/context.js';
import { duplicate } from '../../../engine/geometry/math.js';
import { rod,quad } from '../core/geometry.js';
import { voussoirs } from '../buildings/house-joinery.js';
const oak=new M(0x795134), sill=new M(0xc0ab8f), steel=new M(0x474039,.26);
const claret=new M(0x843925), brass=new M(0xb1894b,.35), cotton=new M(0xe3d6b8);
const lit=new M(0xffe4aa,-.79), paper=new M(0xc6b498), shade=new M(0x493e37);
const windowGlass=new M(0x9ea7aa,-6), green=new M(0x456358), blue=new M(0x4e6577);
// bay opening widths (fractions of the face), rise and glass height.
// Do not stretch the sashes from Crabb's pair across the shorter 586.
const cuts={
  582:[[.328,.328],.19,2.29],584:[[.328,.328],.19,2.29],
  586:[[.63],0,1.94],588:[[.192,.389,.192],.12,2.145],
  590:[[.59],.48,2.29],
  596:[[.614],.219,2.13],598:[[.305,.305],.149,2.25],600:[[.614],.219,2.13],
  602:[[.647],.581,2.39],604:[[.647],.581,2.39],
  606:[[.26,.26],0,1.79],608:[[.23,.23,.23],.363,2.25]
};
function fan(w,x,r,d,h,t,trim,no,brick) {
  const C=w.at(x,d-.109,h), a=w.move(0,d);
  const arc=(i,z)=>w.at(x+r*Math.cos(i*Math.PI/16),z,h+t*Math.sin(i*Math.PI/16));
  for(let i=0;i<16;i++) {
    const l=arc(i,d),p=arc(i+1,d);
    quad(p,l,w.at(x+r*Math.cos(i*Math.PI/16),d,h+t+.016),w.at(x+r*Math.cos((i+1)*Math.PI/16),d,h+t+.016),duplicate(brick));
    quad(l,p,arc(i+1,d-.162),arc(i,d-.162),oak);
    quad(arc(i+1,d-.109),arc(i,d-.109),C.clone(),C.clone(),windowGlass);
    rod(arc(i,d-.059),arc(i+1,d-.059),.032,trim,5);
    if(i>0&&i%4===0&&t>.2)rod(w.at(x,d-.071,h),arc(i,d-.071),.017,brass,5);
  }
  voussoirs(a,x,h,r+.019,t+.006,no>=602?.146:.098,no===586?0x774530:no===598?0x92513d:no<586?0xbb986a:0xb09573,15);
}
function study(w,x,r,d,z,h,no,idx) {
  const rear=d-1.28,l=x-r,b=x+r;
  w.flat(l,b,rear,z,h,shade);
  w.slab(l,b,rear,d-.12,z,z+.043,oak);
  w.slab(l,b,rear,d-.18,h-.052,h,paper);
  if(no===586||no===608||no===598){
    for(let i=0;i<3;i++){
      const shelf=z+.176+i*.347;
      w.slab(l+.012,b-.012,rear,rear+.32,shelf,shelf+.038,oak);
      const colors=[green,claret,oak,paper,blue,brass];
      for(let j=0;j<Math.floor((2*r-.07)/.08);j++){
        const u=l+.038+j*.08;
        w.slab(u,u+.066,rear+.064,rear+.274,shelf+.038,shelf+.257+(j%3)*.026,colors[(j+i)%6]);
      }
    }
  }
  if((idx===0&&no!==584)||no===604){
    const p=x+.31*r;
    w.slab(l+.02,b-.018,d-.861,d-.362,z+.175,z+.231,oak);
    w.slab(p-.089,p+.089,d-.702,d-.537,z+.231,z+.262,steel);
    rod(w.at(p,d-.608,z+.24),w.at(p,d-.608,z+.707),.015,brass,6);
    rod(w.at(p,d-.608,z+.594),w.at(p,d-.608,z+.793),Math.min(r*.38,.164),lit,10);
  }
  const hanging=no===600||no===582||no===608?cotton:no===590||no===598?claret:no===584?green:paper;
  for(const s of [-1,1])for(let j=0;j<4;j++){
    const u=x+s*r*(.94-j*(no===584?.111:.062));
    w.slab(u-r*.041,u+r*.041,d-.405,d-.341+(j%2)*.033,z+.093,h-.079,hanging);
  }
}
export const bayCut=no=>!!cuts[no];
export function parlour(w,no,l,b,d,e,brick,color){
  if(!cuts[no])return false;
  const [fractions,rise,height]=cuts[no], span=b-l;
  const frame=new M(color), floor=e*.5+.21;
  const deep=no===602||no===604;
  const first=no===586?1.222:no===608?1.316:deep?1.101:1.274;
  const split=floor-(deep?.16:.261);
  // Both wall leaves are pierced. With a wide bay the inner wall
  // otherwise cuts straight through the lamp, books and curtain returns.
  w.slab(l,b,-.094,d,.113,first,duplicate(brick));
  for(let k=0;k<2;k++){
    const z=k?floor+.535:first, top=k?e-.398:split;
    const widths=k&&deep?[.246,.246]:k&&no===586?[.269,.269]:k&&no===590?[.227,.227]:fractions;
    const gap=widths.length===3?.043:deep?.092:.117;
    let end=l, edge=(l+b-span*(widths.reduce((a,v)=>a+v,0)+gap*(widths.length-1)))/2;
    for(let i=0;i<widths.length;i++){
      const r=widths[i]*span/2,a=edge,u=a+2*r,x=a+r;
      const t=Math.min(k?rise*.65:rise,r*.96);
      const head=Math.min(top,z+(k?height*.94:height))-t;
      const cap=k?e:floor+.535;
      w.slab(end,a,-.046,d,z,cap,duplicate(brick));
      w.slab(a,u,-.046,d,head+t+(t?.016:0),cap,duplicate(brick));
      if(t)fan(w,x,r,d,head,t,frame,no,brick);
      else{
        w.slab(a-.117,u+.117,d-.035,d+.163,head,head+.138,sill);
        for(let j=0;j<9;j++)w.slab(a+j*r*2/9,a+(j+.9)*r*2/9,d+.011,d+.069,head+.145,head+.328,claret);
      }
      for(const p of [a,u]){
        w.slab(p-.042,p+.042,d-1.28,d-.039,z,head,frame);
        w.slab(p-.074,p+.074,d-.102,d+.054,z-.033,head,frame);
      }
      w.flat(a+.015,u-.015,d-.108,z+.033,head-.011,windowGlass);
      const meeting=z+(head-z)*(k?.546:deep?.78:.685);
      for(const h of [z,head,meeting])w.slab(a,u,d-.148,d-.029,h-.033,h+.039,frame);
      const n=r>.85?3:no===608||no===598?1:2;
      for(let j=1;j<n;j++){
        const p=a+(u-a)*j/n;
        w.slab(p-.023,p+.023,d-.123,d-.055,n===3||no===584?z:meeting,head,frame);
      }
      if(no===582||no===584||no===588||deep){
        for(let j=0;j<6;j++){
          const p=a+.041+(u-a-.082)*j/6;
          w.flat(p,p+(u-a-.082)/6-.009,d-.094,head-.195,head-.05,[green,brass,claret][j%3]);
          w.slab(p-.009,p+.009,d-.107,d-.068,head-.212,head,steel);
        }
        w.slab(a,u,d-.118,d-.062,head-.215,head-.188,steel);
      }
      if(!k)study(w,x,r,d,z,head+t,no,i);
      else {
        w.flat(a,u,d-.587,z,head+t,shade);
        w.slab(a+.026,u-.034,d-.434,d-.393,head-(i===1?.456:.236),head-.032,paper);
      }
      w.slab(a-.124,u+.124,d-.229,d+.179,z-.137,z-.009,sill);
      w.slab(a-.067,u+.067,d+.011,d+.142,z-.182,z-.122,oak);
      edge=u+gap*span;end=u;
    }
    w.slab(end,b,-.046,d,z,k?e:floor+.535,duplicate(brick));
  }
  if(deep||no===608||no===590){
    const courses=Math.floor((first-.34)/.22);
    for(let j=0;j<courses;j++)for(let i=0;i<5;i++){
      const x=l+i*span/5, z=.181+j*.22;
      w.slab(x+.011,x+span/5-.009,d-.066,d+.065+.029*((j+i)%2),z,z+.208,[sill,paper,oak,sill,paper][(j+i)%5]);
    }
  }
  return true;
}
