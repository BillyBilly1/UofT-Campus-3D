// 1 Dundas St W. The external datum is the City Planning MP2562 2026
// solid. The 2022 alterations plan ID-01 and CF Suite 2100 photos locate
// the glazing joints and the mid-height intake rather than a nominal grid.
// The two short east facets change at +13.40; an inset return there sits
// over the H&M store, distinct from the upper tower and the exhaust apron.
import {
  M,B,v,group,bay,quad,strip,plate,slab,curtain,near,stations,between,inset,sides,
  pole,tube,disk,TAU,steel,nickel,aluminium,gasket,soffit,brass,white,
} from './construction.js';
export const northEast=[1515.884,-1007.879], northWest=[1491.228,-1007.952];
const nw=[1489.816,-1008.542],ne=[1517.299,-1008.46],
  sw=[1480.771,-1042.451],se=[1526.547,-1042.316],
  eastLow=[1525.134,-1042.906],westLow=[1482.187,-1043.035],
  eastTurn=[
    [1535.084,-1033.726],[1535.406,-1033.315],[1535.851,-1032.582],
    [1536.086,-1032.058],[1536.321,-1031.318],[1536.439,-1030.683],
    [1536.486,-1030.040],[1536.435,-1029.163],[1536.289,-1028.433],
    [1536.044,-1027.712],[1535.780,-1027.158],[1535.373,-1026.514],[1535.009,-1026.062],
  ],
  westTurn=[
    [1472.214,-1026.248],[1471.864,-1026.686],[1471.466,-1027.317],
    [1471.058,-1028.256],[1470.833,-1029.170],[1470.761,-1029.919],
    [1470.808,-1030.855],[1471.019,-1031.821],[1471.378,-1032.709],
    [1471.694,-1033.262],[1472.184,-1033.913],
  ];
const upperBands=[
  ['Dundas',16,northEast,northWest],['NW',1,northWest,nw],
  ['JOEY',22,nw,westTurn[0]],['W',8,...westTurn],
  ['service',11,westTurn.at(-1),sw],['SW',1,sw,westLow],
  ['Mall',28,westLow,eastLow],['SE',1,eastLow,se],
  ['rear',11,se,eastTurn[0]],['E',8,...eastTurn],
  ['Square',22,eastTurn.at(-1),ne],['NE',1,ne,northEast],
];
const lowSet=[1526.105,-1042.366],lowRight=[1526.091,-1037.792],
  trim=[1534.664,-1029.168],returnNE=[1534.742,-1025.796];
const podiumBands=[
  ...upperBands.slice(0,7),['SE',1,eastLow,lowSet],['cut',4,lowSet,lowRight],
  ['rear',11,lowRight,trim],['E',4,trim,[1535.172,-1028.201],[1535.273,-1027.629],
    [1535.248,-1027.032],[1534.954,-1026.155],returnNE],['Square',22,returnNE,ne],['NE',1,ne,northEast],
];
const bandPlan=bands=>bands.flatMap(([label,n,...axis])=>{
  const pts=stations(axis,n);
  return pts.slice(0,-1).map((p,i)=>({p,label,i,n}));
});
export const office=bandPlan(upperBands),base=bandPlan(podiumBands);
export const towerOutline=office.map(b=>b.p),baseOutline=base.map(b=>b.p);
// TRCA 2023: main deck median 206.405 (114.0 here), cap 214.60.
// Keep MP glazing breaks relative to one registered roof throughout.
const shift=.279;
export const roof=113.7+shift,lobbyTop=6.1+shift;
const pearl=new M(0xd9dad5,.459),frit=new M(0xc7ccc9,.472),cap=new M(0xdcdeda,.51),
  reveal=new M(0x8a9293,.435),pan=new M(0x56646f,.476),
  tint=new M(0x7290a3,-7.47),sky=new M(0x7795ac,-7.379),
  dark=new M(0x423f43,.532),darkBlue=new M(0x465366,.501),
  roller=new M(0x919493,.28),putty=new M(0xb6afa1,.222),
  officeGlow=new M(0xf5dfb7,1.239),ceiling=new M(0xfff0cf,1.571),
  slat=new M(0x423d38,.429),returnM=new M(0x242b2a,.41);
