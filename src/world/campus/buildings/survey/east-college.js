// City Heritage Planning PB3.1, pp. 2–6 and City ortho 2024–25.
// Local elevations run east to west on College and south to north on
// Henry. Individual numbered shopfronts sit beneath the original gables.
import {B,V,M,group,turn,line,quad,panel,stroke,red} from '../robarts/sussex-detail.js';
import {ivory,iron,zinc,stone,sill,cut,entry,wall,flue,sign,downlight} from '../robarts/huron-detail.js';
import {sash,drip,pipe,segment,triangle,hip,grey,tar,oak,vent} from '../quad/west/fabric.js';
import {linedGable} from '../quad/west/george-houses.js';

const caps=[
 [8.24,615.36,627.79,-439.36,-414.43],[9.06,628.64,640.51,-437.69,-414.24],
 [8.45,602.1,614.78,-434.99,-414.05],[9.14,559.6,571.06,-433.69,-414.82],
 [9.12,572.1,583.62,-438.42,-414.35],[7.67,558.77,581.19,-456.12,-444.36],
 [8.18,559.16,581.49,-463.37,-456.63],[6.94,558.92,581.63,-479.75,-464.87]
];
export function eastCollegeRoof(a,b,c,z){
  return caps.some(([h,l,r,t,u])=>Math.abs(z-h)<.002&&[a,b,c].every(p=>p.x>=l&&p.x<=r&&p.y>=t&&p.y<=u));
}

const old=red(0x90503b),oxblood=red(0x813e31),buff=red(0xc1986a),burnt=red(0x9b4935);
const paint=new M(0xc6bbb0,.0216),smoke=new M(0x797778,.0216),pine=new M(0x323332,.0218);
const shale=new M(0x534d4d,grey.g),sage=new M(0x29554a,.245),wine=new M(0x632724,.29);
const ink=new M(0x282326,.24),gold=new M(0xd5af65,.37),slate=new M(0x37393f,grey.g);
const edges=[-1,1];

// A cut-out gable window beneath two rake boards and a spindle screen.
function peak(x,d,z,h,w,m,frame,n=1){
  const t=z+(h-z)*.53,r=w*.235;
  for(const k of edges){
    const a=new V(x+k*r,d,z),b=new V(x+k*w*.5,d,z),c=new V(x+k*r,d,t);
    if(k>0)quad(a,b,c,c,m);else quad(b,a,c,c,m);
    stroke(x+k*(w*.5+.154),d-.41,z-.077,x,h,.148,frame,.162);
    for(let j=1;j<=9;j++){
      const u=x+k*j*w*.047;
      B(u-.025,d-.359,h-.143-j*(h-z)*.094,u+.025,d-.081,h-.008-j*(h-z)*.094,frame);
    }
  }
  wall(x-r,x+r,z,t,m,[sash(x,r*1.423,z+.134,t-z-.215,n,frame,{grid:3,depth:.178})],817,d);
  triangle(x,d,t,r,h-t,m);
  linedGable(x,d-.367,d+5.638,z,h,w+.367,slate,frame);
  turn(x,d+5.636,2,()=>triangle(0,0,z,(w+.367)/2,h-z,m));
  for(const k of edges)B(x+k*w*.49-.067,d-.052,z-.076,x+k*w*.49+.067,d+5.641,z+.053,frame);
  for(let j=-4;j<=4;j++){
    const u=x+j*w*.037;
    line(u,d-.217,t+.079,u,d-.217,h-.108-Math.abs(j)*(h-z)*.078,.031,frame,6);
  }
  B(x-r,d-.253,t,x+r,d-.059,t+.115,frame);
}

// Angled bays have separate casements in the cheeks. The raised masonry
// base and the shop-level transom have different sections.
function bow(x,w,y,foot,head,m,frame){
  const p=[[x-w*.5,y+1.153],[x-w*.288,y],[x+w*.288,y],[x+w*.5,y+1.153]];
  for(let i=1;i<4;i++){
    const [a,b]=p[i-1],[c,d]=p[i];
    segment(a,b,c,d,l=>{
      const width=l*(i===2?.723:.595);
      const opens=[sash(l/2,width,head-2.79,2.221,i===2?2:1,frame,{split:head-1.067,grid:3,room:.83})];
      if(foot<1)opens.push(sash(l/2,width,1.091,2.237,i===2?2:1,frame,{split:2.83,grid:3,room:.83}));
      wall(0,l,foot,head,m,opens,274+i);
      for(const z of [.809,3.582,head-.353,head-.171])if(z>foot)drip(-.012,l+.012,0,z,.117,.096,z<1?sill:frame);
      B(.043,-.077,head-.494,.174,.036,head-.085,frame);
    });
  }
  B(x-w*.497,y-.153,head-.057,x+w*.497,y+1.223,head+.038,frame);
}

