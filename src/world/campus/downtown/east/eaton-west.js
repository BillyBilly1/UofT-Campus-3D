// MP2563 west terrace, James Street loading side and the low west end of
// the gallery. The nominal 6.7/16.4/24.4 m setback polygons are registered
// separately against the observed 2023 roof planes in the block datum.
import {
  v,B,M,group,span,bay,plate,slab,ccw,strip,curtain,pole,tube,rod,ring,
  tri,quad,nickel,white,aluminium,bronze,brass,concrete,grout,guard,led,
  gasket,steel,bitumen,TAU,X,Y,Z,sides,type,emitter,between,Dice,
} from './construction.js';
import { ring as rect } from './navigation.js';
import {westEnd,terrazzo} from './eaton-plan.js';
import { jamesAxis,cutoff,courtGrade } from './precinct-plan.js';
export const panel=new M(0xb6b5ac,.418),shadow=new M(0x26282b,.444),graphite=new M(0x363a3b,.447),
  rail=new M(0x9e9b96,.467),glaze=new M(0x53666d,-7.581),blue=new M(0x778e9b,-7.591),
  edge=new M(0x73767a,.491),cement=new M(0xa49f97,.0212),
  bronzeGlass=new M(0x7f8986,-7.672),ice=new M(0x8f9ca1,-7.507),darkGlass=new M(0x4a5b67,-7.594),
  silk=new M(0xbda992,.0218),salt=new M(0xd3cec4,.0212),smoke=new M(0x585657,.416),
  cladding=new M(0xc2b9a8,.0216),shade=new M(0x505359,.38),epdm=new M(0x99938d,.0214),
  bronzeTrim=new M(0x756956,.432),blinds=new M(0xa89b8b,.45),
  amber=new M(0xd1ac72,.827),black=new M(0x1b2024,.35);
const lower=[[1472.009,-1177.322],[1473.156,-1262.301],[1475.747,-1262.266],[1474.599,-1177.29]];
const mid=[[1474.599,-1177.29],[1475.747,-1262.266],[1480.547,-1262.202],[1480.499,-1258.621],
  [1481.032,-1258.614],[1480.164,-1190.352],[1479.631,-1190.359],[1479.583,-1186.245],
  [1483.164,-1186.203],[1483.17,-1186.733],[1494.342,-1186.594],[1494.23,-1177.045]];
const high=[[1494.23,-1177.045],[1494.342,-1186.594],[1483.17,-1186.733],[1483.164,-1186.203],
  [1479.583,-1186.245],[1479.631,-1190.359],[1480.164,-1190.352],[1481.032,-1258.614],
  [1480.499,-1258.621],[1480.547,-1262.202],[1512.09,-1262.3],[1511.093,-1176.836]];