function isDoubleVent(label,i) {
  return label==='E'||label==='W'||label==='NE'||label==='NW'||
    label==='Square'&&(i<1||i>=19)||label==='JOEY'&&(i<3||i>=21);
}
function vent(f,z,h) {
  f.front(0,f.n,.082,z,h,returnM);
  const n=Math.round((h-z)/.098);
  for(let j=0;j<n;j++){
    const c=z+(j+.128)*(h-z)/n;
    quad(f.p(.007,-.011,c),f.p(f.n-.007,-.011,c),f.p(f.n-.007,.055,c+.071),f.p(.007,.055,c+.071),slat);
  }
}
function lightWell(f,name,j,row,z,h) {
  // Alternating banks share interior levels. Every third or fourth bay
  // returns to a column line in the elevator or office partitions.
  const bank=Math.floor(j/3),index=(row*31+bank*7+name.charCodeAt(0))%37;
  const lit=index===2||index===9||index===15||index===28||index===31;
  const lower=row<6,shade=index===6||index===7||index===16||index===34;
  f.front(0,f.n,.04,z,h,row<3?tint:sky);
  f.front(-.03,f.n+.034,1.112,z-.261,h+.398,lit?officeGlow:index%4===1?pan:darkBlue);
  if(shade){
    const bottom=z+(h-z)*(.209+(index%5)*.118);
    f.front(0,f.n,.192,bottom,h+.036,index===7?putty:roller);
    f.front(0,f.n,.178,bottom-.027,bottom,pan);
  }
  if(lit||lower&&j%3===0){
    f.bed(.107,f.n-.121,.921,.415,h+.011,lit?ceiling:pearl);
  }
  if(!(j%3)&&name!=='W'&&name!=='E'){
    f.jamb(.061,.076,1.134,z-.083,h+.101,lit?putty:dark);
    f.jamb(.009,1.134,.076,z-.083,h+.101,lit?putty:dark);
  }
  if(lower){
    f.bed(0,f.n,.061,1.204,z-.046,shade?putty:reveal);
    f.bed(0,f.n,1.202,.064,h+.059,lit?putty:reveal);
  }
}
function bands(grid,lower) {
  const pts=grid.map(o=>o.p),bottom=lower?lobbyTop:13.4+shift,top=lower?13.4+shift:roof;
  const backing=inset(pts,1.401,true);
  for(let s=1;s<=Math.ceil((top-bottom)/19);s++){
    const cap=Math.min(top,bottom+s*19),base=bottom+(s-1)*19;
    sides(backing,(a,b)=>curtain(a,b,base,cap,darkBlue));
  }
  for(const [k,{p,label,i}]of grid.entries()){
    const f=bay(p,pts[(k+1)%grid.length]),last=f.n;
    // Slender extruded joint over both spandrel and vision lights.
    for(let h=bottom;h<top;h+=19.75){
      const e=Math.min(top,h+19.75);
      f.front(-.019,.019,-.025,h,e,aluminium);
      f.jamb(.019,-.025,.118,h,e,reveal);
      f.jamb(-.019,.118,-.025,h,e,reveal);
    }
    for(let floor=lower?0:2;floor<(lower?2:27);floor++){
      const z=(floor===0?8.1:floor===1?11.5:floor===2?14.9:18.9+(floor-3)*3.95)+shift;
      const h=z+(floor<2?1.9:2.45),s=floor===0?lobbyTop:z-(floor===3?1.55:1.5);
      // 2100-410 covers the east flanks. The paired grilles over
      // Dundas and JOEY straddle the same intermediate white band.
      const grille=isDoubleVent(label,i);
      if(grille&&floor===13)continue;
      f.front(0,last,0,s,z,floor<2?frit:pearl);
      f.bed(0,last,0,.083,z,reveal);
      if(floor!==0&&floor!==2)f.bed(0,last,.089,0,s,pan);
      if(grille&&floor===12){
        vent(f,z,h+3.95);
      }else if(floor===12&&label==='Square'&&i>10&&i<19&&i!==13&&i!==16){
        vent(f,z,h);
      }else lightWell(f,label,i,floor,z,h);
      if(floor===26){
        f.front(0,last,0,h,roof,cap);
        f.bed(0,last,.089,0,h,pan);
      }
    }
  }
}
export function dundasOffice(){
  group('1 Dundas West • staggered office floors over the entrance');
  plate(baseOutline,lobbyTop,soffit,true);
  bands(base,true);
  const elbow=13.4+shift;
  // The soffit covers the cantilever over the north-east retail wing.
  plate(towerOutline,elbow,soffit,true);
  group('1 Dundas West • mid-height mechanical grilles and 130-piece curtain wall');
  bands(office,false);
  roofworks();
}


