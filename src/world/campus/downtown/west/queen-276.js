// 276 to 278B on Queen West, rebuilt in 2007. The existing older
// Friendship House adjoins the west edge at a slight angle. Individual
// dormer positions come from Ontario 2023 survey MP128, not the old
// nineteenth-century building lost in the 2005 fire.
import { ShapeUtils, Vector2 } from 'three';
import {M,B,X,Y,Z,v,div,pi,tau,rod,rodZ,quad,tri,panel,place,span,group,
  frame,beam,swept,slab,rim,rect,airUnit,flasher,rainpipe,
  ash,zinc,iron,brass,black,alloy,lead,oak,ivory,snow,clear,highGlass,
  walnut,onyx,rubber,warmWall} from './craft.js';
import {pitch,smoked,charcoal,linen,putty,whiteMetal,puttyMetal,tin,coke,
  sideGlazing,shopLight,ink,paleLight,greenGlass,pumice,sash,archedHead,
  cavity,narrowAlley} from './queen-joinery.js';
import {rebuiltOrigin,rebuiltAxis,dormerEnds} from './queen-276-plan.js';
import {rebuiltShops} from './queen-276-shops.js';

const brick=new M(0xa45540,.0215),ochre=new M(0x964936,.0215),
  umber=new M(0x844336,.0215),claret=new M(0x833235,.0213),
  metal=new M(0xdcdcd7,.439),porcelain=new M(0xe7e4dc,.0214),
  stone=new M(0xbbaea2,.0212),pale=new M(0xebe8df,.0212),
  ironGrey=new M(0x565a5f,.414),pewter=new M(0x767e82,.408),
  flint=new M(0x444a52,.389),dull=new M(0x737679,.403),
  hearth=new M(0x333239,.37917),storm=new M(0x505965,.37923),
  curtain=new M(0xb8b3a6,.0218),shade=new M(0x536a78,-7.47),
  aged=new M(0xd1cdbe,.0213),gravel=new M(0x8d8680,.0213);
const west=0,east=12.774,sill=6.143,spring=7.771,cap=10.099;

