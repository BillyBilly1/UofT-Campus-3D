// 478 Dundas W occupies both historical frontages (N / trade 85 and
// N / hey 89), on title 5458072. Retain their identifiers, roof outlines
// and upper floors. The June 2021 view shows two separate doors. Split
// the lower shop and the glazed upper landing at the same central pier.
// Steps below grade, the cut over the stair and interiors are inferred.
import {block} from '../../../engine/geometry/context.js';
import {lower478,upper478} from '../../../simulation/harmony-well.js';
import {v,B,M,quad,panel,roofPanel,pole,rod,roundel,letters,cream,iron,tin,cast,oak,glass,daylight,slate} from '../spadina-south/kit.js';
import {surround,springDoor,brass,redOak,milk,black} from '../spadina-south/joinery.js';
import {booth,bowls} from '../spadina-south/display.js';
import {stool} from '../spadina-south/lofts.js';
const faceBrick=new M(0x993529,.0215),plaster=new M(0xead5b4,.0214),board=new M(0x925932,.0218),
  trim=new M(0x472821,.216),lip=new M(0x8c3327,.256),red=new M(0xba3929,.327),paper=new M(0xede3d7,.171),
  blue=new M(0x408fed,1.634),light=new M(0xf84636,1.637),menu=new M(0xe6b343,.192),
  mustard=new M(0xffcf48,.187),sage=new M(0x315f46,.247);
