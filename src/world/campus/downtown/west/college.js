
// 100 McCaul Street. Local +X goes north along the building, +Y west.
// MP2692 gives the dimensions and changing opening pitches. The coloured
// glass bands are charted cell by cell from the university entrance photo.
import {
  M,B,X,Y,Z,v,face,panel,quad,tri,place,group,span,emitter,rod,rodZ,
  beam,swept,tube,frame,fittedDoor,rim,rect,slab,rainpipe,
  tau,pi,div,mix,text,label,corner,
  maple,cedar,oak,walnut,woodLight,pine,snow,shell,stone,zinc,ash,
  lead,ice,alloy,black,iron,onyx,rubber,brass,clear,highGlass,shield,
  ivory,cream,sill,granite,tile,lamp,soot,warmWall,
} from './craft.js';
import { collegePlant } from './college-plant.js';
import { collegeOrigin,collegeAxis,collegeAt,mainLimits,accessZ } from './sharp-plan.js';
const auburn=new M(0x9c5035,.0215),brick=new M(0x984a31,.0215),wine=new M(0x7a3728,.0215),
  dark=new M(0x26282d,.433),graphite=new M(0x3b4146,.397),
  blackPad=new M(0x161822,.38),pewter=new M(0xc5ccce,.547),
  amber=new M(0xbb7142,.37915),dusk=new M(0x272f35,.37921),
  clay=new M(0x724739,.37915),chrome=new M(0xaeb2b2,.588),beige=new M(0xb4aaa0,.0214),
  veil=new M(0x628b9a,-7),matte=new M(0x8db0bf,-6),showcase=new M(0xa8d7e6,-7),
  teal=new M(0x2c839a,.426),foil=new M(0x83979d,.449),
  rose=new M(0xde164c,.33),terra=new M(0xae150d,.394),orange=new M(0xe55213,.43),
  violet=new M(0x66308a,.411),ocean=new M(0x1f549e,.397),clover=new M(0x439e3e,.413),
  citrus=new M(0xb1c840,.386),yellow=new M(0xf1b914,.415),azure=new M(0x55b9d7,.406),
  white=new M(0xf2f2eb,.273),copper=new M(0xa67849,.49),
  spot=new M(0xfbe397,1.623),cobalt=new M(0x254ea0,.0219),roof=new M(0x928f8b,.0213);
