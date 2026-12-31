// Beverley west wall, read from TOBuilt 16259 and ERA October 2025.
// The six units share wall planes, but not corner projections,
// sash/transom divisions, glazing colours, or entrance treatments.
import {M,X,Y,Z,B,v,pi,tau,div,place,group,frame,panel,rod,rodZ,beam,tube,text,quad,tri,emitter} from './craft.js';
import {wall,pane,stone,ochre,gun,chalk,linen,auburn,teak,lead,iron,
  rain,pitch,sky,glass,clear,amber,bone,brick,rose,dark,fire,coal,green,grey,
  red,wood,plum,ink,dusk,warm,honey,neutral,light,steel,slate,aluminum} from './brown-joinery.js';
import {brownOrigin,brownAxis,frontY,reveal,oriels,gableU,endU} from './brown-plan.js';

const russet=new M(0x83372d,.0215),burnt=new M(0x883d31,.0215),
  brown=new M(0x86452d,.0215),umber=new M(0x7a4132,.0215),
  bark=new M(0x773625,.0215),terra=new M(0x96422d,.0215),
  salvia=new M(0x57644e,.0219),navy=new M(0x273347,.0218),
  soot=new M(0x32292d,.0219),amberBrick=new M(0x985238,.0215),
  greySky=new M(0x787974,-7.421),shade=new M(0x52544f,.37934),
  gloss=new M(0x775337,.561),blueGlass=new M(0x405467,-7.415),
  forest=new M(0x3b433f,.0218),cream=new M(0xd5caa9,.0218);
