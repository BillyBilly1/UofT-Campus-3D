// 417 Bloor St W. Adam Wynne's March 2021 photograph establishes the
// Edwardian house. The signs and terrace use the later Woojoo photos.
// Local x increases to the west. Positive y runs south, into the shop.
import {B,v,X,Y,place,rod,panel,quad,tri,glazing,span,opening,door,cream,zinc,ash,lead,brass,oak,brick,slate} from '../bloor/detail.js';
import {bar,colour,ebony,metal,bone,glass,disc,luminous,walnut,pot,leaf,lemon} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {bottle} from './shop-room.js';
import {woojooSteps as steps} from '../../../../simulation/campus/bloor.js';

const render=colour(0xa49a87,.0214),mortar=colour(0xc4b2a1,.0212),wood=colour(0x766c5b,.0218),
  trim=colour(0xcbbda4,.0218),siding=colour(0x575051,.0218),blue=colour(0x1a426c,.32),
  glow=colour(0x427eff,1.67),tile=colour(0x393735,.0214),clay=colour(0x8f4534,.0215),
  green=colour(0x397151,.42),copper=colour(0x8c6d5f,.41),soot=colour(0x2d2726,.0218);
const beam=(x,y,z,a,b,c,r,m)=>rod(v(x,y,z),v(a,b,c),r,m,7);
function gable(w,d){
  const l=2.44,r=w,c=(l+r)/2,foot=8.64,peak=11.91;
  // Gable wall with two genuinely open attic lights and a short cap.
  const line=(x)=>peak-(peak-foot)*Math.abs(x-c)/(c-l);
  const slots=[l,4.996,5.812,6.124,6.942,r];
  for(let i=0;i<5;i++){
    const a=slots[i],b=slots[i+1],window=i===1||i===3;
    panel(a,b,0,7.032,window?8.074:9.364,render);
    if(window){
      opening((a+b)/2,0,8.074,9.364,b-a,9.364,render,trim,false,1,i+7);
      B(a-.082,-.12,8.015,b+.082,.188,8.088,mortar);
    }
  }
  // Close the two shoulders above the bay, leaving no back-facing wedge.
  const x1=l+(c-l)*.724/(peak-foot),x2=r-(r-c)*.724/(peak-foot);
  for(const [a,b]of [[l,x1],[x2,r]]){
    // The gable edge is the top limit for these strips.
    B(a,-.047,8.574,b,.034,9.364,render);
    B(a,-.075,9.317,b,.34,9.389,mortar);
  }
  tri(v(x1,0,9.364),v(x2,0,9.364),v(c,0,peak),render);
  tri(v(r,d,foot),v(l,d,foot),v(c,d,peak),clay);
  B(c-.294,.011,peak-.267,c+.294,.347,peak+.327,render);
  B(c-.369,-.034,peak+.277,c+.369,.393,peak+.371,mortar);
  for(const [a,b,za,zb]of [[l-.113,c,foot-.101,peak],[c,r+.113,peak,foot-.101]]){
    const point=(x,y,z)=>v(x,y,z);
    const p=point(a,-.14,za),q=point(b,-.14,zb),u=point(b,d+.128,zb),t=point(a,d+.128,za);
    quad(p,q,u,t,slate);
    const drop=v(0,0,-.095);
    quad(t.add(drop),u.add(drop),q.add(drop),p.add(drop),soot);
    for(const [f,g]of [[p,q],[q,u],[u,t],[t,p]])quad(f.add(drop),g.add(drop),g,f,lead);
    for(let j=0;j<3;j++){
      const z=.061*j;
      beam(a,-.159,za-z,b,-.159,zb-z,j?.039:.065,j===2?mortar:zinc);
    }
    for(let j=1;j<21;j++){
      const t=j/21,x=a+t*(b-a),z=za+(zb-za)*t;
      beam(x,-.119,z,x,d+.134,z,.013,lead);
    }
  }
  beam(c,-.133,peak,c,d+.16,peak,.093,ash);
  for(const x of [l-.079,r+.079])beam(x,-.18,foot-.113,x,d+.121,foot-.113,.08,zinc);
  for(const [x,y]of [[3.59,6.9],[8.331,17.823]]){
    B(x-.249,y-.481,line(x)-.404,x+.249,y+.481,11.749,clay);
    for(const a of [11.54,11.747])B(x-.302,y-.553,a,x+.302,y+.532,a+.129,mortar);
    for(const s of [-1,1])bar(x,y+s*.209,11.864,.233,.143,pot,9);
  }
  // The narrower east part sits under a lower shed roof.
  quad(v(0,-.127,6.786),v(l,-.127,7.318),v(l,d,7.318),v(0,d,6.786),slate);
  for(const y of [0,d]) {
    const p=v(0,y,6.746),q=v(l,y,6.746),r=v(l,y,7.314);
    tri(p,q,r,siding);tri(p,r,q,siding);
  }
  B(0,-.128,6.678,l,d,6.791,siding);
  B(l-.034,.026,7.22,l,d,foot,clay);
  beam(.004,-.145,6.78,l,-.145,7.321,.064,zinc);
  beam(0,0,6.78,0,d,6.78,.063,zinc);
}
function bay(){
  const points=[[4.224,0],[4.958,-.461],[6.693,-.461],[7.437,0]];
  B(4.173,.006,4.847,7.479,1.33,4.931,wood);
  B(4.155,.001,6.862,7.483,1.222,6.941,trim);
  panel(4.19,7.486,1.329,4.918,6.898,colour(0x58493d));
  for(const x of [4.215,7.425])B(x-.02,0,4.855,x+.024,1.35,6.959,wood);
  for(let i=0;i<3;i++)span(points[i],points[i+1],w=>{
    for(const z of [4.754,4.809,4.913,6.783,6.854,6.957,7.023])
      B(-.029,-.107,z,w+.029,.068,z+.079,z>6.9?copper:trim);
    for(const x of [0,w-.112]){
      B(x,-.043,4.93,x+.112,.059,6.82,trim);
      B(x+.019,-.064,4.96,x+.072,-.019,6.791,cream);
    }
    panel(.089,w-.086,.042,4.963,6.824,glazing(-6));
    for(let j=0;j<4;j++){
      const x=.164+j*.043;
      B(x,.106,4.994,x+.039,.139,6.785,j%2?mortar:cream);
    }
    B(-.019,-.147,7.027,w+.019,.649,7.121,copper);
    B(-.001,-.079,4.731,w+.001,.627,4.792,lead);
    for(let j=0;j<4;j++)B(.027+w*j/4,-.153,7.09,.041+w*j/4,.503,7.143,ash);
  });
}
function porch(){
  const {n,run,rise,lip,base}=steps,h=base+rise*n,foot=616.09-lip;
  // Six treads, two inclined handrails, stone landing and an inset door.
  B(.096,foot+n*run-.01,.001,2.428,.611,h,ash);
  for(let j=0;j<n;j++){
    const y=foot+j*run,z=base+(j+1)*rise;
    B(.45,y,.01,2.083,y+run+.014,z,ash);
    B(.423,y-.019,z-.042,2.112,y+run,z,mortar);
    B(.461,y+.023,z,2.077,y+.049,z+.004,lead);
  }
  for(const x of [.463,2.064]){
    for(const [y,z]of [[foot+.068,base+rise],[foot+n*run,h],[.014,h]])
      bar(x,y,z,.887,.033,wood);
    beam(x,foot+.048,base+rise+.881,x,foot+n*run,h+.883,.047,wood);
    beam(x,foot+n*run,h+.883,x,.09,h+.883,.047,wood);
  }
  for(const [a,b]of [[0,.429],[2.103,2.452]]){
    B(a,-.151,.133,b,.452,4.011,wood);
    for(const [z,t]of [[h,.093],[h+.12,.031],[3.639,.084],[3.772,.064]])B(a-.046,-.218,z,b+.044,.38,z+t,trim);
    for(let x=a+.044;x<b-.039;x+=.064)B(x,-.161,h+.224,x+.015,-.149,3.62,soot);
  }
  B(.409,.011,3.68,2.162,.507,3.919,metal);
  for(const [a,b]of [[.421,.678],[1.879,2.118]])B(a,-.052,h,b,.499,3.719,siding);
  door(1.275,.386,h,1.203,2.561,wood);
  B(.04,.428,h-.063,2.431,5.76,h,tile);
  panel(.029,2.439,4.612,h,4.36,siding);
  for(const x of [.779,1.262,1.73])bar(x,.411,3.531,.114,.042,luminous,9);
  B(0,-.263,3.807,2.442,.381,5.049,siding);
  for(let i=0;i<10;i++)B(.008,-.202-.027*i,4.96-i*.087,2.431,.014,5.039-i*.087,i%2?siding:wood);
  B(-.052,-.532,4.071,2.47,.224,4.149,lead);
  B(.034,-.469,4.933,2.456,.175,5.003,mortar);
  for(const x of [.051,1.21,2.37])B(x-.061,-.392,4.992,x+.068,.274,6.673,trim);
  for(const x of [.126,1.279]){
    panel(x,x+1.033,-.275,5,6.642,glass);
    panel(x,x+1.05,.693,5,6.691,soot);
    B(x,-.28,6.348,x+1.024,-.209,6.412,trim);
    for(let i=0;i<9;i++)B(x+.719+i*.036,-.139,5.019,x+.75+i*.036,-.104,6.629,i%2?trim:cream);
  }
  for(const x of [.033,2.399])B(x-.039,-.337,4.991,x+.041,.778,6.672,wood);
  B(-.099,-.626,6.603,2.537,.189,6.791,copper);
  B(-.171,-.656,6.681,2.594,.148,6.728,metal);
  for(let i=0;i<5;i++)B(.09+.526*i,-.635,6.786,.119+.526*i,.194,6.812,zinc);
  for(let i=0;i<4;i++)bar(2.264,-.181,2.007+i*.201,.19,.026,zinc);
  disc(2.285,-.188,2.91,.145,brass,17,1.22);
  type('417',2.285,-.204,2.907,.201,.092,ebony,1,.02);
}
// 우주분식. The individual illuminated strokes sit off the navy sign.
function fascia(){
  const center=5.832;
  B(3.62,-.177,3.762,8.014,.153,4.569,blue);
  B(3.591,-.231,4.532,8.034,.042,4.593,metal);
  for(const x of [3.903,7.783]){
    B(x-.049,-.105,4.519,x+.052,.083,4.678,lead);
    beam(x,-.088,4.644,x,-.574,4.644,.017,zinc);
    rod(v(x,-.574,4.644),v(x,-.549,4.559),.037,lead,9,.099);
    bar(x,-.547,4.535,.023,.077,luminous,9);
  }
  const stroke=(j,...pts)=>{
    const dot=(x,z)=>v(4.157+j*.873+x*.051,-.231,3.994+z*.051);
    for(let i=2;i<pts.length;i+=2)rod(dot(pts[i-2],pts[i-1]),dot(pts[i],pts[i+1]),.026,luminous,7);
  };
  const circle=Array.from({length:17},(_,i)=>[5+2.81*Math.cos(i*Math.PI/8),6.75+2.047*Math.sin(i*Math.PI/8)]).flat();
  stroke(0,...circle);stroke(0,0,3.07,10,3.07);stroke(0,5,3.07,5,-.7);
  stroke(1,1,8.9,9,8.9);stroke(1,5,8.8,4,6.8,1,4.9);stroke(1,5,8.8,6,6.8,9,4.9);
  stroke(1,0,3.07,10,3.07);stroke(1,5,3.07,5,-.56);
  stroke(2,1.7,9,1.7,5.6,8.3,5.6,8.3,9);stroke(2,1.7,7.37,8.3,7.37);
  stroke(2,0,4.1,10,4.1);stroke(2,5,4.1,5,1.762);stroke(2,1.61,2.22,1.61,-.37,8.6,-.37);
  stroke(3,.1,4.29,2.32,6.08,3.17,8.91,4.21,6.02,6.63,4.21);
  stroke(3,8.76,9.37,8.76,3.477);stroke(3,1.32,2.05,8.76,2.05,8.76,-.58);
  type('WOOJOO BUNSIK',center,-.217,3.873,2.161,.112,bone,1,.038,bone,0,.121);
  // A planet with an inclined elliptical ring also marks the entrance.
  for(const [x,y,z,s]of [[1.269,-.561,3.754,.221],[8.471,-.204,2.861,.171],[7.193,4.433,2.928,.16]]){
    B(x-.607,y+.076,z-.319,x+.605,y+.219,z+.29,blue);
    for(let i=0;i<23;i++)for(const ring of [false,true]){
      const p=t=>v(x+s*(ring?1.76:1)*Math.cos(t),y+(ring?.051:0),z+s*((ring?.42:1)*Math.sin(t)+(ring?.603:0)*Math.cos(t)));
      rod(p(i*2*Math.PI/23),p((i+1)*2*Math.PI/23),.014,ring?glow:luminous,6);
    }
  }
}
function restaurant(){
  const floor=steps.base+steps.rise*steps.n;
  B(2.394,.029,floor-.093,9.626,8.249,floor,tile);
  B(2.365,.019,4.472,9.626,8.261,4.627,wood);
  B(.044,4.731,floor,9.611,4.879,4.51,render);
  for(let i=0;i<13;i++)B(2.65+i*.5,.021,floor,2.656+i*.5,4.72,floor+.003,mortar);
  for(const x of [2.527,9.529])B(x,.244,floor,x+.047,4.873,4.479,render);
  for(const z of [3.915,4.394])B(2.66,4.632,z,9.478,4.729,z+.037,glow);
  B(3.07,3.12,floor,6.654,3.731,2.233,soot);
  for(let j=0;j<67;j++)B(3.096+j*.053,3.073,floor+.07,3.133+j*.053,3.177,2.207,j%4===0?wood:siding);
  B(3.094,3.048,1.846,6.672,3.177,1.877,glow);
  B(3.027,3.034,2.212,6.702,3.867,2.278,ebony);
  for(let j=0;j<5;j++){
    const a=2.949+j*.765;
    B(a,3.496,3.116,a+.756,3.569,3.923,ebony);
    B(a+.016,3.481,3.15,a+.741,3.507,3.893,colour(0x254fa9,1.18));
    type(['BUNSIK','RICE','NOODLES','SNACKS','DRINKS'][j],a+.379,3.461,3.792,.58,.072,luminous,0,.018);
    for(let i=0;i<10;i++){
      const h=3.208+i*.053;
      B(a+.061,3.467,h,a+.374+(i*3+j)%7*.031,3.483,h+.009,bone);
      B(a+.591,3.467,h,a+.685,3.483,h+.009,cream);
    }
  }
  for(let i=0;i<9;i++)bottle(3.24+i*.106,3.524,2.277,.278+.044*(i%3),[pot,green,lemon][i%3]);
  for(let i=0;i<4;i++)bar(4.824+.158*i,3.367,2.278,.181,.06,bone,9,.073);
  for(const x of [3.153,4.44,5.928,7.417,8.957])bar(x,1.428,4.411,.067,.078,luminous,10);
  B(6.969,4.213,1.151,8.845,4.678,1.553,soot);
  for(let i=0;i<3;i++)B(6.988+.612*i,4.194,1.55,7.591+.612*i,4.62,1.609,wood);
  for(const [x,z]of [[7.99,3.29],[8.623,2.926],[8.639,3.69]]){
    const point=i=>v(x+.36*Math.cos(i*Math.PI/3),4.528,z+.36*Math.sin(i*Math.PI/3));
    for(let i=0;i<6;i++)rod(point(i),point(i+1),.041,ebony,6);
  }
  for(const x of [4.691,6.614]){
    B(x-.421,.573,1.909,x+.427,1.11,1.962,walnut);
    bar(x,.884,floor,.81,.052,metal,8);
    bar(x,.732,1.964,.065,.171,bone,12,.218);
    for(let j=0;j<7;j++)bar(x+.075*Math.cos(j),.732+.066*Math.sin(j),2.03,.061,.034,j%3?pot:leaf);
  }
}
function terrace(){
  B(.053,-2.846,.006,9.465,.028,steps.base,ash);
  for(let i=0;i<17;i++){
    const a=2.612+i*.382;
    B(a,-2.627,steps.base,a+.377,-.012,.237,i%3?wood:walnut);
  }
  for(const x of [2.584,4.015,5.59,7.146,9.183]){
    B(x-.052,-2.651,.153,x+.051,-2.527,1.221,oak);
    B(x-.083,-2.687,1.199,x+.087,-2.506,1.268,walnut);
  }
  for(const z of [.304,1.115])B(2.612,-2.628,z,9.169,-2.568,z+.054,metal);
  for(let i=0;i<39;i++)bar(2.722+i*.166,-2.604,.338,.798,.013,ebony,6);
  for(const x of [4.023,6.425,8.114]){
    const y=-1.059;
    bar(x,y,.208,.743,.049,metal);bar(x,y,.948,.055,.372,ebony,17);
    bar(x,y,.233,.046,.231,metal,12);
    for(const s of [-1,1]){
      const u=x+.374*s,t=y+.611*s;
      bar(u,t,.663,.051,.227,green,13);
      for(const k of [-1,1])for(const q of [-1,1]){
        beam(u+k*.193,t+q*.178,.24,u+k*.128,t+q*.116,.683,.015,green);
        if(q===s)beam(u+k*.128,t+q*.116,.677,u+k*.197,t+q*.208,1.082,.017,green);
      }
      B(u-.212,t+s*.196-.014,.962,u+.212,t+s*.196+.014,1.103,green);
    }
  }
  B(2.55,-2.673,.497,5.861,-2.643,1.187,blue);
  type('NOW',2.938,-2.701,1.003,.521,.149,lemon,0,.043);
  type('OPEN',2.935,-2.701,.767,.523,.15,bone,0,.043);
  type('WOOJOO BUNSIK',4.56,-2.699,.883,2.299,.235,bone,1,.03);
  for(let i=0;i<4;i++){
    const x=6.308+i*.724;
    B(x-.344,-2.682,.524,x+.344,-2.636,1.157,blue);
    disc(x,-2.709,.844,.279,bone,19,.83);
    for(let k=0;k<22;k++){
      const a=k*2.4,r=.047*Math.sqrt(k);
      disc(x+r*Math.cos(a),-2.72-.002*k,.844+r*.759*Math.sin(a),.065,[pot,leaf,walnut,lemon][(i+k)%4],8,.791);
    }
  }
}
export function woojoo(w,d){
  const wall=(a,b,z,h,m=clay)=>B(a,0,z,b,.201,h,m);
  gable(w,d);
  porch();
  wall(2.436,w,.002,1.711);
  wall(2.436,3.869,1.711,3.759);
  wall(7.717,w,1.711,3.759);
  wall(2.436,w,3.759,4.804);
  wall(2.436,4.23,4.804,6.971);
  wall(7.423,w,4.804,6.971);
  wall(2.436,w,6.971,7.041);
  for(const [z,h]of [[1.132,.084],[1.612,.124]])B(2.416,-.083,z,w,.071,z+h,mortar);
  for(let i=0;i<3;i++){
    const a=3.874+i*1.281;
    panel(a,a+1.278,.115,1.734,3.766,glass);
    for(const x of [a,a+1.253])B(x,.037,1.712,x+.034,.152,3.758,ebony);
    B(a,-.038,3.378,a+1.287,.129,3.461,metal);
    B(a,-.033,1.731,a+1.286,.125,1.817,siding);
  }
  for(const x of [3.36,8.28]){
    B(x-.136,-.053,3.177,x+.144,.042,3.298,metal);
    beam(x,-.235,3.234,x,.038,3.234,.031,soot);
    bar(x,-.236,3.091,.166,.071,metal);
    bar(x,-.236,3.082,.028,.065,luminous);
  }
  for(const x of [2.607,9.281]){
    bar(x,-.117,.256,6.812,.046,zinc);
    for(const z of [.717,2.44,5.928])B(x-.068,-.18,z,x+.069,.036,z+.05,wood);
  }
  bay();
  fascia();
  restaurant();
  terrace();
  // There is no street photograph of the south and most of the side
  // elevation. The service openings and rear sash count are estimates.
  for(const [x,y,t,h]of [[w,0,1,8.64],[0,d,-1,6.747]])place(v(x,y),Y.scale(t),()=>{
    B(.001,.007,.003,d,.179,1.566,clay);
    B(.001,.007,1.566,4.793,.179,h,clay);
    B(4.793,.007,1.566,d,.179,4.782,clay);
    for(let i=0;i<5;i++){
      const a=4.793+i*(d-4.793)/5,b=4.793+(i+1)*(d-4.793)/5,c=(a+b)/2;
      panel(a,c-.45,0,4.782,h,clay);panel(c+.45,b,0,4.782,h,clay);
      panel(c-.45,c+.45,0,4.782,5.039,clay);
      opening(c,0,5.039,6.401,.9,h,clay,mortar,false,1,42+i);
    }
  });
  B(.001,d-.13,.004,w,d,6.782,clay);
  B(2.44,d-.136,6.759,w,d,8.648,clay);
  B(.013,0,.019,w,d,.131,ash);
  for(let i=0;i<4;i++){
    const a=3.34+i*1.72;
    B(a-.486,d,4.746,a+.486,d+.089,6.288,metal);
    B(a-.399,d+.02,4.809,a+.388,d+.097,6.213,slate);
    B(a-.471,d+.061,5.509,a+.466,d+.123,5.573,cream);
    B(a-.556,d,4.619,a+.56,d+.188,4.774,mortar);
  }
}
