// Accessible corridor across the former 176 Yonge main sales floor.
// The old municipal-space coordinates for level 1 and the present
// connection are independent of the closed retail floor below.
// See bridge.md. The coloured panels are original geometric studies;
// no artist's painting, lettering or character was traced.
import {
 v,M,B,tri,quad,tube,pole,bay,span,group,aluminium,white,slab,strip,
 nickel,steel,gasket,warm,led,type,emitter,TAU,between,near,
} from './construction.js';
import {hudsonFloor as z,hbcRoute,hbcWidth,westDoorX,postX,hudsonAt,liftWall} from './bridge-plan.js';
export const junctionY=-1461.693;
const edge=-1465.289;
const ivory=new M(0xe0ddd2,.38), grey=new M(0xa5a3a0,.338), base=new M(0x918880,.422),
 mesh=new M(0x676663,.464),black=new M(0x1b2024,.293), carpet=new M(0x7f736b,.0214),
 seat=new M(0x4d4541,.0214), reflect=new M(0x969799,.527), soft=new M(0xdfdacf,.917),
 tile=[0xbdb1a0,0xbeb3a3,0xc4b9aa,0xbaad9a,0xc3b7a7].map(n=>new M(n,.0214)),
 paints=[0x3177a1,0x74aeb8,0xd78c88,0xe9c149,0xd9c9ac,0x3b5158,0x302d5d,0x965377,0xb95249,0x87bfa4,0xc3e2e3,0x565d6a].map(n=>new M(n,.28));

