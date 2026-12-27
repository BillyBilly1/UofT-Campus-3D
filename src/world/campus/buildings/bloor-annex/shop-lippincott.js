import {taisho} from './taisho.js';
// 537 and 568–570 each include independently accessed units with a
// street-facing stair. The openings use proportions from street photos
// scaled to the local parcel extents.
import {B,v,Y,place,quad,panel,tri,rod,emitter,cream,zinc,ash,lead,brass,oak,pair} from '../bloor/detail.js';
import {Wall} from '../design.js';
import {typeLine as type} from './shop-type.js';
import {colour,metal,bone,ebony,luminous,lemon,wine,jade,maple,walnut,paints,bar,disc,loop,frame} from './shop-millwork.js';
import {counter,lamp} from './shop-room.js';
const face=new Wall(0,1);
const red=colour(0x91483b,.0215),brick=colour(0x945143,.0215),teal=colour(0x192e46),grape=colour(0x492b42);
function pier(a,b,h,m=red){
  B(a,-.028,.163,b,.319,h,m);
  B(a-.011,-.094,.145,b+.01,.331,.323,lead);
  for(let i=0;i<39;i++){
    const z=.364+i*.087;
    if(z>h-.039)break;
    B(a,-.032,z,b,.022,z+.006,ash);
    for(let x=a+.112+.113*(i%2);x<b-.01;x+=.227)
      B(x-.005,-.032,z+.004,x+.004,.014,z+.087,ash);
  }
}
function climb(a,b,y,up,material){
  const n=up?15:4,d=up?.278:.312,dz=up?.172:-.151;
  for(let i=0;i<n;i++){
    const z=.18+(i+1)*dz;
    B(a,y+i*d,z-.076,b,y+(i+1)*d,z,material);
    B(a,y+i*d-.021,z-.012,b,y+i*d+.044,z+.008,zinc);
    B(a,y+i*d-.004,z-(up?.175:0),b,y+i*d+.027,z+(up?0:.159),lead);
  }
  for(const u of [a+.089,b-.091]){
    for(let i=0;i<n;i+=2)bar(u,y+i*d,.18+(i+1)*dz,.967,.013,lead);
    rod(v(u,y,1.143+dz),v(u,y+n*d,1.143+(n+1)*dz),.031,brass,8);
  }
}
function jamb(a,b,y,z,m){
  B(a,.059,.16,a+.055,y+.051,z,m);
  B(b-.055,.059,.16,b,y+.051,z,m);
  B(a,-.034,z-.043,b,y+.071,z+.042,m);
}
function officeStair(a,b,h){
  pier(a,a+.371,h);pier(b-.364,b,h);
  const x=(a+b)/2;
  B(a+.242,.01,.117,b-.281,1.089,.181,ash);
  B(a+.182,.022,2.709,b-.161,.43,h,red);
  B(a+.281,-.183,2.536,b-.239,.119,3.536,teal);
  type('Altima',x,-.212,3.174,.923,.221,bone,5,.041);
  type('DENTAL',x,-.211,2.912,.911,.164,bone,2,.031);
  type('535',x,-.211,3.426,.437,.129,bone,1,.032);
  B(a+.291,.111,.183,a+.402,5.659,h,ebony);
  B(b-.437,.111,.183,b-.374,5.659,h,brick);
  B(a+.371,5.661,.16,b-.364,5.754,h,ebony);
  face.doors(x,.557,.182,1.143,2.24,0x202128,1);
  climb(a+.402,b-.421,1.089,true,ash);
  for(const u of [a+.486,b-.497])bar(u,.747,2.613,.018,.066,luminous,9);
  B(b-.343,-.083,1.198,b-.192,.054,1.501,lead);
  for(let i=0;i<4;i++)disc(b-.266,-.087,1.246+i*.063,.018,bone,8);
}
export function lippincott(w,h){
  const cut=1.84,corner=w-cut,stair=2.173,shop=6.687;
  // Office stair and prospective restaurant, with separate entries.
  officeStair(0,stair,h);
  B(stair,.069,.11,shop,6.49,.179,lead);
  B(stair-.018,.184,3.462,corner,6.501,h,cream);
  B(stair,6.373,.16,w,6.509,h,walnut);
  B(shop-.07,.056,.143,shop+.082,6.46,h,brick);
  const l=stair+.131,r=shop-.084;
  const door=r-.62;
  B(l,-.028,.148,r-1.187,.193,.427,metal);
  face.glass(l,r-1.187,.142,.431,2.643,3,.041,0x211f22);
  jamb(r-1.188,r,.372,2.638,metal);
  face.doors(door,.354,.179,1.042,2.231,0x211f22,1);
  B(l,.062,2.598,r,.284,h,brick);
  B(stair,-.094,.17,l,.383,h,ebony);B(r,-.105,.141,shop,.369,h,ebony);
  B(r-1.194,.038,2.349,r,.349,2.65,ebony);
  type('537',door,.011,2.512,.481,.159,bone,1,.03);
  taisho((stair+shop)*.5,-.221,3.208,shop-stair-.048);
  // A partly fitted counter, stacked surfaces and boxed fixtures.
  // The temporary fit-out is an estimate, not a claim of July trading.
  B(l+.09,.887,.183,l+2.251,1.673,.364,walnut);
  for(let i=0;i<7;i++){
    const z=.365+.063*i;
    B(l+.072+.021*i,.898,z,l+2.233,1.631,z+.053,i%2?maple:oak);
    for(const u of [l+.394,l+1.882])B(u,.878,z,u+.052,1.645,z+.063,metal);
  }
  for(let j=0;j<3;j++){
    const a=l+.172+j*.615,t=.808;
    B(a,.902,t,a+.571,1.401,t+.365,maple);
    B(a+.244,.899,t,a+.31,1.405,t+.369,cream);
    B(a+.046,.892,t+.099,a+.174,.902,t+.158,bone);
  }
  counter(l+.319,shop-.593,3.213,1.074,ebony,ash,'slat');
  for(const x of [l+.821,l+1.98,l+3.11]){
    B(x-.023,.622,3.374,x+.023,5.631,3.451,metal);
    for(const z of [1.562,3.014,4.552])bar(x,z,3.211,.177,.067,ebony,9);
  }
  // 537A has a diagonal door. The floor and soffit stop at that
  // diagonal, leaving the pavement corner outside the building.
  B(shop,.037,.106,corner,6.461,.18,ash);
  B(corner,cut,.106,w,6.461,.18,ash);
  B(corner,cut,3.469,w,6.461,h,cream);
  for(const z of [.18,3.475,h])tri(v(corner,0,z),v(w,cut,z),v(corner,cut,z),z===.18?ash:cream);
  pier(shop,shop+.249,h,brick);
  face.glass(shop+.251,corner-.082,.141,.626,2.587,1,.056,0x232a31);
  B(shop+.244,-.033,.179,corner,.184,.629,metal);
  B(shop,-.229,2.564,corner+.079,.196,h,teal);
  const t=(shop+corner)/2;
  disc(t,-.259,3.194,.321,teal);loop(t,-.267,3.194,.308,.021,cream,27);
  type('537A',t,-.292,3.196,.459,.143,bone,1,.046);
  place(v(corner,0),v(Math.SQRT1_2,Math.SQRT1_2),()=>{
    const span=cut*Math.SQRT2,x=span/2;
    pier(0,x-.602,h,brick);pier(x+.602,span,h,brick);
    face.doors(x,.174,.181,1.133,2.357,0x202425,1);
    B(-.095,-.229,2.548,span+.094,.224,h,teal);
    type('537A',x,-.289,3.179,1.548,.463,bone,2,.074);
    for(const q of [x-.793,x+.793]){
      bar(q,-.163,2.467,.103,.053,metal);
      bar(q,-.168,2.443,.025,.079,luminous);
    }
    for(let i=0;i<3;i++){
      const u=x-.344+i*.231;
      panel(u-.103,u+.101,.126,1.512-i*.179,1.712-i*.179,i===0?bone:cream);
      for(let j=0;j<3;j++)panel(u-.076,u+.063,.12,1.54+.046*j-i*.179,1.55+.046*j-i*.179,lead);
    }
  });
  place(v(w,cut),Y,()=>{
    const span=3-cut;
    B(-.098,-.229,2.557,span,.142,h,teal);
    B(-.022,-.018,.164,span,.278,.787,brick);
    face.glass(.022,span,.058,.782,2.561,1,.04,0x282631);
  });
  B(shop+.157,4.987,.18,w-.471,5.757,.96,walnut);
  B(shop+.142,4.916,.921,w-.416,5.806,1.016,cream);
  B(shop+.22,5.077,1.024,shop+.978,5.502,1.427,zinc);
  B(shop+.26,5.051,1.078,shop+.932,5.092,1.294,ebony);
  for(let k=0;k<2;k++)lamp(shop+.54+k*1.472,3.691,3.472,.957,'orb',teal);
  emitter(v(shop+1.02,2.513,2.124),3.62,3.34,0xffc791,2);
}
function lowerStair(l,r,h){
  const x=(l+r)/2;
  pier(l,l+.569,h);pier(r-.464,r,h);
  const a=l+.568,b=r-.464;
  const split=a+1.661;
  B(a,-.017,2.526,b,.173,h,red);
  B(a,-.144,2.654,b,.037,h,lead);
  B(a,-.207,2.659,b,.02,3.568,ebony);
  // The small tilted lettering sits within a dark sign tray. No tall
  // hanging blade is visible in the side photograph.
  const word='ANTISOCIAL';
  for(let j=0;j<word.length;j++){
    const u=x-.946+j*.224,z=3.239-.029*j;
    B(u-.107,-.239,z-.151,u+.109,-.208,z+.148,paints[[0,8,5,2,1,3,10,1,8,0][j]]);
    type(word[j],u,-.253,z,word[j]==='I'?.064:.162,.199,word[j]==='I'?teal:bone,0,.022);
  }
  B(a,-.041,.124,b,1.576,.181,ash);
  B(a+.006,.055,-.464,a+.074,5.112,h,ebony);
  B(b-.068,.055,.172,b,5.948,h,brick);
  B(split-.057,.024,-.468,split+.041,5.943,h,red);
  B(a,4.915,-.469,split,5.112,h,ebony);
  B(split,5.882,.163,b,5.984,h,ebony);
  B(a,1.529,-.469,split,4.917,-.441,metal);
  B(a,.131,2.556,split,5.117,2.731,metal);
  B(split,.131,2.556,b,1.473,2.731,metal);
  for(const [u,t,up]of [[a+.074,split-.055,false],[split+.041,b-.068,true]]){
    const c=(u+t)/2;
    face.doors(c,.592,.182,t-u-.108,2.205,0x281b23,1);
    B(u,.076,2.319,t,.614,2.534,ebony);
    type(up?'568':'570',c,.063,2.427,.406,.157,bone,1,.035);
    climb(u,t,1.532,up,lead);
    bar(c,.389,2.261,.018,.086,luminous,8);
  }
  const c=a+.829;
  B(c-.531,.412,1.049,c+.533,.546,1.392,metal);
  type('PINBALL',c,.391,1.251,.814,.139,luminous,0,.031);
  for(const d of pair)rod(v(c+.067,.376,1.07),v(c+.067+.113*d,.376,1.153),.011,lemon,6);
  for(const u of [a+.051,split-.062])B(u,1.61,.849,u+.021,2.431,.883,paints[10]);
  emitter(v(c,1.489,1.773),1.914,2.253,0xff92be,2);
}
function wineRack(a,b,h){
  const x=(a+b)/2;
  B(a,-.073,2.653,b,.238,h,cream);
  B(a+.043,-.222,2.778,b-.064,.042,3.794,grape);
  type('wine rack',x,-.324,3.292,b-a-.638,.578,bone,3,.104,bone,0,-.039);
  place(v(a+.29,-.491,3.109),Y,()=>{
    B(-.536,-.087,-.268,.438,.067,.266,grape);
    type('wine rack',-.045,-.112,0,.902,.179,bone,3,.026);
  });
  place(v(a+.29,-.491,3.109),Y.scale(-1),()=>type('wine rack',.045,-.093,0,.902,.179,bone,3,.026));
  const door=a+1.023;
  B(a,.087,.119,b,6.151,.181,walnut);
  B(a,.083,2.597,b,6.219,2.741,cream);
  B(a+.019,6.003,.173,b,6.158,2.693,metal);
  for(const u of [a,b-.079])B(u,.039,.171,u+.079,6.16,2.681,metal);
  jamb(a+.132,door+.792,.525,2.651,metal);
  face.doors(door,.514,.178,.769,2.324,0x262325,2);
  B(door+.814,.039,.153,b,.188,.443,ebony);
  face.glass(door+.816,b-.083,.086,.439,2.681,2,.062,0x302633);
  B(a+.091,.241,2.422,door+.872,.571,2.709,ebony);
  type('570',door,.208,2.532,.362,.125,bone,1,.033);
  // Wine Rack licence B50-5371840 ended March 23. Retain the former
  // unlit fascia and fitted shelves, with no bottles or active till.
  for(const [l,r,y,n] of [[door+.937,b-.127,.553,3],[a+.194,b-.192,5.531,5]]){
    B(l,y+.332,.223,r,y+.402,.373+n*.381,grape);
    for(let i=0;i<=n;i++){
      const z=.359+i*.381;
      B(l,y,z-.041,r,y+.35,z,maple);
      B(l,y-.012,z-.041,r,y,z-.019,lead);
      if(i<n)for(let x=l+.113;x<r-.074;x+=.257)B(x,y+.296,z,x+.036,y+.351,z+.341,walnut);
    }
  }
  counter(x-.39,b-.438,3.671,1.018,walnut,cream,'strip');
  for(const u of [a+.647,b-.769])bar(u,1.262,2.503,.137,.064,metal);
  B(door-.267,.43,1.31,door-.032,.473,1.627,bone);
  for(let i=0;i<4;i++)panel(door-.235,door-.075,.425,1.374+.046*i,1.386+.046*i,lead);
}
export function lowerLevel(w,h){
  lowerStair(0,4.332,h);
  wineRack(4.332,8.948,h);
  // East suite. The dates for the previous storefront and proposed
  // food hall do not establish occupancy in May. Keep its gray casing,
  // recessed door and screened window bays without the old shop name.
  const l=8.948,r=w-.558;
  B(l,.016,.137,r,6.24,.181,ash);
  B(l,-.154,2.614,r,.22,h,lead);
  B(l,-.187,2.647,r,.043,3.732,zinc);
  B(l,.117,2.685,r,6.278,2.791,metal);
  B(l,6.216,.179,r,6.344,2.722,cream);
  B(r-.071,.112,.182,r,6.315,2.762,lead);
  pier(w-.56,w,h,red);
  const door=l+1.334;
  B(l,-.027,.137,l+.363,.273,2.746,metal);
  jamb(l+.359,door+.951,.813,2.69,lead);
  face.doors(door,.782,.18,.858,2.302,0x353436,2);
  B(l+.352,.477,2.455,door+.952,.879,2.732,lead);
  type('568',door,.441,2.584,.39,.158,bone,1,.047);
  type('568',door,-.248,3.144,1.04,.368,bone,2,.066);
  const t=door+.948;
  B(t,-.044,.175,r,.111,.522,metal);
  face.glass(t,r,.089,.514,2.626,3,.056,0x434245);
  for(let i=0;i<3;i++){
    const a=t+(r-t)*i/3,b=t+(r-t)*(i+1)/3;
    panel(a+.043,b-.043,.226,.564,1.972,i===1?lead:zinc);
    if(i===2)tri(v(a+.053,.215,.577),v(b-.041,.215,.577),v(b-.041,.215,1.612),wine);
    for(let j=0;j<7;j++)B(a+.056,.061,1.053+j*.047,b-.052,.066,1.072+j*.047,ash);
  }
  for(let i=0;i<5;i++){
    const u=l+.314+i*1.163;
    frame(u,u+.951,5.762,.168,2.258,.053,walnut);
    for(let j=0;j<2;j++)B(u,5.604,.662+j*.661,u+.927,5.961,.706+j*.661,oak);
  }
  for(let i=0;i<3;i++)lamp(l+.836+i*2.279,1.534,2.639,.306,'strip',metal);
  frame(l+.517,door+.149,.642,1.326,1.973,.019,lead);
  panel(l+.531,door+.13,.675,1.353,1.951,bone);
  for(let i=0;i<8;i++)panel(l+.571,door+.068-(i%4)*.076,.659,1.464+i*.051,1.482+i*.051,metal);
}
