// 559–563 Bloor West. Survey 138337 spans three frontages. The two
// complementary canted bays are measured in the hotel photo, not three
// flat strips with raised trim. See docs/bloor-nomas.md.
import {B,v,X,Y,Z,pair,rod,quad,tri,panel,place,span,glazing,emitter,cream,brass,ash,zinc,lead,oak} from '../bloor/detail.js';
import {bar,frame,globe,loop,disc,colour,bone,metal,ebony,cool,luminous,maple,walnut,leaf,wine,lemon} from './shop-millwork.js';
import {plant,bottle,register,card,lamp,counter} from './shop-room.js';
import {typeLine as type} from './shop-type.js';

const iron=colour(0x212629,.467),silver=colour(0xb5b7b3,.48),white=colour(0xe4e1d9,.27),
  gray=colour(0x565357,.0215),slate=colour(0x404c4d,.0215),clay=colour(0x9a523b,.0215),
  sooty=colour(0x2c3738,.0215),brick=colour(0x7c4330,.0215),sienna=colour(0xb0654c,.0215),
  red=colour(0xb5332c,.34),deepred=colour(0x742a26,.39),tan=colour(0xbfb39d,.0214),
  trim=colour(0xa29784,.0214),lintel=colour(0x68635e,.0214),cloth=colour(0xd5d2c5,.26),
  scarlet=colour(0xcc5a60),ochre=colour(0xe7b74c),cobalt=colour(0x345890),shade=colour(0x433e41),
  paper=colour(0xe6dac3),spruce=colour(0x173c38,.51),teal=colour(0x1f554e,.31),
  cyan=colour(0x81bdb6,.34),mint=colour(0x9cc8c0,.36),sea=colour(0x527d78,.35),
  jade=colour(0x2f5145,.51),tomato=colour(0xc74734,.38),honey=colour(0xf2ae58,1.27),
  board=colour(0x564e44,.0218),pine=colour(0x766555,.0218),pale=colour(0x81786a,.0218),
  marble=colour(0x47464a,.41),creamTile=colour(0xdecfbf,.43),frost=colour(0xa4c1bf,.52),
  french=glazing(-6),upstairs=glazing(-7);

