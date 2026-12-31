// Rear and side of 29–39 Beverley. The 2023 returns resolve the stepped
// roofs, both narrow open slots and the balcony edges at the north pair.
// Secondary door and pane divisions away from no. 39 are estimates.
import {M,B,X,Y,Z,v,pi,div,panel,quad,tri,rod,rodZ,beam,mix,tube,frame,span,group,place,emitter} from './craft.js';
import {brownOrigin,brownAxis,gableU,endU,frontY,rearT,twoSheds,backPorch,backStep,brownGround,rearPins} from './brown-plan.js';
import {pane,wall,masonry,stone,ochre,buff,gun,chalk,linen,auburn,teak,lead,iron,
  rain,pitch,sky,glass,clear,bone,brick,rose,dark,fire,coal,green,grey,
  red,wood,plum,ink,dusk,warm,honey,neutral,light,steel,slate,aluminum} from './brown-joinery.js';

const brown=new M(0x803c2e,.0215),russet=new M(0x8a4231,.0215),
  brownStone=new M(0x79574b,.0212),siding=new M(0x615248,.0218),
  aged=new M(0x524039,.0218),grout=new M(0x705948,.0214),
  metal=new M(0x514b49,.474),weathered=new M(0x745848,.0218),
  roof=new M(0x474445,.0213),rust=new M(0x753325,.0213),
  pipe=new M(0x59413b,.452),greySash=new M(0xb5aba2,.0218),
  boards=[0x785b46,0x6b5146,0x845e4c,0x5f493f,0x654032].map(k=>new M(k,.0218));
