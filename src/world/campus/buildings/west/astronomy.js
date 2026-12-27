// Astronomy and Astrophysics. #186 636–680 s, #166 44–65 s and
// ClassFind AB. Work from the individual lights, including the lower
// ventilation grilles and the patches of brick between the two groups.
import { M,V,B,wall,sign,grille,rod,pole,steel,frame,stone,navy,chalk,block,group,rail,
  reveal,glazing,shopPane,parapet } from './details.js';
import { emitter,hedge } from '../design.js';
import { fan } from './energy.js';

const brick=new M(0x854d41,0.0215),brown=new M(0x67433b,0.0215),
  sill=new M(0xb7a793,0.0216),pale=new M(0xaba393,0.365),
  putty=new M(0xb3aca3,0.41),copper=new M(0x4e6562,0.4),
  paint=new M(0x25282e,0.371),lamp=new M(0xf9dca2,1.632),
  oak=new M(0x4b4038,0.0218),white=new M(0xd2cfbb,0.314);

function casement(f,x,r,z,h,n,m,options={}){
  const l=x-r,b=x+r;
  reveal(f,l,b,z,h,{divisions:n,frame:pale,plane:-0.187,depth:options.depth??1.827,
    tint:options.base?0x333733:0x464b48,sill:false});
  for(let j=1;j<m;j++){
    const v=z+(h-z)*j/m;
    f.ledge(l,b,v-0.018,v+0.018,-0.186,-0.104,putty);
  }
  for(let j=1;j<n;j++){
    const u=l+2*r*j/n;
    f.ledge(u-0.023,u+0.023,z,h,-0.182,-0.071,pale);
  }
  for(const u of [l,b])f.ledge(u-0.055,u+0.055,z-0.035,h+0.056,-0.207,0.051,sill);
  f.ledge(l-0.091,b+0.091,z-0.118,z+0.01,-0.206,0.169,sill);
  f.ledge(l-0.064,b+0.064,h-0.009,h+0.077,-0.201,0.053,sill);
  if(options.base)for(let u=l+0.05;u<b;u+=0.124)
    f.ledge(u-0.012,u+0.012,z+0.007,h,-0.062,-0.024,paint);
  if(options.cooler){
    const t=h-0.391;
    f.ledge(l+0.082,b-0.134,t,h-0.04,-0.181,0.331,white);
    grille(f,l+0.15,b-0.385,t+0.071,h-0.079,0.349,steel,0.066);
    for(const s of [-1,1]){
      const u=x+s*r*0.661;
      rod(f.at(u,t-0.335,0.011),f.at(u,t,0.305),0.028,paint,5);
    }
  }
}
function highLights(f,a,b,count,h,east=false){
  const pitch=(b-a)/count;
  f.panel(0,a,-0.039,h,0,brick);
  f.panel(b,f.width,-0.039,h,0,brick);
  for(let j=0;j<count;j++){
    const x=a+(j+0.5)*pitch,l=x-pitch/2,t=x+pitch/2;
    const r=pitch*0.421;
    f.panel(l,x-r,0,h,0,brick); f.panel(x+r,t,0,h,0,brick);
    f.panel(x-r,x+r,9.455,h,0,brick);
    f.panel(x-r,x+r,5.763,6.229,0,brick);
    for(const [g,u] of [[2.696,5.764],[6.228,9.458]])casement(f,x,r,g,u,3,5);
    f.ledge(x-r,x+r,5.763,6.229,-0.033,0.036,pale);
    if(j!==count-1)f.ledge(t-pitch*0.073,t+pitch*0.073,2.527,9.631,-0.053,0.153,sill);
    if(!(j%2)){
      const w=r*0.901;
      f.panel(x-r,x+r,-0.093,0.347,0,brick);
      f.panel(x-r,x+r,1.637,2.696,0,brick);
      for(const [s,u] of [[x-r,x-w],[x+w,x+r]])f.panel(s,u,0.336,1.647,0,brick);
      casement(f,x,w,0.343,1.644,4,4,{base:true,cooler:east?j===2:!((count-1-j)%4)});
    }else f.panel(x-r,x+r,-0.072,2.698,0,brick);
  }
  f.ledge(a-0.174,b+0.173,2.494,2.684,-0.106,0.221,sill);
  f.ledge(a-0.173,b+0.174,9.499,9.689,-0.093,0.157,sill);
}
function sidelights(f,x,w,h){
  const l=x-w,r=x+w;
  f.panel(0,l,-0.042,h,0,brick);f.panel(r,f.width,-0.042,h,0,brick);
  f.panel(l,r,-0.043,0.142,0,brick);
  f.panel(l,r,3.133,h,0,brick);
  reveal(f,l,r,0.152,3.149,{frame:paint,glass:glazing(shopPane),depth:2.769,
    plane:-0.34,tint:0x58483b,divisions:2,transom:0.783,blind:false,sill:false});
  for(const z of [0.622,1.659,2.162,2.551])f.ledge(l,r,z,z+0.039,-0.364,-0.255,paint);
  for(const u of [l+0.118,r-0.118])f.ledge(u-0.061,u+0.061,0.157,2.882,-2.174,-2.048,oak);
  f.ledge(l,r,2.771,2.891,-2.185,-2.048,sill);
  f.ledge(l+0.197,r-0.197,2.827,2.893,-1.912,-1.441,lamp);
  f.ledge(l,r,0.146,0.367,-0.377,-0.241,paint);
  f.ledge(l,r,1.093,1.184,-0.373,-0.199,paint);
  for(const c of [l,x,r])f.ledge(c-0.041,c+0.041,0.161,3.139,-0.362,-0.205,paint);
  for(const c of [x-0.12,x+0.12]){
    rod(f.at(c,0.897,-0.091),f.at(c,1.446,-0.091),0.025,steel,8);
    for(const g of [0.968,1.365])rod(f.at(c,g,-0.297),f.at(c,g,-0.097),0.016,steel);
  }
  f.ledge(l-0.101,r+0.101,0.078,0.185,-0.39,0.247,sill);
}

