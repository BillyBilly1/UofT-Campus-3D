// Clip 165, May 17, 906–991 s. Parking, east garden gate, transparent
// 506 shelter and the cycle-track separator on the College side only.
import { B,M,v,rod,quad,plate,group,segment,letters,metal,zinc,light,aluminium,bronze,ash } from '../../park-east/common.js';
import { southParked } from '../../assets.js';
import { block } from '../../../../../engine/geometry/context.js';

const rail = new M(0x242629,.39), red = new M(0xa83d3c,.32),
      paver = new M(0x8c604e,.0215), stripe = new M(0xe9e4d9,.0214),
      blue = new M(0x2d4d71,.36), yellow = new M(0xe4b438,.32),
      iron = new M(0x505157,.47), glass = new M(0xb1d3d2,-6);
function parking(){
  // Reuse the district's parked-vehicle meshes and their low-detail LOD.
  const sites=[
    [1274.39,-378.09,Math.PI,0x535656],[1274.39,-375.37,Math.PI,0xadafae],
    [1274.39,-372.65,0,0xdcd8ce],[1274.39,-369.93,Math.PI,0x343336],
    [1274.39,-367.21,0,0x2b3942],[1274.39,-364.49,0,0x535656],
    [1285.13,-375.37,Math.PI,0x343336],[1285.13,-369.93,0,0xdcd8ce],
    [1285.13,-361.77,Math.PI,0x2b3942],
  ];
  for(const [x,y,turn,paint] of sites) {
    southParked(v(x,y,.146),turn,paint);
    block(x-2.261,y-.967,x+2.261,y+.967);
  }
  const booth=segment([1273.856,-381.91],[1271.42,-381.91]);
  booth.ledge(0,2.436,.17,2.602,-1.426,0,rail);
  booth.ledge(-.084,2.52,2.477,2.827,-1.51,.103,yellow);
  letters(booth,'PUBLIC PARKING',1.216,2.562,2.32,.202,.13,rail);
  booth.ledge(.137,2.268,.307,2.419,-.017,.064,iron);
  booth.panel(.181,2.223,.37,2.369,.077,rail);
  letters(booth,'PUBLIC PARKING',1.214,2.084,1.887,.182,.101,yellow);
  for(const [s,h] of [['MONDAY TO FRIDAY',1.823],['FIRST HOUR',1.633],['DAYTIME MAX',1.36],['SAT AND SUN',1.048],['FLAT RATE',.88]]) {
    letters(booth,s,1.458,h,1.22,.085,.109,h===1.823?yellow:stripe);
    booth.panel(.397,.677,h,h+.057,.102,ash);
  }
  const f=segment([1273.864,-380.474],[1273.864,-381.976]);
  f.ledge(0,f.width,.237,2.46,-.06,.026,rail);
  f.ledge(-.047,f.width+.04,2.47,2.823,-.06,.074,yellow);
  letters(f,'PUBLIC PARKING',.731,2.566,1.44,.177,.101,rail);
  for(let j=0;j<5;j++) f.panel(.13,1.379,.53+j*.31,.55+j*.31,.049,stripe);
  const sign=segment([1273.968,-381.448],[1273.404,-382.309]);
  rod(sign.at(.515,.166),sign.at(.515,3.348),.042,metal,7);
  sign.ledge(0,1.029,2.716,3.853,-.072,.083,rail);
  letters(sign,'PARK',.52,3.46,.857,.229,.108,stripe);
  letters(sign,'HERE',.52,3.168,.865,.223,.108,stripe);
  sign.panel(.164,.886,2.93,2.995,.103,stripe);
  for(const z of [2.858,3.074]) rod(sign.at(.16,2.965,.111),sign.at(.317,z,.111),.026,stripe,5);
  for(const x of [1274.43,1281.47,1282.85,1286.28]) {
    rod(v(x,-382.429,.164),v(x,-382.429,1.301),.08,yellow,8,.075);
    rod(v(x,-382.429,1.279),v(x,-382.429,1.313),.079,iron,8);
  }
}
function gardenRail(){
  const z=.214;
  const f=segment([1271.22,-384.07],[1259.34,-384.07]);
  B(1259.21,-384.077,.17,1271.32,-381.43,.207,paver);
  for(let j=0;j<=6;j++){
    const x=j*1.975;
    f.ledge(x-.047,x+.047,z,1.956,-.046,.061,rail);
    f.ledge(x-.063,x+.063,1.931,1.984,-.064,.078,iron);
  }
  for(const h of [.341,1.49,1.749])f.ledge(0,11.878,h,h+.042,-.027,.047,rail);
  for(let i=0;i<66;i++) {
    const x=(i+.5)*11.85/66;
    f.ledge(x-.016,x+.016,.269,1.864,-.012,.019,rail);
    rod(f.at(x,1.841),f.at(x,1.961),.039,rail,4,.009);
    // Rolled circles welded just below each pointed finial.
    const pt=(j,r)=>f.at(x+Math.cos(j*Math.PI/4)*r,1.644+Math.sin(j*Math.PI/4)*r,.029);
    for(let j=0;j<8;j++) quad(pt(j,.068),pt(j+1,.068),pt(j+1,.089),pt(j,.089),iron);
  }
  for(const x of [1259.34,1271.22]) {
    B(x-.043,-384.08,.262,x+.04,-381.47,.344,rail);
    B(x-.043,-384.08,1.621,x+.041,-381.47,1.714,rail);
    for(let i=0;i<14;i++) B(x-.021,-383.942+.171*i,.329,x+.022,-383.91+.171*i,1.851,rail);
  }
}
function shelter(){
  const x=1230.92,y=-384.895,a=x-2.61,b=x+2.61;
  B(a-.08,y-1.419,.18,b+.08,y+.176,.214,ash);
  for(const c of [a,x,b]) {
    rod(v(c,y,.214),v(c,y,2.78),.068,aluminium,10);
    rod(v(c,y,.21),v(c,y,.366),.134,iron,10);
    rod(v(c,y-.761,.211),v(c,y-.761,.264),.097,zinc,9);
  }
  const f=segment([b,y],[a,y]);
  for(let j=0;j<4;j++) {
    const l=j*f.width/4,r=l+f.width/4;
    f.panel(l+.032,r-.032,.315,2.727,.039,glass);
    for(const z of [.288,1.219,2.701]) f.ledge(l,r,z,z+.046,-.038,.067,aluminium);
  }
  for(const c of [a,b]) {
    const side=segment([c,y],[c,y-1.267]);
    side.panel(.04,1.22,.329,2.573,.039,glass);
    side.ledge(0,1.268,1.177,1.241,-.03,.071,aluminium);
  }
  const r=(c,t)=>v(c,y+.16-t*1.832,2.7+.178*Math.sin(t*Math.PI)-.091*t);
  for(let j=0;j<5;j++) {
    const l=j/5,h=(j+1)/5;
    quad(r(a,l),r(a,h),r(b,h),r(b,l),new M(0x8dbdc4,-6.32));
    for(const c of [a,x,b]) rod(r(c,l),r(c,h),.041,aluminium,6);
  }
  for(const t of [0,1]) rod(r(a,t),r(b,t),.053,zinc,6);
  // Three wood seat slats, rear route case and red TTC header.
  for(let i=0;i<3;i++) B(a+.395,y-.721+i*.15,.627,b-.404,y-.593+i*.15,.692,bronze);
  for(const c of [a+.583,x,b-.59]) B(c-.071,y-.741,.205,c+.071,y-.232,.64,metal);
  f.ledge(.812,3.93,1.437,2.286,.037,.112,zinc);
  f.panel(.848,3.886,1.468,2.249,.125,stripe);
  f.panel(.848,3.886,2.063,2.251,.136,red);
  letters(f,'506 CARLTON',2.383,2.104,2.011,.102,.151,stripe);
  for(let i=0;i<11;i++)f.panel(1.051+i*.218,1.087+i*.218,1.685,1.823,.14,blue);
  f.panel(1.014,3.393,1.736,1.77,.145,red);
}
function tactile(x,y,w,t) {
  B(x,y,.171,x+w,y+t,.195,iron);
  for(let a=x+.046;a<x+w;a+=.118)
    for(let b=y+.056;b<y+t;b+=.126) B(a-.014,b-.015,.193,a+.014,b+.015,.207,zinc);
}
function bankCorner() {
  // The older two-metre street strips clipped the angled corner of 800
  // Bay to a 0.38 m footway. The apron meets the 2025 curb return.
  const outline=[[1279.34,-388.033],[1293.16,-388.422],[1314.71,-389.361],
    [1327.12,-389.38],[1329.497,-388.853],[1331.222,-387.51],[1332.34,-385.017]];
  plate([...outline,[1332.339,-382.61],[1279.34,-382.633]],.187,new M(0xbeb5a8,.0214));
  for(let i=1;i<outline.length;i++){
    const f=segment(outline[i-1],outline[i]);
    f.ledge(-.023,f.width+.025,.114,.203,-.032,.157,light);
  }
  for(let i=0;i<17;i++) {
    const x=1288.151+i*2.308,y=-383.49-(x-1288.56)*.105;
    B(x,-388.16,.183,x+.021,y,.193,ash);
  }
  B(1311.626,-389.279,.185,1327.157,-388.697,.195,bronze);
  for(let x=1311.91;x<1327;x+=.31) B(x,-389.278,.195,x+.019,-388.699,.201,ash);
  for (let j=0;j<17;j++) {
    const y=-407.17+1.082*j;
    if(Math.abs(y+397.59)>2.61) B(1325.623,y,.171,1328.814,y+.496,.184,stripe);
  }
  for(let j=0;j<15;j++) {
    const x=1333.09+j*1.053;
    B(x,-386.961,.133,x+.536,-383.526,.154,stripe);
  }
  // The traffic mast is west of the curved return. A separate steel
  // post at the inside corner carries the pedestrian pushbutton.
  const x=1324.39,y=-388.116;
  rod(v(x,y,.186),v(x,y,7.562),.129,iron,10,.082);
  for(const h of [.209,.736,2.633,4.173,5.183,6.115]) rod(v(x,y,h),v(x,y,h+.104),.163,metal,9);
  const east=segment([x,y+.94],[x,y-.94]),south=segment([x+1.683,y],[x-1.683,y]);
  east.ledge(-.081,1.968,4.754,5.184,-.132,.119,blue);
  letters(east,'BAY ST',.943,4.852,1.702,.236,.139,stripe);
  south.ledge(1.684,3.934,4.181,4.594,-.094,.164,blue);
  letters(south,'COLLEGE ST',2.798,4.269,1.996,.216,.192,stripe);
  for(const [f,c,active] of [[east,1.562,2],[south,.739,0]]) {
    f.ledge(c-.233,c+.233,3.111,4.289,-.129,.127,yellow);
    f.ledge(c-.193,c+.193,3.139,4.259,.124,.184,rail);
    for(let j=0;j<3;j++) {
      const z=4.077-.368*j;
      rod(f.at(c,z,.174),f.at(c,z,.244),.127,j===active?new M(j===2?0x36b685:0xd94b2e,1.49):iron,9);
      f.ledge(c-.151,c+.151,z+.121,z+.151,.184,.37,rail);
    }
    rod(f.at(c,3.537,.02),f.at(f.width/2,3.537,.02),.074,iron,6);
  }
  rod(v(1330.66,-386.618,.187),v(1330.66,-386.618,1.573),.089,aluminium,9);
  rod(v(1330.66,-386.618,.194),v(1330.66,-386.618,.249),.179,metal,9);
  B(1330.699,-386.716,.923,1330.821,-386.526,1.363,yellow);
  rod(v(1330.817,-386.622,1.127),v(1330.846,-386.622,1.127),.068,rail,9);
}
function cycleLane() {
  tactile(1326.78,-387.815,2.13,.531);
  tactile(1331.79,-384.973,.524,2.317);
  tactile(1235.64,-387.91,2.16,.522);
  for(const [a,b] of [[1236.08,1258.69],[1260.14,1278.37],[1289.13,1320.63]]) {
    B(a,-390.661,.172,b,-390.415,.289,light);
    B(a,-390.451,.278,b,-390.39,.307,stripe);
    for(let x=a+.737;x<b;x+=7.196) {
      rod(v(x,-390.52,.28),v(x,-390.52,1.024),.034,stripe,6);
      rod(v(x,-390.52,.91),v(x,-390.52,.956),.036,iron,6);
    }
  }
  for(let x=1239.17;x<1322;x+=12.32){
    const y=-389.41;
    for(const s of [-1,1])rod(v(x,y,.181),v(x+.893,y+s*.478,.181),.046,stripe,5);
  }
  for (const x of [1224.47,1234.84,1287.01,1318.69]) {
    B(x-.33,-387.063,.18,x+.334,-386.683,.191,rail);
    for(let k=0;k<12;k++)B(x-.309+k*.054,-387.042,.19,x-.293+k*.054,-386.698,.203,iron);
  }
}
export function collegeFittings(){
  group('College / parking attendant booth, CPSO railings, 506 shelter and raised cycle separator');
  bankCorner();
  parking();
  gardenRail();
  shelter();
  cycleLane();
}
