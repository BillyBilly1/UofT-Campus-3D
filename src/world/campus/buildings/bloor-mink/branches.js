// Bank entrances at Yonge. Correlate the different historical signs with the current
// addresses before reconstructing the actual mounting details and surrounding joinery.
import { B, M, X, Y, Z, v, pair, place, panel, quad, rod, face, sign, iron, glazing,
  black, zinc, snow, charcoal, bronze, ash, glowing, vitrine, brass, ruby, smoke, lead,
  lamp, oak, cream, lights, cobalt, buff, pale, table, door, stone, emitter } from './fittings.js';
const cinnabar = new M(0xb91225, .291), wine = new M(0x8e1435,.27),
  slate = new M(0x385274,.368), midnight = new M(0x132e58,.404),
  honey = new M(0xeebf6d,.459), shell = new M(0xc0ae96,.0214),
  sandstone = new M(0xb5a58d,.0216), mineral = new M(0x968672,.0212),
  royalPane = new M(0x89c6c1,-6), green = new M(0x287170,.36);
function line(points,y,m,weight=.023) {
  for(let k=1;k<points.length;k++){
    const [x,z]=points[k-1], [u,h]=points[k];
    rod(v(x,y,z),v(u,y,h),weight,m,5);
  }
}
function cardReader(x,y,z) {
  B(x-.087,y-.075,z,x+.087,y+.031,z+.263,black);
  panel(x-.064,x+.065,y-.081,z+.143,z+.24,green);
  for(let j=0;j<3;j++)for(let k=0;k<3;k++)panel(x-.058+k*.041,x-.03+k*.041,y-.082,z+.027+.038*j,z+.046+.038*j,snow);
}
function bankMachine(x,y,mat) {
  B(x-.63,y,.19,x+.63,y+.59,2.43,mat);
  B(x-.471,y-.043,.407,x+.471,y+.016,1.86,ash);
  B(x-.397,y-.063,.871,x+.398,y-.021,1.729,black);
  panel(x-.323,x+.22,y-.071,1.23,1.616,slate);
  for(let j=0;j<3;j++)panel(x-.284,x+.156-j*.061,y-.074,1.41+j*.042,1.429+j*.042,snow);
  B(x-.311,y-.167,.997,x+.19,y-.053,1.073,lead);
  B(x-.223,y-.066,.713,x+.247,y-.034,.792,black);
  cardReader(x+.311,y-.091,1.143);
  B(x-.558,y-.244,1.85,x+.566,y+.133,1.936,iron);
  B(x-.477,y-.177,1.836,x+.473,y-.117,1.865,lamp);
  sign('ATM',x,y-.052,2.053,.515,.186,snow);
}
function couch(x,y,length,mat){
  B(x,y,.204,x+length,y+.743,.46,bronze);
  B(x-.032,y-.011,.434,x+length+.032,y+.743,.631,mat);
  B(x,y+.601,.601,x+length,y+.792,1.127,mat);
  for(const u of [x,x+length])B(u-.086,y-.023,.378,u+.086,y+.792,.892,mat);
  for(let u=x+.68;u<x+length-.31;u+=.68)panel(u,u+.016,y-.018,.452,.626,iron);
}
export function cibc(w){
  // Metal portal above the entrance and tall perpendicular second sign beyond.
  vitrine(0,w,5.761,16,[1,5,11],iron,5.31,buff,.179,.14,1);
  lights(0,w,5.76,10.084,16,iron);
  const x=w*5.5/16;
  B(x-3.87,-.624,3.29,x+3.861,.16,3.672,zinc);
  B(x-1.491,-.459,3.632,x+1.489,.219,6.61,wine);
  sign('CIBC',x-.382,-.499,4.879,1.674,.439,glowing);
  for(const s of pair){
    line([[x+.819,5.48],[x+.821+s*.252,5.113],[x+.819,4.742]],-.51,snow,.069);
  }
  for(const u of [x-3.73,x+3.73,21.29,29.21]){
    B(u-.316,-.183,.145,u+.315,.43,10.076,stone);
    for(let j=0;j<11;j++)panel(u-.286,u+.286,-.191,.807+j*.835,.841+j*.835,ash);
  }
  B(20.67,-.434,3.27,21.95,-.173,9.29,wine);
  for(const [k,c] of [...'CIBC'].entries())sign(c,21.32,-.483,6.967-k*.819,.584,.694,glowing);
  line([[21.32,8.96],[21.701,8.359],[21.32,7.792],[20.939,8.359],[21.32,8.96]],-.493,snow,.083);
  for(let j=0;j<6;j++)B(x-3.28+1.293*j,-.409,3.232,x-3.082+1.293*j,-.238,3.298,lamp);
  for(const u of [x-1.43,x+1.43])cardReader(u,-.026,1.27);
  // Cash machines and glass meeting pods, set back behind the common concourse.
  for(let j=0;j<3;j++)bankMachine(6.41+1.398*j,2.1,wine);
  B(5.51,1.782,2.422,10.172,3.21,2.773,wine);
  for(let j=0;j<3;j++){
    const a=17.59+4.82*j;
    panel(a,a+4.29,1.82,.219,3.74,glazing(-8));
    for(const u of [a,a+4.29])B(u-.05,1.72,.182,u+.05,2.17,3.74,iron);
    B(a,1.713,3.639,a+4.32,4.629,3.801,oak);
    B(a+.231,1.741,3.577,a+4.083,1.909,3.651,lamp);
    B(a+.57,3.92,.181,a+3.71,4.031,3.637,wine);
    consultationDesk(a+2.16,3.061,wine);
    for(let k=0;k<5;k++)panel(a+.13,a+4.11,1.799,1.121+.065*k,1.146+.065*k,plastic);
    for(const u of [a+.801,a+3.481])B(u-.024,1.739,.943,u+.024,1.853,1.773,zinc);
    B(a+.981,3.856,1.929,a+3.252,3.967,2.899,snow);
    for(const u of pair)line([[a+2.129,2.738],[a+2.129+u*.274,2.391],[a+2.129,2.088]],3.784,wine,.057);
    emitter(v(a+2.114,2.112,3.015),4.236,42,0xffdbac,2);
  }
  couch(11.27,3.971,4.29,wine);
  for(const u of [6.41,7.808,9.206]) B(u-.62,1.466,.224,u-.584,2.164,2.408,silver);
  consultationDesk(33.183,2.376,wine);
  consultationDesk(36.656,2.436,wine);
  for(const x of [11.973,14.628]){
    rod(v(x,3.31,.194),v(x,3.31,.669),.048,iron,6);
    rod(v(x,3.31,.669),v(x,3.31,.74),.337,oak,11);
  }
  for(let j=0;j<10;j++)B(9.16+j*.943,1.317,4.737,9.239+j*.943,4.61,4.828,lamp);
}
export function twoEastOffices(w,side){
  // Three broad windows on the short elevation; five on the long elevation.
  // The end buttresses are inset, leaving two narrow windows meeting at the corner.
  const n=side%2?5:3, margin=2.07, step=(w-margin*2)/n;
  const centers=Array.from({length:n+1},(_,i)=>margin+i*step);
  const glass=new M(0x7aa7ad,-7);
  for(let k=0;k<34;k++){
    const z=7.49+k*3.55;
    B(0,-.018,z,w,.807,z+1.192,shell);
    panel(0,w,-.027,z+.083,z+.108,stone);
    panel(.124,w-.124,.132,z+1.192,z+3.55,glass);
    panel(.153,w-.153,1.87,z+1.192,z+3.55,k%5===0?green:slate);
    face(v(.12,.125,z+1.192),X.scale(w-.24),Y.scale(1.752),ash);
    face(v(.12,.125,z+3.55),Y.scale(1.752),X.scale(w-.24),lead);
    for(let j=0;j<n;j++){
      const l=centers[j]+.834,r=centers[j+1]-.834;
      for(let m=1;m<5;m++){
        const t=l+(r-l)*m/5;
        panel(t-.032,t+.032,.047,z+1.192,z+3.55,zinc);
      }
      if((k*5+j+side)%7===2)panel(l,r,.631,z+2.92,z+3.451,ash);
      if((k*7+j*31+side)%5===2)panel(l+.42,r-.71,1.22,z+3.139,z+3.198,lamp);
    }
  }
  for(const a of centers){
    B(a-.831,-.407,7.451,a+.831,.839,128.22,shell);
    B(a-.581,-.493,7.453,a+.581,-.403,128.198,sandstone);
    for(const u of [a-.591,a+.591])panel(u-.036,u+.036,-.506,7.54,128.16,mineral);
    for(let j=0;j<17;j++)panel(a-.562,a+.562,-.504,7.54+j*7.1,7.581+j*7.1,ash);
  }
  B(.053,.047,7.49,.168,.179,128.2,zinc);
}
function rbcSign(x){
  B(x-.979,-1.026,4.51,x+.976,-.661,6.824,midnight);
  const edge=[[-.86,2.21],[.86,2.21],[.86,.32],[.712,.188],[0,.117],[-.712,.188],[-.86,.32],[-.86,2.21]];
  const trace=(pts,m,w)=>line(pts.map(([u,h])=>[x+u,4.49+h]),-1.076,m,w);
  trace(edge,snow,.024);
  sign('RBC',x,-1.093,4.842,1.297,.339,glowing);
  trace([[-.642,1.951],[-.314,2.063],[-.171,1.959],[.129,1.949],[.23,1.811],[.187,1.691],[-.127,1.754],[.021,1.576],[.39,1.367],[.46,.974]],honey,.043);
  trace([[-.62,1.901],[-.493,1.49],[-.041,1.117],[.107,.876]],honey,.044);
  for(const r of [.324,.451]){
    const arc=Array.from({length:12},(_,j)=>[.213+r*Math.cos(j*.258),.921+r*Math.sin(j*.258)]);
    trace(arc,honey,.022);
  }
  B(x+1.249,-1.067,4.754,x+1.312,-.924,6.562,honey);
  sign('RBC ROYAL BANK',x+4.838,-1.036,5.373,6.228,.529,glowing);
}
export function rbc(w,side){
  const west=side===3;
  const bankWidth=west?w:24.206;
  if(side===1){
    vitrine(0,w,7.474,6,3,iron,4.33,sandstone,.179,.14,1);
    return;
  }
  // A granite battered sill runs under the green-tinted corner glazing.
  const divisions=west?4:7;
  const pitch=bankWidth/divisions;
  if(west) B(0,-.113,.145,bankWidth,1.247,.998,mineral);
  else for(const [a,b] of [[0,pitch*4],[pitch*5,bankWidth]]) B(a,-.113,.145,b,1.247,.998,mineral);
  B(0,.417,4.672,bankWidth,5.83,4.846,ash);
  if(west)B(0,.577,.909,bankWidth,5.82,1.033,lead);
  else {
    B(0,.577,.909,pitch*4,5.82,1.033,lead);
    B(pitch*5,.577,.909,bankWidth,5.82,1.033,lead);
    B(pitch*4,3.229,.909,pitch*5,5.82,1.033,lead);
  }
  panel(0,bankWidth,5.774,.222,4.88,slate);
  for(let j=0;j<divisions;j++){
    const a=j*pitch,b=a+pitch;
    const lobby=!west&&j===4;
    if(lobby){
      door((a+b)/2,.493,.183,2.56,2.821,iron);
      panel(a,b,.51,2.98,4.6,royalPane);
      B(a,-.136,.128,b,1.36,.187,slate);
    }else{
      quad(v(a,-.102,.981),v(b,-.102,.981),v(b,.421,1.828),v(a,.421,1.828),sandstone);
      panel(a,b,.437,1.821,4.57,royalPane);
      B(a,.331,1.783,b,.751,1.858,zinc);
      B((a+b)/2-.051,.343,1.83,(a+b)/2+.051,.614,4.573,iron);
    }
    if(j>0){
      B(a-.331,-.119,.176,a+.331,.883,4.697,sandstone);
      B(a-.13,-.153,1.147,a+.13,.158,4.646,shell);
    }
    rod(v(a+.47,-.477,4.292),v(a+.47,-.477,4.382),.093,lamp,7);
    B(a+.17,1.44,4.632,b-.157,1.54,4.689,lamp);
    if(!lobby){
      if(west?j<2:j===2||j===5||j===6) rbcGallery((a+b)/2,pitch,west);
      B(a+.329,2.464,.221,a+.571,2.762,4.651,oak);
      if(j===1&&!west)panel(a+.583,b-.143,3.716,1.414,3.731,green);
    }
  }
  B(west?-.13:-.916,-.946,4.363,bankWidth+(west?.951:0),.627,6.983,midnight);
  B(0,0,6.918,bankWidth,.779,7.502,shell);
  B(0,-.953,4.372,bankWidth,-.813,4.426,iron);
  rbcSign(west?2.38:4.447);
  if(!west){
    // Entrance vestibule ties the street threshold into the raised counter floor.
    for(let k=0;k<5;k++){
      const x=pitch*4+.347,y=1.267+k*.399;
      B(x,y,.196,x+pitch-.74,y+.418,.339+k*.174,sandstone);
      B(x,y-.021,.304+k*.174,x+pitch-.74,y+.029,.341+k*.174,honey);
    }
    for(const x of [pitch*4+.346,pitch*5-.36])rod(v(x,1.267,1.166),v(x,3.234,2.113),.033,zinc,6);
  }
  if(!west){
    const l=bankWidth;
    vitrine(l,w,7.477,4,[1,2],zinc,7.42,stone);
    B(l-.173,-1.678,5.241,w+.047,.281,5.583,silver);
    sign('2 BLOOR EAST',(l+w)*.5,-1.732,5.693,5.77,.613,bronze);
    for(const x of [l+.27,w-.27])B(x-.23,-.017,.148,x+.23,.482,7.504,stone);
    for(let j=0;j<6;j++)B(l+.52+j*1.591,-1.24,5.193,l+.753+j*1.591,-1.028,5.251,glowing);
    B(l+3.071,4.118,.183,l+8.971,5.32,1.241,shell);
    for(let j=0;j<15;j++)B(l+3.241+j*.371,4.082,.214,l+3.412+j*.371,4.118,1.211,oak);
    for(const x of [l+1.77,w-1.43]){
      rod(v(x,1.77,.191),v(x,1.77,.887),.337,ash,9,.461);
      for(let j=0;j<13;j++){
        const a=j*2.41,h=1.24+.173*(j%6);
        rod(v(x,1.77,.87),v(x+.378*Math.cos(a),1.77+.378*Math.sin(a),h),.058,green,5,.121);
      }
    }
  }
}
const silver=new M(0xc4c4c1,.413);
function globe(x,y,z,r){
  const crimson=new M(0xd31f32,.37);
  rod(v(x,y,z),v(x,y-.039,z),r,glowing,18);
  for(const s of pair){
    const p=t=>v(x+r*s*(1.394*t-.601),y-.053,z+r*s*(1.27-.44*Math.cos(t*2.76)));
    for(let j=0;j<9;j++) {
      const a=p(j/9),b=p((j+1)/9);
      quad(a,b,b.add(Z.scale(-.353*s*r)),a.add(Z.scale(-.35*s*r)),glowing);
    }
  }
  B(x-.742*r,y-.088,z-.023,x+.742*r,y-.057,z+.027,crimson);
}
function ringLight(x,y,z,r){
  const p=t=>v(x+r*Math.cos(t*Math.PI/10),y+r*Math.sin(t*Math.PI/10),z);
  for(let j=0;j<20;j++)rod(p(j),p(j+1),.047,glowing,5);
  for(const j of [0,7,13])rod(p(j),p(j).add(Z.scale(1.47)),.013,zinc,4);
  emitter(v(x,y,z-.154),6.79,64,0xffeece,2);
}
export function scotiaBloor(){
  // Branch opened in 2025. The glass upper storeys belong to the fitness facility.
  B(.051,.926,2.93,13.58,1.21,6.33,cinnabar);
  sign('SCOTIABANK',6.846,.741,3.476,6.779,.726,glowing);
  globe(11.84,.713,4.376,.681);
  for(let j=0;j<8;j++)B(.353+1.741*j,.809,4.741,.417+1.741*j,1.117,6.317,ruby);
  for(let j=0;j<29;j++){
    const x=.591+j*.303;
    B(x,4.78,.212,x+.121,5.132,5.32,j%4?bronze:oak);
    if(j%4===1)B(x+.013,4.761,1.61,x+.103,4.789,3.125,lamp);
  }
  B(1.018,2.811,.178,8.672,3.841,1.072,snow);
  for(const x of [1.029,3.303,5.834,8.038]){
    B(x,2.811,1.054,x+.617,3.764,1.367,snow);
    B(x+.123,3.14,1.341,x+.582,3.212,1.671,black);
  }
  B(1.131,2.791,.263,8.472,2.863,.36,lamp);
  sign('SCOTIABANK',4.81,4.594,2.68,4.962,.412,glowing);
  for(let j=0;j<4;j++)ringLight(1.931+j*2.794,1.711,4.942,.751);
  for(const x of [9.612,11.046,12.471])bankMachine(x,4.12,cinnabar);
  for(let j=0;j<6;j++) {
    const x=1.29+j*2.13;
    B(x,2.121,6.872,x+.14,2.242,14.17,zinc);
    fitnessDeck(x,1.649,6.635);
    B(x-.843,3.683,6.712,x+.823,3.941,11.482,x>7?ash:steelScreen);
    B(x-.671,3.611,10.853,x+.683,3.784,10.947,glowing);
    B(x-.061,2.134,10.086,x+.061,2.298,14.753,zinc);
    emitter(v(x,1.073,9.268),5.306,43,0xffddb4,2);
  }
}
export function scotiaYonge(){
  // Glowing Scotia relief is behind the clear curtain at the corner, not a
  // continuous opaque fascia running across the neighbouring entrance.
  B(.183,1.093,.23,3.621,1.408,6.248,cinnabar);
  B(6.83,1.32,3.082,30.982,1.62,6.281,ruby);
  globe(1.917,.934,4.313,.732);
  sign('SCOTIABANK',17.02,.877,3.478,7.364,.769,glowing);
  for(let k=0;k<7;k++) {
    B(9.03+3.422*k,2.51,6.71,9.23+3.422*k,2.939,14.77,bronze);
    fitnessDeck(10.202+3.422*k,1.731,6.677);
    B(9.27+3.422*k,1.17,9.851,11.38+3.422*k,1.32,9.991,lamp);
  }
  for(const x of [7.482,9.061,10.64])bankMachine(x,2.331,cinnabar);
  for(let j=0;j<2;j++){
    const x=20.45+j*5.631;
    couch(x,3.29,4.282,ruby);
    table(x+2.094,2.43);
    ringLight(x+2.103,2.679,4.849,.89);
  }
  B(31.236,.718,.198,32.453,1.006,6.38,cinnabar);
  for(let j=0;j<13;j++)B(31.281+j*.091,.563,1.12,31.31+j*.091,.72,5.88,j%4===1?bronze:ash);
}