const high=8.469;
const ones=[0,1],double=[0,.5,1],three=[0,.178,.822,1];
function grille(x,y,z,h,w,n,col){
  for(let j=0;j<n;j++){
    const a=div(j+.5,n,x-w/2,x+w/2);
    rodZ(a,y,z,h,.01,col,5);
  }
  for(let t of [z+.088,h-.081])B(x-w/2,y-.015,t,x+w/2,y+.021,t+.026,col);
}
function lintel(x,d,w,z,paint){
  B(x-w*.514,d-.054,z,x+w*.514,d+.082,z+.048,paint);
  B(x-w*.523,d-.074,z+.036,x+w*.523,d+.085,z+.122,paint);
  B(x-w*.544,d-.129,z+.111,x+w*.544,d+.032,z+.158,paint);
  for(let j=0;j<5;j++){
    const u=div(j,4,x-w*.47,x+w*.47);
    B(u-.036,d-.093,z+.023,u+.034,d-.063,z+.119,paint);
  }
}
function band(x,a,y,z,paint){
  B(x-.011,y-.039,z,a+.013,y+.077,z+.068,paint);
  B(x-.015,y-.059,z+.039,a+.02,y+.071,z+.102,paint);
  B(x-.027,y-.079,z+.071,a+.031,y+.067,z+.096,dark);
}
function mortar(l,r,y,z,h,m){
  for(let i=0;i<3;i++){
    B(l,y-.012-i*.014,z+i*.083,r,y+.021,z+.079+i*.083,m);
  }
  B(l-.013,y-.053,h-.079,r+.008,y+.041,h-.028,rain);
}
function cheek(a,b,m){
  const [x,d]=a,[u,t]=b;
  B(x-.008,d,.156,u+.011,t,1.457,stone);
  B(x-.006,d,1.451,u+.009,t,high,m);
  B(x-.017,d-.004,1.38,u+.018,t+.023,1.484,ochre);
  B(x-.025,d-.019,4.631,u+.022,t+.029,4.711,m);
}
function bell(x,y,z,s,t=0){
  B(x-.063,y-.072,z-.167,x+.061,y+.016,z+.144,iron);
  B(x-.049,y-.082,z+.023,x+.044,y-.067,z+.119,lead);
  for(let k=0;k<4;k++)B(x-.039,y-.089,z-.114+k*.024,x+.037,y-.074,z-.106+k*.024,steel);
  if(t===1){
    rod(v(x,y-.021,z+.398),v(x,y-.059,z+.398),.14,iron,16);
    rod(v(x,y-.051,z+.398),v(x,y-.068,z+.398),.127,linen,16);
    text(s,x,y-.081,z+.399,.114,.081,gun);
  }else{
    B(x-.134,y-.054,z+.297,x+.136,y+.016,z+.483,t?bone:navy);
    B(x-.122,y-.061,z+.319,x+.122,y-.041,z+.468,t?linen:ink);
    text(s,x,y-.069,z+.391,.126,.081,t?lead:bone);
  }
}
function rainHead(x,y,z,colour){
  B(x-.093,y-.051,z-.129,x+.107,y+.021,z+.123,colour);
  rod(v(x,y-.034,z+.084),v(x,y-.254,z+.084),.022,colour,7);
  rodZ(x,y-.219,z-.057,z+.084,.037,colour,7,.083);
  rodZ(x,y-.219,z-.163,z-.053,.064,light,8,.056);
  rodZ(x,y-.219,z-.192,z-.153,.035,colour,8,.079);
}
function front39(){
  const d=oriels[0][3];
  wall(gableU,.873,frontY,.166,high,brick,[],1.463);
  // No. 39. The left half of the ground arch is in the shadow of the
  // landing. The two upstairs lights retain separate rounded headers.
  wall(.873,4.492,d,.169,high,fire,[
    pane(2.614,1.01,.502,1.17,.031,iron,{sash:.47,bars:double}),
    pane(2.661,1.537,1.974,3.749,.614,ink,
      {sash:.631,glass:greySky,blind:3,stained:true,hood:brick,seed:4}),
    pane(2.033,.735,5.286,7.081,.142,ink,{sash:.633,glass:sky,seed:5}),
    pane(3.295,.745,5.27,7.087,.119,forest,{sash:.614,glass:clear,seed:9}),
  ],1.477);
  band(.86,4.521,d,4.639,terra);
  mortar(.878,4.482,d,7.884,8.239,fire);
  grille(2.622,d-.041,.493,1.139,1.067,9,lead);
  for(let x of [2.144,3.407]){
    B(x-.38,d+.103,6.634,x+.234,d+.141,6.688,iron);
  }
  B(3.731,d-.054,2.348,4.067,d+.017,2.624,ink);
  for(let j=0;j<4;j++)B(3.779,d-.058,2.409+.044*j,4.017,d-.026,2.425+.044*j,linen);
  bell(4.121,d,2.882,'39',1);
  // Both exposed returns have the cover of the stone water table.
  cheek([.87,d+.035],[1.042,.964],fire);
  cheek([4.312,d+.074],[4.482,1.141],brick);
}
function entries(k){
  const [l,r]=reveal(k);
  const data=[
    [[5.313,6.569],[1.609,1.609],[ink,teak],[fire,amberBrick],[iron,green]],
    [[15.286,16.589],[1.653,1.653],[plum,navy],[burnt,brown],[chalk,linen]],
    [[25.49,26.688],[1.412,1.412],[iron,ink],[umber,bark],[ink,coal]],
  ][k];
  const [[left,right],z,paint,m,sash]=data,split=(left+right)*.5;
  for(let j=0;j<2;j++){
    const x=j?right:left;
    const [a,b]=j?[split,r]:[l,split];
    const m0=m[j],style=paint[j];
    const lWidth=k===2?.94:1.006;
    const arc=k===2&&j===1?.041:.466;
    wall(a,b,frontY,.182,high,m0,[
      pane(x,lWidth,z[j],3.721,arc,style,{glass:k===1?blueGlass:glass,door:true,left:!!j,seed:k*2+j,stained:j!==k}),
      pane(x+.015*(j?1:-1),k===1?.873:.809,5.508+.082*(k===2),7.088,.061,sash[j],{
        sash:k===2&&j===0?.784:.557,glass:j?sky:greySky,blind:k===1?(j?3:0):2,seed:19+2*k+j}),
    ],1.447);
    mortar(a,b,frontY,7.973,8.346,m0);
    if(k===1&&!j){
      B(a+.03,.752,4.413,b,.971,4.489,dark);
      B(x-.432,.777,7.253,x+.429,.938,7.342,stone);
    }
  }
  for(let i=0;i<2;i++){
    const x=i?r-.071:l+.08;
    B(x-.039,.534,2.398,x+.056,.912,2.774,k===2?soot:lead);
    B(x-.046,.502,2.715,x+.071,.842,2.769,gun);
    B(x-.029,.499,2.532,x+.04,.556,2.638,dusk);
  }
  rainHead(split,frontY,4.255,k===1?iron:lead);
  emitter(v(split,.253,3.997),1.859,.513,0xffd1a6);
}
function front37(){
  const d=oriels[1][3];
  const m=10.926;
  wall(7.237,m,d,.152,high,amberBrick,[
    pane(9.158,.889,.453,1.092,.061,lead,{bars:double}),
    pane(9.255,2.022,2.014,3.716,.542,linen,{bars:three,sash:.73,glass:glass,stained:true,hood:brown,seed:3}),
    pane(9.289,1.938,5.43,7.121,.131,salvia,{bars:[0,.244,.744,1],sash:.753,glass:sky,blind:1,seed:14}),
  ],1.457);
  band(7.25,m,d,4.543,amberBrick);
  band(7.28,m,d,7.569,fire);
  lintel(9.278,d,2.166,7.273,green);
  for(let x of [8.41,10.098])B(x-.061,d+.06,5.46,x+.037,d+.116,7.133,grey);
  bell(7.784,d,2.926,'37',2);
  cheek([7.245,d+.027],[7.424,frontY+.112],amberBrick);
}
function front35(){
  const d=oriels[1][3],x=12.643;
  wall(10.926,14.588,d,.144,high,burnt,[
    pane(12.653,1.061,.442,1.159,.038,gun,{bars:[0,.32,.652,1],glass:blueGlass}),
    pane(x,2.143,2.002,3.701,.593,plum,
      {bars:[0,.174,.79,1],glass:clear,stained:true,blind:3,hood:burnt,seed:31}),
    pane(x,1.929,5.415,7.101,.112,auburn,{bars:[0,.198,.789,1],sash:.745,glass:glass,seed:8}),
  ],1.452);
  band(10.929,14.589,d,4.554,terra);
  mortar(10.941,14.586,d,7.602,8.327,burnt);
  lintel(x,d,2.169,7.259,red);
  grille(12.654,d-.037,.435,1.175,1.11,8,iron);
  bell(14.212,d,2.971,'35');
  cheek([14.399,d+.076],[14.576,1.078],burnt);
}
function front33(){
  const d=oriels[2][3],x=19.269;
  wall(17.351,21.046,d,.157,high,brown,[
    pane(19.393,1.027,.479,1.182,.052,linen,{bars:double,glass:greySky}),
    pane(x,2.213,2.061,3.729,.542,cream,{bars:[0,.194,.817,1],glass:blueGlass,stained:true,hood:amberBrick,seed:2}),
    pane(x,2.033,5.459,7.105,.113,linen,{bars:[0,.176,.795,1],sash:.738,glass:sky,blind:3,seed:19}),
  ],1.48);
  band(17.352,21.046,d,4.614,amberBrick);
  mortar(17.366,21.044,d,7.598,8.338,brown);
  for(let i=0;i<2;i++){
    const l=i?19.987:18.22;
    B(l,d+.113,2.853,l+.313,d+.172,2.923,linen);
  }
  B(18.337,d+.103,6.544,20.211,d+.159,6.61,cream);
  lintel(x,d,2.247,7.247,cream);
  bell(17.691,d,2.905,'33',1);
  cheek([17.36,d+.026],[17.539,frontY+.097],brown);
}
function front31(){
  const d=oriels[2][3],x=22.799;
  wall(21.046,24.723,d,.161,high,umber,[
    pane(22.503,1.033,.427,1.084,.03,lead,{bars:double,glass:sky,blind:3}),
    pane(x,2.328,1.948,3.668,.571,coal,
      {bars:[0,.152,.847,1],glass:greySky,blind:1,stained:true,hood:umber,seed:4}),
    pane(x+.009,2.124,5.372,7.072,.149,ink,{bars:[0,.501,1],sash:.763,glass:sky,blind:1,seed:5}),
  ],1.401);
  band(21.046,24.723,d,4.565,umber);
  mortar(21.048,24.714,d,7.579,8.31,umber);
  lintel(x,d,2.208,7.262,iron);
  bell(24.382,d,2.768,'31');
  cheek([24.519,d+.013],[24.711,frontY+.119],bark);
}
function front29(){
  const d=oriels[3][3];
  wall(27.511,endU,d,.171,high,bark,[
    pane(29.166,1.113,.448,1.096,.033,coal,{bars:[0,.33,.664,1],glass:blueGlass}),
    pane(29.343,1.637,2.025,3.751,.079,ink,{bars:double,glass:sky,blind:2,seed:6}),
    pane(28.621,.738,5.346,7.11,.073,ink,{glass:blueGlass,blind:1,seed:8}),
    pane(29.912,.771,5.311,7.13,.091,coal,{sash:.578,glass:sky,seed:11}),
  ],1.427);
  mortar(27.537,31.03,d,7.873,8.266,brown);
  band(27.496,31.077,d,4.598,dark);
  // The lower opening's old arch has been infilled. Its brick hood
  // and the metal flashing below the paired windows are still visible.
  for(let i=0;i<16;i++){
    const p=k=>v(29.301-.925*Math.cos(k*pi/16),d-.023,3.909+.476*Math.sin(k*pi/16));
    beam(p(i),p(i+.99),.048,.151,brown,Y);
  }
  B(27.572,d-.172,4.683,31.021,d+.126,4.801,ink);
  B(27.61,d-.222,4.745,31.043,d+.041,4.835,rain);
  bell(28.046,d,2.591,'29',1);
  cheek([27.515,d+.024],[27.736,frontY+.097],dark);
}
function wiring(){
  for(let [u,head,end,k]of [[4.647,8.221,.407,1],[15.968,8.207,.365,0],[27.336,8.253,.294,1]]){
    const m=k?rain:aluminum;
    tube([v(u+.146,.341,head+.016),v(u+.146,.382,head-.179),v(u,.648,head-.4),
      v(u,.654,1.776),v(u-.191,.206,1.499),v(u-.191,.188,end)],.043,m,8);
    for(let z of [2.497,4.472,6.705]){
      B(u-.048,.651,z-.027,u+.051,.913,z+.027,m);
      rodZ(u,.648,z-.03,z+.027,.052,lead,9);
    }
  }
  for(let y of [.042,.008])for(let j=0;j<5;j++){
    const k=[.901,4.393,10.922,17.571,24.698,30.937];
    const wire=i=>v(div(i,9,k[j],k[j+1]),y-.11,5.213+.1*Math.sin(j*.399)-.096*Math.sin(i*pi/9)+y*2);
    for(let i=0;i<9;i++)rod(wire(i),wire(i+1),.008,iron,4);
    const p=wire(0);
    rod(p,v(p.x,.334,p.z+.017),.014,lead,5);
  }
}
export function beverleyEntrance(){
  group('Beverley · 39, 37 and 35 / west row and paired dormer');
  place(v(...brownOrigin),v(...brownAxis),()=>{front39();entries(0);front37();front35();});
  group('Beverley · 33, 31 and 29 / cream and black transoms');
  place(v(...brownOrigin),v(...brownAxis),()=>{entries(1);front33();front31();entries(2);front29();wiring();});
}

