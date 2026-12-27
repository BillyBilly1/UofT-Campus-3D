// Southern glass meeting rooms added by Diamond Schmitt in 2011–12.
// The outer point-supported veil projects beyond both the office glass
// and the two floor plates. Three vestibules continue under the west return.
import {
  B, M, v, X, Y, Z, face, panel, quad, rod, tri, place, glazing, door, emitter, oak, lead, cream,
  ash, brass, iron, zinc, chalk, lamp,
} from '../../axis-north/fabric.js';
import { label,enamel } from '../../yonge-mid/finishes.js';
import { ymcaApron } from '../../../../../simulation/campus/quad-east.js';
import { silver } from './assembly.js';

const ink=new M(0x262c2e,.364),strip=new M(0x46616b,.48),aluminium=new M(0xbabdbb,.474);
const red=new M(0xbb1936,.37),orange=new M(0xd98435,.396),cyan=new M(0x1396a6,.39);
const sky=new M(0x3380b9,.389),plum=new M(0xa92c58,.325),lime=new M(0x93ad3c,.294);
const white=new M(0xe8e6db,.0212),blue=new M(0xb1e7ea,-8.365),pearl=new M(0xb4d9e1,-8);
const stone=new M(0xb3aa9c,.0216),paving=new M(0xa6998e,.0214),terrazzo=new M(0xa5796c,.0216);
const conference=new M(0xbfb9a8,.37914),desk=new M(0xac8658,.0218);
const {x:origin,y:front,plaza,top,left,right,stepStart,going,rail}=ymcaApron;
function letterY(x,y,z,w) {
  const p=(u,t)=>v(x+u*w,y,z+t*w);
  const relief=(a,b,c,d)=>{
    const back=[a,b,c,d],front=back.map(q=>q.sub(Y.scale(.039)));
    quad(...back,red);
    quad(front[3],front[2],front[1],front[0],red);
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      quad(back[j],back[i],front[i],front[j],red);
    }
  };
  // Folded solid stem and inverted triangle, separated by a narrow clear slit.
  relief(p(-.47,1),p(-.176,1),p(.124,.438),p(-.165,.438));
  relief(p(-.165,.438),p(.124,.438),p(.124,.028),p(-.165,.028));
  const outside=[[-.142,1],[.472,1],[.156,.467]],inside=[[.036,.891],[.276,.891],[.155,.695]];
  for(let i=0;i<3;i++) {
    const n=(i+1)%3;
    relief(p(...outside[i]),p(...outside[n]),p(...inside[n]),p(...inside[i]));
  }
}
function vestibules(){
  const a=-7.24,b=4.396;
  const positions=[-5.621,-1.511,2.534];
  panel(a,b,5.797,top,4.413,conference);
  B(a,-.027,top-.113,b,5.864,top,stone);
  B(a,-.091,4.344,b,5.866,4.509,cream);
  for(const x of [a,b]){
    face(v(x,0,top),Y.scale(5.804),Z.scale(3.474),white);
    B(x-.049,-.091,top,x+.049,.151,4.32,aluminium);
  }
  for (const [l,r,tint]of [[a,-6.464,cyan],[-4.768,-3.734,orange],[-3.677,-2.373,sky],[-.647,.463,lime],[.537,1.673,plum],[3.405,b,ink]]) {
    B(l,.096,top,r,.13,3.328,tint);
    if(tint===ink) {
      label('CENTRAL YMCA',(l+r)/2,.058,3.062,r-l-.094,.093,chalk);
      for(const h of [2.7,2.319,1.956,1.645]) {
        panel(l+.129,r-.206,.067,h,h+.043,white);
        panel(l+.131,r-.314,.067,h-.097,h-.073,white);
      }
    } else {
      // Opaque art panels outside the vestibules, kept unoccupied.
      for(let k=0;k<4;k++)panel(l+.123,r-.107,.085,1.178+k*.071,1.197+k*.071,white);
    }
    for(const x of [l,r])B(x-.036,-.043,top,x+.036,.214,3.453,aluminium);
  }
  panel(a,b,.083,3.411,4.339,glazing(-6));
  for(const z of [top+.071,3.336,3.451,4.341])B(a,-.059,z,b,.143,z+.081,aluminium);
  for(const x of positions) {
    door(x,.018,top,1.681,2.351,silver);
    door(x,2.177,top,1.686,2.353,silver);
    for(const t of [-.864,.881]){
      B(x+t-.046,-.058,3.424,x+t+.047,.12,4.395,aluminium);
      face(v(x+t,.168,top+.19),Y.scale(1.97),Z.scale(2.132),blue);
    }
    B(x-.201,-.107,3.341,x+.221,-.037,3.416,ink);
    B(x-.772,.821,4.294,x+.76,.976,4.334,lamp);
    B(x-.773,.238,top,x+.781,1.934,top+.016,lead);
    B(x-.67,2.639,4.308,x+.632,2.807,4.346,lamp);
    for(const t of [-.413,.429]) {
      rod(v(x+t,-.069,2.228),v(x+t,-.093,2.228),.072,lime,8);
      for(const z of [1.444,2.312])B(x+t-.304,-.073,z,x+t+.298,-.062,z+.026,white);
    }
    emitter(v(x,.859,3.397),3.557,1.074,0xfff1d9);
  }
  for (const x of [a+1.337,a+2.968,b-1.014]){
    B(x-.419,4.298,top,x+.431,5.053,2.031,desk);
    B(x-.461,4.224,2.031,x+.455,5.141,2.111,white);
    B(x-.146,4.287,2.107,x+.18,4.593,2.473,ink);
  }
}
function chair(x,y,z) {
  B(x-.208,y-.237,z+.389,x+.211,y+.22,z+.477,strip);
  B(x-.212,y-.268,z+.427,x+.209,y-.185,z+.953,strip);
  rod(v(x,y,z),v(x,y,z+.392),.046,zinc,7);
  for(let j=0;j<4;j++){
    const a=Math.PI*(j+.37)/2;
    rod(v(x,y,z+.086),v(x+.253*Math.cos(a),y+.252*Math.sin(a),z+.028),.027,zinc,5);
  }
}
function upperRooms() {
  const l=-3.941,r=3.957,cut=-1.979,glass=-1.707;
  for (const [z,h]of [[4.931,9.305],[9.711,14.117]]) {
    panel(l,r,4.571,z,h,conference);
    B(l,cut,z-.397,r,4.573,z,white);
    B(l,cut,h-.194,r,4.573,h,white);
    B(l,cut-.061,z-.128,r,cut+.073,z+.068,strip);
    panel(l,r,glass,z,h-.194,blue);
    for(const x of [l,r]){
      face(v(x,glass,z),Y.scale(-glass),Z.scale(h-z-.15),glazing(-6));
      face(v(x,0,z),Y.scale(4.59),Z.scale(h-z),white);
      B(x-.057,glass-.091,z,x+.058,glass+.061,h,strip);
      B(x-.047,-.084,z,x+.044,.055,h,strip);
    }
    for(const x of [-2.141,.026,2.188])B(x-.039,glass-.107,z,x+.039,glass+.071,h,strip);
    for(const a of [z+.119,h-.433])B(l,glass-.062,a,r,glass+.049,a+.056,aluminium);
    for (const x of [-2.956,-1.456,.026,1.513,2.965])
      for (const y of [-.707,1.096,2.896])rod(v(x,y,h-.244),v(x,y,h-.171),.122,lamp,8);
    if(z<8){
      for(const [a,b]of [[-3.614,-.35],[.348,3.629]]) {
        B(a,-.266,z+.691,b,.891,z+.788,desk);
        for(const x of [a+.263,b-.269])B(x-.073,-.167,z,x+.073,.79,z+.697,aluminium);
      }
      for(const x of [-3.067,-1.977,-.947,.927,1.959,3.088]) {
        chair(x,-.779,z);
        B(x-.288,.577,z+.981,x+.291,.687,z+1.338,ink);
        panel(x-.258,x+.263,.568,z+1.012,z+1.31,strip);
        B(x-.052,.59,z+.772,x+.061,.647,z+1.062,aluminium);
        B(x-.189,.481,z+.791,x+.188,.715,z+.843,zinc);
      }
      for(const x of [-2.331,.007,2.312]){
        B(x-.939,3.696,z,x+.957,4.373,z+1.227,stone);
        B(x-.932,3.618,z+1.226,x+.954,4.377,z+1.321,desk);
      }
    } else {
      B(-2.738,.462,z+.714,2.482,1.868,z+.831,oak);
      for(const x of [-2.042,1.823])B(x-.173,.578,z,x+.182,1.751,z+.742,zinc);
      for(const x of [-2.126,-1.041,0,1.077,2.124])chair(x,-.008,z);
      B(-1.344,4.382,z+1.557,1.448,4.487,z+3.088,ink);
      panel(-1.27,1.359,4.374,z+1.62,z+3.025,strip);
    }
    emitter(v(0,-.328,h-1.379),6.29,.961,0xfff3e3);
  }
  B(l,-1.947,14.101,r,1.412,14.487,white);
  B(l-.103,-2.09,14.474,r+.086,.217,14.564,strip);
}
function veil(){
  const xs=[-4.45,-2.226,0,2.226,4.45], levels=[4.124,5.861,8.095,10.191,12.347,14.487,15.696];
  const y=-2.436;
  for(const x of xs) {
    B(x-.034,y-.034,4.097,x+.036,y+.059,15.713,strip);
    for(const z of levels) {
      rod(v(x,y-.039,z),v(x,y+.383,z),.044,zinc,7);
      for (const s of [-1,1]) for (const t of [-1,1]){
        const u=x+s*.139,h=z+t*.133;
        if(Math.abs(u)>4.421||h<4.12||h>15.696)continue;
        rod(v(x,y+.096,z),v(u,y+.054,h),.018,silver,5);
        rod(v(u,y+.081,h),v(u,y-.058,h),.033,aluminium,7);
      }
    }
  }
  for(const z of levels){
    B(-4.462,y-.047,z-.031,4.462,y+.073,z+.031,strip);
    for(const x of [-4.444,4.444])B(x-.031,y,z-.043,x+.037,.049,z+.049,strip);
  }
  for(let j=1;j<levels.length;j++){
    const z=levels[j-1],h=levels[j];
    for(let k=1;k<xs.length;k++)panel(xs[k-1]+.032,xs[k]-.032,y,z+.026,h-.026,pearl);
    for(const x of [-4.444,4.444])face(v(x,y,z+.023),Y.scale(-y),Z.scale(h-z-.041),pearl);
  }
  for(const x of [-3.882,-2.166,0,2.169,3.885])
    for(const z of [4.595,9.347,14.434])B(x-.069,y,z-.051,x+.069,-1.791,z+.041,strip);
  letterY(3.193,y-.096,4.728,2.039);
  label('20',5.263,-.089,3.519,.781,.384,ink);
  for (const x of [8.118,14.313]){
    B(x-.218,-.22,3.981,x+.223,.031,4.259,strip);
    B(x-.182,-.229,3.939,x+.184,-.002,4.006,lamp);
  }
}
function rack(x,y,n) {
  for(let i=0;i<n;i++) {
    const u=x+i*.682;
    for(const v0 of [-.477,.477]) {
      rod(v(u,y+v0,plaza),v(u,y+v0,plaza+.749),.033,iron,6);
      B(u-.123,y+v0-.049,plaza,u+.124,y+v0+.043,plaza+.053,zinc);
    }
    for(let j=0;j<8;j++){
      const p=q=>v(u,y+.477*Math.cos(Math.PI*q/8),plaza+.756+.303*Math.sin(Math.PI*q/8));
      rod(p(j),p(j+1),.033,iron,6);
    }
  }
}
function steps() {
  const rise=(top-plaza)/5;
  B(-13.989,-14.767,.106,15.051,0,plaza,paving);
  for(let x=-13.701;x<14.911;x+=1.884)face(v(x,-14.712,plaza+.004),X.scale(.017),Y.scale(14.716),ash);
  for(let d=-14.346;d<-.146;d+=1.842)face(v(-13.971,d,plaza+.006),X.scale(28.973),Y.scale(.013),ash);
  for(let i=0;i<5;i++) {
    const z=plaza+(i+1)*rise,d=stepStart+going*i;
    B(left,d,.193,right,d+going+.018,z,stone);
    B(left-.011,d-.017,z-.044,right+.011,d+.066,z+.003,silver);
    B(left-.008,d+.076,z-.019,right+.01,d+.117,z+.006,ash);
  }
  const edge=stepStart+going*5;
  B(left,edge,.133,right,.019,top,terrazzo);
  B(right,edge,.155,rail,.033,top,stone);
  for(let a=left+.418;a<right;a+=.802)
    face(v(a,edge,top+.005),X.scale(.014),Y.scale(-edge),ash);
  for(let a=edge+.35;a<0;a+=.803)face(v(left,a,top+.005),X.scale(right-left),Y.scale(.013),ash);
  for (const x of [left+.122,-2.378,right-.107]){
    const a=v(x,stepStart-.368,plaza+.862),b=v(x,edge+.052,top+.926);
    rod(a,b,.039,silver,8);
    rod(v(x,stepStart-.368,plaza),a,.034,silver,8);
    rod(b,v(x,edge+.831,top+.926),.039,silver,8);
    rod(v(x,edge+.831,top+.911),v(x,edge+.831,top),.036,silver,8);
    rod(v(x,stepStart-.604,a.z),a,.037,silver,7);
  }
  for(const x of [left-.316,rail+.239]){
    B(x-.223,stepStart-.097,.091,x+.201,.072,top+.524,stone);
    B(x-.244,stepStart-.126,top+.507,x+.224,.083,top+.581,cream);
  }
  const {rampToe}=ymcaApron;
  const p=v(right,rampToe,plaza);
  const diag=v(0,edge-rampToe,top-plaza);
  face(p,X.scale(rail-right),diag,stone);
  for (const x of [right+.038,rail-.059]) {
    tri(v(x,rampToe,plaza),v(x,edge+.01,plaza),v(x,edge+.02,top+.014),paving);
    const a=v(x,rampToe,plaza+.931);
    rod(a,a.add(diag),.041,silver,7);
    for(let j=0;j<=6;j++){
      const q=a.add(diag.scale(j/6));
      rod(q,q.sub(Z.scale(.953)),.033,silver,6);
    }
  }
  rack(-11.679,-7.618,7);
  rack(8.237,-5.338,7);
  for(const x of [-7.706,8.796]){
    const y=-11.031;
    rod(v(x,y,plaza),v(x,y,plaza+.032),.936,lead,20);
    for(let j=0;j<12;j++){
      const t=Math.PI*j/6,p=r=>v(x+r*Math.cos(t),y+r*Math.sin(t),plaza+.047);
      rod(p(.324),p(.907),.019,zinc,5);
    }
  }
  // Tall freestanding information panel at the edge of the landing.
  const x=10.871,y=-11.784;
  B(x-.895,y,plaza,x+.918,y+.257,6.507,silver);
  B(x-.859,y-.064,.581,x+.871,y+.039,6.456,white);
  letterY(x,y-.084,4.981,1.373);
  label('CENTRAL YMCA',x,y-.089,4.626,1.526,.128,ink);
  for(const z of [4.14,3.506,2.906]){
    for(const h of [0,.092,.178])panel(x-.631,x+.217+h,y-.081,z-h,z-h+.031,strip);
  }
  B(x-.908,y-.077,.48,x+.933,y+.271,.623,strip);
}
export function communityEntrance() {
  place(v(origin,front),X,()=>{
    steps();
    vestibules();
    upperRooms();
    veil();
  });
}
