// Roof positions traced on the 2025 8 cm ortho and reconciled to the
// 2026 pediments. The 2025 triangular parts 142431–35 and 142437–40
// describe facets of the three lanterns on the south block.
import {
  M,B,v,tri,quad,group,slab,plate,sides,ccw,strip,tube,ring,pole,span,bay,
  steel,bitumen,aluminium,bronze,concrete,gasket,white,warm,soffit,nickel,
  near,TAU,X,Y,inset,between,disk,
} from './construction.js';
import { ring as rectangle } from './navigation.js';
import { shell,north,south,roof,frontWest,frontEast } from './bell-plan.js';
import { quartz,split,haze,mullion,bronzeTrim } from './bell-walls.js';
const whiteCap=new M(0xe4e0d4,.0214),roofing=new M(0xc8c2b8,.0214),
  screen=new M(0x47474a,.385),rake=new M(0xa4a5a6,.491),flashing=new M(0xb7b2a7,.441),
  angled=new M(0x829eaa,-7),skin=new M(0x595652,.403),air=new M(0x6f747c,.398),
  blade=new M(0x949493,.46),stripLight=new M(0xbcd6df,-6);
const up=v(0,0,1),mix=(a,b,k)=>a.add(b.sub(a).scale(k));
function cap(shape,z,rise=.626) {
  const line=ccw(shape);
  plate(line,z-rise,roofing);
  strip(line,.263,.003,z-rise,z-.055,whiteCap,haze,null,true);
  strip(line,.279,-.036,z-.057,z+.023,flashing,rake,null,true);
  strip(line,.693,.321,z-rise,z-rise+.017,whiteCap,roofing,null,true);
}
function greySides(shape,low,high,window) {
  const r=ccw(shape);
  sides(r,(a,b,i)=>{
    const {n,front,box}=bay(a,b),count=Math.max(1,Math.round(n/1.51));
    const dark=window?.(i);
    front(0,n,0,low,high,dark?screen:split);
    for(let j=0;j<count;j++){
      const l=n*j/count,r=n*(j+1)/count;
      if(!dark)front(l+.009,r-.009,-.016,low,high,quartz[(i+j)%4]);
      else{
        box(l,-.097,low,l+.043,.009,high,rake);
        for(let t=low+.126;t<high;t+=.209)front(l+.038,r,-.046,t-.028,t+.014,air);
      }
    }
  });
}
function boxFan(x,y,z,r) {
  pole(x,y,z-.02,z+.11,r+.068,rake,18);
  pole(x,y,z+.108,z+.121,r,screen,22);
  for(let k=0;k<7;k++) {
    const f=k*TAU/7;
    const p=(d,t,h=0)=>v(x+r*d*Math.cos(f+t),y+r*d*Math.sin(f+t),z+.132+r*h);
    quad(p(.125,-.28),p(.94,.014),p(.914,.2,.053),p(.16,.273,.03),blade);
  }
  pole(x,y,z+.125,z+.192,r*.17,steel,10);
  if(r>.75)for(let j=1;j<6;j++)ring(v(x,y,z+.209),X,Y,r*j/6,.012,rake,24);
}
function ventilator(x,y,z,r,h) {
  pole(x,y,z-.008,z+h,r,nickel,12);
  pole(x,y,z+h,z+h+.19,r*1.13,steel,14);
  pole(x,y,z+h+.183,z+h+.226,r*1.19,flashing,14);
  for(const t of [.139,.207])pole(x,y,z+t,z+t+.024,r+.045,screen,12);
}
// Survey datum CGVD2013 89.795 m at Albert, translated to .218 m here.
// MP2726 gives the parapet plan. The 2023 point cloud exposes an open
// cooling well that the level surfaces of that record close over.
const northDeck=57.206,southDeck=39.166;
function northRoof(){
  group('Bell Trinity Square • north plant / two cooling fans · 142444 / 142445');
  cap(shell.north,north,north-northDeck);
  const [a,b,c,d,e,g]=shell.mechanical;
  const cut0=between(a,b,.632),cut1=between(c,d,.32);
  const ledge=[a,cut0,[1382.247,-1193.368],cut1,d,e,g];
  greySides(ledge,northDeck-.04,62.39,i=>i===0||i===4);
  cap(ledge,62.397,.229);
  greySides(shell.upper,62.134,67.166);
  cap(shell.upper,67.171,.192);
  const wall=[cut0,b,c,cut1];
  strip(wall,.149,-.163,northDeck-.056,62.354,rake,screen,null);
  strip(wall,.176,-.174,62.349,62.466,flashing,whiteCap,null);
  const sx=1392.234,cy=-1189.017;
  for(const x of [1388.954,1395.956])for(const y of [-1185.771,-1189.003,-1192.341]){
    B(x-.119,y-.184,northDeck-.047,x+.139,y+.163,59.696,steel);
    B(x-.312,y-.373,northDeck-.026,x+.297,y+.323,northDeck+.279,flashing);
  }
  B(1388.452,-1193.416,59.437,1396.63,-1184.482,62.989,rake);
  for(const y of [cy+1.986,cy-1.986]){
    B(1388.61,y-1.969,62.976,1396.517,y+1.973,63.151,flashing);
    boxFan(sx,y,63.14,1.738);
    for(const x of [1388.887,1395.627])B(x-.113,y-1.984,63.147,x+.121,y+1.999,63.413,rake);
  }
  for(let j=0;j<3;j++) {
    const x=1386.6-.33*j;
    tube(v(x,-1194,61.458),v(x,-1187.291,61.458),.103,rake,8);
    tube(v(x,-1187.291,61.458),v(1388.965,-1187.291,61.458),.103,rake,8);
  }
  for(const y of [-1185.66,-1189.43,-1192.89]){
    B(1387.379,y-.08,62.927,1397.073,y+.093,63.552,whiteCap);
    B(1396.756,y-.176,59.728,1397.018,y+.173,63.552,screen);
  }
  ventilator(1386.539,-1209.165,66.94,.594,1.228);
  for(const [x,y,r] of [[1400.64,-1201.386,.594],[1399.273,-1204.2,.217],[1398.913,-1204.42,.176],[1392.82,-1197.542,.181]]){
    if(x>=1400.3)ventilator(1399.254,y,62.15,r,1.421);
    else ventilator(x,y,62.15,r,.492);
  }
  B(1385.857,-1213.487,66.957,1386.904,-1212.093,67.045,flashing);
  B(1385.96,-1213.397,67.015,1386.81,-1212.187,67.13,whiteCap);
  const grilles=[[1371.612,-1231.115,1374.001,-1224.16],[1373.049,-1239.199,1384.844,-1236.454]];
  for(const [x,y,u,t]of grilles) {
    const z=x<1372?northDeck-.017:northDeck-.011;
    B(x,y,z,u,t,z+.763,screen);
    for(let i=x+.071;i<u;i+=.236)B(i-.016,y-.066,z,i+.016,t+.066,z+.874,rake);
  }
  span(frontWest,frontEast,northExhaust);
}
// Return 11, 453 on-plane hits. The utility cover is pitched across
// the short side, with a narrow radial cowl standing above the sheet.
function northExhaust() {
  const l=-8.539,r=-4.989,b=44.196,t=51.866;
  const top=(x,y)=>60.522+.04777*(x+6.757)+.000476*(y-47.964);
  const P=(x,y,d=0)=>v(x,y,top(x,y)+d),base=northDeck-.013;
  const p=P(l,b),q=P(r,b),u=P(r,t),w=P(l,t);
  B(l-.109,b-.148,base,r+.113,t+.152,57.417,flashing);
  B(l-.009,b,57.413,r+.006,t,60.317,rake);
  for(const [s,f]of [[p,q],[q,u],[u,w],[w,p]]) {
    const S=s.sub(v(0,0,.078)),F=f.sub(v(0,0,.078));
    const a=v(s.x,s.y,60.29),c=v(f.x,f.y,60.29);
    quad(a,c,F,S,air);quad(S,F,f,s,flashing);
    tube(s,f,.027,flashing,5);
  }
  quad(p,q,u,w,roofing);
  for(let i=1;i<6;i++){
    const y=b+(t-b)*i/6;
    tube(P(l+.043,y,.012),P(r-.043,y,.011),.014,whiteCap,5);
  }
  for(const x of [l,r]){
    const side=x===r?1:-1;
    const X=x+side*.039;
    for(let j=0;j<7;j++){
      const s=b+.153+j*1.064;
      B(X-.023,s,57.483,X+.023,s+1.019,60.173,steel);
      for(let i=0;i<14;i++){
        const H=57.582+i*.189;
        B(X-.048,s+.047,H,X+.048,s+.974,H+.039,rake);
      }
    }
  }
  B(-7.204,46.608,60.474,-6.372,48.933,60.744,rake);
  B(-7.136,46.693,60.734,-6.462,48.841,61.109,screen);
  const C=(i,Y)=>v(-6.802+.339*Math.cos(i*Math.PI/12),Y,61.093+.296*Math.sin(i*Math.PI/12));
  for(let i=0;i<12;i++){
    const a=C(i,46.691),b=C(i,48.843),c=C(i+1,48.843),d=C(i+1,46.691);
    quad(a,b,c,d,air);
    tri(a,d,v(-6.802,46.691,60.983),steel);
    tri(c,b,v(-6.802,48.843,60.983),steel);
    for(const t of [46.711,47.343,48.077,48.829])tube(C(i,t),C(i+1,t),.019,flashing,5);
  }
  B(-10.663,44.728,base,-9.217,46.687,58.217,rake);
  B(-10.732,44.687,58.208,-9.149,46.719,58.36,whiteCap);
  for(const y of [45.288,45.819]){
    tube(v(-9.271,y,57.824),v(-8.516,y,57.827),.086,steel,7);
  }
}
function raked(a,b,c,d,m=angled) {
  const g=a.sub(b).len(),h=c.sub(b).len();
  const normal=b.sub(a).cross(c.sub(a)).unit(),off=normal.scale(normal.z>0?.018:-.018);
  if(normal.z>0)quad(a,b,c,d,m);else quad(d,c,b,a,m);
  const w=Math.ceil(g/1.07),t=Math.ceil(h/1.114);
  for(let i=0;i<=w;i++)tube(mix(a,b,i/w).add(off),mix(d,c,i/w).add(off),i===0||i===w?.069:.027,flashing,5);
  for(let i=0;i<=t;i++)tube(mix(a,d,i/t).add(off),mix(b,c,i/t).add(off),i===0||i===t?.082:.024,rake,5);
}
function centreWell() {
  const a=rectangle([1438.643,-1260.783,1449.998,-1239.637]),
    b=rectangle([1441.137,-1256.104,1447.637,-1244.748]);
  slab(a,southDeck-.022,south-.216,screen,rake,null);
  slab(b,south-.293,south+3.303,roofing,whiteCap,screen);
  for(let i=0;i<4;i++){
    const j=(i+1)%4;
    raked(v(...a[i],south-.175),v(...a[j],south-.175),v(...b[j],south+3.354),v(...b[i],south+3.354));
  }
  strip(b,.127,-.054,south+3.261,south+3.524,whiteCap,rake,flashing,true);
  B(1444.982,-1255.129,south+3.302,1446.234,-1253.709,south+3.423,whiteCap);
  B(1447.219,-1253.523,south+.848,1450.111,-1250.616,south+2.525,rake);
  B(1447.107,-1253.556,south+2.482,1450.186,-1250.524,south+2.618,whiteCap);
}
function lanterns() {
  group('Bell Trinity Square • south skylights · 142431–35 / 142437–40');
  // Adjacent triangular curbs meet at two shared nodes. Nine planes were
  // fitted independently, then intersected, in qa/downtown/east/lantern-planes.py.
  const frames=[
    [1395.336,-1285.32],[1404.34,-1285.211],[1413.336,-1285.12],[1422.202,-1284.877],
  ];
  const crests=[
    [[1399.921,-1280.68],[1399.811,-1283.316,40.706]],
    [[1408.854,-1280.632],[1408.853,-1283.234,40.732]],
    [[1417.807,-1280.592],[1417.909,-1283.207,40.774]],
  ];
  for(const [i,[north,apex]] of crests.entries()){
    const z=39.535,peak=v(...apex);
    const loop=ccw([frames[i],frames[i+1],north]);
    slab(loop,southDeck-.021,z,screen,rake,null);
    for(let j=0;j<3;j++){
      const A=v(...loop[j],z),B=v(...loop[(j+1)%3],z);
      tri(A,B,peak,stripLight);
      tube(A,peak,.083,flashing,5);
      tube(A,B,.089,rake,5);
      for(let k=1;k<6;k++){
        const q=k/6;
        tube(mix(A,B,q),mix(mix(A,B,q),peak,.86),.024,rake,4);
      }
      tube(mix(A,peak,.342),mix(B,peak,.342),.029,rake,4);
    }
  }
  centreWell();
  const [a,b]=shell.south.slice(3,5);
  const [L,R]=inset([a,b],-3.64);
  const l=between(a,b,.081),r=between(a,b,.901);
  const u=between(L,R,.023),t=between(L,R,.987);
  const z=southDeck-.012,h=south+2.068;
  slab([l,r,t,u],z,z+.086,screen,steel,null);
  raked(v(...l,z+.102),v(...r,z+.102),v(...t,h),v(...u,h));
  const wall=bay(u,t);
  wall.front(0,wall.n,0,z,h,rake);
  wall.front(wall.n,0,.018,z,h,rake);
  for(const [x,y]of [[l,u],[r,t]]){
    const A=v(...x,z+.099),B=v(...y,z+.099),C=v(...y,h);
    tri(A,B,C,flashing);tri(B,A,C,flashing);
    tube(A,C,.072,rake,5);tube(B,C,.071,rake,5);
  }
}
// The southwest return is separate from the tall lift, with a narrow
// strip of exposed deck between the two. The pipe turns twice to bridge it.
// Use diagonal u,t coordinates of the point cloud, not the position of a
// roof in a street-level ortho. The grating and flashings are interpreted.
function southReturn() {
  const z=southDeck-.014;
  B(27.862,36.042,z,37.106,39.874,39.467,skin);
  B(27.917,36.091,39.466,37.062,39.836,43.885,rake);
  B(28.002,36.166,43.872,37.017,39.788,43.997,whiteCap);
  for(const t of [36.051,39.869]){
    const y=t<38?-1:1;
    B(27.85,t-.061,43.742,37.122,t+.061,44.033,flashing);
    for(let j=0;j<10;j++){
      const x=28.006+j*.899;
      B(x,t-.054,39.452,x+.057,t+.054,43.761,flashing);
      if(t<38 && j===3)continue;
      const p=t+.049*y;
      B(x+.067,p-.013,39.673,x+.873,p+.013,43.544,screen);
      for(let k=0;k<21;k++){
        const h=39.698+.1819*k;
        B(x+.074,p-.038,h,x+.859,p+.038,h+.046,air);
      }
    }
  }
  for(const x of [27.91,37.046]){
    B(x-.077,36.087,43.739,x+.077,39.852,44.03,flashing);
    for(let j=0;j<5;j++) {
      const y=36.335+j*.813;
      B(x-.075,y,39.496,x+.075,y+.037,43.77,flashing);
    }
  }
  for(let i=1;i<7;i++) {
    const x=28.131+i*1.227;
    B(x,36.168,43.979,x+.035,39.801,44.018,roofing);
  }
  const branch=[[28.238,41.504],[28.238,38.484],[28.718,37.992],[32.721,37.992]];
  strip(branch,.359,-.361,44.244,44.992,flashing,rake,rake);
  B(32.383,37.641,43.869,32.838,38.352,44.955,rake);
  for(const y of [38.861,39.76,40.594]){
    B(27.839,y-.047,44.199,28.637,y+.047,45.042,air);
    B(27.824,y-.034,44.243,28.663,y+.034,45.065,aluminium);
  }
  for(const x of [28.978,30.248,31.515,32.617]){
    B(x-.043,37.581,44.205,x+.043,38.396,45.045,steel);
    B(x-.028,37.584,44.217,x+.028,38.402,45.062,flashing);
    B(x-.141,37.562,43.973,x+.141,38.379,44.268,flashing);
  }
  B(30.932,34.613,z,32.392,36.095,43.294,screen);
  B(30.887,34.547,43.262,32.457,36.175,43.525,steel);
  for(const x of [31.063,31.636,32.187])B(x-.048,34.591,z,x+.048,34.713,43.298,nickel);
  const screenLine=[[25.857,33.856],[25.857,41.495]];
  strip(screenLine,.043,-.049,z,45.253,air,skin,screen);
  strip(screenLine,.084,-.076,45.239,45.339,flashing,rake,air);
  for(let j=0;j<5;j++){
    const y=34.033+j*1.662;
    B(25.764,y-.076,z,26.012,y+.076,45.282,nickel);
    tube(v(25.893,y,43.721),v(27.572,y,39.288),.063,steel,6);
    B(27.461,y-.153,z,27.84,y+.153,39.407,air);
  }
}
function southExtracts(){
  // Three pairs and three triples of fans. The west units stand higher,
  // with the cable tray on the south ends of the casings.
  for(const [x,t,z,count] of [
    [30.236,48.945,47.593,2],[33.402,48.964,47.604,2],[36.613,48.931,47.582,2],
    [47.823,46.711,47.176,3],[50.829,46.647,47.199,3],[53.731,46.583,47.229,3],
  ]) {
    const half=count*.597,lo=t-half,hi=t+half,cap=z-.122;
    for(const y of [lo+.131,hi-.14]){
      B(x-.838,y-.061,46.248,x+.828,y+.065,46.409,steel);
      for(const t of [-.582,.582])B(x+t-.05,y-.058,46.39,x+t+.05,y+.056,cap-.317,air);
    }
    B(x-.669,lo,46.514,x+.672,hi,cap,flashing);
    for(const a of [x-.671,x+.671]){
      B(a-.023,lo+.139,46.62,a+.023,hi-.146,cap-.029,screen);
      for(let h=46.639;h<cap-.068;h+=.108)B(a-.043,lo+.135,h,a+.043,hi-.141,h+.028,rake);
    }
    for(let i=0;i<count;i++) {
      const y=lo+(i+.5)*1.194;
      B(x-.693,y-.587,cap-.045,x+.693,y+.587,cap+.019,whiteCap);
      boxFan(x,y,cap+.007,.399);
      for(const k of [.192,.334])ring(v(x,y,cap+.202),X,Y,k,.011,rake,16);
    }
    for(let i=0;i<2;i++){
      const a=x-.618-i*.151,y=(count===2?44.716:42.829)+i*.349;
      tube(v(a,lo+.174,cap-.258),v(a,y,46.689),.051,air,7);
      tube(v(a,y,46.689),v(count===2?41.623:43.508,y,46.689),.051,rake,7);
    }
  }
  for(const x of [30.464,33.286,36.453,39.318,41.337,44.089,47.68,50.562,53.263]) {
    const t=x<42.4?44.384:43.211;
    B(x-.087,t-1.263,46.268,x+.094,t+1.264,46.519,steel);
    B(x-.115,t-1.273,46.501,x+.121,t+1.299,46.57,flashing);
  }
  for(let j=0;j<6;j++){
    const x=41.691-j*.247,y=45.293-j*.255;
    const end=j<3?30.016+j*3.126:30.184+(j-3)*3.126;
    tube(v(x,41.415,46.591),v(x,y,46.591),.059,rake,6);
    tube(v(x,y,46.591),v(end,y,46.591),.059,rake,6);
    tube(v(end,y,46.591),v(end,47.95,46.807),.059,rake,6);
    B(x-.079,41.271,46.264,x+.079,41.59,46.651,air);
  }
  const line=[[18.283,47.071],[26.432,47.071],[28.221,45.361],[28.221,40.871],[28.221,40.118]];
  B(18.023,46.932,46.264,18.522,47.265,47.436,air);
  for(let i=0;i<line.length-1;i++){
    const p=line[i],r=line[i+1],h=47.229;
    tube(v(...p,h),v(...r,h),.142,aluminium,8);
    tube(v(...p,h),v(...between(p,r,.066),h),.184,rake,8);
  }
  tube(v(28.221,40.118,47.28),v(28.221,40.118,44.813),.152,aluminium,8);
  for(const [x,y]of [[18.983,47.071],[24.119,47.071],[26.421,47.071],[28.221,44.756],[28.221,42.581]]){
    pole(x,y,46.266,47.141,.072,steel,6);
    B(x-.194,y-.183,46.251,x+.194,y+.184,46.346,air);
  }
  ventilator(42.985,50.231,46.253,.817,1.109);
  for(const [x,y]of [[46.714,49.477],[49.898,49.94]])ventilator(x,y,46.24,.253,1.671);
  B(40.754,42.069,46.246,41.478,42.886,47.39,steel);
  B(40.666,41.984,47.356,41.572,42.978,47.459,whiteCap);
  B(43.266,41.978,46.244,44.581,42.734,47.302,flashing);
  B(43.211,41.957,47.291,44.593,42.782,47.438,rake);
  // Lower equipment in front of the tall diagonal headhouse.
  B(45.983,34.684,39.136,50.074,36.955,40.872,air);
  B(45.953,34.648,40.865,50.124,36.974,41.019,whiteCap);
  for(const x of [47.339,48.629])for(const y of [35.208,36.327])boxFan(x,y,41.014,.414);
  for(const y of [37.781,39.021]){
    B(51.444,y-.599,39.114,52.572,y+.602,40.896,flashing);
    boxFan(52.016,y,40.889,.368);
  }
  for(const x of [50.564,50.814]){
    tube(v(x,35.882,39.792),v(x,39.931,39.792),.067,steel,6);
    tube(v(x,35.882,39.792),v(49.646,35.882,39.792),.067,steel,6);
    tube(v(x,39.931,39.792),v(51.596,39.931,39.792),.067,steel,6);
  }
}
function plantSouth() {
  group('Bell Trinity Square • split lift head and south mechanical level · 142441');
  cap(shell.south,south,south-southDeck);
  const lift=shell.lift.slice();
  // The middle folded faces stand over the atrium, beyond the tower roof.
  for(let i=0;i<lift.length;i++){
    const [p,q]=[lift[(i+1)%lift.length],lift[i]];
    const {n,box,front}=bay(p,q),fluted=i>=1&&i<=30;
    const h=46.567,z=fluted?roof-.489:southDeck-.031;
    front(0,n,0,z,h,fluted?skin:air);
    const count=fluted?Math.max(1,Math.round(n/.278)):Math.ceil(n/1.24);
    for(let k=0;k<count;k++){
      const u=n*k/count,t=n*(k+1)/count;
      const top=fluted?40.82:z;
      if(fluted)front(u+.012,t-.012,-.012,z,top,(k+i)%3===0?flashing:steel);
      front(u+.009,t-.009,-.016,top,h,fluted?bronzeTrim:flashing);
      if(fluted)box(u-.027,-.057,top,u+.027,.016,h,mullion);
    }
  }
  cap(shell.lift,46.601,.316);
  span(frontWest,frontEast,()=>{
    southReturn();
    southExtracts();
  });
  lanterns();
}
function bridgeRoof(){
  group('Bell Trinity Square • diagonal atrium / roof and grouped extracts · 142430');
  const p=ccw(shell.bridge);
  plate(p,roof-.428,roofing);strip(p,.125,.006,roof-.447,roof,flashing,rake,null,true);
  span(frontWest,frontEast,()=>{
    for(const x of [10.108,13.133])for(let j=0;j<13;j++) {
      const y=26.313+j*1.146;
      B(x-.245,y-.243,roof-.442,x+.254,y+.251,roof-.013,screen);
      B(x-.268,y-.26,roof-.017,x+.27,y+.262,roof+.052,air);
    }
    for(let j=0;j<2;j++)B(11.015+j*.91,26.011,roof-.442,11.593+j*.91,26.595,roof-.086,skin);
  });
}
export function bellRoofs(){northRoof();plantSouth();bridgeRoof()}
