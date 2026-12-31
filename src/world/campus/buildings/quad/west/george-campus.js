// West side of St George. Positions are metres in the same frame as the
// survey. See docs/utsg-west.md for the street sequence and roof readings.
import { B, V, M, group, turn, line, quad, panel, stroke, arch, red } from '../../robarts/sussex-detail.js';
import { ivory, stone, zinc, iron, cut, entry, flue, sill, sign, guard, intake, downlight, wall } from '../../robarts/huron-detail.js';
import { sash, cellar, pipe, drip, jack, triangle, hip, vent, grey, tar, sheet, treads, segment, copper, pale, pilaster } from './fabric.js';
import { economicsCourt } from './economics-court.js';
import { linedGable } from './george-houses.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';

const buff = new M(0xd8cdba,.0212), weather = new M(0xa4502c,.39), stripe = new M(0x68331f,.37);
const oxide = new M(0x824024,.36), dark = new M(0x423431,.0218), lead = new M(0x777872,grey.g);
const tile = red(0x9a5549), redBrick = red(0x863d33), russet = red(0x70362e);
const sides = [-1,1];

// South seminar block at 150. Two rows of divided lights, limestone keys
// and a dentil course run along the street and the long southern elevation.
function seminar() {
  function course(length,xs) {
    wall(0,length,.076,9.104,tile,xs.flatMap(x=>[
      cellar(x,1.532,.323,.549),sash(x,1.692,1.553,2.811,2,ivory,{grid:4,depth:.251}),
      sash(x,1.692,5.191,2.526,2,ivory,{grid:4,depth:.226}),
    ]),150);
    for(const x of xs) for(const z of [4.364,7.717]) jack(x,0,z,1.692,redBrick,pale,.286);
    for(const z of [1.123,4.72,8.263,8.443,9.063])drip(-.063,length+.063,0,z,z>8?.193:.127,.093,z===4.72?redBrick:buff);
    for(let x=.071;x<length;x+=.219) B(x-.043,-.146,8.354,x+.057,.023,8.453,pale);
    for(const x of [.276,length-.276])pipe(x,0,.184,8.234);
  }
  turn(440.38,457.17,1,()=>course(9.821,[1.824,4.893,7.993]));
  turn(418.78,457.17,0,()=>course(21.6,[1.878,4.929,7.972,10.901,13.842,16.885,19.732]));
  turn(418.78,467.73,3,()=>course(10.56,[2.19,5.31,8.4]));
  turn(431.74,467.73,2,()=>course(12.96,[1.952,5.097,8.098,11.128]));
  turn(440.38,466.991,2,()=>course(3.71,[1.913]));
  B(431.722,466.89,8.168,436.69,467.734,9.064,tile);
  sheet(418.767,440.394,457.161,466.992,9.059,tar);
  sheet(418.781,431.755,466.972,467.735,9.057,tar);
  B(426.559,459.853,9.055,430.581,463.628,9.824,zinc);
  B(426.451,459.78,9.824,430.691,463.724,10.015,sill);
  turn(430.579,459.852,1,()=>intake(1.903,0,9.109,3.2,.66));
  for(const x of [427.499,429.488])vent(x,461.747,10.008,.243,.436);
  for(const y of [460.61,462.914])B(430.549,y,9.102,433.993,y+.469,9.781,stone);
}

function bridge() {
  const s=westPorches.gluskin;
  for(const [x,y,d,l,r] of [[s.x,s.y,1,-3.353,3.386],[431.74,s.y,3,-1.924,2.623]])turn(x,y,d,()=>{
    const jamb=1.178;
    const frames=[entry(0,2*jamb,s.top,3.803,{trim:iron,depth:.179,count:2,split:3.194})];
    for(const [a,b] of [[l+.088,-jamb-.081],[jamb+.081,r-.088]])frames.push(cut((a+b)/2,b-a,s.top,3.807,{trim:iron,split:3.194}));
    wall(l,r,.105,8.264,zinc,[...frames,cut((l+r)/2,r-l-.122,4.136,8.028,{trim:iron,count:d===1?5:3,split:6.974,room:2.172})],1501);
    drip(l,r,0,3.828,.209,.211,iron);
    drip(l,r,0,8.156,.121,.114,iron);
    if(d===1){
      treads(s,iron,stone);
      B(-.583,-1.189,3.743,.583,-1.154,3.955,iron);
      sign('150',0,-1.194,3.772,.632,.153,ivory);
      B(l+.241,-1.179,3.756,r-.241,.018,3.829,zinc);
      for(const t of [-2.561,2.557]) {
        line(t,-1.121,3.823,t,.2,4.916,.019,zinc);
        downlight(t*.52,-.609,3.753);
      }
    }else{
      for(let i=0;i<4;i++)B(-1.71,-1.594+i*.358,.105,1.76,.041,s.top-.164*(3-i),stone);
    }
  });
  sheet(431.741,436.682,466.982,473.729,8.261,zinc,1.1);
  for(const z of [s.top,4.047])B(431.745,467.091,z-.124,436.585,473.613,z,dark);
}