function panels(a,b,tag){
 // The outline walks counter-clockwise. Profiles, mural relief and
 // the sill project from the negative side of a wall, into the passage.
 const f=bay(b,a),w=f.n,N=Math.max(1,Math.round(w/1.211));
 const h=z+2.761;
 // Construction partition with a small silver shoe and steel mesh
 // above the printed surface, following the March 2026 corridor views.
 f.box(-.008,-.019,z-.142,w+.008,.102,z+3.471,mesh);
 f.box(0,-.037,z-.027,w,.032,h,ivory);
 f.box(0,-.064,z-.014,w,.033,z+.141,base);
 f.box(0,-.067,z+.131,w,-.03,z+.155,aluminium);
 f.box(0,-.056,h,w,.028,h+.072,nickel);
 f.box(0,-.057,z+3.233,w,.031,z+3.317,nickel);
 for(let i=0;i<6;i++){
   const s=h+.091+i*.0721;
   f.front(0,w,-.023,s,s+.014,steel);
 }
 for(let j=0;j<=N*5;j++){
   const x=j*w/(N*5);
   f.front(x-.006,x+.005,-.028,h+.045,z+3.272,nickel);
 }
 for(let j=0;j<N;j++){
   const x=w*j/N,r=w*(j+1)/N,d=r-x,k=tag*29+j;
   const u=(x+r)/2;
   f.box(x-.011,-.043,h,x+.016,.001,z+3.38,nickel);
   f.box(x,-.048,z+.147,x+.004,-.029,h,grey);
   const m=paints[(Math.floor(k/5)+9)%12],pick=i=>paints[(i+k*7)%12];
   const yn=-.046,z0=z+.313;
   if(tag%2===1){
     const p=(s,t)=>f.p(x+d*s,yn,t);
     const corners=(l,t,r,h,m)=>quad(p(l,t),p(r,t),p(r,h),p(l,h),m);
     const low=z0+.54+Math.sin(k*.419)*.174;
     const high=z0+.54+Math.sin((k+1)*.419)*.174;
     quad(p(.008,z0),p(.992,z0),p(.992,high),p(.008,low),m);
     const base=z0+.876;
     corners(.049,base,.957,h-.145,pick(4));
     const n=k%3===0?4:3;
     for(let i=0;i<n;i++){
       const t=base+.075+i*(h-base-.288)/n;
       f.front(x+.11*d,r-.482*d,yn-.006,t,t+.16,pick(2));
       f.front(x+.568*d,r-.109*d,yn-.006,t,t+.16,i%2?ivory:pick(6));
     }
     if(k%7===3){
       const c=f.p(u,yn-.012,z0+1.487);
       for(let k=0;k<20;k++){
         const v0=a=>f.p(u+.39*d*Math.cos(a),yn-.013,z0+1.487+.39*d*Math.sin(a));
         tri(c,v0(k*TAU/20),v0((k+1)*TAU/20),pick(9));
       }
     }
   }else{
     // Irregular city sections behind an unbroken, illustrated rail.
     const a=z0+.224+(k*31%14)*.079;
     f.front(x+.009,r-.006,yn,z0,a,m);
     for(let i=0;i<2;i++){
       const l=x+(.039+.46*i)*d;
       const hi=a+.137+(k*(i?17:13)%12)*.066;
       f.front(l,l+.41*d,yn,a,hi,pick(5-i));
       for(let t=a+.071;t<hi-.111;t+=.168)f.front(l+.082*d,l+.301*d,yn-.004,t,t+.067,pick(10));
     }
     f.front(x+.001,r-.007,yn-.011,z0+.229,z0+.331,paints[3]);
     f.front(x+.001,r-.007,yn-.012,z0+.339,z0+.386,paints[5]);
   }
 }
}
function deck(){
 const L=postX(junctionY)-hbcWidth,E=westDoorX+.043;
 const pt=(x,y,u=0)=>v(x,y,hudsonAt(x,y)+u);
 const pave=(x,y,r,t,u,m)=>quad(pt(x,y,u),pt(r,y,u),pt(r,t,u),pt(x,t,u),m);
 for(let i=0;i<42;i++){
  const a=between([L,0],[E,0],i/42)[0],b=between([L,0],[E,0],(i+1)/42)[0];
  for(let j=0;j<7;j++){
   const y=edge+j*(junctionY-edge)/7,t=y+(junctionY-edge)/7;
   pave(a,y,b,t,-.009,seat);
   pave(a+.003,y+.003,b-.003,t-.003,0,i>23?tile[(i*13+j)%5]:carpet);
  }
 }
 const c=postX(edge),d=postX(liftWall);
 const shape=[[c+hbcWidth,edge],[c-hbcWidth,edge],[d-hbcWidth,liftWall],[d+hbcWidth,liftWall]];
 slab(shape,z-.163,z-.008,seat);
 for(let i=0;i<32;i++){
   const y=liftWall+(edge-liftWall)*i/32,t=y+(edge-liftWall)/32;
   const a=postX(y),b=postX(t);
   for(let j=0;j<4;j++){
     const l=(j-2)*hbcWidth*.5+.003,r=(j-1)*hbcWidth*.5-.003;
     quad(v(a+l,y+.003,z),v(a+r,y+.003,z),v(b+r,t-.003,z),v(b+l,t-.003,z),i>4?carpet:tile[(i+j)%5]);
   }
 }
 for(const x of [E-13.442,E-15.175]){
   B(x-.029,edge,z-.002,x+.041,junctionY,z+.004,nickel);
 }
 B(c-hbcWidth-.082,edge-.003,z+3.348,E+.021,junctionY+.011,z+3.458,ivory);
 slab(shape,z+3.348,z+3.458,ivory);
}
function baffles(){
 const c=(edge+junctionY)/2,l=postX(edge)-hbcWidth;
 for(let j=0;j<16;j++){
   const x=l+1.236+2.274*j;
   B(x-.034,edge,z+3.297,x+.043,junctionY,z+3.377,silver);
   for(let i=0;i<2;i++){
     const y=c-.897+i*1.783;
     B(x-.068,y-.609,z+3.237,x+.073,y+.603,z+3.317,steel);
     B(x-.051,y-.579,z+3.227,x+.044,y+.565,z+3.252,led);
   }
   if(j%2===1)emitter(v(x,c,z+2.913),5.319,5.514,0xfff2d8,3);
 }
 for(let j=0;j<12;j++){
   const y=edge-.927-j*2.148,x=postX(y);
   B(x-.213,y-.612,z+3.258,x+.223,y+.617,z+3.379,grey);
   B(x-.181,y-.574,z+3.236,x+.189,y+.585,z+3.267,soft);
   if(j%2===0)emitter(v(x,y,z+2.983),4.829,4.693,0xffe8c0,3);
 }
}
const silver=new M(0x9fa4a4,.48);
function lift(){
 const x=postX(liftWall),y=liftWall;
 // Only the closed landing doors are modelled. Travel to lower floors
 // cannot be confirmed from the former indoor paths or permit plan.
 B(x-1.437,y-.171,z-.14,x+1.396,y+.032,z+3.523,grey);
 for(const s of [-1,1]){
   B(x+s*.732-.086,y+.031,z-.047,x+s*.732+.084,y+.141,z+2.334,silver);
   B(x+s*.349-.341,y+.028,z+.015,x+s*.349+.341,y+.064,z+2.261,reflect);
   B(x+s*.633-.016,y+.052,z+.043,x+s*.633+.016,y+.073,z+2.227,nickel);
 }
 B(x-.833,y+.023,z+2.224,x+.835,y+.163,z+2.365,silver);
 B(x-.824,y+.031,z-.018,x+.819,y+.219,z+.013,nickel);
 B(x-.188,y+.032,z+2.541,x+.201,y+.092,z+2.692,black);
 span([x+.243,y+.099],[x-.234,y+.099],w=>type('2',w*.5,0,z+2.616,.066,.101,warm,1,.011));
 B(x-.994,y+.032,z+.889,x-.847,y+.099,z+1.29,nickel);
 for(let i=0;i<2;i++)tube(v(x-.919,y+.099,z+.974+i*.184),v(x-.919,y+.117,z+.974+i*.184),.032,i?black:soft,11);
}
export function hudsonGallery(){
 group('176 Yonge • westbound connection to the accessible lift lobby');
 const a=postX(junctionY),b=postX(edge),c=postX(liftWall);
 panels([westDoorX,junctionY],[a-hbcWidth,junctionY],1);
 panels([a-hbcWidth,junctionY],[c-hbcWidth,liftWall],2);
 panels([c+hbcWidth,liftWall],[b+hbcWidth,edge],3);
 panels([b+hbcWidth,edge],[westDoorX,edge],4);
 B(westDoorX-.109,-1465.943,z-.126,westDoorX+.075,edge+.014,z+3.466,grey);
 deck();baffles();lift();
}

