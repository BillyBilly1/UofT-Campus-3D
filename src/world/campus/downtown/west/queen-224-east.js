// McCaul elevation measured along the long side of the bakery.
// Sill and eave levels use ALS passes in May 2023. Divisions follow
// Navona's NW-facing photograph and Toronto Life's view from the south.
// Distances here are measured from the site's datum, not the street corner.
import {B,M,v,X,Y,Z,span,place,rod,rodZ,beam,frame,panel,tri,quad,tube,div,emitter,
  ash,zinc,alloy,lead,brass,cream,walnut,maple,ivory,onyx,black,snow,ice,glass,
  clear,highGlass,fittedDoor,rainpipe,text,slab,rim} from './craft.js';
import {sideGlazing,smoked,ink,paleLight,glassLight,whiteMetal} from './queen-joinery.js';
import {lowercase} from './queen-type.js';
import {mcEast as edge,mcNorth as back,bakeryCap} from './queen-224-plan.js';
export const kiln=new M(0x39373a,.0215),paleKiln=new M(0xc5beb1,.0215),
  band=new M(0x383840,.49),dapple=new M(0x74767a,.54),
  interior=new M(0x615855,.0218),reflect=new M(0xa0afba,-7.4),
  lowerGlass=new M(0x7c888d,-8.365);
const shale=new M(0x4d4b4b,.0215),steel=new M(0xb9b7b4,.787),
  stainless=new M(0xd5d3cd,.824),copper=new M(0xce450a,.537),
  neon=new M(0xff6519,1.665),enamelled=new M(0x802121,.433),core=new M(0xffbe90,1.706),chrome=new M(0xc9c5c2,.89),champagne=new M(0xffb058,1.621),
  gilt=new M(0x77552b,.365),soffit=new M(0x585451,.0213),sepia=new M(0x76553f,.0218),
  antiglare=new M(0x666869,-8.365),paper=new M(0xf4ede0,.0212);
