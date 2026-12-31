// Five overlapping municipal records. 139095 is the perimeter, not a
// 7.81 m slab below the whole block. Keep collision at its measured edge.
// Partition the roof planes to let 139091 and the service deck show.
// Photographs, floor plan and orthophoto references in north10/refs20.json.
import {scene} from '../../../engine/geometry/context.js';
import {M,v,B,span,rod,pane,panel,line,paint,stone,cream,glass,wall,brass,
  oak,lead,ash,grille,iron,ink,zinc,glow,pull,side,under,roofPlate,pipe,
  tri,quad,satin,concrete} from '../spadina-link/detail.js';
import {piano} from './harbord-piano.js';
const grey=new M(0x697484,.0214),pine=new M(0xa57e59),mustard=new M(0xb99157);
const lime=new M(0xe5e2da,.0212),screen=new M(0xd1d4d2,.33),tape=new M(0x2c6490,.23);
const tar=new M(0x686461,.0213),cap=new M(0xadacab,.0212);
function books(l,r,y,z,n) {
  const s=(r-l)/n;
  B(l-.06,y,z-.056,r+.047,y+.316,z,oak);
  for(let j=0;j<n;j++){
    const x=l+j*s,h=[.271,.214,.239,.316,.252,.202,.279][j%7];
    const m=[paint.wine,ink,mustard,cream,paint.bottle,paint.blue,oak,ash][j%8];
    B(x,y+.023,z,x+s-.008,y+.214,z+h,m);
    panel(x+.008,x+s-.023,y+.02,z+.048,z+.068,m===cream?ink:cream);
    panel(x+.013,x+s-.021,y+.02,z+h-.073,z+h-.061,m===cream?lead:cream);
  }
}
// A room with the doors and glazing set back from the rendered opening.
function room(a,b,z,h,d,m){
  side(a,0,d,z,h,m);side(b,0,d,z,h,m,true);
  under(a,b,0,d,z,ash);under(a,b,0,d,h,cream,true);
  panel(a,b,d,z,h,m);
}
function phoenix(w){
  const l=.336,r=w-.381;
  B(0,-.018,.026,w,.34,.245,wall.brown);
  room(l,r,.238,2.326,3.833,grey);
  panel(0,l,0,.164,2.326,grey);panel(r,w,0,.164,2.326,grey);
  for(const x of [0,r]){
    B(x,-.059,.145,x+.34,.012,7.81,grey);
    for(const h of [2.389,6.976,7.75])B(x-.01,-.081,h-.047,x+.352,.029,h,grey);
  }
  B(l,.294,.23,1.338,.468,2.286,paint.indigo);
  B(1.145,.19,1.09,1.213,.309,1.263,brass);
  panel(l,1.341,.282,1.985,2.326,ink);
  panel(1.361,r,.322,.25,2.314,glass);
  for(const x of [1.342,2.196,3.048,r])B(x-.036,.237,.216,x+.036,.38,2.323,satin);
  for(const h of [.238,1.925,2.283])B(1.326,.226,h, r,.342,h+.058,satin);
  for(const x of [2.116,2.282])pull(x,.222,.934,zinc,.263);
  line('84',2.183,.198,2.124,.411,.212,cream);
  for(const [x,z,q,h] of [[1.73,1.521,.49,.256],[1.599,1.253,.322,.136],[1.973,1.246,.243,.162],[1.751,.783,.396,.225]]){
    panel(x-q/2,x+q/2,.219,z,z+h,cream);
    for(const t of [.3,.56,.735])panel(x-q*.36,x+q*.317,.215,z+t*h,z+t*h+.013,lead);
  }
  B(3.093,.49,.251,r-.037,1.19,.772,cream);
  for(let i=0;i<6;i++){
    const x=3.118+i*.352;
    B(x,.522,.774,x+.286,.661,1.181-(i%3)*.044,[mustard,lead,cream,paint.wine,paint.blue,pine][i]);
    for(let j=0;j<3;j++)panel(x+.047,x+.223-j*.028,.512,.844+j*.077,.868+j*.077,i===2?ink:cream);
  }
  for(let j=0;j<4;j++)books(1.517,5.18,3.399,.482+.407*j,34);
  for(let j=0;j<4;j++)B(1.936+j*.871,1.338,2.256,2.203+j*.871,1.576,2.327,glow);
  B(5.057,.164,.746,5.313,.49,1.636,satin);
  B(5.092,.151,.815,5.29,.175,1.566,lime);
  panel(0,w,0,2.326,3.802,grey);
  B(.43,-.097,2.589,w-.497,.059,3.081,ink);
  line('BAKKA-PHOENIX BOOKS',w*.552,-.105,2.916,w-1.953,.187,cream);
  line('science fiction & fantasy bookstore',w*.552,-.106,2.712,w-2.161,.106,cream);
  for(const s of [-1,1])for(let j=0;j<3;j++)
    rod(v(.916,-.113,2.664),v(.914+s*(.235-j*.071),-.113,2.892+.072*j),.022,cream,5);
  // Only the right half of each floor opens onto Harbord. Fixed centre
  // lights, smaller opening sashes to either side and hanging curtains.
  for(const [z,t,next] of [[3.802,4.782,6.282],[6.282,7.214,7.81]]){
    const a=2.705,b=r-.015;
    panel(0,a,0,z,t,grey);panel(b,w,0,z,t,grey);
    room(a,b,z,t,1.164,lead);
    panel(a,b,.198,z,t,glass);
    for(let i=0;i<=3;i++){
      const x=a+i*(b-a)/3;
      B(x-.019,.121,z,x+.019,.203,t,iron);
      if(i===3)continue;
      if(i!==1)B(x,.114,z+.48,x+(b-a)/3,.204,z+.53,iron);
      if(i===2&&z<5)continue;
      for(let k=0;k<7;k++){
        const u=x+.021+k*.118;
        const top=i===1?t-.165*Math.sin(k*Math.PI/6):z+.544;
        panel(u,u+.121,.393+k%2*.019,z,top,k%2?screen:cream);
      }
    }
    B(a-.014,-.017,z-.051,b+.014,.191,z,iron);
    panel(0,w,0,t,next,grey);
  }
  B(0,-.047,7.752,w,.037,7.827,iron);
}
function ninety(w){
  const z=.173,t=4.211;
  panel(0,w,0,-.04,z,ash);
  const left=.811,m=4.59,n=4.901,right=w-.474;
  room(left,right,z,t,5.773,lime);
  panel(0,left,0,.114,t,lime);panel(right,w,0,.114,t,lime);
  B(m,-.001,z,n,.382,t,lime);
  for(const [a,b] of [[left,m],[n,right]]){
    const s=(b-a)/3;
    panel(a,b,.174,z,t,glass);
    for(let i=0;i<=3;i++){
      const x=a+s*i;
      B(x-.026,.119,z,x+.027,.189,t,satin);
      if(i===3)break;
      if(i===1&&a===n){
        B(x,.087,2.467,x+s,.182,2.542,satin);
        B(x+s-.065,.092,z,x+s-.018,.166,2.514,satin);
        pull(x+s-.101,.086,1.078,iron,.379);
        B(x,.081,z,x+s,.172,z+.137,iron);
      }
      // Visible crossed blue tape on the glass in the 2026 lease photos.
      for(const k of [-1,1]){
        const u=x+s/2;
        quad(v(u-.454-k*.015,.14,1.523-k*.819+.01),v(u-.454+k*.015,.14,1.523-k*.819-.01),
          v(u+.454+k*.015,.14,1.523+k*.825-.01),v(u+.454-k*.015,.14,1.523+k*.825+.01),tape);
      }
    }
    for(const h of [z,3.028,t-.069])B(a,.093,h,b,.19,h+.067,satin);
  }
  B(.341,-.172,1.022,.616,.065,1.696,satin);
  rod(v(.479,-.15,1.399),v(.479,-.216,1.399),.108,iron,12);
  for(const x of [.396,.527])pipe(x,-.093,.144,1.076,.023,iron);
  rod(v(.371,-.087,1.606),v(.034,-.066,1.916),.019,lead,5);
  for(const x of [1.047,4.526,8.054])B(x,3.628,z,x+.264,3.928,t,lime);
  for(const y of [1.143,4.166])for(const x of [2.14,5.886])
    B(x,y,4.064,x+1.534,y+.211,t,satin);
  B(.847,4.719,z,3.68,5.713,1.16,concrete);
  B(.826,4.688,1.11,3.742,5.761,1.203,lime);
  panel(0,w,0,t,5.167,lime);
  for(const [z,h,next] of [[5.167,6.714,7.847],[7.847,9.357,10.03]]){
    let edge=0;
    for(const x of [2.528,6.673]){
      const a=x-.699,b=x+.699;
      panel(edge,a,0,z,h,lime);
      pane(a,b,z,h,2,satin,0,0,1.26,.659);
      // Scrim is open at lower right, revealing the original frame.
      for(let j=0;j<32;j++){
        const u=a+j*(b-a)/32;
        const low=z<6&&x>5&&j>13?h-.197:z;
        panel(u,u+.0355,-.018,low,h,screen);
      }
      edge=b;
    }
    panel(edge,w,0,z,h,lime);panel(0,w,0,h,next,lime);
  }
  for(const h of [5.059,7.521,9.674])B(-.027,-.038,h,w+.016,.029,h+.028,cream);
}
// End and service walls follow the survey's individual vertices instead
// of projecting one deep box through the low return at the north.
const A=[67.73,215.24],B1=[76.58,215.154],C=[85.67,215.58],D=[91.41,215.76],
  E=[91.55,234.29],F=[91.67,250],G=[85.8,250.04],H=[76.81,250.11],I=[75.5,250.77],J=[68.54,250.88],
  K=[68.12,232.4],L=[68.07,230.18],M1=[76.57,230.17],N=[76.56,232.25],
  P=[76.53,240.14],Q=[76.63,240.14],R=[76.72,244.39],S=[85.78,244.29],T=[85.76,240.09],
  U=[85.73,233.38],V=[85.67,219.45];