const deck=new M(0xb4aca0,.0214),alabaster=new M(0xe7e5d8,.385),
  tar=new M(0x726e65,.023),intake=new M(0x556368,.422),
  oxidized=new M(0x80564b,.487),cooled=new M(0x9caeb1,.516),
  belt=new M(0xb4b2a5,.49),hot=new M(0x544742,.401);
function intakeCell(x,delta){
  const y=-1026.092;
  B(x-2.499,y-4.236,115.279,x+2.497,y+4.188,119.654,cooled);
  B(x-2.52,y-3.998,115.161,x+2.528,y+3.993,115.329,belt);
  // Sheet-fins along two intakes, a recessed shroud and the eight
  // separate blades visible through the upper grille.
  for(const end of [-1,1]){
    const f=bay([x+2.385*end,y+4.254*end],[x-2.385*end,y+4.254*end]);
    f.box(0,-.126,115.33,f.n,.108,119.013,returnM);
    for(let j=0;j<18;j++){
      const z=115.38+.203*j;
      quad(f.p(0,-.182,z),f.p(f.n,-.182,z),f.p(f.n,-.129,z+.106),f.p(0,-.129,z+.106),slat);
    }
    for(const u of [0,f.n*.5,f.n]){
      f.box(u-.069,-.198,115.279,u+.075,.196,119.243,belt);
    }
  }
  B(x-2.299,y-2.331,119.648,x+2.293,y+2.289,120.031,cooled);
  pole(x,y,120.016,120.102,2.054,intake,36);
  strip(disk(x,y,2.119,36),.088,-.054,120.062,120.723,alabaster,aluminium,null,true);
  strip(disk(x,y,2.078,36),.012,-.152,120.664,120.762,cap,nickel,null,true);
  for(let j=0;j<8;j++){
    const ray=(k,r,z=120.3)=>v(x+r*Math.cos(k),y+r*Math.sin(k),z);
    const a=j*TAU/8+delta;
    const s=ray(a,.28),u=ray(a+.147,1.981,120.341),t=ray(a+.331,1.91,120.487),q=ray(a+.585,.38,120.374);
    quad(s,u,t,q,cooled);quad(q,t,u,s,pan);
  }
  pole(x,y,120.048,120.61,.331,steel,16);
  pole(x,y,120.609,120.733,.27,alabaster,16);
  for(const u of [-.117,.093]){
    B(x+u-.044,y-2.18,120.706,x+u+.044,y+2.183,120.79,belt);
    B(x-2.148,y+u-.043,120.723,x+2.146,y+u+.043,120.797,belt);
  }
  for(let j=0;j<10;j++){
    const a=j*TAU/10;
    tube(v(x,y,120.74),v(x+2.101*Math.cos(a),y+2.101*Math.sin(a),120.749),.012,nickel,4);
  }
  for(const h of [-.39,.372]){
    const u=x+h;
    B(u-.11,y-7.61,114.017,u+.123,y-4.134,114.385,tar);
    tube(v(u,y-7.289,114.23),v(u,y-7.289,116.878),.186,belt,10);
    tube(v(u,y-7.42,116.842),v(u,y-4.207,116.842),.186,belt,10);
    tube(v(u,y-6.393,116.842),v(u,y-6.281,116.842),.229,aluminium,9);
  }
}