function brickwork(a,b,lo,hi,field,seam){
  if(b-a<.004||hi-lo<.001)return;
  B(a,.001,lo,b,.237,hi,field);
  // Common courses across the wraps of the bay, including its thin cheeks.
  for(let j=Math.ceil(lo/.083);(j+1)*.083<hi+.075;j++){
    const z=j*.083;
    panel(a,b,-.003,z,Math.min(z+.004,hi),seam);
    if(z+.079>hi)continue;
    for(let x=a+(j%2?.108:.204);x<b-.006;x+=.218){
      panel(x-.005,x,-.004,z+.003,z+.08,seam);
      if(field===clay&&x+.213<b&&((j*7+Math.floor(x*20))%13===3))
        panel(x,x+.212,-.005,z+.005,z+.079,sienna);
    }
  }
}
function lace(l,r,y,s,t,tied){
  const x=(l+r)/2,w=(r-l)*.5;
  rod(v(l-.028,y,t),v(r+.028,y,t),.017,cream,6);
  for(const dir of pair){
    const p=(j,k)=>{
      const z=s+(t-s)*k/8,f=j/14;
      // Turned-back linen, fuller at the hem than at the tie.
      const drift=tied?Math.min(.763,.777*Math.exp(-((k-2)*(k-2))/6.81)):.013;
      return v(x+dir*w*(.995-f*(.996-drift)),y+(j%2?.024:-.021)+.021*Math.sin(k*.863),z+(k===0?.015*(j%2):0));
    };
    for(let j=0;j<14;j++)for(let k=0;k<8;k++){
      const i=dir<0?j:j+1,q=dir<0?j+1:j;
      quad(p(i,k),p(q,k),p(q,k+1),p(i,k+1),j%2?cloth:white);
    }
    if(tied){
      const mid=p(8,2);
      globe(mid.x,mid.y-.037,mid.z,.064,white,7,.851);
    }
  }
}
function shallowArch(l,r,t,wall,seam){
  const a=(j,h,y)=>{const f=j/16;return v(l+f*(r-l)+h*(f-.5)*.082,y,t+.049*4*f*(1-f)+h*.197)};
  for(let j=0;j<16;j++){
    const p=a(j,0,-.014),q=a(j+1,0,-.014),u=a(j+1,1,-.013),v1=a(j,1,-.013);
    quad(p,q,u,v1,wall);
    quad(p,a(j,0,.18),a(j+1,0,.18),q,seam);
    quad(v1,u,v(u.x,.001,t+.265),v(v1.x,.001,t+.265),wall);
    rod(p,v1,.0036,seam,4);
  }
  for(const x of [l-.048,r-.007])B(x,.004,t,x+.056,.221,t+.266,wall);
  B(l,.163,t-.077,r,.241,t+.115,iron);
}
function bayWindow(l,r,s,t,no,k,upper){
  const inn=no===561,colour=inn?red:tan,frameMat=inn||!upper?iron:trim;
  const w=r-l,center=l+.5*w;
  B(l-.069,-.103,s-.113,r+.069,.307,s+.004,colour);
  B(l-.077,-.124,s-.028,r+.077,.31,s+.018,inn?red:cream);
  frame(l+.003,r-.003,.098,s,t,.041,frameMat,.152);
  frame(l+.036,r-.036,.131,s+.036,t-.036,.019,inn?metal:lead);
  panel(l+.052,r-.052,.169,s+.048,t-.048,upstairs);
  if(!inn&&w>.869){
    B(center-.026,.074,s+.039,center+.026,.209,t-.027,frameMat);
    B(center-.008,.067,s+.04,center+.009,.133,t-.042,inn?lead:upper?cream:metal);
  }
  if(upper&&!inn){
    if(w>.869)for(const x of [l,center])lace(x+.048,x+w*.5-.037,.318,s+.027,t-.044,true);
    else lace(l+.042,r-.044,.303,s+.021,t-.04,true);
  }else if(inn){
    const drop=upper?[.926,.627,.91,.967][k]:[.402,.963,.251,.681][k];
    const z=t-drop*(t-s);
    B(l+.049,.319,z,r-.048,.336,t-.026,upper?cloth:trim);
    B(l+.047,.309,z-.024,r-.042,.343,z+.012,cream);
    bar(r-.076,.288,s+.221,t-s-.249,.005,white,4);
  }else if(k===1||k===3){
    plant(center-.121,.457,s+.024,k===1?.712:.344,trim);
    if(k===1)plant(center+.181,.469,s+.024,.484,ash);
  }
  B(l,.15,s-.041,r,.654,s+.023,frameMat);
  B(l,.143,t-.03,r,.64,t+.055,metal);
}
function baySide(w,i,no,z,h,wall){
  const inn=no===561,slant=i===1||i===3;
  const oblique=inn?slant:!slant;
  const span=Math.min(w-.185,oblique?.774:1.158);
  const x=w*(inn?[.602,.491,.496,.513][i]:[.489,.491,.5,.433][i]);
  const l=x-span*.5,r=x+span*.5,seam=inn?sooty:brick;
  const bands=[[z+.249,z+2.343],[h-3.248,h-1.557]];
  brickwork(0,l,z,h-.438,wall,seam);
  brickwork(r,w,z,h-.438,wall,seam);
  let cursor=z;
  for(const [j,[s,t]] of bands.entries()){
    brickwork(l,r,cursor,s,wall,seam);
    shallowArch(l,r,t,wall,seam);
    bayWindow(l,r,s,t,no,i,j===1);
    cursor=t+.264;
  }
  brickwork(l,r,cursor,h-.438,wall,seam);
  B(0,.001,h-.452,w,.281,h,wall);
  B(-.006,-.037,z-.027,w+.006,.227,z+.061,inn?trim:tan);
  B(-.011,-.078,z-.036,w+.011,.245,z+.011,cream);
}
function foldedBand(path,z1,z2,out,m){
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i];
    const p=(pt,d,z)=>v(pt[0],pt[1]-d,z);
    const l=p(a,out,z1),r=p(b,out,z1),u=p(b,out,z2),t=p(a,out,z2);
    quad(l,r,u,t,m);
    quad(t,u,p(b,-.134,z2),p(a,-.134,z2),m);
    quad(r,l,p(a,-.134,z1),p(b,-.134,z1),m);
    if(i===1)quad(p(a,-.134,z1),l,t,p(a,-.134,z2),m);
    if(i===path.length-1)quad(r,p(b,-.134,z1),p(b,-.134,z2),u,m);
  }
}
function oriel(no,w,z,h){
  const inn=no===561,wall=inn?slate:clay;
  // Front hotel bay lies to the west. Next door the bay is on the east.
  const path=(inn?[[0,0],[.386,0],[.537,-.492],[.828,-.492],[1,0]]:
    [[0,0],[.166,-.493],[.46,-.493],[.589,0],[1,0]]).map(([x,y])=>[x*w,y]);
  for(let i=0;i<4;i++){
    const a=path[i],b=path[i+1];
    span(a,b,len=>baySide(len,i,no,z,h,wall));
    // Close the horizontal gaps between the canted shell and the floor.
    const pt=(p,t,d)=>v(p[0],d?p[1]:.197,t);
    for(const t of [z,h-3.877,h]){
      quad(pt(a,t,1),pt(b,t,1),pt(b,t,0),pt(a,t,0),lead);
      quad(pt(a,t,0),pt(b,t,0),pt(b,t,1),pt(a,t,1),lead);
    }
  }
  for(const [i,[x,y]] of path.entries())if(i>0&&i<4)
    B(x-.029,y+.002,z,x+.029,y+.286,h-.39,wall);
  for(const [a,b,d,material] of [[-.519,-.421,.039,inn?sooty:brick],[-.422,-.323,.127,inn?deepred:lintel],
    [-.323,-.169,.217,inn?red:tan],[-.17,-.103,.271,inn?deepred:trim],[-.104,.013,.302,inn?red:cream],
    [.014,.055,.32,inn?tomato:tan],[.054,.186,.117,lead],[.187,.238,.151,iron]])
    foldedBand(path,h+a,h+b,d,material);
  const u=inn?.009:w-.391;
  // Bonded corner pilaster in front of the adjoining pier.
  B(u+.024,-.074,z+.045,u+.387,.046,h-.435,wall);
  for(let level=z+.092;level<h-.447;level+=.083)
    panel(u+.023,u+.387,-.077,level,level+.004,inn?sooty:brick);
  B(u-.009,-.217,h-.417,u+.421,.236,h-.116,inn?red:tan);
  B(u-.011,-.267,h-.173,u+.429,.238,h+.113,inn?deepred:cream);
  B(u+.026,-.083,h+.074,u+.292,.251,h+.421,lead);
  B(u+.011,-.096,h+.375,u+.31,.264,h+.453,iron);
  for(let j=0;j<2;j++){
    const base=j?h-3.877:z,ceiling=j?h-.201:h-3.877;
    B(.004,.131,base,w-.002,3.147,base+.102,walnut);
    B(.003,.117,ceiling-.056,w,3.127,ceiling,shade);
    B(.018,2.954,base,w-.021,3.119,ceiling,inn?trim:shade);
    B(w*.497,.889,base,w*.506,3.112,ceiling,inn?cream:lead);
    if(inn){
      for(const x of [w*.241,w*.745]){
        B(x-.57,1.092,base+.108,x+.584,2.505,base+.53,walnut);
        B(x-.551,1.085,base+.531,x+.571,2.513,base+.693,cloth);
        B(x-.426,2.041,base+.683,x+.423,2.445,base+.774,white);
        B(x-.761,2.604,base+.124,x+.718,2.71,base+1.233,oak);
        bar(x+.827,2.278,base+.103,1.425,.021,brass);
        bar(x+.827,2.278,base+1.443,.311,.181,cream,10,.135);
      }
    }else{
      B(w*.224,1.3,base+.812,w*.779,1.958,base+.88,walnut);
      for(const x of [.25,.74])B(w*x,1.51,base+.113,w*x+.096,1.641,base+.812,iron);
    }
  }
  if(!inn){
    // Projecting straight sign bridging the bay, supported at both ends.
    for(const x of [.102,.688,.815])B(w*x,-.602,h-3.987,w*x+.052,.044,h-3.719,metal);
    B(w*.062,-.669,h-4.022,w*.874,-.512,h-3.308,metal);
    frame(w*.063,w*.873,-.687,h-4.012,h-3.316,.027,silver);
    panel(w*.069,w*.866,-.673,h-3.972,h-3.358,iron);
    type('good morning...and good night',w*.468,-.713,h-3.662,w*.725,.279,white,2,.044);
  }
}
function attic(w,z,h){
  const centers=[.116,.418,.699,.857],w2=.48;
  const rows=[[z+.277,z+2.088],[h-3.051,h-1.419]];
  let last=0;
  for(const [i,r] of centers.entries()){
    const x=r*w,a=x-w2,b=x+w2;
    brickwork(last,a,z,h-.453,gray,shade);
    let t0=z;
    for(const [j,[s,t]] of rows.entries()){
      brickwork(a,b,t0,s,gray,shade);
      const yellow=(j===1&&i<3),base=yellow?ochre:i===3?cobalt:scarlet;
      B(a-.09,-.099,s-.078,b+.071,.289,s+.018,lead);
      frame(a,b,.084,s,t,.054,iron,.117);
      panel(a+.052,b-.05,.154,s+.051,t-.034,upstairs);
      B(a+.019,.068,t-.603,b-.017,.184,t-.567,silver);
      B(x-.011,.072,t-.551,x+.014,.142,t-.046,silver);
      B(a,-.039,s,a+.067,.146,t,base);
      B(b-.065,-.038,s,b,.136,t,i===3?cobalt:j?base:scarlet);
      B(a,-.039,t-.053,b,.108,t,base);
      B(a,-.046,s,b,.109,s+.049,i>=2?cobalt:scarlet);
      B(a+.017,.101,s+.024,a+.073,.143,t-.076,metal);
      if(i>1||j===0){
        B(a+.001,-.042,s,a+.072,.087,s+(t-s)*.47,i===1?scarlet:cobalt);
        B(b-.064,-.041,t-.488,b,.086,t-.034,scarlet);
      }
      B(a-.001,.251,s,b,1.773,s+.038,metal);
      B(a+.002,.194,t-.052,b,1.719,t,lead);
      B(a,1.618,s,b,1.731,t,(i+j)%3?trim:iron);
      for(const u of [a,b-.052])B(u,.177,s,u+.05,1.742,t,lead);
      if(i===3&&j===0)lace(a+.069,b-.069,.274,s+.088,t-.607,true);
      else for(let k=0;k<(.88+.267*((i+2*j)%3))/.054;k++)
        B(a+.066,.323,t-.101-.054*k,b-.052,.36,t-.058-.054*k,(i+j)%2?trim:shade);
      if(j===0&&i===1)B(a+.154,.194,s+.011,b-.081,.229,s+.288,white);
      t0=t;
    }
    brickwork(a,b,t0,h-.441,gray,shade);
    last=b;
  }
  brickwork(last,w,z,h-.441,gray,shade);
  B(0,-.029,h-.482,w,.245,h,gray);
  B(0,-.069,z+2.341,w,.138,z+2.411,lead);
  for(const [s,t,d,m] of [[-.529,-.462,.127,lead],[-.459,-.325,.183,tan],[-.326,-.202,.241,trim],
    [-.204,-.091,.342,lead],[-.092,.054,.437,tan],[.055,.113,.468,cream],[.113,.165,.307,zinc]])
    B(0,-d,h+s,w,.251,h+t,m);
  for(let x=.117;x<w-.11;x+=.47){
    B(x-.063,-.397,h-.334,x+.063,-.128,h-.099,trim);
    B(x-.081,-.407,h-.208,x+.082,-.183,h-.111,cream);
  }
  for(let x=.041;x<w-.062;x+=.117)B(x,-.226,h-.467,x+.053,-.143,h-.349,tan);
}
export function nomasUpper(no,w,z,h,m){
  if(no===559)attic(w,z,h);
  else if(no===561||no===563)oriel(no,w,z,h);
  else return false;
  return true;
}