function access(){
  const xs=[5.762,6.717,11.208,16.811,21.89,22.438,24.518,38.561];
  for(let i=1;i<xs.length;i++){
    const a=xs[i-1],b=xs[i],z=accessZ(a),h=accessZ(b),A=i>=7?-1.606:-3.461;
    quad(v(a,A,z),v(b,A,h),v(b,3.38,h),v(a,3.38,z),beige);
    quad(v(a,A,.115),v(b,A,.115),v(b,A,h),v(a,A,z),shell);
    if(i>=7){
      for(let j=0;j<2;j++){
        const y=-2.294+.344*j;
        B(24.473,y,.207,38.591,y+.348,.311+j*.101,beige);
        B(24.467,y-.014,.294+j*.101,38.598,y+.042,.317+j*.101,pewter);
      }
      continue;
    }
    for(let y of [-3.352,-.879]){
      for(let r of [.138,.632,.926])
        rod(v(a,y,z+r),v(b,y,h+r),r===.926?.031:.023,chrome,8);
      const n=Math.ceil((b-a)/1.64);
      for(let j=0;j<n+(i===6?1:0);j++){
        const x=div(j,n,a,b),z=accessZ(x);
        rodZ(x,y,z,z+.938,.039,chrome,9);
        B(x-.094,y-.083,z,x+.094,y+.079,z+.053,iron);
      }
    }
  }
  for(let x of [24.558,38.388]){
    for(let z of [.667,.917]){
      tube([v(x,-3.018,z+.257),v(x,-2.794,z+.257),v(x,-1.416,z+.435),
        v(x,-.328,z+.435),v(x,-.328,z+.211)],.029,chrome,8);
    }
    for(let y of [-2.776,-1.396])rodZ(x,y,.22,y< -2?.169+.979:.401+.944,.036,zinc,8);
  }
}
function foyer(){
  // Staggered glazing steps in to a shelter. Painted floor lines and three
  // returns are visible through a two-storey curtain, including from below.
  B(22.178,6.188,.171,40.993,6.513,14.217,dusk);
  B(21.718,6.188,.171,42.724,7.092,13.369,dusk);
  for(let z of [5.91,8.899,11.917])for(let x of [24.33,27.81,30.662,33.329,36.947,39.182]){
    B(x-.115,.892,z,x+.131,1.089,z+.352,spot);
    B(x-.166,.809,z+.302,x+.177,1.111,z+.377,dark);
  }
  B(21.885,1.452,.331,42.727,6.514,.448,ash);
  B(22.434,4.984,.451,26.843,5.843,1.267,oak);
  B(22.32,4.903,1.256,26.921,5.958,1.362,black);
  for(let x of [23.184,24.617,26.114]){
    B(x-.03,5.329,1.329,x+.03,5.385,1.601,iron);
    B(x-.334,5.292,1.511,x+.334,5.402,1.928,dark);
  }
  for(let x of [27.935,30.653,33.719,36.714,39.061]){
    B(x-.077,5.507,.437,x+.073,5.843,3.731,teal);
    B(x+.134,5.741,.734,x+1.183,5.864,2.951,clay);
    B(x+.299,5.687,1.124,x+1.01,5.769,2.694,foil);
    panel(x+.382,x+.904,5.684,1.846,2.497,x<34?orange:teal);
    for(let i=0;i<5;i++)panel(x+.372,x+.872,5.681,1.379+.075*i,1.42+.075*i,snow);
    B(x+.082,4.114,3.492,x+1.796,4.292,3.616,lamp);
  }
  B(21.974,1.09,3.727,42.385,7.012,3.886,beige);
  for(let x of [22.515,26.628,35.996,40.316]){
    rodZ(x,2.044,.422,3.82,.189,teal,16);
    rodZ(x,2.044,.434,.533,.21,foil,16);
  }
  for(let k=0;k<3;k++){
    const z=3.88+k*3.463;
    B(21.864,3.817,z,41.592,6.967,z+.181,pewter);
    B(21.911,3.776,z+.103,41.543,3.822,z+.351,k===2?yellow:orange);
    B(21.947,3.93,z+.34,41.381,4.014,z+.954,showcase);
    B(21.943,3.88,z+.94,41.389,4.075,z+1.016,foil);
    for(let i=0;i<7;i++){
      const x=22.268+2.641*i;
      B(x,5.608,z+.128,x+1.942,5.76,z+3.375,[amber,clay,dusk,warmWall][(k+i)%4]);
      B(x+.462,4.927,z+3.306,x+.918,5.544,z+3.362,spot);
      if((k+i)%2===0)B(x-.073,2.922,z+.028,x+.137,3.208,z+3.492,teal);
    }
    for(let j=0;j<19;j++){
      const h=k%2?18-j:j;
      B(24.011+j*.633,2.518,z+h*.169,24.684+j*.633,3.721,z+h*.169+.142,oak);
    }
  }
  const cx=[22.317,24.094,25.537,27.138,35.2,37.311,41.379],
    cy=[1.165,1.885,2.571,3.217,2.274,1.212];
  for(let k=0;k<6;k++){
    const a=cx[k],b=cx[k+1],d=cy[k];
    if(k===3){
      for(let i=0;i<4;i++){
        const x=div(i,4,a,b),u=div(i+1,4,a,b);
        fittedDoor(x,u,d,.437,2.937,dark,clear,true,i===3);
        frame(x,u,d-.022,2.933,3.71,.062,.136,dark);
        panel(x+.062,u-.059,d+.017,2.998,3.644,showcase);
      }
    }else {
      const n=k===5?3:1;
      for(let j=0;j<n;j++){
        const x=div(j,n,a,b),u=div(j+1,n,a,b);
        frame(x,u,d-.036,.405,3.715,.039,.112,dark);
        panel(x+.033,u-.039,d+.034,.473,3.669,showcase);
        B(x,d-.031,2.679,u,d+.083,2.727,black);
        B(x,d-.03,1.863,u,d+.087,1.919,black);
      }
    }
    if(k!==5){
      const lo=Math.min(d,cy[k+1]),hi=Math.max(d,cy[k+1]);
      face(v(b-.021,lo,.412),Y.scale(hi-lo),Z.scale(3.321),veil);
      for(let t of [.436,1.911,2.721,3.706])B(b-.04,lo,t,b+.039,hi,t+.061,graphite);
    }
    B(a-.073,d-.044,.418,a+.039,d+.121,3.769,dark);
  }
  for(let x of [27.209,35.136]){
    B(x-.14,-.324,.423,x+.142,-.106,3.147,foil);
    B(x-.201,-.359,.414,x+.191,-.094,.574,zinc);
    B(x-.069,-.344,.679,x+.07,-.327,2.885,pewter);
    B(x-.177,.331,.431,x+.174,.616,3.05,graphite);
  }
  B(26.911,-.402,2.893,35.371,3.346,3.224,graphite);
  B(26.819,-.406,3.209,35.422,3.374,3.296,pewter);
  B(26.903,-.455,2.878,35.399,-.38,3.154,foil);
  text('100 MCCAUL STREET',28.638,-.468,3.021,2.934,.171,lamp);
  text('MAIN BUILDING',33.884,-.468,3.017,2.219,.174,lamp);
  for(let x of [28.155,30.075,32.418,34.268]){
    B(x-.543,.646,2.862,x+.557,.742,2.923,lamp);
    B(x-.518,2.111,2.862,x+.566,2.208,2.903,lamp);
  }
  emitter(v(30.969,1.611,2.721),6.78,.867,0xedcb98);
  const l=22.318,r=40.867,cell=i=>div(i,14,l,r),z=3.826,h=14.353;
  B(l-.14,.126,13.405,r+.13,6.52,h-.126,pewter);
  B(l-.146,.143,h-.152,r+.135,6.531,h,pewter);
  for(let i=0;i<9;i++){
    const x=div(i,8,l-.103,r+.104);
    B(x-.017,.124,h-.017,x+.017,6.543,h+.051,foil);
  }
  B(l-.191,-.041,z-.122,r+.2,1.219,z+.113,pewter);
  for(let i=0;i<14;i++){
    const a=cell(i),b=cell(i+1);
    const t=[1,4,5,8,12].includes(i)?1:0;
    panel(a+.027,b-.027,.116,z+.096,h-.063,t?showcase:veil);
    if(t)B(a+.039,1.469,z+.134,b-.039,1.514,h-.17,i===5?teal:foil);
    for(let z0 of [5.584,7.317,9.163,10.637,12.946])panel(a+.021,b-.021,.094,z0,z0+.023,alloy);
  }
  for(let i=0;i<=14;i++){
    const a=cell(i);
    B(a-.029,.012,z,a+.029,.178,h,pewter);
    if(i%2===1)B(a-.077,.159,z+.064,a+.077,.233,h-.071,foil);
  }
  // Isolated horizontal laminates in seven rows. Each run starts and
  // ends at the photographed glazing bars.
  for(const [z,a,b,m] of [[12.93,4,8,citrus],[12.93,12,14,rose],
    [12.116,0,2,orange],[12.116,10,12,clover],[11.329,8,10,terra],
    [10.576,2,4,orange],[9.759,0,2,yellow],[9.759,4,8,clover],[9.759,10,12,yellow],
    [9.034,12,14,rose],[7.539,6,10,orange],[6.872,2,4,yellow],
    [6.105,0,2,rose],[6.105,4,5,citrus],[6.105,5,8,rose],[6.105,10,12,rose],[6.105,12,14,orange]]){
    for(let j=a;j<b;j++){
      B(cell(j)+.024,.058,z-.118,cell(j+1)-.027,.101,z+.14,dark);
      B(cell(j)+.035,.054,z-.077,cell(j+1)-.042,.064,z+.09,m);
    }
  }
  for(let x of [l,r])B(x-.14,-.053,z-.17,x+.132,1.631,h,pewter);
  B(l-.155,-.069,h-.113,r+.157,.317,h+.029,white);
  universityType();
  // Semi-opaque letters on the cover glass, including the black square
  // wayfinding panel on the right jamb.
  B(40.988,-.101,1.212,41.437,.252,2.294,onyx);
  text('100',41.219,-.112,2.098,.34,.134,white);
  for(let i=0;i<7;i++)panel(41.036,41.372,-.11,1.882-i*.062,1.908-i*.062,i===3?teal:pewter);
}
function studio(a,b,y,z,h,n,s,finish=dark){
  // A narrow masonry opening with individually seated units.
  const sillY=y-.196,t=3.791;
  B(a-.062,sillY,z-.137,b+.057,y+.376,z+.021,ash);
  B(a-.071,y-.053,h-.016,b+.066,y+.374,h+.083,lead);
  for(let x of [a,b])B(x-.055,y-.017,z,x+.048,y+.461,h,finish);
  panel(a,b,t,z,h,[warmWall,dusk,clay][s%3]);
  B(a+.012,.196+y,z-.041,b-.012,t,z+.048,tile);
  B(a,.197+y,h-.044,b,t,h+.038,shell);
  for(const x of [a+.021,b-.021])face(v(x,y+.165,z),Y.scale(t-y-.172),Z.scale(h-z),ash);
  for(let j=0;j<n;j++){
    const p=div(j,n,a,b),q=div(j+1,n,a,b),k=(s+2*j)%5;
    panel(p+.036,q-.034,y+.133,z+.057,h-.061,k===3?matte:veil);
    B(p-.034,y+.056,z,p+.039,y+.209,h,finish);
    if(k===2||k===4)B(p+.057,y+.289,z+(h-z)*(.211+.101*k),q-.051,y+.344,h-.076,k===2?beige:ice);
    const ts=z+(h-z)*.73;
    B(p,y+.068,ts,q,y+.189,ts+.045,finish);
    if(k===1||k===0){
      B(p+.117,.816,z+.513,q-.112,1.522,z+.583,oak);
      B(p+.182,1.067,z+.581,q-.164,1.155,z+.946,graphite);
    }
    if(k===1)B(p+.149,2.166,h-.136,q-.142,2.647,h-.058,lamp);
  }
}
function brickStreet(){
  // South returns and a five-part horizontal window wall.
  B(0,0,.118,6.474,3.743,1.147,beige);
  B(0,0,1.146,6.474,3.743,13.366,auburn);
  B(6.474,.139,.111,22.318,3.755,.596,granite);
  B(6.474,.139,5.007,22.318,3.836,13.366,auburn);
  for(let j=0;j<5;j++){
    const a=6.474+j*2.998,b=a+.254;
    B(a,.138,.578,b,3.848,5.009,shell);
    studio(b,a+2.998,.182,.621,5.004,2,j,graphite);
    B(b,.17,2.962,a+2.998,.273,3.059,graphite);
  }
  B(21.463,.142,.584,22.318,3.806,5.016,beige);
  for(let [x,z,w,h] of [[1.321,10.068,1.081,.913],[3.073,9.893,.571,.591],[4.695,8.067,.394,.489],[3.612,7.359,.622,.577]]){
    B(x,-.043,z,x+w,.113,z+h,dark);
    for(let y=.042;y<h-.022;y+=.071)B(x+.027,-.063,z+y,x+w-.032,-.021,z+y+.039,lead);
  }
  for(let y of [7.25,10.97,13.611])B(.387,-.025,y,6.474,.021,y+.033,wine);
  B(-.041,-.084,13.349,22.396,.371,13.916,graphite);
  B(-.011,-.113,13.87,22.401,.129,13.988,ash);
  // 1957 north wing. Eight lower bays and eight single studio openings.
  // The first and last windows cut off at the two end reveals.
  B(40.863,.228,.127,62.707,3.847,1.716,beige);
  B(40.863,.235,1.714,62.707,3.897,13.366,brick);
  B(40.849,.025,3.746,42.571,3.862,13.366,brick);
  B(62.696,-.264,.136,102.111,3.863,.521,beige);
  for(let i=0;i<8;i++){
    const l=i===0?65.737:64.501+i*4.5,r=i===7?99.065:68.801+i*4.5;
    const lower=i===0?62.701:l-.2,upper=i===7?102.119:r;
    B(lower,-.243,.511,l,3.87,7.823,brick);
    if(i===7)B(r,-.24,.511,upper,3.874,7.823,brick);
    B(l,-.243,.513,r,3.873,2.003,brick);
    studio(l,r,-.219,2.003,4.303,i===0||i===7?2:3,i);
    studio(l,r,-.217,5.503,7.803,i===0||i===7?2:3,i+1);
    B(l,-.244,4.303,r,3.887,5.503,brick);
    B(l,-.258,4.233,r,.217,4.376,beige);
    B(l,-.257,5.348,r,.217,5.505,beige);
    const a=65.737+i*4.5,b=a+1.829;
    B(i===0?62.698:a-2.671,-.242,9.003,a,3.869,11.303,brick);
    studio(a,b,-.242,9.003,11.303,2,i+2);
    if(i===7)B(b,-.242,9.003,102.119,3.809,11.303,brick);
    B(a-.079,-.268,11.307,b+.081,.067,11.552,wine);
    if(i<7){
      const x=66.941+i*4.5;
      B(x-.741,-.296,.657,x+.741,-.193,1.419,graphite);
      for(let j=0;j<9;j++)B(x-.697,-.324,.724+j*.074,x+.684,-.274,.756+j*.074,lead);
    }
  }
  B(62.696,-.242,7.803,102.119,3.882,9.004,brick);
  B(62.693,-.241,11.302,102.117,3.899,13.366,brick);
  B(62.651,-.33,1.824,102.151,.416,2.003,beige);
  B(62.661,-.362,7.798,102.147,.348,7.977,beige);
  for(const t of [62.712,101.716])rainpipe(t,-.376,.301,13.706,.082,iron);
  B(40.853,.026,13.358,62.702,.321,13.872,iron);
  B(62.678,-.398,13.352,102.139,.167,13.725,dark);
  for(let x of [43.912,62.32,77.991,96.488]) {
    B(x-.127,.02,3.723,x+.143,.238,3.953,graphite);
    B(x-.081,-.016,3.692,x+.087,.069,3.735,spot);
  }
  B(50.522,.147,3.406,61.968,.251,5.232,wine);
  B(50.629,.102,3.631,61.791,.141,5.063,graphite);
  for(let x of [52.36,55.61,59.20,62.86,68.73,73.424,78.02,82.71,87.39,91.08,95.74,99.05]){
    const y=x<62.7?.066:-.415;
    B(x-.092,y,4.761,x+.084,y+.227,5.056,black);
    B(x-.069,y-.056,4.743,x+.071,y+.134,4.828,lamp);
  }
  for(let i=0;i<13;i++)B(50.605+i*.865,.106,3.443,50.683+i*.865,.142,5.146,brick);
  // Bronze university seal on the north wall. Approximate raised mark.
  const x=63.718,z=7.232;
  rod(v(x,-.202,z),v(x,-.373,z),1.334,copper,40);
  rod(v(x,-.364,z),v(x,-.394,z),1.243,brass,40);
  rod(v(x,-.391,z),v(x,-.409,z),1.012,copper,40);
  for(let j=0;j<56;j++){
    const t=tau*j/56;
    rod(v(x+1.093*Math.cos(t),-.399,z+1.093*Math.sin(t)),v(x+1.093*Math.cos(t),-.421,z+1.093*Math.sin(t)),.043,brass,5);
  }
  text('OCAD',x,-.427,z,1.549,.419,brass);
}

