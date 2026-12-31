// TRSM. City faces 4467 and 4468 combine multiple plants into two
// extrusions. Survey sections separate the open trusses, four air
// handlers, ducts and their risers. Heights below are local (92.412 m).
import {M,rod,quad,plate,pole,frame,ink,iron,zinc,white,steel} from '../geometry.js';
import {louvre,fan,pipeRoute,satin,wire} from './parts.js';
import {garden,schoolXY,roofLine} from './rogers-plan.js';
import {pt,line,box,paving,footprint,slab,concrete,fin,slate,brushed,parapet,roof} from './rogers-site.js';
const membrane=new M(0xbfb8ab,.0214),chassis=new M(0x686566,.414),
  ledge=new M(0xd2d1cb,.447),duct=new M(0xe1e0d8,.46),
  copper=new M(0x856c56,.413),grate=new M(0x665956,.42),silver=new M(0xb6bab8,.507),
  fanBody=new M(0x696768,.431),dark=new M(0x494344,.394),darkSeal=new M(0x847e72,.242);

export function shellRoof(){
 const outline=footprint(roofLine);
 plate([outline,footprint(garden)],roof,membrane);
 for(let i=0;i<4;i++){
   const f=frame(outline[(i+1)%4],outline[i]),r=f.width;
   f.box(-.03,.005,roof-.182,r+.042,.362,roof+.468,concrete);
   f.rail(-.054,r+.066,-.045,.414,roof+.448,roof+.526,parapet);
   f.rail(-.036,r+.032,.368,.603,roof+.027,roof+.183,slate);
   for(let j=1.52;j<r-.58;j+=1.52)f.cap(j-.012,j+.012,-.034,.395,roof+.531,fin);
 }
 // Watertight curb where the east portion meets the stair block.
 const changes=[[34.184,23.843],[43.742,23.789],[43.72,19.967],[58.328,19.874],
   [58.309,16.353],[70.993,16.269],[71.064,27.397],[83.262,27.315],
   [83.29,31.629],[79.756,31.658],[79.869,50.843],[83.848,50.818],
   [83.985,71.233],[79.497,71.266],[79.518,74.387]];
 const spurs=[[[32.736,65.146],[50.238,65.033],[50.2,59.623],[67.36,59.506],
   [67.382,63.169],[83.926,63.063]],[[67.382,63.169],[67.44,69.976]],
   [[44.201,0],[44.203,3.783],[51.355,3.739],[51.328,.006]],
   [[.094,12.123],[5.551,12.081],[5.618,22.553],[.15,22.59]],
   [[.358,53.47],[5.965,53.435],[6.037,63.342],[.427,63.38]]];
 for(const [i,run] of [changes,...spurs].entries()){
   const t=i<3?32.343:31.49;
   for(let j=1;j<run.length;j++){
     const f=line(run[j-1],run[j]);
     f.box(-.074,-.088,roof-.021,f.width+.069,.091,t,slate);
     f.box(-.109,-.122,t-.024,f.width+.127,.132,t+.044,brushed);
     f.box(-.054,-.167,roof,f.width,.189,roof+.157,darkSeal);
   }
 }
 for(const [a,b] of [[12.785,6.115],[8.425,15.293],[8.781,17.112],[78.936,7.442],[79.091,9.237],
    [35.261,11.296],[66.534,10.85],[92.411,32.352],[42.163,12.817],[93.743,49.514]]){
   box(a-.281,b-.273,roof-.017,a+.281,b+.286,roof+.127,darkSeal);
   const [x,y]=schoolXY(a,b);
   pole(x,y,roof+.105,roof+.486,.113,steel,10);
   pole(x,y,roof+.464,roof+.56,.214,ledge,12);
 }
}
function girder(p,q,w=.075){
 rod(p,q,w,brushed,6);
 for(const a of [p,q])rod(a,a.add(q.sub(p).unit().scale(a===p?.155:-.155)),w+.022,steel,6);
}
function gantry(x,y,X,Y,z,n,joints){
 const h=z-.47;
 const arr=[x,...joints,X],r=[y,Y];
 for(const a of arr){
   for(const b of r){
     box(a-.324,b-.324,roof-.019,a+.324,b+.324,roof+.321,darkSeal);
     box(a-.133,b-.137,roof+.303,a+.133,b+.137,z,steel);
     for(const k of [-1,1])box(a-.167,b+.123*k-.023,roof+.281,a+.167,b+.123*k+.023,z,brushed);
     box(a-.199,b-.181,z-.387,a+.199,b+.181,z+.099,fin);
   }
   box(a-.115,y,h,a+.115,Y,z,fin);
   box(a-.162,y-.185,z-.063,a+.162,Y+.181,z,ledge);
   if(a===x||a===X){
     girder(pt(a,y,h-.16),pt(a,Y,roof+.41));
     girder(pt(a,Y,h-.16),pt(a,y,roof+.41));
   }
 }
 for(const b of r){
   box(x-.137,b-.086,h,X+.139,b+.081,z-.054,chassis);
   for(const a of [h,z-.051])box(x-.141,b-.163,a,X+.142,b+.165,a+.062,ledge);
   for(let i=0;i<n;i++){
     const u=x+(X-x)*(i+.5)/n;
     box(u-.026,b-.138,h,u+.026,b+.138,z-.034,steel);
   }
 }
 for(let i=1;i<arr.length;i++){
   const l=arr[i-1],r=arr[i];
   girder(pt(l,y,z-.083),pt(r,Y,z-.083),.092);
   girder(pt(l,Y,z-.178),pt(r,y,z-.178),.09);
   if(i%2){
     girder(pt(l,y,h-.125),pt(r,y,roof+.519),.063);
     girder(pt(r,Y,h-.125),pt(l,Y,roof+.519),.063);
   }
 }
}
function airHandler(x,y,X,Y,z,ends){
 const rise=.83;
 for(const b of [y+.381,Y-.387]){
   box(x-.318,b-.32,roof-.013,X+.323,b+.32,roof+.245,darkSeal);
   for(let i=0;i<5;i++){
     const a=x+.169+(X-x-.338)*i/4;
     box(a-.08,b-.105,roof+.225,a+.081,b+.105,roof+rise,steel);
     box(a-.145,b-.167,roof+.21,a+.143,b+.174,roof+.28,fin);
   }
   box(x-.161,b-.118,roof+rise-.2,X+.157,b+.129,roof+rise,chassis);
 }
 box(x,y,roof+rise-.01,X,Y,z-.166,grate);
 box(x-.068,y-.064,z-.206,X+.073,Y+.067,z,fanBody);
 const panels=Math.ceil((X-x)/1.114);
 for(let i=0;i<=panels;i++){
   const a=x+(X-x)*i/panels;
   box(a-.022,y-.061,roof+rise,a+.022,Y+.064,z+.017,chassis);
   box(a-.025,y-.046,z-.027,a+.026,Y+.047,z+.048,fin);
 }
 for(const b of [y,Y]){
   const f=b===y?line([X,b],[x,b]):line([x,b],[X,b]);
   f.box(.014,-.079,roof+rise,f.width-.012,-.021,roof+rise+.102,steel);
   f.rail(.116,f.width-.128,-.081,-.045,z-1.179,z-1.101,fin);
   if(b===y||x<40)louvre(f,.184,f.width*.32,-.074,roof+1.396,z-1.43,.098,iron);
   for(let i=2;i<panels;i+=2){
     const a=(i+.58)*f.width/panels;
     f.box(a-.14,-.133,roof+1.424,a+.12,-.045,roof+1.752,silver);
     f.box(a-.04,-.155,roof+1.606,a+.069,-.126,roof+1.696,ink);
   }
 }
 for(const [a,L,R,t] of ends){
   const l=Math.min(a,a<x?x:X),r=Math.max(a,a<x?x:X);
   box(l,L,roof+.743,r,R,t,fanBody);
   for(let b=L+.621;b<R-.112;b+=.758)box(l-.038,b,t-.046,r+.043,b+.036,t+.024,fin);
   box(l-.04,L-.113,roof+.682,r+.056,R+.103,roof+.785,steel);
 }
}

