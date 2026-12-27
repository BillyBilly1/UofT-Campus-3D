// Bloor south, Major and Brunswick. Evidence and inferred dimensions in
// docs/bloor-south-evidence.md. The mural is an original streetscape.
import {B,v,rod,span,quad,tri,panel,place,Y,glazing,zinc,ash,brass,lead,oak,cream,pair,arch} from '../bloor/detail.js';
import {cuts} from './shop-cuts.js';
import {typeLine as type} from './shop-type.js';
import {millwork,colour,disc,loop,frame,globe,ebony,metal,luminous,cool,bone,maple,walnut,lemon,leaf,jade,wine,paints} from './shop-millwork.js';
import {shell,register,plant,counter} from './shop-room.js';
import {retail} from './shop-displays.js';
import {dining} from './shop-dining.js';

const steel=colour(0xc7c7c4,.408),stone=colour(0xcbbb9f,.0212),glass=glazing(-7);
const light=colour(0xfff8e9,1.48),gold=colour(0xffaf27,1.25),blue=colour(0x004d95,.41);
const brown=colour(0x8f4a39,.0215),red=colour(0x9b4435,.0215),enamel=colour(0x1d1f23,.437);
const cut=1.59;
export function southReturn(d,h,n,m,no,turn){
  if(no===459&&turn===-1){
    const l=d-21.8,r=d-2.37;
    B(0,.012,.114,l,.217,h,stone);
    for(let x=2.76;x<l-.311;x+=.817){
      B(x,-.024,.226,x+.016,.118,h-.051,ash);
      for(let z=.337;z<h-.213;z+=1.316)B(x-.784,-.027,z,x+.014,.091,z+.019,ash);
    }
    B(.67,-.067,.155,2.086,.066,2.605,metal);
    frame(.696,2.052,-.088,.18,2.584,.064,steel);
    B(.879,-.147,1.237,1.26,-.067,1.284,steel);
    for(const x of [.214,l-.238]){
      rod(v(x,-.102,.126),v(x,-.102,h),.05,zinc,8);
      for(let z=.311;z<h;z+=1.53)B(x-.067,-.179,z,x+.067,.028,z+.054,lead);
    }
    majorGlass(l,d,h,19);
    panel(l,r,0,.119,4.559,colour(0x442c65));
    B(r,-.035,.124,r+.25,.167,4.569,stone);
    panel(r+.25,d,.126,.267,3.16,glass);
    frame(r+.22,d,-.056,.155,3.19,.083,steel,.194);
    B(r+.25,-.048,3.152,d,.184,4.571,cream);
    B(r+.25,-.063,3.275,d,.127,3.769,wine);
    mural(l,r);
    return true;
  }
  if(no===481&&turn===1){
    brunswick(cut,d,h,[3.07,5.596,8.157,10.755,13.295,15.811],false);
    return true;
  }
  return false;
}
function mural(l,r){
  // The public artwork on Major is not used as a texture. The original
  // silhouettes here evoke the neighbourhood with houses and flowering trees.
  const sky=colour(0x802e71),grass=colour(0xafaf30),aqua=colour(0x228ba8);
  const colours=[wine,aqua,paints[1],sky,jade,paints[2],paints[10],paints[6]];
  panel(l,r,-.002,.113,1.196,grass);
  const pitch=(r-l-.6)/12;
  for(let i=0;i<12;i++){
    const x=l+.3+(i+.5)*pitch,t=[2.32,2.86,2.53,2.34,3.01,2.67,2.35,2.95,2.72,2.49,2.16,2.47][i];
    const m=colours[(i*3)%8],c=colours[(i+5)%8];
    panel(x-.743,x+.748,-.006,.74,t,m);
    tri(v(x-.765,-.008,t-.127),v(x+.762,-.008,t-.127),v(x-.137,-.008,t+.55),c);
    for(const side of pair){
      const u=x+.367*side;
      for(const z of [t-.589,t-1.088]){
        panel(u-.149,u+.149,-.011,z,z+.314,i%4===2?bone:lemon);
        panel(u-.02,u+.02,-.014,z,z+.308,m);
      }
    }
    panel(x-.213,x+.215,-.013,.74,1.468,c);
    for(let j=0;j<4;j++)disc(x-.69+j*.438,-.018,3.713+.329*Math.sin(i*5+j*2),.019+.012*(j%2),bone,6);
  }
  for(const [i,x]of [l+.42,l+3.46,l+7.77,r-7.43,r-3.451,r-.598].entries()){
    const y=-.023,t=i%2?2.344:2.96;
    panel(x-.059,x+.051,y,.492,t,walnut);
    for(let j=0;j<6;j++)disc(x+.315*Math.sin(j*1.03),y-.001*j-.002,t+.478*Math.cos(j*1.03),.344,j%3?i%2?leaf:paints[10]:grass,9,1.34);
  }
  B((l+r)/2-.263,-.197,3.918,(l+r)/2+.261,.036,4.149,metal);
  B((l+r)/2-.211,-.153,3.903,(l+r)/2+.218,-.082,3.925,luminous);
}
function majorGlass(l,r,h,n){
  const s=4.556,t=h-.286;
  B(l,-.089,s-.064,r,.284,s+.037,steel);
  B(l,-.131,t,r,.356,h+.089,cream);
  B(l,-.174,h+.071,r,.371,h+.118,steel);
  B(l,.092,s-.037,r,2.643,s+.021,lead);
  B(l,.092,t-.024,r,2.643,t+.018,bone);
  panel(l,r,2.636,s,t,colour(0x686461,.37935));
  for(let i=0;i<n;i++){
    const x=l+i*(r-l)/n,b=x+(r-l)/n;
    panel(x,b,.102,s,t,glass);
    frame(x,b,-.035,s,t,.031,steel,.172);
    B(x,-.011,t-.442,b,.166,t-.393,steel);
    if(i%5===1||i%5===2)panel(x,.02+b,.19,t-.73,t-.412,ash);
    if(i%3===1){
      B(x+.049,1.186,s+.041,b-.103,1.698,s+.764,oak);
      B(x,1.101,s+.742,b,1.73,s+.795,cream);
      B(x+.371,1.276,s+.799,x+.454,1.413,s+1.048,lead);
      B(x+.139,1.303,s+.939,b-.127,1.367,s+1.337,metal);
      B(x+.157,1.286,s+.962,b-.146,1.311,s+1.31,paints[11]);
      B(x+.063,.644,t-.088,b-.064,.793,t-.015,cool);
    }
  }
}
// Inset double hung sashes, rusticated stone heads at 487. The Brunswick
// third storey has a gridded transom, stone keys on the level below.
function sash(x,s,t,w,kind,index){
  const a=x-w/2,b=x+w/2;
  for(const u of [a-.018,b-.034])B(u,.013,s,u+.047,1.477,t,stone);
  B(a,.013,s,b,1.477,s+.043,oak);
  B(a,.013,t-.041,b,1.477,t,ash);
  panel(a,b,1.472,s,t,index%3?colour(0x7d7068,.37923):colour(0x524c47,.37937));
  panel(a,b,.144,s,t,glass);
  frame(a,b,.07,s,t,.063,bone,.146);
  const h=kind===2?t-.639:(s+t)/2;
  B(a,.066,h-.031,b,.212,h+.034,cream);
  if(kind===2){
    for(let i=1;i<5;i++)B(a+w*i/5-.012,.086,h,a+w*i/5+.012,.171,t,cream);
    for(let i=1;i<3;i++)B(a,.084,h+(t-h)*i/3-.014,b,.162,h+(t-h)*i/3+.017,cream);
  }
  for(let i=0;i<[4,13,0,9,21][index%5];i++)B(a+.037,.283,t-.139-.066*i,b-.041,.323,t-.081-.066*i,steel);
  B(a-.097,-.115,s-.125,b+.097,.217,s+.03,stone);
  if(kind===0){
    B(a-.071,-.073,t,b+.072,.192,t+.227,stone);
    for(let i=0;i<8;i++)B(a-.055+i*w/8,-.091-(i%3)*.009,t+.028,a+.08+i*w/8,-.059,t+.201,stone);
  }else if(kind===1){
    B(x-.118,-.044,t,x+.119,.117,t+.382,cream);
    B(x-.153,-.061,t+.382,x+.151,.117,t+.41,stone);
  }
}
function rhythm(l,r,xs,w,s,t,z,b,m,kind){
  let x=l;
  for(const [i,u]of xs.entries()){
    const a=u-w/2,q=u+w/2;
    panel(x,a,0,z,b,m);panel(a,q,0,z,s,m);panel(a,q,0,t,b,m);
    sash(u,s,t,w,kind,i+kind);x=q;
  }
  panel(x,r,0,z,b,m);
}
export function southCrown(no,w,z,h,m){
  if(no===459){
    B(0,-.044,z,w,.236,4.562,cream);
    majorGlass(0,w,h,12);
  }else if(no===487){
    for(const [i,s]of [z,7.166].entries())rhythm(0,w,[w*.258,w*.736],1.259,s+.458,s+2.631,s,i?h:7.166,m,0);
    for(const [i,y]of [.129,.224,.271,.339].entries())B(0,-y,h-.357+i*.133,w,.124,h-.202+i*.133,i===3?zinc:metal);
    for(let x=.185;x<w;x+=.243)B(x-.042,-.179,h-.498,x+.042,.036,h-.332,metal);
    B(w*.544,-.074,6.12,w*.631,.067,6.264,metal);
    B(w*.581,-.366,6.138,w*.61,-.045,6.186,lead);
  }else if(no===481){
    const xs=[2.678,4.556,8.524,10.326,14.645,16.51];
    brunswick(0,w-cut,h,xs,true);
    // Stepped limestone soffit tying the clipped wall to the roof cap.
    for(const [z,spanX,depth]of [[h-.32,.68,.108],[h-.212,1.013,.107],[h-.105,1.342,.13],[h+.025,1.482,.18]]){
      B(w-spanX,-.029,z,w+.029,spanX,z+depth,stone);
    }
    span([w-cut,0],[w,cut],t=>{
      brunswick(0,t,h,[t/2],false,true);
      disc(t/2,-.059,.662,.397,metal,22,.595);
      loop(t/2,-.063,.662,.375,.027,stone,22,.598);
      type('1908',t/2,-.074,.662,.395,.126,bone,1,.013);
    });
  }else return false;
  return true;
}
function brunswick(l,r,h,xs,front,corner=false){
  const top=7.276;
  rhythm(l,r,xs,1.068,4.717,6.526,3.864,top,red,1);
  const attic=front?[2.678,4.556,7.617,9.428,11.25,14.645,16.51]:xs;
  rhythm(l,r,attic,1.147,7.907,9.526,top,h,red,2);
  const columns=front?[.327,5.949,12.851,r-.824]:corner?[]:[l+.245,6.88,11.94,r-.459];
  for(const x of columns){
    B(x-.273,-.076,3.861,x+.273,.067,h-.59,brown);
    for(let j=0;j<4;j++){
      const u=.215+j*.059;
      B(x-u,-.106-j*.041,h-1.394+j*.108,x+u,.158,h-1.27+j*.108,stone);
    }
    B(x-.463,-.284,h-.982,x+.467,.124,h-.834,cream);
  }
  B(l,-.153,h-.878,r,.28,h-.123,stone);
  B(l,-.197,h-.833,r,.17,h-.769,cream);
  B(l,-.416,h-.263,r,.23,h-.178,cream);
  B(l,-.452,h-.173,r,.19,h+.054,stone);
  B(l,-.497,h+.036,r,.267,h+.104,cream);
  for(let u=l+.211;u<r-.128;u+=.397)B(u-.096,-.341,h-.39,u+.093,-.13,h-.221,stone);
  for(let u=l+.821;u<r-.069;u+=1.914)disc(u,-.166,h-.594,.129,cream,12);
  if(front)for(const x of [3.347,15.664]){
    for(let j=0;j<4;j++){
      const b=2.394-j*.574;
      B(x-b,-.202,h+.058+j*.184,x+b,.207,h+.248+j*.184,brown);
      B(x-b,-.271,h+.209+j*.184,x+b,.282,h+.263+j*.184,stone);
    }
    disc(x,-.28,h+.532,.371,cream);
    disc(x,-.294,h+.532,.268,walnut);
    B(x-.062,-.317,h+.701,x+.063,-.19,h+1,cream);
  }
  const openings=front?frontGround:xs;
  let a=l;
  for(const [i,x]of openings.entries()){
    const entry=front&&i===2,stair=front&&i===4,last=!corner&&!front&&i===5;
    const b=entry?1.173:stair||last?.663:.768;
    const s=entry||stair||last?.153:1.104;
    const t=entry?3.529:3.142;
    brickPier(a,x-b);
    panel(x-b,x+b,0,.122,s,red);
    panel(x-b,x+b,0,t,3.864,red);
    if(entry)portal(x);
    else{
      panel(x-b,x+b,.121,s,t,glass);
      frame(x-b,x+b,.048,s,t,.064,darkTimber,.21);
      if(!stair&&!last){
        for(const u of [-.251,.251])B(x+u-.013,.068,s,x+u+.013,.161,2.651,darkTimber);
        for(const h of [1.51,1.896,2.289])B(x-b,.069,h,x+b,.161,h+.025,darkTimber);
      }
      B(x-.136,-.064,t,x+.131,.139,t+.438,stone);
      if(stair||last){
        sideEntry(x,b,stair);
      }else{
        B(x-b-.022,-.099,1.013,x+b+.033,.267,1.121,stone);
        boutiqueCanopy(x,b,front?i===1||i===3:corner||i===1);
        if(!front){
          panel(x-b,x+b,.901,s,t,buffBrick);
          B(x-b,.456,t-.252,x+b,.821,t-.153,cool);
          B(x-b,.478,2.043,x+b,.823,2.109,oak);
          for(let k=0;k<3;k++){
            const u=x-.461+k*.457;
            bag(u,.441,2.109,i*3+k);
          }
          B(x-b,.496,s+.192,x+b,.892,s+.249,walnut);
          for(let k=0;k<4;k++)for(let j=0;j<3;j++){
            const q=x-b+.077+k*.341;
            if(i%2===0&&j===0)wallShoes(q+.151,.438,s+.247,paints[(i*3+k)%12],k%2);
            if(i%2&&j<=((k+i)%3))B(q,.438,s+.247+j*.116,q+.311,.841,s+.351+j*.116,paints[(i*3+j+k)%12]);
          }
        }
      }
    }
    a=x+b;
  }
  brickPier(a,r);
  if(front)for(const x of [1.729,3.091,4.54]){
    B(x-.485,-.091,.244,x+.481,.132,.477,stone);
    for(let k=0;k<4;k++)B(x-.436,-.108,.267+.043*k,x+.428,-.084,.287+.043*k,lead);
  }
  if(!front&&!corner){
    B(r-1.321,-.122,.166,r-1.208,.101,h-.233,zinc);
    for(let j=0;j<6;j++)B(r-1.381,-.155,.664+1.675*j,r-1.134,.068,.704+1.675*j,lead);
  }
}
// The Savers exterior resolves the offset door, two unequal window rows
// and only four street-level windows. The angle to Brunswick has its own bay.
const frontGround=[2.091,4.376,7.848,11.367,14.352,16.837];
const canvas=colour(0xdb0718,.389),stain=colour(0x583629,.0218),darkTimber=colour(0x37231c,.0218);
function clothWords(line,x,z,w,h){
  // Flat printed vinyl follows the actual slope of the canopy.
  const font=cuts[1],glyphs=[...line].map(c=>font[c]);
  const width=glyphs.reduce((a,g)=>a+g[0],0);
  let at=0;
  for(const [pitch,...contours]of glyphs){
    for(const [xy,indices]of contours){
      const vertices=[];
      for(let k=0;k<xy.length;k+=2){
        const t=z+h*(xy[k+1]-274)/700;
        vertices.push(v(x+w*((at+xy[k])/width-.5),-.672+.588*(t-2.403)/.788,t));
      }
      for(let i=0;i<indices.length;i+=3)
        tri(vertices[indices[i]],vertices[indices[i+1]],vertices[indices[i+2]],bone);
    }
    at+=pitch;
  }
}
function boutiqueCanopy(x,b,brand){
  const q=b+.053;
  quad(v(x-q,-.663,2.403),v(x+q,-.663,2.403),v(x+q,-.075,3.191),v(x-q,-.075,3.191),canvas);
  panel(x-q,x+q,-.667,2.354,2.403,canvas);
  if(brand){
    clothWords('value village',x,2.891,1.353,.153);
    clothWords('BOUTIQUE',x-.362,2.691,.624,.091);
  }else{
    // The short outer inscriptions cannot be read reliably in the small
    // Savers image. Retain their two rows, without guessing a slogan.
    for(const [i,t]of [2.889,2.707].entries()){
      let a=x-.315;
      for(const d of i?[.081,.132,.129,.117,.079,.061]:[.069,.118,.128,.086,.113]){
        const q=z=>-.675+.588*(z-2.403)/.788;
        quad(v(a,q(t),t),v(a+d,q(t),t),v(a+d,q(t+.11),t+.11),v(a,q(t+.11),t+.11),bone);
        a+=d+.015;
      }
    }
  }
  for(const dir of pair){
    const u=x+dir*q;
    tri(v(u,-.663,2.404),v(u,-.034,2.404),v(u,-.074,3.191),canvas);
    rod(v(u,-.041,2.397),v(u,-.642,2.393),.015,metal,5);
    rod(v(u,-.044,3.198),v(u,-.65,2.404),.014,metal,5);
  }
}
function brickPier(a,b){
  if(a>=b)return;
  panel(a,b,0,.118,3.866,red);
  for(let j=0;j<7;j++){
    const z=1.144+j*.384;
    B(a,-.057,z,b,.043,z+.351,red);
    panel(a,b,-.017,z+.348,z+.383,darkTimber);
  }
  B(a,-.094,1.016,b,.168,1.121,stone);
  B(a,-.084,3.807,b,.078,3.881,brown);
}
function sideEntry(x,b,numbered){
  B(x-b+.012,.172,.184,x+b-.01,.237,3.137,darkTimber);
  frame(x-b+.114,x+b-.104,.057,.473,2.367,.091,stain);
  panel(x-b+.213,x+b-.202,.125,1.187,2.216,glass);
  frame(x-b+.139,x+b-.104,.044,1.125,2.263,.061,darkTimber);
  frame(x-b+.197,x+b-.172,.055,.56,1.065,.043,stain);
  for(const k of [-1,0,1])B(x+k*.217-.011,.043,1.173,x+k*.217+.011,.116,2.216,stain);
  B(x-b+.158,.037,1.773,x+b-.143,.113,1.804,stain);
  if(numbered)type('481',x,.012,2.766,.714,.268,bone,1,.031);
  B(x-.543,-.049,1.134,x-.474,.18,1.463,brass);
  for(let i=0;i<3;i++)B(x-b-.041,-.328+i*.197,.129,x+b+.054,.31,.229+i*.116,ash);
}
function portal(x){
  for(let j=0;j<3;j++){
    const y=-.245+j*.241,z=.233+j*.12;
    B(x-1.173,y,.123,x+1.169,.683,z,ash);
    B(x-1.175,y-.012,z-.018,x+1.172,y+.038,z+.006,stone);
  }
  panel(x-1.169,x+1.169,.578,2.457,3.531,glass);
  // The fanlight rises into the transom well, above the suspended shop
  // ceiling. Return its shadow to the timber frame, masking the slab edge.
  panel(x-1.163,x+1.163,.596,2.989,3.545,darkTimber);
  B(x-1.147,.603,2.982,x+1.148,1.016,3.048,stain);
  rod(v(x,.239,3.226),v(x,.239,3.51),.014,metal,6);
  B(x-.093,.144,2.953,x+.104,.335,3.222,luminous);
  frame(x-.118,x+.126,.121,2.922,3.261,.029,ebony);
  for(const z of [2.929,3.218])B(x-.151,.086,z,x+.152,.377,z+.046,metal);
  rod(v(x,.223,3.261),v(x,.223,3.37),.16,metal,6,.024);
  for(const side of pair){
    const c=x+side*.542;
    B(c-.544,.52,.479,c+.544,.647,1.37,stain);
    frame(c-.542,c+.542,.492,.461,2.524,.119,darkTimber,.161);
    frame(c-.433,c+.433,.479,1.329,2.411,.084,stain,.124);
    frame(c-.372,c+.372,.481,.661,1.262,.069,darkTimber,.119);
    B(c-.295,.511,.736,c+.295,.572,1.193,stain);
    panel(c-.359,c+.359,.569,1.391,2.34,glass);
    const pull=x+side*.193;
    for(const z of [1.218,1.578])B(pull-.029,.389,z,pull+.027,.513,z+.044,brass);
    rod(v(pull,.391,1.212),v(pull,.391,1.621),.021,brass,7);
    B(x+side*1.114-.049,.023,.468,x+side*1.114+.049,.681,2.559,darkTimber);
    const u=x+side*1.569;
    B(u-.423,-.249,.154,u+.423,.677,3.511,stone);
    B(u-.469,-.338,.186,u+.469,.623,.539,cream);
    B(u-.474,-.357,2.386,u+.474,.636,2.476,cream);
    B(u-.138,-.412,1.926,u+.137,-.264,2.346,enamel);
    B(u-.089,-.519,1.981,u+.089,-.405,2.278,luminous);
    frame(u-.105,u+.108,-.534,1.943,2.307,.024,ebony);
    for(const q of [1.937,2.287])B(u-.144,-.545,q,u+.141,-.294,q+.044,ebony);
    rod(v(u,-.445,2.331),v(u,-.445,2.476),.135,metal,6,.024);
  }
  B(x-1.161,.452,2.442,x+1.163,.647,2.567,stain);
  B(x-1.179,-.037,2.49,x-1.079,.621,2.587,stain);
  B(x+1.079,-.037,2.49,x+1.179,.621,2.587,stain);
  for(let j=0;j<18;j++){
    const p=i=>v(x-1.177*Math.cos(i*Math.PI/18),-.188,2.35+1.177*Math.sin(i*Math.PI/18));
    const a=p(j),b=p(j+1);
    quad(a,b,v(b.x,-.188,3.748),v(a.x,-.188,3.748),stone);
    quad(a,b,v(b.x,.584,b.z),v(a.x,.584,a.z),cream);
    if(j%3===0&&j>0)rod(v(x,.541,2.489),v(a.x,.541,a.z),.023,darkTimber,6);
  }
  arch(x,-.174,2.35,1.134,.236,.192,cream,18);
  B(x-2.101,-.218,3.481,x+2.102,.254,3.824,stone);
  B(x-2.23,-.388,3.734,x+2.233,.282,3.839,cream);
  B(x-2.292,-.421,3.838,x+2.297,.282,3.935,stone);
}
function sleep(p){
  const {w,mid}=p;
  millwork(p);shell(p);retail(p);
  B(0,-.111,3.149,w,.193,p.h,cream);
  B(0,-.15,3.224,w,.143,3.782,wine);
  B(mid-3.759,-.191,3.17,mid+3.751,.102,3.814,blue);
  type('Sleep Country',mid,-.253,3.508,5.912,.483,light,1,.083);
  for(let i=0;i<4;i++){
    const x=1.77+i*3.131;
    B(x-1.253,5.965,.235,x+1.253,6.352,2.574,bone);
    for(let j=0;j<5;j++){
      const z=.348+.423*j;
      B(x-1.219,5.671,z,x+1.219,6.137,z+.046,steel);
      for(let k=0;k<4;k++){
        const u=x-1.167+k*.58;
        B(u,5.728,z+.047,u+.521,6.081,z+.269,j===0?paints[i]:bone);
        B(u+.121,5.705,z+.046,u+.351,5.755,z+.281,paints[(i+2*j+k)%12]);
      }
    }
  }
  counter(7.24,9.366,3.966,1.153,metal,cream);register(8.193,4.025,1.153);
  plant(11.884,4.095,.187,1.47);
}
// The former tavern name and display shelves are visible in the second
// official photograph. Use the room-side depth to retain sightlines through
// the upper door glass, without opening the simulated building.
const buffBrick=colour(0xaa874f,.0215),railMetal=colour(0xb6b3ad,.469);
function wallShoes(x,y,z,paint,left){
  B(x-.135,y,z,x+.132,y+.097,z+.026,bone);
  B(x-.115,y+.004,z+.024,x+.123,y+.094,z+.077,paint);
  const point=(u,h)=>v(x+(left?u:-u),y+.001,z+h);
  quad(point(-.111,.067),point(.109,.067),point(.108,.138),point(.009,.133),paint);
  B(x-.011,y+.008,z+.122,x+.018,y+.082,z+.135,cream);
}
function brunswickWall(){
  const l=4.731,r=11.808;
  B(.121,6.189,.196,13.415,6.363,3.193,buffBrick);
  B(l,6.112,2.369,r,6.203,2.977,stone);
  type('Ye Olde',l+.998,6.101,2.681,1.881,.301,lemon,4,0);
  type('Brunswick House',l+4.446,6.101,2.681,4.734,.449,colour(0x572639),4,0);
  for(let j=0;j<5;j++)B(l+.05+j*1.746,5.901,.448,l+.082+j*1.746,6.196,2.336,metal);
  for(let j=0;j<3;j++){
    const z=1.724+j*.211;
    B(l,5.811,z-.029,r,6.13,z,cream);
    for(let i=0;i<19;i++)wallShoes(l+.24+i*.362,5.864,z,[metal,walnut,ash,paints[0],ebony,bone][(i*3+j)%6],i%2);
  }
  // Uprights, square railing and densely hung belts below the shoe shelves.
  B(l+.026,5.813,1.508,r-.068,5.851,1.544,steel);
  for(let j=0;j<46;j++){
    const u=l+.088+j*.149;
    B(u,5.784,.516+.119*(j%3),u+.116,5.937,1.49,[paints[11],metal,walnut,bone,ebony,paints[3]][j%6]);
    B(u+.047,5.821,1.444,u+.069,5.849,1.537,steel);
  }
}
function bag(x,y,z,i){
  const w=[.149,.12,.113,.133][i%4],m=[ebony,walnut,paints[3],wine,paints[11],maple][i%6];
  const p=(a,t)=>v(x+a,y,z+t);
  B(x-w,y+.008,z,x+w,y+.152,z+.208,m);
  quad(p(-w,.174),p(0,.111),p(w,.174),p(w,.206),m);
  tri(p(-w,.174),p(w,.206),p(-w,.206),m);
  loop(x,y+.011,z+.207,w*.661,.014,metal,10,1.356);
  for(const dir of pair)disc(x+dir*w*.773,y-.005,z+.178,.011,brass,6);
  disc(x,y-.006,z+.117,.016,brass,7);
}
function purseWall(){
  const left=.369,right=4.442;
  B(left,6.014,.198,right,6.214,2.882,bone);
  for(const u of [left+.047,left+1.996,right-.047])B(u-.02,5.911,.197,u+.02,6.044,2.774,steel);
  for(let i=0;i<4;i++){
    const z=.511+i*.535;
    B(left,5.884,z+.32,right,5.972,z+.347,railMetal);
    for(let j=0;j<11;j++){
      const u=left+.256+j*.358;
      bag(u,5.756,z,i*2+j);
      B(u-.009,5.817,z+.262,u+.009,5.937,z+.339,metal);
    }
  }
}
function garmentStand(x,y,n,palette,style){
  const end=y+n*.111+.128;
  for(const t of [y,end]){
    B(x-.456,t-.02,.531,x+.453,t+.022,.583,metal);
    B(x-.442,t-.021,1.807,x+.44,t+.019,1.839,metal);
    for(const dir of pair){
      const u=x+dir*.414;
      B(u-.021,t-.026,.516,u+.022,t+.027,2.173,metal);
      B(u-.038,t-.041,.479,u+.038,t+.036,.547,ebony);
    }
  }
  B(x-.019,y-.034,2.123,x+.021,end+.033,2.167,railMetal);
  for(let i=0;i<n;i++){
    const sign=i%2?1:-1,u=x+.051*Math.sin(2.72*i),t=y+.095+i*.111;
    const top=2.038,s=.837+style*.036+(i%4)*.074,m=palette[(i+style+Math.floor(i/5))%palette.length];
    const point=(a,z,d=0)=>v(u+a,t+d,z);
    const h=i%3?.239:.271;
    if(i%4===0){
      rod(v(x,t,2.162),point(0,top),.009,bone,4);
      for(const d of pair)rod(point(0,top),point(.225*d,top-.092),.01,steel,4);
    }else B(u-.009,t-.014,top,u+.011,t+.016,2.151,bone);
    quad(point(-h,s),point(h,s+.029),point(.227,top-.142),point(-.221,top-.142),m);
    quad(point(-.221,top-.145),point(.227,top-.145),point(.073,top),point(-.072,top),m);
    for(const d of pair){
      quad(point(d*.221,top-.141),point(d*.319,top-.293),point(d*.236,top-.369),point(d*.159,top-.213),m);
      quad(point(d*h,s+.018),point(d*.225,top-.147),point(d*.225,top-.171,.071),point(d*h,s+.07,.067),m);
    }
    if(i%5===0){
      B(u-.047,t-.003,1.906,u+.044,t+.007,1.977,bone);
      if(i===0){
        const edge=style%2?bone:metal;
        if(style%4===2){
          for(let j=0;j<8;j++)panel(u-.212,u+.211,t-.005,s+.067+j*.066,s+.081+j*.066,steel);
        }else if(style%3===1){
          panel(u-.009,u+.01,t-.006,s+.02,top-.141,edge);
          for(let j=0;j<6;j++)disc(u,t-.011,top-.187-j*.102,.009,brass,6);
          frame(u+.067,u+.163,t-.01,top-.312,top-.214,.009,edge,.016);
        }else if(style===5||style===0){
          for(let j=0;j<9;j++){
            const a=u-.134+j%3*.13,h=top-.231-Math.floor(j/3)*.159;
            disc(a,t-.006,h,.025,paints[1+j%3],7,1.52);
            disc(a+.023,t-.007,h+.026,.012,cream,6);
          }
        }
        tri(point(-.126,top-.037,-.006),point(0,top-.164,-.006),point(-.041,top-.033,-.006),edge);
        tri(point(.126,top-.037,-.006),point(0,top-.164,-.006),point(.041,top-.033,-.006),edge);
        for(const d of pair){
          rod(point(d*.232,top-.362,-.005),point(d*.312,top-.298,-.005),.01,edge,5);
          if(style%4===1)quad(point(d*.232,top-.355),point(d*.312,top-.295),point(d*.328,top-.734),point(d*.264,top-.751),m);
        }
      }
    }
    if(i%8===3)disc(x+.031*sign,t,2.173,.063,bone,8);
  }
}
function boutique(p){
  const room={...p,b:19.08,w:19.08,mid:9.54,sash:metal,sign:canvas};
  shell(room);
  B(.091,.621,.188,19.036,6.449,.477,maple);
  for(let u=.124;u<19;u+=.214)B(u,.623,.476,u+.007,6.218,.48,oak);
  B(13.442,.231,.184,13.61,6.384,3.132,buffBrick);
  B(15.069,.232,.184,15.197,6.384,3.131,buffBrick);
  brunswickWall();purseWall();
  for(const [j,x]of [2.062,3.39,4.725,6.249,9.372,10.685,12.019,16.69].entries()){
    const cools=[ebony,bone,paints[11],paints[0],metal,paints[7]];
    const warm=[paints[3],paints[1],wine,paints[4],bone,ebony];
    garmentStand(x,j===2||j===5?.997:1.215,23,j%3?cools:warm,j);
  }
  // Small vintage wood cabinet and gilt mirror visible in the fifth photo.
  B(16.01,4.578,.511,17.289,4.999,3.129,buffBrick);
  frame(16.229,17.056,4.49,1.696,2.917,.081,walnut);
  frame(16.293,16.994,4.478,1.761,2.857,.032,brass);
  panel(16.322,16.967,4.515,1.783,2.824,steel);
  B(16.268,4.063,.472,17.063,4.572,1.58,walnut);
  B(16.346,4.031,.56,16.994,4.179,1.212,maple);
  for(let j=0;j<4;j++)B(16.506+j*.102,4.022,.56,16.516+j*.102,4.05,1.211,walnut);
  B(16.531,4.022,1.319,16.81,4.091,1.497,lead);
  B(16.564,4.005,1.361,16.774,4.051,1.481,bone);
  for(const x of [2.091,16.837]){
    B(x-.712,.257,1.964,x+.712,.308,2.577,stone);
    B(x-.715,.245,1.948,x+.714,.328,1.982,metal);
  }
  for(let j=0;j<6;j++){
    const q=j*Math.PI/3,u=frontGround[2]+.354*Math.cos(q),t=1.394+.339*Math.sin(q);
    rod(v(frontGround[2],1.394,2.658),v(u,t,2.696),.014,brass,5);
    globe(u,t,2.776,.057,luminous,8,1.38);
  }
  rod(v(frontGround[2],1.394,2.641),v(frontGround[2],1.394,3.171),.022,brass,7);
}
function katsuMark(x,y,z,s){
  B(x-.309*s,y,z-.344*s,x+.316*s,y+.062*s,z+.299*s,bone);
  frame(x-.293*s,x+.295*s,y-.013*s,z-.329*s,z+.289*s,.017*s,walnut,.031*s);
  type('Brown',x,y-.033*s,z+.144*s,.472*s,.116*s,walnut,1,.025*s);
  type('1986',x,y-.034*s,z-.207*s,.294*s,.101*s,walnut,1,.024*s);
  for(const [u,d]of [[-.134,.092],[.138,.089]]){
    for(const h of [-.068,.031])panel(x+(u-d)*s,x+(u+d)*s,y-.029*s,z+h*s,z+(h+.031)*s,walnut);
    B(x+(u-.066)*s,y-.031*s,z-.066*s,x+(u-.029)*s,y-.017*s,z+.053*s,walnut);
    B(x+(u+.042)*s,y-.031*s,z-.066*s,x+(u+.076)*s,y-.017*s,z+.05*s,walnut);
  }
  const pt=(u,t)=>v(x+u*s,y-.027*s,z+t*s);
  quad(pt(.118,.312),pt(.299,.231),pt(.389,.41),pt(.191,.487),walnut);
  rod(pt(.043,.349),pt(.375,.199),.019*s,walnut,6);
}
function katsuPoster(x,z,w,slices){
  const point=(a,b,d)=>v(x+w*a,.074-d,z+w*b);
  disc(x,.073,z,w*.436,cream,22,.221);
  disc(x,.072,z,w*.393,walnut,22,.196);
  const crust=colour(0xd97b24),dark=colour(0x914417);
  const n=slices?6:3;
  for(let j=0;j<n;j++){
    const q=(j-(n-1)/2)*(.67/n),u=.299/n,h=slices?.026*j-.067:.084*Math.sin(1.17*j);
    quad(point(q-u,h-.047,.004),point(q+u,h-.047,.004),point(q+u+.041,h+.103,.004),point(q-u+.041,h+.103,.004),dark);
    quad(point(q-u,h+.022,.006),point(q+u,h+.022,.006),point(q+u+.041,h+.127,.006),point(q-u+.041,h+.127,.006),crust);
    panel(x+w*(q-u*.73),x+w*(q+u*.73),.065,z+w*(h-.026),z+w*(h+.021),bone);
    for(let k=0;k<6;k++)disc(x+w*(q+u*Math.sin(k*2+j)+.018),.062,z+w*(h+.068+.029*Math.cos(2*k)),.011*w,k%2?lemon:maple,6);
  }
  for(let j=0;j<6;j++)disc(x-w*.307+w*.028*Math.sin(j),.059,z+w*(.068+.039*Math.cos(j)),.026*w,j%2?leaf:lemon,7);
}
function donkatsu(p){
  const {b,w,axis,r}=p;
  millwork(p);shell(p);dining(p);
  B(0,-.176,2.902,b,.189,p.h,enamel);
  B(1.701,.211,2.872,b-.319,3.127,2.914,walnut);
  for(let k=0;k<6;k++){
    const q=b-.41-k*.608;
    B(q-.164,.558,2.848,q+.181,.704,2.885,luminous);
  }
  B(.014,-.192,2.896,b-.014,.051,2.939,ebony);
  katsuMark(.556,-.256,3.327,1.047);
  const word=(x,z,cap,tail,u)=>{
    type(cap,x,-.297,z,.341,.382,gold,1,.143,metal);
    type(tail,x+u/2+.212,-.296,z,u,.378,light,1,.142,metal);
  };
  word(1.239,3.49,'B','rown',1.397);
  word(3.257,3.49,'D','onkatsu',2.124);
  type('ORIGINAL KOREAN DONKATSU HOUSE',3.401,-.212,3.085,3.921,.149,light,0,.046);
  katsuMark(axis,.069,1.708,.359);
  type('Brown Donkatsu',axis,.069,1.513,.796,.083,bone,1,.017);
  B(b-.217,-1.109,2.659,b-.072,.068,3.144,metal);
  for(const sign of pair)place(v(b-.142+sign*.078,-.552),Y.scale(sign),()=>{
    type('Brown',0,-.011,3.022,.511,.126,light,1,.018);
    type('Donkatsu',0,-.011,2.867,.849,.112,light,1,.018);
  });
  const l=r+.052,t=b-.165,mid=(l+t)/2;
  panel(l,t,.083,.337,1.231,enamel);
  panel(l,t,.079,1.231,1.356,gold);
  for(const side of pair){
    const x=mid+side*(t-l)/4;
    type(side<0?'Brown Donkatsu':'ORIGINAL KOREAN DONKATSU',x,.057,1.296,side<0?.886:1.472,.076,bone,1,.026);
    katsuPoster(x,.713,(t-l)/2,side>0);
  }
  const x=l+.296*(t-l);
  for(const [i,line]of ['Life is','better','when','you eat','Donkatsu'].entries()){
    type(line,x+.007,.091,2.48-i*.213,[.605,.718,.551,.821,1.129][i],.165,metal,1,.008,metal,.2);
    type(line,x,.076,2.486-i*.213,[.605,.718,.551,.821,1.129][i],.16,bone,1,.012,bone,.2);
  }
  const u=t-.497;
  loop(u,.073,2.427,.353,.018,cool,20,.591);
  type('OPEN',u,.069,2.421,.557,.127,luminous,0,.023);
  for(let i=0;i<2;i++){
    const a=mid+.026+i*.597;
    panel(a,a+.562,.084,1.438,2.086,i?cream:metal);
    if(i){
      type('KATSU',a+.281,.067,1.971,.383,.083,walnut,1,.021);
      katsuPoster(a+.284,1.713,.593,true);
    }else for(let j=0;j<6;j++)katsuPoster(a+.143+(j%2)*.266,1.542+Math.floor(j/2)*.218,.278,j%2);
  }
  for(let i=0;i<5;i++){
    const a=3.167+i*.242,z=2.063+.164*(i%3);
    rod(v(3.68,1.762,2.922),v(a,1.702,z),.009,ebony,5);
    globe(a,1.702,z,.041,luminous,8,1.646);
  }
  for(const x of [b-.241,b-.116]){
    rod(v(x,-.148,.142),v(x,-.148,.652),.034,lead,8);
    rod(v(x,-.148,.619),v(x,.169,.619),.029,lead,7);
    rod(v(x,-.149,.373),v(x,-.148,.447),.049,brass,7);
  }
}
export function southRooms(p){
  if(p.no===459)sleep(p);
  else if(p.no===481)boutique(p);
  else if(p.no===487)donkatsu(p);
  else return false;
  return true;
}
