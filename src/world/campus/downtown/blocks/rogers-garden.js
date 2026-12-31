// Seventh-floor courtyard and herb beds in the business school.
// TMU’s 2025 article describes the larger Healing Garden as a proposal.
// Two circular beds, a sloping north edge, a gravel band and detached
// raised beds follow the orthophoto, university photographs and returns.
import {M,plate,rod,quad,pole,ink,iron,white,v} from '../geometry.js';
import {Tree} from '../../landscape/grove.js';
import {Spring,Linden} from '../../landscape/tree-sites.js';
import {room} from './glazier.js';
import {vision,clear,satin,door,led} from './parts.js';
import {garden,schoolXY} from './rogers-plan.js';
import {
 pt,box,paving,line,footprint,curtainBlack,slate,fin,parapet,brushed,
 g7,g8,g9,roof,concrete,ceiling,soffit,acid
} from './rogers-site.js';

const soil=new M(0x514133,.0216),chip=new M(0x94897b,.0217),
  rock=new M(0xc3b8a7,.0214),coping=new M(0x99958d,.0215),
  stone=new M(0xabaa9f,.0214),wood=new M(0xac7144,.0218),
  rust=new M(0xa55229,.34),blind=new M(0xc7bbb0,.141),
  shade=new M(0x445451,.436),floors=[g7,g8,g9,roof],
  leaves=[0x5f793c,0x466b31,0x74934b,0x709d42,0x3f622f].map(c=>new M(c,.114));
// Species and planted heights are visual approximations. The small west
// crown belongs to the recent aerial, the 2023 return is just the rim.
const beds=[[21.612,44.18,2.529,17.974,Spring,4.98,2.59],
            [49.861,36.684,2.234,17.715,Linden,7.225,3.501]];
export function gardenTrees(grove){
  for(const [u,d,r,z,m,h,w] of beds){
    let top=0,width=0;
    const a=grove.high[m];
    for(let j=0;j<a.length;j++){
      const p=a.at(j).p;
      top=Math.max(p.z,top);width=Math.max(width,Math.hypot(p.x,p.y));
    }
    grove.placements.push(new Tree(m,pt(u,d,z-.098),m===Spring?2.433:1.063,w/width,h/top,73,false));
  }
}
function roundBed(u,d,r,z){
 const [x,y]=schoolXY(u,d);
 pole(x,y,g7-.02,z-.139,r-.048,concrete,40);
 pole(x,y,z-.151,z-.045,r+.034,rock,40);
 pole(x,y,z-.045,z-.012,r-.193,soil,40);
 const at=(a,t,h)=>v(x+t*Math.cos(a),y+t*Math.sin(a),h);
 for(let i=0;i<32;i++){
   const a=i*Math.PI/16,b=a+Math.PI/16-.0066;
   quad(at(a,r-.196,z-.041),at(a,r+.031,z-.041),at(b,r+.031,z-.041),at(b,r-.196,z-.041),i%4?coping:stone);
   rod(at(a,r+.037,z-.142),at(a,r+.037,z-.048),.009,slate,4);
 }
}
function herbs(x,y,width,depth,g){
 const top=g7+.689;
 box(x,y,g7-.035,x+width,y+depth,top-.032,stone);
 box(x-.047,y-.042,top-.096,x+width+.047,y+depth+.042,top,coping);
 box(x+.167,y+.158,top-.011,x+width-.155,y+depth-.152,top+.015,soil);
 for(let b=y+.873;b<y+depth-.07;b+=.873)
   for(const a of [x,x+width])box(a-.048,b,top-.034,a+.047,b+.011,top+.005,slate);
 for(let i=0;i<g;i++){
   const a=x+.35+(i%3)*(width-.73)/2,b=y+.304+(depth-.66)*Math.floor(i/3)/Math.ceil(g/3);
   const h=top+.163+.023*((i*7+3)%11),t=i*2.417;
   rod(pt(a,b,top+.011),pt(a,b,h),.009,leaves[1],4);
   for(let j=0;j<6;j++){
     const c=t+j*2.399,dx=Math.cos(c),dy=Math.sin(c),q=h-.016*j;
     const p=pt(a,b,q),tip=pt(a+dx*.184,b+dy*.184,q+.051);
     const m=leaves[(i+2*j)%leaves.length];
     const l=pt(a+.092*dx+.059*dy,b+.092*dy-.059*dx,q+.074);
     const r=pt(a+.095*dx-.047*dy,b+.095*dy+.047*dx,q+.064);
     quad(p,r,tip,l,m);quad(l,tip,r,p,m);
   }
 }
}
function yard(){
 const floor=footprint(garden);
 plate([floor],g7-.018,chip);
 // Clip the paving to its own opening. Slab edges stop before the
 // planted strips and the irregular shadow line along the north wall.
 for(const [l,r,b,t,m] of [[13.14,19.48,39.2,53.85,rock],[19.53,30.96,39.44,51.59,stone],
    [31.032,36.74,38.86,51.63,rock],[37.21,43.04,35.612,51.719,stone],
    [43.09,55.501,31.945,50.835,rock],[58.842,64.96,34.812,53.317,stone]]){
   const n=Math.ceil((r-l)/2.14),k=Math.ceil((t-b)/2.15);
   for(let i=0;i<n;i++)for(let j=0;j<k;j++)
    paving(l+i*(r-l)/n+.009,b+j*(t-b)/k+.009,l+(i+1)*(r-l)/n-.011,b+(j+1)*(t-b)/k-.013,g7,m);
 }
 for(const b of beds)roundBed(...b);
 herbs(55.849,31.505,2.016,18.707,128);
 herbs(42.96,32.383,1.064,10.409,56);
 for(const [u,d,t] of [[36.892,37.519,51.73],[31.01,39.104,51.518],[58.584,31.117,50.844]]){
   box(u-.113,d,g7-.038,u+.118,t,g7+.076,stone);
   for(let y=d+.257;y<t-.028;y+=.257)paving(u-.09,y,u+.095,y+.011,g7+.08,iron);
 }
}

