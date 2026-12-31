// South podium w34545829, hotel wing w963790721 and the four-storey
// service return w963790732. Independent scans see 4.22 m bays and a
// 2.65 m pitch on the south, followed by the taller mechanical registers.
import {
  v,B,M,group,bay,span,pole,rod,quad,plate,slab,strip,tube,ring,TAU,X,Y,Z,
  concrete,grout,steel,nickel,brass,white,bronze,led,warm,guard,gasket,emitter,
  bitumen,vision,aluminium,pane,type,sides,ccw,curtain,Dice,between,
} from './construction.js';
import { square,through,westPodium as westElbow } from './precinct-plan.js';

const chalk=new M(0xd4cec3,.0213),sand=new M(0xbfb7aa,.0212),stone=new M(0xa8a29b,.0213),
  cloud=new M(0x9a9991,.49),jade=new M(0x799b9f,-7.47),dark=new M(0x272f34,.329),
  brown=new M(0x76624e,.416),putty=new M(0xdfd9c9,.27),blueGrey=new M(0x586d7c,-7.58),
  ice=new M(0xb6c7c4,-7.57),grey=new M(0x697074,.374),slate=new M(0x565a61,.412),
  buff=new M(0xafa591,.0216),opaque=new M(0xbdb5a4,.0215),smoke=new M(0x5f7880,-7.71),
  beam=new M(0x9b9282,.0213),shade=new M(0x87837a,.316),teal=new M(0x406367,.353),
  office=new M(0xe8d4a6,.861),night=new M(0xa4a69a,.82),linen=new M(0xe8e4d9,.0218);
const hotel=[[1436.389,-1116.307],[1491.689,-1115.897],[1491.604,-1104.619],
  [1466.884,-1104.982],[1464.421,-1105.2],[1464.415,-1103.894],
  [1457.964,-1104.077],[1457.998,-1105.153],[1436.343,-1105.322]];