function drainpipe(x,y,z,h,off=.071){
  const t=y-.072;
  tube([v(x+off,y-.253,h+.033),v(x+off,y-.205,h-.127),
    v(x,t,h-.407),v(x,t,z+.261),v(x,y-.294,z+.037)],.051,pipe,8);
  for(let at of [z+.547,z+2.864,h-.834]){
    B(x-.012,t-.008,at-.016,x+.014,y+.046,at+.022,gun);
    rodZ(x,t,at-.021,at+.024,.065,gun,8);
  }
  B(x+off-.089,y-.246,h-.134,x+off+.073,y+.022,h+.064,pipe);
}
function conduit(x,y,z,h,m){
  rodZ(x,y-.055,z,h,.018,m,7);
  for(let a=z+.267;a<h;a+=1.218)B(x-.025,y-.082,a,x+.022,y+.023,a+.018,lead);
}
function north(){
  // Stephanie return. Three lower openings and a pair on the upper
  // storey follow the corner photograph taken in 1972. The 2025 photo
  // confirms the back stack and the stone cellar opening at the east.
  const t=rearT[0];
  place(v(gableU,t),v(0,-1),()=>{
    const len=t-frontY;
    wall(0,len,0,.112,8.751,rose,[
      pane(2.203,.713,.699,1.312,0,iron,{bars:[0,.5,1],seed:15,glass:glass}),
      pane(2.207,.839,2.038,3.982,.082,ink,{sash:.51,seed:16,glass:sky}),
      pane(7.685,.879,1.936,4.086,.081,auburn,{sash:.636,seed:17}),
      pane(10.418,.957,1.855,4.182,.074,plum,{sash:.503,seed:18,blind:1}),
      pane(7.642,.862,5.431,7.424,.129,iron,{sash:.461,seed:19,blind:3}),
      pane(10.399,.891,5.419,7.419,.107,plum,{sash:.631,seed:21,blind:3}),
    ],1.571);
    B(.01,-.022,4.627,len+.006,.062,4.692,rust);
    B(.008,-.029,8.063,len-.013,.064,8.125,brownStone);
    for(let k of [0,1,2]){
      B(.002,-.033-k*.027,8.223+k*.098,len-.009,.071,8.33+k*.098,k===2?rust:brown);
    }
    for(let j=0;j<10;j++){
      const x=.217+1.685*j;
      B(x-.054,-.11,8.439,x+.069,.024,8.698,rain);
    }
    for(let x of [.224,len-.161])drainpipe(x,0,.467,8.677,x<5?.168:-.147);
    B(.026,-.198,8.637,len-.021,.111,8.754,gun);
    conduit(3.031,0,.847,4.476,lead);
    B(2.901,-.164,1.011,3.163,.071,1.427,grey);
    rod(v(3.036,-.136,1.254),v(3.036,-.19,1.254),.074,iron,9);
    for(let z of [4.476,4.536,7.907]){
      for(let j=0;j<8;j++){
        const p=i=>v(div(i,8,0,len),-.091,z-.081*Math.sin(i/8*pi));
        rod(p(j),p(j+1),.008,iron,5);
      }
    }
    B(1.316,-.079,6.483,1.509,.028,6.696,gun);
    rod(v(1.417,-.059,6.55),v(1.512,-.339,6.466),.047,iron,7);
    for(let j=0;j<7;j++)rodZ(1.94+.087*j,-.051,.7,1.295,.012,iron,5);
  });
}
function south(){
  // A party wall faces the side of 12 Degrees. Preserve the narrow
  // return even where the upper projection of the neighbour shades it.
  place(v(endU,.216),Y,()=>{
    const w=rearT[2]-.216;
    B(.028,.011,.121,w,.274,1.386,stone);
    B(.022,.016,1.367,w,.258,8.468,brown);
    B(2.407,.014,8.381,w,.228,10.917,rust);
    const p=(x,z)=>v(x,.017,z);
    quad(p(2.409,10.881),p(w-.006,10.881),p(w-.006,11.074),p(2.409,11.576),brown);
    B(.039,-.006,4.517,w,.031,4.573,rust);
    B(.036,-.008,7.874,w,.044,7.939,rose);
    for(let j of [3.46,9.57,14.17]){
      B(j,-.018,1.163,j+.173,.041,8.614,rust);
      B(j-.041,-.034,7.883,j+.211,-.01,8.014,lead);
    }
  });
}
function slot(u,t,flip,n,kind){
  const w=rearT[n]-t;
  place(v(u,flip?rearT[n]:t),v(0,flip?-1:1),()=>{
    const low=flip?1.51:4.189,x=flip?w-2.047:1.891;
    const [trim,sash,bricks]=[[ink,greySash,brick],[red,chalk,rose],[plum,iron,dark],[lead,lead,rose]][kind];
    const cut=[
      pane(low,.697,1.516,3.164,0,trim,{sash:.496,glass:sky,seed:2*kind+4}),
      pane(x,.743,5.191,6.983,.068,sash,{sash:.563,glass:clear,seed:5*kind+2}),
      pane(w-x,.619,5.561,6.984,.068,trim,{bars:[0,.602,1],glass:sky,seed:2+kind}),
      pane(x+.183,.612,8.316,9.975,.048,sash,{sash:.5,glass:sky,seed:6+kind}),
    ];
    wall(0,w,0,.164,10.923,bricks,cut,1.219);
    const d=flip?-1:1,min=flip?10.834:11.137,max=flip?11.13:10.824;
    quad(v(0,0,10.867),v(w,0,10.867),v(w,0,max+.107),v(0,0,min+.117),bricks);
    beam(v(.052,-.055,min+.039),v(w-.014,-.055,max+.038),.057,.092,lead,Y);
    conduit(flip?.36:w-.36,0,1.11,7.92,pipe);
    B(w*.418,-.032,4.389,w*.672,.055,4.491,dark);
  });
}
function slotRoof(j){
  const [l,r,t,w,u,n,a,b,z0,z1,z2,z3]=twoSheds[j];
  const m=(l+r)/2,full=j===0?3.833:3.749;
  const hood=(x,t,l,r,h,k,paint)=>{
    const p=v(x,l,h),q=v(t,l,h),A=v(t,r,k),B0=v(x,r,k),d=Z.scale(.089);
    quad(p,q,A,B0,paint);
    quad(p.sub(d),B0.sub(d),A.sub(d),q.sub(d),aged);
    for(let [a,b]of [[p,q],[q,A],[A,B0],[B0,p]])quad(a.sub(d),b.sub(d),b,a,rain);
    const count=Math.ceil((r-l)/.208);
    for(let i=1;i<count;i++)beam(mix(p,B0,i/count),mix(q,A,i/count),.011,.021,slate);
    beam(A,B0,.068,.11,metal);
  };
  hood(l+.003,r-.005,t-.127,w,z0,z1,roof);
  const split=j===0?16.843:16.765;
  hood(l+.001,r-.003,u,split,z2,full,j?pitch:slate);
  if(j){
    hood(a,m,split,n,full,3.117,slate);
    hood(m+.001,b,split,n-.028,full-.027,3.473,pitch);
  }else hood(a,b,split,n,full,z3,slate);
  // The two low roofs in the southern passage have different eaves.
  // Use their respective pitches to meet both sides of the Y supports.
  const splitH=x=>j&&x>m?full-.027:full;
  const endH=x=>j?(x>m?3.473:3.117):z3;
  const endT=x=>j&&x>m?n-.028:n;
  const level=(x,y)=>y<=split
    ?div(y-u,split-u,z2,full)
    :div(y-split,endT(x)-split,splitH(x),endH(x));
  if(j){
    // Close the height step on the shared ridge and flash each side.
    const bottom=v(m,split,full-.113),s=v(m,n-.031,3.023);
    const top=v(m,split,full-.027),p=v(m,n-.028,3.476);
    quad(bottom,s,p,top,wood);
    quad(top,p,s,bottom,wood);
    beam(top,p,.109,.079,lead,X);
  }
  for(let [a0,a1,x]of (j?[[a,m,l],[m,b,r]]:[[a,b,l]])){
    const yy=n-.138,lev=level(x,yy);
    beam(v(a0,yy,lev-.118),v(a1,yy,lev-.118),.159,.116,siding,Z);
    const e=endT(x);
    for(let u0 of [a0+.058,a1-.059]){
      beam(v(u0,split,splitH(x)-.101),v(u0,e,endH(x)-.101),.097,.092,wood,X);
    }
  }
  for(let [x,at]of rearPins.slice(j*3,(j+1)*3)){
    const z=brownGround(x,at);
    const top=level(x,at)-.089;
    B(x-.054,at-.061,z-.04,x+.049,at+.036,top,aged);
    B(x-.081,at-.079,z-.042,x+.083,at+.068,z+.116,stone);
    beam(v(x,at,top-.588),v(x,at-.561,level(x,at-.561)-.092),.083,.094,siding,X);
    beam(v(x,at,top-.443),v(x+(x>m?-.416:.406),at,top-.046),.056,.083,aged,Y);
    if(j&&x===m){
      B(x-.026,at-.056,top-.033,x+.063,at+.042,level(r,at)-.051,siding);
      beam(v(x,at,top-.14),v(x+.484,at,level(r,at)-.128),.083,.093,siding,Y);
    }
  }
  for(let [x,dir]of [[l+.068,-1],[r-.069,1]]){
    beam(v(x,t-.069,z0-.109),v(x,w-.029,z1-.111),.106,.118,lead,X);
    beam(v(x,u,z2-.109),v(x,split,full-.105),.093,.121,wood,X);
    beam(v(x,split,splitH(x)-.106),v(x,endT(x)-.026,endH(x)-.096),.09,.108,wood,X);
    const stem=x+dir*.039;
    for(let y of [u+.114,split-.075]){
      const z=level(x,y);
      B(stem-.046,y-.087,z-.234,stem+.043,y+.094,z-.091,aged);
    }
  }
  // The open strip between the high and low lean-tos is retained.
  place(v(r,t),v(-1,0),()=>{
    const w=r-l;
    wall(0,w,0,.131,11.041,j?brick:rose,[
      pane(w*.51,.894,.756,2.938,.059,j?coal:wood,{door:true,seed:j+10}),
      pane(w*.52,.796,5.562,7.037,.07,siding,{sash:.534,seed:j+21}),
      pane(w*.473,.727,8.21,9.946,.066,iron,{sash:.528,seed:j+14}),
    ],.677);
    B(0,-.042,10.991,w,.068,11.202,brown);
    B(.151,-.082,3.013,.262,.023,4.299,pipe);
  });
}
function rearWall(l,r,t,bricks,panes){
  // Below the northwest rake the north wall ends nearly three metres
  // lower than the membrane. End the brickwork at the actual hip.
  if(l<.82){
    const split=2.896;
    place(v(split,t),v(-1,0),()=>wall(0,split-l,0,.144,8.808,bricks,
      panes.filter(w=>w.x<split).map(w=>({...w,x:split-w.x})),1.305));
    l=split;
  }
  place(v(r,t),v(-1,0),()=>wall(0,r-l,0,.144,10.883,bricks,
    panes.filter(w=>w.x>=l).map(w=>({...w,x:r-w.x})),1.305));
  const hi=l<10?11.536:l<20?11.038:11.117;
  B(l,t-.133,10.841,r,t,10.979,bricks);
  B(l,t-.106,10.925,r,t-.004,hi,bricks);
  B(l-.032,t-.044,hi-.097,r+.029,t+.117,hi+.029,metal);
}
function balcony(a,b,y,d,z,m,wooden=false){
  B(a,y-.101,z-.159,b,y+d,z-.014,aged);
  const n=Math.ceil((b-a)/.137);
  for(let j=0;j<n;j++){
    const x=div(j,n,a,b);
    B(x+.002,y-.044,z-.027,x+(b-a)/n-.003,y+d+.017,z,boards[(j*3+2)%5]);
  }
  const count=Math.ceil((b-a)/1.072);
  for(let j=0;j<=count;j++){
    const x=div(j,count,a+.045,b-.045);
    B(x-.04,y+d-.072,z-.111,x+.04,y+d+.016,z+1.036,m);
    B(x-.044,y-.022,z-1.313,x+.063,y+.094,z+.009,m);
    beam(v(x,y+.017,z-1.301),v(x,y+d-.113,z-.123),.075,.108,m,X);
    if(j<count&&wooden){
      const t=div(j+1,count,a+.045,b-.045);
      B(x+.031,y+d-.112,z+.114,t-.044,y+d-.061,z+.949,weathered);
      beam(v(x,y+d,z+.112),v(t,y+d,z+.974),.037,.082,m,Y);
      beam(v(x,y+d,z+.975),v(t,y+d,z+.112),.037,.082,m,Y);
    }
  }
  if(!wooden)for(let j=1;j<2*n;j+=2){
    const x=div(j,n*2,a,b);
    rodZ(x,y+d-.036,z+.019,z+1.046,.014,m,6);
  }
  for(let x of [a,b]){
    B(x-.029,y-.064,z+.976,x+.03,y+d+.034,z+1.057,m);
    for(let j=0;j<7;j++)rodZ(x,div(j,7,y,y+d),z,z+1.017,.02,m,6);
  }
  for(let h of [.066,.967])B(a-.021,y+d-.079,z+h,b+.023,y+d+.027,z+h+.066,m);
}
function east(){
  const F=(x,z,h,m,i,k=0)=>pane(x,.835,z,h,.067,m,{sash:k?.621:.479,blind:k,glass:i%2?sky:glass,seed:i});
  const D=(x,z,m,i)=>pane(x,1.014,z,z+2.037,.041,m,{door:true,seed:i,glass:sky});
  const t=rearT[0];
  rearWall(gableU,5.894,t,brick,[
    D(2.029,1.454,greySash,18),pane(3.738,1.293,1.467,3.481,.03,
      lead,{glass:glass,blind:1,seed:19,bars:[0,.5,1]}),
    F(2.394,5.252,7.019,chalk,1),F(4.326,5.248,7.024,iron,2),
    D(3.671,8.186,ink,20),
  ]);
  rearWall(5.894,10.022,t,rose,[
    F(6.72,1.951,3.55,greySash,9,2),D(8.831,.711,ink,3),
    F(6.657,5.212,6.989,ink,12),F(9.103,5.363,6.952,teak,13),
    D(7.589,8.228,iron,4),F(9.387,8.613,10.164,iron,15),
  ]);
  const p=rearT[1];
  rearWall(12.095,16.176,p,brown,[
    D(13.197,.71,auburn,2),F(14.818,1.525,3.044,chalk,27,3),
    F(13.267,5.119,6.867,lead,5),F(15.302,5.183,6.952,iron,14),
    D(14.256,8.141,ink,11),
  ]);
  rearWall(16.176,20.184,p,brick,[
    F(16.984,1.611,2.968,teak,31),D(19.171,.69,lead,2),
    F(16.899,4.86,6.797,chalk,4,2),F(19.119,4.821,6.811,greySash,25),
    F(16.952,8.838,10.248,ink,16),D(18.913,8.017,lead,12),
  ]);
  const a=rearT[2];
  rearWall(22.091,26.843,a,brown,[
    D(23.452,.691,ink,12),F(25.447,1.451,2.811,greySash,13),
    F(23.42,4.757,6.721,lead,22),F(25.86,4.665,6.689,coal,23),
    F(23.17,8.385,10.182,red,31,3),F(25.462,8.298,9.98,ink,34),
  ]);
  rearWall(26.843,endU,a,rose,[
    D(27.848,.569,siding,5),F(29.748,1.692,3.127,wood,14,1),
    F(27.861,4.819,6.929,teak,23),F(29.719,4.823,6.873,gun,4,1),
    F(27.94,8.521,10.101,teak,8),F(29.679,8.546,10.086,iron,5,2),
  ]);
  balcony(1.536,5.191,t,1.176,8.232,aged,true);
  balcony(6.209,9.888,t,1.327,8.306,iron);
  balcony(13.225,15.826,p,1.183,8.124,aged);
  balcony(16.627,19.772,p,1.216,8.072,oldRail,true);
  for(let [l,r,y]of [[.769,5.793,t],[12.18,20.062,p],[22.213,30.951,a]]){
    const m=l===.769?brown:pipe;
    B(l,y-.067,7.942,r,y+.037,8.029,m);
    B(l+.022,y-.031,7.883,r-.011,y+.026,7.949,brick);
    for(let x of [l+.093,r-.094]){
      place(v(x,y),v(-1,0),()=>{
        drainpipe(0,0,brownGround(x,y)+.019,l===.769?7.942:10.833);
      });
    }
  }
  for(let x of [2.616,4.693,9.815,13.809,18.839,25.22,28.438]){
    const y=x<11?t:x<21?p:a;
    B(x-.099,y-.041,3.231,x+.105,y+.113,3.414,iron);
    B(x-.068,y+.04,3.222,x+.076,y+.121,3.249,light);
  }
  for(let y of [t+.073,t+.094]){
    for(let i=0;i<10;i++){
      const p=j=>v(div(j,10,gableU,9.887),y,4.823-.115*Math.sin(j*.314)+y-t);
      rod(p(i),p(i+1),.011,iron,4);
    }
  }
}
const oldRail=new M(0x573b33,.432);
function firstPorch(){
  const [l,t,r,n]=backPorch,[a,b,c,d,h,num]=backStep;
  B(l,t,.217,r,n,h-.062,stone);
  for(let j=0;j<7;j++){
    const u=div(j,7,t,n);
    B(l-.022,u+.003,h-.073,r+.03,div(j+1,7,t,n)-.004,h,boards[j%5]);
  }
  const z=brownGround(a,d);
  for(let k=0;k<num;k++){
    const y=div(k,num,b,d),next=div(k+1,num,b,d),top=h-k*(h-z)/num;
    B(a,y,.193,c,next,top-.041,grey);
    B(a-.024,y-.003,top-.049,c+.018,next+.016,top,boards[(k+2)%5]);
    for(let x of [a-.023,c+.027]){
      B(x-.024,y+.047,top-.027,x+.024,y+.072,top+.796,aged);
    }
  }
  for(let x of [a-.025,c+.028]){
    beam(v(x,b,h+.848),v(x,d,z+.87),.085,.089,aged,X);
    B(x-.049,d-.081,z-.076,x+.051,d+.014,z+.912,aged);
    B(x-.051,b-.055,h-.114,x+.046,b+.044,h+.887,aged);
  }
  for(let k=0;k<12;k++){
    const x=div(k,12,l,a-.016);
    B(x-.021,n-.037,h-.075,x+.017,n+.008,h+.832,aged);
  }
  for(let x of [l,r]){
    for(let i=0;i<9;i++){
      const u=div(i,9,t,n);
      B(x-.026,u-.027,h-.117,x+.022,u+.029,h+.841,aged);
    }
    B(x-.041,t,h+.768,x+.042,n+.019,h+.874,siding);
  }
  B(l-.037,n-.086,h+.774,a+.026,n+.016,h+.854,siding);
  B(l-.034,n-.069,h+.064,a-.022,n+.012,h+.109,siding);
  const p=v(.83,t,4.794),q=v(5.329,t,4.794),R=v(5.329,18.113,4.431),s=v(.83,18.113,4.431);
  quad(p,q,R,s,slate);
  const thick=Z.scale(.103);
  quad(s.sub(thick),R.sub(thick),q.sub(thick),p.sub(thick),siding);
  for(let [a,b]of [[p,q],[q,R],[R,s],[s,p]])beam(a,b,.14,.104,lead);
  for(let x of [1.166,2.812,5.147]){
    B(x-.067,t,3.237,x+.059,t+.086,4.751,aged);
    beam(v(x,t+.017,3.312),v(x,18.039,4.403),.081,.11,aged,X);
  }
  // Dark soffit boards, fascia under the slope and the short return
  // at the porch corner. Hardware bears on brick between door and sash.
  for(let j=0;j<18;j++){
    const u=div(j+.5,18,.835,5.322);
    beam(v(u,t,4.693),v(u,18.111,4.329),.019,.025,weathered,X);
  }
  B(.826,18.051,4.318,5.347,18.131,4.418,lead);
  for(let x of [1.166,2.812,5.147]){
    B(x-.086,t+.072,3.354,x+.083,t+.099,3.618,aged);
    for(let z of [3.434,3.591])rod(v(x,t+.091,z),v(x,t+.134,z),.018,metal,7);
    beam(v(x,t,4.673),v(x,18.069,4.337),.088,.064,siding,X);
  }
  emitter(v(2.318,17.09,3.961),2.059,.372,0xffe4c3);
}
export function brownRear(){
  group('Beverley · Stephanie Street flank and north porch');
  place(v(...brownOrigin),v(...brownAxis),()=>{north();south();firstPorch();});
  group('Beverley · east balcony returns and paired back courts');
  place(v(...brownOrigin),v(...brownAxis),()=>{
    east();
    slot(10.022,10.021,false,0,0);
    slot(12.095,10.021,true,1,1);
    slot(20.184,10.239,false,1,2);
    slot(22.091,10.239,true,2,3);
    slotRoof(0);slotRoof(1);
  });
}

