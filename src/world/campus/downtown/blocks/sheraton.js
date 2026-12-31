// 123 Queen Street W · Sheraton Centre Toronto. The two tower datums,
// serrated floor edges and open motor court come from 2649@50H_SOUTH_3#60.
// Queen Street sequence 184 at 745,751,757,762,767 s. North and roof
// geometry read against the 2023 City Hall view and 2025 municipal aerial.
import { v,M,group,plate,sides,frame,basis,rod,pole,quad,two,B,steel,zinc,iron,ink,white,emitter } from '../geometry.js';
import { Tree } from '../../landscape/grove.js';
import { Elm,Oak,Birch,Sugar,Whip } from '../../landscape/tree-sites.js';
import { habit } from '../../landscape/trees.js';
import { clear,vision,safety,ivory,satin,ceramic,led,wire,door,light,louvre,fan,pipeRoute } from './parts.js';
import { TAU,carved,disk } from '../architecture/tracery.js';
import { raised } from '../architecture/sign.js';
import { gradeRings,richmond,plantWing,deckRing,crown,spandrels } from './sheraton-cut.js';
import { portalX,portalY,garageRows,garageLines,posts,bridgeLanding,approach } from './sheraton-plan.js';

const ash=new M(0x9a9083,.0214),beige=new M(0xb0a89d,.0214),raw=new M(0x948a7e,.0214),
  ridge=new M(0x968d83,.0214),putty=new M(0xbfb4a3,.0214),cream=new M(0xcfc6b9,.0214),
  sand=new M(0x7a7369,.0214),flint=new M(0x776d65,.0216),smoke=new M(0x3f4447,.368),
  black=new M(0x201e21,.406),copper=new M(0x704935,.406),bronze=new M(0x362b27,.388),
  steelblue=new M(0x364557,.327),jade=new M(0x416468,.334),shell=new M(0xd3d0bc,.282),
  blind=new M(0xbbb9aa,.23),drape=new M(0x8b8b89,.33),teal=new M(0x567273,.336),
  gold=new M(0xd4ab6e,.372),amber=new M(0xe2cb91,.737),
  zincRoof=new M(0x868580,.221),whiteRoof=new M(0xc0baac,.255),felt=new M(0x555550,.271),
  pine=new M(0x43513a,.302),boxwood=new M(0x566044,.295),turf=new M(0x6b783e,.219),
  soil=new M(0x685442,.221),earth=new M(0x907354,.0216),maroon=new M(0x963b2d,.271),
  water=new M(0x4797a8,.49),aqua=new M(0xadceca,.211),stripe=new M(0xe0d8ca,.189),
  pad=new M(0x575353,.0214),plank=new M(0x926647,.233),shopRed=new M(0x692929,.243);
const base=.179,top=134+base,deck=14.3+base;
const E=(q,i)=>frame(q[i],q[(i+1)%q.length]);
const north=(x,y)=>basis(x,y,-1,0);
const beam=(a,b,r,m)=>rod(a,b,r,m,6);