const returnWalls=[[1421.691,-1105.334],[1457.998,-1105.153],[1457.614,-1082.584],[1421.549,-1082.918]];
const eastElbow=[[1463.997,-1121.375],[1491.054,-1121.296],[1491.604,-1104.619],[1463.997,-1105.153]];
const lip=[[1434.03,-1126.314],[1433.94,-1119.361],[1439.51,-1119.215],[1439.527,-1121.726],[1504.668,-1121.649]];
const rooms=13,H=30.076;
function bulkhead(x,y,l,d,z,t,m=cloud){
  B(x,y,z,x+l,y+d,z+t,m);
  B(x-.046,y-.073,z+t-.046,x+l+.041,y+d+.067,z+t+.043,nickel);
  B(x+.017,y-.016,z+.092,x+l-.026,y+.006,z+t-.176,steel);
  for(let j=0;j<Math.floor((t-.28)/.097);j++)
    B(x+.05,y-.064,z+.155+j*.097,x+l-.052,y+.034,z+.192+j*.097,grey);
  for(let j=0;j<Math.floor(l/.93);j++){
    const a=x+.53+j*.93;
    B(a-.019,y-.079,z,a+.019,y+.019,z+t-.051,aluminium);
  }
}
function sleepingRooms(a,b,n,side){
  const f=bay(a,b),w=f.n/n;
  const rnd=new Dice(n*281+(side?18177:715));
  f.front(0,f.n,.972,9.349,H-.017,shade);
  for(let i=0;i<n;i++){
    const l=i*w,r=l+w,panel=rnd.pick([chalk,concrete,putty,chalk]);
    f.box(l+.003,-.017,9.302,l+.534,.417,23.675,panel);
    f.box(r-.497,-.022,9.304,r-.003,.422,23.675,panel);
    f.box(l+.09,-.045,9.321,l+.105,-.011,23.668,stone);
    for(let k=0;k<5;k++){
      const z=10.347+2.648*k,h=z+1.703;
      const x=l+.539,u=r-.503;
      f.box(x,.01,z-.954,u,.43,z+.006,k%2?concrete:chalk);
      f.box(x-.057,-.078,z-.079,u+.06,.304,z+.053,putty);
      f.box(x-.023,-.03,h-.013,u+.017,.286,h+.07,stone);
      const t=x+(u-x)*(side?.526:.386);
      f.front(x+.034,u-.036,.208,z+.047,h-.026,side?blueGrey:i%4===3?ice:jade);
      const fraction=(i+k*5)%13,nightlight=fraction===0||fraction===6;
      f.front(x+.011,u-.011,.674,z,h,nightlight?office:fraction===4?night:dark);
      const curtain=rnd.sample(.131,.688);
      f.front(x+.023,x+curtain,.391,z+.017,h-.017,linen);
      f.front(u-curtain*.608,u-.021,.392,z+.037,h-.033,opaque);
      if(fraction%3===2)f.front(t+.05,u-.048,.447,h-.404,h-.04,putty);
      for(const [j,c]of [x+.026,t,u-.025].entries()){
        f.box(c-.036,.127,z,c+.036,.319,h,j===1?cloud:aluminium);
        f.box(c-.008,.102,z,c+.009,.157,h,nickel);
      }
      f.box(x+.079,.119,h-.111,u-.067,.177,h-.064,aluminium);
      if(!side&&i%4===1)f.box(x+.018,.101,z+.372,t-.022,.224,z+.41,steel);
    }
    // A broad bank of dark mechanical louvres sits above the lighter
    // punched windows. The upper line changes height near the east end.
    const m=l+.563,z=i%3===2&&!side?24.083:23.671;
    f.box(l+.003,-.019,23.574,r-.004,.222,23.74,sand);
    f.box(l+.017,.013,23.742,r-.016,.328,29.988,cloud);
    f.front(m,r-.55,-.054,z,28.841,slate);
    for(let j=0;j<24;j++){
      const h=z+j*.196;
      f.box(m,-.132,h,r-.55,-.05,h+.048,shade);
    }
    f.box(m-.031,-.089,25.704,r-.507,-.019,26.648,stone);
    for(const u of [l+.013,m-.083,r-.580]){
      f.box(u,-.186,23.683,u+.077,.017,29.706,aluminium);
      f.box(u-.011,-.212,25.67,u+.089,.011,26.636,putty);
    }
    f.box(l+.013,-.128,28.691,r-.011,.317,30.021,stone);
    f.box(l+.012,-.111,23.497,r-.012,.16,23.694,putty);
  }
}
function suites(){
  group('Marriott • Trinity Square wing, 13 south bays and roof screen');
  sleepingRooms(hotel[0],hotel[1],rooms,false);
  sleepingRooms(hotel[1],hotel[2],3,true);
  sides(hotel,(a,b,j)=>{
    if(j<2)return;
    const f=bay(a,b);
    f.front(0,f.n,.104,9.29,H,stone);
    if(j===2)for(let k=0;k<5;k++)for(let i=0;i<6;i++){
      const z=10.358+2.643*k,x=i*f.n/6,l=x+.71,r=x+3.414;
      f.front(l,r,.036,z,z+1.621,blueGrey);
      f.front(l,r,.077,z,z+1.62,(i+k)%7===3?office:dark);
      for(const u of [l,l+.951,r])f.box(u-.034,-.047,z,u+.038,.072,z+1.613,nickel);
      f.box(l-.064,-.121,z-.053,r+.041,.183,z+.018,chalk);
    }
    if(f.n>1.96)for(const z of [13,18.4,23.686,26.742,29.819])f.box(0,-.069,z,f.n,.167,z+.085,concrete);
  });
  slab(hotel,29.817,H,stone,concrete,concrete);
  strip(hotel,.239,-.066,H-.064,30.592,cloud,stone,grout,true);
  strip(hotel,.276,-.106,30.591,30.682,nickel,steel,cloud,true);
  // Four individual bright housings in the May 2023 point cloud and
  // on the 2025 orthophoto. 142199 and 142200 are surveyed cap
  // outlines on the bridge, not additional 30-m shafts in the lane.
  for(const [x,y,l,d,c]of [[1461.422,-1107.613,.806,.839,1.103],
    [1461.762,-1113.56,.971,.947,1.149],[1458.894,-1107.638,.972,.921,1.132],
    [1464.116,-1107.641,.772,.908,.819]]){
    B(x-l*.417,y-d*.415,H-.016,x+l*.414,y+d*.416,H+.228,steel);
    B(x-l*.437,y-d*.444,H+.222,x+l*.448,y+d*.449,H+c-.118,slate);
    for(let k=0;k<7;k++){
      const u=H+.237+(c-.371)*k/7;
      B(x-l*.474,y-d*.483,u,x+l*.462,y+d*.477,u+.048,aluminium);
    }
    B(x-l*.5,y-d*.5,H+c-.131,x+l*.5,y+d*.5,H+c,putty);
    for(const p of [-.381,.381])for(const k of [-.368,.368])
      pole(x+l*p,y+d*k,H+c-.009,H+c+.018,.017,nickel,5);
  }
  span(hotel[0],hotel[1],n=>{
    for(let j=0;j<23;j++)B(.553+2.356*j,.242,H, .578+2.356*j,10.502,H+.015,beam);
    for(let j=1;j<5;j++)B(.257,2.195*j,H,n-.273,2.195*j+.028,H+.012,shade);
    // West service box and short insulated duct follow the 2025 aerial.
    bulkhead(4.247,4.788,1.882,2.984,H,.864);
    bulkhead(8.189,3.136,2.447,2.481,H,.606);
    B(6.117,5.338,H+.119,9.771,6.431,H+.551,aluminium);
    B(9.201,4.361,H+.166,10.626,5.97,H+.518,cloud);
    for(let j=0;j<7;j++)B(6.284+.466*j,5.326,H+.537,6.354+.466*j,6.449,H+.584,nickel);
    for(const [u,t]of [[3.39,3.439],[6.026,8.443],[9.289,2.34],[10.871,2.342],
      [17.676,2.374],[19.276,2.41],[19.281,9.012],[17.674,8.998],[29.869,8.911],
      [30.252,2.219],[36.369,2.26],[51.973,9.311],[51.871,2.37],[53.846,2.362]]){
      pole(u,t,H,H+.25,.203,aluminium,10);
      pole(u,t,H+.232,H+.292,.24,nickel,10);
      pole(u,t,H+.292,H+.308,.145,dark,10);
    }
    for(const [u,t]of [[39,2.19],[39.068,8.872],[40.909,2.196],[40.883,8.842],[33.772,2.144],[33.712,8.811]])
      bulkhead(u,t,1.036,.691,H,.864);
    B(43.081,.372,H,44.231,9.608,H+.181,aluminium);
    B(44.164,8.927,H+.018,49.761,9.571,H+.368,cloud);
    bulkhead(48.032,5.719,4.681,2.284,H,.875,aluminium);
    B(48.451,6.472,H+.61,52.269,7.389,H+1.172,nickel);
    B(49.223,4.117,H+.038,50.121,9.764,H+.849,aluminium);
  });
  // Roof returns at the two independent 2025 inventory locations.
  for(const [x,y]of [[1473.99,-1111.028],[1473.927,-1107.924]]){
    B(x,y,H,x+.77,y+1.507,H+.264,cloud);
    B(x+.053,y+.067,H+.249,x+.708,y+1.42,H+.278,dark);
    for(let i=0;i<9;i++)B(x+.076,y+.116+i*.142,H+.278,x+.657,y+.162+i*.142,H+.312,nickel);
  }
}
function westAnnex(){
  group('575 Bay • east service return and recessed parkade levels');
  const [a,b,c,d]=returnWalls,R=23.434;
  slab(returnWalls,R-.231,R,shade,concrete,concrete);
  strip(returnWalls,.286,-.058,R-.037,R+.388,stone,grout,concrete,true);
  strip(returnWalls,.329,-.081,R+.388,R+.518,aluminium,nickel,grout,true);
  curtain(a,b,.079,R-.227,stone);curtain(c,d,.078,R-.227,buff);
  for(const [i,x,y]of [[0,b,c],[1,d,a]]){
    const f=bay(x,y),w=f.n;
    f.front(0,w,1.673,.112,R-.171,dark);
    f.box(0,.008,.078,w,.546,2.314,stone);
    f.box(0,.038,2.31,w,.628,7.422,concrete);
    for(const z of [.453,1.486,2.285,3.251,4.19,5.2,6.22,7.341])f.box(.025,-.024,z,w-.025,.081,z+.031,edge);
    for(let j=0;j<9;j++){
      const u=(j+.173)*w/9;
      f.box(u-.023,-.038,2.327,u+.024,.098,7.396,grout);
    }
    for(const [j,z]of [7.41,10.751,14.049,17.363,20.544].entries()) {
      const h=j===4?23.417:z+3.329;
      f.box(0,.03,z,w,1.826,z+.279,stone);
      f.box(0,-.052,z+.278,w,.441,z+.995,j%2?chalk:concrete);
      f.box(0,-.124,z+.993,w,.481,z+1.094,nickel);
      for(let k=0;k<12;k++){
        const u=(k+.412)*w/12;
        f.box(u-.048,.131,z+1.062,u+.044,.247,h,steel);
      }
      for(let m=0;m<5;m++)f.box(0,.138,z+1.21+.337*m,w,.262,z+1.252+.337*m,cloud);
      if(j%2===i)f.front(.29,w-.223,1.228,z+2.833,z+2.903,led);
    }
    for(let j=0;j<=4;j++){
      const u=.211+(w-.429)*j/4;
      f.box(u-.204,-.087,7.426,u+.212,1.712,R-.186,concrete);
    }
    if(i===0){
      // Service grille facing the pedestrian bypass.
      f.front(2.311,6.331,-.056,1.351,3.906,cast);
      for(let j=0;j<22;j++)f.box(2.39,-.123,1.407+j*.112,6.251,-.047,1.442+j*.112,grey);
      f.box(15.321,-.097,.218,17.991,.021,3.046,steel);
      f.box(15.396,-.123,.235,17.874,-.087,2.954,grey);
      f.box(16.701,-.141,.24,16.752,-.112,2.994,dark);
      f.box(16.358,-.218,1.178,16.691,-.093,1.279,nickel);
    }
  }
  for(let i=0;i<17;i++)B(1422.663+i*2.121,-1104.773,R,1422.692+i*2.121,-1083.194,R+.018,stone);
  for(let i=0;i<9;i++)B(1421.992,-1103.652+i*2.329,R,1457.281,-1103.631+i*2.329,R+.016,stone);
  bulkhead(1422.116,-1092.346,2.884,8.736,R,3.088,aluminium);
  bulkhead(1425.432,-1093.908,3.066,3.158,R,3.036);
  bulkhead(1429.422,-1090.638,5.505,2.694,R,2.145,white);
  B(1424.978,-1089.525,R+.352,1438.847,-1088.44,R+2.143,aluminium);
  B(1433.92,-1093.293,R+.233,1437.073,-1089.272,R+2.182,cloud);
  B(1428.234,-1092.467,R+.337,1436.734,-1091.551,R+2.041,white);
  for(let j=0;j<13;j++)B(1425.11+j*.992,-1089.559,R+2.091,1425.171+j*.992,-1088.4,R+2.187,cloud);
  for(const [x,y]of [[1426.831,-1095.127],[1431.074,-1094.973],[1434.562,-1094.479],[1437.931,-1090.189]]){
    pole(x,y,R,R+.944,.294,grey,16);pole(x,y,R+.94,R+1.012,.358,nickel,16);
  }
  // Glazed strip at the southern parapet.
  B(1444.511,-1102.916,R,1457.118,-1100.552,R+.325,steel);
  B(1444.577,-1102.882,R+.307,1457.045,-1100.598,R+.349,blueGrey);
  for(let k=0;k<12;k++)B(1444.628+k*1.097,-1102.881,R+.314,1444.687+k*1.097,-1100.602,R+.421,cloud);
}
const cast=new M(0x333538,.4), edge=new M(0x918d83,.389);
function hotelLevel(a,b,count,service){
  const f=bay(a,b),n=f.n,w=n/count;
  f.front(0,n,.866,.141,9.583,teal);
  for(let j=0;j<count;j++){
    const p=j*w,q=(j+1)*w,t=j%2?.081:.016;
    f.box(p+.009,-.042,.104,q-.007,.312,.683,stone);
    f.box(p+.009,-.048,3.656,q-.008,.178,4.457,concrete);
    f.box(p+.008,-.051,6.835,q-.008,.171,9.545,stone);
    f.box(p,-.055,.662,p+.249,.493,6.912,concrete);
    f.box(q-.226,-.059,.663,q,.494,6.926,concrete);
    if(service&&j===count-2) {
      f.box(p+.19,.253,.196,q-.23,.443,3.603,dark);
      f.box(p+.184,-.246,.157,q-.212,.278,.553,brown);
      f.box(p+.184,-.219,3.198,q-.212,.297,3.611,brown);
      for(let i=0;i<2;i++){
        const x=p+.283+i*(w*.5-.266);
        f.front(x,x+w*.5-.331,-.195,.553,3.204,jade);
        const a=x+w*.5-.331;
        for(const t of [x-.047,a-.005]) {
          f.box(t-.026,-.249,.189,t+.049,.126,3.616,dark);
          f.box(t-.014,-.258,.231,t+.026,-.233,3.526,nickel);
        }
        for(const t of [.501,3.141,3.518])f.box(x-.011,-.263,t,a+.01,-.173,t+.074,slate);
        f.box(x+.254,-.352,1.103,a-.263,-.307,1.182,aluminium);
        for(const X of [x+.308,a-.328])f.box(X-.027,-.343,1.114,X+.036,-.149,1.175,steel);
        for(const t of [.941,2.652])f.box(x-.049,-.284,t,x+.036,-.232,t+.138,nickel);
        f.box(a-.391,-.257,.524,a-.368,.051,3.204,shade);
        f.front(x+.039,x+w*.5-.352,-.194,3.224,3.526,night);
      }
      f.box(p+.103,-.398,3.62,q-.113,.127,4.201,teal);
      // Service name follows the City record. Typography provisional.
      span(a,b,()=>type('14',p+w*.5,-.418,3.901,.518,.297,white,2,.024));
    } else {
      for(let j0=0;j0<3;j0++) {
        const x=p+.263+j0*(w-.486)/3,Y=x+(w-.49)/3-.043;
        f.front(x,Y,.089,.639,3.672,t?jade:smoke);
        f.front(x+.002,Y,.558,.632+t,3.678,j0===0?stone:shade);
        f.box(x-.036,.009,.663,x+.023,.289,3.741,nickel);
        if(service)for(let k=0;k<3;k++){
          const z=.833+j0*.093+k*.191;
          f.front(x+.089,Y-.078,.134,z,z+.099,[brown,teal,cloud][k]);
        }
        if(!service&&j%3===0)for(let i=0;i<8;i++)f.front(x,Y,.149,1.751+i*.212,1.846+i*.212,putty);
      }
    }
    for(let k=0;k<3;k++){
      const x=p+.268+k*(w-.489)/3;
      f.front(x,x+(w-.489)/3-.042,.104,4.428,6.921,j%4===1?smoke:jade);
      f.box(x-.044,-.001,4.416,x+.021,.188,6.945,cloud);
      if((j+k)%3===0)f.front(x,x+(w-.489)/3-.042,.191,4.47,6.133,office);
    }
    for(const z of [3.541,4.438,6.774,7.621,8.715])f.box(p+.011,-.106,z,q-.01,.294,z+.036,shade);
    if(j%3===2){
      f.box(p-.033,-.105,.13,p+.233,.429,9.611,stone);
      f.box(p-.04,-.132,1.871,p+.243,.248,1.939,nickel);
    }
  }
}
function coveredWalk(){
  group('Trinity Square • hotel underpass, podium and day care frontage');
  const [l,b,r,t]=through,H=9.646,h=4.319;
  for(const [corner,base]of [[westElbow,H],[eastElbow,H]]){
    slab(corner,base-.163,base,stone,concrete,grout);
    sides(corner,(a,u,i)=>{
      if(corner===westElbow&&(i===5||i===6)||corner===eastElbow&&(i===0||i===3))return;
      curtain(a,u,.117,H-.151,buff);
    });
  }
  hotelLevel(westElbow[5],westElbow[6],5,false);
  hotelLevel(eastElbow[0],eastElbow[1],6,true);
  // The void, its support surfaces and both portals sit on the same line
  // as the north-bound mapped walk. Keep the soffit out of head clearance.
  B(l-.017,b,h,r+.017,t+.91,9.646,chalk);
  for(const a of [l,r]){
    const s=a===l?-1:1;
    B(a+s*.013,b-.053,.11,a+s*.282,t+.048,h,concrete);
    for(let j=0;j<10;j++)B(a+s*.091,b-.047,.328+.359*j,a-s*.031,t,.354+.359*j,shade);
    B(a-s*.069,b-.056,.134,a+s*.208,t+.032,.513,stone);
    for(let j=0;j<6;j++)B(a-s*.122,b+.184+j*3.19,.393,a+s*.242,b+.506+j*3.19,h,putty);
    B(a-s*.191,b-.089,h-.197,a+s*.108,t+.918,h+.183,steel);
    B(a-s*.332,b-.091,h-.244,a-s*.168,t+.91,h-.156,led);
  }
  for(let i=0;i<8;i++){
    const y=b+.199+i*2.271;
    B(l+.223,y,h-.11,r-.211,y+.111,h+.014,nickel);
    for(const x of [l+1.133,r-1.133]){
      B(x-.327,y+.613,h-.054,x+.331,y+1.021,h+.019,steel);
      B(x-.286,y+.659,h-.082,x+.283,y+.972,h-.047,led);
      if(i%3===1)emitter(v(x,y+.761,h-.099),5.62,1.563,0xffe4be);
    }
  }
  for(const y of [b-.067,t+.343]){
    B(l-.54,y-.119,.13,l-.084,y+.286,6.812,stone);
    B(r+.063,y-.119,.13,r+.556,y+.286,6.812,stone);
    B(l-.581,y-.126,4.104,r+.598,y+.406,4.537,putty);
    B(l+.038,y-.072,4.637,r-.084,y+.149,6.817,cloud);
    for(let j=0;j<5;j++){
      const x=l+.076+j*.948;
      B(x,y-.118,4.692,x+.873,y+.051,6.728,j===1?smoke:jade);
    }
    B(l-.124,y-.083,6.968,r+.106,y+.119,8.843,concrete);
  }
  for(let k=0;k<3;k++) {
    const y=-1118.438+k*1.305;
    B(1439.971,y,H,1491.051,y+.031,H+.027,beam);
  }
  for(let j=0;j<25;j++)B(1440.441+j*2.012,-1121.42,H,1440.479+j*2.012,-1116.085,H+.031,edge);
  strip(lip,.342,-.363,9.433,10.036,concrete,stone,concrete);
  strip(lip,.377,-.399,10.017,10.121,aluminium,nickel,steel);
  const face=bay([1439.575,-1122.077],[1504.611,-1121.982]);
  for(let j=0;j<34;j++){
    const x=face.n*j/34;
    face.box(x+.004,-.019,8.412,x+face.n/34-.008,.712,9.488,stone);
    face.box(x+.003,-.035,9.441,x+face.n/34-.009,.076,9.544,cloud);
  }
  const annex=[[1491.034,-1121.461],[1504.871,-1121.366],[1504.871,-1105.124],[1491.651,-1105.151]];
  slab(annex,8.701,8.969,smoke,grout,concrete);
  sides(annex,(a,u,j)=>{
    if(j===3)return;
    curtain(a,u,.14,8.706,stone);
  });
  for(let j=0;j<8;j++){
    const x=1491.373+j*1.676;
    B(x,-1121.485,.186,x+.039,-1121.29,8.798,cloud);
  }
  for(let j=0;j<6;j++)B(1491.241,-1121.512,.641+j*1.331,1504.874,-1121.439,.667+j*1.331,grey);
  bulkhead(1496.262,-1108.443,5.012,2.752,8.967,2.703,aluminium);
  B(1498.434,-1113.846,9.044,1499.472,-1107.167,10.352,cloud);
  for(let j=0;j<5;j++)B(1498.404,-1113.621+j*1.142,9.771,1499.511,-1113.568+j*1.142,10.396,nickel);
}
export function northernWalk(){westAnnex();suites();coveredWalk()}