const floor=.93,base=-1.41;
function flight(a,down){
  const {n,tread,rise,l,r,y,door}=a;
  const last=y+(n-1)*tread;
  for(let j=0;j<n;j++){
    const t=y+j*tread,z=.15+rise*(j+1),back=j===n-1?door+.105:t+tread;
    B(l,t,down?base-.111:.107,r,back,z-.034,down?cast:faceBrick);
    B(l,t,z-.034,r,back,z,down?slate:lip);
    B(l+.037,t+.031,z,r-.039,t+.054,z+.0017,down?tin:brass);
    if(down){
      // Dropped soffit follows the flight under the left display.
      // The higher tread sets the clearance at every riser.
      const ceiling=j===n-1?.817:z+2.287;
      B(l,t,ceiling,r,j===n-1?10.967:t+tread,j===n-1?.93:2.573,plaster);

    }
  }
  for(const dir of [-1,1]){
    const x=dir<0?l+.098:r-.098;
    const tip=y+.061,h=.15+rise+.872;
    const z=.15+rise*n+.872;
    const stop=down?door-.343:last+.371;
    rod(v(x,tip,h),v(x,last+.061,z),.031,tin,9);
    rod(v(x,last+.061,z),v(x,stop,z),.031,tin,9);
    for(const i of [0,Math.floor(n/2),n-1]){
      const p=tip+i*tread,t=h+i*rise;
      pole(x,p,t-.202,t,.022,tin,6);
      rod(v(x,p,t-.182),v(x+dir*.103,p,t-.182),.019,iron,7);
      B(x+dir*.085-.016,p-.062,t-.246,x+dir*.085+.016,p+.063,t-.117,slate);
    }
    rod(v(x,stop,z),v(x+dir*.11,stop,z),.031,tin,8);
    block(x-.034,tip-.023,x+.034,stop+.025);
  }
}
function takeout(x,y,z,w,h,m){
  panel(x-w/2,x+w/2,y,z,z+h,paper);
  panel(x-w*.48,x+w*.48,y-.005,z+h*.793,z+h*.983,m);
  for(let i=0;i<4;i++){
    const t=z+h*(.11+i*.165);
    panel(x-w*.404,x+w*(.4-i*.034),y-.007,t,t+h*.052,m);
  }
}
function dining(a,b,y,z,t){
  B(a,y,z-.079,b,10.959,z,oak);
  B(a,10.856,z,b,10.979,t,trim);
  B(a,y,z,a+.057,10.912,t,plaster);
  B(b-.058,y,z,b,10.912,t,redOak);
  B(a+.156,10.842,z+.434,b-.147,10.861,z+1.945,board);
  const low=z<0;
  for(let j=0;j<3;j++)takeout(a+.549+j*(b-a-.971)*.5,10.832,z+1.115,.451,.63,j===1?red:sage);
  booth((a+b)/2,10.109,z,b-a-.198,low?redOak:lip,trim);
  for(const x of [a+.633,b-.62]){
    pole(x,9.51,z,z+.786,.048,tin,8);
    pole(x,9.51,z+.774,z+.842,.416,oak,14);
    bowls(x,9.502,z+.843,2,milk);
    for(const k of [-1,1])rod(v(x+k*.056,9.383,z+.864),v(x+k*.121,9.625,z+1.061),.007,trim,5);
    if(low||x>a+1)stool(x,8.925,z,trim);
    pole(x,9.538,t-.517,t,.013,iron,6);
    rod(v(x,9.538,t-.609),v(x,9.538,t-.452),.17,daylight,11,.091);
  }
}
function window(a,b,y,s,t,m){
  panel(a,b,y,s,t,glass);
  surround(a+.024,b-.024,s+.031,t-.032,y-.053,y+.038,m,.033);
  B(a,y-.046,t-.31,b,y+.011,t-.266,m);
}
function openLamp(x,y,z){
  B(x-.306,y,z-.124,x+.306,y+.048,z+.131,black);
  for(const t of [z-.094,z+.101])B(x-.284,y-.012,t-.008,x+.284,y+.009,t+.008,blue);
  letters('OPEN',x,y-.016,z,.503,.15,light,1,.008);
  for(const p of [x-.204,x+.204])pole(p,y+.036,z+.124,3.577,.008,iron,6);
}
export function harmony(){
  const {l,r,door,y}=lower478;
  // Left side, garden wall and latch edge for the two flights.
  B(85.7,4.478,.006,l,10.981,3.821,faceBrick);
  B(l-.133,y-.004,base-.116,l,10.978,.116,faceBrick);
  B(r,y-.071,base-.127,upper478.l,10.982,3.795,trim);
  B(r,4.448,.077,upper478.l,y,3.781,faceBrick);
  B(l,y-.054,base-.078,r,y,.15,cast);
  B(l,10.908,base-.145,r,10.994,.92,trim);
  block(85.7,4.458,l,10.985);
  block(r,4.448,upper478.l,10.989);
  flight(lower478,true);
  // The timber staircase lining is independent of the retaining walls.
  for(const [x,u]of [[l,l+.016],[r-.016,r]]){
    for(let i=0;i<10;i++){
      const t=y+.278*i,f=.15-.156*(i+1);
      B(x,t+.003,f+.003,u,t+.276,f+.211,iron);
    }
  }
  const post=87.833;
  window(l+.044,post-.038,door,base+.397,.712,iron);
  B(l,door-.049,base,post,door+.067,base+.421,redOak);
  B(l,door-.052,.691,r,door+.047,.841,trim);
  B(post-.073,door-.092,base,post+.092,door+.109,.712,trim);
  springDoor(post+.053,r-.044,door,base,.779,iron,null);
  takeout(88.25,door-.013,-.362,.32,.464,red);
  takeout(87.183,door-.015,.114,.589,.342,sage);
  block(l,door-.099,r,10.981);
  dining(l,r,door+.062,base,.817);
  B(l+.084,7.512,.777,r-.09,7.639,.817,daylight);
  // Keep the historical lower-floor name separate from the main sign.
  B(l-.042,4.339,2.273,r+.017,4.654,2.589,red);
  for(const z of [2.286,2.549])B(l-.032,4.331,z,r+.002,4.346,z+.016,brass);
  letters('HARMONY',(l+r)/2,4.314,2.423,2.028,.195,paper,1,.028);
  window(l,r,4.529,2.583,3.592,trim);
  B(l,4.492,2.526,r,7.151,2.597,board);
  B(l,4.469,3.568,r,4.687,3.842,trim);
  B(l+.984,4.498,2.589,l+1.032,4.663,3.589,trim);
  B(l+1.948,4.498,2.589,l+1.997,4.663,3.589,trim);
  openLamp(l+.502,4.494,3.31);
  panel(l+.165,l+.83,4.48,2.661,3.137,menu);
  for(let i=0;i<3;i++){
    const z=2.753+i*.138;
    roundel(l+.286,4.47,z,.057,i===2?red:iron,9);
    for(let j=0;j<2;j++)panel(l+.383,l+.762-j*.059,4.462,z-.033+j*.046,z-.017+j*.046,trim);
  }
  for(const p of [l+1.327,l+1.746,r-.463]){
    B(p-.127,4.834,2.592,p+.126,5.121,2.779,redOak);
    pole(p,4.941,2.779,2.991,.095,cream,11);
    pole(p,4.941,2.979,3.006,.109,lip,11);
  }
  B(l+.05,6.894,.917,r-.023,7.145,2.593,oak);
  dining(l,r,7.198,floor,3.836);
  // Narrow west return, under separate clinic signage on the older block.
  for(let j=0;j<6;j++){
    const x=85.745+j*.077;
    B(x,4.417,.166,x+.071,4.497,3.766,j===2?redOak:board);
  }
  B(85.78,4.373,1.179,86.182,4.439,2.708,red);
  surround(85.816,86.153,1.219,2.666,4.334,4.39,brass,.021);
}
export function noodles478(){
  const {l,r,door}=upper478;
  flight(upper478,false);
  B(r,4.481,.031,91.43,10.939,3.794,faceBrick);
  block(r,4.462,91.43,10.978);
  block(l,door-.105,r,10.976);
  springDoor(l+.072,r-.079,door,floor,3.452,trim,null);
  B(l-.025,door-.089,floor,l+.091,door+.181,3.818,faceBrick);
  B(r-.106,door-.083,floor,r+.036,door+.147,3.818,faceBrick);
  B(l,door-.081,3.432,r,door+.117,3.826,board);
  B(l,door+.057,.855,r,10.989,floor,oak);
  B(l+.006,10.799,floor,r,10.976,3.842,trim);
  B(l+.257,8.911,floor,r-.067,10.187,1.836,redOak);
  B(l+.207,8.878,1.832,r-.068,10.208,1.906,oak);
  for(const x of [l+.389,l+.819,l+1.131])bowls(x,9.068,1.906,1,milk);
  for(const z of [2.048,2.61]){
    B(l+.117,10.453,z,r-.104,10.863,z+.046,oak);
    for(let i=0;i<6;i++)pole(l+.212+i*.194,10.589,z+.046,z+.305,.081,i%3?paper:red,8);
  }
  for(const p of [5.083,6.229,7.73,9.382])
    B(l+.186,p,3.768,r-.218,p+.167,3.825,daylight);
  const p=(l+r)/2;
  takeout(p+.257,door-.015,2.309,.506,.597,sage);
  takeout(p-.294,door-.013,1.868,.373,.492,red);
  takeout(p+.181,door-.011,1.478,.352,.356,sage);
  B(l-.097,4.427,2.628,l+.177,4.651,3.421,paper);
  letters('478',l+.047,4.41,3.027,.259,.14,iron,1,.021);
  for(let i=0;i<8;i++){
    const x=r+.031+i*.074;
    B(x,4.404,.16,x+.068,4.503,3.772,i%3?board:redOak);
  }
  B(r+.047,4.369,.196,r+.216,4.452,3.546,red);
  for(let z=.256;z<3.272;z+=.217)
    quad(v(r+.047,4.36,z),v(r+.216,4.36,z+.067),v(r+.216,4.36,z+.167),v(r+.047,4.36,z+.1),paper);
  takeout(r+.426,4.386,1.125,.339,.672,red);
  takeout(r+.426,4.383,1.844,.339,.457,sage);
  // Continuous yellow fascia documented in the 2022 street photograph.
  const a=86.239,b=90.854;
  B(a,4.083,3.591,b,4.592,4.197,mustard);
  for(const z of [3.594,4.156])B(a-.021,4.051,z,b+.022,4.358,z+.039,trim);
  roundel(a+.387,4.062,3.899,.189,red,22);
  for(const i of [-1,0,1])rod(v(a+.296,4.054,3.827+i*.049),v(a+.492,4.054,3.886+i*.048),.009,paper,5);
  letters('HEY NOODLES',88.811,4.047,3.909,3.432,.311,black,1,.041);
}