function textured(f,l,r,d,z,t,material=beige,pitch=.119){
  // Bush-hammered vertical board form. Only directly visible returns have
  // this spacing. The upper guest-room sills are smooth precast.
  f.wall(l,r,d,z,t,material);
  const n=Math.floor((r-l)/pitch);
  for(let j=0;j<n;j++){
    const u=l+(j+.5)*(r-l)/n;
    if(j%5!==4)f.wall(u-.009,u+.009,d-.006,z,t,j%7===2?putty:ridge);
    else f.rail(u-.012,u+.012,d-.014,d+.005,z+.014,t-.008,raw);
  }
  for(let h=z+2.438;h<t-.1;h+=2.438)f.wall(l,r,d-.016,h-.012,h+.012,flint);
}
function sheets(f,l,r,d,z,t){
  f.wall(l,r,d+.023,z,t,sand);
  const n=Math.max(1,Math.round((r-l)/2.418)),rows=Math.ceil((t-z)/1.581);
  for(let i=0;i<n;i++)for(let j=0;j<rows;j++){
    const a=l+(r-l)*i/n,b=l+(r-l)*(i+1)/n,low=z+j*(t-z)/rows,h=z+(j+1)*(t-z)/rows;
    f.rail(a+.008,b-.008,d,d+.027,low+.009,h-.009,(j+i)%4===3?cream:putty);
    for(let u=a+.173;u<b-.09;u+=.738){
      for(const v of [low+.164,h-.154]){
        rod(f.p(u,d-.008,v),f.p(u,d-.018,v),.016,sand,6);
      }
    }
  }
}
function vestibule(f){
  const z=approach,mid=0,r=1.759,D=11.683,h=z+3.223;
  for(const [a,b] of [[-5.621,-1.752],[1.752,5.621]]){
    f.box(a,D-.106,z,b,D+.053,z+.135,black);
    const x=a<0?-3.156:3.156;
    f.wall(a,x-1.023,D,z,h,clear);f.wall(x+1.023,b,D,z,h,clear);
    f.wall(x-1.023,x+1.023,D,z+2.741,h,clear);
    door(f,x-1.014,x+1.014,D-.102,z,2.747,bronze,'push');
    f.box(x-1.052,D-.19,2.928,x+1.052,D-.052,3.042,black);
    for(const s of two)f.rail(x+s*1.039-.038,x+s*1.039+.038,D-.208,D+.012,z,h,black);
  }
  f.wall(-5.619,5.619,D,h,6.578,clear);
  for(const a of [-5.579,-3.771,-1.768,1.768,3.771,5.579])f.box(a-.03,D-.052,h,a+.03,D+.079,6.572,black);
  for(let i=0;i<36;i++){
    const a=i*TAU/36,b=a+TAU/36;
    const P=(q,h0,r0=r)=>f.p(mid+r0*Math.cos(q),D+r0*Math.sin(q),h0);
    if(i%18<5||i%18>12){
      quad(P(a,z+.081),P(b,z+.081),P(b,h-.147),P(a,h-.147),clear);
      if(i%3===0)beam(P(a,z),P(a,h),.041,bronze);
      beam(P(a,z+.079),P(b,z+.079),.058,black);
    }
    quad(P(a,h-.202),P(b,h-.202),P(b,h+.039),P(a,h+.039),black);
    beam(P(a,h-.03),P(b,h-.03),.024,copper);
    quad(P(a,h+.033),P(b,h+.033),P(b,h+.033,.022),P(a,h+.033,.022),bronze);
    quad(P(b,h-.201),P(a,h-.201),P(a,h-.201,.022),P(b,h-.201,.022),bronze);
  }
  for(let j=0;j<4;j++){
    const a=.417+j*Math.PI/2;
    const p=(q,h)=>f.p(q*Math.cos(a),D+q*Math.sin(a),h);
    quad(p(.058,z+.085),p(r-.064,z+.085),p(r-.064,h-.224),p(.058,h-.224),clear);
    for(const z0 of [z+.123,z+1.011,h-.262])beam(p(0,z0),p(r-.074,z0),.038,bronze);
    beam(p(r-.072,z+.051),p(r-.072,h-.207),.051,bronze);
  }
  beam(f.p(0,D,z),f.p(0,D,h),.092,black);
  // Interior directly behind the glass. Keep a view through its second
  // set of doors towards the green service court.
  f.cap(-5.61,5.61,D,23.723,z-.009,cream);
  f.cap(5.62,-5.62,D,23.731,5.576,ivory);
  f.wall(-5.627,5.627,23.702,.199,5.654,jade);
  for(const x of [-4,-1.84,1.84,4])f.box(x-.129,13.101,z,x+.129,13.688,5.76,bronze);
  for(const s of two){
    f.box(s*4.019-.745,15.018,z,s*4.019+.756,18.47,.806,raw);
    for(let j=0;j<9;j++){
      const p=f.p(s*4.019+Math.cos(j*2.164)*.47,15.377+j*.333,.743);
      rod(p,p.add(v(Math.sin(j*1.4)*.327,Math.cos(j*.747)*.396,1+j%3*.36)),.104,pine,6,.011);
    }
  }
  for(const a of [14.283,16.48,18.731,20.911,23.261]){
    light(f,-4.272,4.273,a,5.51);
    for(let j=-4;j<5;j++)f.box(j*1.087-.022,a-.041,5.39,j*1.087+.021,a+.04,5.57,bronze);
  }
  // The interior is inferred. A second glazed screen and a staffed-desk
  // sized counter return give scale and depth without inventing a tenant.
  for(const sign of two){
    const a=sign<0?-5.605:1.57,b=sign<0?-1.57:5.605;
    f.wall(a,b,16.011,z,3.863,clear);
    f.box(a,15.782,3.861,b,16.08,4.204,plank);
    for(let i=0;i<=4;i++){
      const x=a+i*(b-a)/4;
      f.box(x-.028,15.911,z,x+.035,16.062,3.876,bronze);
    }
    f.box(a+.182,19.297,z,b-.214,20.217,1.288,plank);
    f.box(a+.116,19.212,1.279,b-.144,20.269,1.364,ceramic);
    for(let i=0;i<20;i++){
      const u=a+.227+.174*i;
      f.box(u,19.243,z+.112,u+.029,19.302,1.276,copper);
    }
    for(let j=0;j<3;j++){
      const d=16.532+j*2.239;
      f.box(sign*5.61-.113,d,z,sign*5.61+.113,d+2.211,5.633,j%2?plank:sand);
    }
  }
  door(f,-1.57,1.57,16.018,z,2.81,bronze,'push');
  f.wall(-1.57,1.57,16.016,z+2.805,3.861,clear);
  f.box(-1.579,15.777,3.851,1.579,16.107,4.209,plank);
  for(let j=-7;j<=7;j++){
    const a=j*.721;
    f.box(a-.027,23.593,.257,a+.029,23.71,5.641,bronze);
    f.box(a-.31,23.421,.178,a+.31,23.578,.469,sand);
  }
  for(const [u,r,h] of [[-2.559,.272,3.541],[.012,.479,3.288],[2.487,.258,3.623]]){
    const c=f.p(u,18.095,0);
    pole(c.x,c.y,h+.181,5.602,.017,black,7);
    pole(c.x,c.y,h,h+.226,r,copper,20);
    pole(c.x,c.y,h-.013,h+.001,r*.89,led,20);
  }
}
function portal(){
  const f=north(portalX,portalY+11.788),z=approach,w=5.627;
  f.box(-w,-1.13,.115,w,12.707,z-.016,pad);
  for(let j=0;j<27;j++){
    const x=-w+j*(2*w/27),step=(2*w/27);
    for(let k=0;k<12;k++){
      const d=Math.max(-1.121,-1.118+k*1.247-(j%3)*.397);
      f.cap(x+.006,x+step-.006,d,Math.min(12.67,d+(k?1.234:1.234-(j%3)*.397)),z,(k+2*j)%9===2?ridge:flint);
    }
  }
  f.cap(-3.394,3.394,8.617,12.153,z+.009,beige);
  for(const s of two){
    const a=f.p(s*w,0,0),b=f.p(s*w,11.838,0);
    const g=frame(...(s<0?[[a.x,a.y],[b.x,b.y]]:[[b.x,b.y],[a.x,a.y]]));
    sheets(g,0,g.width,0,.145,6.572);
    if(s>0){
      g.box(1.558,-.041,.205,3.211,.011,2.632,smoke);
      for(let j=0;j<2;j++){
        const u=1.594+.791*j;
        g.rail(u,u+.771,-.062,-.039,.233,2.58,zinc);
        g.rail(u+.103,u+.653,-.071,-.058,1.363,2.261,smoke);
        g.wall(u+.139,u+.621,-.077,1.412,2.217,jade);
        const x=j?u+.072:u+.694;
        g.box(x-.03,-.123,.991,x+.03,-.057,1.191,black);
        g.box(x-.026,-.15,1.13,x+.026,-.081,1.164,steel);
        g.box(x-.025,-.161,1.127,x+.025,-.129,1.49,satin);
      }
      louvre(g,.156,11.247,-.109,3.388,6.31,.127,bronze);
    }
  }
  for(const x of posts){
    const u=portalX-x;
    const p=f.p(u,-.018,z);
    pole(p.x,p.y,z-.064,z+.879,.079,steel,10);
    for(const t of [.761,.863])pole(p.x,p.y,z+t,z+t+.023,.081,satin,10);
  }
  const cantilever=(u,d,h)=>f.p(u,d+.478*(u/5.462)**2,h);
  for(let j=0;j<22;j++){
    const l=-5.44+j*.49455,r=l+.49455;
    const a=cantilever(l,4.259,3.797),b=cantilever(r,4.259,3.797);
    quad(a,b,cantilever(r,4.259,4.406),cantilever(l,4.259,4.406),black);
    quad(a,f.p(l,11.918,3.797),f.p(r,11.918,3.797),b,bronze);
    quad(cantilever(l,4.259,4.404),cantilever(r,4.259,4.404),f.p(r,11.918,4.404),f.p(l,11.918,4.404),black);
  }
  for(let j=0;j<7;j++){
    const d=4.932+j*.948;
    for(let k=-2;k<=2;k++){
      const u=k*1.911;
      f.box(u-.856,d,3.772,u+.856,d+.501,3.809,k===0?ivory:blind);
    }
  }
  for(const x of [-4.649,-2.473,2.452,4.691]){
    const p=f.p(x,5.159,3.69);
    pole(p.x,p.y,3.568,3.821,.089,ceramic,12);
    pole(p.x,p.y,3.538,3.603,.073,ink,10);
  }
  f.box(-2.941,4.362,4.397,2.945,4.494,4.464,black);
  raised(f,'SHERATON',0,4.339,4.445,5.526,.614,satin,'medium',.11);
  for(const u of [-5.516,5.515]){
    f.box(u-.097,4.728,3.796,u+.097,11.864,4.417,black);
    f.box(u-.067,4.866,4.181,u+.069,5.121,6.588,bronze);
  }
  for(const d of [1.381,3.491,5.681,7.919,10.323])f.box(-w,d,6.137,w,d+.153,6.579,bronze);
  emitter(f.p(0,7.584,3.674),7.2,26,0xffe0bc);
  vestibule(f);

  // The glazed bow is carried above the sidewalk. Its bronze fins are
  // more tightly spaced towards both solid returns than at the lettering.
  const center=portalX-.937;
  const face=(u,h,o=0)=>v(center-u,-1456.312-.0147*u*u+o,h);
  // The north edge bows across the pedestrian bridge before the inner
  // pair of doors. Cut both the glazing and each fin at the bridge opening.
  const edge0=center-1198.543,edge1=center-1195.232;
  const knots=Array.from({length:59},(_,i)=>-11.997*Math.cos(Math.PI*i/58));
  knots.push(edge0,edge1);
  knots.sort((a,b)=>a-b);
  const head=bridgeLanding+2.537,sill=bridgeLanding-.121;
  for(let i=1;i<knots.length;i++){
    const a=knots[i-1],b=knots[i];
    const opening=a>=edge0&&b<=edge1;
    const parts=opening?[[5.068,sill],[head,11.362]]:[[5.068,11.362]];
    for(const [lo,hi] of parts)
      quad(face(a,lo),face(b,lo),face(b,hi),face(a,hi),clear);
    if(opening){
      const A=face(a,0),B=face(b,0);
      const edge=frame([A.x,A.y],[B.x,B.y]);
      edge.rail(0,edge.width,-.202,.225,head,head+.114,bronze);
      edge.rail(0,edge.width,-.109,.173,sill-.094,sill,bronze);
    }
    for(const h of [4.915,10.979]){
      quad(face(a,h,.114),face(b,h,.114),face(b,h+.228,.114),face(a,h+.228,.114),black);
      const upper=h<7?h:h+.227;
      quad(face(a,upper,.115),face(a,upper,-4.077),face(b,upper,-4.077),face(b,upper,.115),bronze);
    }
    if(a< -2.86||a>2.86||i%2===0){
      const c=face(a,0),u=face(a+.145,0),g=frame([c.x,c.y],[u.x,u.y]);
      const within=a>edge0&&a<edge1;
      for(const [lo,hi] of within?[[4.986,sill],[head,11.171]]:[[4.986,11.171]]){
        g.box(-.042,-.25,lo,.042,.109,hi,bronze);
        g.wall(-.038,.029,-.254,lo+.025,hi-.043,smoke);
      }
    }
  }
  const logo=north(center,-1455.886);
  logo.box(-2.834,-.08,6.468,2.834,.058,7.606,black);
  for(const x of [-2.687,-1.482,0,1.482,2.687])
    logo.box(x-.049,-.029,6.452,x+.038,.946,7.541,bronze);
  raised(logo,'SHERATON',0,-.123,6.714,5.331,.6,ivory,'medium',.056);
  const h=8.711;
  carved(logo,disk(0,h,.813,48),-.019,.247,black);
  raised(logo,'S',0,-.109,h-.346,.571,.699,satin,'serif',.101);
  for(let j=0;j<36;j++){
    const a=TAU*j/36;
    const p=(s,t)=>[s*Math.cos(a+t),h+s*Math.sin(a+t)];
    carved(logo,[p(.61,.022),p(.674,.018),p(.815,.125),p(.747,.141)],-.081,.008,ivory);
  }
  B(1199.67,-1456.96,.177,1199.89,-1456.717,5.117,bronze);
  f.box(-5.624,1.193,11.069,5.633,3.763,11.28,black);
  f.wall(-5.63,5.621,1.682,11.111,deck,vision);
  for(let j=0;j<7;j++)f.box(-5.634+j*1.876,1.622,11.092,-5.58+j*1.876,1.939,deck,bronze);
  f.box(-5.63,1.613,12.262,5.621,1.712,12.362,bronze);
  f.box(-5.63,1.542,deck-.077,5.621,3.094,deck+.112,satin);
}

