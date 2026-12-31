import {serviceCourt,urbanEatery}from './urban-eatery.js';
import {levelTwo}from './north-lower-retail.js';
import {endLoop} from './north-retail.js';
import {
 M,v,B,quad,tri,pole,tube,bay,group,slab,plate,strip,curtain,sides,near,span,type,emitter,
 white,brass,steel,aluminium,nickel,gasket,led,warm,grout,concrete,guard,
}from './construction.js';
import {
 northRuns,northVoids,food,foodOculus,foodHall,lowerEnvelope,junctionL1,junctionL2,transferL1,transferL2,
}from './north-links.js';
import {lower,basement}from './eaton-plan.js';
import {subwaySign}from './dundas-entry.js';
const sidewalk=new M(0xc5bcad,.0214),ceramic=new M(0xd6cdbf,.0214),plaster=new M(0xe1dace,.0215),
 marble=new M(0xd8d1c1,.0214),sand=new M(0xc0a182,.0214),slate=new M(0x797877,.0214),
 terra=new M(0x967d6a,.0215),bone=new M(0xd7ccbb,.0216),ivory=new M(0xe8e2d5,.288),
 bright=new M(0xfff1ce,1.272),dark=new M(0x232322,.369),grey=new M(0x575450,.441),
 inox=new M(0xb7b4aa,.513),champagne=new M(0xb09e84,.459),lacquer=new M(0xa98962,.493),
 lead=new M(0x8b8b87,.533),glow=new M(0xffe0a4,1.436),rubber=new M(0x272522,.357),
 shade=new M(0x494d51,.41),yellow=new M(0xf5c326,.611),glass=new M(0x83948f,-8.29),
 tinted=new M(0x438183,-7.705),wine=new M(0x611e21,.432),mirror=new M(0x95abae,-7.781);
