// The two front gables have different sections. No. 44 is a rectangular
// parlour over a canted bay, with a stepped brick squinch on each corner.
// Both storeys of No. 42 turn on the diagonal. A single balcony bridges
// the setback over the double entrance. UFH-Fall-Huron-Sussex-2, HPS 27.
import { B,V,M,X,Y,Z,red,quad,face,line,stroke,turn,group,arch } from '../../robarts/sussex-detail.js';
import { cut,entry,bed,ivory,iron,zinc,sill,sign,brass,downlight,intake,guard } from '../../robarts/huron-detail.js';
import { houseWall as wall,directions,segment,treads,vent,cellar,pipe,meter,sash,drip,sheet,ashlar,tar } from './fabric.js';
import { hung,utility,frontDoor,numbered,serviceWall,white,cream,slate,rain,stone,grey,shade,
  flankGable,valleyRoof,rearDoor } from './washington-parts.js';
import { stack,glassCap } from './washington-roof.js';
import { drive,woodFence } from './washington-lane.js';
import { squareTransom,archRing,straight,boxCooler } from './sussex-leads.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';

const brick=red(0xa14833),redder=red(0xb04e39),stretcher=red(0x924335);
const dark=red(0x713829),weathered=red(0x854836),back=red(0x825045),westWall=red(0x954431);
const lacquer=new M(0x454347,0.0218),lead=new M(0x3a3739,0.368),charcoal=new M(0x493334,0.0218);
const timber=new M(0x675347,0.0218),flashing=new M(0x8d756b,0.311),soffit=new M(0xd5cdc0,0.0218);
const sandstone=new M(0xc6bbac,0.0212),concrete=new M(0xa9a399,0.0214),gravel=new M(0x686462,0.0214);
const eave=7.975,top=10.963,width=12.173;
const f=westPorches.sussex4244;
function pane(x,w,low,t,drape,extra={}) {
  return cut(x,w,low,t,{trim:white,split:t-0.441,depth:0.195,drape,...extra});
}
function parlor(a,b,windows,m,seed,base=0.041,h=eave){
  wall(a,b,base,h,m,windows,seed);
  for(const g of windows) {
    if(g.low<1)continue;
    straight(g,sandstone,0.148);
    squareTransom(g.x,g.x-g.r+0.024,g.x+g.r-0.024,g.z-0.413,0.351,g.r<0.432?3:8);
    if(g.r>1.022) for(const k of directions) {
      const x=g.x+k*g.r*0.521;
      B(x-0.035,0.086,g.low+0.008,x+0.039,0.193,g.z-0.438,white);
      for(const [z,r] of [[g.low+0.089,0.044],[g.z-0.511,0.063],[g.z-0.597,0.052]])
        B(x-r,0.071,z,x+r,0.113,z+0.043,cream);
      const left=k<0?g.x-g.r:x,right=k<0?x:g.x+g.r;
      B(left,0.129,g.low+0.757,right,0.205,g.low+0.812,white);
    }
  }
  if(base<0.1){
    if(windows.every(g=>g.low>1))B(a,-0.027,0.097,b,0.088,1.048,stone);
    drip(a,b,0,1.048,0.089,0.09,ashlar);
    drip(a,b,0,1.138,0.061,0.057,stretcher);
  }
}
function lower44(){
  const c=2.278;
  parlor(0.968,3.588,[pane(c,1.705,1.996,4.154,'reed'),cellar(c,1.39,0.343,0.509)],brick,4411,0.053,4.813);
  for(const k of directions){
    const u=c+k*1.31,right=c+k*2.278;
    const diagonal=k<0?[right,1.061,u,0]:[u,0,right,1.061];
    segment(...diagonal,w=>{
      parlor(0,w,[pane(w/2,0.714,1.998,4.158,k<0?'parted':null)],brick,4420+k,0.055,4.812);
    });
    // The overhang has a stepped underside, cast on each brick course.
    for(let i=0;i<8;i++){
      const z=4.231+i*0.072,reach=(i+1)/8,v=1-reach;
      const a=new V(u,0,z),b=new V(u+0.968*k*reach,0,z);
      const s=new V(right,1.061*v,z),r=new V(right,1.061,z);
      const d=Z.scale(0.072);
      if(k<0)quad(a,b,s,r,dark);else quad(r,s,b,a,dark);
      for(const [j,q] of [[a,b],[b,s],[s,r]]) {
        if(i===7&&j===b)continue;
        if(k>0)quad(j,q,q.add(d),j.add(d),redder);
        else quad(q,j,j.add(d),q.add(d),redder);
      }
      if(i<7){
        const d1=b.add(d),d2=s.add(d);
        if(k<0)quad(d2,d1,a.add(d),r.add(d),stretcher);
        else quad(a.add(d),d1,d2,r.add(d),stretcher);
      }
    }
  }
  parlor(0,4.556,[pane(c,2.468,5.284,7.351,'parted')],brick,4412,4.807,eave);
  turn(4.556,0,1,()=>{
    wall(0,1.068,4.806,eave,stretcher,[],4413);
  });
  B(0.013,-0.022,4.792,4.543,0.11,4.85,brick);
  segment(3.588,0,4.556,1.061,()=>{
    B(0.098,-0.052,1.514,0.308,0.03,1.658,iron);
    sign('44',0.203,-0.059,1.545,0.147,0.086,ivory);
  });
}
function bay42(){
  const c=9.69;
  parlor(c-1.411,c+1.411,[pane(c,1.804,1.981,4.171,'parted',{split:3.704}),
    pane(c,1.878,5.271,7.368,null),cellar(c,1.096,0.39,0.463)],redder,4210);
  // Full-width upper projections over the supporting lower brick piers.
  const diagonal=(l,d,r,g,k)=>segment(l,d,r,g,w=>{
    parlor(0,w,[pane(w/2,0.782,1.987,4.168,k<0?'slat':'curtain')],brick,4213+k,0.056,4.839);
    B(-0.077,-0.153,4.752,w+0.082,0.053,4.815,dark);
    B(-0.088,-0.199,4.81,w+0.109,0.053,4.891,lacquer);
    turn(0,-0.115,0,()=>{
      parlor(0,w,[pane(w/2,0.809,5.267,7.361,k>0?'reed':null)],stretcher,4217+k,4.89);
    });
    for(const x of [0,w])B(x-0.058,-0.143,4.84,x+0.069,0.093,eave,dark);
  });
  diagonal(7.235,1.085,c-1.411,0,-1);
  diagonal(c+1.411,0,width,1.074,1);
  segment(7.235,1.085,8.279,0,()=>{
    B(1.158,-0.053,1.551,1.399,0.021,1.688,iron);
    sign('42',1.277,-0.061,1.573,0.164,0.093,ivory);
  });
  B(11.089,-0.101,4.779,11.156,0.04,eave,lead);
}
// Interior posts divide a single vaulted opening. The rail sits on
// a gently upturned, solid apron with a contrasting band of brick.
function bridge(){
  const c=5.896;
  for(const [x,h] of [[4.556,1],[7.235,3]]) {
    const y=h===1?1.05:f.rear;
    turn(x,y,h,()=>wall(0,f.rear-1.046,0.055,eave,stretcher,[],4431+h));
  }
  turn(0,f.rear,0,()=>{
    const west=frontDoor(5.231,1.033,f.top,lacquer,charcoal,false);
    const east=frontDoor(6.582,1.036,f.top,lacquer,charcoal,false);
    const screen=entry(5.915,1.127,4.995,7.431,{split:7.116,trim:white,wood:true});
    wall(4.556,7.235,0.088,eave,stretcher,[west,east,screen,hung(4.909,0.482,5.431,7.431,'reed',cream)],4436);
    numbered(west,44,-1,0);numbered(east,42,1,0);
    B(4.491,-1.76,4.764,7.27,0.093,4.826,soffit);
    B(4.483,-1.807,4.822,7.26,0.101,4.992,timber);
    B(4.459,-1.824,eave-0.087,7.27,0.167,eave,soffit);
    for(const u of [5.173,6.573])downlight(u,-0.881,4.752,2.354,3.701);
    for(let i=0;i<12;i++)B(4.581,-1.714+i*0.153,4.754,7.23,-1.693+i*0.153,4.798,shade);
  });
  for(const [u,k] of [[4.564,1],[7.231,3]]){
    turn(u,k===1?1.161:2.529,k,()=>{
      for(const x of [0.313,0.594,0.883]){
        B(x-0.099,-0.081,2.49,x+0.098,0.013,2.803,iron);
        B(x-0.104,-0.125,2.797,x+0.102,0.018,2.83,lacquer);
        B(x-0.041,-0.085,2.713,x+0.042,-0.077,2.734,cream);
        line(x,-0.082,2.563,x,-0.094,2.563,0.014,brass,6);
      }
      B(0.859,-0.079,3.208,1.017,0.01,3.441,iron);
      B(0.889,-0.085,3.232,0.985,-0.072,3.41,new M(0xf5d594,1.723));
    });
  }
  // Identical centres on three arcs are visible from the street.
  const archAt=(i,t,d)=>new V(c+1.396*(i/12-1),d,t+0.407*(1-(i/12-1)**2));
  for(let i=0;i<24;i++){
    const band=(lo,hi,y,m)=>quad(archAt(i,lo,y),archAt(i+1,lo,y),archAt(i+1,hi,y),archAt(i,hi,y),m);
    band(4.138,4.457,0.823,cream);band(4.448,4.602,0.784,redder);
    band(4.606,4.639,0.789,sandstone);
    const a=archAt(i,4.599,0.82),b=archAt(i+1,4.599,0.82);
    quad(a,b,new V(b.x,b.y,5.413),new V(a.x,a.y,5.413),soffit);
    quad(archAt(i,4.138,0.823),archAt(i,4.138,1.175),archAt(i+1,4.138,1.175),archAt(i+1,4.138,0.823),soffit);
    const v=archAt(i,4.601,0.778);
    stroke(v.x,0.778,v.z-0.146,v.x,v.z,0.008,concrete);
  }
  B(4.511,0.831,4.799,7.298,1.092,5.428,soffit);
  B(4.453,0.783,5.394,7.307,1.054,5.456,white);
  guard(4.587,7.201,0.915,5.337,0.541,white,0.125);
  B(4.495,0.846,5.858,7.286,0.993,5.935,soffit);
  for(const x of [4.661,7.156]) {
    B(x-0.061,0.82,5.898,x+0.061,1.064,eave,shade);
    const k=x>c?-1:1;
    stroke(x,0.831,eave-0.708,x+k*0.671,eave-0.162,0.076,soffit,0.091);
  }
  treads(f,lead,concrete);
  B(f.a,f.front,0.084,f.b,f.rear,f.top-0.131,stone);
  for(const k of directions){
    const x=k<0?f.a:f.b;
    B(x-0.053,f.front-0.013,0.067,x+0.053,1.122,f.top,concrete);
    B(x-0.033,f.front,f.top,x+0.034,1.155,f.top+0.871,lead);
  }
  drive(4.556,-8.437,5.712,-1.252,0.145,1);
  drive(6.014,-8.447,7.165,-1.242,0.148,1);
  // First mulched bed and the short brick paths below the two front windows.
  B(0.129,-1.374,0.067,4.497,0.199,0.177,new M(0x574135,0.0217));
  B(7.291,-1.608,0.063,12.104,0.205,0.179,new M(0x594334,0.0217));
  bed(0.513,-1.167,4.158,-0.496,0.183,0.812,4);
  bed(7.735,-1.349,11.98,-0.464,0.186,0.986,7);
  for(const [a,b,y] of [[0.076,4.441,-1.463],[7.284,12.143,-1.667]])
    B(a,y,0.129,b,y+0.092,0.237,timber);
}
function atticLights(c,l,r,y,n,m,paint,withInsert) {
  const radius=0.989,low=8.362,spring=8.466,rise=0.944;
  const f=cut(c,radius*2,low,spring,{rise,trim:paint,depth:0.159,split:0,backed:false});
  turn(0,y,0,()=>{
    flankGable(l,c,r,eave,top,m,null,f,n);
    archRing(c,radius,spring,rise,0.224,m,sandstone);
    B(c-radius-0.077,-0.121,low-0.133,c+radius+0.079,0.209,low,sandstone);
    arch(c,0.056,spring,0.88,rise-0.099,0.052,0.087,paint,false,24,paint);
    for(const k of directions){
      const x=c+0.392*k;
      B(x-0.029,0.068,low,x+0.028,0.137,spring+0.809,paint);
    }
    B(c-0.422,0.059,8.839,c+0.421,0.128,8.902,paint);
    if(withInsert)boxCooler(c,low+0.027,0.711,0.386);
    else B(c-0.362,0.382,low+0.053,c+0.363,0.399,8.837,new M(0x76584a,0.19));
    B(c-1.094,0.216,8.219,c+1.079,1.394,8.35,shade);
    B(c-1.087,1.384,8.334,c+1.082,1.458,9.844,shade);
    for(const k of directions){
      const x=c+k*1.037;
      B(x-0.033,0.216,8.349,x+0.03,1.411,9.633,shade);
    }
    B(c-1.096,0.195,9.671,c+1.059,1.411,9.709,shade);
  });
  for(const [x,k] of [[l,-1],[r,1]]){
    stroke(x,-0.256,eave-0.027,c,top,0.161,paint,0.221);
    stroke(x,-0.283,eave+0.033,c,top+0.04,0.048,rain,0.06);
    stroke(x-k*0.042,-0.269,eave-0.153,c,top-0.162,0.042,shade,0.056);
    const t=c+k*0.599;
    if(!withInsert){
      stroke(c,-0.271,top-0.071,t,top-0.858,0.115,paint,0.09);
      stroke(t,-0.276,top-0.858,c,top-0.574,0.098,paint,0.064);
      stroke(c,-0.275,top-0.039,c,top-0.674,0.068,paint,0.086);
    }
    line(c,-0.235,top+0.016,c,3.437,top+0.016,0.055,zinc,6);
    const a=new V(x,-0.231,eave-0.079),b=new V(c,-0.231,top-0.074),t2=Y.scale(0.668);
    if(k>0)quad(a,b,b.add(t2),a.add(t2),soffit);else quad(b,a,a.add(t2),b.add(t2),soffit);
    B(x-0.062,-0.237,eave-0.148,x+0.063,1.41,eave-0.008,paint);
    if(k>0)B(c-1.694,-0.088,eave-0.13,c+1.623,0.092,eave+0.003,m);
  }
}
function roof() {
  const west=2.278,east=9.69,fore=-0.23,rear=16.923,p=3.437,q=14.069;
  const a=-0.186,b=width+0.166,i=4.743,j=7.043;
  // Clip each of the flank dormers into a separate steep slate pitch.
  // At the lane end, the hipped corners stop at the rear valley strip.
  for(const [s,x,f,g,c] of [[-1,west,a,i,8.604],[1,east,b,j,8.841]]){
    const h=s<0?q-c:c-fore;
    turn(f,s<0?q:fore,s<0?3:1,()=>valleyRoof(0,q-fore,0,Math.abs(x-f),null,eave,top,slate,[
      [h,1.394,-0.06,10.353,hung(h,0.88,8.288,9.173,'reed',soffit),stretcher,soffit,null,9.444],
    ],4454+s,shade,true,false));
    const A=new V(f,q,eave),C=new V(x,q,top),D=new V(f,rear,eave),E=new V(x,rear,eave);
    const nose=new V(x,fore,top),heel=new V(x,p,top),inset=new V(g,fore,eave),back=new V(g,0.978,eave);
    const draw=(a,b,c,d)=>s<0?quad(a,b,c,d,slate):quad(b,a,d,c,slate);
    draw(A,C,C,D);draw(D,C,E,E);
    draw(nose,inset,back,heel);draw(heel,back,new V(g,p,top),new V(g,p,top));
    line(x,p,top+0.016,g,0.978,eave+0.012,0.041,flashing,6);
    line(x,q,top+0.012,f,rear,eave+0.012,0.047,rain,6);
    B(f,rear-0.336,eave-0.136,x,rear+0.037,eave+0.017,lacquer);
    B(f-0.043,q-0.034,eave-0.144,f+0.067,rear,eave+0.007,lacquer);
  }
  B(j,-0.103,eave-0.095,b,1.191,eave-0.013,lacquer);
  atticLights(west,a,i,0,447,brick,soffit,true);
  atticLights(east,j,b,0.013,427,redder,white,false);
  valleyRoof(i,j,0.978,p,null,eave,top,slate,[
    [5.89,0.741,0.753,10.368,hung(5.89,0.805,8.244,9.423,'slat',white),soffit,white,null,9.582],
  ],4456,soffit,false,false);
  turn(west+east,rear,2,()=>valleyRoof(west,east,0,rear-q,null,eave,top,grey,[
    [3.63,1.258,-0.084,10.519,hung(3.63,0.912,8.366,9.581,'reed',cream),weathered,soffit,null,9.799],
    [8.24,1.367,-0.097,10.55,hung(8.24,0.979,8.377,9.517,'slat',cream),weathered,soffit,null,9.71],
  ],4458,shade,true,false));
  sheet(west,east,p,q,top,gravel,1.16,flashing);
  for(const x of [west,east])line(x,p,top+0.009,x,q,top+0.009,0.043,zinc,6);
  for(const v of [p,q])line(west,v,top+0.019,east,v,top+0.019,0.032,zinc,5);
  stack(0.371,3.773,8.121,10.737,stretcher,0.547,0.866);
  stack(11.762,3.641,8.062,10.826,redder,0.586,0.851);
  for(const [x,y,h] of [[4.383,8.851,0.418],[4.173,12.874,0.341],[8.184,12.619,0.303],[8.148,10.72,0.371]])
    vent(x,y,top,h,0.116,flashing);
  B(-0.141,16.523,eave-0.148,width+0.141,16.991,eave+0.013,lacquer);
}
function flanks() {
  // West side, along the lane marked 46 in the municipal address file.
  // The setback behind the projecting return and its gutter are distinct
  // from the little utility wing at the north end.
  turn(0,16.826,3,()=>{
    serviceWall(0,15.769,eave,westWall,[
      utility(1.254,0.686,1.821,3.537),hung(1.329,0.697,5.171,7.103,'slat'),
      hung(3.692,0.859,2.118,3.966,'reed'),hung(3.679,0.849,5.181,7.211,'parted'),
      hung(7.557,1.086,3.152,5.643,'slat',cream),
      utility(10.4,0.839,1.873,3.691),hung(10.395,0.823,5.306,7.017,'curtain'),
      cellar(10.396,0.939),cellar(13.56,0.758),
    ],4477,[0.311,6.45,15.229]);
    wall(15.766,16.826,4.805,eave,brick,[],4499);
    B(12.667,-0.066,0.075,13.339,0.094,eave,stretcher);
    B(0.851,-0.165,0.171,6.374,0.019,0.616,stone);
    for(const z of [1.083,4.681])drip(0,15.765,0,z,0.069,0.087,dark);
    intake(9.081,0,0.862,0.488,0.373,zinc);meter(9.022,0,1.773);
    pipe(12.515,-0.047,0.283,4.676,lead);
  });
  turn(width,1.065,1,()=>{
    serviceWall(0,15.756,eave,weathered,[
      utility(2.378,0.679,1.878,3.532),hung(2.385,0.673,5.375,7.253,'reed'),
      hung(6.487,0.631,3.076,5.659,'reed'),hung(10.871,0.821,5.373,7.02,'slat'),
      utility(13.945,0.811,1.781,3.497),hung(13.936,0.846,5.17,6.972,'curtain'),
    ],4220,[0.332,15.517]);
    meter(12.348,0,1.327);
  });
}
function rear(){
  const d=16.813,b=19.763,h=7.564;
  // The two grey rear caps visible on the aerial fall below the eaves.
  turn(width,d,2,()=>{
    wall(0,width,7.361,eave,weathered,[],4480);
    serviceWall(0,0.779,7.362,back,[],4481,[0.395]);
    serviceWall(width-0.837,width,7.362,back,[],4482,[width-0.359]);
  });
  for(const [x,head] of [[0.836,3],[width-0.778,1]])turn(x,head===3?b:d,head,()=>{
    serviceWall(0,b-d,h,back,[hung(1.516,0.826,1.764,3.369,'slat',cream),
      hung(1.518,0.842,5.056,6.724,'reed',cream)],4488+head,[0.196]);
    intake(0.674,0,0.591,0.376,0.279);
  });
  turn(width-0.778,b,2,()=>{
    const a=width-1.614;
    serviceWall(0,a,h,weathered,[
      utility(1.069,1.007,1.631,3.268),hung(1.067,1.008,4.915,6.676,'slat'),
      rearDoor(3.691,1.001,lacquer,2.522),hung(3.684,0.963,4.937,6.699,'parted'),
      rearDoor(6.693,1.071,shade,2.528),sash(6.676,1.489,4.931,1.771,2,white,{drape:'reed'}),
      utility(9.181,1.111,1.646,3.249),hung(9.197,1.047,4.938,6.682,'curtain'),
      cellar(1.063,0.987),cellar(9.189,1.117),
    ],4491,[0.217,5.278,a-0.23]);
    for(const x of [2.225,7.918])meter(x,0,1.539);
    for(const x of [2.878,8.279])intake(x,0,2.784,0.418,0.291);
    drip(0,a,0,4.047,0.095,0.081,back);
  });
  const a=0.748,end=width-0.689;
  sheet(a,end,d-0.052,b+0.118,h,tar,1.393,zinc);
  for(const x of [a+0.086,6.057,end-0.081]){
    B(x-0.081,d,h-0.085,x+0.079,b+0.15,h+0.137,weathered);
    B(x-0.137,d,h+0.127,x+0.133,b+0.173,h+0.203,flashing);
  }
  B(a,b-0.114,h-0.047,end,b+0.017,h+0.121,weathered);
  B(a-0.084,b-0.136,h+0.119,end+0.071,b+0.054,h+0.161,flashing);
  vent(9.029,17.547,h,0.479,0.128,rain);
  vent(2.677,18.072,h,0.586,0.096,flashing);
  drive(0.359,19.641,5.952,20.938,0.149,2);drive(6.103,19.669,11.751,21.407,0.147,1);
  drive(4.095,20.902,5.337,27.133,0.138,1);drive(7.031,21.347,8.202,26.598,0.138,1);
  woodFence(5.989,19.903,5.989,26.755,1.749);
  woodFence(0.238,19.081,0.238,26.939,1.601);
}
export function sussexArchedPair(){
  group('苏塞克斯大街四十二与四十四号 · 42 and 44 Sussex Avenue');
  turn(f.x,f.y,0,()=>{
    lower44();bay42();bridge();roof();flanks();rear();
  });
}