function ground() {
  const z=.137,t=6.4+base;
  const main=gradeRings[0];
  for(let i=0;i<main.length;i++){
    const f=E(main,i),w=f.width;
    if(i>=1&&i<=5)continue;
    if(i===0||i===6||i===24||i===25){
      // Loading wall, vehicle court and the long Richmond frontage.
      const n=Math.max(1,Math.round(w/(i===24?6.241:5.733)));
      for(let k=0;k<n;k++){
        const l=k*w/n,r=(k+1)*w/n,x=(l+r)*.5;
        const glass=i===0||i===6||i===24&&k<7;
        if(glass){
          f.wall(l,r,2.371,z,t,k%3===1?bronze:teal);
          f.cap(r,l,0,2.426,t-.008,putty);
          f.cap(l,r,0,2.426,.189,ash);
          f.rail(l,r,-.043,.02,4.272,t,ridge);
          if(k===1||k===5){
            door(f,x-1.217,x+1.217,.047,z,2.966,bronze);
            f.wall(l,x-1.222,.019,z,3.088,clear);
            f.wall(x+1.222,r,.019,z,3.088,clear);
            f.wall(l,r,.019,3.085,4.271,clear);
          }else f.wall(l,r,0,z,4.271,clear);
          for(let j=0;j<4;j++)f.rail(l+j*(r-l)/4-.03,l+j*(r-l)/4+.03,-.075,.086,z,4.269,black);
          light(f,l+.247,r-.414,1.576,t-.135);
        }else if(i===24&&k>=9&&k!==12){
          f.wall(l,r,.004,.074,t,raw);
          f.rail(l+.489,r-.508,-.073,.027,.118,4.236,smoke);
          for(let j=0;j<30;j++)f.rail(l+.491,r-.512,-.089,-.066,.227+j*.131,.248+j*.131,steel);
          for(let j=0;j<5;j++)f.wall(l+.616+j*.917,l+1.339+j*.917,-.096,2.228,2.485,jade);
          light(f,x-.931,x+.971,-.172,4.508);
        }else textured(f,l,r,.012,z,t);
        f.rail(l-.066,l+.168,-.129,.11,z,t,ash);
        f.rail(l,r,-.157,.106,t-.337,t,beige);
      }
    }else{
      if(w>2.833)textured(f,0,w,0,.04,t,ash);
      else f.wall(0,w,0,.04,t,raw);
      if(w>7)louvre(f,1.741,w-1.532,-.11,3.762,5.414,.151,wire);
    }
  }
  for(let i=1;i<gradeRings.length;i++){
    const q=gradeRings[i],h=q[0][1]>-1477?7.994:t;
    sides([q],.082,h,raw);
    plate([q],h,beige);
    for(let j=0;j<q.length;j++){
      const f=E(q,j);
      if(f.width<.38)continue;
      f.rail(.019,f.width-.016,-.019,.014,.116,.571,sand);
      if(f.width>1.196)textured(f,0,f.width,-.002,.579,h-.043,ash,.115);
      if(f.width>4.531){
        f.box(.181,-.031,.117,2.456,.117,2.806,black);
        for(let k=0;k<2;k++){
          const u=.227+k*1.108;
          f.box(u,-.071,.143,u+1.073,-.028,2.74,steel);
          f.box(u+.018,-.083,.176,u+1.05,-.064,.448,wire);
          const hand=k?u+.096:u+.963;
          f.box(hand-.037,-.099,.917,hand+.037,-.068,1.298,bronze);
          for(const z of [.961,1.259])
            rod(f.p(hand,-.098,z),f.p(hand,-.181,z),.019,satin,8);
          rod(f.p(hand,-.18,.927),f.p(hand,-.18,1.292),.021,satin,8);
          for(const h of [.389,1.416,2.483]){
            const x=k?u+1.067:u+.008;
            f.box(x-.018,-.088,h,x+.019,-.043,h+.116,wire);
          }
          louvre(f,u+.132,u+.957,-.159,1.868,2.455,.058,wire);
        }
        f.box(.142,-.284,2.801,2.467,.026,2.918,ash);
        light(f,.96,1.742,-.176,2.76);
      }
    }
  }
  // Pump and service undercroft below the large west pool terrace.
  const a=6.4+base;
  for(const y of garageRows){
    for(const x of garageLines){
      const mid=y+(x-1126)*.006;
      B(x-.214,mid-.206,.13,x+.209,mid+.218,a+.128,ash);
      for(let j=0;j<4;j++){
        const h=.533+j*.289;
        B(x-.229,mid-.219,h,x+.221,mid+.227,h+.106,j%2?black:gold);
      }
    }
    B(1122.02,y-.298,a-.485,1169.44,y+.302,a-.021,beige);
    for(const u of [1131,1141,1151,1161])B(u-.87,y-.05,a-.574,u+.885,y+.047,a-.489,led);
  }
  for(let j=0;j<8;j++){
    const y=-1481.1-4.91*j;
    for(const x of [1131.073,1151.31])B(x,y-2.322,.197,x+.112,y+1.841,.205,cream);
  }
  for(const [x,y] of [[1128,-1504],[1144,-1487],[1161,-1514]])
    emitter(v(x,y,5.894),11,47,0xffd396);
}
function bridge(){
  const f=north(1196.89,-1458.243),z=bridgeLanding;
  f.box(-1.55,-.007,6.966,1.522,2.297,z-.017,ash);
  f.cap(-1.55,1.522,-.001,2.306,z,beige);
  for(const s of two){
    const x=1.459*s;
    f.box(x-.092,.003,z-.029,x+.09,2.274,z+1.105,beige);
    f.box(x-.101,0,z+1.101,x+.099,2.275,z+1.139,cream);
    f.box(s*1.349-.079,2.099,z,s*1.349+.079,2.482,10.917,black);
  }
  f.wall(-1.265,1.265,3.329,z,11.057,jade);
  f.wall(-1.299,1.299,2.103,z+2.434,11.128,clear);
  door(f,-1.279,1.279,2.115,z,2.469,bronze,'push');
  f.box(-1.409,1.46,z+2.529,1.443,2.453,z+2.704,bronze);
  light(f,-1.007,1.015,1.726,z+2.42);
}
function queen() {
  // Recessed dark shopfronts on the tower side. The bridge runs into its
  // own elevated door; the ground floor remains open across its width.
  const f=E(gradeRings[0],5),w=f.width;
  const mullions=[0,8.227,16.456,24.686,32.915,41.143,w];
  for(let i=0;i<6;i++){
    const a=mullions[i],b=mullions[i+1],x=(a+b)*.5;
    f.wall(a,b,3.977,.14,7.996,i===1?teal:i===2?jade:smoke);
    f.cap(b,a,.046,4.065,7.971,bronze);
    f.cap(a,b,-.016,4.031,.188,pad);
    f.wall(a,b,.013,.134,3.177,clear);
    f.wall(a,b,.016,4.261,7.993,vision);
    f.rail(a,b,-.142,.039,3.168,4.264,raw);
    f.rail(a,b,-.038,.026,.113,.511,sand);
    for(let j=0;j<6;j++){
      const u=a+j*(b-a)/6;
      f.box(u-.033,-.068,.158,u+.032,.137,3.195,bronze);
      f.box(u-.038,-.035,4.237,u+.038,.087,7.972,black);
      if((j===1||j===3||j===4)&&i<4)f.wall(u+.091,.96*(b-a)/6+u,.173,.967,2.937,i%2?jade:drape);
    }
    if(i>=4){
      f.box(a+.674,1.173,1.018,b-.423,1.581,1.84,copper);
      for(let j=0;j<7;j++)f.box(a+.77+j*.87,1.087,1.836,a+1.356+j*.87,1.723,2.066,bronze);
    }
    light(f,x-.173,x+.221,-.71,7.462);
  }
  const g=E(gradeRings[0],1);
  const support=[1221.23,1230.88,1240.53,1250.18,1259.83,1269.48,1279.13,1288.78];
  // Glazed daylight strip tips outwards below the concrete eaves.
  for(const x of support){
    const u=(1293.806-x)/.999974;
    g.box(u-.256,-1.158,.143,u+.259,.227,10.729,ash);
    textured(g,u-.246,u+.247,-1.162,.493,10.67,beige,.079);
    g.rail(u-.271,u+.268,-1.168,-.012,.165,.471,raw);
  }
  const ticks=[0,5.027,14.676,24.327,33.976,43.625,53.276,62.927,72.578,g.width];
  for(let k=0;k<ticks.length-1;k++){
    const l=ticks[k],r=ticks[k+1],x=(l+r)*.5;
    if(k<2){
      textured(g,l,r,0,.131,10.693,ash);
      if(k===0)louvre(g,l+.88,r-.78,-.119,.88,3.277,.121,wire);
    }else{
      g.wall(l,r,4.02,.117,6.711,k>6?bronze:teal);
      g.wall(l,r,.053,.188,4.289,clear);
      const border=k>5?bronze:smoke;
      for(let j=0;j<=7;j++){
        const a=l+j*(r-l)/7;
        g.box(a-.027,-.047,.192,a+.027,.108,4.291,border);
      }
      g.cap(l,r,0,4.198,.176,pad);
      g.cap(r,l,0,4.192,4.451,sand);
      g.rail(l,r,-.085,.059,.139,.418,raw);
      g.rail(l,r,-.139,.052,3.897,5.209,k>=6?bronze:smoke);
      g.rail(l,r,-.075,.02,3.28,3.358,black);
      if(k===4||k===5||k===8){
        door(g,x-1.262,x+1.262,-.052,.219,3.072,bronze);
        g.box(x-1.297,-.126,3.273,x+1.287,.077,3.437,wire);
      }
      if(k===7||k===8){
        // The last shop is 1.55 m narrower. Keep all four display cases
        // behind its west jamb and the doors clear down to the threshold.
        const gap=k===8?2.983:2.802, inner=(r-l-gap)*.5-.155;
        for(let j=0;j<4;j++){
          const span=inner*.5, left=(j<2?l+.139:x+gap*.5)+(j%2)*span;
          g.box(left+.034,.562,.193,left+span-.056,.884,1.071,plank);
          for(let t=0;t<7;t++){
            const a=left+.072+t*(span-.15)/7;
            g.box(a,.591,1.07,a+(span-.15)*.101,.794,1.24+.169*((t+j)%3),[ceramic,shopRed,bronze,teal][(t+2*j)%4]);
          }
        }
      }else{
        for(let j=0;j<4;j++){
          const u=l+.199+j*(r-l)/4;
          g.wall(u,u+(r-l)/4-.373,.223,1.064,3.072,k===2?jade:teal);
        }
      }
      light(g,l+.703,r-.832,1.103,4.241);
      textured(g,l,r,-.23,5.194,8.499,beige,.112);
      for(let i=0;i<7;i++){
        const a=l+(r-l)*i/7,b=l+(r-l)*(i+1)/7;
        const p=(u,s)=>g.p(u,-.256-s*.915,8.487+s*2.226);
        quad(p(a,0),p(b,0),p(b,1),p(a,1),vision);
        beam(p(a,0),p(a,1),.042,bronze);
      }
      g.wall(l,r,.319,8.467,10.74,bronze);
    }
    textured(g,l,r,-1.172,10.674,deck,beige,.139);
    g.rail(l,r,-1.214,.162,10.521,10.695,raw);
    g.box(l,-1.248,deck-.018,r,.21,deck+.186,putty);
  }
  // A storefront actually visible in frame 751, independent of the long
  // list of vendors registered at 123 Queen West beneath the complex.
  raised(g,'THE POLAR BEAR',66.916,-.201,4.376,5.359,.342,ivory,'medium',.071);
  raised(g,'CANADIANA',70.938,-.191,4.427,2.296,.243,ivory,'medium',.054);
}
function plinth(){
  ground();queen();portal();bridge();
  plate([deckRing],deck,zincRoof);
  plate([deckRing],6.566,ash,true);
  for(let i=0;i<deckRing.length;i++){
    const g=E(deckRing,i),w=g.width;
    // The north glazed shop strip and the serrated hotel wall are drawn
    // individually above. Keep all other measured returns, particularly
    // the 45.7 m plant wall between the garage and its louvred head.
    if(i===8||i>=15&&i<=50)continue;
    if(i>=9&&i<=14){
      // Opaque interior lining behind the curved display. Its underside
      // clears both the entrance soffit and the adjoining loading route.
      g.wall(0,w,.018,6.562,11.201,smoke);
      textured(g,0,w,.032,11.183,deck,beige,.136);
      g.cap(w,0,-.071,1.194,11.214,raw);
      continue;
    }
    if(w<1.89)g.wall(0,w,.007,6.546,deck,beige);
    else{
      textured(g,0,w,.002,6.567,deck,beige,.167);
      g.rail(0,w,-.079,.107,deck-.04,deck+.343,raw);
      g.rail(0,w,-.132,.154,deck+.336,deck+.401,putty);
      if(w>16){
        const n=Math.floor(w/4);
        for(let k=0;k<n;k++){
          const l=k*w/n;
          g.rail(l+.018,l+.124,-.083,.102,6.555,deck,raw);
          if((k%3!==2&&i>4)||i===3)louvre(g,l+.479,l+w/n-.544,-.078,8.647,10.354,.139,wire);
        }
      }
    }
  }
  // Closed core supports under the 43-storey slab. No through-face in the
  // aperture of the link bridge or at the accessible hotel vestibule.
  for(let i=0;i<4;i++){
    const g=E(crown,i),w=g.width;
    if(i===0||i===2){
      for(let j=0;j<9;j++){
        const l=1.37+j*8.229,r=l+8.229;
        if(i===2&&j===0){
          g.wall(l,r,1.34,10.794,15.348,beige);
          g.wall(l,4.821,1.37,8.031,10.801,bronze);
          g.wall(4.847,7.918,1.374,10.533,11.216,bronze);
          g.wall(7.931,r,1.375,8.026,10.802,bronze);
        }else{
          g.wall(l,r,1.246,8.073,10.782,vision);
          g.wall(l,r,2.32,8.068,10.786,steelblue);
          for(let n=1;n<5;n++)g.rail(l+n*1.622,l+n*1.622+.045,1.196,1.266,8.057,10.832,black);
        }
        textured(g,l,r,.785,10.738,15.358,ash,.114);
        g.cap(r,l,.733,1.381,10.73,raw);
      }
      g.cap(w,0,0,2.91,7.939,bronze);
      g.rail(0,1.378,.739,1.378,7.901,15.356,beige);
      g.rail(w-1.731,w,.772,1.377,7.911,15.369,beige);
    }else{
      textured(g,1.973,w-1.998,.01,7.847,15.383,ash,.141);
    }
  }
}


