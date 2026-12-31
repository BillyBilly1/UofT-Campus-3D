// North CF concourse shopfronts. Lease identifiers and dimensions are
// from the 2026-12-14 owner drawing, checked against public indoor nodes.
// The numbered stations use the actual chord between the passage turns,
// distributing plan-versus-survey error along the demising walls.
// The fit-outs here are reconstructions of the use, not a claim that a
// current brand display, product assortment or lockset was surveyed.
import {
 M,span,type,bay,tube,pole,quad,tri,TAU,group,between,steel,brass,aluminium,white,
 gasket,led,nickel,teak,elm,grout,vellum,cream,butter,opal,gold,rose,iron,blue,coal,
 oxblood,indigo,blonde,pine,fog,rouge,frontLight,caseGlass,
 label,light,split,shell,entry,casefront,shoe,bottle,tablet,
}from './north-cabinets.js';
import {garments,duffel,stack}from './north-retail.js';
import {junctionL2,junctionL1,foodHall}from './north-links.js';
const plum=new M(0x633363,.411),turq=new M(0x219e9d,.456),grape=new M(0x963e6b,.493),
 mint=new M(0x9dc5ad,.497),lime=new M(0xc8cc48,.487),navy=new M(0x113e72,.433),
 marine=new M(0x446693,.0216),coral=new M(0xd9503a,.473),honey=new M(0xf2ad25,.442),
 pewter=new M(0x756d66,.456),cloud=new M(0xb0bcc2,.0215),tinny=new M(0x93968e,.413),
 mahogany=new M(0x68362b,.0218),amethyst=new M(0x3d3658,.477),
 ruby=new M(0xb32432,.43),cocoa=new M(0x462921,.457),ivory=new M(0xf7eddb,.332),
 kelly=new M(0x146747,.354),blush=new M(0xd3b0a2,.513),lake=new M(0x297180,.442),
 neon=new M(0xff6d96,1.367),ice=new M(0x95ccf7,1.297),tangerine=new M(0xfe8339,1.308);
const shoeColours=[white,indigo,coal,honey,cream,grape,coral,lime,navy,mint,oxblood];
function shoeWall(f,l,r,t,z,rows,mode){
 const count=Math.max(1,Math.floor((r-l)/.822)),w=(r-l)/count;
 f.box(l,t+.261,z,r,t+.342,z+rows*.401+.272,mode===1?ivory:iron);
 f.box(l,t-.258,z+.005,r,t+.287,z+.205,mode===1?pewter:aluminium);
 for(let j=0;j<rows;j++){
   const h=z+.24+j*.401;
   for(let i=0;i<count;i++){
     const x=l+w*(i+.51),k=(13*i+j*3+mode)%shoeColours.length;
     if(mode===2&&(i+j)%3===2){
       f.box(x-w*.352,t-.141,h-.017,x+w*.311,t+.264,h+.218,shoeColours[k]);
       f.box(x-w*.236,t-.154,h+.026,x+w*.153,t-.138,h+.119,white);
     }else{
       f.box(x-w*.431,t-.128,h-.037,x+w*.434,t+.268,h,mode===1?nickel:cream);
       shoe(f,x,t+.023,h,.394,shoeColours[k],k%3?white:iron,mode);
     }
   }
 }
}
function hoka(f,z,H){
 const L=f.n,w=L*.607;
 shell(f,z,H,4.74,cloud,white,pewter,cloud);
 f.box(0,-.064,z+3.02,L,.782,H-.028,marine);
 f.box(.019,-.077,z+2.983,L-.031,.652,z+3.036,ice);
 label(f,'HOKA',L*.499,-.121,z+3.561,2.537,.481,led,2,.067,white,.149,.034);
 entry(f,z,z+3.006,w,2.794,.084,aluminium);
 casefront(f,.008,w-1.39,.061,z,z+3.003,3,nickel);
 casefront(f,w+1.39,L-.009,.068,z,z+3.009,1,nickel);
 shoeWall(f,.279,L-.272,4.274,z,5,1);
 for(let i=0;i<4;i++){
   const x=.535+i*.735,h=z+.37+.73*Math.sin(.574*i);
   f.box(x-.359,.675,z,x+.343,1.739,h,[fog,white,marine,cloud][i]);
   shoe(f,x,1.03,h,.541,[indigo,lime,white,honey][i],i===2?iron:white,1);
   light(f,x,1.484,H-.052,.127);
 }
 f.box(L-1.457,.626,z,L-.363,.931,z+2.664,blue);
 f.front(L-1.416,L-.394,.621,z+.211,z+2.551,ice);
}
function skechers(f,z,H){
 const L=f.n,h=z+3.168;
 shell(f,z,H,6.43,white,blue,cloud);
 f.box(.005,-.105,h,L-.004,.444,H-.015,navy);
 f.box(.008,-.107,h-.083,L-.006,.411,h+.019,led);
 for(const x of [.313,L-.307]){
   f.box(x-.299,-.096,z,x+.298,.934,h+.029,navy);
   f.box(x-.061,-.117,z+.08,x+.058,-.084,h,ice);
 }
 label(f,'SKECHERS',.52*L,-.161,z+3.623,4.65,.466,opal,2,.066,white,.128,.035);
 const doors=[[.315,3.19],[.708,3.271]];
 let w=.614;
 for(const [q,width]of doors){
   const x=q*L;
   casefront(f,w,x-width*.5,.091,z,h,3,steel);
   entry(f,z,h,x,width,.073,nickel);
   w=x+width*.5;
 }
 casefront(f,w,L-.617,.072,z,h,2,nickel);
 shoeWall(f,.391,L*.425,5.942,z,6,0);
 shoeWall(f,L*.566,L-.311,5.942,z,5,1);
 for(const x of [L*.084,L*.511,L*.93]){
   let w=x>L*.8?1.796:2.408;
   for(let k=0;k<3;k++){
    const t=.707+.357*k,h=z+.449+.313*k;
    f.box(x-w*.5,t,z+.016,x+w*.5,t+.338,h,k<1?blue:cloud);
    for(let j=0;j<3;j++)shoe(f,x+w*.324*(j-1),t+.17,h,.465,
      shoeColours[(Math.floor(x)+4*j+3*k)%11],k?white:indigo,k%2);
   }
 }
 for(let i=0;i<8;i++){
   const x=(i+.499)*L/8;
   light(f,x,1.455,H-.051,.124);
   f.box(x-.079,3.679,H-.248,x+.082,5.806,H-.043,led);
 }
}
function telus(f,z,H){
 const L=f.n,h=z+2.937,c=L*.416;
 shell(f,z,H,5.226,cream,plum,white,white);
 f.box(.006,-.024,h,L-.012,.317,H-.054,cream);
 f.box(.004,.003,z,.226,.297,h,amethyst);
 f.box(L-.256,.002,z,L-.007,.339,h,amethyst);
 label(f,'TELUS',c,-.082,z+3.551,2.323,.543,plum,1,.07,amethyst,0,.024);
 tube(f.p(c-1.861,-.101,z+3.352),f.p(c-.748,-.102,z+3.917),.031,kelly,7);
 casefront(f,.225,c-1.66,.037,z,h,2,aluminium);entry(f,z,h,c,3.328,.052,aluminium);
 casefront(f,c+1.669,L-.242,.047,z,h,4,aluminium);
 f.box(.755,4.823,z+.112,L-.628,5.122,z+3.018,white);
 for(let i=0;i<6;i++){
   const x=(i+.831)*(L-1.086)/6;
   f.box(x-.621,4.717,z+1.154,x+.619,4.818,z+2.426,[mint,lime,ice,plum,amethyst,rose][i]);
   f.box(x-.601,4.288,z+.937,x+.596,4.914,z+1.062,iron);
   for(let j=0;j<3;j++)tablet(f,x-.297+j*.297,4.566,z+1.065,.132,.228,i%2?ice:plum);
 }
 for(const x of [L*.174,L*.636,L*.823]){
   f.box(x-.725,1.511,z+.019,x+.745,2.115,z+.956,x>L*.74?amethyst:blonde);
   f.box(x-.797,1.417,z+.926,x+.831,2.242,z+1.018,white);
   for(const j of [-1,0,1])tablet(f,x+.416*j,1.72,z+1.021,.284,.406,j===0?plum:lake);
   f.box(x-.964,1.613,z+3.354,x+.904,1.726,z+3.431,opal);
   for(const j of [-1,1])tube(f.p(x+j*.799,1.677,z+3.416),f.p(x+j*.799,1.677,H-.044),.021,iron,5);
 }
}