function storefront(a,b,door,text,m,face,letter,depth=0){
  const openings=[entry(door,1.129,.187,2.886,{trim:face,split:2.384,depth:.298})];
  for(const [u,v] of [[a+.254,door-.732],[door+.732,b-.254]])if(v>u+.141)
    openings.push(cut((u+v)/2,v-u,.628,2.876,{trim:face,count:Math.max(1,Math.round((v-u)/1.302)),room:2.379,split:2.385}));
  wall(a,b,.052,3.749,m,openings,118,depth);
  B(a-.039,depth-.234,2.902,b+.039,depth+.044,3.725,face);
  sign(text,(a+b)/2,depth-.252,3.112,Math.min(b-a-.36,text.length*.323),.363,letter);
  drip(a-.059,b+.059,depth,3.705,.375,.116,iron);
  for(const x of [a+.208,b-.213])B(x-.089,depth-.183,.154,x+.089,depth+.058,2.925,face);
  downlight(door,depth-.193,2.885,2.11,1.251);
}

// Roof ridges and staggered rear walls derived from each attached house,
// with the long ridge parallel to the street and kitchens below it.
function returnWing(a,b,front,back,z,m,slots,rear,roof=grey){
  const depth=back-front;
  if(front>0&&front<1.4) {
    // Enclose the returns between the shop plane and upper canted bays.
    B(a,-.003,.084,a+.206,front+.061,3.737,m);
    B(b-.206,-.003,.084,b,front+.061,3.737,m);
    B(a,front-.131,3.629,a+.213,front+.373,z,m);
    B(b-.213,front-.131,3.629,b,front+.373,z,m);
    B(a,.036,3.689,b,front+.047,3.738,sill);
    B(a,front-.121,z-.046,b,front+.286,z+.059,iron);
    for(const x of [a,b])B(x-.072,front-.15,.108,x+.073,front+.145,z,m);
  }
  for(const k of edges)turn(k<0?a:b,front,k<0?3:1,()=>{
    const holes=[];
    for(const u of slots)for(const t of [1.296,4.712])if(t+1.813<z)
      holes.push(sash(k*u,1.156,t,1.813,1,ivory,{grid:3}));
    wall(k<0?-depth:0,k<0?0:depth,.061,z,m,holes,190);
    drip(k<0?-depth:0,k<0?0:depth,0,z-.152,.121,.121,sill);
    pipe(k*(depth-.162),0,.198,z-.181);
  });
  turn(0,back,2,()=>{
    const cuts=rear.map((x,j)=>j===0?entry(-x,1.113,.186,2.591,{wood:true}):sash(-x,1.557,1.113,1.915,2));
    if(z>6.8)for(const x of rear)cuts.push(sash(-x,1.179,4.624,1.822));
    wall(-b,-a,.064,z,m,cuts,191);
  });
  hip(a-.126,b+.126,front-.092,back+.141,z,z+1.769,a+Math.min(1.64,(b-a)*.41),b-Math.min(1.64,(b-a)*.41),front+Math.min(2.13,depth*.41),back-Math.min(2.11,depth*.41),roof,tar,zinc);
}

function dublin(){
  group('学院街 191 号 · Henry corner / pub and projecting east bay');
  turn(583.55,-414.49,2,()=>{
    storefront(0,11.397,5.764,'PRENUP PUB',oxblood,ink,gold);
    for(const x of [.411,2.017,4.846,6.678,9.319,11.022]){
      B(x-.047,-.183,.172,x+.047,-.039,2.957,wine);
      for(const z of [.219,2.707])B(x-.094,-.207,z,x+.093,-.051,z+.185,gold);
    }
    bow(2.202,4.34,0,3.732,7.237,old,ivory);
    bow(9.207,4.302,.253,3.732,7.237,old,ivory);
    wall(4.341,7.057,3.715,7.236,old,[sash(5.69,1.929,4.525,2.201,2,ivory)],191,1.144);
    peak(2.202,0,7.237,10.274,4.344,old,ivory);
    peak(9.207,.253,7.237,10.274,4.302,old,ivory);
    peak(5.688,.985,7.237,9.695,2.946,old,ivory,2);
    returnWing(.044,11.43,1.132,14.004,7.237,old,[2.437,5.796,11.703],[2.308,5.618,8.941],shale);
    returnWing(.997,5.833,13.83,23.78,6.674,old,[2.564,6.527],[2.171,4.663],shale);
    returnWing(5.834,10.448,13.92,19.139,6.624,old,[2.535],[7.203,9.217],shale);
    turn(.032,12.58,3,()=>{
      bow(2.316,3.188,-1.144,.067,7.268,old,ivory);
      peak(2.316,-1.144,7.268,9.716,3.191,old,ivory);
      B(4.572,-.148,2.906,11.614,.033,3.751,ink);
      sign('PRENUP PUB',8.041,-.173,3.077,5.299,.455,gold);
    });
    flue(1.107,10.193,7.198,10.119,old);
  });
}

