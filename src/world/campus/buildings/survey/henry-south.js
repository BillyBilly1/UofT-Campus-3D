// Municipal lot IDs and local, measured roof sections. See docs/utsg-west.md.
import {B,V,M,group,turn,line,quad,stroke,red} from '../robarts/sussex-detail.js';
import {ivory,iron,zinc,sill,stone,entry,flue,guard,downlight,sign} from '../robarts/huron-detail.js';
import {houseWall as wall,meter,sash,drip,pipe,segment,triangle,hip,grey,tar,sheet,vent,treads,pilaster,fir} from '../quad/west/fabric.js';
import {linedGable} from '../quad/west/george-houses.js';
import {westPorches} from '../../../../simulation/campus/quad-west.js';

const caps=[
 [141197,9.91,560.92,581.7,-492.57,-480.71],[141193,9.1,557.96,583.53,-505.38,-493.59],
 [141196,7.99,560.34,581.04,-518.02,-506.45],[141098,5.92,604.33,625.59,-452.05,-445.52],
 [140861,4.03,625.47,628.15,-451.9,-445.65],[141195,8.95,507.42,534.7,-533.39,-504.16],
 [141203,10.4,505.79,529.99,-503.65,-490.21],[141200,11.24,505.47,527.43,-487.62,-474.96],
 [140998,9.83,507.72,526.11,-472.86,-459.26],[141066,5.31,506.07,531.83,-458,-451.03],
 [141703,7.55,518.48,535.06,-450.85,-445.36]
];
export const henrySouthLots=new Set(caps.map(c=>c[0]));
export function henrySouthRoof(a,b,c,z){
  return caps.some(([,h,l,r,t,u])=>Math.abs(z-h)<.002&&[a,b,c].every(p=>p.x>=l&&p.x<=r&&p.y>=t&&p.y<=u));
}
const clay=red(0x9e5039),ox=red(0x77372e),ochre=red(0xb58960),rust=red(0x864236);
const cream=new M(0xd3c4ac,.0216),truffle=new M(0x453738,.0218),shell=new M(0xe4e1d5,.0214);
const brickTile=new M(0x9c4639,grey.g),sand=new M(0x776154,grey.g),dusk=new M(0x35353c,grey.g);
const pair=[-1,1];
const door=(x,z=.184,m=iron)=>entry(x,1.158,z,z+2.661,{wood:true,split:z+2.195,trim:m,depth:.279,rise:.166});
const pane=(x,z,w=1.275,h=1.923,m=ivory,n=1)=>sash(x,w,z,h,n,m,{grid:3,drape:n===1?'parted':'slat',rise:.091});

// Rear and side elevations follow each break in the roof plan. No street
// face or roof is generated here, including where two kitchens meet.
function returns(a,b,front,back,z,m,slots,rear,blind=0,attached=false){
  const d=back-front;
  for(const k of pair)if(k!==blind)turn(k<0?a:b,front,k<0?3:1,()=>{
    const l=k<0?-d:0,r=l+d,holes=[];
    for(const u of slots)for(const h of [1.274,4.615,7.753])
      if(h+1.787<z)holes.push(sash(k*u,1.045,h,1.641,1,ivory,{grid:3,room:1.06}));
    wall(l,r,.048,z,m,holes,379);
    drip(l,r,0,z-.18,.103,.118,sill);
    pipe(k*(d-.191),0,.185,z-.114);
  });
  turn(0,back,2,()=>{
    const holes=[];
    for(const [i,x] of rear.entries()){
      if(!attached)holes.push(i===0?door(-x):pane(-x,1.246,1.244,1.676));
      if(z>6.354)holes.push(pane(-x,4.36,1.145,1.672));
      if(z>9.384)holes.push(pane(-x,7.594,1.141,1.431));
    }
    wall(-b,-a,.041,z,m,holes,371);
    drip(-b,-a,0,z-.211,.154,.115,stone);
  });
}
function felt(a,b,f,t,z,m=tar){
  sheet(a-.058,b+.058,f-.054,t+.08,z,m,2.29);
  for(const x of [a,b])B(x-.073,f,z-.103,x+.073,t+.099,z+.137,zinc);
  vent(a+.673,t-.864,z,.363,.131);
}