const lowZ=5.441,midZ=14.115,highZ=21.867;
function ringCap(shape,z,d,top=epdm,side=cement,flash=panel){
  slab(shape,z-.211,z,top,side,grout);
  strip(shape,.143,.003,z-.066,z+d,side,side,side,true);
  strip(shape,.172,-.034,z+d-.008,z+d+.086,flash,rail,side,true);
}
function westNorth(){
  group('CF Toronto Eaton Centre • Trinity display wall and Mercatto terrace');
  // The October image shows three different glazing depths behind the
  // row of vines. Face three and the returns of the stair are not flat.
  span([westEnd,-1177.013],lower[0],w=>{
    const n=18;
    B(0,.886,-.16,w,1.021,14.059,shadow);
    B(0,.068,.051,w,.452,.786,cement);
    for(let j=0;j<n;j++){
      const x=j*w/n,u=(j+1)*w/n;
      const f=bay([x,0],[u,0]);
      const m=j<4?blue:j<12?bronzeGlass:darkGlass;
      f.front(.011,f.n-.012,.056,.753,4.277,m);
      f.front(.009,f.n-.008,.111,4.522,7.862,j%4===3?glaze:blue);
      f.front(.009,f.n-.009,.053,8.201,13.798,j===4||j===11?ice:glaze);
      f.front(.012,f.n-.012,.716,.761,4.271,j%4===1?smoke:graphite);
      if(j<15)for(let k=0;k<10;k++)f.box(.014,.364,4.793+.288*k,f.n-.014,.624,4.823+.288*k,blinds);
      f.box(.001,-.053,.632,.039,.231,4.27,shadow);
      f.box(.007,-.036,4.354,.04,.256,7.784,steel);
      f.box(.008,-.039,8.198,.039,.326,13.916,graphite);
      if(j%3===2)f.box(-.046,.411,.703,.084,.712,13.857,salt);
      for(const z of [1.967,3.376,8.822,12.804])f.box(.036,.003,z,f.n,.092,z+.027,shadow);
      f.box(.008,-.011,13.68,f.n-.012,.481,14.107,rail);
      if(j<6){
        f.box(.36,.461,1.414,1.333,.71,1.513,bronze);
        f.box(.39,.534,3.871,1.269,.677,3.923,amber);
      }
    }
    B(0,-.101,4.079,w,.889,4.56,graphite);
    B(0,-.153,4.271,w,.08,4.347,aluminium);
    B(0,-.133,7.74,w,.721,8.234,graphite);
    B(0,-.172,7.815,w,.061,7.887,metalLight);
    B(0,-.079,13.798,w,.287,14.143,salt);
    for(const x of [0,8.647,17.474,26.147,w-.041])
      B(x-.046,-.122,.213,x+.051,.271,7.769,steel);
    // In the photo the patio is screened. Furniture is behind the
    // continuous planter wall and remains unoccupied.
    for(let j=0;j<7;j++) {
      const x=3.582+j*3.181,z=courtGrade(westEnd-x,-1175.79);
      const t=.683;
      B(x-.193,t-1.593,z,x+.173,t-1.293,z+.12,steel);
      pole(x,t-1.435,z+.106,z+.673,.039,steel,7);
      B(x-.421,-1.123,z+.661,x+.401,-.451,z+.721,bronzeTrim);
      for(const k of [-1,1]){
        const u=x+k*.674;
        B(u-.171,-.936,z+.386,u+.182,-.557,z+.427,shade);
        for(const j of [-1,1])B(u+.102*k-.023,-.741+.141*j-.021,z,u+.102*k+.017,-.741+.141*j+.017,z+.806,nickel);
        B(u+.147*k-.041,-.944,z+.655,u+.147*k+.018,-.557,z+.881,shade);
      }
    }
  });
  // Short corner west of the existing projecting bridge.
  curtain([1511.094,-1176.851],[westEnd,-1177.013],5.361,14.196,slate);
  const f=bay(high.at(-1),high[0]);
  f.front(0,f.n,.472,14.059,21.722,graphite);
  for(let k=0;k<10;k++){
    const l=k*f.n/10,r=(k+1)*f.n/10;
    f.front(l+.004,r-.004,.046,14.583,20.846,k%3?blue:glaze);
    f.box(l-.037,-.051,14.527,l+.043,.26,20.912,steel);
    f.box(l-.016,-.084,14.402,r-.013,.394,14.679,aluminium);
    f.box(l+.004,-.004,20.737,r-.005,.741,21.791,cement);
  }
  for(const z of [17.211,19.616,20.741])f.box(0,-.059,z,f.n,.08,z+.065,steel);
}
const metalLight=new M(0xcccac5,.434),slate=new M(0x56555a,.392);
function service(){
  group('CF Toronto Eaton Centre • James Street ramp canopy and service wall');
  // The first part is the lower restaurant terrace. The next contains
  // the sloping parking access lid. South of it the low service strip
  // is continuous except for the glazed plant stair.
  const f=bay(lower[0],lower[1]);
  const n=f.n;
  f.box(.021,1.218,-.209,n,2.647,lowZ-.044,graphite);
  for(let j=0;j<8;j++){
    const x=1.619*j,l=x+.016,r=x+1.607;
    f.front(l,r,.063,.482,5.309,j%2===1?darkGlass:glaze);
    f.box(x-.049,-.062,.086,x+.038,.322,5.413,steel);
    f.box(x+.003,-.028,.077,r,.812,.663,cement);
    f.box(l,-.071,4.677,r,.368,4.996,graphite);
    f.box(l,.254,3.73,r,.699,3.944,blinds);
  }
  for(let j=0;j<8;j++){
    const x=j*1.619;
    f.box(x,-.13,5.105,x+1.618,.131,5.416,chalk);
    f.front(x,x+1.617,.112,5.381,13.904,j%2===1?blue:ice);
    f.box(x-.014,-.009,5.389,x+.036,.421,13.817,shadow);
    for(const z of [7.64,8.151,10.744,12.763])f.box(x,-.022,z,x+1.62,.146,z+.046,steel);
  }
  f.box(0,.177,5.149,12.96,2.803,14.021,shade);
  f.box(0,-.033,13.771,13.04,2.663,14.159,concrete);
  // Three independent service shutters are worksite obstacles. No fake
  // connection into the parking bay or the atrium behind the brick wall.
  const dock=(l,r,h)=>{
    f.box(l,.793,-.072,r,1.33,h,shadow);
    for(let i=0;i<27;i++){
      const z=.251+(h-.884)*i/27;
      f.box(l+.209,.426,z,r-.221,.611,z+(h-.911)/27-.007,i%5?rail:shade);
    }
    for(const u of [l+.114,r-.112]) {
      f.box(u-.086,-.072,.121,u+.097,.874,h,salt);
      f.box(u-.073,-.148,.158,u+.073,.014,1.094,amber);
      for(const t of [.35,.68,.988])f.box(u-.081,-.154,t-.052,u+.076,-.145,t+.036,shadow);
      f.box(u-.076,-.163,1.111,u+.065,-.028,1.318,bronze);
    }
    f.box(l,-.14,h-.672,r,.744,h,cement);
    f.box(l+.242,-.116,h-.582,r-.249,-.013,h-.215,steel);
    for(let i=0;i<5;i++)f.box(l+.341,-.131,h-.538+i*.062,r-.328,-.058,h-.5+i*.062,grey);
    f.box(l+.313,.041,h-.74,r-.324,.268,h-.664,led);
    f.bed(l,r,-.023,.467,.219,stone);
  };
  for(const [l,r]of [[12.963,16.294],[16.3,19.663],[19.675,23.149]])dock(l,r,4.736);
  for(const [x,h,t]of [[12.92,4.674,5.401],[13.93,5.318,5.854],[15.177,5.853,6.32],
    [16.438,6.315,6.785],[17.782,6.775,7.278],[19.09,7.282,7.812],[20.418,7.8,7.825],[21.79,7.799,7.83]]){
    f.box(x,.006,4.552,x+1.371,.421,h,slate);
    const a=f.p(x,-.048,h),b=f.p(x+1.381,-.048,t);
    quad(a,b,f.p(x+1.381,2.601,t),f.p(x,2.601,h),aluminium);
    quad(f.p(x,-.061,h-.203),f.p(x+1.381,-.061,t-.203),b,a,concrete);
  }
  const doors=[[27.895,31.421],[37.003,39.239],[48.817,51.891],[60.627,64.72],[77.176,80.789]];
  for(let j=0;j<26;j++){
    const x=23.152+(n-23.152)*j/26,r=23.152+(n-23.152)*(j+1)/26;
    const curtain=doors.some(([l,u])=>x>=l-.727&&x<=u+.187);
    f.box(x+.007,.063,-.269,r-.008,.418,5.396,cement);
    if(curtain){
      f.box(x+.106,.006,.181,r-.101,.128,3.702,graphite);
      f.box(x+.164,-.027,.225,r-.183,.05,3.636,j%2?steel:shade);
      f.box(x+.257,-.113,1.101,x+.629,-.034,1.179,aluminium);
      f.front(x+.876,x+1.663,-.061,1.799,2.354,darkGlass);
      f.box(x+.306,-.062,3.019,r-.236,.033,3.377,gasket);
      for(let k=0;k<5;k++)f.box(x+.342,-.073,3.081+k*.053,r-.286,-.03,3.109+k*.053,rail);
      f.box(x+.068,-.094,3.821,r-.066,.037,3.975,steel);
      f.box(x+.233,-.113,3.836,r-.169,-.068,3.933,led);
    }else{
      f.box(x+.007,-.011,.21,r-.012,.117,.762,stone);
      for(let k=0;k<4;k++)f.box(x+.01,.021,1.263+k*.842,r-.013,.082,1.28+k*.842,shade);
      if(j%4===1) {
        for(let k=0;k<3;k++)f.box(x+.672+k*.29,-.076,.184,x+.887+k*.29,.027,1.227,grey);
        f.box(x+.764,-.153,.88,x+.917,-.021,1.112,bronzeTrim);
      }
    }
    f.box(x-.023,-.068,.052,x+.056,.419,5.381,grout);
    f.box(x+.046,-.037,4.232,r-.016,.089,4.643,shade);
    f.box(x-.014,-.085,4.644,r+.008,.149,5.463,stone);
  }
  for(const x of [1.172,12.879,23.317,34.003,46.781,61.493,76.184,84.064]){
    tube(f.p(x,-.136,.366),f.p(x,-.136,5.196),.065,rail,8);
    tube(f.p(x,-.138,.393),f.p(x,-.289,.283),.072,grey,8);
    for(const z of [.659,1.88,3.111,4.778])f.box(x-.083,-.208,z,x+.086,.012,z+.046,steel);
  }
  // 2025 canopy edge falls to the vehicular approach. Service vent plain
  // and stair grille start just south of the loading doors.
  for(let j=0;j<21;j++){
    const a=23.138+(n-23.157)*j/21,r=23.138+(n-23.157)*(j+1)/21;
    const z=j>12?6.765:6.772+(12-j)*.076;
    f.box(a,.116,lowZ-.066,r,2.542,lowZ+.064,shade);
    f.box(a,.077,5.411,r,.171,z,panel);
    f.box(a,.059,z-.141,r,.203,z+.023,edge);
    f.box(a,.203,z-.114,r,2.516,z+.019,epdm);
    f.box(a+.004,.014,5.429,a+.061,.214,z+.076,nickel);
  }
}
const grey=new M(0x606566,.414),stone=new M(0x999589,.0213),chalk=new M(0xd5d4cd,.0213);
function setbacks(){
  group('CF Toronto Eaton Centre • angled parapets, vertical plant glazing and flue');
  // Insets in the two-storey street wall correspond to the stair and
  // narrower plant-room outline rather than a uniformly extruded tower.
  const f=bay(mid[0],mid[1]);
  const n=f.n;
  f.box(.059,.575,4.615,n,1.147,14.049,cement);
  for(let j=0;j<31;j++){
    const l=j*n/31,r=(j+1)*n/31;
    f.box(l+.004,.068,7.387,r-.004,.625,13.889,j%3===0?cement:stone);
    f.box(l,-.056,7.379,l+.079,.382,13.993,grout);
    if(j>2&&(j<7||j>22)){
      f.front(l+.224,r-.324,-.026,8.641,12.898,slate);
      for(let i=0;i<18;i++)f.box(l+.231,-.139,8.69+i*.229,r-.331,.004,8.767+i*.229,rail);
    }else{
      f.front(l+.196,r-.225,-.026,9.121,11.71,j%4===1?glaze:darkGlass);
      f.box(l+.174,-.094,9.01,r-.192,.112,9.166,panel);
      f.box(l+.611,-.041,9.074,l+.661,.058,11.741,steel);
    }
    f.box(l,-.057,13.191,r,.036,13.307,nickel);
  }
  ringCap(mid,midZ,.437);
  sides(high,(p,q,i)=>{
    if(i===10||i===11)return;
    const f=bay(p,q);
    f.front(0,f.n,.097,13.919,highZ-.092,cement);
    let n=Math.ceil(f.n/2.532);
    for(let j=0;j<n;j++) {
      const a=f.n*j/n,b=f.n*(j+1)/n;
      f.box(a+.004,-.019,14.018,b-.004,.143,21.581,i===6&&j%4?cladding:cement);
      f.box(a-.025,-.056,14.174,a+.034,.088,21.801,grout);
      if(i===6&&j<13){
        f.front(a+.207,b-.207,-.024,16.453,19.514,ice);
        f.box(a+.163,-.094,16.361,b-.189,.094,16.463,metalLight);
        f.box((a+b)/2-.033,-.053,16.453,(a+b)/2+.032,.028,19.532,nickel);
      }
    }
    f.box(0,-.033,20.747,f.n,.061,20.808,stone);
  });
  ringCap(high,highZ,.324);
  // Close the shoulders below the actual west terrace. No slab extends
  // east into the main atrium, nor north into the Trinity gallery.
  const ground=[lower[0],lower[1],mid[2],[1508.779,-1262.3],[1508.779,-1176.891]];
  plate(ground,.106,concrete);
  // The shopfronts have physical depth. Leave their windows and booths
  // open from floor to ceiling and retain the wall above the showcases.
  curtain([1508.779,-1262.286],[1508.779,-1237.401],-.106,21.786,slate);
  curtain([1508.779,-1237.401],[1508.779,-1176.997],5.204,21.786,slate);
  curtain([1508.779,-1237.401],[1508.779,-1176.997],-.106,.777,slate);
  curtain([1503.66,-1237.401],[1503.66,-1177.118],.743,5.333,slate);
  curtain([1512.091,-1262.3],[1512.091,-1237.378],20.801,24.969,slate);
  curtain([1473.156,-1262.263],[1508.687,-1262.297],.062,21.983,concrete);
  curtain([1508.776,-1237.4],[1512.094,-1237.4],20.321,22.394,cement);
  // Glass stair facing the service side. The L-shaped outline of its
  // return is shared by Toronto massing parts 142470 and 142476.
  // The northern stair has no distinct 2025 ID. Measured returns and
  // the Trinity-side image resolve its own closed north and south returns.
  northStair();
  southStair();
}
function northStair(){
  const sw=[1476.523,-1204.788],nw=[1476.374,-1196.311],
    se=[1480.107,-1204.732],ne=[1479.992,-1196.206];
  const back=[ne,[1481.963,-1196.16],[1481.932,-1197.592],[1481.084,-1197.618],
   [1481.137,-1201.861],[1480.633,-1201.874],[1480.667,-1202.763],
   [1482.684,-1202.726],[1482.711,-1204.709],se];
  glazedStair(sw,nw,se,ne,back,[14.238,17.712,21.258],.219,.756,24.138,.919);
}
function southStair(){
  // These are two independent survey outlines. The return on 142476
  // has a 4.1 metre open notch and does not roof over the stair flight.
  const sw=[1477.384,-1248.645],nw=[1477.137,-1240.061],
    se=[1481.122,-1248.561],ne=[1480.99,-1239.927];
  const back=[ne,[1483.531,-1239.869],[1483.578,-1242.223],[1481.518,-1242.272],
    [1481.642,-1246.39],[1483.66,-1246.343],[1483.669,-1248.98],[1482.726,-1248.994],[1481.13,-1249.053]];
  glazedStair(sw,nw,se,ne,back,[14.221,17.769,21.237],.252,.738,24.113,.967);
}
function glazedStair(sw,nw,se,ne,back,decks,yS,yN,low,rise){
  slab(back,14.101,25.036,epdm,cement,grout);
  strip(back,.019,-.065,24.929,25.072,edge,rail,grout,true);
  // Around 142470 two high-return strips slope from 24.12 m (west)
  // to 25.04 m. Many single pulses penetrate to either landing or
  // to the opposed runs. Use all four real corners to skew the bars.
  const plan=(u,t)=>between(between(sw,nw,t),between(se,ne,t),u);
  const roofAt=u=>Math.min(25.041,low+rise*u);
  const pt=(u,t,h=0)=>v(...plan(u,t),roofAt(u)+h);
  const block=(at,l,b,r,t,z,h,paint)=>{
    const p=[at(l,b,z),at(r,b,z),at(r,t,z),at(l,t,z)];
    const q=[at(l,b,h),at(r,b,h),at(r,t,h),at(l,t,h)];
    quad(...q,paint);quad(...p.slice().reverse(),paint);
    for(let i=0;i<4;i++){const j=(i+1)&3;quad(p[i],p[j],q[j],q[i],paint)}
  };
  const topGlass=new M(0x778b91,-7.58);
  for(let j=0;j<11;j++)for(let i=0;i<3;i++){
    const l=i/3,r=(i+1)/3,b=j/11,t=(j+1)/11;
    quad(pt(l,b),pt(r,b),pt(r,t),pt(l,t),topGlass);
    quad(pt(l,b,-.013),pt(l,t,-.013),pt(r,t,-.013),pt(r,b,-.013),topGlass);
  }
  for(let j=0;j<=11;j++){
    const t=j/11;
    block(pt,-.005,t-.005,1.004,t+.005,-.139,.013,rail);
    block(pt,-.009,t-.004,1.005,t+.004,.012,.043,metalLight);
  }
  for(let i=0;i<=3;i++){
    const u=i/3;
    block(pt,u-.009,-.003,u+.009,1.003,-.164,-.018,steel);
    block(pt,u-.006,-.003,u+.006,1.003,.004,.031,cloud);
  }
  for(const [a,b,u1,u2] of [[nw,sw,0,0],[sw,se,0,1],[ne,nw,1,0]]){
    const f=bay(a,b),nw=Math.round(f.n/1.404),h=t=>roofAt(u1+(u2-u1)*t);
    const base=14.122;
    for(let i=0;i<nw;i++){
      const l=i*f.n/nw,r=(i+1)*f.n/nw,hl=h(i/nw),hr=h((i+1)/nw);
      quad(f.p(l,0,base),f.p(r,0,base),f.p(r,0,hr),f.p(l,0,hl),blue);
      quad(f.p(l,.021,base),f.p(l,.021,hl),f.p(r,.021,hr),f.p(r,.021,base),ice);
    }
    for(let j=0;j<=nw;j++){
      const x=j*f.n/nw;
      f.box(x-.041,-.061,base,x+.041,.098,h(j/nw)-.015,aluminium);
    }
    for(const z of [14.157,15.963,17.71,19.393,21.19,22.856])f.box(0,-.05,z,f.n,.116,z+.074,rail);
  }
  // The landings cluster around 14.22, 17.77 and 21.24 at BOTH
  // ends. Two opposing runs per tier, rising north on the west side
  // and south on the east, match the 2023 through-glass echoes.
  const stairs=(u,t,z)=>v(...plan(u,t),z);
  for(const u of [.047,.963])for(const t of [.045,yS,yN,.965]){
    block(stairs,u-.014,t-.007,u+.014,t+.007,14.112,roofAt(u)-.064,aluminium);
  }
  for(const [i,z] of decks.entries()){
    for(const sign of [-1,1]){
      const t=sign<0?yS:yN,end=sign<0?.014:.992,l=Math.min(t,end),r=Math.max(t,end);
      block(stairs,.029,l,.999,r,z-.162,z,cement);
      block(stairs,.035,l,.058,r,z-.179,z+.022,nickel);
      const a=between(se,ne,l),b=between(se,ne,r),f=bay(b,a);
      const m=f.n/2;
      f.box(m-.647,-.043,z,m+.647,.015,z+2.263,graphite);
      f.box(m-.559,-.072,z+.031,m+.559,-.038,z+2.171,smoke);
      f.box(m-.431,-.079,z+1.013,m+.444,-.052,z+1.964,blue);
      f.box(m-.499,-.129,z+.902,m+.491,-.063,z+.966,nickel);
      for(const u of [.055,.945]){
        tube(stairs(u,l,z+.963),stairs(u,r,z+.963),.034,aluminium,8);
        for(let k=0;k<=3;k++){
          const s=l+(r-l)*k/3;
          tube(stairs(u,s,z),stairs(u,s,z+.965),.021,steel,6);
        }
      }
      const u=sign<0?.04:.523,w=sign<0?.484:.963;
      if(i===decks.length-1){
        tube(stairs(u,t,z+.977),stairs(w,t,z+.977),.032,aluminium,8);
        for(let j=0;j<=6;j++){
          const x=u+(w-u)*j/6;
          tube(stairs(x,t,z),stairs(x,t,z+.977),.019,rail,6);
        }
        continue;
      }
      const h=decks[i+1],n=20,dh=(h-z)/n;
      const at=k=>t+(sign<0?1:-1)*(yN-yS)*k/n;
      for(let k=0;k<n;k++){
        const a=at(k),b=at(k+1),v=z+dh*(k+1);
        block(stairs,u,Math.min(a,b),w,Math.max(a,b),v-.196,v,cement);
        block(stairs,u,a-.002,w,a+.002,v-.035,v+.003,aluminium);
      }
      for(const x of [u+.019,w-.019]){
        tube(stairs(x,t,z-.105),stairs(x,at(n),h-.105),.106,grey,7);
        tube(stairs(x,t,z+.971),stairs(x,at(n),h+.971),.034,rail,8);
        for(let k=0;k<=n;k+=2)tube(stairs(x,at(k),z+dh*k-.086),stairs(x,at(k),z+dh*k+.971),.018,steel,6);
      }
    }
  }
}
const cloud=new M(0xbdbebd,.436);
export function westWalls(){westNorth();service();setbacks()}