// South studio block under the flying exit. Recent waterproof wall
// panels have a multicolour composition. Geometric colour regions here
// denote its footprint only. Hand-painted symbols remain untranscribed.
function butterfieldFront(){
  B(0,.018,.083,39.107,3.805,.493,beige);
  const windows=[[4.661,7.521],[10.967,13.821],[17.251,20.144],[23.549,26.411],
                [29.919,32.767],[35.622,39.108]];
  let prev=0;
  for(let [j,[a,b]] of windows.entries()){
    B(prev,.014,.489,a,3.769,5.329,auburn);
    if(j===5){
      fittedDoor(a,b,.094,.277,3.166,graphite,matte,true);
      studio(a,b,.112,3.166,5.335,2,j,dark);
      B(a,.31,.087,b,3.785,.281,beige);
      B(a,3.761,.261,b,3.894,5.346,dusk);
      B(a-.079,-.076,5.329,b+.059,.324,6.018,rose);
      text('MAIN BUILDING',a+1.313,-.082,5.687,1.911,.191,white);
      text('100',b-.473,-.083,5.681,.721,.314,white);
    }else{
      studio(a,b,.066,.503,5.342,2,j,graphite);
      for(let k=0;k<3;k++){
        const z=1.517+k*1.246;
        B(a,-.011,z,b,.21,z+.042,black);
      }
    }
    prev=b;
  }
  B(0,.019,5.316,35.78,3.853,6.707,auburn);
  B(35.686,.019,5.913,39.107,3.853,6.707,auburn);
  B(-.017,-.086,5.308,39.12,.233,5.441,beige);
  B(0,.017,6.685,1.456,3.744,11.909,auburn);
  B(1.442,.017,9.409,35.721,3.75,10.813,auburn);
  B(0,.017,11.801,39.109,3.739,13.8,auburn);
  B(38.941,.012,6.663,39.11,3.861,11.872,graphite);
  for(let j=0;j<8;j++){
    const a=div(j,8,1.453,35.721),b=div(j+1,8,1.453,35.721);
    studio(a,b,.046,6.707,9.41,3,j,graphite);
    studio(a,b,.05,10.802,11.809,2,j+3,graphite);
    if(j<7)for(let x=a+.239;x<b;x+=.241)panel(x,x+.011,.088,7.518,9.317,lead);
    for(let i=0;i<=8;i++)panel(a,b,.084,7.424+.214*i,7.439+.214*i,lead);
  }
  studio(35.726,38.929,.015,6.695,11.829,2,3);
  for(let z of [7.554,8.621,10.014,11.179])B(35.691,.021,z,38.957,.174,z+.072,black);
  // Ground and spandrel colour blocks. Mask openings separately.
  let m=0;
  for(let [a,b] of windows){
    if(a<34.123){
      const c=m+(a-m)*.372;
      panel(m+.018,a-.018,-.041,.521,5.285,cobalt);
      tri(v(m+.018,-.066,5.279),v(a-.027,-.066,5.279),v(c,-.066,2.517),azure);
      tri(v(c,-.071,3.546),v(m+.018,-.071,.526),v(a-.023,-.071,.526),rose);
      panel(c-.067,c+.028,-.086,.523,5.284,jade);
    }
    m=b;
  }
  for(let i=0;i<22;i++){
    const a=div(i,22,1.421,35.634),b=div(i+1,22,1.421,35.634);
    for(let [z,h,front] of [[5.472,6.668,cobalt],[9.485,10.758,azure],[11.844,12.444,yellow]]){
      const c=(a+b)/2;
      panel(a,b,-.019,z,h,front);
      tri(v(c,-.036,h-.013),v(a+.014,-.036,z+.006),v(b-.005,-.036,z+.006),
          (z>11?[azure,teal,ocean]:z>9?[clover,yellow,orange,teal]:[ocean,azure,white])[i%(z>9&&z<11?4:3)]);
    }
  }
  B(.049,-.063,13.712,39.177,.218,13.864,foil);
  B(0,.441,13.699,39.112,9.538,18.604,graphite);
  for(let j=0;j<26;j++){
    const z=13.821+.1825*j;
    B(0,.389,z,39.101,.478,z+.052,lead);
    for(let x of [0,39.107])B(x-.062,.408,z,x+.066,9.467,z+.057,dark);
  }
  for(let x of [0,6.572,12.997,19.523,25.89,32.571,39.106])B(x-.043,.357,13.799,x+.059,.521,18.607,graphite);
  B(-.083,.312,18.538,39.215,9.615,18.689,zinc);
}
const jade=new M(0x7ccb9a,.346);
function returnWall(w,side){
  if(side===1){
    // The west service wall behind the children's ground is blind brick
    // up to the opening course. See 100 McCaul, eastward from the play
    // fountain. LiDAR shows no higher continuous west parapet.
    B(0,.033,.088,w,3.818,1.113,beige);
    B(.034,.033,1.113,w-.062,3.819,13.366,auburn);
    B(0,-.024,1.053,w,.164,1.184,beige);
    B(0,-.147,13.379,w,.316,13.788,iron);
    B(.219,-.017,13.776,w-.431,.266,13.826,lead);
    for(let x of [.446,11.276,24.061,38.897,45.812]) {
      rainpipe(x,-.086,.38,13.784,.046,graphite);
      B(x-.063,-.042,1.172,x+.051,.181,13.65,wine);
    }
    B(17.981,-.042,4.956,34.682,.045,5.896,graphite);
    for(let j=0;j<16;j++){
      const a=div(j,16,18.041,34.622),b=div(j+1,16,18.041,34.622);
      panel(a+.041,b-.047,-.054,5.033,5.804,veil);
      B(a,-.116,4.967,a+.048,-.042,5.887,black);
    }
    for(let [a,b,h] of [[8.241,12.863,3.744],[27.711,31.96,4.077]]){
      B(a,-.099,.224,b,.121,h,graphite);
      frame(a,b,-.183,.235,h,.071,.134,lead);
      for(let j=0;j<Math.floor((h-.389)/.114);j++)B(a+.074,-.157,.329+j*.114,b-.074,-.106,.388+j*.114,dark);
      B(a-.193,-1.149,h+.039,b+.181,.069,h+.191,lead);
      for(let x of [a-.051,b+.069])rodZ(x,-.408,.176,1.133,.066,yellow,9);
    }
    for(let x of [2.605,3.592,35.217,36.417]){
      B(x,-.062,2.893,x+.849,.026,3.877,graphite);
      for(let i=0;i<12;i++)B(x+.036,-.095,2.969+i*.072,x+.816,-.031,3.004+i*.072,lead);
    }
    B(37.751,-.102,.19,39.343,.041,2.826,dark);
    B(37.843,-.122,.283,39.251,-.091,2.737,graphite);
    B(38.958,-.161,1.117,39.107,-.119,1.197,pewter);
    B(37.776,-.281,2.876,39.316,.139,3.057,black);
    B(37.865,-.236,2.846,39.008,-.074,2.917,lamp);
    return;
  }
  const end=w-.356, start=.403, lower=side===1?1.195:1.768;
  const count=[8,7,4,5][side];
  B(side===3?.034:0,.032,.116,w,3.838,lower,side===0?beige:brick);
  B(side===3?.034:0,.032,lower,start,3.815,11.993,auburn);
  B(end,.032,lower,w,3.814,11.993,auburn);
  B(side===3?.034:0,.031,11.889,w,3.812,13.366,auburn);
  for(let i=0;i<count;i++){
    const l=div(i,count,start,end),r=div(i+1,count,start,end);
    const pier=side===2?.371:side===3?.523:.891;
    const a=l+pier,b=r-pier;
    const service=i===(side===1?3:count-2);
    if(service){
      B(l,-.019,.14,r,3.823,11.951,brick);
      B(a,-.073,.18,b,.264,3.411,graphite);
      frame(a,b,-.126,.184,3.477,.091,.184,zinc);
      for(let j=0;j<31;j++)B(a+.08,-.113,.303+j*.097,b-.081,-.081,.354+j*.097,lead);
      B(a-.327,-1.043,3.473,b+.038,.329,3.666,zinc);
      for(let x of [a-.157,b+.087])rodZ(x,-.516,.136,1.081,.074,yellow,10);
      rainpipe(a-.219,-.161,.287,13.923,.067,graphite);
      for(let j=0;j<3;j++){
        const z=6.727+1.344*j;
        B(a,-.041,z,b,.062,z+.917,graphite);
        for(let s=.032;s<.895;s+=.083)B(a+.038,-.076,z+s,b-.033,.031,z+s+.036,dark);
      }
      continue;
    }
    B(l,.032,lower,a,3.818,11.909,auburn);
    B(b,.032,lower,r,3.818,11.899,auburn);
    let z=lower;
    for(let [p,t] of [[lower,4.13],[5.273,7.83],[9.366,11.639]]){
      if(p>z)B(a,.036,z,b,3.828,p,brick);
      if(side===3&&i%2===0||side===2&&i===1||side===0&&i%2&&t<6)
        B(a,.034,p,b,3.841,t,auburn);
      else studio(a,b,.043,p,t,Math.max(2,Math.floor((b-a)/1.119)),i+side);
      z=t;
    }
    B(a,.036,z,b,3.826,11.939,brick);
  }
  B(0,-.113,13.384,w,.217,13.659,graphite);
}
function building(){
  // Independent indoor surfaces keep views through glass from picking up
  // back walls on the far side of the building.
  // Seal into the underside of the 13.301–13.761 m membranes. The
  // interior back walls used to protrude 10 mm above the roof finish.
  B(3.737,6.073,.108,98.387,32.863,13.369,dusk);
  B(3.731,3.753,.108,21.947,7.353,13.369,dusk);
  B(41.109,3.784,.108,98.444,7.098,13.369,dusk);
  B(3.734,32.854,.108,64.516,35.422,13.369,warmWall);
  B(64.378,35.356,.179,64.516,39.101,13.559,brick);
  access();
  foyer();
  brickStreet();
  span([0,39.108],[0,0],butterfieldFront);
  B(.038,-.029,5.74,6.499,.33,13.562,auburn);
  B(.032,-.063,13.712,6.542,.423,13.864,foil);
  span([102.117,-.241],[102.117,36.58],w=>returnWall(w,3));
  span([102.118,36.582],[64.49,36.581],w=>returnWall(w,0));
  span([64.49,39.101],[46.365,39.108],w=>returnWall(w,2));
  span([46.367,39.108],[0,39.108],w=>returnWall(w,1));
}
function plant(){
  // The underlying membranes have different median elevations. The
  // southern wedge under Sharp has sparse returns, so its contour
  // follows the sill line at the central riser.
  const p=[[0,0],[46.36,0],[46.36,39.11],[0,39.11]];
  const q=[[46.36,0],[62.68,0],[62.68,-.232],[102.13,-.231],[102.13,36.582],
    [64.496,36.582],[64.496,39.11],[46.36,39.11]];
  slab(p,13.297,13.761,shell,roof);
  slab(q,13.301,13.469,shell,roof);
  rim(p,13.724,13.847,.179,zinc);
  rim(q,13.442,13.633,.164,zinc);
  collegePlant();
}
export function college(){
  group('OCAD / 100 McCaul · porch, teaching rooms and Butterfield elevation');
  place(v(...collegeOrigin),v(...collegeAxis),building);
  group('OCAD / six-wing roof, sawlights and service trunking');
  place(v(...collegeOrigin),v(...collegeAxis),plant);
}