function band(){
  // Recessed horizontal bands beneath the window row and below the
  // scalloped eaves. The four flat panels meet on doubled vertical seams.
  B(west,-.033,5.196,east,.913,5.93,porcelain);
  for(let j=0;j<4;j++){
    const x=div(j,4,west,east),t=div(j+1,4,west,east);
    for(let [z,r,d]of [[5.19,5.403,.107],[5.391,5.513,.138],
      [5.494,5.684,.156],[5.684,5.831,.201],[5.827,5.926,.162]])
      B(x+.006,-d,z,t-.006,.044,r,porcelain);
    B(x+.015,-.153,5.482,t-.014,-.061,5.512,putty);
  }
  B(-.041,-.148,9.934,east+.027,.357,10.083,putty);
  B(-.023,-.197,10.036,east+.023,.411,10.101,pale);
  B(-.011,-.247,10.129,east+.014,.451,10.247,metal);
  for(let j=0;j<42;j++){
    const x=div(j,42,.046,east-.039);
    B(x,-.214,10.069,x+.233,.201,10.162,puttyMetal);
    B(x+.015,-.231,10.091,x+.221,-.074,10.143,pale);
  }
}
function arch3(a,r,side){
  const n=3,width=r*2,b=a+width*3;
  B(a,.044,5.912,b,.846,sill,brick);
  B(a-.036,-.073,sill-.131,b+.027,.381,sill-.031,stone);
  B(a-.048,-.09,sill-.046,b+.059,.3,sill+.019,zinc);
  for(let z of [sill+.029,6.921,spring-.026])B(a+.021,-.027,z,b-.021,.068,z+.069,whiteMetal);
  for(let j=0;j<3;j++){
    const l=a+j*width,u=l+width,x=(l+u)*.5;
    place(v(l,.039),X,()=>{
      archedHead(r,r,spring,r,0,cap,.314,brick,putty,10,shade);
    });
    const at=(t,y,z)=>v(x-t*Math.cos(z),y,spring+t*Math.sin(z));
    const path=[];
    for(let i=0;i<=24;i++)path.push(at(r-.015,.017,pi*i/24));
    swept(path,.126,.054,metal,Y);
    // A slightly proud soldier course with radial joints at the spring line.
    for(let i=0;i<13;i++){
      const p=.416+(pi-.832)*i/13,q=.416+(pi-.832)*(i+.941)/13;
      const e=at(r+.008,.016,p),f=at(r+.008,.016,q);
      const k=at(r+.063,.016,p),g=at(r+.063,.016,q);
      quad(e,f,g,k,((i+j)%3===0)?umber:ochre);
      quad(k,g,g.add(Y.scale(.033)),k.add(Y.scale(.033)),umber);
    }
    panel(l+.043,u-.04,.039,sill+.031,spring+.015,shade);
    for(let c of [l,u]){
      B(c-.029,-.019,sill+.017,c+.028,.127,spring+.05,metal);
      B(c-.041,-.039,spring-.026,c+.04,.109,spring+.063,whiteMetal);
    }
    if((side===0&&j===0)||(side===1&&j===2)){
        for(let i=0;i<6;i++){
          const p=l+.087+i*.088;
          beam(v(p,.375,6.188),v(p+.047,.399,8.371),.063,.052,curtain,Y);
        }
    }
    const u1=side===1?j+2:j;
    if(u1%2===0){
      B(l+.084,1.341,6.366,u-.105,2.083,6.409,oak);
      for(let c of [l+.218,u-.244])B(c,1.408,5.694,c+.055,1.494,6.354,iron);
      B(x-.272,1.746,6.402,x+.272,1.79,6.811,onyx);
      B(x-.244,1.735,6.435,x+.238,1.749,6.77,storm);
    }
    rodZ(x,1.49,8.649,9.858,.012,lead,5);
    rodZ(x,1.49,8.61,8.679,.105,metal,10);
    rodZ(x,1.49,8.594,8.632,.085,paleLight,10);
  }
  for(let t of [a-.268,b+.264])B(t-.017,.017,5.893,t+.022,.049,9.486,umber);
  for(let j=0;j<21;j++){
    const x=div(j,21,a-.254,b+.252),l=div(j+1,21,a-.254,b+.252);
    B(x,-.006,9.464,l-.011,.083,9.541,j%4===0?ochre:brick);
  }
  // The inset border is shallow and straight across each group.
  B(a-.252,.007,9.411,b+.261,.058,9.469,umber);
  B(a-.293,.019,5.981,b+.262,.057,6.039,ochre);
}
function secondFloor(){
  band();
  B(.174,.078,5.314,east-.168,4.898,5.736,porcelain);
  B(.312,.232,9.887,east-.171,4.954,10.112,puttyMetal);
  B(.432,4.773,5.713,east-.272,5.827,10.112,hearth);
  let start=west;
  for(let [i,[x,r]]of [[1.254,.721],[7.293,.724]].entries()){
    B(start,.039,5.917,x,.861,cap,brick);
    B(x-.061,.081,5.957,x,4.856,cap,linen);
    arch3(x,r,i);
    start=x+6*r;
    B(start+.014,.083,5.941,start+.064,4.812,cap,linen);
  }
  B(start,.039,5.917,east,.883,cap,brick);
  B(6.297,.474,5.699,6.475,4.907,10.108,putty);
  for(let i=0;i<5;i++){
    B(.076,3.732,6.688+i*.346,4.976,4.707,6.754+i*.346,walnut);
    for(let j=0;j<9;j++){
      const x=.29+j*.492;
      B(x,3.821,6.751+i*.346,x+.311,4.11,6.941+i*.346,(i+j)%2?oak:linen);
    }
  }
}


