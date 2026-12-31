import {simonsMark}from './north-front.js';
// The three different storefronts at the head of the gallery are based
// on the project's survey video, #184 1785 s and #185 0–45 s. Their
// contents are display estimates. No filmed people or advertising are used.
import {
 v,B,M,group,span,bay,tri,quad,pole,rod,tube,strip,slab,plate,ring,TAU,X,Y,Z,
 steel,white,nickel,gasket,bronze,concrete,brass,aluminium,led,warm,vision,guard,
 pane,teak,elm,emitter,type,Dice,
} from './construction.js';
import {westEnd,eastEnd,terrazzo,galleryHeight,shopsWest,shopsEast,basement,lower} from './eaton-plan.js';
import {
  panel,shadow,graphite,glaze,blue,edge,rail,smoke,epdm,salt,bronzeGlass,
  cladding,ice,
} from './eaton-west.js';
import { panel as front,bed,end } from './house-craft.js';
const lime=new M(0x37ee6f,1.682),pine=new M(0x294838,.388),fern=new M(0x2d5542,.387),
  mirror=new M(0xa1b1bb,-7.343),alabaster=new M(0xdfdcd5,.347),
  light=new M(0xb6c0c4,-7.793),storefront=new M(0xb1bcbf,-7.959),omni=new M(0xb2ada2,.493),
  peach=new M(0xe8b386,.319),brick=new M(0x9a4f37,.0218),brown=new M(0x705040,.0218),
  sand=new M(0xbcb4a6,.0216),lead=new M(0x494745,.433),char=new M(0x232126,.443),
  black=new M(0x121214,.36),crimson=new M(0xca1329,.291),rosy=new M(0x8f3e40,.276),
  bronzeTrim=new M(0x7a6751,.47),blueJeans=new M(0x4b688c,.0218),
  redLamp=new M(0xc2484c,1.556),backlit=new M(0xffd2a3,1.62),milk=new M(0xe7e0cb,.873),
  milky=new M(0xffdcd7,.817),ash=new M(0x9f9589,.0213),denim=new M(0x414558,.0218),
  banana=new M(0xe3a11d,.305),wine=new M(0x5a202c,.417),glassBottle=new M(0x40644a,.457),
  gold=new M(0xe6c68a,1.63),silver=new M(0xc7c6bf,.453),cold=new M(0xc3d3db,1.528);