// Victorian north house. The third-floor loggia is actually recessed.
// Its fascia, turned balusters, fans and brackets leave the sky visible.
// Crowther House. The two openwork porches, the little single dormer and
// the timber-framed room next door are visible in TSA photographs 01/16.
const lace=new M(0xebe3d0,.0218),shadowWood=new M(0xa18d70,.0218);
const oak=new M(0x875737,.0218), doorOak=new M(0x6f3823,.0218);
function spindle(x,y,z,h,r){
  const section=[[0,.79],[.16,.8],[.25,1.48],[.335,1],[.502,.6],[.694,1.01],[.81,1.414],[.884,.862],[1,.761]];
  for(let j=1;j<section.length;j++){
    const [lo,a]=section[j-1],[hi,b]=section[j];
    line(x,y,z+lo*h,x,y,z+hi*h,r*a,lace,7,r*b);
  }
}
function piercedFan(x,y,z,r,h){
  // Radiating spokes between the king post and the two barge boards.
  B(x-r,y,z-.053,x+r,y+.105,z+.036,lace);
  for(const k of sides)stroke(x+k*r,y-.02,z,x,z+h,.077,lace,.14);
  for(let j=-4;j<=4;j++){
    const a=j*.199;
    stroke(x,y+.009,z,x+r*a,z+h*(1-Math.abs(a)),.052,lace,.072);
  }
  line(x,y-.036,z+.036,x,y+.146,z+.036,.102,lace,10);
}
function timberPorch(){
  const p=westPorches.crowther;
  const l=5.779,r=8.998,front=p.front+.137,rear=.774;
  treads(p,iron,stone);
  B(p.a,p.front,.096,p.b,.882,p.top-.15,sill);
  const [,axis,w]=p.flights[0];
  for(const [a,b] of [[p.a,axis-w/2],[axis+w/2,p.b]])guard(a,b,front,p.top,.758,lace,.119);
  for(const u of [l,r]){
    turn(u,front,1,()=>guard(0,rear-front,0,p.top,.758,lace,.117));
    for(const d of [front,rear]){
      B(u-.119,d-.119,p.top,u+.119,d+.119,p.top+.842,lace);
      spindle(u,d,p.top+.818,3.579-p.top-.818,.102);
      for(const z of [p.top+.814,3.511,3.598])
        B(u-.153,d-.153,z-.039,u+.153,d+.153,z+.039,lace);
      B(u-.102,d-.103,3.579,u+.103,d+.103,4.249,lace);
    }
  }
  function fret(span,n){
    arch(span/2,-.058,3.572,span/2-.094,.431,.107,.121,lace,false,22,lace);
    B(-.061,-.084,4.104,span+.061,.081,4.188,lace);
    B(-.063,-.099,4.416,span+.063,.096,4.493,lace);
    for(let j=0;j<n;j++)spindle((j+.5)*span/n,0,4.181,.247,.04);
    for(let j=0;j<2;j++){
      const x=j?span:0,k=j?-1:1;
      stroke(x,-.096,4.062,x+k*.247,4.495,.093,lace,.179);
    }
  }
  turn(l,front,0,()=>fret(r-l,17));
  for(const x of [l,r])turn(x,front,1,()=>fret(rear-front,10));
  for(const [z,h,d,mat] of [[4.488,.079,.18,lace],[4.56,.096,.235,shadowWood],[4.646,.059,.309,lace],[4.701,.081,.346,zinc]]){
    B(l-d,front-d,z,r+d,.911,z+h,mat);
  }
  downlight(7.363,-.166,4.481,2.89,2.54);
}