// Red and charcoal fish-scale pressed metal over the steep street face.
// Each course has a staggered round tail and folded lower edge. Trim the
// metal to the actual cheek on each of the four dormers.
const eaveZ=10.204,top=14.193;
const centers=[2.164,4.978,7.924,10.777];
// W37. Intercept adjusted for the 0.214 m rendered ground.
const plane=z=>.352+(z-eaveZ)*.412;
const surface=(x,z,t=.0)=>v(x,plane(z)-t,z);
const hood=x=>13.049+.396*Math.sqrt(Math.max(0,1-(x/.873)**2));
function scales(a,b,z0,z1){
  quad(surface(a,z0),surface(b,z0),surface(b,z1),surface(a,z1),flint);
}
function slateSlope(){
  let last=west;
  for(let x of centers){
    scales(last,x-.861,eaveZ,top);
    const n=14;
    for(let j=0;j<n;j++){
      const a=div(j,n,-.861,.861),b=div(j+1,n,-.861,.861);
      quad(surface(a+x,hood(a)),surface(b+x,hood(b)),surface(b+x,top),surface(a+x,top),flint);
    }
    last=x+.861;
  }
  scales(last,east,eaveZ,top);
  const step=.1267,w=.168;
  for(let i=0;i<32;i++){
    const z=eaveZ+i*step;
    for(let j=0;j<77;j++){
      const x=j*w+(i%2?.01:w*.5);
      if(x<.018||x>east-.029)continue;
      let a=Math.max(x-w*.485,west),b=Math.min(x+w*.485,east),t=Math.min(z+step*1.13,top-.019);
      if(t-z<.022)continue;
      if(centers.some(c=>Math.abs(c-x)<.909&&z<hood(x-c)-.038))continue;
      const mark=i>=6&&i<11||i>=21&&i<25;
      const slate=mark?claret:[pewter,dull,ironGrey][(j*53+17*i+Math.floor(j/3))%3];
      const u=surface(a,t,.016),q=surface(b,t,.016);
      const path=[surface(a,z+.038,.031),surface(a+.024,z+.013,.038),
        surface((a+b)*.5,z,.041),surface(b-.022,z+.014,.038),surface(b,z+.036,.031)];
      quad(path[0],path[4],q,u,slate);
      tri(path[0],path[1],path[2],slate);
      tri(path[0],path[2],path[4],slate);
      tri(path[2],path[3],path[4],slate);
      for(let k=1;k<5;k++){
        const p=path[k-1],r=path[k],back=Y.scale(.028);
        quad(p.add(back),r.add(back),r,p,mark?umber:flint);
      }
    }
  }
  // Slope ends exposed above both adjoining houses.
  for(let x of [west,east]){
    const a=surface(x,eaveZ),b=surface(x,top),c=v(x,plane(top),eaveZ);
    if(x===west)tri(a,b,c,umber);else tri(a,c,b,brick);
    beam(a,b,.138,.166,puttyMetal,X);
  }
  B(-.072,plane(top)-.184,top-.057,east+.049,plane(top)+.234,top+.069,metal);
  B(-.015,plane(top)-.053,13.297,east+.014,plane(top)+.187,top-.024,stone);
}
function segment(x,i){
  const r=.861,a=x-r,b=x+r,y=.491;
  // Low sill, uneven sash, a raised panel, then the curved metal hood.
  const sill=10.276,split=10.974,head=12.554;
  B(a,y-.012,sill-.068,b,y+.343,sill+.064,whiteMetal);
  B(a+.207,y+.033,sill+.04,b-.207,y+.257,sill+.098,metal);
  B(a+.166,.501,10.179,b-.156,2.75,sill+.064,puttyMetal);
  B(a+.145,2.638,sill,b-.144,2.819,13.363,i%2?hearth:storm);
  B(a+.204,.707,10.257,b-.195,2.752,10.323,walnut);
  B(a+.211,1.494,11.121,b-.221,2.612,11.177,hearth);
  B(a+.022,y+.094,12.467,b-.019,2.684,13.118,putty);
  for(let u of [a,b]){
    let s=u===b?-1:1;
    const v1=u+s*.211;
    B(Math.min(u,v1),y-.031,10.179,Math.max(u,v1),y+.233,13.069,whiteMetal);
    B(Math.min(u,v1)+.024,y+.19,10.216,Math.max(u,v1)-.024,2.707,12.951,metal);
    B(u-.035,y-.063,10.234,u+.035,y+.115,13.088,puttyMetal);
    const z=hood(r);
    const p=v(u,y,10.573),q=v(u,y,z),t=surface(u,z),l=surface(u,10.573);
    if(u===a)quad(p,q,t,l,whiteMetal);else quad(p,l,t,q,whiteMetal);
  }
  const l=a+.213,q=b-.212;
  frame(l,q,y+.029,sill+.069,head,.061,.15,metal);
  panel(l+.052,q-.058,y+.137,sill+.144,head-.042,shade);
  B(l+.039,y+.01,split-.032,q-.039,y+.132,split+.048,whiteMetal);
  B(x-.015,y+.067,split+.038,x+.015,y+.142,head-.084,puttyMetal);
  B(l+.032,y+.064,11.529,q-.032,y+.135,11.554,puttyMetal);
  B(l+.016,y+.124,11.965,q-.016,y+.149,11.987,tin);
  if(i===0||i===3)for(let j=0;j<4;j++){
    let u=l+.068+j*.291;
    B(u,y+.278,11.954,u+.278,y+.316,12.423,curtain);
  }
  B(l,y-.013,head,q,y+.281,12.683,metal);
  B(l-.046,y-.055,12.661,q+.046,y+.086,12.737,puttyMetal);
  // LiDAR picks up a shallow rolled head, distinct from the straight
  // sides of the four windows. Front moulding and flashing follow it.
  const front=[],rear=[];
  for(let k=0;k<=20;k++){
    const theta=k*pi/20,u=-r*Math.cos(theta),h=hood(u);
    const p=v(x+u,y-.141,h),z=surface(x+u,h,.0);
    front.push(p);rear.push(z);
    if(k>0){
      const l=front[k-1],t=rear[k-1];
      quad(l,p,z,t,pewter);
      quad(v(l.x,y-.047,12.711),v(p.x,y-.047,12.711),
        p.add(Y.scale(.094)),l.add(Y.scale(.094)),whiteMetal);
    }
  }
  swept(front,.133,.133,whiteMetal,Y);
  swept(rear,.094,.163,metal,Y);
  for(let u of [a,b])B(u-.091,y-.169,12.964,u+.092,y+.179,13.105,puttyMetal);
}
function mansard(){
  B(west,-.178,10.046,east,1.749,10.201,porcelain);
  B(west,-.219,10.173,east,.671,10.219,metal);
  slateSlope();
  centers.forEach(segment);
}