function georgeEntrance(f,h){
  const x=3.265,w=0.927,a=x-w,b=x+w;
  // Each tall jamb is made from four courses and a carved scroll capital.
  const top=3.656;
  sidelights(f,x,w,3.137);
  f.panel(0,a,3.121,h,0,brick);f.panel(b,f.width,3.121,h,0,brick);
  f.panel(a,b,3.131,top,0,brick);
  f.panel(a,b,9.264,h,0,brick);
  f.panel(a,a+0.138,top,9.265,0,brick);
  f.panel(b-0.138,b,top,9.265,0,brick);
  casement(f,x,w-0.137,top,9.271,3,9);
  for(const s of [-1,1]){
    const c=x+s*(w+0.229);
    for(let k=0;k<4;k++){
      const z=0.087+k*0.782;
      f.ledge(c-0.237,c+0.237,z,z+0.771,-0.293,0.321,sill);
    }
    f.ledge(c-0.276,c+0.276,3.109,3.427,0.015,0.369,stone);
    f.ledge(c-0.289,c+0.289,3.421,3.562,0.01,0.41,sill);
    const p=t=>f.at(c+Math.cos(t)*0.119*s,3.267+Math.sin(t)*0.119,0.382);
    for(let i=0;i<12;i++)rod(p(i*Math.PI/6),p((i+1)*Math.PI/6),0.03,sill,6);
    f.ledge(c-0.101,c+0.104,3.536,9.427,-0.017,0.113,sill);
    rod(f.at(c,3.124,0.359),f.at(x,3.426,0.726),0.029,paint);
  }
  f.ledge(a-0.041,b+0.041,3.071,3.621,-0.322,0.246,sill);
  f.ledge(x-0.183,x+0.183,3.029,3.511,0.51,0.887,lamp);
  for(const u of [x-0.19,x+0.19]){
    for(const d of [0.515,0.889])f.ledge(u-0.018,u+0.018,2.981,3.532,d-0.027,d+0.027,paint);
  }
  for(const z of [2.971,3.486])f.ledge(x-0.247,x+0.247,z,z+0.067,0.441,0.948,paint);
  emitter(f.at(x,2.865,0.841),6.543,6.247,0xffe4c2,2);
  block(448.128,-164.709,448.471,-161.786);
}

function westWindow(f,h){
  const x=2.182,r=1.142;
  f.panel(0,x-r,-0.023,h,0,brick);f.panel(x+r,f.width,-0.023,h,0,brick);
  f.panel(x-r,x+r,-0.024,1.098,0,brick);
  f.panel(x-r,x+r,7.071,h,0,brick);
  casement(f,x,r,1.091,7.076,3,8);
  for(const k of [-1,0,1])grille(f,x+k*0.779-0.31,x+k*0.779+0.31,7.471,8.262,0.057,copper,0.122);
}
function smallWindows(f,points,h,north){
  let x0=0;
  const r=north?0.49:0.769,g=north?3.239:3.007,t=north?4.451:6.954;
  for(const [j,x] of points.entries()){
    f.panel(x0,x-r,-0.072,h,0,brick);
    f.panel(x-r,x+r,-0.064,g,0,brick);
    f.panel(x-r,x+r,t,h,0,brick);
    casement(f,x,r,g,t,north?2:3,north?2:6,{cooler:!north&&j===0});
    if(!north)f.ledge(x-r,x+r,2.207,2.841,-0.028,0.081,sill);
    x0=x+r;
  }
  f.panel(x0,f.width,-0.067,h,0,brick);
}

