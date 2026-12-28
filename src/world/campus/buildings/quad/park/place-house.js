// 62 Wellesley Street West. This tower is a separate volume from
// the offices at 60/60A. Its solarium bands and four canted stacks end
// at a south-facing roof terrace. Only the set-back plant reaches 59 m.
import { M,B,plate,segment,faces,quad,v } from '../../park-east/common.js';
export const rose=new M(0xaa705c,.0215),rowlock=new M(0x985947,.0215),
  returnBrick=new M(0x925442,.0215),joint=new M(0x764436,.0215),
  rail=new M(0x4b4542,.43),gasket=new M(0x262527,.31),
  windowGlass=new M(0x9daeba,-7),matte=new M(0x797c7c,.0219),
  curb=new M(0xb3a69a,.0214);
const sunShade=new M(0xb2b1a5,.0218),valance=new M(0xb5aa98,.0218),
  room=new M(0x414449,.37928),linen=new M(0x928a79,.37933),
  bedroom=new M(0x595553,.37937),kitchen=new M(0x535352,.37931),
  slab=new M(0x81756d,.0214),spacer=new M(0x88817c,.36),
  shade=new M(0x615e57,.0218),leaf=new M(0x52573d,.0217);
const south=37.259,north=61.491,left=1256.718,right=1294.721;
const plan=[
  [left,south],[left,46.02],[1254.923,46.02],[1254.923,50.838],[left,50.838],[left,north],
  [1269.516,north],[1269.516,66.351],[1281.254,66.351],[1281.254,north],
  [right,north],[right,53.019],[1296.139,53.019],[1296.139,46.784],[right,46.784],[right,south],
];
const apron=4.26,roof=51.717,rise=(roof-apron)/17,frameHigh=52.668;
// Widths measured by rectifying the south elevation against the outside
// corners. The long panes have narrow lower operable lights, the faceted
// windows have one window on each splayed side.
const sunrooms=[
  [1256.718,1261.398,4,[4,10,13],1],
  [1265.657,1272.136,6,[1,5,11,16],0],
  [1279.336,1285.781,6,[2,3,8,14],0],
  [1290.023,1294.721,4,[4,5,13],-1],
];
const cant=[
  [1262.272,1264.916,5],[1272.889,1275.123,8],
  [1276.264,1278.602,3],[1286.542,1289.207,7],
];
function lining(f,a,b,z,h,d,m,edgeL,edgeR){
  const corner=Math.min((b-a)*.617,d);
  const l=edgeL?a+corner:a,r=edgeR?b-corner:b;
  f.panel(l,r,z,h,-d,m);
  const P=(u,H,D)=>f.at(u,H,-D);
  quad(P(a,z,0),P(a,h,0),P(l,h,d),P(l,z,d),room);
  quad(P(r,z,d),P(r,h,d),P(b,h,0),P(b,z,0),room);
  quad(P(l,z,d),P(r,z,d),P(b,z,0),P(a,z,0),slab);
  quad(P(a,h,0),P(b,h,0),P(r,h,d),P(l,h,d),slab);
}
function frames(f,a,b,z,t,n,returnEdge) {
  const u0=z+.461;
  f.panel(a,b,z,t,-.108,windowGlass);
  for(let i=0;i<=n;i++){
    const x=a+i*(b-a)/n;
    const l=Math.max(a,x-.031),r=Math.min(b,x+.031);
    f.ledge(l,r,z,t,-.169,-.045,rail);
    if(i===0||i===n)continue;
    f.panel(x-.016,x+.016,z+.039,t-.039,-.039,gasket);
  }
  f.ledge(a,b,u0-.032,u0+.03,-.154,-.039,rail);
  f.ledge(a,b,z-.065,z+.052,-.238,.062,gasket);
  f.ledge(a,b,t-.077,t+.016,-.129,-.031,rail);
  f.ledge(a,b,z-.088,z-.055,-.023,.075,spacer);
  if(n>=4){
    const k=(b-a)/n;
    for(const j of [1,n-2]){
      f.ledge(a+j*k+.027,a+(j+1)*k-.026,u0-.112,u0-.084,-.111,-.056,gasket);
    }
  }
  if(returnEdge!==0){
    const x=returnEdge>0?b:a;
    f.ledge(x-.057,x+.061,z-.036,t+.027,-.144,.049,rail);
  }
}
function roomLight(f,l,r,z,t,divisions,curtain,outer=0,depth=1.443,m=room){
  const width=r-l;
  lining(f,l,r,z,t,depth,m,outer<0,outer>0);
  if(curtain){
    const a=l+.097,b=r-.097,base=t-(t-z)*.62;
    for(let i=0;i<divisions;i++){
      const u=a+i*(b-a)/divisions,w=u+(b-a)/divisions;
      f.panel(u+.016,w-.013,base,t-.039,-.377,sunShade);
      f.panel(u+.006,w-.014,base-.021,base+.016,-.36,shade);
    }
  }else if(width>4.22){
    // Corner venetian shade and a partition behind the sash.
    const x=outer>0?r-.646:l+.639;
    f.ledge(x-.238,x+.247,z+.11,t-.034,-.64,-.603,valance);
    f.ledge(x-.213,x-.161,z+.174,t,-.603,-.581,shade);
    const p=l+width*.58;
    f.ledge(p-.109,p+.095,z,t,-depth,-depth*.55,linen);
  }
  frames(f,l,r,z,t,divisions,outer);
}
// Recessed brick channel between the two middle solaria.
// The paired outlets alternate with a single stack at the end bays.
function pier(lo,hi,count){
  const f=segment([hi,south],[lo,south]),w=hi-lo;
  f.panel(0,w,apron,frameHigh,0,rose);
  if(!count)return;
  for(let j=0;j<17;j++){
    const z=apron+rise*(j+.271);
    for(const s of (count===1?[0]:[-1,1])){
      const x=w*.5+s*.201;
      f.ledge(x-.089,x+.089,z,z+.147,-.047,.059,rail);
      f.panel(x-.068,x+.069,z+.023,z+.137,.064,gasket);
      f.ledge(x-.084,x+.081,z+.124,z+.157,.014,.105,spacer);
    }
  }
}
function solarium(lo,hi,n,drawn,edge){
  const f=segment([hi,south],[lo,south]);
  for(let j=0;j<17;j++){
    const z=apron+j*rise,a=z+.555,b=z+rise-.273;
    f.ledge(0,f.width,z,a,-.286,0,rose);
    f.panel(0,f.width,b,z+rise,0,rose);
    roomLight(f,0,f.width,a,b,n,drawn.includes(j),edge,1.689,j<4?bedroom:kitchen);
  }
  f.ledge(0,f.width,roof,frameHigh,-.288,0,rose);
}
function canted(a,b,lit){
  const chamfer=(b-a)*.204;
  const points=[[b,south],[b-chamfer,south-.548],[a+chamfer,south-.548],[a,south]];
  const root=segment([b,south],[a,south]);
  plate(points,apron,returnBrick,true);
  plate(points,frameHigh,matte);
  for(let i=0;i<3;i++){
    const f=segment(points[i],points[i+1]),w=f.width;
    f.ledge(-.005,w+.004,roof,frameHigh,-.175,.003,rose);
    f.ledge(-.018,w+.018,frameHigh-.039,frameHigh+.046,-.243,.064,rail);
    for(let j=0;j<17;j++){
      const z=apron+j*rise,u=z+.551,t=z+rise-.271;
      f.ledge(0,w,z,u,-.139,.002,rose);
      f.ledge(0,w,t,z+rise,-.134,.002,rose);
      frames(f,0,w,u,t,i===1?2:1,1);
      if(!i){
        lining(root,0,root.width,u,t,1.604,j===lit?linen:bedroom,false,false);
        plate(points,u,slab);
        plate(points,t,slab,true);
        if(j===lit||j===lit+4){
          root.panel(.053,root.width-.074,u+.286,t,-.329,sunShade);
          root.ledge(.057,root.width-.051,u+.242,u+.291,-.332,-.306,rail);
        }
      }
    }
  }
}
function southern(){
  for(const p of sunrooms)solarium(...p);
  for(const p of cant)canted(...p);
  for(const [l,r,n] of [[1261.398,1262.272,1],[1264.916,1265.657,0],
    [1272.136,1272.889,0],[1275.123,1276.264,2],[1278.602,1279.336,0],
    [1285.781,1286.542,0],[1289.207,1290.023,1]])pier(l,r,n);
  B(left-.048,south-.031,frameHigh-.039,right+.047,south+.328,frameHigh+.041,rail);
}
// Side recesses, rear box rooms and the deep projection at the north
// stair have their own spans. Solid returns at the service risers.
const sides=[
  [[0,1.493,1],[6.117,8.147,2]],
  [],
  [[.61,4.273,3]],
  [],
  [[.914,3.54,2],[5.441,8.932,3]],
  [[0,4.728,4],[5.53,8.472,2],[9.577,12.127,2]],
  [[1.269,3.935,2]],
  [[.543,3.862,3],[4.627,7.107,2],[7.899,11.176,3]],
  [[.628,3.344,2]],
  [[.783,3.396,2],[4.545,7.472,2],[8.439,13.467,4]],
  [[0,3.467,3],[4.364,6.973,2]],
  [],
  [[.558,3.117,2],[3.429,5.714,2]],
  [],
  [[1.589,3.641,2],[8.071,9.525,1]],
];
function sideWall(f,i){
  if(i===15)return;
  let end=0;
  const top=i===7?52.197:frameHigh;
  for(const [left,right,n] of sides[i]){
    const l=left<.032?0:left,r=Math.min(f.width,right+.03>f.width?f.width:right);
    f.panel(end,l,apron,top,0,rose);
    for(let j=0;j<17;j++){
      const z=apron+j*rise,u=z+.554,t=z+rise-.291;
      f.ledge(l,r,z,u,-.147,0,rose);
      f.panel(l,r,t,z+rise,0,rose);
      roomLight(f,l,r,u,t,n,false,l===0?-1:r===f.width?1:0,1.352,(i===2||i===12)?kitchen:room);
    }
    f.panel(l,r,roof,Math.max(roof,top),0,rose);
    end=r;
  }
  f.panel(end,f.width,apron,top,0,rose);
  f.ledge(-.021,f.width+.021,top-.053,top+.057,-.263,.043,rail);
  if(!sides[i].length)f.ledge(.021,.093,apron,top,-.041,.037,returnBrick);
  if(i===0||i===14){
    const x=i===0?3.927:5.478;
    f.ledge(x-.031,x+.031,apron,top,-.011,.031,joint);
  }
}
export function house(){
  plate(plan,apron,slab,true);
  plate(plan,roof,matte);
  southern();
  faces(plan,sideWall);
}
