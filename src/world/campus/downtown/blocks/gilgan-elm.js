// 72 Elm, upper mechanical terrace, independent of the high tower plant.
// May 2023 single returns register the dry roof at 134.19 m. Keep all
// local differences from the adjacent concrete slab rather than subtracting
// a second ground model. 2025 orthophoto confirms the gap in the fan bank.
// The louvre pitch, fan hubs, handrails and pipe cross sections are inferred.
import {B,v,frame,M,quad,pole,rod,steel,ink,iron,zinc} from '../geometry.js';
import {fan,louvre,satin,wire,pipeRoute} from './parts.js';
const pale=new M(0xd4d1c9,.401),galvanized=new M(0xb6b8b6,.467),
      folded=new M(0x798084,.36),black=new M(0x2a3136,.337),
      flashing=new M(0x9d9c98,.38),insulated=new M(0x786759,.277);
const z=39.179;
function duct(x,y,u,t,w,h){
  B(x-.047,y-.045,z-.018,u+.046,t+.045,z+.154,wire);
  B(x+.115,y+.062,z+.143,u-.121,t-.062,z+w,folded);
  B(x,y,z+w,u,t,z+h-.049,galvanized);
  B(x-.027,y-.027,z+h-.076,u+.029,t+.029,z+h,pale);
  for(const a of [x+.12,u-.133]){
    B(a-.022,y-.019,z+w,a+.027,t+.011,z+h+.013,steel);
  }
}
// A raised maintenance run along the two outer edges. Shadows and
// returns split the long deck from its outer guard and the roof below.
function perimeter(a,b,top,n){
  const f=frame(a,b),w=f.width;
  f.box(0,-.463,z+top-.196,w,.454,z+top,galvanized);
  for(const s of [-.428,.379]){
    f.box(.023,s-.041,z+top-.342,w-.017,s+.039,z+top-.176,wire);
    for(const h of [.478,.963])rod(f.p(.014,s,z+top+h),f.p(w-.012,s,z+top+h),.032,satin,7);
    for(let j=0;j<=n;j++){
      const u=.07+(w-.14)*j/n;
      f.box(u-.027,s-.023,z+top-.016,u+.026,s+.026,z+top+.988,satin);
      if(j%2===0||j===n){
        f.box(u-.061,s-.062,z+.084,u+.059,s+.059,z+top-.218,steel);
        f.box(u-.141,s-.128,z-.029,u+.136,s+.131,z+.135,wire);
      }
    }
  }
  for(let j=0;j<n;j++){
    const u=w*(j+.5)/n;
    f.cap(u-.019,u+.019,-.46,.456,z+top+.007,folded);
  }
}
function panel(){
  // Eastern louvred return measured separately from the two higher rails.
  const f=frame([1270.052,-794.323],[1269.928,-777.81]),w=f.width;
  for(let j=0;j<=8;j++){
    const u=.071+j*(w-.142)/8;
    f.box(u-.064,-.369,z+.056,u+.064,.332,z+3.711,steel);
    f.box(u-.147,-.481,z-.012,u+.143,.448,z+.174,wire);
  }
  f.box(.021,-.413,z+3.572,w-.021,.426,z+3.769,pale);
  f.box(.039,-.273,z+.472,w-.045,.291,z+.562,steel);
  for(const s of [-.312,.314]){
    for(let j=0;j<18;j++){
      const v=z+.607+j*.163;
      const a=f.p(.024,s-.073,v-.041),b=f.p(w-.028,s-.073,v-.041),
            c=f.p(w-.028,s+.073,v+.058),d=f.p(.024,s+.073,v+.058);
      if(s<0)quad(a,b,c,d,flashing);
      else quad(d,c,b,a,folded);
    }
  }
  for(let j=0;j<8;j++){
    const a=.071+j*(w-.142)/8,b=.071+(j+1)*(w-.142)/8;
    rod(f.p(a,0,z+.564),f.p(b,0,z+3.574),.04,wire,6);
  }
}
function northwest(){
  // West top occupied by a single raised casing, not a second equipment row.
  const l=1261.84,r=1264.781,b=-782.093,t=-774.316,h=z+3.154;
  B(l-.094,b-.116,z-.014,r+.091,t+.126,z+.211,folded);
  B(l,b,z+.193,r,t,h-.053,galvanized);
  B(l-.076,b-.083,h-.064,r+.078,t+.09,h,pale);
  louvre(frame([r,b],[r,t]),.143,3.156,-.041,z+.688,h-.406,.136,wire);
  for(let j=1;j<6;j++){
    const y=b+(t-b)*j/6;
    B(l-.018,y-.019,z+.18,r+.031,y+.021,h+.019,satin);
  }
  B(r+.009,t-2.414,z+.243,r+.042,t-.781,z+2.468,folded);
  B(r+.036,t-2.353,z+.31,r+.054,t-.826,z+2.411,galvanized);
  B(r+.05,t-2.303,z+1.184,r+.15,t-2.249,z+1.494,steel);
}
const units=[
 [1266.408,-779.923,2.121,.721],
 [1266.434,-782.016,1.819,.649],
 [1266.412,-784.017,2.071,.707],
 [1266.491,-790.128,3.04,.716],
 // S2 single-return crown 2.235 m, upper returns 2.245 m. The
 // cast hub, separate blades and grille rise above the fan skirt.
 [1266.401,-792.051,2.192,.762],
];
function mechanical([x,y,t,r],south){
 const h=z+t,s=1.127*r;
 for(const side of [-1,1]){
   const w=x+side*s*.737;
   B(w-.072,y-s,z+.026,w+.073,y+s,z+.561,wire);
 }
 B(x-s,y-s,z+.436,x+s,y+s,h-.382,south?steel:galvanized);
 const f=frame([x-s,y-s],[x+s,y-s]);
 louvre(f,.087,2*s-.087,-.026,z+.606,h-.518,.095,wire);
 B(x-s-.031,y-s-.027,h-.454,x+s+.032,y+s+.026,h-.35,satin);
 pole(x,y,h-.352,h-.155,r+.034,folded,20);
 fan(x,y,h-.167,r,6);
}
export function elmPlant(){
 northwest();
 panel();
 perimeter([1261.339,-796.403],[1261.208,-774.472],3.568,11);
 perimeter([1261.54,-797.046],[1286.992,-796.944],3.604,14);
 perimeter([1261.747,-774.397],[1264.691,-774.371],3.571,2);
 for(const [i,q] of units.entries())mechanical(q,i>=3);
 // Keep the 4.4 m long gap between the separate support rails open.
 for(const x of [1265.781,1267.062]){
   for(const [a,b] of [[-792.933,-789.233],[-784.916,-779.025]])
     B(x-.121,a,z-.011,x+.132,b,z+.171,steel);
 }
 duct(1267.948,-781.998,1268.947,-779.783,.315,.951);
 duct(1267.953,-789.374,1268.912,-788.11,.218,1.349);
 pipeRoute([v(1267.18,-790.29,z+1.061),v(1268.504,-790.29,z+1.061),v(1268.504,-789.14,z+1.061)],.093,insulated,8);
 pipeRoute([v(1267.07,-780.421,z+.712),v(1267.781,-780.421,z+.712),v(1267.781,-781.341,z+.712),v(1268.094,-781.341,z+.712)],.069,wire,8);
 // Kerb at the duct penetration near the tower wall.
 B(1283.877,-785.268,z-.019,1287.058,-781.751,z+.273,folded);
 B(1283.794,-785.314,z+.269,1287.104,-781.692,z+.321,pale);
 for(let k=1;k<4;k++)B(1283.79,-785.33+k*.911,z+.314,1287.113,-785.294+k*.911,z+.341,steel);
}

