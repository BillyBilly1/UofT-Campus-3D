// Lash Miller. A102, issued August 2023, shows the retained St George
// entrance behind the hoarding. Keep an open leaf pair on either side
// of the vestibule to connect the two established walking approaches.
import { flue } from '../flues.js';
import { M,V,B,rod,pole,quad,wall,steel,frame,stone,chalk,block,group,
  reveal,glazing,upperPane,shopPane,grille,sign,rail,parapet,sub } from './details.js';
import { emitter,hedge } from '../design.js';
import { stair } from './stairs.js';
import { forecourt } from './chemical-garden.js';
import { fan } from './energy.js';
const buff=new M(0xa77658,0.0215),cement=new M(0xb4ada1,0.0214),
  copper=new M(0x654443,0.0219),shadow=new M(0x3b2b2a,0.38),
  bronze=new M(0x7a6248,0.417),pale=new M(0xc6bdaf,0.473),
  precast=new M(0x9c8d76,0.0214),silver=new M(0x9fa9aa,0.478),
  exhaust=new M(0x54585a,0.341), white=new M(0xd1d0c9,0.36),
  paving=new M(0xb5aca2,0.0224),lighting=new M(0xfff3dd,1.595),
  dark=new M(0x353438,0.391),black=new M(0x222627,0.294);

function portal(f,n,g,opened=[]){
  const w=f.width,d=w/n;
  const leaf=(q,t)=>{
    q.panel(0,t,g+0.089,g+2.436,0,glazing(shopPane));
    for(const a of [0,t])q.ledge(a-0.033,a+0.033,g,g+2.426,-0.074,0.018,bronze);
    for(const [z,h] of [[0.019,0.306],[0.932,1.043],[2.283,2.452]])q.ledge(0,t,g+z,g+h,-0.071,0.039,pale);
    q.ledge(0.068,t-0.075,g+0.97,g+1.006,0.024,0.134,bronze);
  };
  for(let i=0;i<n;i++){
    const a=d*i,b=d*(i+1);
    if(opened.includes(i)){
      const h=i===opened[0]?a:b;
      const m=f.at(h,0),p=f.at(h,0,d*0.965);
      leaf(wall(m.x,m.y,p.x,p.y),d*0.962);
    }else leaf(sub(f,a,b),d);
  }
  f.panel(0,w,g+2.437,g+3.365,0,glazing(shopPane));
  for(let k=0;k<=n;k++)f.ledge(k*d-0.04,k*d+0.04,g+2.406,g+3.395,-0.082,0.062,pale);
  f.ledge(0,w,g+2.365,g+2.486,-0.149,0.075,bronze);
  f.ledge(0,w,g+3.327,g+3.635,-0.262,0.106,precast);
}