// Sawn verge, attic opening and real glazing cut through the gable.
function cross(x,y,back,z,top,w,m,tile,trim,n=1){
  const h=top-z,r=w*.198,t=z+h*.604;
  for(const k of pair){
    const a=new V(x+k*r,y,z),b=new V(x+k*w*.5,y,z),c=new V(x+k*r,y,t);
    if(k>0)quad(a,b,c,c,m);else quad(b,a,c,c,m);
    stroke(x+k*(w*.5+.124),y-.291,z-.061,x,top,.127,trim,.118);
    for(let j=1;j<9;j++){
      const u=x+k*j*w*.053,v=top-j*h*.106;
      B(u-.038,y-.283,v-.231,u+.038,y-.05,v-.035,trim);
    }
  }
  wall(x-r,x+r,z,t,m,[sash(x,r*1.496,z+.146,t-z-.235,n,trim,{grid:3,room:.967})],774,y);
  triangle(x,y,t,r,h*.396,m);
  linedGable(x,y-.314,back,z,top,w+.24,tile,trim);
  turn(x,back,2,()=>triangle(0,0,z,w*.5+.12,h,m));
  B(x-.046,y-.328,top-.618,x+.046,y-.241,top+.145,trim);
}
function canted(x,y,w,z,m,frame){
  const p=[[x-w*.5,0],[x-w*.283,y],[x+w*.283,y],[x+w*.5,0]];
  for(let j=0;j<3;j++)segment(...p[j],...p[j+1],l=>{
    const holes=[];
    for(const h of [1.614,4.998])holes.push(pane(l/2,l>1.8?h:h+.04,l*.708,1.919,frame,l>1.8?2:1));
    holes.push(sash(l/2,l*.645,.343,.606,1,iron,{room:.749}));
    wall(0,l,.047,z,m,holes,71+j);
    for(const v of [1.159,3.835,4.011,z-.243])drip(-.016,l+.018,0,v,.145,.115,v<2?stone:frame);
  });
  B(x-w*.501,y-.123,z-.113,x+w*.501,.026,z+.029,frame);
}
function nameplate(x,y,z,label){
  B(x-.216,y-.08,z-.065,x+.216,y+.014,z+.195,iron);
  sign(label,x,y-.092,z,.313,.142,ivory);
}