// A 7.315 m guest-room module, two suites per structural bay. Tall
// mechanical glass, intermediate windows and crown have different returns.
function rooms(f,a,b,d,z,h,k,j,back,panes){
  const low=z+.014,top=h-.021;
  const tint=back?bronze:steelblue;
  f.wall(a,b,d,low,top,vision);
  for(const y of [low,top-.046])f.rail(a,b,d-.031,d+.111,y,y+.047,black);
  for(let n=0;n<panes.length;n++){
    const x=a+(b-a)*panes[n],side=panes[n]===.5;
    f.rail(x-(side?.093:.024),x+(side?.093:.024),d-(side?.067:.043),d+.071,low,top,side?tint:black);
  }
  const m=(a+b)*.5;
  for(let index=0;index<2;index++){
    const l=index?m:a,r=index?b:m;
    const i=(j*117+k*31+index*43+(back?3:0));
    const q=(Math.sin(i*2.341)+Math.cos(i*7.331))*.5;
    const depth=d+1.691;
    f.wall(l,r,depth,low-.063,top+.049,i%5?steelblue:smoke);
    f.cap(l,r,d+.021,depth+.015,low+.001,bronze);
    f.cap(r,l,d+.018,depth+.015,top-.012,beige);
    const partial=q<-.34, left=partial?.48:Math.max(.049,q*.57);
    for(const [u,v] of [[l,l+left*(r-l)],[r-(partial?.535:.078+.19*Math.max(.1,-q))*(r-l),r]]){
      const depth1=d+.211;
      f.wall(u,v,depth1,low,top,q>-.62?blind:drape);
      if(v-u>.56)for(let w=u+.192;w<v-.04;w+=.21)
        f.wall(w,w+.018,depth1-.006,low,top,drape);
    }
    if(q>-.08)f.box(l+.36,d+1.014,low,r-.113,d+1.507,low+.219,cream);
    if(i%17===4||i%19===1)light(f,l+.21,r-.24,d+1.238,top-.129,amber);
  }
  f.box(m-.067,d+.038,low,m+.061,d+1.783,top,tint);
}
function tower(){
  const z=15.171+base;
  for(const j of [0,2]){
    const f=E(crown,j),w=f.width;
    f.cap(0,w,.163,2.34,z,ash);
    f.cap(w,0,.056,2.34,125.684,ash);
    // The piles project 1.36 m at grade. At the recessed windows their
    // continuation remains 0.78 m outboard of the glass.
    const columns=Array.from({length:8},(_,k)=>1.061+8.229*(k+1));
    for(const x of columns){
      f.rail(x-.457,x+.457,.008,1.563,7.953,125.702,beige);
      for(let h=11.429;h<125;h+=5.298)f.wall(x-.448,x+.448,.003,h,h+.019,raw);
      if(j===0&&x>20){
        f.box(x-.456,.024,.162,x+.458,1.364,8.036,raw);
        f.rail(x-.449,x+.451,.003,.042,.142,.577,sand);
      }
    }
    for(let b=0;b<9;b++){
      const a=b===0?1.23:columns[b-1]+.457;
      const r=b===8?w-1.226:columns[b]-.457;
      for(let k=0;k<spandrels.length;k++){
        const s=spandrels[k]+base,h=s+(k===3?1.079:1.08),
          top=k<40?spandrels[k+1]+base:125.5+base;
        f.rail(a,r,.279,1.389,s,h,k%11===0?raw:ash);
        f.rail(a,r,.259,.353,h-.041,h+.017,putty);
        if(k===0){
          f.wall(a,r,1.142,s-1.211,s,vision);
          f.wall(a,r,3.049,s-1.231,s,smoke);
          for(let u=a+.129;u<r;u+=1.333)f.rail(u-.031,u+.031,1.072,1.222,s-1.226,s,black);
        }
        if(k===40){
          f.wall(a,r,.756,h,top,vision);
          f.wall(a,r,2.321,h-.06,top,steelblue);
          for(let n=0;n<=9;n++){
            const u=a+(r-a)*n/9;
            f.rail(u-.03,u+.024,.699,.833,h,top,black);
          }
        }else rooms(f,a,r,.783,h,top,k,b,j===0,[0,.116,.274,.438,.5,.562,.727,.88,1]);
      }
    }
    for(const [x,s] of [[0,1],[w,-1]]){
      f.rail(Math.min(x,x+1.232*s),Math.max(x,x+1.232*s),2.149,2.61,7.924,125.678,beige);
      const u=x+1.235*s;
      f.box(u-.094,.271,7.901,u+.086,2.273,125.719,ash);
    }
    // Seams in the deep overhanging, windowless concrete crown.
    textured(f,0,w,0,125.677,top,beige,.237);
    for(let i=0;i<27;i++){
      const a=i*w/27;
      f.wall(a,a+.024,-.022,125.699,top,sand);
    }
    f.rail(0,w,-.133,.108,top-.134,top+.149,cream);
  }
  for(const i of [1,3]){
    const g=E(crown,i),w=g.width;
    for(const [z,t,offset] of [[7.968,125.689,2.193],[125.683,top,0]]){
      textured(g,offset,w-offset,.006,z,t,beige,.236);
      for(let a=offset+.192;a<w-offset-.086;a+=1.547)g.wall(a,a+.019,-.026,z,t,flint);
      for(let h=z+5.297;h<t;h+=5.297)g.wall(offset,w-offset,-.021,h-.008,h+.008,flint);
      if(offset){
        for(const s of two){
          const x=s<0?offset:w-offset;
          g.box(x-.013,-.048,z,x+.033,1.471,t,beige);
          const y=s<0?-.018:w+.02;
          quad(g.p(x,0,t),g.p(y,0,t),g.p(y,.006,t-2.878),g.p(x,.005,t-3.612),beige);
        }
      }
    }
    g.rail(0,w,-.135,.137,top-.112,top+.142,putty);
  }
  plate([crown],125.664,ash,true);
  plate([crown],top,whiteRoof);
  const f=E(crown,0);
  for(const y of [.417,19.241])f.box(.022,y-.115,top,77.091,y+.112,top+.447,cream);
  for(const x of [.464,76.686])f.box(x-.122,.213,top,x+.117,19.474,top+.444,cream);
  for(let i=1;i<23;i++){
    const u=i*3.293;
    f.cap(u,u+.029,.551,18.987,top+.007,beige);
  }
  f.box(4.313,.816,top,24.517,17.785,top+.313,steel);
  f.cap(4.545,24.304,1.034,17.57,top+.327,smoke);
  for(const [x,y,r] of [[8.027,14.886,1.374],[11.003,14.872,1.343],[14.006,14.85,1.374],[16.969,14.831,1.348],[8.111,4.371,1.767],[14.008,4.331,1.789]]){
    const p=f.p(x,y,top+.311);
    f.box(x-r-.272,y-r-.303,top+.334,x+r+.251,y+r+.213,top+1.961,beige);
    fan(p.x,p.y,top+1.951,r);
    for(const d of [x-.491,x+.493])pipeRoute([f.p(d,y,top+.81),f.p(d,10.223,top+.813),f.p(22.648,10.223+(d%1)*.72,top+.91)],.146,satin,9);
  }
  f.box(7.231,7.571,top+.143,19.787,11.518,top+1.448,steel);
  for(let j=0;j<11;j++)louvre(f,7.313+j*1.129,8.346+j*1.129,7.478,top+.621,top+1.326,.119,wire);
  for(const [x,y,w,d] of [[36.878,6.06,1.732,9.246],[50.681,11.326,3.052,3.607],[56.299,11.251,3.106,3.67],[69.762,2.501,2.001,2.117]]){
    f.box(x,y,top,x+w,y+d,top+.417,zinc);
    f.box(x-.11,y-.142,top+.391,x+w+.115,y+d+.111,top+.618,cream);
  }
  for(const [x,y,h] of [[10.639,2.333,8.535],[26.437,8.723,4.043],[35.477,9.164,9.311],[58.77,16.823,4.75],[69.882,6.31,2.695]]){
    f.box(x-.502,y-.684,top,x+.51,y+.681,top+.356,ash);
    rod(f.p(x,y,top),f.p(x,y,top+h),.087,wire,10,.028);
    for(const d of [-.961,1.004])beam(f.p(x+2.536*d,y+.956*d,top+.015),f.p(x,y,top+h*.61),.012,steel);
    for(let t=1.112;t<h;t+=2.127)beam(f.p(x-.463,y,top+t),f.p(x+.46,y,top+t),.023,zinc);
  }
}
function southTower(){
  const floor=44+base;
  for(let i=0;i<4;i++){
    const f=E(richmond,i),w=f.width;
    if(i===0||i===2){
      textured(f,0,w,.018,deck,floor,raw,.173);
      for(let a=1.18;a<w;a+=1.848)f.rail(a-.016,a+.016,-.038,.041,deck,floor,beige);
    }else{
      const count=24;
      for(let j=0;j<count;j++){
        const a=j*w/count,b=(j+1)*w/count;
        f.rail(a,a+.427,-.083,.396,j%2===0?deck:21.245,36.739,beige);
        if(j%2===0){
          const r=a+2*w/count;
          for(let k=0;k<2;k++){
            const z=deck+3.483*k;
            f.rail(a+.427,r,.044,.201,z,z+.978,raw);
            rooms(f,a+.427,r,.29,z+.978,z+3.493,k+7,j,i===1,[0,.104,.2,.345,.5,.655,.79,.93,1]);
          }
        }
        for(let k=0;k<6;k++){
          const s=21.445+k*2.549;
          f.rail(a+.427,b,.053,.469,s,s+.317,cream);
          rooms(f,a+.427,b,.281,s+.32,s+2.547,k,j,i===1,[0,.25,.5,.75,1]);
        }
      }
      textured(f,0,w,-.093,36.738,floor,raw,.173);
      if(i===3){
        f.box(.49*w,-2.487,36.919,.655*w,.042,41.921,black);
        for(let j=0;j<14;j++){
          const u=w*(.49+.165*j/14);
          f.rail(u+.036,u+w*.165/14-.024,-2.552,-2.402,37.268,41.487,steelblue);
          f.rail(u,u+.031,-2.611,-2.389,37.117,41.663,black);
        }
        f.box(.489*w,-2.618,39.028,.657*w,-2.516,39.169,bronze);
      }
    }
    f.rail(0,w,-.17,.409,floor-.157,floor+.416,beige);
    f.rail(0,w,-.213,.452,floor+.394,floor+.491,cream);
  }
  plate([richmond],floor,whiteRoof);
  const g=E(richmond,1);
  // Stadium-shaped jogging track on the west half of the Richmond wing.
  for(const [r,m] of [[8.548,maroon],[7.651,stripe],[7.621,maroon],[6.788,stripe],[6.748,zincRoof]]){
    const z=floor+.186-r*.012;
    g.cap(12.578,38.416,9.373-r,9.373+r,z,m);
    for(const x of [12.578,38.416]){
      const pts=[];
      for(let k=0;k<=28;k++){
        const a=(k/28+(x<20?.5:1.5))*Math.PI;
        const p=g.p(x+r*Math.cos(a),9.373+r*Math.sin(a),z);
        pts.push([p.x,p.y]);
      }
      plate([pts],z,m);
    }
  }
  for(const [x,y,w,d,h] of [[21.557,2.862,6.593,4.227,3.032],[26.745,5.649,7.241,3.615,2.614],
    [15.752,9.116,8.639,4.426,2.514],[38.163,10.719,1.983,2.773,.996],
    [47.934,4.681,2.652,3.58,1.612],[68.242,6.015,3.473,2.941,1.816],
    [83.31,15.681,3.417,2.039,.891],[91.815,5.816,4.293,3.902,1.975]]){
    g.box(x,y,floor,x+w,y+d,floor+h,ash);
    g.box(x-.126,y-.118,floor+h-.091,x+w+.14,y+d+.133,floor+h+.122,cream);
    louvre(g,x+.371,x+w-.367,y-.121,floor+.218,floor+h-.236,.134,steel);
  }
  for(const [x,y] of [[22.3,4.73],[28.3,8.729],[57.162,9.279],[73.237,13.177],[87.76,6.721]]){
    const p=g.p(x,y,floor+.01);
    pole(p.x,p.y,floor,floor+2.717,.116,steel,9);
    pole(p.x,p.y,floor+2.721,floor+2.784,.218,wire,9);
  }
  for(const [a,b] of [[48,66.2],[71.28,89.52]]){
    for(const d of [2.26,13.481])pipeRoute([g.p(a,d,floor+.207),g.p(b,d,floor+.207),g.p(b,d-1.251,floor+.204)],.083,steel,7);
  }
}