export function vestibule(){
  const g=0.172;
  B(425.889,-49.087,0.116,431.021,-43.275,g,new M(0x847f74,0.0213));
  B(425.886,-48.134,g,431.004,-45.146,g+0.009,new M(0x49423a,0.219));
  B(431.021,-49.116,0.089,443.811,-36.385,0.168,paving);
  B(425.858,-49.091,3.695,439.241,-36.41,4.026,cement);
  B(439.153,-49.186,3.632,439.382,-36.322,4.218,metalEdge);
  for(const y of [-46.198,-39.281]){
    B(433.994,y-0.269,0.135,434.935,y+0.269,3.788,precast);
    B(433.943,y-0.307,0.127,434.989,y+0.307,0.39,cement);
    block(433.955,y-0.291,434.936,y+0.29);
  }
  for(const [x,a,b] of [[431.106,-43.242,-43.6],[431.106,-48.304,-49.198],[426.012,-43.237,-45.371],[426.012,-48.308,-49.18]]){
    B(x-0.114,b,0.111,x+0.149,a,3.749,cement);
  }
  portal(wall(431.228,-43.602,431.228,-48.306),5,g,[2,3]);
  portal(wall(426.082,-45.373,426.082,-48.306),3,g,[0,1]);
  // Stair 100 behind the tall sidelight. The staggered slabs are
  // visible through three inner leaves and through the east glazing.
  B(425.722,-43.341,0.141,425.983,-36.489,3.926,buff);
  B(425.851,-36.652,0.169,431.07,-36.352,3.953,buff);
  const side=wall(431.034,-36.499,431.034,-43.31);
  side.panel(0,side.width,g,3.727,0,glazing(shopPane));
  for(let k=0;k<=5;k++)side.ledge(k*1.36-0.047,k*1.36+0.047,g,3.787,-0.085,0.055,silver);
  for(const h of [0.171,1.202,3.504])side.ledge(0,6.816,h,h+0.102,-0.121,0.081,silver);
  B(425.802,-43.484,0.125,427.016,-43.193,3.764,precast);
  portal(wall(429.957,-43.316,427.036,-43.316),3,g);
  B(429.968,-43.464,0.127,431.19,-43.16,3.813,precast);
  for(let j=0;j<11;j++){
    const y=-41.641+j*0.309,z=0.326+j*0.164;
    B(426.362,y,z-0.136,428.252,y+0.315,z,cement);
    B(428.597,y,4.067-z-0.136,430.657,y+0.315,4.067-z,cement);
  }
  B(426.083,-38.255,1.808,430.913,-36.437,2.047,cement);
  for(const [x,a,b] of [[428.17,0.219,2.057],[428.741,3.723,2.036]])
    rail(wall(x,-41.549,x,-38.279),0,3.264,a,b,0,steel,5);
  block(425.829,-43.361,431.129,-36.476);
  for(const x of [427.142,429.627,432.723,436.591]){
    B(x-0.116,-47.859,3.636,x+0.116,-45.016,3.721,lighting);
    emitter(new V(x,-46.27,3.514),5.621,6.471,0xffecd1,2);
  }
}

const metalEdge=new M(0x908980,0.412);
function ribbons(f,n,lo,hi,colour,pitch=1.143,depth=1.441){
  const w=f.width;
  for(let k=0;k<n;k++){
    const a=w*k/n,b=w*(k+1)/n;
    reveal(f,a+0.049,b-0.041,lo,hi,{frame:silver,divisions:Math.max(1,Math.round((b-a)/pitch)),depth,plane:-0.161,sill:false});
    f.ledge(a-0.055,a+0.059,lo-0.043,hi+0.033,-0.217,0.071,colour);
    f.ledge(a,b,lo-0.079,lo+0.021,-0.192,0.091,steel);
    f.ledge(a,b,hi-0.037,hi+0.058,-0.193,0.079,steel);
  }
}
function upperFloors(f,w){
  // The two added storeys turn the corner in red-brown ribbed metal.
  // The bottom two floors are brick with narrow continuous lights.
  for(const [a,b] of [[10.707,13.611],[15.236,17.619],[19.262,19.636]]){
    f.ledge(0,w,a,b,-0.292,0.224,copper);
    for(let u=0.031;u<w;u+=0.563)f.ledge(u,u+0.022,a,b,0.216,0.255,shadow);
  }
  for(const z of [13.598,17.615])ribbons(f,Math.round(w/5.43)||1,z,z+1.691,copper,1.481,1.833);
  f.ledge(0,w,19.54,19.778,-0.514,0.317,metalEdge);
}