export function astronomyWall(f,id,i,z,h){
  const w=f.width;
  if(id===138745&&i===15)return; // custom lower windows along #17
  if(id===138744&&i===19)highLights(f,1.94,w-1.791,11,h);
  else if(id===138744&&i===17)highLights(f,1.27,w-0.924,4,h,true);
  else if(id===138744&&i===11)serviceFace(f,h,445.54-f.o.x,7.311);
  else if(id===138744&&i===14)georgeEntrance(f,h);
  else if(id===138744&&i===16){
    f.panel(0,w,1.646,h,0,brick);f.panel(0,w,-0.053,0.354,0,brick);
    let l=0;
    for(const u of [2.394,5.594]){
      f.panel(l,u-0.643,0.354,1.646,0,brick);
      casement(f,u,0.643,0.354,1.646,4,4,{base:true,cooler:u<3});
      l=u+0.643;
    }
    f.panel(l,w,0.354,1.646,0,brick);
  }else if(id===138744&&i===12)highLights(f,1.24,w-1.363,9,h,true);
  else if(id===138745&&i===12)westWindow(f,h);
  else if(id===138745&&i===14)smallWindows(f,[3.119,6.079],h,false);
  else if(id===138745&&i===0)serviceFace(f,h,404.754-f.o.x,2.653);
  else if(id===138745&&i===2)smallWindows(f,[3.831,6.757,9.687],h,true);
  else if(id===138745&&i===10)sidelights(f,1.845,0.979,h);
  else if(id===138745&&(i===9||i===11)){
    f.panel(0,w,-0.04,h,0,brick);
  }else if(id===138744&&i===1&&w>12){
    highLights(f,1.43,w-1.53,8,h);
  }else if(id===138743&&i===6&&w>15){
    smallWindows(f,[6.294,9.295,12.284],h,true);
  }else if(id===138742){
    f.panel(0,w,10.581,h,0,brown);
    if(w>4.93)grille(f,0.971,w-0.899,11.433,12.907,0.038,copper);
  }else f.panel(0,w,z-0.084,h,0,id===138743?brown:brick);
  if(z<1.75 && !(id===138745&&(i===10||i===12||i===0) ||id===138744&&i===14))f.ledge(0,w,1.932,2.039,-0.035,0.081,sill);
  parapet(f,h,id===138745?copper:brick,0.132);
}
function entrance(){
  // Roof, shallow soffit and two separate stone columns, open to the sides.
  const a=414.295,b=418.486;
  B(a,-178.524,3.194,b,-176.386,3.411,sill);
  B(a-0.136,-178.651,3.381,b+0.118,-176.443,3.514,copper);
  for(const x of [414.742,418.041]){
    for(let j=0;j<5;j++)B(x-0.19,-178.301,0.128+j*0.621,x+0.19,-177.929,0.738+j*0.621,sill);
    B(x-0.246,-178.357,3.011,x+0.249,-177.872,3.214,chalk);
    B(x-0.226,-178.343,0.136,x+0.22,-177.865,0.448,stone);
    block(x-0.203,-178.319,x+0.205,-177.936);
    const u=(x+416.388)/2;
    pole(u,-177.531,3.079,3.217,0.177,paint);
    pole(u,-177.531,3.038,3.104,0.143,lamp);
    emitter(new V(u,-177.541,2.991),5.676,4.73,0xffdec3,2);
  }
  // The no-smoking placard is fixed to the stone, facing the walk.
  const notice=wall(414.937,-178.308,414.535,-178.308);
  notice.ledge(0.051,0.352,1.377,1.849,0,0.024,chalk);
  sign(notice,'NO',0.2,1.709,0.114,0.067,0.031,paint);
  sign(notice,'SMOKING',0.2,1.595,0.261,0.053,0.031,paint);
  const red=new M(0xa43d33,0.257);
  rod(notice.at(0.142,1.437,0.035),notice.at(0.247,1.543,0.035),0.012,red,6);
  for(let i=0;i<14;i++){
    const p=k=>notice.at(0.196+Math.cos(k*Math.PI/7)*0.075,1.486+Math.sin(k*Math.PI/7)*0.074,0.034);
    rod(p(i),p(i+1),0.009,red,4);
  }
  hedge(new V(411.166,-179.917,0.145),new V(414.314,-179.917,0.145),0.936,1.032,0x527630,32);
  hedge(new V(414.132,-179.878,0.143),new V(414.132,-178.471,0.143),0.737,0.978,0x537e32,36);
  hedge(new V(418.574,-180.031,0.139),new V(421.113,-180.031,0.139),0.924,0.887,0x415d2b,39);
  hedge(new V(440.342,-176.169,0.152),new V(447.721,-176.169,0.152),1.176,1.072,0x425b28,29);
  B(414.944,-183.449,0.098,417.933,-176.405,0.173,stone);
  B(414.289,-179.128,0.073,418.559,-176.451,0.169,sill);
  block(414.482,-176.506,418.294,-176.219);
  B(448.235,-164.489,0.074,455.189,-162.133,0.171,stone);
  for(const [f,x] of [[wall(414.131,-180.668,412.48,-180.668),0.812],[wall(450.044,-160.927,450.044,-162.483),0.771]]){
    const p=f.at(x,0);
    f.ledge(x-0.701,x+0.701,0.29,1.723,-0.114,0.054,navy);
    for(const u of [x-0.585,x+0.585])rod(f.at(u,0.081),f.at(u,0.326),0.041,paint);
    for(const [t,y,w,h] of [['UNIVERSITY OF TORONTO',1.487,1.127,0.069],['ASTRONOMY AND',1.012,1.067,0.106],
      ['ASTROPHYSICS',0.849,1.011,0.105], [p.x>440?'50 ST GEORGE STREET':'2 URSULA FRANKLIN STREET',0.468,1.179,0.067]])sign(f,t,x,y,w,h,0.081,chalk);
    block(p.x-Math.abs(f.u.x)*0.706-0.068,p.y-Math.abs(f.u.y)*0.706-0.068,p.x+Math.abs(f.u.x)*0.706+0.068,p.y+Math.abs(f.u.y)*0.706+0.068);
  }
  for(let j=0;j<8;j++){
    const y=-178.813+j*0.067;
    B(418.452,y,0.556,420.637,y+0.054,0.613,oak);
    if(j<5)B(418.451,-178.36,0.721+j*0.081,420.652,-178.315,0.793+j*0.081,oak);
  }
  for(const x of [418.563,420.531]){
    B(x,-178.799,0.152,x+0.064,-178.331,0.564,paint);
    B(x,-178.423,0.541,x+0.069,-178.354,1.135,paint);
  }
  block(418.437,-178.786,420.61,-178.288);
  pole(414.072,-177.708,0.126,0.941,0.32,greyMetal,12);
  pole(414.072,-177.708,0.907,1.031,0.34,paint,12);
  block(413.761,-178.012,414.392,-177.38);
}
const greyMetal=new M(0x787975,0.34);
function serviceFace(f,h,x,z){
  const a=x-0.598,b=x+0.598;
  f.panel(0,a,-0.039,h,0,brick);f.panel(b,f.width,-0.039,h,0,brick);
  f.panel(a,b,-0.038,z,0,brick);f.panel(a,b,z+2.353,h,0,brick);
  reveal(f,a,b,z,z+2.36,{glass:glazing(shopPane),frame:chalk,plane:-0.124,depth:1.891,blind:false});
  f.ledge(a,b,z,z+0.758,-0.133,0.014,paint);
  for(const t of [0.747,1.214,1.938,2.291])f.ledge(a,b,z+t,z+t+0.063,-0.142,0.016,white);
  for(const u of [a,b])f.ledge(u-0.072,u+0.072,z-0.074,z+2.431,-0.119,0.049,sill);
  f.ledge(b-0.177,b-0.11,z+0.842,z+1.331,-0.031,0.104,steel);
}