function eastDormer(){
  const c=7.819,d=.733;
  wall(c-1.08,c+1.08,8.698,10.925,lead,
    [sash(c,1.479,9.039,1.529,2,ivory,{rise:.208,room:1.014,depth:.111,split:9.715})],1520,d);
  triangle(c,d,10.92,1.083,1.332,lead);
  for(const k of sides){
    const a=c+k*1.068;
    B(a-.044,d,8.703,a+.046,3.668,10.929,lead);
    B(c+k*.81-.061,d-.102,8.946,c+k*.81+.061,d+.093,10.747,lace);
    stroke(c+k*1.319,d-.252,10.764,c,12.357,.174,lace,.179);
  }
  arch(c,d-.128,10.554,.756,.228,.116,.168,lace,false,18,lace);
  piercedFan(c,d-.187,10.967,.883,1.051);
  linedGable(c,d-.194,3.761,10.754,12.396,2.682,lead,lace);
}

function loggia(){
  const x=3.257;
  // Recessed brick wall with the single door to the upper balcony.
  B(-.192,-.584,8.432,6.681,1.403,8.757,buff);
  B(-.27,-.636,8.387,6.749,.014,8.521,dark);
  wall(x-2.379,x+2.379,8.745,10.624,redBrick,
    [cut(x+.877,1.12,8.811,10.599,{trim:ivory,room:.871,split:9.81})],1521,1.269);
  triangle(x,1.269,10.618,2.376,2.682,redBrick);
  for(const k of sides){
    const a=x+2.379*k,b=x+4.116*k;
    const p=new V(a,1.269,8.736),q=new V(b,1.269,8.736),r=new V(a,1.269,10.624);
    if(k>0)quad(p,q,r,r,redBrick);else quad(q,p,r,r,redBrick);
  }
  linedGable(x,-.914,4.035,8.718,13.314,8.314,lead,buff);
  for(const k of sides){
    stroke(x+4.215*k,-.979,8.614,x,13.33,.254,lace,.137);
    stroke(x+4.026*k,-1.003,8.508,x,13.145,.071,shadowWood,.086);

    // Small timber roundels on the rake, repeated on the corbels below.
    for(const t of [.97,2.047,3.386]){
      const u=x+k*t,z=13.299-t*1.116;
      line(u,-.974,z,u,-1.016,z,.115,shadowWood,10);
      line(u,-1.011,z,u,-1.037,z,.076,lace,9);
    }
    const u=x+k*1.931;
    B(u-.117,-.543,8.74,u+.117,-.298,9.748,lace);
    spindle(u,-.412,9.723,.948,.112);
    B(u-.159,-.544,10.622,u+.159,-.291,11.125,lace);
    for(const side of sides)stroke(u,-.452,10.191,u+side*.374,10.709,.082,lace,.079);
    const w=x+3.027*k;
    pilaster(w,-.38,8.756,9.819,.163,lace);
    turn(w,-.432,k>0?1:3,()=>guard(k<0?-1.693:0,k>0?1.693:0,0,8.754,.927,lace,.144));
  }
  arch(x,-.468,10.674,1.873,.632,.142,.138,lace,false,24,lace);
  arch(x,-.459,10.986,1.698,.679,.081,.127,lace,false,24,lace);
  for(let i=-6;i<=6;i++){
    const t=i*.211;
    const lo=10.793+.632*Math.sqrt(1-(t/1.873)**2);
    const hi=11.007+.679*Math.sqrt(1-(t/1.698)**2);
    spindle(x+t,-.401,lo,hi-lo,.042);
  }
  piercedFan(x,-.467,11.71,1.114,1.315);
  for(const z of [8.8,9.635])B(-.016,-.509,z,6.57,-.309,z+.083,lace);
  for(let j=0;j<29;j++){
    const u=.093+j*.224;
    if(Math.abs(Math.abs(u-x)-1.931)>.147)spindle(u,-.412,8.873,.779,.056);
  }
  for(let j=0;j<5;j++)B(.192+j*1.531,-.588,8.198,.381+j*1.531,-.016,8.507,dark);
  for(let j=0;j<43;j++)B(-.076+j*.157,-.646,8.511,j*.157,-.544,8.689,lace);
  B(-.203,-.675,8.645,6.712,-.534,8.738,lace);
  for(const u of [1.37,4.15]){
    line(u,-.136,8.047,u,-.238,8.047,.163,shadowWood,12);
    line(u,-.231,8.047,u,-.257,8.047,.107,buff,10);
  }
}