// 6,336 returns support the main membrane plane. The lower western
// neighbour stops at its own wall. Leave the open drain slot clear.
const membrane=[6.1594,19.3053,13.4814,-.001516,.000677];
function rear(){
  const [n,e,t]=dormerEnds;
  const z=13.438;
  const a=[.5014,1.6357];
  span(n,a,w=>{
    B(0,.004,.087,w,.394,z,umber);
    B(0,-.023,.153,w,.229,.392,pumice);
    B(0,-.039,12.996,w,.201,13.178,ochre);
    for(let x of [1.317,9.65,18.327,27.332])B(x,-.018,.518,x+.171,.076,12.939,ochre);
    rainpipe(.294,-.082,.373,z,.046,zinc);
  });
  span(t,e,w=>{
    B(0,.005,.081,w,.38,z,brick);
    B(.005,-.012,9.137,w-.007,.144,9.357,ochre);
    for(let x of [1.413,9.643,18.736,26.498,33.942]){
      B(x,-.024,7.661,x+.108,.071,13.389,ochre);
      B(x+.089,-.046,13.222,x+.124,.039,13.376,tin);
    }
    rainpipe(w-.345,-.084,7.336,z,.051,tin);
  });
  B(12.43,.611,5.307,12.769,2.747,10.164,brick);
  B(12.43,1.606,10.13,12.764,2.747,13.296,brick);
  B(.002,.547,5.314,.591,1.86,10.134,ochre);
  B(.367,1.593,10.089,.589,1.84,13.294,ochre);
  B(.017,.847,.106,.461,1.712,5.428,umber);
  // The alley was not covered by #184. These functional openings are
  // provisional, separate from the measured wall and parapet.
  span(e,n,w=>{
    narrowAlley(w,3.071,umber,[[1.474,.536,.226,2.712]],1.474);
    B(0,.001,3.071,w,.272,5.484,ochre);
    for(let j=0;j<2;j++){
      const p=5.481+3.978*j,h=j?13.46:9.461;
      B(0,.012,p,w,.312,h,brick);
      for(let x of [1.673,4.584,7.569,10.553]){
        // Shallow brick returns; no fictitious business names in the lane.
        B(x-.421,-.024,p+1.024,x+.431,.137,p+1.398,ironGrey);
        for(let i=0;i<5;i++)B(x-.406,-.057,p+1.072+i*.073,x+.412,.028,p+1.093+i*.073,pewter);
      }
    }
    B(.218,-.086,5.148,w-.237,.154,5.259,umber);
    B(w-2.863,-.218,.437,w-1.883,.244,1.481,tin);
    for(let x of [w-2.745,w-2.201])rodZ(x,-.104,1.382,3.879,.038,lead,7);
    B(w-2.779,-.229,1.014,w-2.487,-.21,1.182,ink);
    B(2.767,-.101,.541,3.858,.186,.938,lead);
  });
  B(.483,5.193,.176,12.118,35.996,13.248,hearth);
  // Two side walls do not form a rectangle. Fill only to their inner
  // faces, including the jog at the northeast corner of the block.
  slab([a,t,e,n],13.176,13.311,umber);
  pitch([a,t,e,n],membrane,13.311,aged,aged,null);
  for(let [p,q,h]of [[t,e,13.852],[e,n,13.811],[n,a,13.839]]){
    span(p,q,w=>{
      B(0,.016,13.329,w,.244,h,stone);
      B(.011,-.033,h-.054,w-.004,.273,h+.066,puttyMetal);
      for(let i=0;i<w;i+=2.343)B(i,-.044,h-.049,i+.019,.286,h+.079,tin);
    });
  }
}
function variableDuct(ring,z,paint){
  const base=13.443;
  const head=ring.map(([x,y])=>v(x,y,z[2]+z[3]*(x-z[0])+z[4]*(y-z[1])));
  for(let [a,b,c]of ShapeUtils.triangulateShape(ring.map(([x,y])=>new Vector2(x,y)),[]))
    tri(head[a],head[b],head[c],whiteMetal);
  for(let [i,p]of head.entries()){
    const q=head[(i+1)%head.length];
    quad(v(p.x,p.y,base),v(q.x,q.y,base),q,p,paint);
    beam(p,q,.058,.072,tin,Z);
  }
  for(let [x,y]of ring){
    const h=z[2]+z[3]*(x-z[0])+z[4]*(y-z[1]);
    B(x-.112,y-.097,13.433,x+.119,y+.118,13.577,coke);
    rodZ(x,y,13.511,h-.072,.019,tin,6);
  }
}
function upperDeck(){
  // Distinct return patches 12, 17 and 22. The small vents may have
  // changed between the provincial survey and the later orthophoto.
  variableDuct([[5.731,17.096],[6.797,17.084],[6.859,19.026],[8.046,19.086],
    [8.789,19.626],[8.776,21.073],[10.524,21.102],[10.531,22.611],[8.239,22.519],
    [8.244,20.077],[5.863,20.139]],[8.588,19.803,14.519,.02068,.05173],ironGrey);
  variableDuct([[1.019,11.278],[2.973,11.244],[3.592,12.528],[3.593,14.986],[1.059,14.983]],
    [2.181,13.06,14.701,.00333,.15845],pewter);
  variableDuct([[1.917,9.411],[3.949,9.393],[4.188,10.817],[2.304,11.075]],
    [3.019,10.252,14.991,-.04008,-.02293],tin);
  airUnit(8.709,17.017,13.473,1.785,1.482,1.062,1,whiteMetal);
  airUnit(1.282,20.72,13.482,1.523,1.146,.561,1,metal);
  airUnit(3.033,21.922,13.467,1.442,.864,.624,1,metal);
  for(let [x,y,h,r]of [[4.244,8.301,.469,.118],[4.213,8.882,.523,.136],[8.875,9.408,.583,.143],
    [7.059,15.607,.437,.188],[1.368,18.826,.434,.131],[1.647,19.107,.358,.108],
    [2.58,19.874,.586,.128],[2.017,20.079,.546,.143],[3.639,22.286,.736,.111],
    [6.193,21.874,.493,.133],[8.605,20.39,.657,.143],[10.046,16.517,.402,.115],
    [4.996,7.837,.236,.058],[5.043,8.389,.217,.069],[5.482,8.384,.216,.061]])
    flasher(x,y,13.441,13.48+h,r,whiteMetal);
  for(let [x,y,w,d]of [[6.536,11.706,.719,1.611],[9.748,11.28,.714,.974],
    [1.645,22.967,.821,1.459],[10.463,24.549,.628,.724]]){
    B(x-.022,y-.022,13.447,x+w+.028,y+d+.021,13.566,pewter);
    B(x,y,13.556,x+w,y+d,13.733,metal);
    B(x+.094,y+.091,13.702,x+w-.076,y+d-.093,13.76,aged);
  }
  for(let x of [1.132,11.611])for(let y of [4.292,15.281,28.814])
    rodZ(x,y,13.443,13.521,.097,pewter,8);
}
export function queen276(){
  group('Queen West / 278B icebreaker, 278A Cookies and 276 vestibule');
  place(v(...rebuiltOrigin),v(...rebuiltAxis),rebuiltShops);
  group('Queen West / 276–278 triple arch windows and fish-scale mansard');
  place(v(...rebuiltOrigin),v(...rebuiltAxis),()=>{place(v(0,-.152),X,secondFloor);mansard();});
  group('Queen West / 276–278 rear walls, measured roof and rooftop plant');
  place(v(...rebuiltOrigin),v(...rebuiltAxis),()=>{rear();upperDeck();});
}
