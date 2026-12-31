import {
  M,v,quad,tri,span,B,rod,tube,pole,brass,teak,nickel,bronze,steel,
  warm,led,white,group,type,TAU,concrete,
} from './construction.js';
import {
  tawny,ash,pale,brown,pink,pinkRed,umber,rust,dark,cherry,walnut,sash,
  lead,sheet,bright,edge,coal,bronzeCast,front,bed,end,lip,slant,molded,ashlar,
  leaf,boss,order,relief,archivolt,tympanum,light,sashLight,lunette,registerRow,line,corbels,gable,
} from './old-stone.js';
import { level } from './old-plan.js';
import { bayCourt } from './old-bay.js';
import { northLobby,northApproaches } from './old-albert.js';

// The four projecting corner buildings have a high roof and an attic
// gallery. The curtain walls between them stop one storey lower.
export const eave=21.36,highEave=27.046;
const mainLevel=4.151;
const SL=[
  [1355.136,-1406.994],[1372.279,-1406.795],[1372.243,-1403.642],
  [1383.582,-1403.51],[1383.661,-1408.567],
];
const SR=[
  [1414.292,-1403.193],[1427.125,-1402.954],[1427.112,-1405.981],
  [1431.343,-1405.979],[1433.084,-1407.966],[1437.296,-1407.91],
  [1438.759,-1405.986],[1443.311,-1405.923],
];
const W=[
  [1354.662,-1320.597],[1354.853,-1339.87],[1358.253,-1339.768],
  [1358.156,-1351.54],[1355.204,-1351.882],[1355.376,-1357.149],
  [1355.791,-1357.15],[1355.819,-1369.696],[1355.373,-1370.095],
  [1355.373,-1375.155],[1358.26,-1375.557],[1358.292,-1386.828],
  [1354.899,-1386.883],SL[0],
];
const E=[
  SR[7],[1443.12,-1386.419],[1439.528,-1386.359],[1439.38,-1374.551],
  [1442.929,-1374.519],[1442.88,-1369.125],[1442.173,-1369.126],
  [1442.146,-1355.81],[1442.632,-1355.799],[1442.529,-1350.568],
  [1439.373,-1350.631],[1439.334,-1339.107],[1442.576,-1339.043],
  [1442.496,-1319.846],
];
const N=[
  E[13],[1426.289,-1320.058],[1426.162,-1322.92],[1407.595,-1323.123],[1407.5,-1319.675],
  [1389.608,-1319.843],[1389.675,-1323.265],[1370.923,-1323.391],[1370.921,-1320.572],W[0],
];
const trans=(p,j,fn)=>span(p[j],p[j+1],fn);