// The bold geometric lettering crosses, and occludes, the glazing bars.
// Strokes have flat faces. S curves and the round O are cut as annular
// segments, with identical radii on their inner and outer faces.
function universityType(){
  const z=7.827,s=1.116;
  const seq='OCADUNIVERSITY';
  const widths=[1.08,1.035,1.063,1.019,.937,.934,.253,.967,.816,.887,.813,.253,.872,.987];
  let a=23.739;
  const scale=15.653/(widths.reduce((sum,n)=>sum+n,0)+13*.174);
  for(let j=0;j<seq.length;j++){
    const t=seq[j],w=widths[j]*scale,m=j<4?white:blackPad;
    const pt=(x,y,d=0)=>v(a+w*x,-.102-d,z+s*y);
    const seg=(x,y,X1,Y1,e=.242)=>beam(pt(x,y),pt(X1,Y1),.038,e,m,Y);
    const arch=(x,y,r,h,lo,hi,g=.229)=>{
      const at=(u,d)=>pt(x+(r+d/w)*Math.cos(pi*u),y+(h+d/s)*Math.sin(pi*u));
      const n=Math.ceil((hi-lo)*16);
      for(let k=0;k<n;k++){
        const a=div(k,n,lo,hi),b=div(k+1,n,lo,hi);
        const p=at(a,-g*.5),q=at(a,g*.5),r=at(b,g*.5),t=at(b,-g*.5);
        const off=Y.scale(-.019);
        quad(p.add(off),q.add(off),r.add(off),t.add(off),m);
        quad(p.sub(off),t.sub(off),r.sub(off),q.sub(off),m);
        quad(q.add(off),q.sub(off),r.sub(off),r.add(off),m);
        quad(p.add(off),t.add(off),t.sub(off),p.sub(off),m);
      }
    };
    switch(t){
      case 'O':arch(.5,.5,.398,.407,0,2,.269);break;
      case 'C':arch(.509,.5,.402,.407,.187,1.82,.251);break;
      case 'A':seg(.105,.028,.47,.97,.263);seg(.9,.029,.53,.971,.262);seg(.248,.308,.776,.308,.216);break;
      case 'D':seg(.124,.006,.124,.992,.264);arch(.459,.5,.438,.386,-.5,.5,.254);
        seg(.114,.11,.46,.11);seg(.114,.888,.46,.888);break;
      case 'U':seg(.126,.408,.126,1,.259);seg(.873,.408,.873,1,.259);arch(.5,.413,.374,.307,1,2,.262);break;
      case 'N':seg(.121,0,.121,1,.244);seg(.879,0,.879,1,.244);seg(.139,.93,.843,.062,.234);break;
      case 'I':seg(.5,0,.5,1,.254);break;
      case 'V':seg(.099,.97,.474,.027,.257);seg(.506,.025,.911,.968,.257);break;
      case 'E':seg(.143,0,.143,1,.239);for(let p of [.105,.509,.887])seg(.133,p,p===.509?.797:.993,p,.226);break;
      case 'R':seg(.136,.013,.136,.998,.251);seg(.134,.893,.59,.893,.235);
        arch(.585,.662,.288,.231,-.5,.5,.245);seg(.13,.437,.598,.437,.229);seg(.544,.475,.911,.046,.252);break;
      case 'S':arch(.498,.716,.337,.189,.189,1.457,.222);arch(.495,.294,.364,.194,-.881,.426,.231);
        seg(.42,.535,.586,.485,.222);break;
      case 'T':seg(.005,.892,.999,.892,.221);seg(.507,.012,.507,.918,.257);break;
      case 'Y':seg(.071,.948,.525,.446,.253);seg(.472,.448,.923,.958,.256);seg(.494,.002,.494,.533,.258);
    }
    a+=w+.174*scale;
  }
}