function henry(){
  group('亨利街 64–66 号 · twin canted bays');
  turn(580.55,-492.5,1,()=>{
    const h=7.633;
    for(const [x,m,frame] of [[2.033,clay,ivory],[9.693,rust,truffle]]){
      canted(x,-1.094,3.818,h,m,frame);
      cross(x,-1.094,3.73,h,10.636,3.873,m,dusk,frame);
    }
    wall(3.942,7.784,.049,h,rust,[door(4.942,1.094,fir),door(6.772,1.094,truffle),pane(4.954,5.033),pane(6.779,5.033)],649);
    for(const x of [.067,11.66])B(x-.086,-.023,.049,x+.086,.242,h,clay);
    B(3.984,-1.099,.052,7.717,.003,1.018,stone);
    treads(westPorches.henry64,iron,stone);
    for(const x of [4.106,5.865,7.605])pilaster(x,-1.035,1.091,4.028,.119,ivory);
    hip(3.839,7.862,-1.324,.13,4.048,4.614,4.55,7.14,-.403,-.365,dusk);
    nameplate(4.161,-.011,2.791,'64');nameplate(7.544,-.011,2.79,'66');
    returns(0,11.749,0,8.173,h,rust,[2.14,5.79],[]);
    hip(-.117,11.869,-.169,8.244,h,10.352,1.846,9.821,3.724,3.724,dusk);
    returns(1.263,10.624,8.17,16.51,6.913,rust,[2.036,5.771],[2.451,4.619,9.237]);
    felt(1.263,5.821,8.17,16.51,6.938);felt(5.892,10.624,8.17,16.51,6.941,zinc);
    returns(5.791,7.796,16.49,19.593,3.21,clay,[1.56],[6.796]);felt(5.791,7.796,16.49,19.593,3.23);
    flue(1.106,4.41,8.16,10.84,rust);
  });

  group('亨利街 60–62 号 · covered gallery');
  turn(580.74,-505.29,1,()=>{
    wall(0,5.84,.038,7.38,rust,[door(1.54,.915),pane(3.913,1.534,2.291,2.057,ivory,3),pane(1.462,4.812),pane(3.985,4.812,1.783,1.979,ivory,2)],60);
    wall(5.84,11.59,.038,7.38,ox,[door(10.08,.915),pane(7.716,1.534,2.286,2.06,fir,3),pane(10.083,4.812),pane(7.678,4.812,1.746,1.973,fir,2)],62);
    B(.281,-2.561,.051,11.34,.016,.821,ox);
    for(let i=0;i<6;i++)B(2.771+i*1.014,-2.612,.207,3.599+i*1.014,-2.548,.629,iron);
    treads(westPorches.henry60,iron,stone);
    for(const x of [.386,2.563,5.836,9.011,11.239])pilaster(x,-2.503,.909,3.884,.156,cream);
    guard(2.52,9.062,-2.527,.92,.913,iron);
    for(const x of [.375,11.206])B(x-.077,-2.545,.068,x+.077,-.011,.916,rust);
    B(.245,-2.777,3.783,11.376,.079,4.048,cream);
    hip(.18,11.45,-2.836,.257,4.023,4.729,1.191,10.31,-.11,-.065,dusk);
    nameplate(2.377,-.019,2.136,'60');nameplate(9.242,-.017,2.241,'62');
    for(const x of [1.54,10.08])downlight(x,-1.21,3.74,2.136,1.479);
    returns(0,11.59,0,8.217,7.38,rust,[1.998,6.311],[]);
    hip(-.11,11.699,-.181,8.291,7.38,10.247,1.427,10.231,3.926,3.926,grey);
    cross(5.836,0,4.025,7.38,10.402,4.268,rust,grey,ivory,2);
    returns(1.128,10.545,8.21,16.873,6.92,rust,[2.414,5.829],[]);
    felt(1.128,10.545,8.21,16.873,6.962,zinc);
    returns(1.14,5.782,16.866,20.471,5.922,ox,[1.737],[2.498,4.428]);
    felt(1.14,5.782,16.866,20.471,5.951);
    returns(5.787,8.899,16.874,22.717,3.201,rust,[1.434,4.398],[7.472]);
    felt(5.787,8.899,16.874,22.717,3.242);
    flue(10.953,4.172,7.645,10.196,rust);
  });

  group('亨利街 56–58 号 · single ridge dormer');
  turn(580.95,-517.91,1,()=>{
    const h=7.231;
    wall(0,5.753,.044,h,clay,[door(4.785,.808,truffle),pane(1.994,1.307,2.392,2.183,ivory,3),pane(1.935,4.591,1.891,2.062,ivory,2),pane(4.813,4.603)],56);
    wall(5.753,11.335,.044,h,rust,[door(6.692,.808),pane(9.41,1.38,2.24,2.101,truffle,2),pane(9.426,4.619,1.624,2.006,truffle,2),pane(6.661,4.581)],58);
    B(3.762,-1.129,.052,7.728,.019,.715,stone);
    treads(westPorches.henry56,iron,stone);
    for(const x of [3.826,5.754,7.616])pilaster(x,-1.05,.802,3.652,.123,truffle);
    hip(3.536,7.988,-1.39,.119,3.714,4.286,4.058,7.471,-.468,-.455,sand);
    nameplate(4.019,-.022,2.26,'56');nameplate(7.47,-.022,2.288,'58');
    meter(.739,0,1.064);meter(10.977,0,1.628);
    for(const z of [3.867,6.969])drip(0,11.335,0,z,.149,.119,z<5?ochre:cream);
    for(const x of [.185,11.136])pipe(x,0,.177,7.176);
    returns(0,11.335,0,8.239,h,clay,[2.438,5.783],[]);
    hip(-.158,11.493,-.166,8.426,h,9.844,1.527,9.796,3.955,3.955,grey);
    cross(5.721,0,4.121,h,10.106,4.104,clay,grey,cream,2);
    returns(1.112,10.241,8.235,16.971,6.682,rust,[2.573,5.961],[2.529,4.218,7.163,9.115]);
    felt(1.112,5.633,8.235,16.971,6.729,zinc);felt(5.682,10.241,8.235,16.971,6.715);
    returns(1.134,8.294,16.966,20.431,3.331,rust,[1.699],[2.291,4.536,6.969]);
    felt(1.134,8.294,16.966,20.431,3.348);
  });
}

