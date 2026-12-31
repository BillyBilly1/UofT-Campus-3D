// Robert west, south of Willcocks. HCD Phase II, pp. 38–40, and the
// Harbord Village historical walk distinguish the Barton cottages from
// the infills at 98/102, the converted dairy and the Clements houses.
import { M,B,p,pole,rod,quad,place,wall,cut,v,guard,stroke,sign,pipe,tail,peak,band,rose,red,clay,slate,coal,cedar,
  white,cream,sage,pine,ox,oak,iron as black,blue,iron,stone,concrete,sand,yellow,plaster,brown,tar,
  roofRun,skylight,chimney,deck,boxVent } from './joinery.js';

const bark=new M(0x513d34,.0218),metal=new M(0x49494b,.387),green=new M(0x525e4c,.0218);
const cottages=new Set([138060,138978,138971,138979]);
export function bartonCap(P,site,roof) {
  if(!cottages.has(P.id))return false;
  // The western pitch starts at the inside edge of the street mansard.
  // Intersect the original cap with the head of the slate slope.
  const edge=-15.282,ring=[];
  let a=P.p.at(-1);
  for(const b of P.p){
    if((a.x<edge)!==(b.x<edge))ring.push(p(edge,a.y+(b.y-a.y)*(edge-a.x)/(b.x-a.x)));
    if(b.x<edge)ring.push(b.clone());
    a=b;
  }
  roof(ring,P.height,tar);
  return true;
}
function dormer(x,d,z,m,join) {
  const r=.654,t=z+1.656;
  wall(x-r,x+r,z,t,m,[v(x,.91,z+.081,t-.106,join,{split:z+.827,room:.98})],97,d);
  for(const s of [-1,1]){
    B(x+s*(r-.036),d,z,x+s*(r+.032),d+1.493,t,m);
    B(x+s*(r-.072),d-.053,z-.073,x+s*(r+.029),d+.062,t,m);
    stroke(x+s*.753,d-.124,t-.032,x,t+.421,.116,join,.244);
  }
  const a=p(x-.761,d-.093,t),b=p(x+.761,d-.093,t),c=p(x,d-.093,t+.434),q=p(0,1.629);
  quad(a,b,c,c,join);quad(a,c,c.add(q),a.add(q),slate);quad(c,b,b.add(q),c.add(q),slate);
  quad(a.add(q),c.add(q),b.add(q),b.add(q),join);
  B(x-r,d+1.412,z,x+r,d+1.52,t,m);
  band(x-.751,x+.751,z-.096,.103,join,d);
}
function porch(F,a,b,no,m,posts,h,n){
  F.m=m;
  const z=F.h;
  F.h=h;
  F.door(a,no,n,1.492,pine,posts,false,1.182);
  F.door(b,no+2,n,1.476,oak,posts,false,1.182);
  const w=F.w;
  B(.064,-.021,h-.274,w-.064,1.193,h,concrete);
  B(.048,-.107,h-.164,w-.048,1.282,h+.055,posts);
  for(const x of [.296,(a+b)*.5,w-.313]){
    B(x-.185,-1.348,.018,x+.186,-.982,1.354,m);
    B(x-.224,-1.384,1.338,x+.221,-.947,1.489,stone);
    pole(x,-1.164,1.475,h-.313,.105,posts,8);
    B(x-.162,-1.298,h-.448,x+.167,-1.018,h-.244,posts);
  }
  B(-.136,-1.614,h-.337,w+.136,.025,h-.182,posts);
  B(-.217,-1.701,h-.18,w+.212,.093,h-.091,slate);
  guard(.402,Math.max(.452,a-.811),-1.161,.671,.746,posts);
  guard(b+.788,w-.341,-1.157,.674,.753,posts);
  band(0,w,h-.061,.213,posts);
  F.finish();F.done=true;
  F.h=z;
}
function cottage(F){
  const {i,w,h,plan}=F;
  const a=plan.id===138060,b=plan.id===138978,c=plan.id===138971;
  const mat=a?rose:b?red:c?clay:brown;
  const cornice=a?cream:b?white:c?sage:green;
  const main=a||!b&&!c?9:b?7:6;
  const sill=a?3.484:b?3.74:c?3.977:4.088;
  if(i===main){
    if(a)porch(F,1.715,5.641,78,mat,cream,sill,4);
    else if(b)porch(F,1.627,5.336,82,mat,white,sill,3);
    else if(c)porch(F,1.758,5.451,86,mat,sage,sill,4);
    else porch(F,1.519,5.082,90,mat,green,sill,4);
    return;
  }
  if(i===(a?5:main-2)||i===main+2){
    F.h=sill;
    F.m=mat;
    F.fan(w/2,a?1.014:1.471,c?sage:cream,.921,sill-.714,.251);
    band(0,w,sill-.069,.218,cornice);
    return;
  }
  if(i===main-1||i===main+1){F.h=sill;F.m=mat;return}
  if(F.f.n.x<-.65&&w>2.97){
    if(w>5.662)tail(F,brown,[1.183,4.214],[1.311,4.278],w-1.082,.131);
    else tail(F,mat,[1.479],[.943],w-.811,.146);
  }else if(F.f.n.y>.8||F.f.n.y<-.8){
    // Only the portion east of the break line lies below the sloping
    // roof. Keep the west return (notably 82/84, edge 14) full height.
    const a=F.f.o.x,b=F.origin.x,edge=-15.282;
    if(Math.max(a,b)>edge){
      if(Math.min(a,b)<edge){
        const r=w*(edge-b)/(a-b),rear=a<edge?w:0;
        const l=Math.min(r,rear),u=Math.max(r,rear);
        quad(p(l,0,sill),p(u,0,sill),p(u,0,h),p(l,0,h),mat);
      }
      F.h=sill;
    }
    tail(F,mat);
  }else tail(F,mat);
}
function mansard(y,t,z,h,x,m,lights){
  const l=-15.282;
  quad(p(x,y,z),p(x,t,z),p(l,t,h),p(l,y,h),m);
  quad(p(x,y,z),p(l,y,z),p(l,t,z),p(x,t,z),cream);
  B(x-.029,y,z-.057,x+.113,t,z+.06,cream);
  B(l-.039,y,h-.062,l+.053,t,h+.053,metal);
  for(const a of [y,t]){
    const r=p(x,a,z),s=p(l,a,h);
    rod(r,s,.069,metal,6);
    quad(r,s,p(l,a,z),p(l,a,z),red);
    B(l-.031,a-.039,z,l+.032,a+.041,h-.016,red);
  }
  for(const [u,d,frame] of lights)place(p(x,u),p(0,1),()=>dormer(0,d,z+.136,frame,cream));
}
// 94 has a third-storey addition. It retains the double segment-head
// below the strongly projecting later storey.
function ninetyFour(F){
  const {i,w,h}=F;
  if(i===6){
    F.m=rose;
    F.door(1.313,94,4,1.62,oak,white,true,.824);
    F.fan(3.677,.748,cream);F.fan(4.966,.751,cream);
    F.win(3.098,2.427,4.349,6.221,white,{count:3,head:cream});
    F.win(3.014,1.512,6.831,8.481,white,{count:2});
    band(.162,w-.141,3.814,.46,green);
    for(const x of [.357,1.121,5.186,5.697])B(x-.071,-.313,4.061,x+.084,.173,8.798,white);
    peak(3.031,5.936,h,1.747,4.139,cream,plaster,slate,'vent');
  }else if(i===12)tail(F,brown,[1.027,2.779],[1.091],2.884);
  else tail(F,red);
}
function bungalow(F){
  const {i,w,h}=F;
  if(i===5){
    F.m=yellow;
    F.door(2.092,98,2,1.652,oak,white,false);
    F.win(5.664,4.187,.962,3.129,white,{count:3,split:2.639,head:concrete});
    B(.339,-.83,3.358,8.381,.112,3.563,white);
    B(.237,-.891,3.531,8.475,.14,3.654,metal);
    for(let k=0;k<7;k++)B(.424,-.049,3.954+k*.223,8.497,.091,4.029+k*.223,concrete);
    band(0,w,h-.218,.231,cream);
  }else if(i===11)tail(F,brown,[],[1.181,2.666],4.286);
  else if(i===6)tail(F,yellow,[],[2.335,6.51]);
  else tail(F,yellow);
}
function modern(F){
  const {i,w,h}=F;
  F.m=metal;
  if(F.plan.id===138980){
    B(0,-.092,h-.073,w,.082,h+.099,white);
    if(i===2||i===4)for(let s=.18;s<w-.159;s+=.294)B(s,-.045,8.064,s+.041,.061,h-.074,metal);
  }else if(i===6){
    F.door(1.062,102,2,1.539,oak,white,false);
    F.win(4.137,4.109,.316,3.177,black,{count:3,split:0,depth:.346});
    F.win(3.337,5.713,4.209,7.246,black,{count:4,split:0,depth:.437});
    for(const x of [.186,6.478])B(x-.143,-.329,3.883,x+.148,.074,7.817,white);
    for(const z of [3.783,7.612])B(.026,-.337,z,6.626,.027,z+.271,white);
    B(.013,-.228,3.43,6.648,.019,3.581,cedar);
    for(let k=0;k<6;k++)B(6.319+.068*k,-.069,.259,6.363+.068*k,.049,3.416,cedar);
  }else if(i===11){
    F.win(3.844,5.934,.468,3.064,black,{count:4,split:0});
    F.win(3.521,4.621,4.303,7.429,white,{count:3,split:0});
  }else if(i===2)F.win(5.523,3.241,5.016,6.129,black,{count:2,split:0});
}
function cottagesNorth(F){
  const {i,w,h}=F;
  if(i===3||i===7){
    const a=i===7;
    F.m=a?red:brown;
    const x=a?1.572:4.343;
    F.door(a?4.09:1.218,a?104:106,a?3:4,1.596,a?ox:pine,cream,'lattice',.966);
    F.fan(x,1.811,a?cream:white,.843,2.913,.221);
    F.upper(x,.986,white,3.716,5.746);
    F.upper(a?4.064:1.263,.864,cream,3.739,5.713);
    peak(x,a?3.126:3.241,h,a?2.038:2.109,4.361,cream,a?red:brown,slate,'plain');
  }else if(i===0||i===13)tail(F,red,[1.134,2.734],[1.159],2.833);
  else tail(F,brown);
}
export const bartonWalls=new Map([[138060,cottage],[138978,cottage],[138971,cottage],[138979,cottage],[138972,ninetyFour],
 [138974,bungalow],[138981,modern],[138980,modern],[137975,cottagesNorth]]);