const eaves=8.266,tread=5.213,sill=5.319,head=7.348;
function casements(a,b,modules,white=false,lane=false){
  // Recess the glass into exposed brick jambs. Sills and soffits are
  // independent of the translucent pane and the interior roller blind.
  const paint=x=>white&&x>24?paleKiln:kiln;
  const masonry=(x,y,z,h)=>{
    if(white&&x<24&&y>24){B(x,0,z,24,.36,h,kiln);B(24,0,z,y,.365,h,paleKiln);}
    else B(x,0,z,y,.363,h,paint((x+y)*.5));
  };
  masonry(a,b,white?3.522:4.088,sill);
  masonry(a,b,head,eaves);
  let pos=a;
  for(const [i,[l,r,n=1]]of modules.entries()){
    masonry(pos,l,sill,head);
    sideGlazing(l+.015,r-.017,.119,sill+.01,head-.007,black,n,0,reflect);
    for(let t of [l+.006,r-.033])B(t,.032,sill,t+.024,.217,head,onyx);
    B(l-.06,-.082,sill-.088,r+.065,.304,sill+.026,lane?gilt:band);
    B(l-.077,-.106,sill-.119,r+.066,.165,sill-.087,lane?shale:lead);
    B(l+.004,.02,head-.041,r-.007,.258,head+.012,onyx);
    if(lane){
      const m=Math.round((r-l)*10);
      for(let j=1;j<m;j++){
        const x=div(j,m,l,r);
        B(x-.004,-.091,sill-.087,x+.004,.028,sill+.014,soffit);
      }
    }
    // shallow inside returns, open views at the two southeast corners
    const shade=[7.225,6.896,7.163,6.302,6.974,7.089][i%6];
    B(l+.017,.242,shade,r-.015,.297,head,interior);
    B(l+.019,.218,shade-.032,r-.019,.341,shade+.015,zinc);
    const x=(l+r)*.5;
    B(x-.46,1.179,7.489,x+.49,1.449,7.553,alloy);
    B(x-.449,1.191,7.478,x+.477,1.425,7.493,i%4===2?ash:paleLight);
    B(l+.233,.673,5.012,r-.233,1.014,5.137,walnut);
    if(i%3!==1)B(x-.189,.784,5.136,x+.173,.836,5.418,ink);
    pos=r;
  }
  masonry(pos,b,sill,head);
  B(a,-.029,eaves-.021,b,.302,eaves+.04,band);
  B(a,-.041,eaves-.064,b,.128,eaves-.032,lead);
}
function clerestory(){
  place(v(0,-1.083),X,()=>casements(21.523,edge,
    [[22.07,24.118],[24.839,26.991],[27.834,29.95],[30.792,32.972]],true));
  place(v(edge,0),Y,()=>casements(-1.077,back,
    [[-.524,1.735],[2.491,4.688],[5.418,7.536],[8.355,10.563],[11.312,13.439],
      [14.26,16.447],[17.314,19.516],[20.318,22.414],[23.22,25.46],[26.187,28.352],
      [29.263,31.451],[32.283,34.78]]));
  place(v(edge,back),X.scale(-1),()=>casements(.003,edge-22.404,
    [[1.122,3.027,2],[7.208,7.778],[8.488,10.453,2]],false,true));
  B(21.523,-.83,3.779,21.85,11.118,8.142,kiln);
  B(21.531,10.792,3.775,22.63,11.12,8.162,kiln);
  B(22.404,11.097,.106,22.781,35.77,8.119,shale);
  // no backing box at the glazed SE corner; two shafts and the central stair.
  B(22.146,-.284,4.719,33.017,35.293,5.002,interior);
  B(23.045,.684,4.973,29.469,33.911,7.741,interior);
  B(29.437,3.128,4.976,30.328,30.678,7.746,ink);
  B(23.497,.125,4.864,23.675,1.783,7.742,sepia);
  B(24.254,18.801,4.941,33.149,19.021,7.735,interior);
  slab(bakeryCap,7.741,8.006,dapple,new M(0xd9d2c6,.0213),interior);
  rim(bakeryCap,8.034,8.173,.142,soffit);
  rim(bakeryCap,8.16,8.211,.183,zinc);
}
function steelBand(a,b,z,h){
  const n=Math.max(1,Math.round((b-a)/1.325));
  B(a,.016,z,b,.279,h,band);
  for(let i=0;i<n;i++){
    const l=div(i,n,a,b),r=div(i+1,n,a,b);
    const inset=.041+(i+1)%3*.0017;
    B(l+.004,-inset,z+.004,r-.004,.043,h-.004,i%4===2?steel:stainless);
    B(l+.005,-inset-.003,z+.01,l+.013,.002,h-.009,chrome);
    B(l+.016,-inset-.003,z+.004,r-.004,.011,z+.015,steel);
  }
}
function tastingRoom(){
  // t=17.4–18.2 door returns and 15.35–18.88 raised letters from the laser strip.
  const t=3.611;
  steelBand(10.366,33.762,t,5.208);
  B(10.359,-.062,5.189,33.762,.127,5.243,band);
  const bays=[[10.68,12.956,2],[13.053,16.41,2],[17.051,18.494,0],
    [19.488,21.341,1],[22.548,24.332,1],[25.613,27.427,1],
    [28.55,29.762,0],[30.578,32.651,1]];
  let pos=10.366;
  for(const [i,[a,b,n]] of bays.entries()){
    steelBand(pos,a,.152,t+.008);
    if(n){
      B(a,.05,.079,b,.242,.504,band);
      steelBand(a,b,.119,.487);
      sideGlazing(a,b,.017,.461,t,onyx,n,0,antiglare);
      B(a,-.017,.444,b,.117,.505,black);
      if(i===1){
        const points=[[.41,2.514],[.981,1.851],[1.631,2.816],[2.301,1.846],
          [2.907,2.518],[2.907,1.013],[.41,1.013],[.41,2.514]];
        tube(points.map(([x,z])=>v(x+a,.282,z)),.03,enamelled,9);
        tube(points.map(([x,z])=>v(x+a,.265,z)),.0235,neon,9);
        tube(points.map(([x,z])=>v(x+a,.243,z)),.012,core,7);
        emitter(v(a+2.37,.729,1.812),1.243,3.032,0xff4118);
        for(const x of [a+.41,a+2.907])rodZ(x,.28,.949,3.611,.008,lead,5);
      }
    }else{
      const main=i===2,y=main?.179:.051;
      fittedDoor(a+.026,b-.026,y,.238,2.803,black,antiglare,false);
      sideGlazing(a+.018,b-.018,y,2.796,t,black,1,0,antiglare);
      if(main){
        frame(a-.039,b+.039,-.069,.186,3.66,.047,.362,copper);
        B(a+.087,y+.046,1.324,a+.214,y+.066,2.048,paper);
        for(let j=0;j<4;j++)B(a+.098,y+.04,1.352+j*.164,a+.206,y+.054,1.473+j*.164,[copper,steel,ink,gilt][j]);
        B(b-.573,y+.046,1.806,b-.229,y+.065,2.03,paper);
        B(b-.561,y+.039,1.816,b-.238,y+.059,1.941,ink);
        text('OPEN',b-.403,y+.031,1.883,.216,.055,cream);
        rod(v(b-.393,y+.058,1.696),v(b-.393,y+.032,1.696),.087,champagne,16);
        B(b-.519,y+.037,1.352,b-.278,y+.061,1.549,paper);
        for(let j=0;j<3;j++)B(b-.507,y+.032,1.364+.057*j,b-.297,y+.043,1.403+.057*j,[steel,band,copper][j]);
        B(a+.14,y+.152,.212,b-.156,1.354,.222,onyx);
        for(let j=0;j<16;j++)B(a+.155,.361+j*.062,.221,b-.171,.378+j*.062,.227,ink);
      }else B(a-.025,-.011,.163,b+.031,.237,.236,zinc);
    }
    pos=b;
  }
  steelBand(pos,33.762,.146,t+.004);
  for(const [x,z,w,h,m,k]of [[17.069,4.447,3.773,.634,copper,.168],[17.069,4.447,3.773,.634,neon,.119]]){
    for(let j=0;j<(m===copper?2:1);j++)
      lowercase('SaladKing',x,m===copper?-.068-j*.041:-.15,z,w,h,m,k,.034);
  }
  B(18.644,-.105,1.079,19.334,.013,2.419,band);
  B(18.681,-.113,1.251,19.298,-.098,2.379,ink);
  for(let j=0;j<14;j++){
    const z=2.335-j*.076;
    B(18.747,-.12,z,19.127+.013*(j%6),-.105,z+.009,j%5===0?cream:ash);
    B(19.18,-.121,z,19.239,-.104,z+.011,ash);
  }
  lowercase('Salad King',18.992,-.13,1.164,.553,.079,neon,.093,.025);
  // Separate box hanging over the take-out window, behind the municipal tree.
  for(const z of [3.816,4.507])rod(v(31.166,-.014,z),v(31.166,-.72,z),.023,band,8);
  B(31.063,-.807,3.713,31.279,-.338,4.604,onyx);
  for(const sign of [-1,1]){
    const point=(t,z)=>v(31.163+sign*.123,t,z);
    tube([[-.79,4.42],[-.698,4.294],[-.578,4.482],[-.463,4.299],[-.371,4.427],[-.371,4.176],
      [-.79,4.176],[-.79,4.42]].map(p=>point(...p)),.014,neon);
    for(let i=0;i<3;i++)rod(point(-.755,4.081-i*.131),point(-.41,4.081-i*.131),.011,cream,5);
  }
  B(10.348,.249,.156,33.811,4.618,.211,shale);
  B(10.36,4.498,.143,33.776,4.677,4.276,interior);
  B(10.372,.166,3.719,33.773,4.539,4.192,ink);
  // This exposed pipe runs above the transoms. It turns away over
  // the entrance. Keep the striped work behind it visible through glass.
  tube([v(10.45,.741,3.187),v(16.856,.741,3.187),v(17.221,.86,3.194),
    v(18.726,.86,3.194),v(19.102,.741,3.187),v(32.661,.741,3.187)],.093,enamelled,10);
  for(const u of [10.682,12.691,14.959,16.633,19.428,21.686,24.118,26.873,29.147,31.882]){
    rod(v(u,.741,3.189),v(u+.049,.741,3.189),.105,steel,10);
    rodZ(u+.021,.741,3.234,3.758,.012,steel,6);
  }
  for(const k of [.909,2.146,2.801])B(10.531,4.365,k,16.919,4.568,k+.111,copper);
  B(19.181,3.926,1.103,27.922,4.378,3.06,ink);
  for(let j=0;j<4;j++){
    const t=1.406+j*.474;
    B(19.197,3.891,t,27.907,4.206,t+.094,sepia);
    B(19.238,3.898,t-.017,27.854,3.933,t+.009,champagne);
    if(j===3)continue;
    for(let i=0;i<22;i++){
      const x=19.449+i*.382;
      B(x,3.918,t+.089,x+.089,4.018,t+.251+.024*((j*3+i*4)%5),[copper,champagne,brass,steel,shale][(3*i+j)%5]);
    }
  }
  B(10.454,1.762,.209,16.77,2.218,1.214,walnut);
  B(10.447,1.67,1.214,16.849,2.312,1.265,sepia);
  B(10.516,1.679,1.268,16.782,1.717,1.669,clear);
  for(let i=0;i<5;i++){
    const u=13.15+4.25*i;
    for(const d of [-.53,.53]){
      const p=v(u+d,1.735,3.694),e=v(u+d+.228,1.645,2.81+i%2*.28);
      rod(p,e,.009,black,5);
      rod(e.sub(Z.scale(.154)),e,.172,brass,12,.056);
      rod(e.sub(Z.scale(.179)),e.sub(Z.scale(.149)),.159,i%2?champagne:paleLight,12);
    }
    if(i===1){emitter(v(u+.351,2.46,2.841),2.724,5.765,0xffa552);continue;}
    B(u-.601,3.683,.193,u+.593,4.362,.726,sepia);
    B(u-.649,3.626,.705,u+.656,4.397,.813,walnut);
    B(u-.635,4.188,.738,u+.679,4.457,1.652,interior);
    B(u-.576,2.778,.908,u+.59,3.57,.979,maple);
    rodZ(u,3.174,.211,.934,.068,lead,8);
  }
}
function service(){
  // Back of 2 McCaul at the lane. The walls return at both jambs.
  // Slim brick side returns, kept open into the recessed red-tile passage.
  B(31.797,33.649,.114,edge,33.753,3.297,kiln);
  B(31.831,35.538,.114,edge,35.777,3.333,kiln);
  B(31.856,33.75,3.178,edge,35.697,4.16,kiln);
  B(31.844,33.718,.109,32.031,35.581,3.172,ink);
  place(v(32.038,0),Y,()=>{
    frame(33.958,35.39,0,.189,2.759,.072,.109,black);
    B(34.018,.038,.189,35.332,.081,2.734,band);
    rodZ(35.18,-.063,1.041,1.345,.018,alloy,8);
    B(35.129,-.075,.979,35.237,.045,1.053,alloy);
    B(35.134,-.072,1.324,35.237,.054,1.369,alloy);
    for(let i=1;i<=6;i++)B(33.751,-1.518+i*.221,.202,35.54,-1.513+i*.221,.206,soffit);
    B(35.415,-1.17,1.272,35.588,-1.093,1.363,zinc);
  });
}
function laneWall(){
  const w=edge-22.404;
  B(.008,0,.091,w,.329,4.128,kiln);
  // Color field on the wired wall records the area and palette of the
  // painting. The artist's line work has not been copied into the model.
  const paints=[0x23559d,0xf1bb28,0x30a3bd,0xe7dd73,0xd77b2b,0x526c91,0xf3e545,0x2789a4]
    .map(c=>new M(c,.0216));
  B(1.009,-.015,1.028,10.335,.013,3.782,ink);
  const diamonds=[[.939,3.698,2.91,1.103,0],[1.201,3.193,2.747,1.176,1],
    [1.389,1.792,3.419,.927,2],[2.809,1.684,4.398,3.156,1],
    [2.887,1.793,4.454,3.688,0],[3.472,3.153,5.102,.993,6],
    [4.652,1.041,5.68,3.927,2],[4.946,3.072,5.875,4.187,1],
    [5.253,3.722,6.748,1.072,4],[5.736,1.107,6.883,3.078,6],
    [6.694,3.111,7.886,.979,0],[7.314,2.171,8.247,3.243,1],
    [7.993,3.04,9.365,1.468,2],[8.451,2.929,9.667,3.494,3],
    [8.961,1.315,10.061,2.284,1],[9.708,2.981,10.284,1.336,2]];
  for(const [i,[x,z,a,b,k]] of diamonds.entries()){
    const v0=v(x,-.021-i*.002,z),v1=v(a,v0.y,b),p=v0.add(v1).scale(.5);
    const r=v(.237,0,.167*Math.sign(z-b));
    const right=z>b?p.add(r):p.sub(r),left=z>b?p.sub(r):p.add(r);
    tri(v0,left,v1,paints[k]);tri(v0,v1,right,paints[(k+i+3)%8]);
  }
  B(.807,-.176,4.034,1.219,.037,4.905,band);
  B(.851,-.193,4.096,1.189,-.16,4.834,zinc);
  tube([v(.929,-.079,4.892),v(.906,-.073,5.081),v(1.029,-.068,5.152),
    v(1.178,-.059,5.059),v(1.194,-.059,4.803)],.028,lead,8);
  tube([v(1.173,-.037,4.433),v(3.814,-.049,4.402),v(6.615,-.047,4.384),
    v(10.767,-.042,4.431),v(10.874,-.049,4.29),v(10.871,-.05,.214)],.034,black,8);
  for(let i=0;i<9;i++)B(1.64+i*1.081,-.091,4.368,1.669+i*1.081,.025,4.468,lead);
  B(8.467,-.189,7.566,8.677,.042,7.776,copper);
  rod(v(8.556,-.181,7.665),v(8.556,-.222,7.641),.061,brass,9);
}
export function eastJoint(){
  clerestory();
  B(21.526,-.986,.142,21.819,11.1,4.159,kiln);
  B(21.777,10.805,.126,32.802,11.11,4.129,kiln);
  B(22.58,11.01,.121,27.596,35.711,4.385,ink);
  B(27.438,11.05,4.193,33.416,35.666,4.866,soffit);
  place(v(edge,0),Y,tastingRoom);
  place(v(edge,back),X.scale(-1),laneWall);
  service();
}