const serviceRoof=[
  [1485.863,-1028.911],[1486.124,-1029.866],[1486.586,-1030.492],[1487.38,-1031.082],
  [1488.202,-1031.422],[1491.363,-1031.424],[1491.363,-1032.459],[1500.916,-1032.441],
  [1500.916,-1031.391],[1513.196,-1031.365],[1513.126,-1021.195],[1488.334,-1021.276],
  [1487.464,-1021.463],[1486.708,-1021.892],[1486.189,-1022.527],[1485.918,-1023.387],
];
function gantry(){
  const frame=[[1503.854,-1029.934],[1512.436,-1029.934],[1512.436,-1022.411],[1503.854,-1022.411]];
  sides(frame,(a,b,k)=>{
    const f=bay(a,b);
    f.box(0,-.167,125.687,f.n,.196,125.763,oxidized);
    f.box(0,-.032,125.757,f.n,.067,126.094,hot);
    f.box(0,-.189,126.081,f.n,.204,126.163,belt);
    f.box(0,-.037,126.162,f.n,.024,126.254,aluminium);
    for(let j=0;j<5;j++){
      const u=f.n*j/5;
      f.box(u-.081,-.114,122.172,u+.097,.067,125.716,oxidized);
      for(const z of [122.372,125.304])f.box(u-.163,-.166,z,u+.143,.159,z+.125,belt);
      tube(f.p(u,.09,122.294),f.p(u+f.n/5,.09,125.749),.056,oxidized,5);
      if(j===0||j===4)tube(f.p(u,.13,125.713),f.p(u+f.n/5,.13,122.255),.051,oxidized,5);
    }
  });
  B(1506.22,-1027.264,122.19,1509.873,-1025.019,126.231,cooled);
  B(1506.163,-1027.331,126.182,1509.966,-1024.967,126.302,belt);
  for(let i=0;i<13;i++){
    const y=-1027.192+i*.172;
    B(1506.277,y,126.296,1509.858,y+.061,126.337,reveal);
  }
  for(const x of [1506.192,1508.161,1510.002]){
    B(x-.069,-1027.489,126.278,x+.074,-1024.831,126.385,alabaster);
  }
  for(const y of [-1027.52,-1024.749]){
    B(1506.132,y,124.429,1512.465,y+.114,124.614,belt);
    B(1506.109,y-.053,124.561,1512.469,y+.158,124.618,alabaster);
  }
}

