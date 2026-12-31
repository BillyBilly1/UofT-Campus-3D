import {doorGrille} from './market-leaf.js';
import {lowerEntry} from './coffee-step.js';
// The adjoining vintage stores and Lola share neither a fascia nor a roof.
// HCD volume 2 pp.117 and 119. Stock, decorative brushwork and loft
// interiors are interpretations. Dimensions along X are local wall stations.
import {B,M,v,quad,tri,rod,tube,pipe,ellipse,ring,side,under,panel,line,ledge,wall,
  cream,brass,limestone,iron,ash,paint,glass,shadow,lit,zinc} from './detail.js';
import {gable,blade,streetShop,sash} from './market-joinery.js';

const chalk=new M(0xcab998,.0214), tiles=new M(0x68adbb,.0214);
function shutter(l,r,z,t,y,mat,pitch){
  // Two crossing steel strips per scissor. Stop at the grille channels.
  const n=Math.max(1,Math.round((r-l)/pitch)),m=Math.max(1,Math.round((t-z)/.492));
  for(let i=0;i<n;i++){
    const a=l+i*(r-l)/n,b=l+(i+1)*(r-l)/n;
    for(let j=0;j<m;j++){
      const k=z+j*(t-z)/m,u=z+(j+1)*(t-z)/m;
      // Adjacent strips share a section plane. Tubes meet across
      // the seam, with no coincident caps at the internal pivots.
      tube(v(a,y,k),v(b,y,u),.013,mat,4);
      tube(v(b,y,k),v(a,y,u),.013,mat,4);
      const x=(a+b)*.5,h=(k+u)*.5;
      rod(v(x,y-.013,h),v(x,y+.013,h),.019,mat,6);
    }
  }
  // Cover the top and bottom ends inside the existing grille profile.
  for(const h of [z,t])B(l,y-.013,h-.012,r,y+.013,h+.012,mat);
  for(const x of [l,r])B(x-.018,y-.022,z,x+.018,y+.029,t,mat);
}
function brickPilaster(x,z,t){
  B(x-.118,-.095,z,x+.118,.034,t,wall.rust);
  for(const u of [z,z+.194,t-.169])B(x-.148,-.142,u,x+.147,.026,u+.145,wall.brown);
  for(let u=z+.477;u<t-.277;u+=.212)
    B(x-.119,-.102,u,x+.119,-.087,u+.019,wall.rose);
}
export function lostBoys(e,h){
  const {l,r,a,b,x}=e,mid=(l+a)*.5;
  streetShop(e,wall.red,paint.black,'lost',2.776,.59,2);
  panel(l,r,0,2.776,3.466,wall.ox);
  B(l+.056,-.187,2.816,r-.047,.018,3.437,iron);
  for(let u=l+.12;u<r-.14;u+=.193)B(u,-.197,2.877,u+.038,-.162,3.356,paint.black);
  blade(a-.61,b+.114,2.841,3.382,paint.mango,iron,'VINTAGE',2);
  shutter(l+.194,a-.146,.595,2.774,-.098,iron,.279);
  shutter(b+.146,r-.194,.595,2.774,-.098,iron,.279);
  {const [u,t,y]=doorGrille(e); shutter(u,t,.273,2.317,y,zinc,.242)}
  line('LOST',mid-.144,-.146,2.238,1.196,.34,paint.mango,2,.009,.204);
  line('BOYS',mid+.108,-.149,2.039,1.214,.369,paint.ivory,2,.009,.204);
  // The city plate shows painted brickwork on the south plinth. The
  // colours and strokes are illustrative, without duplicating the mural.
  const edge=a-.18,begin=l+.18,at=f=>begin+f*(edge-begin);
  panel(begin,edge,-.077,.15,.549,paint.wine);
  for(const [x0,x1,t0,t1,m]of [[.013,.339,.467,.37,paint.sky],[.335,.571,.241,.371,paint.ivory],
    [.421,.683,.287,.465,paint.sky],[.719,.991,.492,.245,paint.rose]]){
    quad(v(at(x0),-.081,t0-.049),v(at(x1),-.081,t1-.033),v(at(x1),-.081,t1+.024),v(at(x0),-.081,t0+.068),m);
  }
  for(const [j,path] of [[[.04,.19],[.093,.322],[.17,.282],[.212,.466],[.267,.201],[.415,.455]],
    [[.413,.247],[.476,.355],[.534,.198],[.614,.508],[.632,.311],[.719,.254]],
    [[.76,.414],[.859,.496],[.82,.202],[.948,.416],[.961,.298]]].entries()){
    for(let k=1;k<path.length;k++){
      const [f,h]=path[k-1],[u,z]=path[k];
      rod(v(at(f),-.092,h),v(at(u),-.092,z),.016,j===1?iron:cream,5,k===path.length-1?.007:.017);
    }
  }
  for(let i=0;i<2;i++)sash(l+i*(r-l)/2,l+(i+1)*(r-l)/2,3.466,h,wall.rust,'w',paint.charcoal,wall.brown);
  for(const u of [l+.131,(l+r)*.5,r-.121])brickPilaster(u,3.52,h-.297);
  for(const [d,z] of [[.192,3.45],[.298,3.58],[.129,h-.424],[.243,h-.166]])ledge(l,r,d,z,.104,wall.brown);
  B(l+.79,.872,h-.015,l+1.272,1.426,h+.811,wall.rust);
  B(l+.733,.832,h+.778,l+1.327,1.447,h+.864,wall.grey);
  line('38',x,e.d-.104,2.56,.371,.149,cream);
}
export function lola(e,h) {
  const {l,r,a,b}=e,w=r-l,c=(l+r)/2;
  streetShop(e,wall.grey,iron,'lola',2.787,.742);
  panel(l,r,0,2.787,3.516,wall.pale);
  B(l+.088,-.172,2.838,r-.062,.074,3.523,paint.charcoal);
  line('L O L A',c,-.202,3.176,w-.688,.31,brass,1,.024);
  for(const u of [l+.422,r-.436]){
    rod(v(u,-.19,3.483),v(u,-.462,3.586),.019,zinc);
    B(u-.136,-.524,3.483,u+.134,-.399,3.595,iron);
    B(u-.107,-.502,3.466,u+.11,-.413,3.481,lit.gold);
  }
  // HCD p.117. The white grille continues across the raised door
  // on the north side, inside its jambs and ahead of the handle.
  {const [u,t,y]=doorGrille(e); shutter(u,t,.443,2.492,y,satinWhite,.311)}
  for(const u of [b+.097,r-.081])B(u-.039,-.041,.145,u+.039,.013,2.782,wall.pale);
  // The north sidelight has a deep return beside the entrance.
  panel(b+.178,r-.174,.833,.749,2.722,paint.bottle);
  for(let j=0;j<6;j++){
    const u=b+.212+j*.083;
    B(u-.037,.716+(j%2)*.04,.749,u+.04,.84,2.722,j%2?paint.bottle:wall.grey);
  }
  shutter(l+.145,a-.088,.759,2.686,-.079,satinWhite,.242);
  // Recessed upper room behind the entire depth of the front balcony.
  const left=l+w*.264,back=1.016;
  panel(l,left,0,3.516,h,wall.cream);
  side(left,0,back,3.516,h,wall.pale);
  side(r-.012,0,back,3.516,h,wall.cream,true);
  const f=left+.412,g=r-.422;
  panel(left,f,back,3.516,h,chalk);
  panel(g,r,back,3.516,h,chalk);
  panel(f,g,back,6.181,h,chalk);
  panel(f,g,back+.154,3.55,6.181,glass);
  under(left,r,0,back+.321,h-.031,cream,true);
  under(left,r,0,back+.231,3.556,ash);
  panel(f,g,back+1.823,3.511,6.247,shadow);
  // Close the upper room above and beside the three recessed balcony
  // lights. The back wall otherwise floats beyond the balcony ceiling.
  under(f,g,back+.2,back+1.835,6.205,cream,true);
  under(f,g,back+.2,back+1.835,3.554,ash);
  for(const u of [f,g])B(u-.043,back+.156,3.516,u+.043,back+1.852,6.224,chalk);
  for(const u of [f+.143,g-.143]){
    B(u-.096,back+.352,3.599,u+.081,back+.529,6.204,wall.grey);
    B(u-.071,back+.313,3.615,u+.058,back+.361,6.184,cream);
  }
  B(f+.243,back+1.331,3.546,g-.138,back+1.811,4.183,wall.brown);
  B(f+.221,back+1.301,4.151,g-.121,back+1.833,4.217,mapleWood);
  for(const u of [f,(f+g)*.5,g])B(u-.047,back-.043,3.517,u+.047,back+.226,6.219,cream);
  for(const z of [3.563,4.38,5.478,6.065])B(f,back-.032,z,g,back+.207,z+.083,cream);
  B(l+.043,-.479,3.517,r-.031,.124,3.681,limestone);
  for(const z of [3.766,4.621])B(l+.113,-.433,z,r-.122,-.355,z+.06,iron);
  for(let u=l+.148;u<r-.12;u+=.137)pipe(u,-.393,3.675,4.665,.02,iron,5);
  for(const u of [l+.133,left,r-.123]){
    B(u-.096,-.467,3.647,u+.097,-.269,4.643,wall.grey);
    B(u-.119,-.486,4.622,u+.113,-.24,4.753,limestone);
  }
  gable(left-.193,r+.032,h,2.972,chalk,iron,'loft',5.813);
  for(const u of [left+.14,r-.169])for(let i=0;i<3;i++)
    B(u-.127,-.199,h-.128*i,u+.129,.107,h+.113-.128*i,chalk);
}
const satinWhite=new M(0xb4baba,.31);
const mapleWood=new M(0x864b29,.0214);
// A frieze of coloured clinker and a blue sign covering the upper panes,
// rather than a thin generic colour stripe. Blue render stops at the first
// floor sill, with paired brick-red heads over the upper openings.
export function butterfly(e,h,blue){
  const {l,r,a,b}=e,x=(l+r)/2;
  streetShop(e,tiles,paint.wine,'butterfly',2.852,.441,2);
  panel(l,r,0,2.852,3.616,tiles);
  for(let j=0;j<5;j++){
    const z=2.872+.146*j;
    for(let i=0;i<14;i++){
      const p=l+.022+i*(r-l-.033)/14;
      panel(p,p+(r-l-.033)/14-.021,-.011,z,z+.133,[tiles,paint.sky,tiles,wall.cream,tiles][(i+j*3)%5]);
    }
  }
  const navy=new M(0x244690,.31);
  B(l+.152,-.218,2.426,r-.161,-.033,3.186,navy);
  for(const [u,s] of [[l+.49,1],[r-.54,-1]]){
    for(const [dx,dz,k,m]of [[-.158,.108,.235,cream],[.14,.124,.246,paint.rose],
      [.099,-.108,.188,paint.sky],[-.124,-.08,.189,paint.mango]]){
      ellipse(u+s*dx,-.227,2.786+dz,k,k,m,9);
      ring(u+s*dx,-.234,2.786+dz,k*.443,k*.44,brass,.014,9);
    }
    rod(v(u-.052*s,-.24,2.58),v(u+.043*s,-.244,2.987),.032,brass,6);
  }
  line('BUTTERFLY',x,-.241,2.788,r-l-1.512,.342,cream,1,.009,.111);
  shutter(l+.187,a-.179,.407,2.47,-.092,iron,.245);
  shutter(b+.179,r-.187,.407,2.47,-.092,iron,.245);
  {const [u,t,y]=doorGrille(e); shutter(u,t,.638,2.417,y,iron,.213)}
  for(let j=0;j<2;j++){
    const f=l+j*(r-l)*.5,g=f+(r-l)*.5;
    sash(f,g,3.616,h,blue,'w',cream,paint.red);
    const u=(f+g)/2,z=h-(h-3.616)*.162;
    B(u-.692,-.127,z,u+.692,.034,z+.225,paint.red);
    for(let i=-3;i<=3;i++)B(u+.184*i-.078,-.141,z+.006,u+.184*i+.079,-.11,z+.211,wall.scarlet);
  }
  ledge(l,r,.147,h-.123,.157,blue);
  const f=l+.771,g=r-.913;
  tri(v(f,-.089,h),v(g,-.089,h),v((f+g)/2,-.089,h+.453),blue);
  for(const u of [f,g])rod(v(u,-.153,h),v((f+g)/2,-.153,h+.453),.052,paint.indigo,4);
  for(let j=1;j<=10;j++)B(f+j*(g-f)/11-.047,-.173,h-.094,f+j*(g-f)/11+.047,.036,h+.065,wall.scarlet);
}