function victorian() {
  turn(440.648,474.344,1,()=>{
    // First bay canted at both arrises, small north arch and upper sash.
    const plan=[[-.613,1.094],[0,0],[1.374,-.168],[4.15,-.168],[5.343,.882]];
    for(let i=1;i<plan.length;i++){
      const [a,b]=plan[i-1],[u,v]=plan[i];
      segment(a,b,u,v,w=>{
        const width=i===3?1.928:w*.611;
        wall(0,w,.062,8.442,redBrick,[cellar(w/2,width*.857,.298,.587,1),
          sash(w/2,width,1.587,2.413,1,ivory,{depth:.161,room:1.116,split:3.17}),
          sash(w/2,width,5.287,2.373,1,ivory,{depth:.162,room:1.245,split:6.712})],1502+i);
        for(const z of [1.172,4.452,4.643,8.015])drip(-.013,w+.011,0,z,.104,.139,z>4?russet:stone);
        for(const z of [4.003,7.662])jack(w/2,0,z,width,russet,null,.178);
      });
    }
    wall(5.343,9.59,.073,8.729,redBrick,[entry(7.297,1.841,westPorches.crowther.top,3.363,{rise:.557,wood:true,trim:doorOak,depth:.247,count:2,split:3.129}),
      sash(7.317,1.619,5.169,2.507,2,ivory,{rise:.166})],1507,.882);
    arch(7.297,.753,3.363,.921,.557,.123,.187,doorOak,false,24,doorOak);
    timberPorch();
    eastDormer();
    B(-.641,-.029,8.352,9.722,1.423,8.738,russet);
    loggia();
  });
  turn(436.67,473.731,0,()=>wall(0,2.89,.067,8.683,redBrick,[],1508));
  turn(439.766,483.934,2,()=>wall(0,1.229,.071,8.704,redBrick,[],1509));
  turn(415,479.708,3,()=>wall(0,6.663,.069,8.713,redBrick,
    [1.694,4.906].flatMap(x=>[cellar(x,1.251),sash(x,1.591,1.426,2.48,2),sash(x,1.351,5.247,2.3)]),1510));
  turn(415,473.047,0,()=>{
    wall(0,6.772,.073,8.713,redBrick,[sash(2.217,1.53,1.493,2.28,2),sash(2.217,1.403,5.347,2.11),
      sash(5.364,1.124,2.616,2.399)],1511);
    pipe(.317,0,.213,8.652);
  });
  turn(421.772,473.047,3,()=>wall(0,.728,.073,8.713,redBrick,[],1512));
  turn(421.772,472.319,0,()=>wall(0,9.969,.073,8.713,redBrick,
    [1.411,4.714,8.172].flatMap(x=>[sash(x,1.29,1.431,2.44),sash(x,1.193,5.111,2.327)]),1513));
  turn(431.741,472.319,0,()=>wall(0,4.93,8.189,8.724,redBrick,[],1514));
  // The link steps back 1.41 m before the bay. Close its east cheek
  // above the glazed header, where the two eaves meet.
  turn(436.67,472.319,1,()=>wall(0,1.412,8.249,8.724,redBrick,[],1522));
  B(431.736,472.313,8.539,436.669,473.734,8.681,lead);
  turn(418.75,479.707,2,()=>wall(0,3.751,.083,8.704,redBrick,[],1515));
  turn(418.75,481.144,3,()=>wall(0,1.437,.082,8.672,redBrick,[],1516));
  hip(414.786,421.996,472.768,479.888,8.694,11.919,417.803,418.69,476.417,476.417,lead,lead,copper);
  hip(418.604,435.693,472.253,481.287,8.694,12.914,422.635,431.811,476.829,476.829,lead,lead,copper);
  // Set the east slope back behind the upper balcony and the dormer.
  B(438.298,473.731,8.585,439.893,483.936,8.695,lead);
  hip(432.253,438.316,473.483,484.128,8.692,13.186,436.659,436.659,476.434,480.822,lead,lead,copper);
  for(const [x,y] of [[417.514,472.816],[425.074,472.324],[433.883,473.154]])turn(x,y,0,()=>{
    wall(-1.244,1.244,8.547,10.702,buff,[sash(0,1.844,8.935,1.602,2)],1517);
    triangle(0,0,10.701,1.244,1.484,pale);
    for(const k of sides)B(k*1.244-.069,.006,8.723,k*1.244+.069,2.983,10.728,buff);
    linedGable(0,-.232,3.407,10.677,12.191,2.76,lead,buff);
  });
  flue(437.914,474.109,8.724,12.837,redBrick);
  flue(421.126,477.911,8.903,12.712,russet);
}