function elevatorHouse(){
  slab(serviceRoof,roof,122.197,deck,frit,null);
  strip(serviceRoof,.117,-.034,122.175,122.436,belt,cap,null,true);
  const outer=inset(serviceRoof,-.009,true);
  for(const h of [114.324,118.082,121.861]){
    strip(outer,.024,-.042,h,h+.067,aluminium,reveal,null,true);
  }
  sides(serviceRoof,(a,b,k)=>{
    const f=bay(a,b),n=Math.max(1,Math.round(f.n/1.557));
    for(let j=1;j<n;j++){
      const x=j*f.n/n;
      f.box(x-.017,-.019,roof,x+.017,.021,122.154,reveal);
    }
    if(k===10){
      f.box(1.011,-.113,114.163,4.384,.032,116.541,steel);
      f.box(1.063,-.127,114.176,4.339,-.091,116.491,nickel);
      for(const u of [1.105,2.681,4.312])f.box(u-.024,-.153,114.187,u+.023,-.119,116.473,aluminium);
      f.box(.719,-.501,116.534,4.711,.137,116.702,alabaster);
      f.box(.883,-.656,roof,4.411,.067,114.181,deck);
    }
    if(k!==8&&k!==10&&k!==4)return;
    const lo=k===10?5.121:.377;
    f.box(lo,-.124,118.373,f.n-.38,.058,121.24,returnM);
    for(let n=0;n<17;n++){
      const h=118.411+n*.161;
      f.box(lo,-.192,h,f.n-.38,-.107,h+.071,aluminium);
    }
    for(let x=lo;x<f.n-.35;x+=1.195)f.box(x-.041,-.231,118.306,x+.034,.021,121.316,belt);
  });
  gantry();
  for(const x of [1487.081,1488.574]){
    B(x-.233,-1024.453,122.181,x+.267,-1023.965,123.141,hot);
    B(x-.298,-1024.504,123.127,x+.304,-1023.905,123.267,belt);
  }
  B(1490.232,-1030.627,122.179,1491.581,-1029.645,122.743,belt);
  B(1490.182,-1030.701,122.724,1491.643,-1029.591,122.825,alabaster);
  B(1497.063,-1021.352,roof,1504.912,-1019.061,115.749,cooled);
  B(1504.472,-1021.242,roof,1509.814,-1017.511,117.239,belt);
  for(const z of [115.161,116.959])B(1504.431,-1021.247,z,1509.872,-1017.427,z+.069,cap);
  B(1496.997,-1021.276,115.646,1504.561,-1018.968,115.793,cap);
  for(const x of [1497.21,1497.98,1499.82,1501.66,1503.5,1504.411])
    B(x-.019,-1021.311,115.753,x+.019,-1018.937,115.817,reveal);
}
function roofworks(){
  group('1 Dundas West • paired cooling towers and their support deck');
  plate(towerOutline,roof,deck);
  strip(towerOutline,.217,-.036,roof-.117,roof+.196,alabaster,pearl,null,true);
  strip(towerOutline,.251,-.07,roof+.192,roof+.224,belt,cap,null,true);
  strip(towerOutline,1.612,1.559,roof+.002,roof+.013,tar,reveal,null,true);
  for(const line of [[[1487.735,-1031.352],[1487.754,-1033.632],[1525.784,-1033.528]],
      [[1485.844,-1024.257],[1482.451,-1024.257],[1482.383,-1019.807],[1506.733,-1019.706]],
      [[1491.031,-1037.019],[1490.997,-1031.272]]]){
    strip(line,1.094,-.85,roof-.054,roof+.057,alabaster,belt,null);
  }
  for(const x of [1513.812,1516.286,1518.872,1521.392,1524.023]){
    for(const y of [-1030.126,-1026.103,-1022.224]){
      B(x-.293,y-.34,roof,x+.329,y+.321,114.332,belt);
      B(x-.105,y-.122,114.231,x+.117,y+.134,115.23,oxidized);
    }
    B(x-.091,-1030.751,115.048,x+.124,-1021.664,115.203,hot);
  }
  for(const x of [1516.386,1521.421])intakeCell(x,x<1519?.359:.736);
  for(const z of [115.444,115.906]){
    for(const x of [1516.067,1521.112]){
      tube(v(x,-1021.682,z),v(x,-1020.747,z),.102,cooled,7);
      if(x>1519)tube(v(x,-1020.752,z),v(1513.192,-1020.752,z),.102,cooled,7);
    }
    tube(v(1513.196,-1020.751,z),v(1512.68,-1021.451,z),.102,cooled,7);
  }
  group('1 Dundas West • lift head, gantry and maintenance ladder');
  elevatorHouse();
  for(const x of [1482.364,1483.035,1483.949]){
    pole(x,-1021.546,roof,116.353,.057,reveal,9);
    B(x-.211,-1021.683,114.395,x+.092,-1021.481,115.377,belt);
  }
  for(const y of [-1027.816,-1027.218]){
    B(1485.444,y-.039,114.099,1485.538,y+.042,123.247,belt);
    for(let k=0;k<4;k++){
      const h=114.315+2.353*k;
      B(1485.489,y-.04,h,1485.973,y+.04,h+.065,reveal);
    }
  }
  for(let i=0;i<26;i++){
    const h=114.276+.316*i;
    B(1485.467,-1027.82,h,1485.53,-1027.209,h+.038,belt);
  }
  for(let i=0;i<7;i++){
    const s=Array.from({length:12},(_,k)=>{
      const a=k*Math.PI/11;
      return [1485.492-.457*Math.sin(a),-1027.553+.39*Math.cos(a)];
    });
    const h=116.31+i*.887;
    strip(s,.018,-.018,h,h+.051,aluminium);
    if(i===0)for(const k of [1,4,7,10])pole(...s[k],h,h+5.32,.018,aluminium,6);
  }
}