export function georgeLabs(){
  group('Lash Miller / St George laboratory and bronze return');
  const f=wall(443.781,-49.233,443.533,-106.479),w=f.width;
  // The city parcel includes the whole end of the structure. Split the
  // blind end wall from the bands and setback spanning the old arcade.
  const end=7.52;
  f.ledge(w-end,w,0.059,19.591,-3.264,0.174,buff);
  f.ledge(w-end-0.062,w+0.033,19.483,19.78,-3.337,0.263,cement);
  for(const [a,b] of [[0.08,3.482],[4.764,9.165],[10.573,10.834]])f.ledge(0,w-end,a,b,-0.31,0.011,buff);
  const g=sub(f,0,w-end);
  for(const [z,h] of [[3.471,4.782],[9.153,10.588]])ribbons(g,8,z,h,precast);
  for(let k=0;k<=8;k++){
    const x=(w-end)*k/8;
    f.ledge(x-0.104,x+0.104,0.142,10.772,-0.286,0.19,cement);
    if(k%2===0)f.ledge(x+0.134,x+0.168,0.362,10.827,-0.083,0.139,bronze);
  }
  f.ledge(0,w-end,0.106,0.443,-0.296,0.075,greyBase);
  upperFloors(g,w-end);
  const ret=wall(431.215,-49.218,443.783,-49.233);
  for(const [a,b] of [[0.134,3.463],[4.781,9.153],[10.538,10.789]])ret.ledge(0,ret.width,a,b,-0.344,0.041,buff);
  for(const [z,h] of [[3.454,4.807],[9.137,10.586]])ribbons(ret,2,z,h,cement,1.139,0.911);
  upperFloors(ret,ret.width);
  // The glazed bridge above the five doors is recessed behind the
  // projecting end of the metal-clad upper wing.
  const bridge=wall(434.964,-43.047,434.964,-49.209);
  bridge.ledge(0,6.19,3.883,6.055,-0.397,0.061,precast);
  reveal(bridge,0,6.164,6.039,17.031,{divisions:5,frame:silver,depth:2.391,plane:-0.144,blind:false});
  for(let j=0;j<13;j++)bridge.ledge(0,6.164,6.238+j*0.861,6.302+j*0.861,-0.189,0.063,silver);
  bridge.ledge(0,6.196,16.996,17.333,-0.371,0.267,cement);
  B(430.823,-49.247,17.041,435.065,-43.198,17.273,cement);
  B(431.091,-43.215,3.988,438.987,-36.452,18.673,buff);
  B(431.045,-43.331,18.576,439.111,-36.441,18.917,cement);
  // Continue the roof back to the independently surveyed mechanical storey.
  B(440.976,-106.471,19.174,443.632,-49.216,19.412,greyBase);
  B(438.911,-43.36,3.879,439.147,-36.38,4.276,cement);
  B(439.047,-43.242,4.177,439.081,-41.842,8.919,buff);
  B(439.238,-43.227,0.146,439.642,-36.383,0.617,cement);
  hedge(new V(439.627,-42.882,0.598),new V(439.627,-36.664,0.598),0.887,0.946,0x385022,22);
  for(const y of [-51.91,-53.041,-54.172]){
    const x=447.29;
    for(const t of [x-0.332,x+0.332])pole(t,y,0.132,0.908,0.029,silver);
    rod(new V(x-0.334,y,0.911),new V(x+0.334,y,0.911),0.029,silver);
    block(x-0.361,y-0.022,x+0.36,y+0.026);
  }
}
const greyBase=new M(0x8c8780,0.0213);