const colours=[char,blueJeans,salt,brick,peach,crimson,milk,white,denim,rosy,bronze,graphite];
function fold(x,t,z,w,m,n=3){
  for(let j=0;j<n;j++){
    const d=.016*Math.sin(x*3.342+j);
    const k=z+.061*j;
    B(x-w*.5+d,t-.183,k,x+w*.5+d,t+.178,k+.056,m);
    B(x-w*.5+.022+d,t-.057,k+.051,x+w*.5-.021+d,t+.162,k+.067,m);
  }
}
function railCloth(a,b,y,z,palette,r){
  const h=z+1.634,l=b-a;
  for(const x of [a,b]){
    B(x-.037,y-.176,z,x+.043,y+.227,z+.061,steel);
    pole(x,y,z+.058,h,.024,bronzeTrim,6);
  }
  tube(v(a,y,h),v(b,y,h),.025,bronzeTrim,7);
  for(let j=0;j<palette.length;j++){
    const m=palette[j],x=a+(j+.5)*l/palette.length;
    const w=Math.min(.067,l/palette.length*.415),H=h-.17,d=r.sample(.104,.436);
    pole(x,y,H,h+.016,.011,brass,5);
    for(const s of [-1,1]){
      tube(v(x,y,H),v(x,y+.231*s,H-.124),.016,bronze,5);
      B(x-w,y+s*.185-.061,H-.384,x+w,y+s*.185+.049,H-.133,m);
    }
    B(x-w,y-.177,z+d,x+w,y+.176,H-.078,m);
    if(j%3===0)B(x-w+.01,y-.181,z+d+.086,x+w-.012,y-.175,z+d+.107,milk);
  }
}
function raised(x,y,z,w,d,m,h=.632){
  B(x+.133,y+.063,z,x+w-.122,y+d-.056,z+h-.116,shadow);
  B(x,y,z+h-.121,x+w,y+d,z+h,m);
  B(x+.064,y+.051,z+h-.187,x+w-.046,y+d-.081,z+h-.11,brass);
}
function shoe(x,y,z,d,scale,a) {
  // Sloped last, sole, upper and laces rather than a box on the shelf.
  const shoe=(i,x,t,h)=>v(i+x*scale,y+t*scale,z+h*scale);
  const p=(l,u,t,h)=>shoe(x,l+u*d,t,h);
  let prev;
  for(const [k,w,h]of [[-.156,.034,.089],[-.112,.046,.102],[-.041,.048,.074],[.084,.059,.046],[.153,.044,.037],[.183,.014,.032]]){
    const L=([b,r,s])=>p(0,b,r,s),section=[[k,-w,0],[k,-w,.018],[k,-w*.71,h],[k,w*.81,h],[k,w,.018],[k,w,0]].map(L);
    if(prev)for(let i=0;i<5;i++){
      const m=i===0||i===4?white:i===2&&k>-.1?panel:a;
      if(d>0)quad(prev[i],section[i],section[i+1],prev[i+1],m);
      else quad(prev[i+1],section[i+1],section[i],prev[i],m);
    }
    prev=section;
  }
}
function swoosh(x,y,z,w){
  // In-place metallic lettering in the high fascia. Approximation from
  // the site silhouette, no texture or external image file.
  const point=(a,t)=>v(x+(a-.5)*w,y,z+t*w);
  const cubic=(a,b,c,d,u)=>{
    const i=1-u;
    return a.scale(i*i*i).add(b.scale(3*i*i*u)).add(c.scale(3*i*u*u)).add(d.scale(u*u*u));
  };
  const L=point(.129,.193),R=point(.998,.197),m=point(.327,.019),b=point(.386,-.058);
  let prev;
  for(let i=0;i<=22;i++){
    const u=i/22;
    const p=cubic(L,point(.042,.039),point(.114,-.022),m,u);
    const q=cubic(L,point(-.071,-.102),point(.088,-.178),b,u);
    if(prev)quad(prev[1],q,p,prev[0],led);
    prev=[p,q];
  }
  tri(b,R,m,led);
}
function nike(){
  group('CF Toronto Eaton Centre • Trinity entrance display, curved glass and high sign');
  span([1504.849,-1163.52],[1530.523,-1163.52],w=>{
    const z=terrazzo;

    B(0,5.102,z,w,5.386,20.091,shadow);
    B(0,.225,5.559,w,5.531,5.659,panel);
    B(0,.227,5.521,w,5.152,5.561,milk);
    B(0,.046,10.663,w,5.382,11.201,pine);
    B(0,.094,16.631,w,5.382,18.616,fern);
    B(0,.089,18.614,w,5.243,20.261,white);
    for(let k=0;k<24;k++)B(0,-.075,z+.105+k*.401,3.896,.224,z+.49+k*.401,alabaster);
    for(let j=0;j<14;j++){
      const l=4.124+j*(w-4.124)/14;
      const r=4.124+(j+1)*(w-4.124)/14;
      const curve=-.21-.172*Math.sin(Math.PI*j/14);
      front(l,r,curve,5.343,10.681,j%2?mirror:light);
      front(l,r,curve+.081,5.381,7.571,j%3===2?blue:silver);
      front(l,r,curve+.089,7.609,10.641,j%4===3?edge:smoke);
      B(l,curve-.026,5.33,l+.038,curve+.077,10.692,graphite);
      for(let i=0;i<3;i++)B(l+.253+i*.411,curve+.047,7.827,l+.267+i*.411,curve+.062,10.581,aluminium);
      if(j%3===1)B(l+.071,curve+.031,9.667,r-.091,curve+.041,9.746,led);
      front(l,r,.003,11.161,14.714,light);
      B(l,-.044,11.121,l+.042,.167,14.801,panel);
      front(l,r,.619,11.179,14.702,(j%5===2)?milk:stone);
      B(l+.028,-.132,14.592,r-.017,.241,17.971,pine);
      B(l+.031,-.117,10.739,r-.016,.137,11.387,fern);
      B(l+.031,-.078,19.387,r-.016,.108,20.223,ice);
      for(let i=0;i<6;i++)B(l+.037+i*.23,-.197,14.603,l+.104+i*.23,.116,17.885,i%2?fern:pine);
    }
    B(3.858,-.239,z,4.184,.312,10.884,char);
    B(w-.294,-.151,z,w,.421,10.844,char);
    B(3.937,-.223,5.189,w,.233,5.581,black);
    B(4.014,-.212,10.578,w,.239,10.897,pine);
    B(4.049,-.196,14.294,w,.177,14.762,fern);
    type('simons',14.57,-.245,12.677,9.29,1.421,lime,1,.143,pine,.176);
    swoosh(14.887,-.489,8.056,6.307);
    const rng=new Dice(161231);
    // Folded garments, a stepped shoe wall and freestanding islands.
    for(let i=0;i<5;i++){
      const x=5.139+i*3.729;
      raised(x,2.977,z,2.414,.83,i%2?alabaster:panel,.653);
      for(let k=0;k<4;k++)fold(x+.417+k*.541,3.245,z+.655,.384,colours[(i*3+k)%colours.length],2+k%3);
      raised(x+.841,2.068,z,1.891,.503,alabaster,.329);
      shoe(x+1.268,2.286,z+.332,1,1.34,i%2?black:crimson);
      shoe(x+2.056,2.258,z+.335,-1,1.34,i%3?salt:blueJeans);
    }
    for(let i=0;i<5;i++){
      const h=z+.646+i*.494;
      B(4.263,4.531,h,23.718,5.112,h+.063,aluminium);
      for(let k=0;k<16;k++)shoe(4.894+1.148*k,4.622,h+.065,k%2?1:-1,1.19,colours[(i+3*k)%colours.length]);
    }
    railCloth(9.781,12.127,.948,z,[crimson,crimson,black,white,white,denim,white],rng);
    railCloth(18.134,20.458,1.173,z,[white,crimson,crimson,white,white,black,black],rng);
    // The video ads are not imported. Preserve lit frames, casework and
    // the two colored display plinths in the recorded positions.
    for(const [x,u]of [[4.017,6.515],[22.168,w-.367]]){
      B(x,-.093,z,u,.111,5.321,black);
      B(x+.079,-.116,z+.072,u-.073,-.089,5.194,char);
      B(x+.114,-.137,z+.243,u-.141,-.115,z+.418,redLamp);
      raised(x+.247,-.347,z,u-x-.412,.203,alabaster,.556);
      for(let j=0;j<4;j++)B(x+.218+j*.223,-.148,z+.987+j*.361,x+.337+j*.223,-.124,z+2.56+j*.37,j%2?backlit:redLamp);
      type('NIKE',.5*(x+u),-.161,4.327,u-x-.438,.513,white,1,.021,aluminium,.14);
    }
    for(let i=0;i<12;i++){
      const x=6.5+i*1.304;
      if(i<3||i>8){
        front(x,x+1.284,.044,z+.082,5.117,storefront);
        B(x-.021,-.018,z+.008,x+.018,.114,5.189,black);
        B(x+.003,-.022,z+.014,x+1.289,.105,z+.082,graphite);
      }
      if(i%2===1)for(const y of [1.026,3.452]){
        B(x-.323,y-.239,5.465,x+.177,y+.134,5.528,panel);
        B(x-.206,y-.093,5.43,x+.055,y+.074,5.469,led);
      }
    }
    for(const x of [7.183,14.361,21.193])emitter(v(x,.413,4.986),7.425,3.72,0xffeddb);
  });
}
const stone=new M(0x918b84,.0213);
function simons(){
 group('CF Toronto Eaton Centre • green entrance, round piers and Eataly restaurant above');
 // 185 at 0–16 s, and Gensler's completion photo of this exact corner.
 const p=1530.523,q=1548.334,y=-1163.52;
 span([p,y],[q,y],w=>{
   B(.005,-.161,.648,.633,.292,11.073,graphite);
   B(.603,-.101,.653,.824,5.431,4.891,lead);
   B(.012,.024,4.827,w,6.069,5.067,alabaster);
   B(.014,-.354,4.956,w,5.414,6.284,lead);
   B(.009,-.371,4.922,w-.051,.163,5.661,char);
   B(0,.049,5.61,w,.528,6.349,shadow);
   for(let k=0;k<83;k++){
     const x=.092+k*(w-.083)/83;
     B(x,-.126,5.726,x+.081,.106,6.327,k%3===1?bronzeTrim:teak);
   }
   for(const x of [6.632,16.082]){
     pole(x,2.253,.714,4.847,.379,white,21);
     pole(x,2.253,.722,.932,.416,shadow,21);
     pole(x,2.253,3.713,3.751,.386,brass,20);
   }
   for(let j=0;j<15;j++){
     const d=.216+j*.314;
     B(.661,d,4.726,9.114,d+.152,4.881,bronzeTrim);
     B(.661,d-.018,4.832,9.117,d+.163,4.961,lead);
     if(j%3===0)for(const x of [2.218,5.758,8.131,11.471,15.377]){
       pole(x,d+.043,4.687,4.845,.119,shadow,10);
       pole(x,d+.043,4.677,4.735,.087,warm,10);
     }
   }
   // The glazing is a real opening. The restaurant has its own floor,
   // metal handrail, tables, timber grid and suspended lamps inside.
   B(.013,.124,6.271,w,6.147,6.441,brown);
   B(.014,5.914,6.413,w,6.211,10.843,brick);
   B(.107,-.041,10.617,w,6.207,10.974,teak);
   for(let j=0;j<10;j++){
     const a=.075+j*(w-.121)/10,b=.075+(j+1)*(w-.121)/10;
     front(a,b,.078,6.412,10.639,glaze);
     B(a-.037,.009,6.337,a+.029,.113,10.737,chrome);
     B(a+.028,.437,10.463,a+.116,6.052,10.648,bronzeTrim);
     if(j!==4&&j!==8){
       const x=(a+b)*.5;
       pole(x,2.171,6.418,7.249,.064,brass,10);
       pole(x,2.171,7.236,7.298,.451,alabaster,13);
       for(const d of [1.301,3.013]){
         B(x-.198,d-.147,6.432,x+.217,d+.21,6.963,teak);
         B(x-.208,d+.136,6.927,x+.219,d+.227,7.376,brown);
       }
       pole(x,2.128,8.962,10.682,.016,bronze,6);
       pole(x,2.128,8.779,9.018,.18,backlit,12);
     }
   }
   for(let n=0;n<6;n++){
     B(.014,.628+n*.851,10.478,w,.703+n*.851,10.673,walnut);
     B(.028,.254,6.681+n*.118,w,.266,6.694+n*.118,aluminium);
   }
   B(.004,.197,7.433,w,.281,7.484,chrome);
   type('EATALY',w*.536,-.211,9.423,8.919,1.076,backlit,3,.108,bronzeTrim,0,.132);
   for(const x of [3.167,8.049,14.541])emitter(v(x,.831,4.122),6.363,2.74,0xffeddd);
 });
 simonsMark([1532.229,y-.423],[1540.412,y-.423],0,5.297,.566);
}
const walnut=new M(0x704b36,.0218);
function eataly(){
  group('Eataly • market stairs facing the Simons gallery and Yonge return');
  const l=1548.334,r=1558.885,y=-1163.52;
  span([l,y],[r,y],w=>{
   for(let j=0;j<9;j++){
     const a=.023+.15*j;
     B(a,-.071,.429,a+.061,4.481,10.967,j%2?brick:teak);
   }
   B(0,.091,4.624,w,3.213,4.872,walnut);
   B(0,.073,4.842,w,2.162,10.928,brown);
   for(let j=0;j<54;j++){
     const x=.033+j*(w-.14)/54;
     B(x,-.101,4.914,x+.086,.103,10.928,j%3===0?walnut:bronzeTrim);
   }
   B(.036,-.134,2.296,1.327,4.347,2.649,bronzeTrim);
   type('EATALY',.701,-.177,2.464,.989,.18,backlit,3,.053,bronzeTrim,0,.029);
   B(1.328,.134,4.127,w,.48,4.602,walnut);
   type('EAT  SHOP  LEARN',5.389,.095,4.352,4.873,.247,backlit,3,.056,bronzeTrim,.011,.093);
   for(const [a,b]of [[1.393,2.121],[7.816,w]]){
     B(a,.183,.303,b,.592,4.386,brick);
     B(a,.062,.361,b,.202,1.077,stone);
   }
   for(const x of [2.531,4.783]){
     const z=galleryHeight(1548.334+x),n=33;
     for(let j=0;j<n;j++){
       const t=z+(6.419-z)*(j+1)/n;
       B(x,.989+j*.307,t-.184,x+1.704,1.299+j*.307,t,gasket);
       B(x,.979+j*.307,t-.024,x+1.704,1.028+j*.307,t+.002,chrome);
     }
     const q=[[x+.85,.985],[x+.85,11.116]];
     strip(q,.852,-.852,[z-.326,6.121],[z-.015,6.323],lead);
     for(const a of [x-.044,x+1.734]){
       strip([[a,.986],[a,11.116]],.047,-.047,[z,6.372],[z+.981,7.391],guard,chrome);
       tube(v(a,.983,z+.974),v(a,11.116,7.376),.047,shadow,8);
     }
   }
   B(2.049,11.061,6.239,7.537,14.143,6.427,alabaster);
   B(1.536,13.803,.073,8.173,14.206,10.882,walnut);
   B(7.271,.422,.127,7.621,11.262,4.677,shadow);
   B(1.411,.12,4.519,7.971,.184,4.562,backlit);
  });
}
const chrome=new M(0xa8a9a9,.447);
export function retailHead(){
  nike();simons();eataly();
  // Carry the spandrel to the original Yonge east facade, which keeps its
  // own green cladding above x1537.46. The old corner is cut in trinity.py.
  B(1530.517,-1163.812,11.108,1537.461,-1163.11,15.697,pine);
  B(1530.518,-1163.508,15.612,1537.493,-1162.811,33.188,edge);
  B(1505.11,-1163.442,20.226,1530.548,-1162.067,33.184,panel);
  for(let j=0;j<16;j++){
    const x=1505.164+j*2.01;
    B(x,-1163.551,20.314,x+1.954,-1163.348,33.067,blue);
    for(let k=0;k<4;k++)B(x-.031,-1163.594,20.553+k*3.168,x+1.98,-1163.496,20.634+k*3.168,panel);
  }
}