// Correspond to the two ends of the wall at depth 4.157 in piano().
const q=Math.hypot(C[0]-B1[0],C[1]-B1[1]),u=4.157*(C[0]-B1[0])/q,t=4.157*(C[1]-B1[1])/q;
const W=[B1[0]-t,B1[1]+u],X=[C[0]-t,C[1]+u];
function lid(points,z,m){
  const first=scene.v.length;
  roofPlate(points,z,m);
  if(scene.currentCity)(scene.currentCity.roofRuns??=[]).push([first,scene.v.length]);
}
function sidewall(a,b,z,h,m,top=true){
  span(a,b,w=>{
    panel(0,w,0,z,h,m);
    if(top)B(-.013,-.046,h-.093,w+.018,.129,h+.029,lead);
  });
}
function yard(a,b,h,m,door,window){
  span(a,b,w=>{
    let start=0;
    // The service door falls between windows on three of the five
    // walls. Sweep all reveals together so later piers cannot seal them.
    const cuts=door?[...window,[door]].sort(([l],[r])=>l-r):window;
    for(const [x,bottom,top] of cuts){
      panel(start,x,0,.024,h,m);
      if(!bottom){
        B(door,.023,.076,door+1.082,.166,2.346,iron);
        panel(door,door+1.082,0,2.327,h,m);
        panel(door,door+1.082,0,.024,.207,stone);
        side(door,0,.088,.119,2.35,ash);side(door+1.082,0,.088,.119,2.35,ash,true);
        under(door,door+1.082,0,.088,2.342,lead,true);
        B(door+.918,-.079,.966,door+.983,.068,1.187,zinc);
        B(door-.084,-.416,2.371,door+1.185,.097,2.468,lead);
        B(door+.379,-.362,2.328,door+.726,-.231,2.393,glow);
        start=door+1.082;
        continue;
      }
      let z=0;
      for(const k of [bottom,top]){
        if(!k)continue;
        panel(x,x+1.312,0,z,k,m);
        pane(x,x+1.312,k,k+1.339,2,iron,.001,0,1.103,.647);
        B(x-.057,-.121,k-.061,x+1.36,.119,k,stone);
        z=k+1.339;
      }
      panel(x,x+1.312,0,z,h,m);start=x+1.312;
    }
    panel(start,w,0,.024,h,m);
    B(0,-.057,h-.113,w,.167,h+.037,zinc);
    pipe(w-.277,-.112,.152,h,.051,lead,7);
    for(let z=.581;z<h;z+=2.127)B(w-.351,-.167,z,w-.192,.061,z+.061,satin);
  });
}
// Four actual packaged units and their roof curbs, plus exhausts on the
// lower mechanical terrace; approximate duct routes between visible ends.
function condenser(x,y,z,w,d,h){
  B(x-w*.548,y-d*.533,z,x+w*.543,y+d*.54,z+.16,lead);
  B(x-w/2,y-d/2,z+.156,x+w/2,y+d/2,z+h,cap);
  B(x-w/2-.023,y-d/2-.02,z+h,x+w/2+.034,y+d/2+.021,z+h+.048,lime);
  const r=w*.241;
  rod(v(x,y+d*.216,z+h+.042),v(x,y+d*.216,z+h+.125),r,lead,12);
  pipe(x,y+d*.216,z+h+.114,z+h+.171,r*.33,ash);
  for(let k=-2;k<=2;k++){
    const x0=x+k*r/3.12,l=Math.sqrt(r*r-(x0-x)**2);
    B(x0-.013,y+d*.216-l,z+h+.125,x0+.012,y+d*.216+l,z+h+.143,concrete);
  }
  const front=y-d*.5;
  panel(x-w*.391,x+w*.39,front-.004,z+.254,z+h-.087,lead);
  for(let t=z+.316;t<z+h-.101;t+=.087)B(x-w*.398,front-.031,t,x+w*.392,front,t+.019,zinc);
}
function kitchen(){
  const z=3.12;
  lid([J,I,H,G,S,R,Q,P,N,K],z,tar);
  yard(G,H,z,wall.ox,2.284,[[4.416,1.248],[6.567,1.248]]);
  sidewall(H,I,.021,z,wall.ox);
  yard(I,J,z,wall.warm,1.169,[[3.706,1.139]]);
  yard(J,K,z,wall.warm,3.862,[[.917,1.114],[9.19,1.055],[15.107,1.128]]);
  sidewall(Q,P,z,5.75,wall.brown,false);
  condenser(79.064,246.594,z,1.582,1.962,1.111);
  condenser(81.319,246.791,z,1.443,1.898,1.25);
  B(78.756,244.273,z+.466,79.451,245.793,z+.956,zinc);
  B(81.018,244.224,z+.48,81.663,245.953,z+1.089,cap);
  B(76.854,248.287,z+.168,83.557,248.837,z+.792,zinc);
  B(83.248,245.015,z,83.797,248.861,z+.83,lead);
  for(const [x,y,h] of [[78.727,248.018,.991],[83.711,247.624,1.619],[84.109,249.243,.981],[72.623,244.412,.502]]){
    pipe(x,y,z,z+h,.178,zinc,9);
    rod(v(x,y,z+h),v(x,y,z+h+.158),.284,cap,9,.138);
  }
  // Smaller secondary roof visible to the west of the brown service room.
  B(68.263,234.13,z,74.972,243.648,z+.217,ash);
  B(68.331,234.204,z+.198,74.898,243.58,z+.247,tar);
}
function vault(){
  // Low brown roof between the restaurant and the fans. A very shallow
  // fall towards the back. Avoid the former sealed wall under 139095.
  const h=5.75;
  lid([R,S,T,Q],h,wall.brown);
  roofPlate([R,S,T,Q],h-.11,lead,true);
  sidewall(T,S,h-.11,h-.002,wall.brown,false);
  sidewall(Q,T,h-.11,h-.004,wall.brown,false);
  sidewall(S,R,3.119,h,wall.rust);
  sidewall(R,Q,3.118,h,wall.rust);
  span(S,R,w=>{
    grille(1.073,2.168,-.141,3.997,4.814,lead);
    grille(4.271,5.763,-.127,4.158,4.701,iron);
    for(const x of [.354,6.697])pipe(x,-.171,3.119,h,.067,zinc);
  });
  for(let i=0;i<10;i++){
    const x=76.806+i*.969;
    B(x,240.143,h,x+.028,244.285,h+.031,wall.ox);
  }
}
function east(){
  span(C,D,phoenix);
  lid([C,D,E,F,G,S,T,U,V],7.81,cap);
  yard(D,E,7.81,grey,8.391,[[2.98,1.398,4.014],[11.782,1.305,4.563],[15.901,1.413,5.43]]);
  yard(E,F,7.81,wall.ox,11.836,[[.988,1.611,4.75],[6.703,1.229,4.462]]);
  yard(F,G,7.81,wall.ox,.755,[[2.909,1.307,4.117]]);
  sidewall(G,S,3.116,7.81,wall.ox);
  sidewall(S,T,5.748,7.81,wall.ox);
  sidewall(V,C,5.797,7.81,grey);
  pipe(88.257,218.147,7.81,8.661,.114,zinc);
  pipe(88.257,218.147,8.657,8.761,.191,iron);
  B(87.397,226.162,7.81,88.861,227.624,8.242,lime);
  B(88.043,228.113,7.81,88.565,237.72,8.112,satin);
  for(const [x,y] of [[89.682,234.715],[88.241,240.126],[86.293,248.074]])pipe(x,y,7.81,8.242,.118,zinc);
  kitchen();
}
function west(){
  span(A,B1,ninety);
  lid([A,B1,W,X,V,U,T,Q,P,N,M1,L],10.03,tar);
  sidewall(L,A,.036,10.03,lime);
  span(L,A,w=>{
    for(const x of [.542,w-1.587]){
      pipe(x,-.108,.147,9.788,.044,zinc);
      for(const z of [.971,4.627,7.119])B(x-.079,-.131,z,x+.074,.027,z+.073,iron);
    }
    B(1.682,-.146,.281,2.578,.131,1.74,satin);
    for(let j=0;j<3;j++)pipe(1.953+j*.19,-.087,1.737,3.978,.028,lead);
    grille(5.618,6.844,-.118,4.764,5.397,lead);
    B(w-.38,-.207,5.693,w-.158,.128,6.356,lead);
  });
  sidewall(B1,W,5.771,10.026,lime);
  sidewall(X,V,5.771,10.03,ash);
  sidewall(V,U,7.808,10.03,wall.rust);
  sidewall(U,T,7.808,10.03,wall.rust);
  sidewall(T,Q,5.746,10.03,wall.rust);
  sidewall(Q,P,5.741,10.03,wall.rust);
  sidewall(P,N,3.111,10.03,wall.rust);
  sidewall(N,M1,5.824,10.03,wall.rust);
  span(M1,L,w=>{
    let a=0;
    for(const x of [1.371,4.738]){
      panel(a,x,0,5.821,10.03,lime);panel(x,x+1.589,0,5.821,7.398,lime);
      pane(x,x+1.589,7.398,8.777,2,satin,0,1,1.277,.612);
      panel(x,x+1.589,0,8.777,10.03,lime);a=x+1.589;
    }
    panel(a,w,0,5.818,10.03,lime);
  });
  condenser(81.448,225.505,10.03,1.438,1.933,1.072);
  condenser(80.253,234.187,10.03,1.442,1.957,1.054);
  // Two strip skylights with individual glazing bars, not an extra floor.
  B(76.754,228.831,10.03,85.621,231.897,10.294,lead);
  for(let j=0;j<13;j++){
    const x=76.768+j*.68;
    B(x,228.844,10.292,x+.624,230.217,10.346,screen);
    B(x,230.305,10.281,x+.624,231.781,10.367,zinc);
  }
}
export function harbordMass(p){
  switch(p.id){
    case 139091:vault();break;
    case 139094:span(B1,C,piano);break;
    case 139095:east();break;
    case 139096:west();break;
    case 139097:
      lid([K,N,M1,L],5.83,tar);
      sidewall(N,K,3.117,5.83,wall.rust);
      sidewall(K,L,.036,5.83,lime);
      break;
    default:return false;
  }
  return true;
}