export function southStair(){
  group('Lash Miller / southeast stair and service projection');
  const h=stair(11,true);
  B(434.757,-110.157,0.137,440.147,-105.361,h,cement);
  B(440.122,-110.155,0.135,442.373,-106.441,h,cement);
  const f=wall(434.786,-105.479,434.786,-110.241);
  f.ledge(0,4.754,0.018,h,-0.232,0.115,precast);
  for(const [a,b] of [[0,0.961],[3.098,4.756]])f.ledge(a,b,h,4.558,-0.231,0.159,buff);
  reveal(f,0.942,3.109,h+0.017,h+2.737,{frame:metalEdge,blind:false,depth:2.884,glass:glazing(shopPane),divisions:2,transom:0.78,sill:false});
  f.ledge(0,4.762,h+2.707,23.429,-0.332,0.027,buff);
  f.ledge(0.683,3.449,h+2.635,h+2.86,-0.181,1.193,cement);
  for(const k of [1.901,2.171])f.ledge(k,k+0.035,h+0.79,h+1.43,0.021,0.142,steel);
  block(434.554,-109.935,434.885,-105.455);
  const front=wall(434.818,-110.21,417.949,-110.303);
  front.ledge(0,front.width,-0.027,23.339,-0.454,0.032,buff);
  for(const [a,b] of [[4.396,4.699],[10.514,10.762],[18.971,19.375],[23.238,23.454]])
    front.ledge(0,front.width,a,b,-0.226,0.139,cement);
  // Southern projection located in the city boundary at x430.25–434.8.
  B(430.226,-112.831,0.081,434.818,-110.199,18.962,buff);
  B(430.118,-112.942,18.935,434.967,-110.08,19.183,cement);
  const projection=wall(434.841,-112.86,430.184,-112.86);
  for(const y of [2.833,8.803,14.652])grille(projection,1.369,3.253,y,y+0.716,0.059,exhaust);
  // #166 at 41, 43 and 45 seconds. Five lines of silver handrails
  // and the branch-shaped marker on the brick return, west of the door.
  for(const x of [436.918,438.623,440.328]){
    rail(wall(x,-110.162,x,-112.628),0,2.466,h,0.155,0,silver,5);
    block(x-0.044,-112.633,x+0.044,-110.148);
  }
  B(434.818,-110.174,4.008,440.387,-105.331,4.514,shadow);
  B(434.811,-110.238,4.467,440.341,-105.462,4.694,copper);
  B(434.783,-105.537,4.177,440.267,-105.16,19.282,shadow);
  B(435.424,-109.614,3.952,436.687,-109.188,4.085,lighting);
  emitter(new V(435.965,-109.248,3.85),5.759,6.148,0xffead2,2);
  const over=wall(443.684,-106.483,440.248,-106.483);
  over.ledge(0,3.461,0.114,10.632,-0.277,0.069,buff);
  const glass=wall(443.718,-106.617,434.82,-106.617);
  for(const [a,b] of [[10.625,11.013],[14.796,15.114],[18.981,19.46]])
    glass.ledge(0,glass.width,a,b,-0.346,0.148,white);
  for(const a of [11.005,15.112]){
    reveal(glass,0,glass.width,a,a+3.873,{frame:steel,divisions:6,plane:-0.146,depth:1.989,tint:0x50666b,blind:false});
    glass.ledge(0,glass.width,a+1.726,a+1.789,-0.178,0.071,steel);
  }
  const plaque=wall(434.819,-112.912,430.179,-112.912);
  grille(plaque,0.617,1.857,0.926,2.416,0.033,steel,0.123);
  const q=(x,y)=>plaque.at(x,y,0.149);
  for(const i of [-1,1]){
    const p=q(2.537,4.349);
    rod(p,q(1.144,4.519+i*0.481),0.038,dark,7);
    for(let j=0;j<5;j++){
      const x=1.192+j*0.248,y=4.523+i*(0.465-j*0.072),t=4.522+i*(0.816-j*0.083);
      rod(q(x,y),q(x-0.181,t),0.021,shadow);
      rod(q(x-0.181,t),plaque.at(x-0.181,t,0.206),0.109,dark,10);
    }
  }
  for(const [x,y,u,v] of [[434.879,-110.171,435.225,-110.171],[442.334,-110.159,442.335,-106.411]]){
    rail(wall(x,y,u,v),0,Math.hypot(x-u,y-v),h,h,0,steel,8);
    block(x-0.031,y-0.031,u+0.031,v+0.031);
  }
  B(440.254,-106.488,0.067,443.501,-105.352,10.692,buff);
  B(407.586,-105.441,0.133,417.962,-105.217,19.241,buff);
  for(const x of [409.612,413.922]){
    B(x,-105.581,0.064,x+0.226,-105.296,19.387,cement);
    const f=wall(x+3.786,-105.47,x+0.292,-105.47);
    for(const h of [4.697,11.325,17.66])grille(f,0.263,3.111,h,h+0.762,0.072,steel);
  }
}

