// T139895, 139896. The two deeply shadowed garage portals face
// the public lane and line up with the measured 0.7 m projections.
// The inner delivery openings are estimates within the open court.
import { B,M,v,X,Y,Z,rod,quad,face,panel,span,plate,group,grille,emitter,ash,zinc,lead,iron,cream } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { steelDoor,rainPipe,services } from './st-luke-craft.js';
import { laneSouth,laneNorth,laneMiddle,eastLane,garageGates,atriumSouth,atriumNorth,doorway37,
  doorway38,bayStreet } from './murano-site.js';
import { glassArt,glassLine,pier,shadow,silver,steel,white,pearl,black,dark,lit,glass,stone } from './murano-skin.js';
const masonry=new M(0x898276,.0214),darkTile=new M(0x5b6161,.0216),clad=new M(0x787e7c,.437);
const shade=new M(0x49494a,.417),mark=new M(0xe5ad42,.411),drive=new M(0x73736e,.0219);
const bronze=new M(0x8d8370,.434),jade=new M(0x577474,-7),spot=new M(0xffead0,1.41);
const amber=new M(0xde7637,1.066),cool=new M(0x79909b,-8),board=new M(0x3b4649,.431);
function shutter(l,r,d,h){
  B(l,d+.067,.112,r,d+.217,h,dark);
  B(l-.029,d-.08,.144,l+.113,d+.112,h,pearl);
  B(r-.125,d-.077,.155,r+.027,d+.113,h,pearl);
  for(let j=0;j<9;j++){
    const z=.232+(h-.219)*j/9,t=.232+(h-.219)*(j+1)/9;
    if(j===3||j===4){
      panel(l+.133,r-.13,d-.024,z,t,cool);
      for(let k=1;k<5;k++){
        const x=l+(r-l)*k/5;
        B(x-.041,d-.042,z,x+.043,d+.088,t,clad);
      }
    }else{
      B(l+.116,d-.039,z,r-.12,d+.088,t-.013,clad);
      B(l+.122,d-.056,z+.081,r-.128,d+.021,z+.141,steel);
    }
    B(l+.111,d-.063,z-.021,r-.111,d+.023,z+.021,pearl);
  }
  B(l-.097,d-.186,h-.024,r+.105,d+.133,h+.299,shade);
}
function podiumPanel(x,u,h){
  B(x,.011,.085,u,.293,h,masonry);
  B(x,-.017,.21,u,.123,.61,darkTile);
  for(let h0=.723;h0<h-.061;h0+=1.027)panel(x,u,-.012,h0,h0+.023,clad);
  B(x,-.113,h-.217,u,.316,h+.061,steel);
}
function garage(w,north){
  const [a,b,d]=north?garageGates.north:garageGates.south;
  const h=north?5.8:7.1,top=12.665,opening=north?3.379:4.218;
  podiumPanel(0,a,top);
  podiumPanel(b,w,top);
  B(a,-.058,opening,b,d+.212,top,masonry);
  B(a,-.778,.123,b,d+.221,.221,drive);
  for(const x of [a,b]){
    B(x-.156,-.155,.184,x+.138,d+.213,opening,masonry);
    B(x-.199,-.173,.189,x+.174,.041,.477,shadow);
  }
  shutter(a+.153,b-.141,d,opening-.106);
  B(a-.083,-.7,opening-.081,b+.089,.136,h,steel);
  B(a-.137,-.761,h-.158,b+.148,.214,h+.056,silver);
  grille(a+.237,b-.246,-.736,opening+.342,h-.321,clad);
  B(a+.273,-.731,opening-.122,b-.241,-.675,opening+.193,shade);
  label(north?'37 GROSVENOR':'38 GRENVILLE',(a+b)*.5,-.762,opening-.019,3.229,.177,lit);
  for(const x of [a+.742,b-.744]){
    B(x-.177,.073,opening-.119,x+.172,.373,opening-.089,lit);
    rod(v(x,-.432,.197),v(x,-.433,1.141),.083,mark,9);
    rod(v(x,-.432,.888),v(x,-.432,.99),.084,dark,9);
  }
  B(a-.453,-.291,1.439,a-.223,-.05,2.183,black);
  for(const z of [1.713,1.997])rod(v(a-.339,-.31,z),v(a-.339,-.326,z),.069,z>1.9?amber:shadow,8);
  const service=north?12.172:7.743;
  steelDoor(service,1.097,2.601,.223,clad,true);
  services(north?13.39:6.536,1.371);
  const l=north?14.338:.563,r=north?w-.311:5.617;
  grille(l,r,-.108,.921,3.284,clad);
  B(l-.137,-.169,.816,r+.129,.11,.947,steel);
  rainPipe(north?2.619:16.577,.228,11.916,-.147);
  const divisions=north?[0,3.249,7.189,10.467,14.368,w]:[0,5.58,9.744,13.164,16.016,w];
  for(let j=1;j<divisions.length;j++){
    const x=divisions[j-1],u=divisions[j];
    const sill=north?6.274:7.395;
    panel(x+.076,u-.08,-.026,sill,11.767,board);
    glassLine(x+.139,u-.139,3,sill,11.733,-.064,clad,jade);
    B(x-.047,-.161,5.811,x+.031,-.004,11.836,silver);
    B(x,-.194,sill+(11.733-sill)*.46,u,-.019,sill+(11.733-sill)*.46+.082,pearl);
    B(x,-.093,11.837,u,.121,12.452,darkTile);
  }
  emitter(v((a+b)/2,.263,opening-.183),6.32,29,0xffdeb3,2);
}
function common(w){
  const h=11.629;
  B(0,.014,.083,w,.31,5.431,masonry);
  B(0,-.051,.119,w,.117,.687,darkTile);
  B(0,.055,5.31,w,.396,5.612,clad);
  for(const x of [.262,4.886,9.721,14.678,19.717,24.751,29.581,w-.27]){
    B(x-.169,-.161,.091,x+.173,.136,h,stone);
    B(x-.184,-.207,.18,x+.191,.072,.553,shadow);
  }
  shutter(1.133,4.289,-.061,3.272);
  steelDoor(6.362,1.212,2.622,.207,board);
  services(7.643,1.334,.555);
  grille(10.496,13.893,-.042,1.139,3.751,steel);
  grille(15.272,19.101,-.05,1.141,3.764,steel);
  for(const x of [8.94,20.092,30.062])rainPipe(x,.193,5.373,-.122);
  grille(20.792,23.929,-.101,.769,2.752,clad);
  steelDoor(26.117,1.056,2.449,.236,clad,true);
  steelDoor(27.332,1.163,2.449,.236,clad);
  B(25.183,-.638,2.997,28.443,.14,3.179,steel);
  grille(30.927,w-.643,-.09,1.901,3.829,clad);
  B(.031,-.039,5.376,w,.381,5.611,steel);
  B(.011,-.051,h-.172,w,.41,h+.083,steel);
  const l=6.069,r=w-5.866;
  for(const [a,b,n]of [[0,l,4],[l,r,13],[r,w,4]]){
    glassLine(a,b,n,5.512,9.941,.097);
    B(a,-.042,9.881,b,.152,10.116,pearl);
    glassLine(a,b,n,10.107,11.542,.091,steel,jade);
    B(a,-.014,7.847,b,.193,7.913,silver);
  }
  B(.039,.379,5.527,4.051,3.264,10.989,shade);
  B(w-4.711,.394,5.494,w,3.279,11.017,shade);
  for(const x of [1.659,6.35,26.158])B(x-.162,-.171,3.743,x+.149,.013,3.863,spot);
}
function elbows(){
  for(const [a,b]of [[eastLane[1],eastLane[2]],[eastLane[3],eastLane[4]]]){
    span(a,b,w=>{
      podiumPanel(0,w,12.519);
      grille(.319,w-.316,-.112,2.435,4.013,steel);
      grille(.314,w-.319,-.115,7.116,10.673,steel);
    });
  }
  for(const p of [atriumSouth,[...atriumNorth].reverse()]){
    for(let j=1;j<p.length;j++)elevation(p[j-1],p[j],(w,fit)=>{
      glassLine(0,w,2,.163,4.791,.02);
      B(0,.169,.022,w,.228,4.777,board);
      glassArt(fit,0,w,'23','20',4.749,11.63,-.044);
      B(0,.013,11.602,w,.437,12.697,clad);
    });
  }
}
function slab(){
  // Seal the shop projections and the offset soffits where the
  // restaurant corner, lobby and service footprints part company.
  const north=[bayStreet[0],[1371.49,-224.4],doorway37[1],[1364.112,-227.447]];
  const south=[bayStreet[1],[1372.2,-305.66],doorway38[0],[1364.611,-300.701]];
  for(const [p,h]of [[north,11.79],[south,12.294]]){
    plate(p,h,clad);
    plate(p,h-.068,shadow,true);
    for(let i=0;i<3;i++)span(p[i],p[i+1],w=>B(0,-.057,h-.11,w,.136,h+.048,pearl));
  }
  for(const [x,y,u,t]of [[1364.066,-250.733,1366.342,-227.154],[1364.209,-300.957,1366.557,-277.052],
    [1364.33,-281.581,1366.612,-246.619],[1366.213,-250.716,1391.397,-225.987],
    [1366.334,-301.748,1391.551,-277.182],[1391.03,-246.578,1394.183,-225.878],
    [1391.172,-301.824,1394.559,-281.061]])B(x,y,11.549,u,t,11.683,lining);
  B(1365.974,-281.034,.087,1366.251,-247.015,.162,drive);
}
const lining=new M(0x898577,.0214);
export function muranoLane(){
  group('穆拉诺东巷装卸口及双车库 · Murano service lane and garage entrances');
  span(...laneSouth,w=>garage(w,false));
  span(...laneNorth,w=>garage(w,true));
  span(...laneMiddle,common);
  elbows();
  slab();
}
