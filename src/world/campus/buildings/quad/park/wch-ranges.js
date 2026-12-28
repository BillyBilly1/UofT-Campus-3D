// Women's College, phase one on the north and east. Clinic floors align
// despite the different heights of the two mechanical penthouses.
import {
  M,B,v,rod,segment,faces,rectangle,letters,ash,aluminium,zinc,metal,
  light,slate,charcoal,emitter,quad,
} from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { curtain,stone,strip,slats,grid,capScreen,closers,clear,silver,warm,lining,white,ceiling,
  ceramic,lightbox,counter,clinic,limestone,shadow,lacquer,blue } from './wch-shell.js';
import { wordmark } from './wch-letters.js';
const navy=new M(0x1f4860,.38),vinyl=new M(0xe8e6db,-1.35),service=new M(0x726e6d,.0214),
  paving=new M(0xb3a99d,.0214),dark=new M(0x333c3e,.48),sill=new M(0xb7aba7,.0216),
  yellow=new M(0xd9ad42,.32),asphalt=new M(0x676663,.0222);
const floors=[5.686,10.934,15.284,19.634,23.984,28.334];
function masonryRibbon(f,a,b,i,n,unclear=[]){
  const z=floors[i],h=floors[i+1],lo=h-1.898,hi=h-.196;
  stone(f,a,b,z,lo);
  strip(f,a,b,lo,hi,n,unclear);
  f.ledge(a,b,hi,h,-.168,.016,limestone);
}
function serviceBay(f,a,b,h,m) {
  f.ledge(a,b,h-.82,h,-.268,.074,m);
  f.ledge(a,a+.25,.124,h-.767,-.626,.027,m);
  f.ledge(b-.25,b,.124,h-.767,-.626,.027,m);
  f.panel(a+.236,b-.239,.146,h-.818,-.417,service);
  f.ledge(a+.21,b-.213,.105,.207,-.461,.021,lining);
  const n=Math.round((h-1.095)/.196);
  for(let j=0;j<n;j++) {
    const y=.259+j*(h-1.101)/n;
    f.panel(a+.249,b-.245,y,y+.026,-.399,zinc);
  }
  const w=(b-a-.68)/4;
  for(let i=0;i<4;i++){
    const u=a+.339+w*i;
    f.ledge(u+.026,u+w-.029,1.661,2.006,-.421,-.376,metal);
    f.panel(u+.082,u+w-.081,1.693,1.954,-.365,clear);
  }
  f.ledge(a+.452,b-.448,h-.756,h-.62,-.213,.358,zinc);
  f.ledge(a+.603,b-.611,h-.787,h-.732,.086,.322,lightbox);
  for(const u of [a+.094,b-.086]) {
    rod(f.at(u,.153,.519),f.at(u,1.219,.519),.082,yellow,7);
    rod(f.at(u,.998,.519),f.at(u,1.086,.519),.083,metal,7);
  }
}
function returnWest() {
  // The uninterrupted west limestone shaft is flanked by slender blue
  // vertical strips. The street-facing stack wraps only the north corner.
  const f=segment([1221.051,-254.851],[1221.051,-227.326]);
  const w=f.width;
  stone(f,1.65,15.326,.14,40.993,limestone,1.588,.609);
  f.ledge(1.645,15.332,.131,.616,-.391,.092,lining);
  grid(f,0,1.65,.188,40.991,1,[
    [[0,1]],[[0,1]],[[0,1]],[[0,1]],[[0,1]],[[0,1]],[[0,1]],[[0,1]],[[0,1]],
  ]);
  strip(f,15.326,w,.189,5.682,8,[1,2,3],true);
  f.ledge(15.314,w,4.667,5.368,-.083,1.23,silver);
  for(let i=0;i<5;i++)masonryRibbon(f,15.326,w,i,8,i===3?[3,5]:[2,4]);
  stone(f,15.326,18.671,28.334,40.993,limestone,1.623,.609);
  grid(f,18.671,w,28.334,40.993,6,[
    [[0,4],[5,6]],[[0,4],[5,6]],[[0,4],[5,6]],
  ]);
  stone(f,0,w,40.993,45.306,silver,2.118,1.081);
  // Corner guard and a narrow door beside the lobby.
  f.ledge(1.91,3.317,.161,2.994,.021,.101,metal);
  f.panel(2.012,3.212,.269,2.916,.112,service);
  f.ledge(2.991,3.029,.94,1.424,.083,.19,zinc);
  f.ledge(1.781,3.423,2.994,3.132,-.264,.728,silver);
}
function acrossCourt() {
  const f=segment([1261.083,-254.854],[1221.051,-254.854]),w=f.width;
  // The first 3.13 m at the left of the photo are exposed below the
  // atrium roof. At the other end a short, higher lobby runs to the core.
  strip(f,w-3.126,w,9.267,16.52,2,[],true);
  stone(f,0,w,16.514,17.787);
  strip(f,0,w-2.996,17.787,19.438,24,[5,7,12,15,19,21]);
  stone(f,0,w-2.996,19.439,19.635);
  for(let i=3;i<5;i++)masonryRibbon(f,0,w-2.996,i,24,[0,3,7,12,18,19]);
  stone(f,w-2.996,w,17.787,28.334);
  const ward=[[1,3],[5,9],[11,15],[17,21],[23,25]];
  grid(f,0,w,28.334,40.993,26,[ward,ward,ward]);
  capScreen(f,0,w,40.994,45.306,1.511,w-6.382,43.094);
}
function northEntrance(){
  const f=segment([1221.051,-227.326],[1261.083,-227.326]),w=f.width;
  const a=11.25,b=29.986;
  stone(f,0,3.442,.127,5.692);
  strip(f,3.442,a,.176,5.686,5,[3],true);
  stone(f,30.002,32.619,.139,5.687);
  strip(f,32.619,w,.181,5.685,5,[1,4],true);
  curtain(f,a,b,12,[.175,1.228,2.693,3.982,5.684],[3],clear,lacquer,-.488);
  f.ledge(a-.221,a+.037,.147,5.691,-.691,.096,sill);
  f.ledge(b-.023,b+.221,.147,5.691,-.691,.096,sill);
  f.panel(a,b,.183,4.02,-4.074,clinic);
  f.ledge(a,b,.135,.204,-4.186,.05,lining);
  f.ledge(a,b,3.976,4.137,-4.246,-.315,ceiling);
  for(const x of [18.273,22.962])closers(f,x,4.67,.195,2.676,-.391);
  f.ledge(15.176,26.157,3.564,3.947,-.665,2.376,metal);
  letters(f,'WOMENS COLLEGE HOSPITAL',20.614,3.644,7.481,.221,2.4,vinyl);
  f.panel(22.629,22.654,3.837,3.909,2.409,vinyl);
  for(const x of [14.717,26.248]) {
    f.ledge(x-.328,x+.327,.162,2.519,-.598,-.337,navy);
    letters(f,'55',x,1.776,.437,.246,-.319,white);
    f.ledge(x-.223,x+.212,.99,1.332,-.343,-.292,aluminium);
  }
  emitter(f.at(20.606,3.404,.454),6.88,15,0xfedfba);
  for(let i=0;i<5;i++){
    stone(f,0,3.442,floors[i],floors[i+1]);
    masonryRibbon(f,3.442,31.555,i,18,[2,5,10,14,15]);
    stone(f,31.555,33.106,floors[i],floors[i+1]);
    masonryRibbon(f,33.106,w,i,4,[2]);
  }
  const line=[[0,3],[5,9],[11,15],[17,21],[23,25]];
  grid(f,0,w,28.334,40.993,26,[line,line,line]);
  capScreen(f,0,w,40.993,45.306,4.313,35.114,43.063);
  B(1220.3,-227.386,.121,1297.727,-221.871,.175,paving);
  B(1221.041,-227.477,.045,1261.067,-226.838,.191,lining);
  block(1221.071,-254.876,1261.078,-227.813);
  block(1221.071,-228.184,1232.319,-227.345);
  block(1251.031,-228.213,1261.092,-227.359);
}
function northPlant(){
  const f=segment([1261.083,-227.326],[1297.36,-227.326]),w=f.width;
  stone(f,0,3.247,.148,5.686);
  for(const [a,b] of [[3.247,8.557],[8.557,13.823]])serviceBay(f,a,b,5.686,limestone);
  B(1263.53,-227.301,.175,1275.64,-221.933,.185,asphalt);
  stone(f,13.823,24.165,.156,5.687);
  slats(f,15.027,22.784,.898,4.738,6);
  strip(f,24.165,w,.192,5.685,8,[2,5,6],true);
  for(let i=0;i<5;i++) {
    masonryRibbon(f,0,13.888,i,9,[4,7]);
    stone(f,13.888,23.928,floors[i],floors[i+1]);
    masonryRibbon(f,23.928,w,i,8,[1,6]);
  }
  const run=[[1,4],[6,9],[16,20],[22,24]];
  grid(f,0,w,28.334,41.652,24,[run,run,run]);
  capScreen(f,0,w,41.652,51.756,1.696,w-2.118,49.392);
}
function eastService(){
  const f=segment([1297.36,-227.326],[1297.36,-304.342]),w=f.width;
  B(1297.339,-304.515,.106,1305.802,-226.445,.159,asphalt);
  B(1297.318,-304.299,.118,1298.614,-227.248,.198,paving);
  stone(f,0,w,.129,5.692);
  f.ledge(0,w,.137,.713,-.134,.044,lining);
  for(const [a,b] of [[3.712,14.039],[24.147,31.24],[48.051,53.447]])
    slats(f,a,b,1.368,4.358,Math.round((b-a)/1.27));
  for(const x of [16.553,43.762,71.327]) {
    f.ledge(x-.756,x+.763,.19,2.957,.016,.082,dark);
    f.panel(x-.669,x+.679,.269,2.859,.105,service);
    f.ledge(x-.663,x-.598,1.118,1.366,.101,.217,aluminium);
    f.ledge(x-.919,x+.918,2.909,3.142,-.014,.65,silver);
    f.ledge(x-.335,x+.322,2.839,2.929,.128,.412,lightbox);
    for(const u of [x-.795,x+.836])
      rod(f.at(u,.176,.566),f.at(u,1.11,.566),.067,yellow,6);
  }
  for(let i=0;i<5;i++) {
    masonryRibbon(f,0,12.641,i,8,[3,6]);
    stone(f,12.641,18.736,floors[i],floors[i+1]);
    masonryRibbon(f,18.736,43.352,i,16,[2,5,8,13]);
    stone(f,43.352,57.071,floors[i],floors[i+1]);
    masonryRibbon(f,57.071,w,i,13,[1,5,7,8,11]);
  }
  const ward=[[0,3],[4,6],[11,14],[16,19],[22,26],[40,44],[46,49]];
  grid(f,0,w,28.334,41.652,50,[ward,ward,ward]);
  stone(f,0,w,41.651,51.756,silver,2.171,1.118);
  for(const [a,b,z] of [[1.722,20.641,42.8],[23.879,38.699,45.212],[47.613,52.382,42.711],
    [60.819,75.893,46.391]])slats(f,a,b,z,50.998,Math.round((b-a)/2.144));
}
function southClinic() {
  // The first eleven metres are part of the parking and service elevation.
  const f=segment([1297.36,-304.342],[1261.083,-304.342]),w=f.width;
  for(let j=1;j<5;j++){
    masonryRibbon(f,0,10.457,j,7,j===1?[2,5]:[3,6]);
    stone(f,10.457,19.575,floors[j],floors[j+1]);
    masonryRibbon(f,19.575,w,j,11,[1,2,6,9]);
  }
  stone(f,0,6.301,28.334,41.652);
  grid(f,6.301,19.575,28.334,41.652,9,[[[0,2],[5,8]],[[0,2],[5,8]],[[0,2],[5,8]]]);
  grid(f,19.575,w,28.334,41.652,11,[[[2,6]],[[2,6]],[[2,6]]]);
  stone(f,0,w,41.651,51.757,silver,2.181,1.072);
  for(const [a,b,z,h] of [[5.661,10.196,42.532,45.69],[5.662,10.196,47.052,50.986],[15.542,35.82,46.148,50.99]])
    slats(f,a,b,z,h,Math.round((b-a)/2.178));
}
function eastAtCourt(){
  const f=segment([1261.081,-304.342],[1261.081,-269.084]),w=f.width;
  stone(f,0,4.391,.142,13.013);
  stone(f,4.391,w,13.009,15.284);
  stone(f,0,4.391,13.013,15.284);
  // Thin ribbons run to the south-west corner under the office stack.
  for(let i=2;i<5;i++)masonryRibbon(f,0,w,i,23,[1,4,5,10,13,18]);
  const line=[[4,8],[10,14],[16,20]];
  grid(f,0,w,28.334,41.652,23,[line,line,line]);
  capScreen(f,0,w,41.652,51.756,5.617,33.925,44.137);
  wordmark(f,"WOMEN'S",13.359,48.561,13.074,1.692,.139,navy,.082);
  const joint=segment([1261.081,-257.909],[1261.081,-254.853]);
  grid(joint,0,joint.width,16.493,51.756,2,[
    [[0,1]],[[0,1]],[[0,2]],[[0,2]],[[0,2]],[[0,2]],[[0,2]],[[0,1]],
  ]);
  const above=segment([1261.081,-254.853],[1261.081,-227.326]);
  stone(above,0,above.width,45.302,51.755,silver,2.18,1.054);
  slats(above,1.787,above.width-2.196,46.088,51.093,10);
}
function verticalCore(){
  // T139948 protrudes to the west of the main spine. A narrow glazed
  // stair slot (T139939) climbs its west face above the roofs of the atrium.
  const f=segment([1259.323,-269.083],[1259.323,-257.903]);
  stone(f,0,f.width,16.471,58.201,limestone,1.71,.603);
  const side=segment([1263.423,-269.086],[1259.323,-269.086]);
  stone(side,0,side.width,16.484,58.195,lining,1.364,.598);
  stone(segment([1259.323,-257.903],[1263.423,-257.903]),0,4.1,16.419,58.195,limestone,1.372,.552);
  stone(segment([1263.423,-257.903],[1263.423,-269.083]),0,11.18,51.603,58.192,limestone);
  B(1259.264,-269.165,58.123,1263.49,-257.816,58.264,silver);
  B(1259.456,-268.918,58.269,1263.207,-258.051,58.307,lining);
  B(1260.751,-267.089,58.317,1262.624,-264.577,58.772,zinc);
  B(1260.927,-266.921,58.775,1262.464,-264.703,58.803,silver);
  const shaft=rectangle(1254.41,-257.912,1261.08,-254.843);
  faces(shaft,(g,i)=>{
    if(i===1||i===2)return;
    grid(g,0,g.width,16.497,32.605,i===0?2:4,i===0?
      [[[0,2]],[[0,2]],[[0,2]],[[0,2]]]:
      [[[0,1],[3,4]],[[0,1],[3,4]],[[0,1],[3,4]],[[0,1],[3,4]]],1.452);
  });
  B(1254.384,-257.991,32.557,1260.998,-254.817,32.663,silver);
}
export function ranges() {
  returnWest();acrossCourt();northEntrance();
  northPlant();eastService();southClinic();eastAtCourt();verticalCore();
}