const garden=[
  [1216.828,-1477.21,7.3,2.47],[1215.81,-1483.51,8.971,2.623],[1221.42,-1486.57,10.86,3.325],
  [1229.17,-1480.897,11.29,4.277],[1234.54,-1478.456,7.231,3.091],[1241.312,-1479.523,8.293,3.316],
  [1247.974,-1477.5,10.698,4.322],[1255.014,-1480.37,12.233,3.816],[1265.36,-1478.191,10.876,3.539],
  [1271.486,-1478.821,9.821,4.679],[1279.913,-1477.897,10.364,3.352],[1286.314,-1478.728,9.215,3.463],
  [1290.413,-1484.343,11.55,2.842],[1289.432,-1490.377,10.546,3.115],[1286.75,-1498.937,6.264,2.651],
  [1278.565,-1497.218,7.983,3.971],[1273.442,-1491.031,8.035,3.113],[1262.124,-1493.282,7.39,2.822],
  [1243.124,-1493.131,11.128,4.419],[1234.642,-1490.921,7.431,3.317],[1223.374,-1497.17,8.133,3.629]
];
export function hotelTrees(grove){
  for(const [i,[x,y,h,r]] of garden.entries()){
    const tree=[Birch,Elm,Sugar,Oak,Whip][i%5];
    grove.placements.push(new Tree(tree,v(x,y,deck+.497),1.415+i*2.4,r/habit[tree].reach,h/habit[tree].height,46));
  }
}
function roof(){
  const f=basis(0,0,1,0),z=deck;
  // West low service building and stairs.
  plate([plantWing],19.9+base,whiteRoof);
  for(let i=0;i<plantWing.length;i++){
    const g=E(plantWing,i);
    textured(g,0,g.width,0,z-.012,19.9+base,beige,.155);
    g.box(-.04,-.116,20.071,g.width+.07,.137,20.417,putty);
    if(g.width>20){
      for(let j=0;j<8;j++)louvre(g,2.117+5.17*j,5.427+5.17*j,-.137,15.843,18.386,.137,wire);
    }
  }
  for(const x of [1123.115,1133.512])f.box(x,-1518.717,20.08,x+.227,-1479.611,20.307,ash);
  for(const y of [-1483.127,-1504.693,-1517.493]){
    f.box(1126.746,y-.835,20.039,1130.518,y+1.59,20.697,ash);
    f.box(1126.592,y-1.047,20.62,1130.653,y+1.748,20.741,satin);
  }
  // Roof terrace. The part below the pavilion is a continuation of the
  // pool, separated from the open rectangle by the sliding glazing.
  const pool=[1145.114,1165.215,-1509.276,-1495.535];
  const [l,r,b,t]=pool;
  f.cap(1135.722,1194.812,-1522.318,-1476.772,z+.034,cream);
  f.box(l-.64,b-.658,z,r+.298,t+.657,z+.17,putty);
  f.cap(l,r,b,t,z+.181,water);
  for(let k=0;k<5;k++){
    const y=b+1.419+k*2.724;
    f.cap(l+.733,r-.477,y-.06,y+.064,z+.19,teal);
    for(const x of [l+1.142,r-1.264])f.cap(x-.076,x+.072,y-.689,y+.686,z+.192,teal);
  }
  for(const y of [b,t]){
    f.box(l-.354,y-.11,z+.019,r+.043,y+.122,z+.208,aqua);
    for(let x=l+.348;x<r-.36;x+=.363)f.cap(x,x+.008,y-.115,y+.12,z+.214,satin);
  }
  f.box(l-.847,b-.371,z,l,t+.31,z+.267,ivory);
  for(const y of [b+.689,t-.704]){
    for(const e of [-.271,.271]){
      const p=(u,h)=>f.p(l+u,y+e,z+h);
      const q=[p(-.573,.232),p(-.596,.951),p(-.512,1.059),p(-.321,1.111),p(.026,1.086),p(.151,.931),p(.168,.154)];
      for(let j=1;j<q.length;j++)rod(q[j-1],q[j],.032,satin,8);
    }
  }
  f.box(1160.971,-1517.498,z+.071,1181.563,-1516.416,z+5.725,ash);
  f.box(1160.975,-1490.458,z+.114,1181.64,-1489.551,z+5.707,beige);
  for(const x of [1160.974,1181.371]){
    f.box(x,-1516.487,z+.173,x+.077,-1490.331,z+5.341,clear);
    for(let i=0;i<15;i++){
      const y=-1516.479+i*1.858;
      f.box(x-.052,y,z+.128,x+.151,y+.104,z+5.615,bronze);
    }
  }
  f.box(1160.777,-1517.774,z+5.231,1181.798,-1489.38,z+5.72,raw);
  f.cap(1161.159,1181.442,-1517.453,-1489.831,z+5.733,zincRoof);
  for(let j=0;j<5;j++)for(const x of [1167.171,1170.152]){
    const y=-1496.606-j*2.719;
    f.box(x,y,z+5.712,x+1.842,y+1.744,z+5.97,satin);
    f.cap(x+.148,x+1.703,y+.167,y+1.59,z+5.991,jade);
  }
  const chaise=(x,y,angle)=>{
    const h=basis(x,y,Math.cos(angle),Math.sin(angle));
    h.box(-.925,-.332,z+.37,.428,.334,z+.436,ivory);
    for(const u of [-.754,.265])h.box(u,-.281,z+.044,u+.059,.287,z+.366,zinc);
    quad(h.p(.419,-.332,z+.433),h.p(.871,-.338,z+.909),h.p(.871,.328,z+.909),h.p(.419,.329,z+.433),shell);
    for(const side of two)beam(h.p(.329,side*.298,z+.347),h.p(.893,side*.298,z+.901),.019,wire);
  };
  for(let i=0;i<12;i++){
    chaise(1141.384,-1509.628+1.386*i,Math.PI);
    if(i<9)chaise(1146.297+1.517*i,-1513.713,-Math.PI*.5);
  }
  for(let i=0;i<10;i++)for(let j=0;j<3;j++)chaise(1147.832+1.298*i,-1486.581+j*2.503,.5*Math.PI);
  for(let i=0;i<5;i++){
    const x=1145.717+3.282*i,y=-1490.175;
    pole(x,y,z+.016,z+.971,.094,bronze,7);
    pole(x,y,z+.942,z+1.025,.636,bronze,12);
    for(let j=0;j<4;j++){
      const a=TAU*j/4,u=x+Math.cos(a)*.998,v0=y+Math.sin(a)*.998;
      pole(u,v0,z+.085,z+.473,.058,bronze,7);
      pole(u,v0,z+.471,z+.526,.384,raw,8);
    }
  }
  for(const [x,y,u,v0] of [[1136.017,-1519.282,1138.494,-1479.712],[1136.926,-1522.116,1194.37,-1519.728],
    [1137.407,-1479.244,1144.142,-1476.901],[1179.747,-1488.626,1182.287,-1478.058],[1182.11,-1479.294,1193.029,-1477.215]]){
    f.box(x,y,z+.014,u,v0,z+.817,ash);
    f.box(x+.096,y+.127,z+.818,u-.14,v0-.109,z+1.432,pine);
    const n=Math.floor(Math.max(v0-y,u-x)/1.079);
    for(let i=0;i<n;i++){
      const X=u-x>v0-y?x+(i+.499)*(u-x)/n:.5*(x+u);
      const Y=u-x<v0-y?y+(i+.481)*(v0-y)/n:.5*(y+v0);
      pole(X,Y,z+1.193,z+1.514+.148*Math.sin(i),.659,boxwood,7,.531);
    }
  }
  // Two ventilating enclosures and the raised service screen.
  for(const [x,y,w,d,h] of [[1162.537,-1488.776,7.762,10.772,3.811],[1192.826,-1499.771,14.234,15.221,2.019],
    [1207.315,-1473.507,17.437,9.918,2.716]]){
    f.box(x,y,z,x+w,y+d,z+h,raw);
    f.box(x-.172,y-.077,z+h-.053,x+w+.115,y+d+.137,z+h+.284,ash);
    for(let i=0;i<Math.floor(w/1.4);i++){
      const u=x+.317+1.346*i;
      for(let j=0;j<Math.floor(d/1.356);j++){
        const a=y+.183+1.321*j;
        f.cap(u,u+1.209,a,a+1.177,z+h+.296,smoke);
        for(let t=0;t<4;t++)f.box(u+.068,a+.142+t*.26,z+h+.292,u+1.122,a+.176+t*.26,z+h+.362,zinc);
      }
    }
  }
  f.box(1204.112,-1502.76,z,1293.155,-1473.76,z+.207,raw);
  for(const [x,y,u,v0] of [[1210.516,-1501.462,1291.084,-1474.749],[1239.739,-1478.837,1246.726,-1474.884]]){
    f.cap(x,u,y,v0,z+.223,turf);
  }
  for(const [x,y,u,v0] of [[1210.141,-1490.468,1288.142,-1487.246],[1250.177,-1502.562,1254.27,-1473.961],
    [1224.374,-1500.318,1226.227,-1474.132],[1238.042,-1492.339,1260.482,-1482.131],[1276.053,-1499.773,1278.138,-1476.338]]){
    f.cap(x,u,y,v0,z+.251,earth);
    for(let a=x+.766;a<u;a+=.795)f.cap(a,a+.014,y,v0,z+.257,beige);
    for(let a=y+.76;a<v0;a+=.795)f.cap(x,u,a,a+.012,z+.26,beige);
  }
  for(const [x,y] of garden){
    f.box(x-1.231,y-1.22,z+.216,x+1.23,y+1.224,z+.563,ash);
    f.cap(x-1.113,x+1.112,y-1.118,y+1.11,z+.571,soil);
  }
  // Low Queen wing. Drainboard, vents and the five paired frames visible
  // from Nathan Phillips Square.
  for(const x of [1220.482,1232.458,1242.931,1264.739,1281.342,1289.541]){
    const y=-1461.249+(x-1220)*.006;
    for(const s of [-1,1]){
      f.box(x+s*.592-.369,y-.431,z,x+s*.592+.367,y+.458,z+1.761,putty);
      f.box(x+s*.592-.419,y-.487,z+1.72,x+s*.592+.419,y+.51,z+1.892,cream);
      f.box(x+s*.592-.276,y+.456,z+.378,x+s*.592+.272,y+.501,z+1.463,zinc);
    }
    for(const a of [x-1.317,x+1.317])for(const b of [y-.757,y+1.611]){
      f.box(a-.072,b-.091,z,a+.072,b+.094,z+1.956,wire);
      beam(v(a,b,z+1.8),v(x,y,z+.21),.043,wire);
    }
    f.box(x-1.389,y+1.58,z+1.778,x+1.419,y+1.766,z+1.921,steel);
  }
  for(const d of [0,.318])pipeRoute([v(1218.27,-1462.391+d,z+.192),v(1290.23,-1461.943+d,z+.181),v(1290.259,-1467.22,z+.196)],.092,satin,7);
}
export function sheraton(){
  plinth();
  group('Queen · Sheraton Centre / guest rooms, mechanical crown and tower terraces · TO2649');
  tower();
  group('Richmond · Sheraton Centre / courtyard, pool, garden and south wing · TO2649');
  southTower();
  roof();
}