function henryOdd(){
  // The small lot on the east is only the last 2.5 m of the building.
  group('亨利街 67 号 · pale hip, kitchen and one-storey tail');
  turn(604.39,-445.67,3,()=>{
    wall(0,2.526,.051,7.823,rust,[door(1.288,.196,fir),pane(1.234,4.892,1.228,2.02,ivory)],67,1.298);
    turn(0,1.298,0,()=>canted(4.421,-1.298,3.785,7.823,rust,ivory));
    // The bay lies on the survey's west limit. The rest of the facade
    // is inset 1.3 m from this limit.
    returns(0,6.303,1.29,10.435,7.823,rust,[2.097,4.42,7.017],[]);
    hip(-.143,6.444,1.123,10.56,7.823,10.682,2.101,4.476,4.529,7.631,shell);
    cross(4.415,.006,5.49,7.823,10.875,3.787,rust,shell,ivory);
    cross(1.228,1.29,4.44,7.823,9.666,2.422,rust,shell,ivory);
    returns(0,5.802,10.431,21.129,8.397,ox,[1.997,4.093,7.819],[1.327,4.522],0,true);
    felt(0,5.802,10.431,21.129,8.436,shell);
    vent(3.521,18.184,8.435,.291);
    returns(.044,6.146,21.119,23.627,3.953,ochre,[],[1.339,3.191,4.933]);
    felt(.044,6.146,21.119,23.627,4.016,grey);
    pipe(.131,1.29,.178,7.701,ivory);
    B(.136,.823,3.136,2.348,1.379,3.347,fir);
    nameplate(2.117,1.278,1.815,'67');
  });
}