function lowerSlabs(){
 group('Eaton Centre • L2 station, L1 and Urban Eatery floor plates');
 slab(lowerEnvelope,lower-.406,lower,ceramic,champagne,plaster,northVoids.slice(2,4));
 slab(lowerEnvelope,basement-.356,basement,marble,lead,ivory,[...northVoids.slice(4),foodOculus]);
 slab(foodHall,food-.351,food,sidewalk,slate,concrete);
 // A second corridor beneath the Yonge entrance is bounded by retained
 // walls on the leased side of the concourse. No wall through the station.
 for(const [p,z,h,open]of [[junctionL2,lower,-.425,[18,19,38,43]],
  [junctionL1,basement,lower-.397,[0,17]],[foodHall,food,basement-.349,[]]]){
   sides(p,(a,b,j)=>{
     if(open.includes(j))return;
     const f=bay(a,b);
     if(p===junctionL2&&j===0||p===junctionL2&&j===42){
       // Cream granite and single recessed expansion joint in the long
       // north passage. The intermediate joint is the handover to TMU.
       f.box(.001,.011,z,f.n,.064,h,bone);
       f.box(.002,-.006,z,f.n,.033,z+.151,slate);
       f.box(.004,-.009,z+2.732,f.n,.044,z+2.804,champagne);
       for(let k=0;k<35;k++){
         const t=f.n*k/35;
         f.box(t+.001,-.002,z+.142,t+.009,.037,z+2.745,lead);
       }
     }
     if(p===junctionL2&&levelTwo(j,a,b,z,h))return;
     if(p===foodHall&&serviceCourt(j,a,b))return;
     curtain(b,a,z-.017,h+.014,plaster);
   });
 }
 for(let i=0;i<28;i++){
   const x=1458.443+i*2.962;
   B(x-.137,-1014.302,-1.149,x+2.826,-1009.429,-.993,ivory);
   const y=-1012.14+(x-1458.443)*.0058;
   B(x+.385,y-.267,-1.179,x+1.812,y+.262,-1.129,lead);
   B(x+.428,y-.195,-1.191,x+1.773,y+.193,-1.143,bright);
   if(i%3===1)emitter(v(x+.991,y,-1.563),4.11,4.36,0xffe3b8,4);
 }
}
function link(i){
 const [a,b,w,n,lo,hi,s]=northRuns[i],f=bay(a,b),r=w*.5,L=f.n;
 const mechanical=i===1||i===3||i===4||i===5;
 const tread=mechanical?shade:ceramic,lip=mechanical?yellow:inox;
 for(let j=0;j<n;j++){
   const x=L*j/n,u=L*(j+1)/n,z=lo+(hi-lo)*(j+1)/n;
   f.box(x+.0003,-r+.064,z-.302,u+.0005,r-.064,z,tread);
   f.box(x,-r+.051,z-.045,x+.025,r-.054,z+.008,lip);
   if(!mechanical){
     f.box(x+.034,-r+.068,z-.003,x+.049,r-.068,z+.004,slate);
     f.front(x+.019,u+.002,-r+.071,z-.193,z-.024,sand);
   }else{
     const k=i===4?15:11;
     for(let j=1;j<k;j++){
       const d=(w-.159)*(j/k)-r+.081;
       f.box(x+.036,d-.002,z-.004,u-.021,d+.004,z+.006,inox);
     }
   }
 }
 const line=[a,b],low=[lo,hi],levels=d=>low.map(z=>z+d);
 strip(line,r-.017,.016-r,levels(-.528),levels(-.105),lead,grey,ivory);
 for(const k of [-1,1]){
   const side=k*r,d=side-.056*k;
   const p=(x,z)=>f.p(x,d,z);
   const band=(c,half,h,t,m)=>strip(line,c+half,c-half,levels(h),levels(t),m);
   band(d,.052,-.404,.244,mechanical?inox:slate);
   band(d,.036,.215,.267,mechanical?dark:champagne);
   if(mechanical){
     band(d,.019,.238,.981,glass);
     band(d,.049,.922,.978,lead);
     band(d,.058,.965,1.031,rubber);
     for(const [x,z,sgn]of [[0,lo,-1],[L,hi,1]]){
       endLoop(f,d,k,x,z,sgn,rubber,.615);
       f.box(x-.086,d-.046,z+.238,x+.143,d+.052,z+.381,steel);
     }
     for(const a of [.048,.948]){
        const x=a*L,z=lo+(hi-lo)*a;
        f.box(x-.189,d-.059,z+.213,x+.181,d+.063,z+.265,glow);
     }
   }else{
     const count=Math.ceil(L/1.574);
     for(let j=0;j<=count;j++){
       const x=L*j/count,z=lo+(hi-lo)*j/count;
       tube(p(x,z+.166),p(x,z+.986),.029,inox,8);
     }
     tube(p(0,lo+.947),p(L,hi+.947),.041,inox,9);
     tube(p(0,lo+.604),p(L,hi+.604),.024,champagne,7);
   }
 }
 // Each aperture has a real upper rim and two returns. Terminate the
 // railing at the landing so the centre of the escalator stays open.
 const [c,d,e,g]=northVoids[i];
 for(const [u,t]of [[d,c],[c,g],[g,e]]){
   const side=bay(u,t),n=side.n;
   side.box(0,-.027,hi-.034,n,.031,hi+.071,lead);
   side.front(0,n,-.006,hi+.06,hi+.984,glass);
   side.front(n,0,.006,hi+.06,hi+.984,glass);
   side.box(-.026,-.034,hi+.955,n+.026,.034,hi+1.012,inox);
   pole(...u,hi-.009,hi+1.017,.038,inox,9);
   const k=Math.ceil(n/1.646);
   for(let h=0;h<k;h++){
     const x=n*h/k;
     side.box(x-.014,-.029,hi+.018,x+.014,.027,hi+.997,aluminium);
   }
 }
 for(const [x,z]of [[0,lo],[L,hi]]){
   const a=x===0?-.44:x,b=x===0?x:x+.44;
   f.box(a,-r+.044,z-.046,b,r-.044,z+.009,lead);
   for(let j=0;j<4;j++)f.box(a+.063+.093*j,-r+.091,z+.006,a+.077+.093*j,r-.09,z+.014,steel);
 }
}
function oculus(){
 group('Urban Eatery • light well to Level 1 and eight-sided chrome reveal');
 const z=basement;
 sides(foodOculus,(a,b,j)=>{
   const f=bay(a,b),n=f.n;
   const k=Math.ceil(n/1.302);
   f.box(.001,-.154,z-.162,n,.035,z+.023,champagne);
   for(let i=0;i<k;i++){
     const x=n*i/k,u=n*(i+1)/k;
     f.front(x+.017,u-.015,.006,z+.028,z+1.029,glass);
     f.front(u-.016,x+.016,.017,z+.028,z+1.03,glass);
     f.box(x-.012,-.023,z+.015,x+.018,.029,z+1.061,inox);
   }
   f.box(.004,-.044,z+1.013,n,.053,z+1.071,brass);
   f.box(.001,-.116,z-.325,n,.044,z-.102,white);
   f.box(.003,-.058,z-.347,n,.04,z-.318,glow);
 });
}
export function northStairs(){
 lowerSlabs();
 for(const [i,caption]of [
  'Dundas public steps from TMU concourse',
  'Dundas north escalator beside H&M',
  'Dundas parallel steps from level 1',
  'Dundas lower escalator, stainless stringers',
  'South descent to the Urban Eatery',
  'North ascent from the Urban Eatery',
 ].entries()){group('Eaton Centre • '+caption);link(i)}
 oculus();
 urbanEatery();
}