function westPair(){
  group('学院街 193–195 号 · paired storefronts');
  turn(571.013,-414.933,2,()=>{
    storefront(0,5.641,4.627,'193',old,ivory,wine);
    storefront(5.641,11.391,6.737,'195',old,sage,ivory);
    bow(2.032,4.061,.079,3.754,7.16,old,pine);
    bow(9.311,4.158,.047,3.754,7.16,old,pine);
    wall(4.06,7.232,3.738,7.174,old,[sash(4.89,1.166,4.391,2.366),sash(6.414,1.17,4.391,2.366)],193,1.197);
    peak(2.032,.079,7.16,10.325,4.061,old,pine);
    peak(9.311,.047,7.16,10.311,4.158,old,pine);
    peak(5.689,.985,7.16,9.729,3.091,old,pine,2);
    returnWing(.003,11.393,1.207,9.921,7.167,old,[3.387,6.91],[2.666,8.538],shale);
    returnWing(.776,10.14,9.767,18.723,6.756,old,[3.026,6.517],[1.921,4.647,7.626],shale);
    flue(10.551,4.274,7.155,10.116,old);
  });
}

// The timber companion doors share one raised stone platform. Their
// different upper transoms and colours follow the city photographs.
function henryPair(){
  group('亨利街 74–76 号 · paired wood fanlights');
  turn(581.112,-456.021,1,()=>{
    const h=7.252;
    bow(1.87,3.74,.128,.044,h,burnt,pine);
    bow(9.672,3.864,.018,.044,h,paint,ivory);
    peak(1.87,.128,h,10.706,3.818,burnt,pine);
    peak(9.672,.018,h,10.699,3.867,paint,ivory);
    peak(5.717,1.065,h,9.993,3.193,old,ivory,2);
    for(const [a,b,x,m,wood] of [[3.733,5.75,4.789,burnt,oak],[5.75,7.754,6.684,paint,wine]]){
      wall(a,b,.082,h,m,[entry(x,1.207,.976,3.443,{wood:true,trim:wood,split:2.972,grid:4}),
        sash(x,1.202,4.443,2.187,1,ivory)],76,1.186);
      sign(x<5?'74':'76',x,1.076,3.568,.398,.172,pine);
      for(const z of [3.778,6.831])drip(a,b,1.186,z,.193,.128,sill);
      for(const u of [x-.722,x+.722])B(u-.072,1.053,.997,u+.072,1.269,3.573,wood);
    }
    B(3.708,-.091,.122,7.768,1.295,.976,sill);
    for(let i=1;i<5;i++)B(3.689,-.091-.293*i,.124,7.772,-.091-.293*(i-1),.976-.164*i,stone);
    returnWing(.021,11.601,1.172,10.062,h,old,[3.641,7.036],[1.414,5.137,9.531],shale);
    returnWing(.985,10.615,9.943,19.037,6.86,old,[2.467,6.087],[2.215,4.775,7.831],slate);
    returnWing(5.645,10.613,18.939,21.438,4.715,old,[1.16],[6.81,9.06]);
    flue(10.367,7.414,7.194,10.691,old);
  });
}