export function bartonRoof(P){
  const z=P.height;
  switch(P.id){
    case 138060:
      mansard(-146.367,-135.16,3.484,z,-11.624,coal,[[-144.056,.471,cream],[-141.692,.539,white],[-139.218,.465,pine],[-136.814,.486,cream]]);
      chimney(-20.012,-140.336,z,z+1.081,brown);
      break;
    case 138978:
      mansard(-133.068,-120.347,3.74,z,-11.107,slate,[[-131.324,.408,white],[-128.331,.552,white],[-125.263,.429,green],[-122.241,.497,green]]);
      skylight(-19.027,-127.061,z);break;
    case 138971:
      mansard(-118.226,-105.694,3.977,z,-11.261,coal,[[-116.184,.45,cream],[-113.174,.489,cream],[-110.406,.465,pine],[-107.327,.416,pine]]);
      chimney(-17.946,-112.04,z,z+1.226);break;
    case 138979:
      mansard(-104.216,-92.066,4.088,z,-11.61,slate,[[-102.433,.428,sage],[-99.638,.403,white],[-96.634,.411,white],[-93.807,.447,sage]]);
      skylight(-21.424,-97.262,z);break;
    case 138972:
      roofRun(-12.067,-16.361,-20.026,-91.261,-85.718,z,1.678,slate);
      chimney(-18.415,-90.411,z,z+1.853);break;
    case 138974:
      skylight(-19.631,-78.297,z,2.423,1.297);boxVent(-24.631,-79.506,z);break;
    case 138981:
      deck(-23.674,-73.934,6.126,1.321,z,cedar);
      skylight(-14.891,-68.46,z,1.624,1.175);break;
    case 138980:
      for(let j=0;j<5;j++)B(-25.916+j*1.799,-72.269,z+.008,-25.896+j*1.799,-67.473,z+.037,metal);
      skylight(-20.474,-69.371,z,1.763,1.497);break;
    case 137975:
      roofRun(-11.741,-16.491,-23.911,-64.528,-53.213,z,1.876,coal);chimney(-16.874,-58.649,z,z+2.401);break;
  }
}