function beverleyNorth(){
  group('贝弗利街 243 号 · red roof and stepped service range');
  turn(506.23,-451.213,3,()=>{
    wall(0,6.398,.057,9.289,ox,[
      door(1.238,.184,truffle),pane(3.256,1.171,1.206,2.364),pane(5.125,1.171,1.206,2.364),
      pane(1.213,4.464),pane(3.261,4.464),pane(5.167,4.464),
      pane(1.231,7.317,1.072,1.425),pane(3.271,7.317,1.072,1.425),pane(5.146,7.317,1.072,1.425)
    ],243,.428);
    drip(2.097,6.427,.428,.637,.178,.128,ochre);
    for(const t of [3.788,6.977,8.984])drip(-.06,6.431,.428,t,.187,.128,t>8?cream:ochre);
    returns(0,6.397,.413,14.282,9.293,ox,[2.45,5.23,9.483,11.589],[]);
    hip(-.108,6.487,.241,14.399,9.293,11.84,.721,5.775,2.641,10.156,brickTile,brickTile,ox);
    flue(5.624,6.471,10.13,12.174,ox);
    for(const x of [.27,2.173])pilaster(x,.046,.179,3.489,.181,cream);
    B(.119,-.137,3.461,2.357,.545,3.682,cream);
    B(.016,-.23,.064,2.447,.48,.177,stone);
    nameplate(2.148,.412,1.91,'243');
    returns(.407,6.313,14.281,18.977,8.745,rust,[1.382,3.332],[1.684,4.783]);
    felt(.407,6.313,14.281,18.977,8.769,zinc);
    returns(1.188,6.393,18.965,25.481,7.318,rust,[1.948,4.533],[2.343,4.855]);
    hip(1.07,6.542,18.933,25.637,7.318,8.329,1.639,5.934,19.655,24.909,brickTile);
  });

  group('贝弗利街北后巷 · service entrance and parapet');
  turn(518.541,-450.758,0,()=>{
    const h=7.951;
    // Leaving the west end open to the adjoining parking area is
    // incorrect. The LiDAR returns continue all the way down this wall.
    turn(0,0,3,()=>{
      wall(-5.28,0,.039,h,stone,[entry(-1.278,1.319,.178,2.846,{trim:iron}),
        sash(-3.496,1.945,1.149,1.687,2,iron),sash(-2.685,3.868,4.528,2.542,4,iron)],703);
      drip(-5.394,.113,0,3.345,.673,.135,zinc);
    });
    turn(16.421,0,1,()=>wall(0,5.284,.047,h,stone,[door(2.738)],704));
    wall(0,16.421,.052,h,stone,[],705);
    turn(0,5.281,2,()=>wall(-16.421,0,.041,h,stone,[],706));
    sheet(-.033,16.507,-.015,5.353,h+.079,shell,3.34,sill);
    for(const y of [0,5.258])B(-.055,y-.115,h-.117,16.496,y+.115,h+.299,sill);
    for(const x of [.057,16.382])B(x-.107,0,h-.103,x+.107,5.267,h+.299,sill);
    B(13.541,2.189,h+.062,15.968,4.918,h+.287,zinc);
    for(let i=0;i<12;i++)B(13.64,2.282+i*.211,h+.282,15.855,2.366+i*.211,h+.366,iron);
  });

  group('贝弗利街 239–241 号 · four dormers');
  turn(507.769,-459.313,3,()=>{
    const h=7.779;
    wall(0,6.734,.038,h,rust,[door(5.618,.186,fir),pane(1.745,1.252,1.723,2.147,ivory,2),pane(3.794,1.252),
      pane(1.604,4.814,1.605,1.994,ivory,2),pane(3.749,4.814),pane(5.693,4.814)],241);
    wall(6.734,13.504,.038,h,ox,[door(7.848,.186,truffle),pane(9.773,1.272),pane(11.921,1.272,1.764,2.13,ivory,2),
      pane(7.831,4.847),pane(9.76,4.847),pane(11.917,4.847,1.725,1.979,ivory,2)],239);
    for(const x of [0,13.504]){
      B(x-.049,0,.059,x+.049,2.578,h,rust);
      const a=new V(x,-.142,h),b=new V(x,2.568,h),c=new V(x,2.568,10.373);
      if(!x)quad(b,a,c,c,rust);else quad(a,b,c,c,rust);
    }
    returns(0,13.504,2.563,14.259,10.36,rust,[1.76,4.694,9.244],[1.576,3.217,10.926,12.451]);
    // High end and party walls support the almost flat black roof.
    // The four tan dormers rise through its west mansard.
    felt(0,13.504,2.545,14.261,10.378);
    quad(new V(0,-.142,h),new V(13.504,-.142,h),new V(13.504,2.563,10.373),new V(0,2.563,10.373),sand);
    for(const x of [1.627,4.937,8.229,11.663]) {
      wall(x-1.077,x+1.077,h,9.192,rust,[sash(x,1.468,7.893,1.128,2,cream,{grid:2})],241);
      for(const u of [x-1.067,x+1.067])B(u-.067,0,h,u+.067,1.723,9.218,rust);
      triangle(x,0,9.192,1.111,1.479,cream);
      linedGable(x,-.233,2.698,9.192,10.671,2.485,sand,truffle);
      B(x-.115,-.054,9.31,x+.115,.029,9.967,truffle);
    }
    for(const x of [.124,13.364])flue(x,8.247,10.137,11.243,rust);
    for(const x of [5.618,7.848]){
      B(x-.971,-.645,3.137,x+.971,.054,3.32,cream);
      for(const k of pair)pilaster(x+k*.83,-.137,.173,3.184,.16,cream);
    }
    drip(0,4.694,0,.669,.152,.141,stone);drip(8.763,13.504,0,.669,.152,.141,stone);
    for(const z of [3.953,7.522])drip(0,13.504,0,z,.252,.14,cream);
    for(const x of [5.488,8.104]){
      B(x-.472,6.684,10.374,x+.472,7.517,10.554,zinc);
      B(x-.406,6.768,10.546,x+.406,7.473,10.646,grey);
    }
    returns(4.175,9.807,14.248,18.29,9.785,ox,[2.139],[5.658,8.326]);
    felt(4.175,9.807,14.248,18.29,9.856);
  });
}