function greyHouse(){
  group('亨利街 72 号 · pale arched house');
  turn(580.213,-463.316,1,()=>{
    const h=7.372;
    bow(2.481,3.536,-1.228,.064,h,smoke,ivory);
    peak(2.483,-1.228,h,10.844,3.613,smoke,ivory);
    wall(0,.744,.081,h,smoke);
    wall(4.211,6.614,.071,h,smoke,[entry(5.406,1.349,.177,2.797,{wood:true,trim:pine,rise:.736}),
      sash(5.391,1.242,4.349,2.314,1,ivory)],72);
    B(4.342,-.043,3.72,6.523,.016,3.908,ivory);
    sign('72',4.533,-.048,2.341,.336,.177,pine);
    for(const x of [4.574,6.241])B(x-.049,-.114,.143,x+.049,.079,2.886,ivory);
    B(.218,.079,6.995,4.372,.192,7.415,smoke);
    returnWing(0,6.619,0,8.343,h,smoke,[2.851,5.749],[1.671,4.865],slate);
    returnWing(1.366,6.421,8.241,17.522,6.193,old,[2.178,6.352],[2.523,4.937],slate);
    returnWing(.998,6.421,17.431,21.036,4.016,old,[1.66],[2.119,5.212],slate);
    flue(.257,6.526,6.873,10.576,old);
  });
}

function lowerHenry(){
  group('亨利街 68–70 号 · two cross gables');
  turn(580.009,-479.597,1,()=>{
    const h=7.06;
    wall(1.034,14.011,.093,h,old,[
      entry(2.476,1.34,.179,2.918,{wood:true,trim:oak,rise:.488}),
      sash(2.47,1.257,4.484,2.09),cut(3.767,1.109,1.036,2.822,{trim:ivory}),
      cut(5.784,3.472,.093,h,{empty:true}),
      entry(8.818,1.339,.184,2.867,{trim:pine,wood:true,rise:.431}),
      sash(8.787,1.366,4.467,2.126),cut(11.426,3.119,.093,h,{empty:true})],70);
    bow(5.784,3.461,-1.155,.082,h,old,pine);
    bow(11.426,3.12,-1.155,.082,h,burnt,ivory);
    peak(5.684,-1.156,h,10.24,3.701,old,pine);
    peak(11.427,-1.151,h,10.334,3.444,burnt,ivory);
    for(const x of [2.466,8.788]){
      B(x-.894,-.762,3.534,x+.894,.057,3.662,slate);
      downlight(x,-.419,3.524,2.045,1.3);
      sign(x<5?'68':'70',x,-.038,3.293,.369,.148,ivory);
    }
    returnWing(1.034,14.011,0,8.748,h,old,[1.927,5.789],[2.662,7.292,11.69],slate);
    returnWing(-.102,14.616,8.617,14.016,6.124,old,[2.745],[1.617,4.987,8.945,12.574],slate);
    turn(0,8.618,0,()=>{panel(-.102,1.034,0,.07,6.132,old);panel(14.01,14.616,0,.07,6.132,old);});
    returnWing(4.268,10.54,13.947,18.458,3.699,old,[2.174],[5.774,8.083]);
    returnWing(4.202,7.442,18.314,21.052,3.164,old,[1.24],[5.92]);
    flue(7.522,5.914,7.119,10.499,old);
  });
}

export function eastCollege(){
  brickPair();
  whitePair();
  cornerPair();
  dublin();
  westPair();
  henryPair();
  greyHouse();
  lowerHenry();
}

// College east of Henry. City heritage inventory photographs on pages
// 15, 17 and 19 show three quite different painted and brick elevations.
// Number plates stand in for changeable commercial tenancies.
function cornerPair(){
  group('学院街 185–187 号 · blue woodwork and cream brick');
  const blue=new M(0x34405c,.0218),yellow=new M(0xe7b457,.182);
  turn(613.962,-414.117,2,()=>{
    storefront(0,5.67,4.858,'185',buff,yellow,ink);
    storefront(5.67,11.336,6.604,'187',buff,blue,ivory);
    bow(2.063,4.097,0,3.757,7.426,buff,blue);
    bow(9.246,4.175,.359,3.759,7.426,buff,blue);
    wall(4.092,7.163,3.759,7.426,buff,[sash(4.909,1.152,4.529,2.214,1,blue),sash(6.336,1.152,4.529,2.214,1,blue)],185,1.352);
    peak(2.067,0,7.426,10.93,4.249,buff,blue);
    peak(9.257,.359,7.426,10.935,4.202,buff,blue);
    peak(5.697,1.188,7.426,10.142,3.012,paint,blue,2);
    for(const [x,y] of [[2.068,0],[9.241,.368]]){
      for(const k of edges)B(x+k*.743-.077,y-.157,7.561,x+k*.743+.077,y+.018,9.331,blue);
      drip(x-.981,x+.986,y,7.363,.221,.192,ivory);
    }
    returnWing(-.431,11.662,1.273,9.923,7.394,buff,[2.966,6.916],[1.676,5.311,9.565]);
    returnWing(-.651,10.526,9.778,20.307,6.937,old,[3.456,7.422],[1.552,4.348,7.714]);
    B(-.471,.008,3.698,-.035,1.425,7.407,buff);
    B(11.226,.279,3.659,11.672,1.322,7.418,buff);
    turn(11.653,2.118,1,()=>{
      B(.32,-.154,3.016,6.917,.033,3.842,blue);
      sign('187',3.566,-.181,3.211,1.317,.438,ivory);
      pipe(7.315,0,.213,7.215);
    });
    for(const x of [.086,11.316])flue(x,5.221,7.148,10.292,old);
    vent(4.681,15.568,8.693);
  });
}