// The street end of the new wing is a single glazed seminar room. The
// curtain wall reveals the timber frame and hanging lamps behind it.
function lantern(height){
  const oakBeam=new M(0xbf8951,.0218),warmStone=new M(0xd2cbb8,.0214);
  const width=6.798,l=.099,r=6.699;
  const bays=[cut((1.816+r)/2,r-1.816,.227,3.719,{trim:iron,count:5,split:3.132,depth:.109,sill:false,room:2.542})];
  for(const [a,b,t] of [[4.066,8.112,5.147],[8.439,12.419,9.262]]){
    bays.push(cut((l+r)/2,r-l,a,b,{trim:iron,count:7,split:t,depth:.103,sill:false,room:2.996,fine:true,bar:.046}));
  }
  wall(0,width,.086,height,iron,bays,1519);
  B(.01,-.047,.134,1.801,.085,3.721,warmStone);
  sign('MAX GLUSKIN HOUSE',.91,-.054,1.559,1.577,.115,iron);
  for(const z of [1.404,2.652])panel(.013,1.799,-.049,z,z+.008,sill);
  for(const z of [3.723,8.123,12.651])drip(-.022,6.821,.005,z,.09,.093,zinc);
  for(const [base,top] of [[4.066,8.112],[8.439,12.419]]){
    for(let j=0;j<=7;j++){
      const t=l+j*(r-l)/7;
      B(t-.026,-.044,base-.027,t+.026,.089,top+.073,iron);
    }
    B(.152,.469,base-.207,6.662,.721,base-.097,oakBeam);
    for(const u of [.385,3.39,6.415])B(u-.094,.497,base-.132,u+.094,.683,top-.099,oakBeam);
    B(.155,.464,top-.301,6.665,.741,top-.045,oakBeam);
    for(let j=0;j<6;j++){
      const t=.581+1.107*j;
      B(t-.052,.509,top-.131,t+.052,3.116,top+.064,oakBeam);
    }
    for(const u of [1.688,4.995]){
      line(u,1.052,top-.066,u,1.052,top-.624,.011,iron);
      downlight(u,1.052,top-.609,2.392,1.673);
    }
  }
}

// Hariri Pontarini's weathering steel wing has a continuous glass public
// floor and narrow two-storey slots. The short east end is a glass lantern.
function addition() {
  const height=12.76;
  function skin(n,slots,base=.128) {
    const holes=[];
    if(base<1)holes.push(cut(n/2,n-.312,.347,3.417,{count:Math.ceil(n/1.28),split:2.736,trim:iron,depth:.385,room:2.941}));
    for(const x of slots)for(const [z,t] of [[4.61,7.864],[8.591,12.439]]) {
      if(base>z)continue;
      holes.push(cut(x,1.097,z,t,{trim:iron,split:t-.986,depth:.084,sill:false,room:1.838}));
    }
    wall(0,n,base,height,weather,holes,1518);
    if(base<1)drip(0,n,0,3.391,.132,.082,iron);
    for(const z of [4.398,8.296,12.63])if(z>base)drip(0,n,0,z,.025,.027,stripe);
    for(const x of slots) {
      for(const k of sides)B(x+k*.569-.014,-.047,Math.max(4.39,base),x+k*.569+.014,.019,12.652,oxide);
      for(const z of [4.523,8.506])if(z>base)drip(x-.568,x+.568,0,z,.114,.057,iron);
    }
    for(let i=1;i<Math.round(n/1.289);i++){
      const x=n*i/Math.round(n/1.289);
      if(slots.every(u=>Math.abs(u-x)>.612))panel(x-.009,x+.009,-.012,Math.max(3.466,base),height,stripe);
    }
    drip(-.043,n+.043,0,height-.018,.097,.098,zinc);
  }
  turn(403.368,455.661,1,()=>skin(25.482,[2.809,6.118,9.419,12.723,16.025,19.326,22.633]));
  turn(403.368,481.143,0,()=>skin(15.382,[2.267,7.379,12.681]));
  turn(418.75,481.143,0,()=>skin(16.694,[2.238,5.317,8.423,11.526,14.642],8.704));
  turn(435.444,481.143,1,()=>skin(2.797,[],8.719));
  turn(435.444,483.94,0,()=>skin(3.093,[],8.711));
  turn(438.537,483.94,1,()=>lantern(height));
  segment(438.537,490.738,393.151,490.42,n=>skin(n,[2.323,5.415,8.504,11.619,14.702,17.799,20.893,
    23.983,27.08,30.179,33.26,36.368,39.47,42.566]));
  turn(393.151,490.42,3,()=>skin(31.741,[1.678,4.801,7.9,11.035,14.113,17.224,20.346,23.453,26.582,29.684]));
  turn(393.151,458.679,0,()=>skin(3.944,[1.982]));
  turn(397.095,458.679,3,()=>skin(3.018,[]));
  turn(397.095,455.661,0,()=>skin(6.273,[1.543,4.691]));
  sheet(393.154,403.367,458.678,481.144,height,tar);
  sheet(397.094,403.367,455.66,458.678,height,tar);
  sheet(393.154,435.441,481.143,490.413,height,tar);
  sheet(435.441,438.544,483.94,490.413,height,tar);
  quad(new V(393.15,490.412,height),new V(438.545,490.412,height),new V(438.545,490.748,height),new V(393.15,490.431,height),tar);
  // Ducts and plant on the west wing, offset from the courtyard parapet.
  B(394.272,461.48,12.746,400.126,470.428,13.766,zinc);
  B(395.506,464.119,13.745,399.629,469.16,14.253,stone);
  for(const x of [396.323,397.556,398.823])for(const y of [465.012,466.616,468.239])vent(x,y,14.241,.169,.391);
  B(395.209,470.39,12.83,396.366,486.973,13.92,sill);
  B(396.366,485.875,12.83,415.336,487.023,13.92,sill);
  for(const x of [395.713,399.71,405.04,410.03,415.082])
    B(x-.128,485.862,12.741,x+.128,487.026,12.858,zinc);
  for(const y of [472.14,475.34,478.54,481.74,484.94])
    B(395.191,y-.118,12.742,396.382,y+.118,12.858,zinc);
  for(let i=0;i<15;i++)B(395.184,471.081+i*.988,13.916,396.38,471.117+i*.988,13.973,zinc);
  for(const x of [412.01,415.996,420.182,424.252,428.354]){
    B(x,482.373,12.721,x+3.467,483.938,13.518,stone);
    B(x-.064,482.321,13.495,x+3.538,483.989,13.585,zinc);
    turn(x,482.37,0,()=>intake(1.734,0,12.878,3.192,.51));
  }
}