import {scene} from '../../../../engine/geometry/context.js';
function room(w,deep,t,floor,wall,ceiling){
  B(.011,.036,.128,w-.012,deep,.181,floor);
  B(.014,.074,t,w-.015,deep,t+.054,ceiling);
  B(.012,deep,.144,w-.013,deep+.121,t+.046,wall);
  for(const u of [.017,w-.085])B(u,.111,.181,u+.063,deep,t,wall);
  const step=floor===oak?.197:.632;
  for(let x=step;x<w-.116;x+=step)B(x,.132,.179,x+.005,deep,.184,marble);
  if(floor!==oak)for(let y=.745;y<deep;y+=.63)B(.122,y,.181,w-.1,y+.007,.184,ash);
}
function shopPane(l,r,y,s,t,m,n,bar=.044){
  frame(l,r,y,s,t,bar,m,.147);
  frame(l+bar,r-bar,y+.016,s+bar,t-bar,.012,lead,.072);
  panel(l+bar,r-bar,y+.073,s+bar,t-bar,french);
  for(let i=1;i<n;i++){
    const x=l+(r-l)*i/n;
    B(x-bar*.5,y-.014,s,x+bar*.5,y+.155,t,m);
    B(x-.007,y-.018,s+.024,x+.007,y+.013,t-.024,lead);
  }
}
function entry(x,width,y,t,m,doors=1,solid=false){
  const l=x-width*.5,r=x+width*.5;
  for(const u of [l-.064,r])B(u,.019,.177,u+.064,y+.12,t,m);
  B(l,-.082,.151,r,y+.128,.196,ash);
  B(l,y-.063,.177,r,y+.128,.207,silver);
  B(l,.026,t-.046,r,y+.133,t+.04,m);
  for(let i=0;i<doors;i++){
    const a=l+i*width/doors,b=a+width/doors;
    if(solid)B(a,y,.214,b,y+.089,t-.038,m);
    else shopPane(a,b,y,.194,t-.033,m,1,.05);
    B(a+.011,y-.008,.214,b-.011,y+.066,.368,m);
    const g=i===0?1:-1,u=g>0?b-.109:a+.109;
    for(const z of [1.084,1.352])rod(v(u,y+.019,z),v(u,y-.092,z),.014,silver,7);
    bar(u,y-.091,1.031,.372,.013,silver,8);
    disc(u,y-.011,.917,.019,brass,7);
    for(const z of [.441,1.363,2.083]){
      const xx=g>0?a+.027:b-.029;
      bar(xx,y,z,.077,.009,silver,5);
    }
    B(a+.032,y+.087,t-.126,a+.299,y+.181,t-.081,lead);
    if(!solid)panel(a+.143,a+.208,y+.054,1.398,1.495,cream);
  }
}
function lightbox(a,b,z,h,n,plate){
  const step=(b-a)/n;
  B(a,-.041,z,b,.111,z+h,plate);
  for(let j=0;j<4;j++)for(let i=0;i<n;i++){
    const x=a+step*i,s=z+j*h/4;
    B(x+.008,-.064,s+.005,x+step-.008,-.021,s+h/4-.006,j===0?creamTile:tan);
    panel(x+.022,x+step-.024,-.068,s+.021,s+h/4-.022,(i+j)%4===1?paper:creamTile);
    panel(x+.021,x+step-.015,-.071,s+.019,s+.028,white);
  }
}
function velvet(x,y){
  for(const i of pair)for(const j of pair){
    rod(v(x+i*.202,y+j*.179,.183),v(x+i*.149,y+j*.157,.852),.026,walnut,6,.035);
    if(i===1)rod(v(x-.183,y+j*.172,.423),v(x+.183,y+j*.172,.423),.011,brass,6);
    if(j===1)rod(v(x+i*.175,y-.179,.421),v(x+i*.175,y+.179,.421),.012,brass,6);
  }
  bar(x,y,.819,.088,.258,teal,12,.249);
  const p=(i,t,r)=>v(x+Math.cos(.021+i*.39)*r,y-Math.sin(.021+i*.39)*r,.891+.353*t);
  for(let k=0;k<8;k++){
    const a=p(k,0,.221),b=p(k+1,0,.221),c=p(k+1,1,.273),d=p(k,1,.273);
    quad(a,b,c,d,spruce);quad(d,c,b,a,teal);
    rod(d,c,.016,teal,5);
  }
}
function bellisRoom(w){
  // Emerald bar stools, amber soffit, illuminated bottle recess and
  // round supply diffusers are visible in hotel photos 0085a15c + 5c067807.
  room(w,7.027,3.262,pale,iron,deepred);
  B(.084,4.818,2.896,w-.082,7.092,3.312,iron);
  for(let x=.272;x<w-.184;x+=.693){
    B(x-.039,.212,3.178,x+.038,4.839,3.268,red);
    bar(x,4.783,2.882,.028,.045,luminous);
  }
  for(const y of [1.501,3.091]){
    B(.075,y-.206,2.916,w-.074,y+.281,3.222,deepred);
    B(.085,y-.221,2.922,w-.091,y-.201,2.943,honey);
    for(const x of [.639,1.74,2.836,3.933,5.026]){
      bar(x,y,2.788,.159,.133,tomato,11);
      bar(x,y,2.752,.048,.163,red,12);
      for(let k=0;k<4;k++)bar(x,y,2.743-k*.009,.017,.141-.029*k,k%2?tomato:deepred,11);
    }
  }
  B(.119,6.752,1.125,1.956,6.964,2.912,silver);
  for(let i=0;i<10;i++)for(let j=0;j<10;j++){
    const x=.126+.181*i,z=1.133+.176*j;
    panel(x,x+.174,6.739,z,z+.171,(i+j)%3?frost:creamTile);
    panel(x+.01,x+.168,6.734,z+.01,z+.018,white);
  }
  for(const u of [1.956,4.816]){
    B(u,6.498,1.066,u+.87,6.961,2.916,spruce);
    for(let i=1;i<7;i++)B(u+.123*i,6.473,1.118,u+.123*i+.01,6.509,2.913,teal);
    B(u+.412,6.411,1.921,u+.469,6.513,2.317,brass);
    bar(u+.437,6.404,1.923,.324,.031,luminous);
  }
  B(2.814,6.881,1.161,4.816,6.984,2.901,tan);
  for(let j=0;j<4;j++){
    const z=1.184+j*.442;
    B(2.81,6.554,z,4.824,6.969,z+.043,walnut);
    B(2.819,6.571,z-.011,4.827,6.596,z+.002,honey);
    for(let i=0;i<12;i++){
      const x=2.924+i*.157;
      bottle(x,6.701,z+.044,.28+((j+i*2)%5)*.022,[wine,spruce,walnut,lemon,metal][(i+3*j)%5],i%3?cream:bone);
    }
  }
  B(5.685,6.892,.231,w-.138,6.99,2.919,silver);
  counter(.24,5.493,4.135,1.136,spruce,iron);
  B(.214,4.042,.841,5.533,4.151,1.097,tomato);
  B(.236,4.08,.819,5.515,4.101,.846,honey);
  rod(v(.271,3.968,.311),v(5.517,3.968,.311),.014,brass,7);
  register(.726,4.321,1.136);
  for(let i=0;i<7;i++)velvet(1.173+i*.643,3.661);
  for(const u of [.867,2.68]){
    bar(u,1.403,.184,.053,.265,iron,12);
    bar(u,1.403,.222,.693,.041,brass);
    bar(u,1.403,.896,.058,.463,creamTile,19);
    bar(u,1.403,.954,.131,.053,honey,8);
    card(u+.158,1.241,.955,.123,.134,cream,metal);
    for(const i of pair){
      const x=u+i*.463;
      B(x-.186,.891,.577,x+.182,1.318,.671,teal);
      B(x-.184,.837,.61,x+.183,.917,1.117,spruce);
      for(const j of pair)for(const k of pair)bar(x+.164*j,1.113+.183*k,.177,.409,.019,oak,6);
    }
    for(let i=0;i<4;i++){
      const x=u-.337+.23*i;
      bar(x,1.163,2.63+i%2*.091,.557-i%2*.091,.008,brass);
      globe(x,1.163,2.626+i%2*.091,.062,honey,7,1.233);
    }
  }
  B(5.297,.232,.175,5.367,3.126,3.268,lead);
  B(5.841,3.112,.177,6.439,3.254,2.282,marble);
  emitter(v(2.173,1.932,2.345),4.697,5.276,0xffc587,2);
}
function bellis(p){
  const {w,h,axis:x,d}=p,l=x-.871,r=x+.871;
  bellisRoom(w);
  B(.003,.009,3.231,w-.005,.364,h+.018,slate);
  B(.01,-.091,3.091,w-.003,.322,3.409,iron);
  B(0,-.074,3.826,w,.31,h+.028,red);
  B(.001,-.048,3.37,w*.506,.176,3.842,jade);
  for(let u=.112;u<w*.498;u+=.115)panel(u,u+.009,-.055,3.392,3.842,spruce);
  lightbox(w*.501,w-.014,3.413,.417,17,creamTile);
  for(const [a,b] of [[.001,.382],[l-.115,l],[r,r+.13],[w-.29,w]]){
    B(a,-.031,.132,b,.212,3.131,iron);
    B(a,-.056,.158,b,.244,.24,lead);
  }
  B(.379,.025,.146,l-.108,.382,.337,maple);
  for(let u=.398;u<l-.199;u+=.161)panel(u,u+.006,.011,.177,.332,oak);
  shopPane(.38,l-.107,.029,.336,3.105,iron,4,.059);
  entry(x,1.742,d,2.338,iron,2);
  shopPane(l,r,.01,2.34,3.129,iron,1);
  B(r+.127,.141,.157,w-.279,.267,2.302,silver);
  frame(r+.121,w-.28,.086,.182,2.331,.043,iron);
  B(r+.197,.058,1.129,r+.261,.127,1.311,metal);
  rod(v(r+.244,.049,1.152),v(r+.327,.049,1.152),.012,ebony,6);
  shopPane(r+.129,w-.279,.038,2.327,3.116,iron,1);
  type('561',w-.713,.017,2.704,.318,.168,tan,2,.027);
  type('BELLIS',w*.106,-.19,3.266,1.036,.271,luminous,0,.104,metal,0,.034);
  type('CAFE & BAR',w*.273,-.155,3.173,.917,.104,white,1,.068,metal,0,.138);
  type('NOMAS',w*.626,-.191,3.269,1.359,.306,tomato,0,.112,deepred,0,.049);
  type('HOTEL',w*.802,-.166,3.17,.681,.107,red,1,.089,iron,0,.175);
  disc(w*.739,-.209,3.389,.062,teal,11);
  disc(.354,-.136,3.627,.173,iron,11);
  for(let i=0;i<7;i++){
    const t=i*2*Math.PI/7;
    disc(.354+.076*Math.cos(t),-.146,3.629+.077*Math.sin(t),.037,honey,7);
  }
  B(x+.311,.716,.179,r-.107,.788,.774,oak);
  panel(x+.347,r-.126,.711,.222,.718,cream);
  for(let i=0;i<6;i++)panel(x+.369,r-.171,.707,.633-i*.047,.644-i*.047,oak);
  for(let i=0;i<3;i++){
    const u=w-.194+i*.063;
    bar(u,-.109,.187,.577-i*.047,.022,zinc,8);
    rod(v(u,-.109,.756-i*.047),v(u,.128,.756-i*.047),.023,zinc,7);
  }
}