function classrooms(f,id,zone){
 const w=f.width;
 const stair=zone==='stair';
 const bays=Math.max(1,Math.round(w/(stair?1.76:1.502)));
 const pitch=w/bays;
 const steel=curtainBlack;
 for(let k=0;k<3;k++){
   const z=floors[k],t=floors[k+1];
   const sill=z+(k===0?.152:.392),head=t-.578;
   f.rail(-.045,w+.045,-.054,z===g7?.183:.147,z-.045,sill,parapet);
   f.rail(-.034,w+.034,-.047,.16,head,t-.061,brushed);
   f.box(-.021,.015,sill-.048,w+.025,.15,sill+.044,steel);
   f.box(-.013,.019,head-.053,w+.014,.153,head+.029,steel);
   f.box(-.035,.036,head-.717,w+.043,.167,head-.665,steel);
   for(let i=0;i<bays;i++){
     const a=i*pitch,b=a+pitch;
     const opaque=stair||(zone==='labs'&&i%4===0)||(k===0&&(id===24||id===16||id===21)&&i%5===2);
     if(opaque){
       f.wall(a,b,.083,sill,head,stair?slate:k===0?rust:acid);
       if(stair)for(let h=sill+.813;h<head;h+=.848)f.wall(a,b,.079,h,h+.018,shade);
       continue;
     }
     f.wall(a,b,.089,sill,head,k===0?clear:vision);
     if((zone==='rooms'||zone==='labs')&&k!==0){
       const e=((i+id*4+k*3)%7)*.245;
       if(e>.33){
         f.wall(a+.023,b-.026,.36,head-e,head-.039,blind);
         f.rail(a+.019,b-.021,.311,.383,head-e-.014,head-e+.027,satin);
       }
     }
   }
   for(let i=0;i<bays;i+=4){
     const a=i*pitch,b=Math.min(w,a+4*pitch);
     if(stair)continue;
     const deep=id<15?2.383:2.023;
     const corridor=zone==='corridor'&&k===2||k===0;
     room(f,a,b,.162,sill-.061,head+.113,deep,corridor?5:zone==='labs'?0:4,true);
     if(corridor){
       const x=(a+b)/2;
       f.wall(a,b,deep+.122,sill,head,id%4===0?wood:ceiling);
       if(b-a>1.2){
         f.rail(x-.426,x+.426,deep+.058,deep+.135,sill-.078,sill+2.475,wood);
         f.wall(x-.236,x-.061,deep+.049,sill+.851,sill+2.26,shade);
         f.box(a+.23,.715,head-.135,b-.124,.823,head-.071,led);
       }
     }
   }
 }
 for(let i=0;i<=bays;i++){
   const x=i*pitch;
   f.box(x-.032,.02,g7-.036,x+.032,.179,roof,steel);
   if(i===0||i===bays){
     f.box(x-.051,-.041,g7-.049,x+.05,.093,roof+.092,steel);
   }
 }
 // Facer, drip and interior return form a three-sided parapet.
 f.box(-.063,-.031,roof-.12,w+.069,.286,roof+.355,brushed);
 f.rail(-.043,w+.044,-.068,.319,roof+.344,roof+.425,parapet);
}
export function court(){
 yard();
 for(let i=0;i<garden.length;i++){
   const f=line(garden[i],garden[(i+1)%garden.length]);
   classrooms(f,i,i<16?'corridor':i===16?'labs':i>=18&&i<=20?'stair':'rooms');
 }
}