export function gluskin() {
  group('圣乔治街 150 号 · Max Gluskin House / Economics courtyard');
  seminar();
  victorian();
  bridge();
  addition();
  economicsCourt();
}

// Ernescliff at 156. T138505, T138507 and the tiny north notch T138506
// describe a single structure. Keep one outer face and one roof per level.
export function ernescliff() {
  group('圣乔治街 156 号 · Ernescliff College / recessed portico');
  const s=westPorches.ernescliff;
  const stoneFace=new M(0xc0b6a8,.0212), brown=new M(0x674d42,.382), end=red(0x8d4b3c);
  const h=11.429, rails=[[4.749,6.814],[8.124,10.201]];
  function spandrels(l,r,opens=[]){
    const n=Math.round((r-l)/1.482);
    for(const [a,b] of rails){
      opens.push(cut((l+r)/2,r-l-.246,a,b,{trim:brown,split:b-.619,count:n,depth:.276,sill:false,room:1.959}));
      drip(l,r,.002,b,.139,.071,zinc);
      drip(l,r,.004,a-.119,.193,.112,stone);
      for(let i=1;i<n;i++){
        const x=l+.123+i*(r-l-.246)/n;
        B(x-.033,.069,a,x+.033,.239,b,brown);
        for(const z of [a-1.193,b+.123])panel(x-.012,x+.012,-.012,z,z+.991,sill);
      }
    }
    wall(l,r,.066,h,stoneFace,opens,156);
    drip(l-.095,r+.098,0,h-.126,.146,.143,zinc);
  }
  turn(s.x,s.y,1,()=>{
    const l=-5.526,r=5.804;
    spandrels(l,r,[entry(0,2.157,s.top,3.669,{count:2,trim:brown,depth:.413,split:3.214}),
      cut(-3.14,3.837,1.091,3.687,{count:4,trim:brown}),cut(3.285,4.151,1.091,3.687,{count:4,trim:brown})]);
    B(l,-1.918,3.628,r,.212,4.037,stoneFace);
    B(l,-1.97,3.611,r,-1.89,3.742,brown);
    for(const x of [-5.106,-4.314,-3.522,-2.73,-1.938,1.922,2.714,3.506,4.298,5.09]){
      B(x-.086,-1.732,.112,x+.086,-1.092,3.641,stone);
      B(x-.058,-1.79,.937,x+.058,-1.722,3.641,ivory);
    }
    for(const x of [-1.306,1.306])downlight(x,-1.312,3.581);
    sign('156',0,-1.992,3.773,.67,.197,iron);
    treads(s,iron,stone);
  });
  // Blind brick stair ends with the smooth base returning around the corner.
  turn(440.574,522.94,1,()=>{
    panel(0,9.86,0,3.733,h,end);
    wall(0,9.86,.074,3.733,stoneFace,[cut(4.849,6.033,1.227,3.39,{count:5,split:2.937,trim:iron,depth:.312})],1561);
    for(const x of [.192,9.712])B(x-.101,-.114,.168,x+.101,.199,h+.042,end);
    for(const z of [.906,3.676,11.387])drip(-.087,9.946,0,z,.133,.085,z===3.676?brown:stone);
  });
  turn(433.24,522.94,0,()=>{
    panel(0,7.334,0,3.703,h,end);
    wall(0,7.334,.072,3.703,stoneFace,[cut(1.812,2.427,1.221,3.359,{count:3,trim:brown})],1562);
    drip(0,7.334,0,3.603,.192,.11,brown);
    pipe(6.707,0,.166,h);
  });
  segment(440.574,532.8,397.483,532.733,n=>{
    wall(0,3.906,.066,h,end,[],1563);
    spandrels(3.906,9.043,[cut(6.45,3.743,.838,3.451,{count:4,trim:brown})]);
    wall(9.043,14.669,.074,h,end,[entry(11.981,1.719,.18,2.891,{count:2}),cut(12.094,1.644,4.804,9.922,{split:7.136,count:2,trim:iron})],1564);
    spandrels(14.669,40.481,[17.52,23.417,29.14,35.748].map(x=>cut(x,4.471,1.247,3.515,{count:4,trim:brown})));
    wall(40.481,n,.068,h,end,[],1565);
    for(const x of [2.325,14.279,41.667])pipe(x,0,.103,h);
  });
  segment(397.483,532.733,397.311,512.201,n=>{
    wall(0,n,.078,h,end,[entry(4.184,1.798,.167,2.692,{count:2}),
      ...[2.923,7.244,11.219,15.663].flatMap(x=>[sash(x,2.395,4.695,2.094,2,brown),sash(x,2.385,8.086,2.118,2,brown)])],1566);
    intake(13.816,0,1.282,2.671,1.171);
    intake(17.131,0,1.282,2.671,1.171);
    pipe(.637,0,.179,h);
  });
  segment(397.311,512.201,433.24,511.61,n=>{
    spandrels(0,12.11,[cut(5.918,8.913,1.111,3.451,{trim:iron,count:8})]);
    wall(12.11,26.077,.074,7.827,end,[cut(17.431,7.483,1.351,3.214,{count:6,trim:iron}),
      entry(23.972,1.407,.186,2.648),cut(19.136,10.866,4.685,6.854,{count:9,trim:iron})],1567);
    spandrels(26.077,n,[cut(30.269,5.921,.953,3.445,{trim:brown,count:5})]);
  });
  turn(409.421,522.794,0,()=>wall(0,13.976,7.818,h,end,[cut(7.215,10.452,8.177,10.22,{count:8,trim:brown})],1568));
  for(const [x,d] of [[409.421,1],[423.397,3]])turn(x,511.743,d,()=>wall(d===1?0:-11.052,d===1?11.052:0,7.821,h,end,[],1569));
  // South-facing lowered roof and projecting north wing. Follow the
  // surveyed 0.59 m skew along the south edge, avoiding a roof overhang.
  for(const [a,b,z] of [[397.311,409.421,h],[409.421,423.397,7.819],[423.397,433.24,h]]){
    const south=x=>512.201-(x-397.311)*.591/35.929;
    quad(new V(a,south(a),z),new V(b,south(b),z),new V(b,522.939,z),new V(a,522.939,z),tar);
    B(a-.021,522.644,z-.09,b+.021,522.836,z+.187,sill);
  }
  sheet(397.407,440.59,522.937,532.771,h,tar,1.811);
  for(const [x,y,u,v,z] of [[422.724,526.38,427.053,530.376,12.541],[425.812,529.968,431.341,532.753,12.106],
    [399.454,521.412,402.936,522.391,12.124]]){
    B(x,y,h-.048,u,v,z,zinc);
    B(x-.069,y-.075,z,u+.069,v+.075,z+.126,sill);
  }
  for(const x of [423.631,425.962])vent(x,528.079,12.665,.284,.418);
  for(const x of [404.44,406.949,424.559,429.929])vent(x,520.199,h,.336,.141);
}