function iris(x,y,z,r){
  disc(x,y,z,r,metal,30);
  disc(x,y-.008,z,r*.926,white,30);
  loop(x,y-.011,z,r*.829,r*.108,trim,30);
  loop(x,y-.016,z,r*.694,r*.103,sea,27);
  disc(x,y-.02,z,r*.501,iron,26);
  disc(x+r*.164,y-.028,z+r*.211,r*.087,white,9);
}
function insomniaRoom(w){
  room(w,7.175,3.522,oak,walnut,board);
  for(let y=.761;y<7.175;y+=.93){
    B(.106,y-.067,3.292,w-.111,y+.068,3.538,oak);
    rod(v(3.81,y,2.947),v(w-.077,y,2.947),.132,zinc,12);
    lamp(3.067,y,3.482,.901,'bell',walnut);
    lamp(5.614,y,3.448,.732,'bell',metal);
  }
  for(let i=0;i<8;i++){
    const y=.381+i*.842;
    rod(v(3.798,y,2.985),v(3.798,y+.856,2.985),.197,zinc,12);
    rod(v(3.798,y-.016,2.985),v(3.798,y+.021,2.985),.204,lead,12);
  }
  B(.121,3.438,.172,.919,3.669,3.521,lead);
  B(.902,1.1,.168,.994,3.692,3.522,walnut);
  counter(1.171,5.692,5.041,1.244,board,oak,'panel');
  register(1.683,5.227,1.244);
  for(let i=0;i<2;i++){
    const x=1.943+i*1.789;
    B(x,6.681,1.171,x+1.794,7.167,2.942,iron);
    for(let j=0;j<3;j++){
      const z=1.292+j*.49;
      B(x+.031,6.402,z,x+1.771,6.788,z+.041,oak);
      for(let k=0;k<9;k++)bottle(x+.137+k*.185,6.532,z+.042,.29+.035*((k+i+j)%4),[spruce,wine,walnut][(i+j+k)%3]);
      B(x+.044,6.461,z+.402,x+1.743,6.653,z+.423,honey);
    }
  }
  for(let i=0;i<2;i++){
    const y=1.109+i*2.017;
    for(const j of pair){
      const x=4.602+j*1.061;
      B(x-.216,y-.361,.193,x+.232,y+.587,.556,walnut);
      B(x-.241,y-.383,.544,x+.239,y+.617,.694,deepred);
      B(x+.204*j-.04,y-.388,.628,x+.204*j+.04,y+.631,1.336,deepred);
    }
    B(3.767,y-.219,.887,5.407,y+.486,.961,oak);
    for(const u of [4.083,5.124]){
      bar(u,y+.099,.194,.697,.059,iron);
      bar(u,y+.099,.962,.033,.162,bone,13,.184);
      for(let j=0;j<2;j++)bar(u-.071+.119*j,y+.092,.998,.023,.068,lemon,11);
      bar(u+.233,y+.037,.966,.118,.053,cream,10,.063);
    }
    card(4.572,y+.232,.965,.193,.291,iron,bone);
  }
  plant(w-.385,.724,.182,1.263,walnut);
  emitter(v(4.28,1.987,2.386),4.8,5.229,0xffd8a4,2);
}
function insomnia(p){
  const {axis:x,w,d,h}=p,l=x-.478,r=x+.478,end=w-.528,a=r+.157;
  insomniaRoom(w);
  for(const [b,c]of [[.002,.293],[1.033,l],[r,a],[end,w-.002]]){
    B(b,-.013,.157,c,.218,h,cyan);
    B(b,-.046,.154,c,.246,.311,sea);
  }
  B(.269,-.019,2.695,a,.235,h,cyan);
  B(a,-.009,3.457,end,.218,h,cyan);
  B(.004,-.056,h-.131,w,.237,h+.036,mint);
  B(0,-.149,h-.06,w,.241,h+.049,trim);
  B(a,-.048,.163,end,.227,.505,cyan);
  for(let i=0;i<6;i++){
    const u=a+(end-a)*i/6+.015,b=u+(end-a)/6-.029;
    frame(u,b,-.071,.214,.481,.024,mint);
    B(u,.022,.487,u+.062,.163,3.464,cream);
  }
  shopPane(a,end,.025,.501,2.691,white,6,.068);
  shopPane(a,end,.027,2.699,3.472,white,6,.059);
  B(a-.026,-.051,.463,end+.025,.242,.512,white);
  B(a-.011,-.018,2.662,end+.011,.258,2.734,white);
  lace(a+.082,a+.67,.128,.566,2.616,true);
  for(let u=a+.266;u<end;u+=1.14)rod(v(u,-.014,1.121),v(u,-.141,1.121),.014,silver,6);
  rod(v(a-.008,-.124,1.122),v(end,-.124,1.122),.024,silver,8);
  entry(x,.957,d,2.638,sea);
  B(l-.066,-.024,.192,l+.015,d-.099,2.684,cyan);
  B(r-.013,-.007,.202,r+.067,d-.056,2.69,cyan);
  B(l,-.017,2.606,r,d,2.696,mint);
  lamp(x,.48,2.674,.13,'spot',metal);
  for(const u of [l+.073,r-.078]){
    rod(v(u,.114,1.036),v(u,d-.081,1.036),.018,silver,7);
    for(const y of [.145,.836])rod(v(u,y,1.029),v(u+(u<x?-.082:.081),y,1.029),.009,silver,6);
  }
  entry(.663,.741,.208,2.602,iron);
  B(.276,.013,2.591,1.043,.217,2.726,cyan);
  B(1.114,-.094,.977,1.516,-.002,1.161,metal);
  B(1.148,-.112,1.07,1.479,-.092,1.093,brass);
  disc(1.297,-.076,2.231,.116,white,15);
  loop(1.297,-.087,2.231,.114,.031,scarlet,15);
  panel(l+.112,l+.478,d+.016,1.187,1.748,iron);
  for(let j=0;j<6;j++)panel(l+.137,l+.449-.029*(j%3),d+.009,1.278+j*.059,1.293+j*.059,cream);
  // The concentric eye occupies the O in the old restaurant lettering.
  const y=-.183,z=3.139;
  for(const t of [z-.092,z+.07])B(.681,y,t,4.255,y+.042,t+.024,metal);
  for(const u of [.767,1.01,2.06,2.476,3.432,3.96])B(u-.016,y,.02+z,u+.016,.121,z+.068,iron);
  iris(x,-.241,z,.462);
  type('INS',x-1.047,-.271,z,1.034,.279,lead,1,.083,metal,0,.226);
  type('MNIA',x+1.238,-.271,z,1.401,.279,lead,1,.083,metal,0,.196);
  B(x+.463,-.211,2.762,x+1.972,-.158,2.932,iron);
  type('RESTAURANT & LOUNGE',x+1.224,-.229,2.849,1.425,.082,bone,2,.029,metal,0,.047);
  for(const u of [.537,1.15,3.237,5.351,5.962]){
    B(u-.088,-.122,3.579,u+.092,.128,3.693,mint);
    B(u-.067,-.124,3.567,u+.067,-.041,3.582,white);
  }
  for(const u of [.422,2.62,5.981]){
    rod(v(u,.043,3.445),v(u,-.252,3.428),.017,metal,6);
    rod(v(u,-.222,3.453),v(u,-.279,3.369),.048,metal,7);
  }
  B(w-.243,-.721,3.313,w-.146,-.028,3.39,lead);
  rod(v(w-.192,.027,3.31),v(w-.192,-.693,3.31),.038,lead,8);
  rod(v(w-.238,-.692,3.123),v(w-.086,-.692,3.123),.391,metal,22);
  place(v(w-.245,-.692),Y.scale(-1),()=>iris(0,-.004,3.123,.367));
  place(v(w-.078,-.692),Y,()=>iris(0,-.004,3.123,.367));
}
function hotpotRoom(w){
  room(w,7.904,2.81,ash,board,marble);
  B(w-2.028,.181,.178,w-1.951,5.498,2.847,marble);
  B(w-1.966,3.374,.182,w-.042,3.502,2.751,cream);
  for(let i=0;i<8;i++){
    const z=.184+i*.175;
    B(w-1.872,.994+i*.291,.161,w-.215,1.291+i*.291,z+.164,lead);
    B(w-1.854,.991+i*.291,z+.167,w-.229,1.309+i*.291,z+.181,trim);
  }
  counter(.313,w-2.37,6.147,1.129,metal,pale,'strip');
  register(1.371,6.306,1.129);
  for(const u of [2.041,4.553]){
    B(u,6.389,1.212,u+2.292,6.993,2.497,silver);
    for(let j=0;j<3;j++){
      const z=1.298+j*.364;
      B(u+.04,6.118,z,u+2.259,6.494,z+.069,marble);
      for(let k=0;k<7;k++){
        const x=u+.082+k*.311;
        B(x,6.143,z+.06,x+.294,6.415,z+.149,silver);
        for(let i=0;i<3;i++)globe(x+.06+i*.077,6.246,z+.163,.066,[leaf,lemon,tomato,cream][(k+j)%4],6,.521);
      }
      panel(u+.029,u+2.256,6.117,z+.299,z+.314,cool);
    }
  }
  for(let j=0;j<2;j++)for(let i=0;i<3;i++){
    const x=2.644+1.876*i,y=1.291+2.313*j;
    B(x-.422,y-.264,.196,x+.421,y+.284,.871,metal);
    B(x-.589,y-.332,.878,x+.599,y+.357,.949,pine);
    for(const u of pair){
      const a=x+.298*u;
      bar(a,y,.951,.042,.202,iron,12);
      bar(a,y,.988,.156,.134,silver,12,.177);
      bar(a,y,1.142,.013,.178,metal,12);
      bar(a,y,1.155,.01,.157,(i+j)%2?tomato:cream,12);
      for(const k of pair)rod(v(a+.161*k,y,1.116),v(a+.219*k,y,1.122),.013,iron,6);
      for(let k=0;k<5;k++)globe(a+.114*Math.cos(k*1.26),y+.103*Math.sin(k*1.26),1.161,.033,[leaf,bone,lemon,oak,scarlet][k],5,1.254);
      rod(v(a-.13,y+.111,1.136),v(a+.022,y+.151,1.411),.007,oak,5);
      B(a-.249,y+.435,.16,a+.253,y+.844,.597,lead);
      B(a-.251,y+.434,.599,a+.254,y+.861,.671,walnut);
      B(a-.252,y+.799,.656,a+.253,y+.864,1.164,walnut);
    }
    lamp(x,y,2.796,.662,'tube',lead);
    bar(x+.739,y,2.134,.681,.065,zinc,11);
    bar(x+.739,y,1.948,.189,.177,lead,10,.068);
  }
  emitter(v(3.543,1.391,2.237),5.633,5.2,0xffdbb8,2);
}
function sideways(text,x,y,z,w,h){
  const start=scene.v.length;
  type(text,0,0,0,w,h,iron,0,.023);
  for(let i=start;i<scene.v.length;i++){
    const {p,n}=scene.v[i];
    const point=v(x+p.z,y+p.y,z-p.x),normal=v(n.z,n.y,-n.x);
    scene.v[i].p=point;scene.v[i].n=normal;
  }
}
function menuPoster(x){
  B(x-.621,-.034,.443,x+.622,.086,1.765,metal);
  panel(x-.598,x+.602,-.039,.465,1.748,paper);
  for(const [i,[a,z,r]]of [[-.234,.975,.311],[.297,.877,.219],[.318,1.302,.182],[-.108,1.473,.231]].entries()){
    const u=x+a;
    disc(u,-.049,z,r,metal,14);disc(u,-.053,z,r*.888,i%2?tomato:oak,13);
    for(let k=0;k<9;k++)disc(u+r*.606*Math.cos(k*.694),-.059,z+r*.58*Math.sin(k*.694),r*.186,[cream,leaf,lemon][k%3],8);
  }
  for(let j=0;j<3;j++)panel(x-.549,x-.103,-.06,.549+j*.038,.569+j*.038,lead);
}
function bigWay(p){
  const {w,axis:x,d,h}=p,l=x-.548,r=x+.548;
  hotpotRoom(w);
  B(.003,.053,2.382,w-.002,.322,h+.034,board);
  for(let j=0;j<14;j++){
    const z=2.413+j*.104;
    for(let u=0,i=0;u<w-.007;i++){
      const b=Math.min(w,u+(i===0?[.918,1.697,.535,1.339][j%4]:1.427));
      B(u,-.041-.003*(j%3),z,b-.006,.079,Math.min(h,z+.099),[pine,board,pale,board][(i*3+j)%4]);
      if(b-u>.471)for(const a of [u+.036,b-.038])disc(a,-.052,z+.052,.009,lead,6);
      u=b;
    }
  }
  for(const u of [0,l-.173,w-2.857]){
    const b=u===0?l-.171:u===l-.173?l:w-1.971;
    B(u,-.017,.163,b,.259,2.438,marble);
    for(let j=0;j<5;j++){
      const z=.175+j*.446;
      panel(u,b,-.024,z,z+.007,ash);
      rod(v(u,-.028,z+.221),v(u+(b-u)*.771,-.028,z+.391),.003,trim,4);
    }
  }
  entry(x,1.096,d,2.427,iron);
  B(r-.003,-.012,.172,r+.129,.253,2.431,marble);
  B(r+.121,-.046,.165,w-2.842,.221,.412,marble);
  shopPane(r+.119,w-2.849,.023,.411,2.425,iron,4,.04);
  B(r+.139,-.019,1.344,w-2.866,.012,1.421,ash);
  for(let j=0;j<3;j++)type('BIG WAY',r+.628+1.648*j,-.026,1.384,.332,.042,white,1,.01);
  menuPoster(w*.334);
  lace(w-3.775,w-2.943,.201,.461,2.39,false);
  for(const [a,b]of [[w-1.974,w-1.774],[w-.501,w-.017]])B(a,.016,.162,b,.351,2.431,iron);
  entry(w-1.136,1.275,.784,2.4,iron);
  B(w-.506,-.068,.264,w-.042,.179,2.382,white);
  sideways('DROP THE INK',w-.276,-.096,1.419,1.304,.209);
  type('559',w-1.082,.747,2.23,.201,.087,white,2,.042);
  type('DROP THE INK',w-1.126,.742,1.861,.534,.087,white,0,.036);
  type('BIG WAY',w*.363,-.204,2.999,3.399,.49,white,0,.161,iron,0,.025);
  type('HOT POT',w*.679,-.179,2.922,2.121,.325,white,0,.152,iron,0,.014);
  disc(w*.807,-.131,2.86,.097,tomato,10);
  for(let i=0;i<5;i++)disc(w*.807+.047*Math.sin(i*1.257),-.144,2.86+.047*Math.cos(i*1.257),.02,white,6);
  for(let i=0;i<5;i++){
    const u=.389+(w-.926)*i/4;
    B(u-.087,-.159,3.665,u+.087,.073,3.777,lead);
    rod(v(u,-.143,3.733),v(u,-.31,3.583),.041,metal,7);
    B(u-.081,-.369,3.549,u+.082,-.293,3.581,luminous);
  }
  for(const u of [5.065,5.573]){
    rod(v(u,-.617,.178),v(u,-.429,.996),.018,metal,6);
    rod(v(u,-.178,.183),v(u,-.424,.987),.017,iron,6);
  }
  B(5.061,-.494,.428,5.581,-.41,1.01,iron);
  panel(5.087,5.556,-.501,.469,.979,cream);
  for(let i=0;i<5;i++)panel(5.132,5.51-i*.032,-.506,.64+i*.041,.661+i*.041,lead);
}
export function nomasShop(p){
  if(p.no===559)bigWay(p);
  else if(p.no===561)bellis(p);
  else if(p.no===563)insomnia(p);
  else return false;
  return true;
}