function beverleyPairs(){
  group('贝弗利街 235–237 号 · sandstone hip and south oriel');
  turn(505.563,-475.102,3,()=>{
    const z=8.164;
    // Two high projecting gables flank the deep, shared entrance.
    turn(0,2.844,0,()=>{
      canted(2.199,-2.805,4.276,z,ochre,cream);
      canted(10.264,-2.805,4.181,z,clay,truffle);
      wall(4.337,8.174,.05,z,rust,[door(5.326,.188,truffle),door(7.184,.188,fir),pane(5.317,4.879),pane(7.182,4.879)],235);
    });
    returns(.065,12.353,2.835,16.656,z,rust,[1.913,4.427,9.392,11.781],[1.246,3.186]);
    hip(-.11,12.561,2.657,16.763,z,11.784,1.997,10.463,8.18,13.201,sand,sand,zinc);
    cross(2.202,.043,8.348,z,11.62,4.269,ochre,sand,cream,2);
    cross(10.262,.043,8.348,z,11.626,4.191,clay,sand,truffle,2);
    B(4.245,.048,.056,8.23,2.891,.18,sill);
    B(4.258,.063,3.757,8.223,2.892,3.916,cream);
    for(const x of [4.553,6.26,7.874])pilaster(x,.356,.18,3.746,.163,cream);
    guard(4.509,7.92,.175,3.922,.795,iron);
    for(const [x,n] of [[4.581,'237'],[7.916,'235']])nameplate(x,.259,1.856,n);
    // The south end has a separate lower hip set diagonally back from
    // the north side of the building, abutting the flat north kitchen.
    returns(1.353,7.982,16.635,21.753,7.191,rust,[1.62,3.598],[2.849,5.307,6.912]);
    felt(1.353,7.982,16.635,21.753,7.234,zinc);
    returns(8.001,12.379,16.638,21.702,8.027,clay,[1.594,3.574],[9.227,11.119],-1);
    hip(7.9,12.461,16.35,21.856,8.027,10.419,9.946,10.442,16.671,19.688,sand);
    flue(11.788,7.071,8.133,11.284,rust);
  });

  group('贝弗利街 231–233 号 · split slate and umber ridges');
  turn(506.226,-490.249,3,()=>{
    const h=7.712;
    wall(0,6.516,.038,h,rust,[
      door(5.314,.191,iron),pane(1.297,1.187),pane(3.167,1.187),
      pane(1.337,4.597),pane(3.157,4.597),pane(5.313,4.597)
    ],233);
    {
      wall(6.516,8.654,.044,h,clay,[door(7.597,.192,truffle),pane(7.592,4.834)],231);
      canted(10.742,-.39,4.174,h,clay,ivory);
      drip(0,4.41,0,.774,.165,.132,ochre);
      for(const z of [3.822,7.426])drip(0,8.664,0,z,.164,.143,ochre);
      for(const x of [.163,6.463,8.527])pipe(x,0,.166,h-.076);
    }
    returns(0,12.835,0,14.826,h,rust,[1.581,4.478,8.489,12.429],[]);
    hip(-.119,6.472,-.146,14.959,h,10.514,1.062,5.475,3.832,11.475,dusk,dusk);
    hip(6.472,12.963,-.122,14.923,h,10.606,7.523,11.598,3.897,12.23,sand,sand);
    cross(2.316,0,4.368,h,10.727,4.142,rust,dusk,cream,2);
    cross(10.735,-.383,4.349,h,10.747,4.215,clay,sand,ivory,2);
    B(4.233,-.856,3.209,8.564,.173,3.438,fir);
    for(const x of [4.46,6.435,8.363])pilaster(x,-.661,.117,3.259,.141,fir);
    for(const [x,name] of [[5.339,'233'],[7.537,'231']])nameplate(x,-.871,3.253,name);
    returns(1.537,6.381,14.814,23.524,6.983,rust,[2.818,6.671],[2.678,5.168]);
    felt(1.537,6.381,14.814,23.524,7.034);
    returns(6.408,11.621,14.815,23.704,6.553,clay,[2.041,4.402,7.012],[7.684,10.166],-1);
    felt(6.408,11.621,14.815,23.704,6.607,grey);
    flue(12.234,7.197,8.197,10.599,clay);
  });
}