// T137802. The leaf-off 2024 orthophoto shows two roofs and a small
// southern projection. Parking stalls start south of this building.
// The tree obscures its north roof in both the 2023 DSM and 2025 imagery.
export function bpNicholYard() {
  group('bpNichol 巷东侧附房 · bpNichol Lane service garage');
  const course=red(0x815044), strap=new M(0x514940,.368), motor=new M(0x8b8881,.33);
  const high=4.314,low=3.372,step=3.106;
  turn(392.637,567.77,3,()=>{
    const shutter=(a,b,h)=>{
      B(a,.134,.168,b,.243,h,strap);
      for(let z=.196;z<h-.079;z+=.126)B(a+.033,.089,z,b-.033,.168,z+.109,motor);
      for(const x of [a,b])B(x-.092,-.065,.142,x+.092,.197,h+.094,zinc);
      B(a-.136,-.097,h,b+.134,.238,h+.157,sill);
      B(a-.051,-.014,.281,b+.046,.115,.363,strap);
      B(a+.26,.013,1.13,a+.523,.128,1.241,zinc);
    };
    wall(0,7.131,.089,high,course,[cut(2.041,3.029,.164,3.054,{empty:true}),
      cut(5.241,2.47,.164,3.054,{empty:true})],802);
    shutter(.526,3.555,3.054);
    shutter(4.006,6.476,3.054);
    wall(7.131,13.351,.082,low,course,[cut(9.334,3.175,.164,2.717,{empty:true}),
      entry(12.248,1.029,.177,2.489,{wood:true,trim:strap,split:1.691,grid:3})],803);
    shutter(7.746,10.921,2.717);
    pipe(7.065,0,.25,high-.16);
    intake(5.327,0,3.425,2.07,.507);
    B(11.368,-.549,2.641,13.108,.025,2.732,zinc);
    downlight(12.23,-.321,2.619,2.1,1.38);
  });
  turn(400.399,567.77,2,()=>{
    wall(0,7.762,.093,high,course,[sash(2.094,1.674,2.139,1.128,3,zinc,{grid:3}),
      sash(5.734,1.674,2.139,1.128,3,zinc,{grid:3})],804);
    for(const x of [.183,7.554])pipe(x,0,.249,high-.123);
  });
  turn(400.399,560.639,1,()=>{
    wall(0,7.131,.093,high,course,[entry(2.072,1.621,.17,2.592,{count:2,trim:strap}),
      sash(5.283,2.24,1.641,1.547,3,zinc,{grid:4})],805);
    intake(.524,0,2.984,.761,.673);
  });
  turn(392.637,560.639,0,()=>{
    wall(0,6.78,low-.034,high,course);
    wall(6.78,7.762,.069,high,course);
    drip(0,7.762,0,high-.063,.098,.167,sill);
  });
  turn(399.417,552.481,1,()=>wall(0,8.158,.074,low,course,[
    cut(4.659,3.481,1.65,2.714,{trim:zinc,count:4,grid:3})],806));
  turn(392.637,554.419,0,()=>wall(0,2.817,.073,low,course,[],807));
  turn(395.454,554.419,3,()=>wall(0,1.938,.073,step,course,[],808));
  turn(395.454,552.481,0,()=>{
    wall(0,3.963,.073,step,course,[],809);
    intake(1.678,0,1.689,2.181,.654);
    pipe(.147,0,.228,step);
  });
  sheet(392.549,400.478,560.632,567.853,high,tar);
  sheet(392.551,399.493,554.412,560.634,low,tar,.91);
  sheet(395.38,399.494,552.408,554.417,step,tar);
  B(395.455,554.398,step-.076,399.441,554.495,low+.081,strap);
  for(const [a,b,c,d,h] of [[392.62,560.647,400.388,567.753,high],[392.618,554.421,399.427,560.607,low]]){
    for(const x of [a,c])B(x-.084,b,h-.111,x+.074,d,h+.093,zinc);
    for(const y of [b,d])B(a-.085,y-.032,h-.053,c+.077,y+.051,h+.123,sill);
  }
  B(396.13,564.163,high,397.666,565.54,high+.206,strap);
  B(396.217,564.225,high+.196,397.569,565.489,high+.258,new M(0x405771,.314));
  vent(399.342,566.82,high,.569,.16);
  vent(393.317,555.037,low,.383,.126);
}
