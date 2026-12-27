// 19 Ursula Franklin. Use the two doors seen on approach from Huron,
// not a fictitious centre door under the Anthropology lettering.
import { M,V,B,rod,pole,quad,frame,steel,stone,chalk,glazing,shopPane,black,reveal,wall,sub,group,rail,
  sign,parapet,postSign,grille,block,gravel } from './details.js';
import { stair } from './stairs.js';
import { postAndRing } from '../cycling.js';
import { emitter } from '../design.js';
import { label } from '../design.js';
import { X } from '../../../../simulation/campus/coordinates.js';
import { fan } from './energy.js';

const red=new M(0x924f40,0.0215), spandrel=new M(0x423e37,0.32),
  curb=new M(0xb8b4a8,0.0214),white=new M(0xe2e1d7,0.27),
  glassBlock=new M(0x7bafa3,-1.47),aluminium=new M(0xbcc0bd,0.45);
const left=320.912,right=335.222;

function lights(f,a,b){
  // Grouted joints are set in front of the translucent green blockwork.
  f.ledge(a,b,0.762,4.113,-0.482,-0.311,glassBlock);
  f.panel(a,b,0.762,4.113,-0.269,glazing());
  const n=Math.max(1,Math.round((b-a)/0.231));
  for(let k=0;k<=n;k++){
    const x=a+(b-a)*k/n;
    f.panel(x-0.012,x+0.012,0.762,4.113,-0.243,aluminium);
  }
  for(let k=0;k<15;k++)f.panel(a,b,0.762+0.227*k,0.781+0.227*k,-0.239,aluminium);
}
function door(f,u){
  lights(f,u-2.611,u-1.069);
  lights(f,u+1.069,u+2.611);
  reveal(f,u-1.069,u+1.069,0.771,4.136,{frame:aluminium,divisions:2,transom:0.721,
    plane:-0.46,glass:glazing(shopPane),depth:3.178,blind:false});
  f.panel(u-1.061,u+1.061,0.772,4.11,-3.566,new M(0xe4d7b9,-1.453));
  for(const dir of [-1,1]){
    const x=u+dir*0.131;
    f.ledge(u+dir-0.075,u+dir+0.075,0.729,3.221,-0.534,-0.304,white);
    f.ledge(x-0.017,x+0.017,1.472,2.026,-0.446,-0.232,steel);
  }
  f.ledge(u-0.044,u+0.044,0.773,3.117,-0.559,-0.313,white);
  f.ledge(u-1.06,u+1.06,0.767,1.031,-0.499,-0.308,aluminium);
  f.ledge(u-1.092,u+1.092,3.089,3.237,-0.466,-0.296,white);
  f.ledge(u-0.49,u+0.49,3.533,3.693,-0.482,-0.277,new M(0xfff6d8,1.56));
  emitter(f.at(u,3.573,0.017),4.728,2.24,0xd3ffdc,2);
}
function frontage(f){
  const w=f.width,A=left-f.o.x,D=right-f.o.x;
  f.ledge(0,w,-0.12,0.772,-1.16,0,curb);
  for(const [a,b] of [[0,A-2.611],[D+2.611,w]]){
    reveal(f,a,b,0.772,4.113,{divisions:4,transom:0.434,frame:aluminium,plane:-0.219,depth:1.628});
    f.panel(a,b,0.79,2.159,-0.351,new M(0x898579,0.23));
    f.panel(a,b,2.17,2.686,-0.353,spandrel);
  }
  for(const x of [0.17,A-2.835,A+2.724,D-2.724,D+2.835,w-0.17])
    f.ledge(x-0.186,x+0.186,0.064,4.149,-1.208,0.129,white);
  door(f,A);door(f,D);
  const a=A+2.611,b=D-2.611;
  reveal(f,a,b,0.771,4.136,{divisions:7,plane:-0.072,frame:steel,blind:false,depth:4.731,glass:glazing()});
  f.panel(a,b,0.778,4.091,-4.713,new M(0xc39472,-1.422));
  for(let j=0;j<4;j++){
    const u=a+0.561+j*1.996;
    f.ledge(u,u+1.242,0.761,1.683,-2.919,-2.11,spandrel);
    f.ledge(u-0.071,u+1.308,1.686,1.74,-3.051,-1.978,steel);
    f.ledge(u-0.027,u+1.273,3.939,4.058,-3.114,-2.912,new M(0xffedd0,1.53));
  }
  label('Anthropology',f.at((a+b)/2,3.012,0.068),X.scale(-1),6.414,0.624,0.048,frame);
  f.ledge(-0.32,w+0.28,4.103,4.396,-0.927,1.186,white);
  f.ledge(-0.32,w+0.28,4.317,4.395,1.112,1.247,steel);
}
export function anthropology(f,i,z,h){
  const w=f.width,front=i===0,loading=i===6||i===2;
  if(front)frontage(f);
  else if(loading){
    const c=w/2;
    f.panel(0,w,z,4.369,0,red);
    f.ledge(c-1.822,c+1.822,0.149,3.728,0,0.081,spandrel);
    for(let j=0;j<18;j++)f.panel(c-1.766,c+1.766,0.278+0.186*j,0.452+0.186*j,0.095,steel);
    f.ledge(c-2.334,c+2.334,3.721,3.949,-0.146,1.768,frame);
    f.ledge(c-2.118,c+2.118,3.648,3.724,0.32,0.413,new M(0xffeccb,1.533));
  }else if(w<4.63){
    f.panel(0,w,z,h,0,red);parapet(f,h,white);return;
  }else{
    f.panel(0,w,z,0.891,0,curb);
    f.panel(0,w,3.623,4.412,0,red);
    const n=Math.round(w/3.659);
    for(let j=0;j<n;j++){
      const l=w*j/n,r=w*(j+1)/n;
      f.panel(l,l+0.513,0.881,3.634,0,curb);
      f.panel(r-0.513,r,0.881,3.634,0,curb);
      reveal(f,l+0.513,r-0.513,0.881,3.634,{frame,divisions:2,transom:0.69});
    }
  }
  if(front||i===1||i===9){
    const a=front?4.913:i===1?2.276:3.519,b=w-(front?4.861:i===1?3.214:2.016);
    const n=front?9:i===1?8:10;
    f.panel(0,a,4.366,h,0,red);
    f.panel(b,w,4.366,h,0,red);
    f.panel(a,b,4.366,4.786,0,red);
    const pitch=(h-4.992)/4;
    for(let j=0;j<n;j++){
      const p=a+j*(b-a)/n,q=a+(j+1)*(b-a)/n;
      f.ledge(p-0.112,p+0.112,4.734,h,-0.298,0.038,red);
      for(let k=0;k<4;k++){
        const lo=4.786+k*pitch,hi=lo+pitch;
        reveal(f,p+0.112,q-0.112,lo,hi-0.178,{transom:0.238,frame:steel,plane:-0.159,
          depth:1.76,tint:k<2?0x242326:0x3c4249,sill:false});
        f.panel(p+0.112,q-0.112,lo,lo+0.819,-0.271,spandrel);
        f.ledge(p+0.111,q-0.108,hi-0.178,hi,-0.349,0.014,red);
        for(const x of [p+0.123,q-0.155])f.ledge(x,x+0.034,lo,hi-0.163,-0.165,-0.049,aluminium);
      }
    }
    f.ledge(b-0.119,b+0.096,4.723,h,-0.249,0.018,red);
  }else{
    f.panel(0,w,4.364,h,0,red);
    if(w>4.6){
      for(let j=0;j<4;j++)grille(f,0.911,w-0.929,5.627+3.776*j,7.146+3.776*j,0.036,frame);
    }
  }
  f.ledge(-0.37,w+0.372,h-0.257,h+0.064,-0.248,0.478,white);
  f.ledge(-0.391,w+0.389,h+0.064,h+0.153,-0.263,0.512,steel);
}