function terrace(){
  group('贝弗利街 221–229 号 · five attached houses');
  turn(507.492,-504.249,3,()=>{
    // 229 is set back slightly. The back of the short pitched roof over
    // the west rooms meets five separate membranes and their firewalls.
    const h=7.149;
    wall(0,5.978,.044,h,ox,[
      door(1.211,.189,fir),pane(3.781,1.107,2.555,2.159,ivory,3),
      pane(1.261,4.475),pane(3.239,4.475),pane(4.898,4.475)
    ],229,.567);
    B(5.822,.019,.056,6.051,.671,h,ox);
    wall(5.978,11.735,.046,h,rust,[
      door(10.595,.187),pane(7.219,1.146),pane(8.96,1.146),
      pane(7.281,4.498),pane(8.934,4.498),pane(10.601,4.498)
    ],227);
    wall(11.735,17.312,.046,h,clay,[
      door(12.864,.184,truffle),pane(15.418,1.117,2.428,2.184,fir,3),
      pane(12.858,4.426),pane(15.478,4.426,2.376,1.966,fir,2)
    ],225);
    wall(17.312,23.016,.046,h,ox,[
      door(21.814,.192,fir),pane(18.414,1.18),pane(20.067,1.18),
      pane(18.461,4.397),pane(20.044,4.397),pane(21.82,4.397)
    ],223);
    wall(23.016,28.861,.046,h,rust,[
      door(24.214,.188,truffle),pane(26.887,1.171,2.392,2.075,cream,2),
      pane(24.187,4.467),pane(26.021,4.467),pane(27.753,4.467)
    ],221);
    for(const [a,b,y,x,n,m,tile,frame] of [
      [0,5.978,.567,1.211,229,ox,dusk,fir],[5.978,11.735,0,10.595,227,rust,grey,truffle],
      [11.735,17.312,0,12.864,225,clay,grey,fir],[17.312,23.016,0,21.814,223,ox,sand,ivory],
      [23.016,28.861,0,24.214,221,rust,sand,truffle]
    ]){
      const mid=(a+b)/2;
      drip(a,x-.869,y,.629,.174,.123,ochre);drip(x+.869,b,y,.629,.174,.123,ochre);
      for(const z of [3.637,6.69,6.88])drip(a,b,y,z,z<4?.174:.246,z<6?.123:.166,z>6?frame:ochre);
      for(let u=a+.294;u<b-.233;u+=.456)B(u-.069,y-.207,6.478,u+.069,y+.029,6.713,frame);
      B(x-.967,y-.763,3.081,x+.953,y+.048,3.284,frame);
      for(const k of pair){
        const col=x+k*.83;
        pilaster(col,y-.125,.179,3.098,.159,m);
        line(col,y-.181,2.708,col,y-.66,3.079,.053,frame);
      }
      nameplate(x,y-.777,3.108,String(n));
      pipe(a+.115,y,.152,h-.213,zinc);
      // Closed mansard ends, separate dormer sashes and setback flat decks.
      quad(new V(a,y-.184,h),new V(b,y-.184,h),new V(b,4.657,9.683),new V(a,4.657,9.683),tile);
      for(const u of [a,b]) {
        const p=new V(u,y-.184,h),q=new V(u,4.657,h),r=new V(u,4.657,9.683);
        if(u===a)quad(q,p,r,r,m);else quad(p,q,r,r,m);
        line(u,y-.184,h,u,4.657,9.683,.068,zinc);
      }
      wall(mid-1.167,mid+1.167,h,8.92,m,[pane(mid,7.407,1.674,1.289,cream,2)],n,y+.913);
      B(mid-1.243,y+.761,8.87,mid+1.243,3.64,9.055,frame);
      for(const u of [mid-1.11,mid+1.11])B(u-.057,y+.906,h,u+.057,3.54,8.899,m);
      felt(a+.025,b-.025,4.633,14.559,9.683,n===221||n===225?zinc:tar);
    }
    returns(0,28.861,4.653,14.537,9.631,rust,[2.269,5.074,8.016],[6.051,16.723]);
    for(const [x,f] of [[0,.567],[28.861,0]])B(x-.027,f,.069,x+.021,4.681,h,rust);
    returns(.176,4.947,14.514,27.133,6.897,ox,[2.415,6.332,10.014],[1.397,3.708]);
    felt(.176,4.947,14.514,27.133,6.917,zinc);
    returns(7.088,16.182,14.539,24.729,6.321,rust,[2.464,5.781,8.418],[8.191,10.531,12.78,15.013]);
    felt(7.088,11.691,14.539,24.729,6.377);felt(11.758,16.182,14.539,24.729,6.378,zinc);
    returns(18.815,23.479,14.531,23.409,4.073,ox,[2.617,6.472],[20.141,22.28]);
    felt(18.815,23.479,14.531,23.409,4.141,grey);
    returns(23.493,28.106,14.531,24.463,6.77,rust,[2.374,5.343,8.102],[24.617,26.825],-1);
    felt(23.493,28.106,14.531,24.463,6.811);
  });
}
export function henrySouth(){
  henry();henryOdd();beverleyNorth();beverleyPairs();terrace();
}