export function plantWall(f,i,h){
  // 139731 sits on 139727. The older ground-level skin generated
  // apartment windows in this mechanical volume.
  const w=f.width;
  f.panel(0,w,19.372,h,0,greyBase);
  if(i===0||i===2){
    for(let k=0;k<14;k++){
      let a=k*w/14,b=a+w/14;
      f.ledge(a,a+0.109,23.372,h,-0.033,0.133,silver);
      if(k%4!==0)grille(f,a+0.174,b-0.136,24.367,26.893,0.021,exhaust,0.227);
      else f.ledge(a+0.125,b-0.059,23.462,27.631,-0.042,0.081,metalEdge);
    }
  }else grille(f,1.413,w-1.306,24.012,26.917,0.075,metalEdge);
  parapet(f,h,silver);
}

export function ducts(){
  group('Lash Miller / exhaust gallery and north plant');
  // Three large capped exhausts on the south edge in #166 158–183 s.
  B(360.869,-44.036,27.451,373.569,-38.702,31.722,metalEdge);
  B(360.744,-44.202,31.621,373.822,-38.657,31.937,white);
  for(let x of [363.401,367.106,370.83]){
    const y=-42.394;
    pole(x,y,31.899,33.296,0.697,steel,16);
    rod(new V(x,y,33.126),new V(x,y,34.071),0.741,white,24,1.384);
    pole(x,y,34.063,35.659,1.358,white,28);
    pole(x,y,35.611,35.743,1.393,silver,28);
    // Rolled edge and crowned, jointed weather cover. This is a
    // closed cap, unlike the narrow open pipes by the east stair.
    pole(x,y,35.741,35.781,1.288,dark,28);
    rod(new V(x,y,35.771),new V(x,y,35.918),1.233,exhaust,28,0.273);
    pole(x,y,35.898,35.948,0.297,silver,16);
    for(let k=0;k<14;k++){
      const a=k*Math.PI/7;
      const p=(r,h)=>new V(x+r*Math.cos(a),y+r*Math.sin(a),h);
      rod(p(0.288,35.922),p(1.239,35.777),0.014,steel,4);
      rod(p(1.314,35.731),p(1.314,35.775),0.037,white,6);
      if(k%2===0){
        rod(p(1.341,34.152),p(1.341,35.671),0.037,silver,5);
        rod(p(0.719,33.176),p(1.371,34.071),0.03,silver,5);
      }
    }
    for(let h of [34.313,35.253])pole(x,y,h,h+0.048,1.363,silver,28);
  }
  for(let j=0;j<3;j++){
    const x=409.317+j*4.127;
    const p=new V(x,-40.438,33.162);
    rod(new V(x,-38.569,30.959),p,0.392,silver,12);
    flue(x,-40.438,33.149,3.724,0.367,{metal:true,material:white,rim:metalEdge,
      section:[[0,1.072],[0.47,0.953],[0.48,1.03],[0.5,1.03],[0.512,0.952],[0.91,0.886],
        [0.924,1.104],[0.988,1.104],[1,0.978]],bore:0.821});
  }
  for(let i=0;i<30;i++){
    const x=336.815+i*3.061;
    B(x,-36.812,30.959,x+1.989,-34.318,31.875,metalEdge);
    for(let k=0;k<4;k++)B(x+0.109+0.474*k,-37.013,31.849,x+0.44+0.474*k,-34.581,32.162,white);
    B(x+0.083,-34.183,31.451,x+2.317,-34.131,31.502,steel);
  }
  for(let j=0;j<15;j++){
    const a=336.859+j*6.099;
    rail(wall(a,-42.458,a+6.1,-42.458),0,6.1,30.983,30.983,0,metalEdge,4);
  }
  for(const [x,y] of [[411.48,-94.33],[414.63,-92.56],[411.7,-67.47],[414.77,-67.53],[411.19,-82.46],[413.68,-82.47]]){
    B(x-1.211,y-1.223,19.359,x+1.212,y+1.221,20.532,metalEdge);
    fan(x,y,20.519,1.111);
  }
  for(let j=0;j<3;j++)for(let k=0;k<2;k++)fan(434.876-j*3.376,-20.833+k*3.147,20.631,1.042);
  B(413.774,-97.468,23.312,417.817,-92.068,24.241,white);
  for(let i=0;i<2;i++)for(let j=0;j<3;j++)fan(415.038+i*1.567,-93.178-j*1.536,24.219,0.657);
  for(let i=0;i<3;i++)for(const x of [421.73,428.335]){
    const y=-59.118-i*13.786;
    for(let j=0;j<2;j++){
      flue(x,y-j*1.195,28.408,2.215,0.256,{metal:true,material:silver,rim:metalEdge});
    }
    B(x-0.663,y-1.933,27.86,x+0.721,y+0.665,28.419,white);
  }
}