// Continuous mitred ducts. Use a bisector at each bend so that the
// inside and outside sheets meet precisely. Heights are the top skins.
function plenum(verts,depth){
 const sections=[];
 for(let i=0;i<verts.length;i++){
   const [a,b,h,w]=verts[i],before=verts[i?i-1:0],after=verts[Math.min(i+1,verts.length-1)];
   const dir=(x,y)=>Math.atan2(y[1]-x[1],y[0]-x[0]);
   const A=i?dir(before,verts[i]):dir(verts[i],after),B=i+1<verts.length?dir(verts[i],after):A;
   const m=(A+B)/2;
   const k=w*.5/Math.cos((A-B)*.5);
   const side=(s,z)=>pt(a-k*s*Math.sin(m),b+k*s*Math.cos(m),z);
   const q=[side(-1,h),side(1,h),side(1,h-depth),side(-1,h-depth)];
   if(i){
     const prev=sections[i-1];
     for(let j=0;j<4;j++){
       const n=(j+1)%4;
       quad(prev[j],prev[n],q[n],q[j],j===0?duct:j===2?chassis:ledge);
     }
     const count=Math.ceil(Math.hypot(a-before[0],b-before[1])/1.37);
     for(let j=1;j<=count;j++){
       const t=j/count;
       const between=k=>prev[k].scale(1-t).add(q[k].scale(t));
       for(let h=0;h<4;h++)rod(between(h),between((h+1)%4),.024,fin,5);
     }
   }
   sections.push(q);
 }
 quad(...sections[0].slice().reverse(),silver);
 quad(...sections.at(-1),silver);
}
function eastCaps(){
 for(const [l,b,r,t,z] of [[84.93,13.254,90.601,23.403,36.043],[95.892,62.187,101.117,74.133,33.791]]){
   box(l,b,roof-.083,r,t,z,concrete);
   box(l-.089,b-.079,z-.116,r+.067,t+.069,z,slate);
   paving(l+.053,b+.056,r-.057,t-.061,z+.006,membrane);
   for(const y of [b,t])box(l-.099,y-.075,z-.021,r+.096,y+.067,z+.205,parapet);
   for(const x of [l,r])box(x-.083,b,z-.027,x+.084,t,z+.204,parapet);
   const f=line([r,t],[r,b]),w=t-b;
   // The stair penthouses have opaque long faces. A threshold,
   // door detail and louvre arrangement are inferred from the footprint.
   for(let a=1.212;a<w;a+=1.212)f.wall(a-.009,a+.009,-.012,roof,z-.118,slate);
   f.rail(1.41,2.447,-.061,.004,roof,roof+2.307,fanBody);
   f.box(1.527,-.137,roof+.9,1.702,-.056,roof+.961,silver);
   louvre(f,w-3.043,w-.321,-.091,z-.971,z-.216,.082,fin);
 }
 box(86.536,15.811,36.026,88.697,18.688,37.198,silver);
 box(86.441,15.735,37.16,88.779,18.759,37.221,ledge);
 for(const y of [19.566,21.113]){
   box(86.338,y-.628,36.047,88.068,y+.538,36.422,fanBody);
   fan(...schoolXY(87.262,y),36.418,.456,5);
 }
 // Flight returns at the northeast plant: the low west assembly runs
 // south well beyond the secondary raised box. Distinct north cowl.
 box(81.542,13.728,roof,83.938,19.884,33.421,fanBody);
 box(81.509,13.703,33.383,83.971,19.907,33.449,silver);
 box(82.164,14.222,33.435,83.967,16.06,35.645,silver);
 for(const y of [13.91,16.204,17.968,19.687]){
   box(81.495,y-.052,roof,81.571,y+.046,33.466,ledge);
   box(81.525,y-.032,33.444,83.95,y+.035,33.486,brushed);
 }
 box(86.398,11.241,roof,89.448,13.267,34.097,fanBody);
 box(86.352,11.203,34.049,89.478,13.283,34.124,silver);
 const north=line([89.404,11.24],[86.406,11.24]);
 louvre(north,.139,north.width-.143,-.019,32.019,33.912,.124,fin);
 // A staggered return around the south edge (visible from the hotel).
 // Heights and centre lines are LiDAR. Individual seams are approximate.
 box(80.319,71.156,roof,84.732,72.913,32.986,fanBody);
 box(81.24,71.613,32.923,82.493,73.91,33.346,silver);
 box(82.798,70.201,roof,84.523,74.051,32.954,silver);
 box(84.582,69.233,roof,87.194,70.891,32.633,fanBody);
 plenum([[83.773,68.518,32.354,.857],[83.767,70.088,32.933,1.097],
  [86.263,70.081,32.576,1.237]],1.045);
 for(const x of [82.866,83.451,84.122,84.465])box(x,72.963,32.952,x+.028,74.058,32.993,ledge);
 plenum([[39.76,71.427,35.048,1.238],[39.96,72.387,35.074,1.13],
   [44.82,72.464,35.021,1.056],[44.778,71.636,35.092,1.096]],1.33);
 box(92.478,12.151,roof,94.479,17.095,32.832,silver);
 plenum([[93.574,13.035,35.132,1.391],[93.579,15.211,34.643,1.369],
  [91.261,15.239,33.349,1.298],[90.579,15.261,33.281,1.301]],1.046);
}
export function roofWorks(){
 shellRoof();
 // North bank. Return plenums pass through the first frame, then bend
 // at different levels around the second. The 9.3 m service gap is open.
 gantry(7.369,20.917,20.533,29.662,37.621,8,[15.26]);
 gantry(57.272,23.285,69.133,29.074,38.025,6,[]);
 airHandler(24.007,20.604,32.202,26.674,38.178,[
    [20.761,20.877,26.56,35.192],[34.166,20.692,27.296,35.593]]);
 airHandler(45.686,20.416,53.343,26.193,38.531,[
    [43.806,20.831,27.385,35.564],[55.48,20.321,26.644,35.682]]);
 plenum([[24.167,25.122,37.49,2.536],[19.146,25.146,37.388,2.423],
   [17.612,24.267,36.8,2.205],[10.765,24.168,35.131,2.168],[10.693,21.877,35.066,2.013]],1.588);
 plenum([[24.17,22.254,35.128,2.601],[14.223,22.291,34.827,2.395],
   [12.27,24.735,34.57,2.376],[9.237,24.705,34.472,2.379]],1.949);
 box(9.731,20.813,roof,11.715,22.094,35.023,silver);
 box(8.183,23.507,roof,9.368,25.907,34.487,silver);
 plenum([[53.173,21.844,35.394,2.418],[58.984,21.782,34.978,2.243],
    [62.391,18.815,34.812,2.437],[67.738,18.751,34.788,2.365]],1.772);
 plenum([[53.185,24.469,38.02,2.519],[56.195,24.487,38.142,2.431],
   [58.761,25.261,37.794,2.014],[61.726,24.847,35.006,2.186],
   [67.754,24.824,34.933,2.087],[67.741,21.112,34.876,1.915]],1.614);
 box(66.862,17.621,roof,68.109,21.288,34.762,silver);
 box(64.991,24.238,roof,67.775,25.74,33.541,chassis);
 // South bank turns to exhaust across the setback at the south wing.
 gantry(14.652,63.46,24.102,72.219,37.713,7,[21.11]);
 gantry(50.569,70.717,67.069,74.401,38.001,9,[58.397]);
 airHandler(27.921,66.622,35.302,72.14,38.276,[
    [24.33,66.436,72.037,35.58],[36.995,66.642,72.415,35.566]]);
 airHandler(43.118,65.851,50.774,71.821,38.272,[
    [40.913,65.891,71.955,35.529],[54.024,65.763,71.93,35.618]]);
 plenum([[28.113,70.701,37.742,2.737],[23.586,70.727,37.698,2.695],
   [20.668,69.868,36.476,2.571],[16.909,69.802,36.29,2.43],[16.829,66.755,36.182,2.433]],1.854);
 plenum([[27.997,67.961,35.635,2.254],[25.043,67.944,35.633,2.225],
   [21.795,69.512,34.843,2.354],[17.815,69.494,34.552,2.364]],1.683);
 box(15.561,65.646,roof,18.069,66.886,36.202,silver);
 box(16.995,68.326,roof,18.626,70.875,34.484,silver);
 plenum([[50.613,68.627,37.817,2.704],[54.037,68.663,37.68,2.532],
   [57.33,68.494,36.48,2.576],[62.362,68.463,36.43,2.411],[62.326,64.846,36.376,2.305]],1.927);
 box(61.111,63.643,roof,63.615,65.12,36.353,silver);
 box(57.971,70.846,roof,67.256,74.171,37.655,duct);
 for(let i=0;i<7;i++)box(58.091+i*1.407,70.807,37.584,58.148+i*1.407,74.206,37.724,brushed);
 for(const [l,b,r,t,h] of [[33.904,25.228,43.852,25.191,32.374],
   [36.992,72.194,41.255,72.205,32.159],[79.847,71.963,86.14,71.921,32.407]]){
   for(let j=0;j<3;j++)pipeRoute([pt(l,b-j*.183,roof+.018),pt(l,b-j*.183,h),
     pt(r,t-j*.183,h),pt(r,t-j*.183,roof+.021)],.069,j===0?copper:silver);
   for(let a=l+.727;a<r;a+=2.819){
     box(a-.042,b-.477,roof,a+.041,b+.137,h-.066,steel);
     box(a-.122,b-.531,h-.126,a+.121,b+.188,h-.041,brushed);
   }
 }
 eastCaps();
}