function whitePair(){
  group('学院街 181–183 号 · white masonry, carved hoods and rear addition');
  const white=new M(0xd6cfc5,.0216),ruby=new M(0x862627,.273),forest=new M(0x283e39,.32);
  turn(627.205,-414.491,2,()=>{
    storefront(0,5.619,4.519,'181',white,ruby,ivory);
    storefront(5.619,11.367,6.821,'183',white,forest,ivory);
    bow(1.952,3.858,.032,3.763,7.552,white,pine);
    bow(9.413,3.893,.015,3.763,7.552,white,pine);
    wall(3.871,7.472,3.618,7.554,white,[sash(4.838,1.227,4.737,2.164,1,pine),
      sash(6.489,1.227,4.737,2.164,1,pine)],181,1.217);
    peak(1.947,.047,7.552,11.056,4.032,white,pine);
    peak(9.411,.029,7.552,11.011,4.014,white,pine);
    peak(5.653,.934,7.552,10.227,3.472,white,pine,2);
    B(-.476,.037,3.636,.026,1.314,7.553,white);
    B(11.288,.034,3.709,11.769,1.245,7.563,white);
    for(const x of [1.952,9.414]){
      for(const z of [4.543,7.018])drip(x-1.114,x+1.112,-.056,z,.186,.114,sill);
      for(const k of edges)stroke(x+k*1.021,-.164,6.985,x,7.28,.103,ivory,.181);
    }
    returnWing(-.461,11.762,1.181,9.917,7.55,white,[2.814,6.436],[1.683,5.211,9.488],slate);
    returnWing(.635,10.381,9.781,18.846,7.156,old,[2.439,5.661],[1.889,4.938,8.748],slate);
    returnWing(-.339,5.031,18.779,21.482,3.948,old,[1.312],[1.052,3.494]);
    returnWing(1.213,4.994,21.393,24.793,3.543,old,[1.49],[2.551]);
    flue(.127,5.688,7.226,10.148,old);
    flue(11.113,5.688,7.226,10.148,old);
    B(2.109,20.036,5.628,3.44,20.957,6.239,zinc);
  });
}

function brickPair(){
  group('学院街 177–179 号 · burnt brick and stone bands');
  const canvas=new M(0x784533,.318),almond=new M(0xe3d3b5,.0214);
  turn(640.484,-414.314,2,()=>{
    storefront(0,5.803,4.688,'177',burnt,canvas,almond);
    storefront(5.803,11.691,6.977,'179',burnt,ink,almond);
    bow(2.204,4.394,.017,3.741,7.41,burnt,almond);
    bow(9.415,4.53,.146,3.741,7.41,burnt,almond);
    wall(4.389,7.151,3.689,7.421,burnt,[sash(5.775,2.146,4.61,2.117,2,ivory,{rise:.241})],177,1.201);
    peak(2.209,.017,7.41,10.894,4.51,burnt,almond);
    peak(9.417,.146,7.41,10.931,4.54,burnt,almond);
    peak(5.812,.999,7.41,9.998,2.917,almond,pine,2);
    for(const k of edges){
      const x=5.812+k*1.378;
      B(x-.092,.966,3.724,x+.093,1.304,7.31,oxblood);
      B(x-.133,.901,6.762,x+.138,1.134,6.928,almond);
    }
    returnWing(0,11.687,1.181,9.943,7.417,burnt,[2.566,6.359],[1.508,5.478,9.622],shale);
    returnWing(.693,10.919,9.838,19.016,7.15,old,[2.774,6.443],[2.124,5.724,9.264],shale);
    returnWing(5.597,11.207,18.84,23.344,4.219,old,[2.017],[7.293,9.913]);
    flue(10.863,6.116,7.227,10.804,burnt);
  });
}