// A low group of patinated forms on thin legs, approximated from the
// entrance photos. Leave a clear walk from one flight to the other.
function forecourt(){
  const green=new M(0x496e63,0.47),edge=new M(0x658d7a,0.46);
  B(326.408,-199.567,0.123,329.712,-198.145,0.254,curb);
  for(const [x,y,w,h] of [[327.05,-199.23,0.585,2.391],[328.47,-199.06,0.83,2.645],[327.891,-198.57,0.656,2.084]]){
    for(const s of [-1,1]){
      const p=new V(x+w*0.712*s,y+0.119*s,0.231),b=new V(x+w*0.637*s,y+0.123*s,1.256);
      rod(p,b,0.047,green,7,0.127);
      rod(b,b.add(new V(s*0.075,0,h-1.261)),0.191,edge,7,0.032);
    }
    for(let k=0;k<3;k++){
      rod(new V(x-w,y,1.251+k*0.284),new V(x+w,y+0.126,1.416+k*0.327),
        k===1?0.241:0.183,green,7,0.168);
    }
  }
  block(326.533,-199.494,329.672,-198.191);
}

export function anthropologySite(){
  group('Anthropology / Ursula Franklin vestibule and service bays');
  B(316.64,-202.142,0.001,339.38,-196.091,0.159,curb);
  for(let x=317.084;x<339.3;x+=1.249)B(x,-201.968,0.155,x+0.015,-196.211,0.162,gravel);
  for(const [i,x] of [[7,left],[8,right]]){
    const z=stair(i);
    block(x-2.816,-202.37,x+2.811,-201.935);
    for(const s of [-1,1])if(i!==8||s!==1)B(x+s*2.426-0.437,-202.05,0.148,x+s*2.426+0.437,-200.381,z,curb);
  }
  forecourt();
  // Ramp falls east to the lane. The outer flight rail stops short of
  // the shared landing so a player can turn directly into the vestibule.
  const g=wall(337.262,-202.064,344.971,-202.064);
  const p=(u,v)=>g.at(u,0.775-u*0.616/g.width,v);
  quad(p(0,0),p(g.width,0),p(g.width,1.535),p(0,1.535),curb);
  quad(p(0,1.535),p(g.width,1.535),g.at(g.width,0.02,1.535),g.at(0,0.02,1.535),curb);
  for(const v of [0.067,1.532])rail(g,0,g.width,0.775,0.159,v,frame,12);
  B(311.77,-236.86,0.013,347.159,-234.263,0.147,gravel);
  B(315.871,-242.65,0.035,344.581,-236.793,0.153,gravel);
  const plaque=wall(313.476,-200.814,315.479,-200.814);
  for(const x of [0.173,1.83])pole(313.476+x,-200.831,0.078,1.819,0.041,frame);
  plaque.ledge(0,2.003,0.356,1.817,-0.098,0.069,new M(0x192646,0.0219));
  sign(plaque,'19',1.631,1.391,0.347,0.242,0.084,white);
  sign(plaque,'ANTHROPOLOGY',1,0.917,1.531,0.144,0.084,white);
  sign(plaque,'U OF T',1.586,0.474,0.602,0.088,0.084,white);
  for(const x of [323.595,325.044,330.19,331.361])postAndRing(new V(x,-196.571,0.158),X);
  const cast=new M(0xe9b826,0.0219);
  pole(332.357,-196.648,0.144,0.884,0.119,cast,10);
  for(const z of [0.211,0.81])pole(332.357,-196.648,z,z+0.066,0.164,cast);
  rod(new V(332.168,-196.648,0.672),new V(332.548,-196.648,0.672),0.078,cast,10);
  pole(332.357,-196.648,0.865,0.934,0.105,steel);
  block(332.22,-196.789,332.49,-196.531);

  B(317.494,-227.113,19.951,336.951,-207.499,21.579,curb);
  B(317.794,-226.83,21.558,336.673,-207.771,21.633,gravel);
  for(const x of [326.33,329.84,332.23]){
    for(const y of [-213.098,-219.65])B(x,y,21.613,x+0.899,y+0.698,22.19,steel);
  }
  B(322.549,-232.669,19.951,331.117,-227.325,21.244,steel);
  for(let k=0;k<3;k++)fan(324.373+2.446*k,-230.134,21.236,1.174);
  for(const [x,y,t,u] of [[320.19,-206.206,341.548,-205.136],[340.537,-224.634,341.55,-205.329],
    [335.139,-224.649,340.547,-223.914],[329.105,-232.235,341.531,-231.675]])
    B(x,y,20.063,t,u,20.928,white);
}