function stairFlight(x,y,u,v,lo,hi,n){
  const sx=(u-x)/n,h=(hi-lo)/n,sign=Math.sign(sx);
  for(let k=0;k<n;k++){
    const a=x+k*sx,b=a+sx,g=lo+(k+1)*h;
    B(Math.min(a,b),y,g-0.058,Math.max(a,b),v,g,paint);
    if(k%2===0)for(const t of [y,v])pole(a+0.034*sign,t,g-0.193,g+1.023,0.022,paint,6);
  }
  for(const t of [y,v]){
    for(const [g,r] of [[-0.045,0.064],[0.53,0.016],[1.031,0.032]])
      rod(new V(x,t,lo+g),new V(u,t,hi+g),r,paint,7);
    for(const [a,b] of [[x,lo],[u,hi]])pole(a,t,b-0.074,b+1.043,0.029,paint,6);
  }
}

function backStairs(){
  stairFlight(409.518,-144.232,405.292,-143.166,0.17,2.653,15);
  B(404.073,-144.491,2.479,405.313,-143.108,2.659,paint);
  for(const x of [404.181,405.167])pole(x,-143.181,0.082,2.617,0.055,paint);
  rail(wall(404.138,-143.169,405.318,-143.169),0,1.178,2.659,2.659,0,paint);
  block(404.067,-144.46,409.52,-143.107);
  // #166 47–62 s. Two upper flights reverse over the green-edged
  // transfer landing. The third flight runs west, beside the low link.
  stairFlight(435.07,-141.726,439.749,-140.545,0.14,3.018,17);
  B(439.676,-141.892,2.767,446.651,-139.228,3.016,brown);
  B(439.578,-141.925,2.916,446.717,-139.137,3.076,copper);
  for(const x of [440.073,446.202]){
    B(x-0.245,-140.088,0.067,x+0.245,-139.552,2.83,brick);
    B(x-0.274,-140.123,2.556,x+0.274,-139.506,2.821,sill);
    for(const y of [-141.325,-139.362])pole(x,y,2.981,7.256,0.059,paint);
  }
  stairFlight(444.923,-140.528,441.756,-139.378,3.061,5.191,12);
  B(440.128,-141.753,5.065,441.769,-139.276,5.189,paint);
  stairFlight(441.756,-141.699,444.923,-140.643,5.191,7.311,12);
  B(444.885,-141.957,7.181,446.305,-140.481,7.313,paint);
  for(const [a,b,y,z] of [[439.666,446.446,-139.286,3.041],[440.109,441.735,-139.311,5.186],[444.884,446.319,-140.533,7.31]]){
    rail(wall(a,y,b,y),0,b-a,z,z,0,paint,Math.ceil((b-a)/0.153));
  }
  B(442.472,-140.971,2.697,443.124,-140.528,2.781,lamp);
  emitter(new V(442.77,-140.761,2.61),5.572,5.641,0xffe3bf,2);
  block(435.055,-141.814,439.644,-140.546);
  block(439.632,-141.93,446.603,-139.272);
  hedge(new V(400.744,-140.655,0.144),new V(433.15,-138.969,0.144),0.917,1.062,0x3e6731,16);
  hedge(new V(434.694,-138.856,0.144),new V(447.57,-138.861,0.144),0.928,1.003,0x39602d,22);
  for(const x of [407.261,421.831,437.652,448.117]){
    pole(x,-137.559,0.149,1.056,0.091,steel,9);
    pole(x,-137.559,0.917,1.012,0.093,lamp,9);
    block(x-0.112,-137.671,x+0.112,-137.447);
  }
}