function belt(l,r,z,h,y=0,corbel=false){
  ashlar(l,r,z,h,y,'red');
  molded(l,r,z+.033,.777,y);
  molded(l,r,h-.097,.986,y);
  if(corbel){
    const count=Math.max(4,Math.round((r-l)/.419)),w=(r-l)/count;
    for(let j=0;j<count;j++)for(let k=0;k<2;k++){
      const c=l+(j+.5)*w,Z=z+.134+(h-z-.17)*k*.5;
      const a=v(c-.495*w,y-.147,Z),b=v(c+.495*w,y-.147,Z),C=v(c+.495*w,y-.147,Z+.392),
        d=v(c-.495*w,y-.147,Z+.392),e=v(c,y-.242,Z+.198);
      const m=(j+k)%2?ash:rust;
      tri(a,b,e,m);tri(b,C,e,m);tri(C,d,e,m);tri(d,a,e,m);
    }
  }
}
function pedestal(l,r,bottom=level-.137,y=0) {
  ashlar(l,r,bottom,.721,y,'base');
  lip(l-.03,r+.03,bottom,.304,.128,brown,y);
  slant(l,r,y,.57,.819,.189,.027,dark);
}
function pairSashes(l,r,n,start,top,seed=0,opts={}){
  const pitch=(r-l)/n,base=!!opts.base,w=opts.w??Math.min(base?.897:1.051,pitch*.302),
    gap=opts.gap??Math.min(.343,pitch*.112),all=[];
  for(let i=0;i<n;i++){
    const x=l+pitch*(i+.5);
    for(const s of [-1,1]){
      all.push({x:x+s*(w+gap)*.5,w,b:start,t:top,seed:i+seed,
        rail:base?.517:.637,lights:base?1:2,trim:false,sill:false,grille:opts.bars?4:0});
    }
  }
  registerRow(l,r,opts.z??(base?.762:4.247),opts.h??(base?3.792:9.967),all,{tone:base?'base':'cream',seed});
  for(let i=0;i<n;i++){
    const x=l+pitch*(i+.5),a=x-w-gap*.5,b=x+w+gap*.5;
    lip(a-.211,b+.229,start-.197,start,.209,base?brown:pink);
    lip(a-.194,b+.21,top-.039,top+.162,.122,tawny);
    B(x-gap*.48,-.106,start,x+gap*.48,.194,top,base?brown:ash);
    if(!base){
      slant(a-.192,b+.196,0,top+.171,top+.393,.123,.053,pinkRed);
      const u=start+(top-start)*.638;
      lip(a-.016,b+.014,u-.133,u+.132,.134,pink);
      for(const U of [a,b])lip(U-.071,U+.071,start,top,.127,tawny);
    }
  }
}
function highBayLights(n,pairs,count,seed,west) {
  const pitch=n/count,wide=west?3.147:2.882,
    x=i=>n*(i+.5)/count;
  const q=[];
  for(let j=0;j<count;j++)q.push({x:x(j),w:wide,b:11.907,t:19.337,bow:wide*.5,
    arch:rust,arc:.296,lights:2,fan:2,depth:.481,rail:.616,order:true,trim:false,sill:false,count:17});
  registerRow(0,n,10.913,20.273,q,{seed});
  for(let j=0;j<count;j++){
    const u=x(j),a=u-wide*.5,b=u+wide*.5,h=19.337-wide*.5;
    for(const s of [-1,1]){
      const d=u+s*(wide*.5+.155);
      order(d,-.078,11.868,h,.122,1,tawny);
      order(d+s*.223,-.066,11.667,h,.081,0,pink);
    }
    lip(a-.366,b+.373,11.667,11.905,.294,pink);
    lip(a-.108,b+.111,15.432,15.731,.213,tawny);
    lip(a-.044,b+.053,h-.128,h+.093,.152,ash);
    lip(u-.127,u+.126,11.83,h-.01,.174,pink);
    if(west){
      order(u,-.159,11.863,h-.021,.146,1,pale);
      for(const s of [-1,1]){
        const t=u+s*wide*.243;
        lip(t-.651,t+.651,14.151,14.251,.159,tawny);
        lip(t-.645,t+.645,16.991,17.092,.143,ash);
      }
    }
    for(const t of [a-.375,u,b+.372])B(t-.124,-.213,11.41,t+.121,.022,11.658,tawny);
    for(const t of [a+.489,u,b-.489])B(t-.095,-.193,11.151,t+.095,-.116,11.345,dark);
    archivolt(u,-.132,h,wide*.5+.331,.123,.132,pink,{n:19,beads:true,key:true});
    archivolt(u,-.12,h,wide*.5+.454,.064,.062,tawny,{n:21,joints:false});
    if(west) {
      for(let k=0;k<8;k++){
        const b=a+wide*(k+.5)/8,d=(b-u)/(wide*.5),t=h+wide*.5*Math.sqrt(1-d*d);
        front(b-.019,b+.019,.32,h,t,bronze);
      }
    }
  }
  if(count===2){
    const x=n*.5,y=14.771;
    lip(x-1.773,x+1.773,y-1.02,y+1.034,.101,pale);
    lip(x-1.572,x+1.572,y-.863,y+.878,.143,brown);
    for(let k=-1;k<=1;k++)boss(x+k*.914,-.173,y,.427,pale,8);
    for(const sign of [-1,1])for(let i=0;i<16;i++){
      const dx=x-1.348+i*.178;
      leaf(dx,-.185,y+sign*.552,.168,.285,pale,i%2?.73:-.73);
    }
    for(const s of [-1,1])relief(x-1.431,x+1.431,y+s*.517-.111,y+s*.517+.112,-.092);
  }
}
function arcade(l,r,z,h,sets,seed=0) {
  const qty=sets.reduce((a,b)=>a+b,0),slot=(r-l)/qty,all=[];
  let i=0;
  for(const n of sets){
    const q=n*slot,gap=Math.min(.219,q*.073),w=Math.min(1.28,(q-1.449-(n-1)*gap)/n);
    const centre=l+slot*(i+n*.5),base=centre-((n-1)*(w+gap))*.5;
    for(let j=0;j<n;j++) {
      const x=base+j*(w+gap);
      all.push({x,w,b:z+.731,t:h-1.238,bow:w*.5,arc:.269,arch:rust,
        depth:.293,trim:false,sill:false,lights:1,rail:0,fan:0,count:9});
    }
    i+=n;
  }
  registerRow(l,r,z,h,all,{seed});
  for(const q of all){
    const t=q.t-q.w*.5;
    for(const x of [q.x-q.w*.5-.104,q.x+q.w*.5+.098])
      order(x,-.121,q.b-.116,t,.139,1,pale);
  }
  lip(l,r,z+.429,z+.728,.251,bright);
  lip(l,r,z+.273,z+.434,.319,brown);
  relief(l,r,z+.06,z+.317,-.166);
  for(let j=0;j<sets.length-1;j++){
    const x=l+slot*sets.slice(0,j+1).reduce((a,b)=>a+b,0);
    for(const q of [-.348,0,.348]){
      const u=x+q;
      order(u,-.239,z+.719,h-.373,.179,1,pale);
      order(u,-.169,z-.769,z+.049,.163,1,pink);
    }
    lip(x-.659,x+.659,z+.038,z+.694,.532,pinkRed);
    relief(x-.656,x+.656,z+.157,z+.461,-.447);
    boss(x,-.278,z-.619,.321,tawny);
  }
  for(let i=1,j=sets[0];i<sets.length;j+=sets[i++]) {
    const x=l+slot*j;
    B(x-.125,-.266,z+.136,x+.125,.121,h-.432,rust);
    corbels(x-.281,x+.281,z+.329,1,-.126,.247);
  }
}
function crownLine(l,r,h) {
  lip(l-.054,r+.054,h-1.353,h-.373,.099,tawny);
  corbels(l,r,h-.894,Math.ceil((r-l)/.657),-.039,.288,brown);
  molded(l-.089,r+.089,h-.513,1.242,-.118);
  lip(l-.177,r+.177,h-.263,h-.157,.381,pale);
  lip(l-.236,r+.236,h-.166,h,.473,lead);
}
function pavilion(n,side,seed,back=false) {
  pedestal(0,n);
  pairSashes(0,n,3,1.099,3.255,seed,{base:true,w:side?.81:.923});
  belt(0,n,3.754,4.287);
  pairSashes(0,n,3,5.062,8.994,seed+9,{w:side?1.046:1.109});
  belt(0,n,9.895,10.99,0,true);
  highBayLights(n,3,side||seed===17?2:3,seed+17,side||seed===17);
  molded(0,n,20.19,1.431);
  arcade(0,n,20.302,25.792,back?[3,3,3]:[3,2,3],seed+25);
  crownLine(0,n,highEave);
}
function wing(n,mirrored,seed,num=3,northwest=false) {
  const bWidth=Math.min(1.071,n/num*.326);
  if(northwest)northLobby(n,true);
  else {
    pedestal(0,n);
    registerRow(0,n,.762,3.772,line(0,n,num,bWidth*1.26,1.082,3.026,{trim:false,grille:mirrored?6:0}),{tone:'base',seed});
  }
  belt(0,n,3.779,4.285);
  registerRow(0,n,4.233,9.833,line(0,n,num,bWidth*1.158,5.039,8.996,{lights:2,trim:tawny}),{seed:seed+4});
  belt(0,n,9.789,10.515);
  const w=Math.min(1.041,(n/num-.91)*.421),a=[];
  for(let j=0;j<num;j++){
    const x=n*(j+.5)/num;
    for(const k of [-1,1])a.push({x:x+k*(w*.5+.123),w,b:11.086,t:14.232,bow:w*.5,arc:.133,
      trim:false,sill:false,arch:pinkRed,rail:.561,count:9});
  }
  registerRow(0,n,10.52,15.754,a,{seed:seed+8});
  for(let i=0;i<num;i++){
    const x=n*(i+.5)/num;
    order(x,-.107,10.906,14.232-w*.5,.113,1,tawny);
    archivolt(x,0,13.38,w+.131,.263,.178,pinkRed,{n:13,alternate:pink,key:true});
    lip(x-w-.266,x+w+.266,10.892,11.084,.201,brown);
    for(const u of [x-w-.246,x+w+.246])lip(u-.067,u+.067,11.038,13.411,.122,pinkRed);
  }
  molded(0,n,15.422,1.206);
  registerRow(0,n,15.766,19.998,line(0,n,num*2,.814,16.293,18.402,{rail:.646,trim:false,lights:1}),
    {seed:seed+13});
  for(let i=1;i<2*num;i+=2) {
    const x=i*n/(2*num);
    lip(x-.187,x+.187,15.899,18.871,.141,tawny);
    corbels(x-.266,x+.266,18.693,1,0,.216,brown);
  }
  lip(0,n,18.643,18.961,.145,pinkRed);
  crownLine(0,n,eave);
}
function turn(n,H,exposed=false) {
  const levels=[level-.144,3.756,4.284,9.958,10.981,19.96,20.389,H];
  for(let j=1;j<levels.length;j++){
    if(levels[j]<=levels[j-1])continue;
    ashlar(0,n,levels[j-1],levels[j],0,j===1?'base':j%2?'cream':'red',j);
    if(j%2===0)molded(0,n,levels[j]-.159,.914);
  }
  if(exposed)crownLine(0,n,H);
}
function bayTower(n,i,seed,west=false) {
  const w=n*.871,l=(n-w)/2,r=n-l,slits=i===0;
  pedestal(0,n);
  if(slits){
    registerRow(0,n,.762,3.68,line(.737,n-.754,3,.354,2.071,3.027,{trim:false,sill:false,dark:true,bar:.033}),{tone:'base',seed});
  }else ashlar(0,n,.762,3.685,0,'base');
  belt(0,n,3.698,4.166);
  if(slits) {
    const o=line(.606,n-.589,3,.344,6.931,8.994,{trim:false,sill:false,dark:true});
    registerRow(0,n,4.14,9.67,o,{seed});
    lip(.527,n-.468,6.753,6.973,.121,tawny);
  }else registerRow(0,n,4.133,9.68,line(0,n,1,1.273,5.081,8.662,{lights:2,trim:false}),{seed:seed+7});
  belt(0,n,9.669,10.543);
  if(slits){
    const w=1.761,x=n*.5;
    registerRow(0,n,10.505,15.932,[{x,w,b:11.271,t:14.736,bow:w*.5,
      arc:.473,arch:rust,alt:ash,key:true,count:15,fan:1}],{seed:seed+3});
  }else{
    registerRow(0,n,10.557,15.889,line(.737,n-.737,2,.827,11.174,14.556,
      {trim:false,bow:.4135,arc:.283,arch:rust,alt:ash,fan:1}),{seed:seed+9});
  }
  molded(0,n,15.842);
  registerRow(0,n,15.911,20.668,line(.749,n-.749,2,.838,16.297,19.639,
      {trim:false,bow:.419,arc:.304,arch:rust,alt:ash,count:9}),{seed:seed+17});
  lip(0,n,20.741,21.043,.128,pink);
  relief(0,n,20.256,20.896,-.037,1);
  registerRow(0,n,20.968,26.793,line(l,r,3,.893,21.81,25.927,{trim:false,rail:.474}),{seed:seed+24});
  if(west){
    // The two Bay tower lanterns have three bays and two stone transoms
    // above the long lower light, distinct from the James side openings.
    for(let i=0;i<3;i++){
      const u=l+w*(i+.5)/3;
      for(const z of [23.729,24.671]){
        lip(u-.529,u+.529,z-.119,z+.105,.171,tawny);
        lip(u-.501,u+.501,z+.061,z+.137,.201,pink);
      }
      lip(u-.562,u+.562,21.612,21.827,.204,tawny);
      lip(u-.459,u+.459,25.831,25.953,.198,pink);
    }
  }
  for(let j=0;j<=3;j++){
    const x=l+w*j/3;
    B(x-.113,-.192,21.561,x+.116,.083,26.311,pink);
    B(x-.183,-.241,25.621,x+.174,.113,26.13,brown);
  }
  belt(0,n,26.593,27.241,0,true);
  ashlar(0,n,27.17,31.994,0,'pink');
  for(let j=0;j<8;j++){
    const x=n*(j+.5)/8;
    archivolt(x,-.043,30.54,.187,.071,.129,rust,{n:7,joints:false});
    front(x-.183,x+.183,-.051,29.603,30.557,brown);
    lip(x-.103,x+.103,29.634,30.47,.171,tawny);
  }
  corbels(0,n,28.346,7,-.043,.317,pink);
  molded(0,n,28.951,1.662);molded(0,n,31.657,1.345);
}
function jamesPortal(n,seed) {
  const z=.307,x=n*.5;
  const w=4.802,r=w*.5;
  const a=x-r,b=x+r,d=1.049,y=6.859;
  for(const [l,u] of [[0,a],[b,n]]){
    const k=(l+u)*.5;
    ashlar(l,u,level-.141,.744,0,'base');
    registerRow(l,u,.744,4.022,line(l,u,1,1.259,1.287,3.306,{trim:false,lights:2}),{tone:'base',seed});
    registerRow(l,u,4.012,9.973,line(l,u,1,1.486,5.011,8.773,{bow:.743,lights:2,arch:rust,fan:1,order:true}),{seed:seed+3});
    belt(l,u,9.752,10.414);
    order(l<a?u-.237:l+.237,-.196,z,6.866,.19,2,pale);
  }
  // James Street opening: the twin lights under a round oculus
  // and the dark panelled doors share a full-depth masonry reveal.
  end(a,0,d,z,y,ash);end(b,d,0,z,y,tawny);
  bed(a,b,-.967,d,z,concrete);
  tympanum(x,0,y,10.38,r,tawny);
  archivolt(x,0,y,r,.267,.177,pink,{into:d,n:23,beads:true});
  archivolt(x,-.112,y,r+.281,.369,.186,rust,{n:25,alternate:tawny,key:true});
  archivolt(x,-.187,y,r+.666,.141,.25,pink,{n:29,beads:true});
  for(const s of [-1,1]){
    const t=x+s*(r+.233);
    for(let k=0;k<3;k++)order(t+s*k*.357,-.414+k*.079,z,y,.181,2,pink);
    for(let j=0;j<3;j++)leaf(t+s*.378,-.573,y-.329,.293,.321,ash,(j-1)*.824);
    for(let k=0;k<2;k++){
      const u=x+s*(.083+.976*k);
      const l=Math.min(u,u+s*.949),r=Math.max(u,u+s*.949);
      B(l,d-.016,z,r,d+.151,3.451,walnut);
      for(const h of [.76,1.522,2.286]){
        B(l+.092,d-.094,h,r-.088,d,h+.565,brown);
        B(l+.129,d-.119,h+.037,r-.128,d-.081,h+.523,walnut);
      }
      if(k===0)tube(v(u+s*.132,d-.143,1.172),v(u+s*.132,d-.149,1.723),.032,bright,7);
    }
    const centre=x+s*1.148;
    sashLight(centre-.954,centre+.954,d,3.707,6.141,{depth:.041,lights:3,seed:seed+3});
    lunette(centre,d,6.141,.954,.061,1);
    archivolt(centre,d,6.141,.954,.138,.151,pink,{n:15});
    order(x+s*2.043,d-.117,z,6.145,.151,2,pink);
  }
  front(a,b,d+.243,z,7.784,coal);
  lip(a,b,3.423,3.739,.201,tawny,d);
  lip(x-.108,x+.108,z,6.157,.156,pink,d);
  for(let k=0;k<23;k++){
    const a=k*Math.PI/23,b=(k+1)*Math.PI/23;
    const pt=(u,t)=>v(x+Math.cos(u)*t,d-.081,7.371+Math.sin(u)*t);
    for(const s of [-1,1]){
      const A=pt(a*s,.355),B=pt(b*s,.357),C=pt(b*s,.512),D=pt(a*s,.512);
      if(s>0)quad(A,D,C,B,pink);else quad(B,C,D,A,pink);
    }
  }
  rod(v(x,d,7.371),v(x,d-.045,7.371),.356,sash,20);
  relief(0,n,9.874,10.913,0,2);
  const pitch=(n-1.823)/4;
  for(let j=0;j<4;j++){
    const l=.912+j*pitch,r=l+pitch;
    registerRow(l,r,10.851,20.118,line(l,r,1,1.769,11.527,18.49,{lights:2,rail:.477,bow:.8845,arc:.243,fan:1}),{seed:seed+j*3});
    lip(l+.21,r-.204,14.366,14.606,.186,tawny);
  }
  for(const l of [0,n-.92])ashlar(l,l+.931,10.831,20.213);
  relief(0,n,19.851,20.743,-.052,2);
  arcade(0,n,20.706,25.147,[2,1,2],seed+48);
  lip(0,n,24.304,25.955,.169,tawny);
}
function sideGable(n){
  const x=n*.5;
  gable(x,-.076,25.769,34.992,n+.266,5.367,tawny,rust);
  relief(.194,n-.194,25.328,25.995,-.099,1);
  const y0=-.187;
  for(const s of [-1,1]){
    B(x+s*.865-.237,y0-.039,26.891,x+s*.865+.241,y0+.063,31.646,coal);
    lip(x+s*.865-.031,x+s*.865+.036,26.764,31.724,.063,pale,y0);
  }
  for(const h of [26.784,28.495,29.661,31.607])lip(x-1.237,x+1.233,h,h+.183,.091,pink,y0);
  boss(x,-.289,32.471,.361,pink,8);
}
function sideCourt(p,isWest) {
  const base=isWest?13:103;
  trans(p,0,n=>pavilion(n,true,base));
  trans(p,1,n=>turn(n,highEave));
  trans(p,2,n=>wing(n,isWest,base+11));
  trans(p,3,n=>turn(n,31.99));
  trans(p,4,n=>bayTower(n,isWest?1:0,base+22,isWest));
  trans(p,5,n=>turn(n,26.424));
  trans(p,6,n=>{
    if(isWest)bayCourt(n);else jamesPortal(n,base+37);
    sideGable(n);
  });
  trans(p,7,n=>turn(n,26.424));
  trans(p,8,n=>bayTower(n,isWest?0:1,base+47,isWest));
  trans(p,9,n=>turn(n,31.99));
  trans(p,10,n=>wing(n,!isWest,base+58));
  trans(p,11,n=>turn(n,highEave));
  trans(p,12,n=>pavilion(n,true,base+68));
}
export function wings(){
  group('Old City Hall • west court, Bay Street portico and watch towers');
  sideCourt(W,true);
  group('Old City Hall • James Street return and paired stair towers');
  sideCourt(E,false);
  group('Old City Hall • Queen Street corner pavilions and clerestories');
  trans(SL,0,n=>pavilion(n,false,17));
  trans(SL,1,n=>turn(n,highEave));
  trans(SL,2,n=>wing(n,false,38));
  trans(SL,3,n=>turn(n,eave));
  trans(SR,0,n=>wing(n,true,47));
  trans(SR,1,n=>turn(n,highEave));
  // The eastern corner incorporates a polygonal projecting oriel.
  for(let j=2;j<=6;j++)trans(SR,j,n=>{
    if(j===3||j===5){
      turn(n,highEave);
      for(const [z,t] of [[5.04,8.981],[11.914,17.982],[21.219,24.067]]){
        const w=.842;
        front(n*.5-w*.5,n*.5+w*.5,-.133,z,t,coal);
        lip(n*.5-.044,n*.5+.044,z,t,.208,pink);
      }
      return;
    }
    pedestal(0,n);
    pairSashes(0,n,1,1.227,3.183,27+j,{base:true,w:.844});
    belt(0,n,3.749,4.291);
    pairSashes(0,n,1,5.069,8.912,33+j,{w:.914});
    belt(0,n,9.896,10.947,0,true);
    highBayLights(n,1,1,27+j,false);
    arcade(0,n,20.114,25.812,j===4?[3]:[2],82+j);
    crownLine(0,n,highEave);
  });
}
export function albert(){
  group('Old City Hall • Albert Street and north pavilions');
  trans(N,0,n=>pavilion(n,false,182,true));
  trans(N,1,n=>turn(n,highEave));
  trans(N,2,n=>wing(n,false,206,5));
  trans(N,3,n=>turn(n,25.929));
  trans(N,4,n=>{
    northLobby(n,false);
    belt(0,n,3.746,4.279);
    pairSashes(0,n,4,4.973,8.997,204,{w:.854});
    belt(0,n,9.875,10.893,0,true);
    const w=2.226;
    registerRow(0,n,10.899,20.878,line(.86,n-.86,5,w,11.925,19.888,
       {bow:w*.5,fan:1,arc:.283,order:true,lights:2}),{seed:173});
    relief(0,n,20.562,21.071,-.019);
    arcade(0,n,21.083,25.333,[3,3,3],138);
    molded(0,n,25.59,1.616);
    gable(n/2,-.093,25.808,34.985,n+.008,5.615,tawny);
    boss(n*.5,-.175,30.149,1.686,pink,12);
  });
  trans(N,5,n=>turn(n,25.929));
  trans(N,6,n=>wing(n,true,97,5,true));
  trans(N,7,n=>turn(n,highEave));
  trans(N,8,n=>pavilion(n,false,302,true));
  northApproaches();
}