function tumi(f,z,H){
 const L=f.n,h=z+3.127;
 shell(f,z,H,4.617,pewter,iron,coal);
 f.box(.001,-.087,h,L-.004,.451,H-.038,iron);
 f.box(.001,-.063,z,.382,.312,h+.012,coal);
 f.box(L-.382,-.063,z,L-.002,.312,h+.013,coal);
 label(f,'TUMI',L*.494,-.14,z+3.592,1.763,.466,opal,2,.069,steel,0,.117);
 casefront(f,.38,L*.289,.07,z,h,1,iron);
 entry(f,z,h,L*.477,L*.378,.081,steel);
 casefront(f,L*.667,L-.385,.072,z,h,2,iron);
 for(let i=0;i<3;i++){
   const w=(L-.708)/3,x=.354+i*w;
   f.box(x+.068,4.146,z+.033,x+w-.064,4.632,z+3.162,iron);
   for(let k=0;k<4;k++){
     const top=z+.225+k*.707;
     f.box(x+.093,3.515,top-.059,x+w-.093,4.168,top,aluminium);
     f.box(x+.144,3.624,top-.066,x+w-.146,3.69,top-.056,opal);
     for(let j=0;j<3;j++){
       const m=[iron,oxblood,teak,blue,iron][(i*3+j+2*k)%5];
       duffel(f,x+w*(j+.502)/3,3.787,top,.596,m,.373);
     }
   }
 }
 for(const [i,u]of [.129,.194,.754,.847].entries()){
   const x=L*u,T=1.211+.305*(i%2),h=z+.227+.119*(i%2);
   f.box(x-.254,T-.308,z+.016,x+.252,T+.35,h,grout);
   for(let j=0;j<2;j++){
     const t=T+.106*(1-2*j);
     tube(f.p(x-.179,t,h+.025),f.p(x-.143,t,h+.025),.033,iron,7);
     tube(f.p(x+.147,t,h+.025),f.p(x+.182,t,h+.025),.033,iron,7);
   }
   const U=h+.697+.12*(i%2);
   f.box(x-.188,T-.131,h+.051,x+.187,T+.147,U,[indigo,coal,iron,oxblood][i]);
   for(let k=-3;k<=3;k++)f.box(x+.048*k-.012,T-.143,h+.141,x+.048*k+.013,T-.125,U-.063,pewter);
   for(const k of [-1,1])f.box(x+.096*k-.013,T+.071,U-.009,x+.096*k+.012,T+.096,U+.326,aluminium);
   f.box(x-.126,T+.058,U+.315,x+.131,T+.116,U+.372,iron);
   light(f,x,T+.109,H-.054,.132);
 }
}
function tea(f,z,H){
 const L=f.n,h=z+3.082;
 shell(f,z,H,3.738,cloud,teak,vellum);
 f.box(.009,-.081,h,L-.007,.622,H-.051,turq);
 label(f,'DAVIDsTEA',L*.515,-.124,z+3.577,Math.min(3.15,L*.747),.407,opal,2,.059,white,0,.009);
 entry(f,z,h,L*.667,L*.506,.115,aluminium);
 casefront(f,.004,L*.41,.089,z,h,2,aluminium);
 casefront(f,L*.92,L-.003,.087,z,h,1,white);
 const colors=[honey,rouge,turq,indigo,grape,mint,butter];
 for(let k=0;k<5;k++){
   const t=3.142,h=z+.977+.331*k;
   f.box(.144,t-.052,h-.043,L-.149,3.768,h,white);
   for(let i=0;i<12;i++){
     const x=.169+(L-.338)*(i+.49)/12,p=f.p(x,t+.185,h);
     pole(p.x,p.y,h,h+.26,.106,colors[(Math.floor(i/3)+2*k)%7],9);
     pole(p.x,p.y,h+.255,h+.284,.114,aluminium,9);
     f.front(x-.044,x+.048,t+.077,h+.114,h+.183,ivory);
   }
 }
 f.box(.202,.72,z+.01,L*.362,1.559,z+.843,teak);
 f.box(.135,.661,z+.822,L*.374,1.612,z+.886,white);
 for(let i=0;i<5;i++){
   const x=.322+i*.267;
   f.box(x-.086,.935,z+.886,x+.104,1.147,z+1.294,colors[i]);
   f.box(x-.079,.918,z+1.028,x+.079,.946,z+1.14,ivory);
 }
 for(let j=0;j<3;j++){
   const x=L*(.244+j*.249),top=z+2.665+.317*(j%2);
   tube(f.p(x,1.984,top+.091),f.p(x,1.984,H-.042),.015,nickel,6);
   light(f,x,1.984,top+.052,.147,butter);
 }
}
function everNew(f,z,H){
 const L=f.n,h=z+3.201,c=L*.523;
 shell(f,z,H,6.496,vellum,ivory,cream);
 f.box(.002,-.053,h,L-.003,.673,H-.041,ivory);
 for(const k of [-1,1]){
   const x=k>0?L-.253:.253;
   for(let j=0;j<6;j++){
     const u=x-.201+.08*j;
     tube(f.p(u,.033,z+.014),f.p(u,.033,h+.122),.038,gold,8);
   }
 }
 label(f,'EVER NEW',c,-.102,z+3.674,3.614,.453,iron,1,.053,brass,0,.141);
 entry(f,z,h,c,4.316,.081,gold);
 casefront(f,.509,c-2.151,.04,z,h,2,gold);casefront(f,c+2.15,L-.51,.04,z,h,2,gold);
 for(let j=0;j<3;j++){
   const x=.334+j*(L-.668)/3,w=(L-.668)/3;
   const parts=[[rose,5],[oxblood,5],[cream,0],[white,5],[grape,0]];
   parts.push(...parts.splice(0,j));
   garments(f,x,x+w-.124,4.986,z+.024,2.173,parts,gold);
   for(let k=0;k<4;k++){
     const u=x+w*(k+.5)/4;
     light(f,u,2.774,H-.063,.083,butter);
   }
 }
 for(const x of [L*.169,L*.844]){
   const a=f.p(x,1.633,z);
   pole(a.x,a.y,z+.013,z+.477,1.086,blush,19);
   pole(a.x,a.y,z+.459,z+.533,1.122,white,19);
   duffel(f,x-.26,1.172,z+.535,.587,rose,.264);
   duffel(f,x+.41,1.737,z+.535,.611,cream,.319);
   for(let i=0;i<16;i++){
     const u=x+1.009*Math.cos(i*TAU/16),y=1.62+1.009*Math.sin(i*TAU/16);
     tube(f.p(u,y,z+3.079),f.p(x+1.009*Math.cos((i+1)*TAU/16),1.62+1.009*Math.sin((i+1)*TAU/16),z+3.079),.039,butter,7);
     if(i%4===0)tube(f.p(u,y,z+3.085),f.p(u,y,H-.037),.014,gold,6);
   }
 }
}
function torrid(f,z,H){
 const L=f.n,h=z+3.014;
 shell(f,z,H,5.821,blush,iron,coal);
 f.box(0,-.069,h,L,.391,H-.024,coal);
 for(const x of [.234,L-.228])f.box(x-.212,-.117,z,x+.222,.684,h+.196,iron);
 label(f,'TORRID',L*.494,-.142,z+3.519,2.517,.445,opal,3,.083,tinny,0,.082);
 casefront(f,.445,L*.285,.103,z,h,1,iron);entry(f,z,h,L*.47,L*.369,.14,iron);
 casefront(f,L*.655,L-.441,.114,z,h,2,iron);
 const bayA=[[indigo,2],[coal,0],[plum,0],[white,3],[coal,5],[turq,0]];
 garments(f,.467,L*.658,3.767,z+.022,2.412,bayA,iron);
 garments(f,L*.694,L-.402,2.661,z+.019,2.335,[[iron,1],[rose,0],[oxblood,5]],aluminium);
 for(const [u,k] of [[.194,3],[.817,2]]){
    const x=u*L;
    f.box(x-.677,.737,z+.011,x+.523,1.364,z+.85,iron);
    f.box(x-.703,.711,z+.844,x+.56,1.391,z+.892,blonde);
    for(let i=0;i<2;i++)stack(f,x-.387+.494*i,.837,z+.892,.397,i?[rose,cream,iron]:[indigo,coal,indigo,blue]);
    const r=f.p(x,1.87,H);
    pole(r.x,r.y,z+2.723,H-.042,.012,iron,5);
    pole(r.x,r.y,z+2.574,z+2.851,.298,k===2?gold:iron,14);
    pole(r.x,r.y,z+2.541,z+2.624,.279,butter,13);
 }
}
function laSenza(f,z,H,side){
 const L=f.n,h=z+3.168;
 shell(f,z,H,side?1.739:4.15,blush,iron,cream);
 f.box(.002,-.077,h,L-.003,.537,H-.049,coal);
 if(side){
   casefront(f,.04,L-.045,.104,z,h,3,iron);
   for(let j=0;j<6;j++){
      const x=(j+.5)*L/6;
      f.box(x-.089,.732,z+.133,x+.049,.932,h-.033,j%2?iron:rose);
   }
   return;
 }
 label(f,'La Senza',L*.555,-.139,z+3.643,2.695,.498,neon,4,.079,rose,.123);
 entry(f,z,h,L*.609,2.929,.126,nickel);
 casefront(f,.029,L*.609-1.467,.09,z,h,2,iron);
 casefront(f,L*.609+1.469,L-.013,.089,z,h,1,iron);
 f.box(.243,.593,z+.015,1.619,1.161,z+.843,grape);
 for(let i=0;i<3;i++)stack(f,.52+.422*i,.698,z+.847,.33,[rose,ruby,oxblood]);
 for(let i=0;i<4;i++){
   const l=.251+i*(L-.502)/4,r=l+(L-.502)/4;
   f.box(l+.011,3.698,z+.164,r-.079,4.167,h-.017,i%2?grape:plum);
   for(let k=0;k<5;k++){
     const top=z+.413+k*.427;
     f.box(l+.045,3.213,top-.043,r-.099,3.714,top,iron);
     for(let j=0;j<2;j++)stack(f,l+.343+j*.448,3.249,top,.331,[rose,grape,ruby,cream].slice((i+k+j)%3));
   }
 }
}
function saje(f,z,H){
 const L=f.n,h=z+3.043;
 shell(f,z,H,3.583,vellum,blonde,grout);
 f.box(.019,.003,h,L-.017,.586,H-.038,blonde);
 label(f,'Saje',L*.607,-.092,z+3.642,1.46,.515,iron,5,.111,steel,.057);
 label(f,'NATURAL WELLNESS',L*.607,-.065,z+3.222,2.181,.134,iron,1,.087,steel,0,.17);
 entry(f,z,h,L*.396,2.778,.142,brass);
 casefront(f,.013,L*.396-1.387,.127,z,h,1,gold);
 casefront(f,L*.396+1.387,L-.019,.144,z,h,2,gold);
 for(let i=0;i<9;i++){
   const x=.218+i*(L-.349)/9;
   f.box(x-.039,3.092,z+.125,x+.018,3.59,z+3.083,i%3?blonde:teak);
 }
 for(let j=0;j<5;j++){
   const h=z+.616+j*.398;
   f.box(.144,2.961,h-.049,L-.119,3.427,h,blonde);
   for(let i=0;i<7;i++){
     const x=.416+(L-.63)*i/7;
     if((i+j)%2===0)for(let m=0;m<3;m++)bottle(f,x+.156*m,3.114,h,.052,.183,cocoa,iron,pine);
     else stack(f,x+.078,3.049,h,.296,[fog,pine,vellum]);
   }
 }
 const p=f.p(L*.832,1.025,0);
 for(const [z0,z1,r,m] of [[.026,.843,.495,teak],[.816,.904,.653,vellum]])
    pole(p.x,p.y,z+z0,z+z1,r,m,18);
 for(let i=0;i<9;i++)bottle(f,L*.832+.381*Math.sin(i*TAU/9),1.025+.391*Math.cos(i*TAU/9),z+.905,.067,.164,cocoa,pewter,cream);
}
function xpress(f,z,H){
 const L=f.n,h=z+3.363;
 shell(f,z,H,3.363,iron,amberWood,white);
 f.box(.006,-.026,h,L-.016,.731,H-.051,coal);
 label(f,'XPRESS',L*.51,-.107,z+3.754,2.157,.354,ice,2,.101,aluminium,.087);
 f.box(.123,.192,z+.007,L-.122,.805,z+.897,iron);
 f.box(.069,.121,z+.864,L-.091,.883,z+.941,aluminium);
 for(let i=0;i<8;i++)tablet(f,L*(i+.69)/8.287,.462,z+.941,.303,.429,i%3===1?ice:i%2?navy:turq);
 for(let i=0;i<11;i++){
  const x=.44+i*(L-.86)/10;
  for(let j=0;j<5;j++){
    const h=z+.942+j*.384;
    f.box(x-.132,2.953,h,x+.127,3.137,h+.305,[cream,aluminium,navy,rose,grout][(j+2*i)%5]);
    f.box(x-.063,2.939,h+.046,x+.068,2.961,h+.267,iron);
  }
 }
}
const amberWood=new M(0x915733,.0218);
function specs(f,z,H,store){
 const L=f.n,h=z+3.036,lens=store==='LensCrafters',color=lens?navy:pine;
 shell(f,z,H,lens?5.466:3.619,white,blonde,cloud);
 f.box(.009,-.07,h,L-.005,.582,H-.046,lens?white:cream);
 label(f,store,L*.508,-.147,z+3.554,Math.min(lens?4.327:2.813,L-.39),lens?.514:.373,color,lens?1:4,.082,pewter,0,lens?.006:.044);
 const mid=L*(lens?.364:.507),w=lens?3.088:L*.511;
 entry(f,z,h,mid,w,.104,nickel);
 casefront(f,.024,mid-w*.5,.084,z,h,lens?2:1,nickel);
 casefront(f,mid+w*.5,L-.009,.085,z,h,lens?4:1,nickel);
 const sizes=lens?[[.174,2],[.661,3],[.891,2]]:[[.139,2],[.867,2]];
 for(const [u,n]of sizes){
    const x=u*L;
    f.box(x-n*.18,.479,z+.019,x+n*.18,.976,z+.933,lens?navy:blonde);
    f.box(x-n*.189,.446,z+.915,x+n*.19,1.02,z+.979,white);
    f.box(x-n*.176,.92,z+.962,x+n*.176,1.003,z+2.265,backlight);
    for(let j=0;j<4;j++){
      const t=z+1.11+.278*j;
      f.box(x-n*.177,.566,t-.024,x+n*.177,.979,t,caseGlass);
      for(let i=0;i<n;i++){
         const y=x+.338*(i-(n-1)*.5),m=[coal,pewter,navy,oxblood][(i+j)%4];
         for(const s of [-1,1]){
           const r=y+s*.04;
           const pt=a=>f.p(r+.033*Math.cos(a),.623,t+.029+.026*Math.sin(a));
           for(let k=0;k<8;k++)tube(pt(TAU*k/8),pt(TAU*(k+1)/8),.004,m,4);
           tube(f.p(r+s*.032,.623,t+.038),f.p(r+s*.031,.745,t+.021),.005,m,4);
         }
         tube(f.p(y-.012,.62,t+.033),f.p(y+.012,.62,t+.036),.004,m,5);
      }
    }
    light(f,x,1.17,H-.058,.121);
 }
 if(lens){
   for(let i=0;i<4;i++){
     const x=1.733+i*2.497;
     f.box(x-.778,4.833,z+.089,x+.796,5.445,h-.046,i%2?cloud:indigo);
     f.box(x-.663,4.714,z+1.327,x+.64,4.891,z+2.165,white);
     for(let j=0;j<5;j++)f.box(x-.231+j*.05,4.671,z+1.659,x-.181+j*.046,4.719,z+1.91-j*.044,iron);
   }
 }
}
const backlight=new M(0xecead4,.919);
function studioDental(f,z,H){
 const L=f.n,h=z+2.966;
 shell(f,z,H,3.187,cream,iron,white);
 f.box(.017,-.091,h,L-.009,.517,H-.025,navy);
 label(f,'STUDIO DENTAL',L*.48,-.136,z+3.561,Math.min(4.493,L-.329),.341,opal,1,.059,aluminium,0,.077);
 const x=L*.69,w=2.181;
 entry(f,z,h,x,w,.064,aluminium);
 casefront(f,.008,x-w/2,.117,z,h,3,nickel);
 casefront(f,x+w/2,L-.018,.097,z,h,1,nickel);
 for(const [l,r]of [[.024,x-w*.5-.005],[x+w*.5+.009,L-.044]]){
   f.front(l,r,.104,z+.27,z+1.761,cloud);
   for(let i=0;i<5;i++)f.front(l,r,.074,z+1.807+.078*i,z+1.827+.078*i,fog);
 }
 f.box(.394,1.761,z+.024,x-w*.52,2.252,z+1.069,blonde);
 for(let i=0;i<3;i++)light(f,x-.623+i*.997,1.309,H-.052,.087);
}
function lush(f,z,H){
 const L=f.n,h=z+3.145,c=L*.388;
 shell(f,z,H,3.732,ivory,teak,grout);
 f.box(.002,-.113,h,L-.004,.675,H-.035,iron);
 label(f,'LUSH',L*.5,-.167,z+3.68,2.237,.473,led,2,.065,white,0,.007);
 label(f,'FRESH HANDMADE COSMETICS',L*.5,-.164,z+3.262,2.671,.131,white,1,.061,steel,0,.066);
 entry(f,z,h,c,2.482,.046,iron);
 casefront(f,.077,c-1.235,.107,z,h,1,iron);
 casefront(f,c+1.245,L-.003,.114,z,h,2,iron);
 const m=[mint,rouge,honey,cream,grape,navy,teak,rose,turq];
 for(let i=0;i<5;i++){
   const t=1.119+.235*(i%2),x=L-.455-.431*i,r=.781+.149*(i%2);
   f.box(x-.201,t-.391,z+.012,x+.207,t+.371,z+r,teak);
   f.box(x-.223,t-.41,z+r-.02,x+.218,t+.383,z+r+.048,coal);
   for(let j=0;j<5;j++)for(let k=0;k<2;k++){
     const p=f.p(x+(k-.5)*.17,t-.263+j*.133,0);
     pole(p.x,p.y,z+r+.049,z+r+.121,.061,m[(i*3+j+k)%m.length],6);
   }
 }
 for(let j=0;j<5;j++){
   const top=z+.466+j*.497;
   f.box(.321,3.144,top-.049,L-.242,3.726,top,teak);
   for(let i=0;i<11;i++){
     const x=.449+(L-.841)*i/11;
     bottle(f,x,3.309,top,.076,.266,j===0?m[(i+j)%9]:iron,iron,white);
     bottle(f,x+.163,3.33,top,.071,.192,iron,iron,white);
   }
 }
}
function fruit(f,z,H){
 const L=f.n,h=z+3.138;
 shell(f,z,H,2.953,honey,cream,cloud);
 f.box(.01,-.113,h,L-.01,.717,H-.061,honey);
 label(f,'REAL FRUIT',L*.5,-.157,z+3.788,L*.64,.371,kelly,2,.058,white,.102);
 label(f,'BUBBLE TEA',L*.505,-.159,z+3.337,L*.51,.261,white,2,.066,iron,0,.09);
 f.box(.219,.129,z+.015,L-.218,1.027,z+.944,blonde);
 f.box(.194,.087,z+.922,L-.189,1.122,z+1.022,white);
 f.box(.354,.333,z+1.021,L*.642,.742,z+1.355,mint);
 tablet(f,L*.764,.517,z+1.022,.381,.336,blue);
 for(let j=0;j<4;j++){
    const w=(L-.481)/4,x=.246+j*w;
    f.box(x+.014,.923,z+2.194,x+w-.023,1.073,h+.011,iron);
    f.front(x+.056,x+w-.058,.919,z+2.235,h-.031,[honey,coral,cream,kelly][j]);
    for(let k=0;k<3;k++){
      const p=f.p(x+w*(k+.54)/3,2.231,z);
      pole(p.x,p.y,z+.016,z+1.186,.114,pewter,8);
      pole(p.x,p.y,z+1.174,z+1.644,.109,[mint,honey,ivory,rouge][(j+k)%4],7);
      pole(p.x,p.y,z+1.642,z+1.687,.135,gasket,8);
    }
 }
}
function bakery(f,z,H){
 const L=f.n,h=z+3.07;
 shell(f,z,H,3.577,vellum,mahogany,ivory);
 f.box(.009,-.06,h,L-.005,.658,H-.043,cocoa);
 label(f,'SAINT GERMAIN',L*.514,-.117,z+3.721,4.071,.409,ivory,5,.081,teak,0,.09);
 label(f,'BAKERY',L*.504,-.109,z+3.307,1.787,.26,gold,1,.063,teak,0,.17);
 f.box(.476,.168,z+.009,L*.643,.937,z+.733,teak);
 f.box(.423,.117,z+.678,L*.65,1.051,z+.779,white);
 for(let q=0;q<3;q++){
   const m=q===1?cream:q===2?honey:teak,h=z+.779+.254*q;
   f.box(.528,.36,h-.019,L*.642,1.029,h,caseGlass);
   for(let j=0;j<14;j++){
     const x=.721+j*.389;
     f.box(x-.147,.452,h+.003,x+.144,.876,h+.053,ivory);
     for(let k=0;k<2;k++){
       const a=f.p(x,.551+k*.22,h+.103);
       if((q+j)%3===0){
         pole(a.x,a.y,h+.044,h+.138,.076,m,9);
         pole(a.x,a.y,h+.131,h+.153,.061,rose,9);
       }else tube(f.p(x-.062,.553+k*.217,h+.096),f.p(x+.057,.553+k*.217,h+.096),.054,m,7);
     }
   }
 }
 f.front(.517,L*.642,.273,z+.774,z+1.537,caseGlass);
 f.box(.479,.247,z+1.515,L*.646,1.091,z+1.567,gold);
 for(let i=0;i<5;i++){
    const x=.515+i*(L*.642-.467)/4;
    f.box(x-.017,.225,z+.712,x+.017,.297,z+1.544,gold);
 }
 for(const x of [L*.218,L*.532,L*.814]){
   const q=f.p(x,1.586,z);
   pole(q.x,q.y,z+2.439,H-.037,.018,teak,6);
   pole(q.x,q.y,z+2.193,z+2.445,.266,butter,15);
   f.box(x-.999,2.952,z+.017,x+.974,3.53,z+2.7,amberWood);
   for(let j=0;j<4;j++){
     const t=z+.694+j*.45;
     f.box(x-.936,2.658,t,x+.91,3.05,t+.05,ivory);
     for(let i=0;i<4;i++){
       const u=x-.681+i*.445;
       f.box(u-.146,2.775,t+.051,u+.143,3.023,t+.299,j%2?oxblood:blonde);
     }
   }
 }
}
function snap(f,z,H){
 const L=f.n,h=z+3.019;
 shell(f,z,H,2.87,cloud,white,blue);
 f.box(.019,-.032,h,L-.004,.433,H-.05,ruby);
 label(f,'MOBILE SNAP',L*.49,-.089,z+3.526,3.615,.451,opal,2,.07,white);
 f.box(.219,.135,z+.004,L-.197,.891,z+.757,aluminium);
 f.box(.196,.13,z+.742,L-.186,.898,z+1.189,caseGlass);
 for(let i=0;i<11;i++){
   const x=.521+(L-1.076)*i/10;
   tablet(f,x,.533,z+.761,.187,.358,i%2?indigo:ice);
   for(let j=0;j<6;j++){
     const t=z+.89+j*.341;
     f.box(x-.113,2.461,t,x+.101,2.867,t+.29,[cloud,lime,rose,navy,oxblood,steel][(3*i+j)%6]);
     f.box(x-.101,2.451,t+.194,x-.041,2.477,t+.27,iron);
   }
 }
}
function tanghulu(f,z,H){
 const L=f.n,h=z+3.022;
 shell(f,z,H,Math.min(1.714,1567-f.p(0,0,0).x+.31),blush,ruby,cream);
 f.box(.016,-.077,h,L-.011,.361,H-.032,ruby);
 label(f,'TANGHULU TANGHULU',L*.5,-.129,z+3.571,L*.833,.396,opal,2,.088,steel,.02);
 f.box(.178,.177,z+.006,L-.198,.921,z+.933,blush);
 f.box(.119,.098,z+.909,L-.109,.947,z+1.015,cream);
 for(let i=0;i<13;i++){
   const x=.488+i*(L-.961)/12;
   tube(f.p(x,.377,z+1.011),f.p(x,.547,z+1.636),.011,blonde,5);
   for(let j=0;j<4;j++){
     const t=.406+j*.032,a=z+1.213+j*.123;
     const p=f.p(x,t,z);
     pole(p.x,p.y,a-.052,a+.053,.058,[ruby,honey,kelly,ruby,rose][(i+j)%5],8);
   }
 }
 f.front(.208,L-.238,.228,z+1.009,z+1.766,caseGlass);
 for(const x of [.207,L-.228])f.box(x-.019,.186,z+.989,x+.019,.289,z+1.781,aluminium);
 f.box(.186,.179,z+1.761,L-.211,.844,z+1.8,gold);
}
function lindt(f,z,H){
 const L=f.n,h=z+3.132;
 shell(f,z,H,4.116,blonde,cream,amberWood);
 f.box(.017,-.055,h,L-.012,.559,H-.045,cocoa);
 f.box(.017,-.086,h-.068,L-.011,.331,h+.008,butter);
 label(f,'Lindt',L*.548,-.121,z+3.643,1.984,.624,gold,5,.073,brass,.191);
 entry(f,z,h,L*.53,2.538,.047,brass);
 casefront(f,.026,L*.53-1.259,.061,z,h,2,brass);casefront(f,L*.53+1.271,L-.022,.04,z,h,1,brass);
 for(let i=0;i<6;i++){
    const x=.539+i*(L-.961)/5;
    f.box(x-.427,3.181,z+.294,x+.446,4.089,z+2.652,mahogany);
    for(let j=0;j<5;j++){
      const h=z+.437+j*.412,m=[kelly,ruby,indigo,honey,cream,oxblood][(i+j)%6];
      f.box(x-.407,2.939,h,x+.423,3.239,h+.055,gold);
      for(let k=0;k<5;k++){
        const u=x+.151*(k-2);
        f.box(u-.069,3.021,h+.056,u+.073,3.187,h+.322,m);
        f.box(u-.071,3.012,h+.252,u+.077,3.027,h+.296,gold);
      }
    }
    light(f,x,2.115,H-.071,.099,butter);
 }
 for(const x of [L*.163,L*.846]){
   const p=f.p(x,.883,z);
   pole(p.x,p.y,z+.013,z+.799,.576,cocoa,19);
   pole(p.x,p.y,z+.737,z+.854,.682,gold,19);
   for(let i=0;i<8;i++){
     const u=x+.38*Math.cos(i*TAU/8),t=.879+.38*Math.sin(i*TAU/8),q=f.p(u,t,z);
     pole(q.x,q.y,z+.853,z+1.127,.122,[oxblood,ruby,cream,gold][i%4],11);
     pole(q.x,q.y,z+1.114,z+1.163,.125,gold,9);
   }
 }
}
function starbucks(f,z,H){
 const L=f.n,h=z+3.031;
 shell(f,z,H,4.42,pewter,vellum,grout);
 f.box(.009,-.077,h,L-.012,.783,H-.021,pine);
 label(f,'STARBUCKS',L*.526,-.142,z+3.613,Math.min(3.565,L*.59),.397,opal,2,.079,white,0,.056);
 for(let k=0;k<18;k++){
   const x=.071+.034*k;
   f.box(x-.009,.08,z+.009,x+.013,.301,h+.004,k%3?teak:blonde);
 }
 f.box(.817,.281,z+.006,L-.663,1.082,z+.983,teak);
 f.box(.738,.204,z+.952,L-.572,1.126,z+1.077,white);
 tablet(f,L*.717,.639,z+1.078,.473,.376,iron);
 f.box(1.037,.679,z+1.07,2.276,1.12,z+1.519,caseGlass);
 for(let j=0;j<3;j++)f.box(1.091,.527,z+1.197+j*.117,2.221,.898,z+1.219+j*.117,cream);
 for(let j=0;j<4;j++){
    const x=L*.383+j*.878;
    f.box(x-.389,2.4,z+2.034,x+.427,2.563,z+2.763,coal);
    f.front(x-.31,x+.309,2.385,z+2.518,z+2.573,white);
    for(let i=0;i<7;i++)f.front(x-.31,x+.149+.09*Math.sin(i*2+j),2.384,z+2.112+i*.046,z+2.126+i*.046,mint);
    tube(f.p(x,2.477,z+2.665),f.p(x,2.477,H-.009),.021,iron,6);
 }
 f.box(.324,3.455,z+.015,L-.364,4.328,z+.903,pewter);
 for(let i=0;i<7;i++)bottle(f,1.251+i*.274,3.612,z+.903,.088,.353,cocoa,nickel,pine);
 for(const x of [L*.711,L*.857]){
    f.box(x-.284,3.112,z+.137,x+.384,3.937,z+1.548,iron);
    f.box(x-.237,3.081,z+1.213,x+.346,3.13,z+1.476,aluminium);
 }
 for(let j=0;j<4;j++){
   const x=.963+j*(L-2.08)/3,p=f.p(x,1.555,z);
   pole(p.x,p.y,z+2.453,H-.01,.017,gasket,6);
   pole(p.x,p.y,z+2.168,z+2.466,.148,amberWood,12);
   pole(p.x,p.y,z+2.147,z+2.183,.159,butter,12);
 }
}
function champs(f,z,H){
 const L=f.n,h=z+3.119,c=L*.476;
 shell(f,z,H,5.039,white,steel,grout,iron);
 f.box(.004,-.082,h,L-.005,.538,H-.045,iron);
 f.box(.036,-.108,h-.117,L-.054,.342,h+.041,led);
 label(f,'CHAMPS',c-.871,-.154,z+3.641,2.668,.563,led,2,.104,steel,.057);
 label(f,'SPORTS',c+1.527,-.152,z+3.589,1.914,.438,opal,2,.097,steel,.041);
 entry(f,z,h,c,3.316,.085,steel);
 casefront(f,.029,c-1.669,.109,z,h,4,iron);
 casefront(f,c+1.668,L-.022,.109,z,h,4,iron);
 shoeWall(f,.519,L*.589,4.597,z,6,2);
 garments(f,L*.601,L-.332,3.988,z+.029,2.424,[[iron,1],[blue,3],[white,1],[indigo,2],[coral,4],[white,3],[navy,2]]);
 for(const q of [L*.084,L*.207,L*.826,L*.918]){
   const b=q<L*.5?1.26:.94;
   f.box(q-.611,.699,z+.01,q+.574,1.363,z+b,navy);
   f.box(q-.659,.617,z+b-.059,q+.608,1.416,z+b+.049,white);
   for(let k=0;k<2;k++)shoe(f,q+.531*(k-.5),1.091,z+b+.05,.498,k===0?coral:lime,iron,1);
   light(f,q,1.283,H-.071,.118);
 }
}
function lowerHM(f,z,H,j){
 const L=f.n,h=z+3.162,D=j===0?3.288:4.371;
 shell(f,z,H,D,cloud,white,vellum);
 f.box(.011,-.037,h,L-.008,.528,H-.017,ivory);
 const n=Math.max(2,Math.round(L/2.113)),start=Math.floor(n/2)-1;
 const entryWidth=L/n*2;
 for(let i=0;i<n;i++){
   const x=i*L/n,r=x+L/n;
   if(j!==2&&(i===start||i===start+1))continue;
   casefront(f,x+.031,r-.031,.072,z,h,1,aluminium);
   f.box(x-.019,.076,z+.028,x+.052,.286,h+.073,nickel);
 }
 if(j!==2){
   const c=(start+1)*L/n;
   entry(f,z,h,c,entryWidth,.113,aluminium);
   label(f,'H&M',c,-.126,z+3.681,1.562,.724,ruby,2,.096,rouge,.12,-.032);
 }
 const variants=[
   [[rose,5],[white,0],[indigo,2],[cream,4]],
   [[ruby,1],[teak,1],[iron,2],[navy,3]],
   [[white,0],[mint,5],[indigo,1]],
   [[indigo,4],[navy,2],[cream,4],[white,2]],
   [[oxblood,5],[white,2],[velvetDay,0],[grout,1]],
 ];
 const count=Math.floor(L/3.203);
 for(let k=0;k<count;k++){
   const x=k*L/count,r=(k+1)*L/count;
   light(f,x+.612,1.364,H-.059,.115);
   if(k===Math.floor(count/2)&&j<2)continue;
   if((j+k)%4===3){
     f.box(x+.329,1.532,z+.121,r-.21,D-.009,z+2.743,blue);
     for(let i=0;i<4;i++){
       const u=z+.383+i*.551;
       f.box(x+.263,.735,u,r-.187,1.612,u+.057,white);
       for(let j=0;j<4;j++)stack(f,x+.634+j*.609,.929,u+.057,.383,i===1?[cream,mint,mint]:i===3?[rose,ivory,iron]:[navy,blue,indigo]);
     }
   }else{
     garments(f,x+.262,r-.209,D*.581,z+.033,2.248,variants[(k+j)%5],nickel);
     if(k%2===1){
       f.box(x+.513,.363,z+.007,r-.474,.897,z+.574,white);
       duffel(f,x+1.118,.616,z+.575,.682,j?oxblood:cream,.349);
       stack(f,r-.997,.48,z+.575,.469,[cream,white,indigo]);
     }
   }
 }
}
const velvetDay=new M(0x753858,.41);
function oak(f,z,H){
 const L=f.n,h=z+3.176;
 shell(f,z,H,4.126,cream,stonePatina,ivory);
 f.box(.02,-.027,h,L-.017,.547,H-.026,cream);
 f.box(.003,-.038,z,L*.112,.682,h+.039,stonePatina);
 label(f,'OAK + FORT',L*.491,-.098,z+3.648,3.392,.322,iron,1,.089,pewter,0,.108);
 entry(f,z,h,L*.523,L*.498,.152,aluminium);
 casefront(f,L*.106,L*.274,.117,z,h,1,aluminium);
 casefront(f,L*.77,L-.012,.117,z,h,1,aluminium);
 for(let j=0;j<3;j++){
   const x=.632+j*2.414;
   garments(f,x,x+2.163,3.058,z+.016,2.417,j===1?[[cream,0],[white,5],[blush,0]]:j===2?
      [[coal,4],[grout,2],[iron,1]]:[[blonde,0],[mahogany,5],[cloud,1]],gold);
   light(f,x+1.046,2.179,H-.061,.098,butter);
 }
 const p=f.p(L*.877,.827,z);
 pole(p.x,p.y,z+.017,z+.761,.479,vellum,18);
 duffel(f,L*.877,.838,z+.76,.577,cocoa,.321);
}
const stonePatina=new M(0xb9a48e,.0214);
function groovy(f,z,H){
 const L=f.n;
 shell(f,z,H,3.971,honey,amberWood,grout,coal);
 f.box(.011,-.082,z+3.029,L-.005,.421,H-.025,teak);
 label(f,'groovy',L*.503,-.149,z+3.588,3.271,.642,opal,2,.081,gold,.107,-.047);
 entry(f,z,z+3.047,L*.642,L*.474,.067,steel);
 casefront(f,.008,L*.406,.073,z,z+3.037,2,steel);
 casefront(f,L*.877,L-.01,.061,z,z+3.05,1,nickel);
 shoeWall(f,.257,L-.219,3.476,z,6,0);
 for(let j=0;j<4;j++){
   const x=.408+j*.62,t=z+.371+.213*j;
   f.box(x-.284,.414,z+.018,x+.266,1.219,t,j%2?pewter:coral);
   shoe(f,x,.814,t,.413,shoeColours[5+j],cream,1);
 }
}
function jewels(f,z,H,k){
 const [name,w,m,font]=k===0?['PILGRIM',2.336,amberWood,1]:k===1?['PANDORA',3.066,blush,4]:
   k===2?['PEOPLES',2.769,navy,5]:k===3?['Lovisa',1.92,cream,4]:['Chow Tai Fook',3.413,ruby,3];
 const L=f.n,h=z+3.069,c=L*(k===0?.408:k===1?.543:k===2?.67:k===3?.501:.599);
 shell(f,z,H,3.977,k===0?vellum:ivory,m,cream);
 f.box(.014,-.067,h,L-.012,.72,H-.031,m);
 label(f,name,c,-.132,z+3.616,w,k===3?.542:.386,k===2||k===4?led:iron,font,.079,brass,0,.114);
 entry(f,z,h,c,L*.407,.079,k===2?aluminium:gold);
 casefront(f,.026,c-L*.204,.11,z,h,2,gold);
 casefront(f,c+L*.204,L-.021,.127,z,h,1,brass);
 for(const [l,r]of [[.206,c-L*.211],[c+L*.212,L-.181]]){
   const t=z+.912;
   f.box(l,.473,z+.01,r,1.29,t,m);
   f.box(l-.011,.432,t-.09,r+.01,1.31,t,ivory);
   f.box(l,.477,t,r,1.293,t+.549,caseGlass);
   const n=Math.max(1,Math.floor((r-l)/.404));
   for(let i=0;i<n;i++){
      const u=(r-l)*(i+.5)/n+l,p=f.p(u,.855,t);
      const c=i%3===2?navy:k===1?white:cream;
      pole(p.x,p.y,t,t+.026,.152,brass,10);
      pole(p.x,p.y,t+.024,t+.205,.119,c,10);
      pole(p.x,p.y,t+.202,t+.314,.083,c,9);
      for(let n=0;n<8;n++){
         const x0=n/8-.5,x1=x0+.125;
         const a=s=>f.p(u+s*.21,.724+.16*s*s,t+.143+s*s*.314);
         tube(a(x0),a(x1),.005,k%2===1?gold:aluminium,4);
      }
   }
   light(f,(l+r)*.5,.835,H-.063,.109,opal);
 }
 for(let i=0;i<5;i++){
   const x=(i+.512)*L/5;
   f.box(x-.403,3.191,z+.188,x+.399,3.907,z+2.951,k%2?cream:m);
   for(let j=0;j<3;j++)f.box(x-.332,2.941,z+.833+j*.673,x+.322,3.19,z+.87+j*.673,caseGlass);
   f.box(x-.029,3.16,z+.879,x+.027,3.21,z+2.774,opal);
 }
}
function denim(f,z,H){
 const L=f.n,h=z+3.054;
 shell(f,z,H,4.216,coal,indigo,amberWood);
 f.box(.002,-.073,h,L-.006,.673,H-.036,navy);
 label(f,'bluenotes',L*.483,-.143,z+3.568,Math.min(3.464,L*.782),.461,white,2,.097,steel);
 entry(f,z,h,L*.653,L*.417,.109,steel);
 casefront(f,.027,L*.443,.091,z,h,2,iron);
 casefront(f,L*.862,L-.016,.092,z,h,1,iron);
 garments(f,L*.244,L-.192,2.239,z+.033,2.344,[[white,1],[navy,3],[indigo,2],[mint,1],[coal,2]],iron);
 for(let j=0;j<3;j++){
   const t=z+.296+j*.557;
   f.box(.211,.616,t,L*.407,1.277,t+.081,blonde);
   for(let i=0;i<3;i++)stack(f,.448+.493*i,.681,t+.081,.397,i===0?[blue,indigo,navy,blue]:i===1?[navy,white,denimBlue,indigo]:[blue,navy,iron]);
 }
 f.box(.199,1.214,z+.007,L*.419,1.32,z+2.346,pewter);
}
const denimBlue=new M(0x617286,.538);
function occitane(f,z,H){
 const L=f.n,h=z+3.122,x=L*.574;
 shell(f,z,H,2.973,cream,teak,stonePatina);
 f.box(.011,-.092,h,L-.01,.731,H-.048,honey);
 label(f,'L’OCCITANE',L*.528,-.16,z+3.683,L*.73,.38,coal,5,.073,brass);
 label(f,'EN PROVENCE',L*.527,-.15,z+3.319,L*.552,.154,iron,1,.06,brass,0,.103);
 entry(f,z,h,x,L*.509,.078,brass);
 casefront(f,.023,x-L*.252,.132,z,h,1,brass);casefront(f,x+L*.256,L-.011,.135,z,h,1,brass);
 for(let i=0;i<5;i++){
    const h=z+.449+.419*i;
    f.box(.183,2.437,h-.04,L-.163,2.967,h,blonde);
    for(let j=0;j<10;j++){
       const x=.432+j*(L-.821)/9;
       bottle(f,x,2.583,h,.067,.217,i%2?cream:honey,teak,[turq,mint,kelly,white,rose][(i+j)%5]);
    }
 }
 f.box(.176,.478,z+.021,1.105,.937,z+.853,honey);
 for(let j=0;j<4;j++)bottle(f,.313+.199*j,.652,z+.861,.07,.281,cream,gold,honey);
}
function returnPanel(f,z,H,c){
 f.box(.018,.012,z-.009,f.n-.021,.22,H+.04,c);
 for(let x=.121;x<f.n-.116;x+=.167)f.box(x-.027,-.006,z+.019,x+.017,.08,H-.041,teak);
}
function staff(f,z,H){
 const c=f.n*.501;
 f.box(.007,.006,z-.013,f.n-.012,.327,H+.045,pewter);
 for(let j=0;j<2;j++){
   const x=c-1.012+j*1.015;
   f.box(x,-.087,z+.017,x+1.009,.11,z+2.746,iron);
   f.box(x+.024,-.097,z+.049,x+.989,.006,z+2.697,aluminium);
   f.box(x+.059,-.117,z+.741,x+.952,-.082,z+.832,steel);
   f.box(x+.196,-.146,z+1.675,x+.81,-.089,z+2.414,blue);
 }
}
export function levelTwo(j,a,b,z,H){
 const f=bay(b,a),n=f.n;
 function shop(name,facade,callback,...args){
   group('CF L2 • '+name);
   callback(facade,z,H,...args);
 }
 if(j>=1&&j<=4)shop('B212 H&M • '+j,f,lowerHM,j-1);
 else if(j===5)shop('B211C Champs Sports',f,champs);
 else if(j===6||j===8||j===10||j===12||j===14)returnPanel(f,z,H,j===10?cream:pewter);
 else if(j===7||j===13)staff(f,z,H);
 else if(j===9){
   const [l,s]=split(a,b,[8.077,6.96]);shop('B210 Lindt',l,lindt);shop('B209A Starbucks',s,starbucks);
 }else if(j===11){
   const [o,g,p]=split(a,b,[26,23,23]);
   shop('B208A Oak + Fort',o,oak);shop('B207 Groovy Shoes',g,groovy);shop('B206C Pilgrim',p,jewels,0);
 }else if(j===15){
   const [d,e,c]=split(a,b,[28,18,22]);
   shop('B205 Bluenotes',d,denim);
   shop('B203C Bailey Nelson',e,specs,'Bailey Nelson');
   shop('B203B L’Occitane',c,occitane);
 }else if(j===16)shop('B202 Pandora',f,jewels,1);
 else if(j===21){group('CF L2 • B225B approach');returnPanel(f,z,H,pewter)}
 else if(j===23){
   const [hk,sk,tel,tu,tor,teaRoom,en,ls]=split(a,b,[28,62,39,27,26,16,38,14]);
   shop('B225B Hoka',hk,hoka);
   shop('B224F Skechers',sk,skechers);
   shop('B223C Telus',tel,telus);
   shop('B222A Tumi',tu,tumi);
   shop('B221L Torrid',tor,torrid);
   shop('B221 DavidsTea',teaRoom,tea);
   shop('B221C Ever New',en,everNew);
   shop('B220E La Senza return',ls,laSenza,true);
 }else if(j===24)returnPanel(f,z,H,coal);
 else if(j===25)shop('B220E La Senza',f,laSenza,false);
 else if(j===26){
   const [sa,xp,lc]=split(a,b,[20,18,40]);
   shop('B219F Saje',sa,saje);shop('B218C Xpress',xp,xpress);shop('B217 LensCrafters',lc,specs,'LensCrafters');
 }else if(j===27){
   const [st,lu]=split(a,b,[28,24]);shop('B216 Studio Dental',st,studioDental);shop('B215 Lush',lu,lush);
 }else if(j===28)shop('D201A Real Fruit Bubble Tea',f,fruit);
 else if(j===29)returnPanel(f,z,H,vellum);
 else if(j===30)shop('D202 Saint Germain Bakery',f,bakery);
 else if(j===31)shop('D203A Mobile Snap',f,snap);
 else if(j===32)shop('D204A Tanghulu Tanghulu',f,tanghulu);
 else return false;
 return true;
}