export function chemistry(){
  ducts();
  southStair();
  chemistryReturn();
}

// Survey 139727 has a six-facet, convex west return around the court.
// Above the low window strip is a cantilevered reddish metal bay.
export function chemistryReturn(){
  group('Lash Miller / curved laboratory overlooking the east garden');
  const outline=[[407.032,-62.211],[405.832,-59.153],[404.771,-55.824],[404.413,-52.122],
    [404.881,-49.106],[406.204,-45.664],[407.433,-43.379]];
  const center=new V(407.166,-53.513,10.712);
  for(let j=1;j<outline.length;j++){
    const [x,y]=outline[j-1],[u,v]=outline[j],f=wall(x,y,u,v),w=f.width;
    // Metal bay and soffit wrap around above the western laboratory.
    upperFloors(f,w);
    const p=f.at(0,10.717,0.211),q=f.at(w,10.717,0.211);
    quad(p,q,center,center,copper);
    const a=new V(p.x,p.y,19.617),b=new V(q.x,q.y,19.617),c=new V(407.242,-53.578,19.617);
    quad(b,a,c,c,metalEdge);
    if(j===3){
      f.ledge(0,0.711,0.075,3.691,-0.421,0.038,buff);
      f.ledge(2.961,w,0.075,3.691,-0.421,0.038,buff);
      f.ledge(0.715,2.978,3.252,3.712,-0.421,0.038,buff);
      f.ledge(0,w,3.59,10.761,-0.448,0.125,buff);
    }else{
      f.ledge(0,w,0.065,3.487,-0.276,0.043,buff);
      ribbons(f,1,3.47,4.779,precast,1.156,Math.max(0.48,406.949-x));
      f.ledge(0,w,4.761,10.764,-0.403,0.064,buff);
    }
    f.ledge(0,0.106,0.139,10.786,-0.223,0.095,cement);
  }
  const f=wall(404.741,-55.805,404.409,-52.14);
  // Recess the west door between the lab coat return and the stairs.
  const g=sub(f,0.114,3.572,0.065);
  for(const [x,u] of [[0,0.516],[2.895,3.471]])g.ledge(x,u,0.127,3.421,-0.021,0.344,cement);
  g.ledge(0,3.462,3.167,3.449,-0.052,1.126,metalEdge);
  reveal(g,0.501,2.907,0.169,3.211,{frame:metalEdge,plane:0.077,divisions:2,
    transom:0.73,depth:2.019,sill:false,glass:glazing(shopPane)});
  g.ledge(0.54,2.862,1.024,1.135,0.073,0.187,bronze);
  block(404.42,-55.697,404.957,-52.178);
  B(403.53,-55.724,0.135,404.728,-52.341,0.182,paving);
  emitter(g.at(1.75,3.056,0.681),5.263,4.661,0xffe5c0,2);
  forecourt();
}
