// Wellesley, eastbound 742–788 s. The west field of orange tags is
// separate from the red and white exhibition on the other side of the
// open gates. No student submissions are reproduced.
import { B, M, v, rod, pole, segment, letters, metal, pale, tri } from './common.js';
import { block } from '../../../../engine/geometry/context.js';

const iron = new M(0x2b2c2c, 0.352), dark = new M(0x262124,0.32),
  orange = new M(0xdc573c,0.223), red = new M(0xad2235,0.247),
  narrow = new M(0x936f4f,0.0217), edge = new M(0xb8b1a4,0.0214),
  line = new M(0xddd5c6,0.0214), led = new M(0xcd333e,1.19);
function rack(x, y) {
  const p = (u, h) => v(x + u, y, h);
  for (const u of [0.093, 2.614]) {
    pole(x + u, y, 0.085, 0.159, 0.127, iron, 8);
    rod(p(u, 0.149), p(u, 0.745), 0.041, red, 7);
    rod(p(u, 0.744), p(u + (u > 1 ? -0.116 : 0.116), 0.86), 0.04, red, 7);
  }
  rod(p(0.19, 0.858), p(2.526, 0.858), 0.042, red, 7);
  rod(p(0.089, 0.188), p(2.629, 0.188), 0.032, red, 7);
  for (let k=0;k<5;k++) {
    const s=0.218+0.461*k;
    rod(p(s,0.849),p(s+0.189,0.197),0.018,red,6);
    rod(p(s+0.189,0.197),p(s+0.448,0.848),0.018,red,6);
  }
  block(x+0.064,y-0.059,x+2.638,y+0.055);
}
function gate(x) {
  const f=segment([x,16.58],[x,18.938]);
  for(const u of [0.022,2.308]){
    f.ledge(u-0.038,u+0.039,0.247,2.058,-0.034,0.037,iron);
    for (const h of [0.468,1.774])
      f.ledge(u-0.052,u+0.054,h,h+0.069,-0.068,0.069,metal);
  }
  for(const z of [0.273,0.37,1.876,1.964]) f.ledge(0,2.337,z,z+0.039,-0.025,0.026,iron);
  for(let k=1;k<14;k++) f.ledge(0.164*k,0.164*k+0.023,0.312,1.976,-0.016,0.019,iron);
  block(x-0.039,16.529,x+0.045,18.947);
}
function tag(x,z){
  const y=16.537;
  const loc=(u,h)=>v(x+u,y,z+h);
  const path=[[-0.052,-0.036],[-0.039,-0.047],[0.043,-0.047],[0.057,-0.031],[0.057,0.027],[0.044,0.043],[-0.05,0.043]];
  for(let k=0;k<path.length;k++) {
    const a=loc(...path[k]),b=loc(...path[(k+1)%path.length]);
    tri(loc(0,0),a,b,orange);
  }
  B(x-0.069,y-0.003,z+0.018,x-0.043,y+0.075,z+0.026,iron);
}
function posters() {
  for(let j=0;j<11;j++){
    const x=1230.336+j*1.239;
    const f=segment([x+1.177,16.559],[x,16.559]);
    const bg=j%4===0?red:line,ink=bg===red?line:red;
    f.ledge(0,1.177,0.811,1.823,-0.021,0.031,bg);
    // Independently made pinwheels and stars.
    const n=[4,6,8,5][j%4],centre=f.at(0.588,1.322,0.054);
    const spoke=(k,r)=>f.at(0.588+r*Math.cos(2*Math.PI*k/n),1.322+r*Math.sin(2*Math.PI*k/n),0.057);
    for(let k=0;k<n;k++){
      const a=spoke(k,0.462),b=spoke(k+0.472,0.183);
      tri(centre,b,a,k%3?ink:dark);
      tri(centre,spoke(k+1,0.462),b,j%2?dark:ink);
    }
    for(const h of [0.86,1.769])for(const u of [0.062,1.111]){
      f.ledge(u-0.023,u+0.023,h-0.02,h+0.02,0.021,0.046,dark);
    }
    for(const u of [0.081,1.087]) f.ledge(u,u+0.014,1.763,1.972,-0.053,0.037,iron);
  }
  for(let j=0;j<33;j++){
    // Tie each pair of clips to one of the existing 14 by 14 pickets.
    const pitch=(1224.445-1187.716)/(14*14);
    const x=1187.716+(67+2*j)*pitch+0.049;
    for(let k=0;k<11;k++){
      if((k+j)%4===0 || j%6===1 || (k>7&&j%4===1))continue;
      tag(x,0.423+k*0.125);
    }
  }
  const board=segment([1208.52,16.421],[1207.864,16.421]);
  board.ledge(0,0.656,0.439,1.909,-0.025,0.031,pale);
  for(const h of [0.454,1.91])board.ledge(-0.047,0.696,h,h+0.02,-0.043,0.042,metal);
  for(const h of [0.785,1.479,1.545,1.636,1.708])board.panel(0.098,0.587,h,h+0.012,0.036,narrow);
  for(let k=0;k<4;k++){
    const pt=q=>board.at(0.33+0.219*Math.cos(q*Math.PI/2),1.136+0.219*Math.sin(q*Math.PI/2),0.04);
    tri(board.at(0.33,1.136,0.04),pt(k+1),pt(k),[red,narrow,iron,edge][k]);
  }
}
function ledBoard(){
  const f=segment([1211.594,17.291],[1208.842,17.291]);
  f.ledge(0,2.752,1.927,3.486,-0.266,0,iron);
  f.ledge(0.076,2.675,2.001,2.986,-0.086,0.019,dark);
  f.ledge(0.094,2.659,3.053,3.411,-0.078,0.034,pale);
  for(let k=0;k<16;k++)f.panel(0.082,2.661,2.033+k*0.061,2.049+k*0.061,0.022,iron);
  letters(f,'ST JOSEPHS COLLEGE SCHOOL',1.373,3.238,2.352,0.118,0.049,iron);
  letters(f,'TORONTO CATHOLIC DISTRICT SCHOOL BOARD',1.37,3.095,2.393,0.078,0.051,iron);
  letters(f,'HEALTH',1.371,2.638,1.226,0.224,0.046,led);
  letters(f,'WELLNESS',1.372,2.257,1.813,0.225,0.048,led);
  for(const x of [1209.137,1211.281]){
    B(x-0.063,17.342,0.07,x+0.073,17.475,1.928,iron);
    block(x-0.071,17.335,x+0.077,17.478);
  }
  pole(1208.692,18.786,0.102,9.211,0.059,edge,9,0.033);
  pole(1208.692,18.786,9.171,9.277,0.073,metal,7);
  block(1208.626,18.719,1208.758,18.854);
}
export function schoolCourt(){
  for(const [a,b] of [[1176.568,1182.212],[1187.716,1224.445],[1229.668,1244.174],[1246.023,1249.763]]){
    block(a,16.556,b,16.625);
    for(let i=0;i<Math.floor((b-a)/2.47);i++) {
      const x=a+i*2.47;
      B(x,16.421,0.031,x+0.294,16.779,0.213,edge);
    }
    B(a,16.562,1.867,b,16.608,1.912,iron);
  }
  block(1187.914,22.27,1218.018,22.382);
  for(const x of [1224.427,1229.675]) gate(x);
  const stop=segment([1223.868,16.504],[1223.281,16.504]);
  stop.ledge(0,0.587,1.233,1.898,-0.059,0.047,line);
  for(const [text,z] of [['DO NOT LEAVE',1.72],['CAR IDLING',1.534],['TURN OFF',1.413],['ENGINE',1.289]])
    letters(stop,text,0.293,z,0.489,0.077,0.053,dark);
  rack(1219.884,18.996);
  posters();
  ledBoard();
  for(const x of [1224.492,1229.258])block(x-0.363,20.128,x+0.364,20.888);
  for(const x of [1182.512,1189.284,1196.062,1202.834,1209.593,1216.371,1223.13,1229.895,1236.652]){
    B(x,70.033,0.176,x+0.067,75.981,0.192,line);
    B(x+3.347,70.032,0.176,x+3.414,75.982,0.192,line);
  }
  for(const x of [1181.832,1240.076]){
    for(let k=0;k<13;k++){
      const y=24.452+k*3.202;
      B(x,y,0.172,x+5.303,y+0.058,0.189,line);
    }
  }
}