export function vintage(e,h,bay){
  const {l,r,a,b}=e;
  streetShop(e,wall.grey,iron,'vintage',3.046,1.403,2);
  lowerEntry();
  panel(l,r,0,3.046,3.713,wall.grey);
  const f=b+.287,g=r-.194,c=(f+g)/2;
  B(f,-.203,3.035,g,.015,3.624,paint.yellow);
  panel(f+.119,f+.599,-.221,3.124,3.559,paint.red);
  line('CL',f+.346,-.234,3.343,.371,.211,cream,2);
  line('VINTAGE',c+.297,-.234,3.351,g-f-.734,.341,iron,2,.009);
  line('CRAZYLOKO',c,-.186,2.607,g-f-.331,.18,cream,1,.007);
  shutter(f,g,1.537,2.899,-.137,iron,.273);
  B(f-.038,-.384,1.316,g+.045,.072,1.426,iron);
  B(f+.118,-.401,1.434,g-.128,-.338,1.731,paint.bottle);
  line('WU WEI COFFEE',c,-.412,1.583,g-f-.377,.174,cream,1,.007);
  for(const u of [f+.157,g-.171])pipe(u,-.35,1.406,1.741,.016,brass);
  // A splayed bay supports the bargeboards; the dormer is much taller
  // than the little paired window to the south.
  const i=l+1.47,j=r-.182,d=(j-i)/2;
  sash(l,i,3.713,h,wall.grey,'w',cream,wall.cream);
  panel(j,r,0,3.713,h,wall.grey);
  const path=[[i,0],[i+d*.419,-.44],[j-d*.417,-.44],[j,0]];
  bay(path,4.186,6.524,cream,3.713,true,wall.grey,h);
  panel(i,j,.991,3.713,h,shadow);
  under(i,j,-.445,.997,h-.021,limestone,true);
  gable(i-.156,j+.142,h-.034,3.013,wall.grey,iron,'loft',5.45);
  for(const u of [i+.144,j-.155])
    rod(v(u,-.566,h+.179),v((i+j)*.5,-.569,h+2.536),.044,chalk,4);
  for(const u of [i+.117,j-.113]){
    B(u-.122,-.621,h-.054,u+.125,.049,h+.095,wall.cream);
    rod(v(u,-.489,h),v(u,-.083,h-.563),.09,wall.grey,4);
  }
  for(let i=0;i<7;i++)B(l+.115+i*.175,-.08,h-.178,l+.209+i*.175,.093,h+.167,iron);
}

