// 415 Bloor St W. The Glossix photograph looks west from Sussex Mews.
// Its right-hand glazing and left-hand nail studio share a single stone arch.
import {B,v,Y,place,rod,panel,tri,quad,glazing,emitter,cream,zinc,ash,lead,brass,pair} from '../bloor/detail.js';
import {colour,frame,bar,disc,loop,globe,bone,metal,ebony,paints,luminous,glass} from './shop-millwork.js';
import {typeLine} from './shop-type.js';
const stone=colour(0xb59e80,.0216),lintel=colour(0xc9b697,.0216),sill=colour(0x927e68,.0216),
  tinted=colour(0x827158,.0214),wall=colour(0x897864,.0214),chalk=colour(0xf3e9d6,.0214),
  violet=colour(0x372b53),gold=colour(0xdfb137,.431),blind=colour(0x949795,.0219);
function nailSign(x,z,width){
  B(x-width*.5,-.217,z-.436,x+width*.5,-.041,z+.438,bone);
  typeLine('glossix',x-.026,-.297,z+.071,width*.776,.411,metal,4,.058);
  typeLine('glossix',x-.043,-.334,z+.088,width*.774,.407,gold,4,.019);
  typeLine('Nail Spa',x+width*.153,-.272,z-.242,width*.381,.127,ebony,3,.029);
  B(x-width*.376,-.267,z-.306,x-.266,-.229,z-.252,gold);
}
function window(x,w,z,t,i){
  const l=x-w/2,r=x+w/2;
  B(l,.065,z,r,1.807,z+.074,sill);
  B(l,1.719,z,r,1.811,t,wall);
  for(const u of [l,r])B(u-.042,-.011,z,u+.038,1.811,t,sill);
  B(l,.002,t-.035,r,1.811,t,wall);
  B(l-.101,-.094,z-.062,r+.101,.166,z+.037,lintel);
  B(l-.074,-.054,t-.018,r+.074,.081,t+.044,stone);
  B(x-.132,-.078,t-.022,x+.132,.114,t+.118,lintel);
  frame(l+.052,r-.052,.069,z+.043,t-.037,.055,cream,.062);
  panel(l+.082,r-.082,.126,z+.074,t-.083,glazing(-6));
  const n=[17,11,6,4,9,5,17,7,18,3][i%10];
  for(let j=0;j<n;j++)B(l+.087,.191,t-.149-.061*j,r-.083,.233,t-.117-.061*j,blind);
  B(x-.196,1.633,t-.182,x+.352,1.734,t-.169,luminous);
  B(l+.139,.941,z+.097,r-.146,1.338,z+.484,metal);
  for(const u of [x-.316,x+.244])B(u-.124,1.49,z+.361,u+.118,1.692,z+.966,cream);
}
function quoin(x,h){
  for(let i=0;i<22;i++){
    const z=h*i/22;
    B(x-.256,-.09,z,x+.254,.172,z+h/22-.013,lintel);
  }
}
function portal(x){
  const l=x-1.162,r=x+1.162;
  B(l,.003,.126,r,1.516,.201,sill);
  for(const a of [l,r]){
    B(a-.126,-.106,.161,a+.126,1.351,2.971,stone);
    B(a-.191,-.169,.157,a+.194,1.253,.321,sill);
    B(a-.161,-.16,2.802,a+.167,.317,2.947,lintel);
  }
  const c=(i,k,y)=>v(x+(1.194+k)*Math.cos(i*Math.PI/30),y,2.893+(.632+k)*Math.sin(i*Math.PI/30));
  for(let i=0;i<30;i++){
    const a=c(i,0,-.178),b=c(i+1,0,-.178);
    quad(a,c(i,.156,-.178),c(i+1,.156,-.178),b,i%3?lintel:stone);
    quad(a,b,c(i+1,0,1.251),c(i,0,1.251),sill);
    tri(v(x,.023,2.881),c(i,0,.023),c(i+1,0,.023),tinted);
    quad(c(i,.14,-.02),v(c(i,.14,0).x,-.02,3.886),v(c(i+1,.14,0).x,-.02,3.886),c(i+1,.14,-.02),tinted);
  }
  disc(x,-.105,3.192,.289,ebony,30,.78);
  typeLine('415',x,-.151,3.193,.434,.166,brass,3,.027);
  B(l,0,2.859,r,1.426,2.903,sill);
  for(const [a,b]of [[l+.128,x-.561],[x-.561,x+.568],[x+.568,r-.128]]){
    frame(a,b,1.056,.186,2.867,.049,metal);
    panel(a+.032,b-.042,1.106,.229,2.811,glass);
    B(a,1.037,2.29,b,1.104,2.367,metal);
    B(a,1.044,.193,b,1.135,.464,metal);
  }
  for(let j=0;j<4;j++)B(x-.371,1.031,1.138+j*.168,x+.33-.075*(j%3),1.052,1.157+j*.168,bone);
  B(x+.423,.939,.963,x+.457,.984,1.483,zinc);
  for(const t of [.988,1.464])B(x+.414,.942,t,x+.467,1.086,t+.026,zinc);
  B(x-.163,.328,2.823,x+.186,.639,2.865,luminous);
  for(let j=0;j<14;j++){
    const z=.202+.16*j,y=1.893+.287*j;
    B(x-.946,y,.183,x+.966,y+.289,z,sill);
    B(x-.984,y-.017,z-.044,x+.997,y+.293,z+.019,lintel);
  }
}
function shop(l,r,nail){
  const x=(l+r)/2;
  B(l,-.032,.142,r,.229,.733,tinted);
  B(l,-.104,.673,r,.247,.763,sill);
  B(l,.027,2.863,r,.286,3.882,tinted);
  frame(l,r,.084,.763,2.867,.071,cream);
  panel(l+.056,r-.055,.13,.788,2.815,glazing(-7));
  B(x-.034,.036,.789,x+.034,.161,2.814,cream);
  B(l,.041,2.259,r,.157,2.323,cream);
  for(const a of [l,r])B(a-.067,.003,.698,a+.074,.501,2.882,lintel);
  for(const t of [1.04,2.515,3.991])B(x-.431,t,2.96,x+.416,t+.154,3.053,luminous);
  if(nail){
    nailSign(x,3.383,r-l+.053);
    for(let i=0;i<3;i++){
      const u=l+(r-l)*(i+.5)/3;
      B(u-.363,.684,.199,u+.366,1.144,.957,cream);
      B(u-.387,.627,.936,u+.382,1.184,1.015,bone);
      for(let k=0;k<8;k++){
        const b=u-.286+.08*k;
        bar(b,.761,1.015,.079,.029,paints[(i*3+k)%12],7);
        bar(b,.761,1.094,.053,.017,ebony,6);
      }
      B(u-.259,1.524,.197,u+.272,1.875,.627,blind);
      B(u-.254,1.841,.62,u+.264,1.94,1.056,sill);
      rod(v(u+.22,.907,1.017),v(u+.214,.97,1.445),.019,brass,6);
      rod(v(u+.214,.97,1.445),v(u+.051,.794,1.428),.016,brass,6);
      globe(u+.051,.794,1.393,.07,luminous);
    }
  }else{
    B(l-.072,-.223,2.958,r+.039,-.055,3.836,violet);
    for(const [i,t]of ['DENTAL','OFFICE'].entries())typeLine(t,x,-.283,3.619-i*.377,1.946,.283,bone,3,.026);
    B(l+.13,.242,.892,l+.825,.319,2.139,cream);
    for(let j=0;j<5;j++)B(l+.2,.216,1.171+.106*j,l+.731-(j%2)*.066,.256,1.211+.106*j,violet);
    B(l+.132,1.043,.199,r-.17,1.466,1.081,blind);
    B(l+.092,.993,1.05,r-.098,1.51,1.147,bone);
    B(x-.307,1.165,1.158,x+.286,1.262,1.56,metal);
    B(x-.038,1.157,1.132,x+.041,1.253,1.445,ebony);
    for(const s of pair){
      const u=x+s*.557;
      bar(u,3.267,.196,.398,.148,metal);
      B(u-.294,3.032,.534,u+.295,3.526,.788,violet);
      B(u-.293,3.491,.737,u+.294,3.613,1.316,violet);
      rod(v(u+.313,3.025,.207),v(u+.313,3.016,1.838),.026,zinc);
      rod(v(u+.313,3.016,1.838),v(u,3.112,1.773),.03,bone);
      globe(u,3.112,1.741,.103,luminous);
    }
  }
  emitter(v(x,1.741,2.738),3.665,4.771,0xffecd9,2);
}
function alley(d,h){
  for(let j=0;j<2;j++){
    const z=3.875+(h-3.875)*.5*j,t=3.875+(h-3.875)*.5*(j+1);
    let l=0;
    for(const u of [2.843,6.843,10.991,15.77]){
      panel(l,u-.526,0,z,t,wall);
      panel(u-.526,u+.526,0,z,z+.791,wall);
      window(u,1.052,z+.791,t-.678,2*j+1);
      panel(u-.526,u+.526,0,t-.678,t,wall);
      l=u+.526;
    }
    panel(l,d,0,z,t,wall);
  }
  panel(0,d-4.14,0,.1,3.875,wall);panel(d-2.52,d,0,.1,3.875,wall);
  panel(d-4.14,d-2.52,0,.1,.793,wall);
  window(d-3.33,1.62,.793,2.842,8);
  panel(d-4.14,d-2.52,0,2.842,3.875,wall);
  B(.009,-.066,.303,d,.008,.421,sill);
  B(.009,-.069,3.684,d,.011,3.78,lintel);
  for(let j=0;j<22;j++)B(d-.478,-.087,j*h/22,d,.09,(j+1)*h/22-.011,lintel);
  const x=d-1.814;
  nailSign(x,3.328,2.283);
  for(const [a,b,t,m,c]of [[4.386,5.18,'FINE LASH',bone,paints[3]],[5.639,6.627,'DENTAL CARE',violet,bone]]){
    B(x-1.164,-.187,a,x+1.153,.038,b,m);
    typeLine(t,x,-.224,(a+b)/2,2.016,.197,c,3,.026);
  }
  for(let i=0;i<8;i++)bar(d-1.174-i*1.342,-.678,.171,.867,.033,metal,7);
  for(const z of [.497,1.013])B(d-10.596,-.713,z,d-1.148,-.647,z+.049,metal);
}
export function sussex415(w,d,h){
  B(0,.018,.092,w,6.471,.191,ash);
  B(0,.121,3.099,w,6.467,3.262,chalk);
  B(.034,6.459,.105,w-.028,6.556,3.173,tinted);
  const x=w/2;
  for(const t of [x-1.062,x+1.062])B(t-.039,1.133,.189,t+.035,6.477,3.271,chalk);
  for(const [a,b]of [[0,.662],[x-1.854,x-1.273],[x+1.273,x+1.854],[w-.662,w]]){
    B(a,-.016,.147,b,.285,3.876,tinted);
  }
  portal(x);
  shop(.639,x-1.801,true);
  shop(x+1.802,w-.636,false);
  for(const a of [.244,w-.244])quoin(a,h);
  for(let j=0;j<2;j++){
    const a=3.864+j*(h-3.864)/2,b=a+(h-3.864)/2;
    let l=0;
    for(let i=0;i<4;i++){
      const u=.513+(i+.5)*(w-1.026)/4,half=.798;
      panel(l,u-half,0,a,b,wall);
      panel(u-half,u+half,0,a,a+.597,wall);
      window(u,2*half,a+.597,b-.451,i+j*4);
      panel(u-half,u+half,0,b-.451,b,wall);
      l=u+half;
    }
    panel(l,w,0,a,b,wall);
  }
  B(0,-.054,.147,w,.018,.23,sill);
  B(0,-.092,h-.153,w,.197,h+.017,lintel);
  B(-.075,-.144,h-.058,w+.064,.242,h+.069,lead);
  place(v(0,d),Y.scale(-1),()=>alley(d,h));
}
// Only the bottom of the upper window and the siding are visible in
// the Gully photo. The rest of the upper envelope stays an estimate.
export function gullyWindow(w,z,h){
  const l=.891,r=w-.743,m=colour(0xdfa2a1,.0218);
  for(let i=0;i<28;i++){
    const lo=z+(h-z)*i/28,hi=z+(h-z)*(i+1)/28;
    for(const [a,b]of (i<4||i>=21?[[0,w]]:[[0,l],[r,w]])){
      B(a,-.031,lo,b,.115,hi,m);
      B(a,-.048,lo,b,.013,lo+.017,colour(0xeabaad,.0218));
    }
  }
  const bottom=z+4*(h-z)/28,top=z+21*(h-z)/28;
  window((l+r)/2,r-l,bottom,top,3);
  for(let i=1;i<4;i++){
    const x=l+(r-l)*i/4;
    B(x-.052,.013,bottom,x+.052,.141,top,bone);
  }
  B(l,-.008,bottom+.498,r,.152,bottom+.578,bone);
  for(const u of [l,r])B(u-.069,-.063,bottom,u+.067,.136,top,bone);
  for(const t of [bottom,top])B(l-.122,-.086,t-.062,r+.118,.082,t+.063,bone);
  B(-.012,-.161,h-.124,w+.012,.192,h+.087,lead);
}