// 77 Bloor. The SG Constructors project photographs show white ledges
// wrapping oak columns, post-mounted screens, timber queues, a luminous
// service wall and a lounge with suspended dark globes. Their sight lines
// and exact station positions here are inferred from the storefront grid.
const tdGreen=new M(0x157837,.29), tdLime=new M(0x28c953,1.294),
  walnut=new M(0x754634,.0218), tdBlue=new M(0x354860,.268),
  frosted=new M(0xe8f0ed,1.294), plastic=new M(0xcee6db,.342);
function tdLogo(x,y,z,w){
  B(x-w*.5,y,z,x+w*.5,y+.067,z+w,tdLime);
  B(x-w*.379,y-.017,z+w*.701,x+w*.127,y,z+w*.787,glowing);
  for(const u of [-.183,.041])B(x+u*w,y-.017,z+.202*w,x+(u+.086)*w,y,z+.787*w,glowing);
  const arc=t=>v(x+(.128+.224*Math.cos(t))*w,y-.018,z+(.493+.251*Math.sin(t))*w);
  for(let j=0;j<14;j++)rod(arc(-Math.PI/2+j*Math.PI/14),arc(-Math.PI/2+(j+1)*Math.PI/14),.042*w,glowing,6);
}
function monitor(x,y,z,w,h){
  B(x-w/2,y,z,x+w/2,y+.091,z+h,black);
  panel(x-w*.457,x+w*.457,y-.014,z+h*.085,z+h*.923,frosted);
  tdLogo(x-w*.176,y-.033,z+h*.364,h*.291);
  for(let k=0;k<5;k++)panel(x-.018,x+w*.24-.033*(k%3),y-.025,z+h*(.36+k*.073),z+h*(.398+k*.073),slate);
}
function staffDesk(a,b){
  B(a,4.033,.202,b,5.164,1.127,walnut);
  B(a-.062,3.981,1.127,b+.061,5.182,1.213,snow);
  B(a,4.003,.231,b,4.068,.338,zinc);
  for(const u of [a,b-.091])B(u,3.981,.218,u+.096,4.932,1.211,snow);
  const x=(a+b)/2;
  B(x-.111,4.213,1.214,x+.111,4.463,1.52,iron);
  B(x-.29,4.192,1.391,x+.29,4.266,1.76,black);
  B(x-.066,4.183,1.483,x+.066,4.201,1.586,ash);
  B(x+.498,4.144,1.213,x+.65,4.347,1.298,iron);
  cardReader(x+.572,4.151,1.287);
}
function tdTellers(a,b,n){
  B(a,5.783,.221,b,6.139,4.277,tdGreen);
  B(a,5.593,3.914,b,5.896,4.162,glowing);
  const x=(a+b)*.5;
  tdLogo(x,5.634,1.65,1.864);
  for(const t of pair) {
    const u=x+2.747*t;
    B(u-.866,5.621,1.657,u+.875,5.774,3.457,black);
    panel(u-.782,u+.782,5.611,1.717,3.381,frosted);
    for(let j=0;j<9;j++)panel(u-.661,u+.583-.11*(j%3),5.592,1.913+.117*j,1.938+.117*j,slate);
    B(u-.628,5.58,3.096,u+.392,5.599,3.233,tdGreen);
  }
  for(let j=0;j<n;j++)staffDesk(a+.142+j*(b-a)/n,a+(j+1)*(b-a)/n-.181);
  for(let j=0;j<3;j++){
    const u=a+(j+.5)*(b-a)/3;
    B(u-.242,1.839,.195,u+.242,2.331,5.312,walnut);
    for(let k=0;k<9;k++) B(u-.222+.052*k,1.823,.264,u-.216+.052*k,1.847,5.269,oak);
    rod(v(u,2.066,1.124),v(u,2.066,1.183),.464,snow,12);
    B(u,1.997,2.334,u+.83,2.103,2.435,lead);
    monitor(u+.628,1.907,2.085,1.085,.695);
    if(j!==1)continue;
    const q=(t,z)=>v(u+.621*Math.cos(t*Math.PI/9),2.148-.729*Math.sin(t*Math.PI/9),z);
    for(let k=0;k<9;k++){
      if(k%3===0)rod(q(k,.202),q(k,1.119),.018,brass,6);
      for(let m=0;m<6;m++) {
        const z=.331+m*.135;
        quad(q(k,z),q(k+1,z),q(k+1,z+.074),q(k,z+.074),oak);
      }
    }
    rod(q(9,.202),q(9,1.111),.018,brass,6);
  }
}
function tdLounge(x){
  for(const t of pair){
    const a=x+t*1.399;
    couch(a-.74,3.817,1.48,tdBlue);
    couch(a-.663,1.733,1.326,tdBlue);
    rod(v(a,3.221,.198),v(a,3.221,.689),.077,iron,7);
    rod(v(a,3.221,.688),v(a,3.221,.743),.536,oak,14);
  }
  for(let j=0;j<7;j++){
    const a=x+.523*Math.cos(2.441*j),y=3.018+.484*Math.sin(2.441*j),h=2.311+.249*j;
    rod(v(a,y,h),v(a,y,5.677),.011,black,5);
    rod(v(a,y,h),v(a,y,h-.179),.054,iron,10,.268);
    rod(v(a,y,h-.179),v(a,y,h-.337),.268,iron,10,.206);
    rod(v(a,y,h-.337),v(a,y,h-.344),.194,lamp,10);
  }
  for(let j=0;j<25;j++)B(x-2.227+j*.182,5.966,.237,x-2.151+j*.182,6.201,4.592,walnut);
  monitor(x,5.788,1.378,3.142,1.817);
  emitter(v(x,2.679,3.159),6.134,41,0xffe7cf,2);
}
export function td(w,i,n){
  const front=i===2,bays=n+2;
  vitrine(0,w,7.12,bays,front?[2,3,10]:4,iron,6.341,cream,.179,.55,front?1:2);
  B(.052,.847,.193,w-.034,6.687,.202,lead);
  B(.075,.892,5.264,w-.12,4.036,5.429,cream);
  B(.134,3.996,5.241,w-.112,4.206,5.451,lamp);
  for(let k=0;k<n;k++){
    const a=.191+k*w/n;
    B(a,1.183,5.162,a+.093,3.612,5.291,glowing);
    B(a+1.019,4.317,4.311,a+1.151,6.122,4.417,lamp);
    B(a+.101,4.191,4.471,a+w/n-.207,6.388,4.578,cream);
  }
  for(const j of front?[2,3,10]:[4]){
    const x=(j+.5)*w/bays;
    cardReader(x-w/bays*.5+.085,.347,1.291);
    for(let k=0;k<7;k++)B(x-w/bays*.41,1.397+k*.061,.207,x+w/bays*.41,1.419+k*.061,.213,iron);
  }
  if(front){
    tdTellers(11.318,26.991,6);
    tdLounge(34.346);
    for(let j=0;j<3;j++){
      const x=3.384+j*1.329;
      bankMachine(x,2.971,tdGreen);
      B(x-.624,2.428,.211,x-.591,3.519,2.642,steelScreen);
    }
    B(2.688,2.262,2.446,6.803,3.646,2.783,tdGreen);
    B(2.744,2.343,2.413,6.717,2.464,2.491,lamp);
    tdLogo(8.743,4.011,1.334,1.733);
    B(7.214,4.117,.206,10.433,4.54,4.194,tdGreen);
  }else{
    tdLounge(7.83);
    tdTellers(16.457,27.971,4);
    for(let j=0;j<4;j++){
      const a=28.493+j*4.178,b=a+3.934;
      for(const x of [a,b])B(x-.074,1.819,.194,x+.074,5.919,4.154,walnut);
      panel(a,b,1.824,.239,4.064,glazing(-8));
      for(let k=0;k<4;k++)panel(a+.066,b-.065,1.782,1.142+k*.086,1.181+k*.086,plastic);
      B(a+.092,1.821,3.961,b-.089,5.753,4.146,oak);
      B(a+.182,2.191,3.912,b-.19,2.273,4.016,lamp);
      staffDesk(a+.596,b-.673);
      couch(a+.432,2.481,1.087,tdBlue);
      B(a+2.959,1.791,1.087,a+3.031,1.906,1.932,iron);
    }
  }
}
const steelScreen=new M(0xa0c0b5,-8);
function consultationDesk(x,d,m){
  B(x-.816,d,.196,x+.813,d+.741,.906,m);
  B(x-.846,d-.051,.893,x+.846,d+.771,.978,cream);
  B(x-.264,d+.161,.98,x+.064,d+.389,1.206,iron);
  B(x-.441,d+.108,1.173,x+.221,d+.204,1.58,black);
  B(x-.394,d+.074,1.209,x+.181,d+.13,1.532,slate);
  for(let j=0;j<4;j++)panel(x-.345,x+.084-.048*(j%2),d+.071,1.277+j*.06,1.293+j*.06,snow);
  B(x+.352,d+.174,.984,x+.578,d+.391,1.069,lead);
  cardReader(x+.479,d+.129,1.055);
  for(const t of pair) {
    const u=x+.478*t;
    rod(v(u,d-.631,.229),v(u,d-.631,.608),.036,zinc,7);
    rod(v(u,d-.631,.196),v(u,d-.631,.226),.211,iron,9);
    B(u-.244,d-.871,.577,u+.244,d-.374,.667,m);
    B(u-.244,d-.881,.651,u+.244,d-.821,1.087,m);
  }
}
function rbcGallery(x,w,west){
  const a=x-w*.41,b=x+w*.41;
  // Raised service deck is visible above the bank's sloped granite sill.
  B(a,2.156,1.037,b,3.282,1.971,midnight);
  B(a-.034,2.142,1.937,b+.047,3.311,2.036,cream);
  for(const t of pair){
    const u=x+t*w*.203;
    B(u-.046,2.617,2.031,u+.047,2.897,2.237,zinc);
    B(u-.312,2.546,2.19,u+.312,2.664,2.593,midnight);
    panel(u-.243,u+.247,2.541,2.243,2.538,frosted);
    for(let j=0;j<4;j++)panel(u-.193,u+.11-.032*(j%2),2.526,2.287+.056*j,2.301+j*.056,slate);
    rod(v(u,3.184,3.251),v(u,3.184,4.671),.017,zinc,5);
    rod(v(u,3.184,3.132),v(u,3.184,3.359),.208,lamp,9,.095);
  }
  B(a+.079,4.261,1.044,b-.076,4.498,4.344,west?slate:midnight);
  if(west){
    for(let j=0;j<10;j++)B(a+.189+.243*j,4.172,1.364,a+.237+.243*j,4.271,4.109,honey);
  }else{
    B(a+.151,4.187,3.209,b-.155,4.277,3.226,honey);
    sign('RBC',x,4.126,2.572,1.274,.348,glowing);
  }
  emitter(v(x,2.279,3.914),4.28,46,0xffdfb4,2);
}
function fitnessDeck(x,y,z){
  // Glazed upper floor, with unoccupied cardio equipment. Keep access
  // paths behind the consoles and outside the lower branch vestibule.
  B(x-.679,y-.868,z,x+.679,y+.872,z+.148,iron);
  B(x-.589,y-.759,z+.151,x+.582,y+.79,z+.194,lead);
  for(const s of pair){
    const u=x+s*.52;
    rod(v(u,y+.48,z+.119),v(u,y-.487,z+1.267),.038,silver,7);
    rod(v(u,y-.487,z+1.267),v(u,y+.21,z+1.167),.044,iron,7);
  }
  rod(v(x-.531,y-.48,z+1.228),v(x+.531,y-.48,z+1.228),.061,iron,7);
  B(x-.264,y-.661,z+1.18,x+.273,y-.453,z+1.613,black);
  panel(x-.228,x+.214,y-.665,z+1.286,z+1.574,slate);
  for(let k=0;k<6;k++)panel(x-.177+k*.064,x-.138+k*.064,y-.676,z+1.318,z+1.327+.026*(k%4),frosted);
}