export function astronomy(){
  group('Astronomy and Astrophysics / 2 Ursula Franklin and 50 St George');
  entrance();
  backStairs();
  group('Astronomy and Astrophysics / east light court and ventilation');
  B(412.187,-162.081,0.074,428.484,-144.441,0.141,new M(0x628040,0.0217));
  for(const [x,y,g] of [[398.747,-150.003,9.58],[408.406,-154.865,9.58],[402.112,-167.613,9.58],[429.666,-168.14,10.61]]){
    B(x-1.124,y-0.77,g-0.012,x+1.161,y+0.983,g+0.846,white);
    fan(x-0.233,y+0.109,g+0.846,0.642);
    rod(new V(x+0.773,y,g+0.663),new V(x+2.346,y,g+0.663),0.271,steel);
    rod(new V(x+2.346,y,g+0.663),new V(x+2.346,y,g+0.126),0.259,steel);
  }
  B(408.435,-155.234,9.624,412.028,-154.581,10.051,white);
  for(const y of [-149.518,-150.716])fan(430.531,y,5.529,0.54);
  for(let i=0;i<5;i++)for(let j=0;j<3;j++)pole(417.776+i*5.56,-171.552+j*3.116,10.604,10.798,0.119,steel,8);
  B(434.482,-164.135,13.567,437.667,-161.681,13.961,white);
}
