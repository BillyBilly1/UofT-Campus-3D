// 292 Brunswick. City mass 137826 turns in two pieces on the north.
// The border below the sign is original artwork for the model.
import {M,B,v,Y,span,rod,quad,tri,panel,inscription,emitter,glazing,cream,ash,iron,zinc,brass,lamp,lead,pair} from '../charles/parts.js';
const coal=new M(0x21232a,.0214),night=new M(0x262d35,.0214),alloy=new M(0xbfc2be,.43),
  ochre=new M(0xc99860,.0219),mauve=new M(0x744464,.0219),sky=new M(0x405a87,.0214),
  sand=new M(0xe0bc7c,.0214),crimson=new M(0x934741,.0219),metal=new M(0x222125,.4);
function pane(a,b,y,z,h,door,light){
  const x=(a+b)*.5;
  for(const t of [a,b,x])B(t-.039,y-.019,z,t+.039,y+.086,h,door?alloy:coal);
  for(const t of [z+.041,h-.041,door?1.471:h-.447])B(a,y-.027,t-.036,b,y+.056,t+.036,door?alloy:coal);
  panel(a,b,y+.06,z,h,glazing(-6));
  if(door){
    B(a+.358,y-.087,1.297,b-.361,y-.028,1.366,alloy);
    for(const u of [a+.426,b-.426])B(u-.026,y-.136,1.194,u+.029,y-.066,1.603,metal);
    return;
  }
  B(a,.009,z,b,.289,z+.069,lead);
  B(a+.053,.179,z+.076,b-.052,2.634,z+.112,night);
  for(const t of [a,b]){
    B(t-.04,.013,z,t+.04,2.76,h,night);
    B(t-.087,.418,z+.084,t+.092,.697,h-.09,mauve);
  }
  B(a,2.646,z,b,2.777,h,light?mauve:night);
  if(light){
    B(a+.158,2.633,z+.423,b-.169,2.648,h-.193,new M(0xa77abe,1.19));
    emitter(v(x,1.741,h-.369),2.032,3.176,0xad81ea,2);
  }
  B(a,.026,h-.073,b,2.72,h,coal);
  if(light){
    rod(v(x,1.03,z+.108),v(x,1.03,z+.388),.05,metal,6);
    rod(v(x,1.03,z+.377),v(x,1.03,z+.428),.327,ochre,14);
    for(const s of pair)B(x+s*.453-.131,1.157,z+.119,x+s*.453+.131,1.318,z+.658,metal);
    B(x-.216,1.18,h-.117,x+.218,1.306,h-.071,lamp);
  }else{
    B(a+.123,.358,h-.343,b-.072,.417,h-.055,cream);
    B(a+.216,1.959,z+.093,b-.221,2.343,z+.449,iron);
  }
}
function portal(x){
  const a=x-2.223,b=x+2.223;
  for(const u of [a,b])B(u-.11,-.089,.029,u+.106,1.268,3.367,night);
  B(a,0,3.017,b,1.191,3.429,night);
  B(a,.873,2.383,b,1.111,3.084,coal);
  B(a,.946,3.014,b,1.071,3.368,night);
  for(const u of [a+.056,b-.057])B(u-.276,.903,.103,u+.276,1.137,2.45,coal);
  B(x-1.117,.813,2.502,x+1.118,.987,2.897,lead);
  B(a,.938,.192,a+.159,4.858,3.054,night);
  B(b-.164,.936,.197,b,4.863,3.051,night);
  B(a,1.084,2.974,b,4.864,3.034,night);
  emitter(v(x,1.298,2.593),3.132,4.915,0xffdfbd,2);
  inscription('TRANZAC',x-.98,.8,2.575,1.96,.248,cream);
  for(const d of [-1.242,0,1.242])rod(v(x+d,.314,2.989),v(x+d,.314,3.024),.06,lamp,9);
  // Four leaves, one common middle rail and separate pushes.
  for(const s of pair)pane(x+s*.94-.929,x+s*.94+.929,.926,.249,2.398,true);
  B(a,.177,.132,b,4.842,.233,ash);
  quad(v(x-1.638,-1.158,.163),v(b,-1.158,.163),v(b,.194,.237),v(x-1.638,.194,.237),ash);
  B(a,-.049,.079,x-1.642,.872,.237,lead);
  B(a,4.686,.179,b,4.872,3.209,night);
  B(a+.274,3.167,.225,x+.026,3.825,1.154,ochre);
  for(const s of pair){
    const u=x+s*1.385;
    B(u-.275,4.539,.242,u+.276,4.757,2.57,metal);
    for(let j=0;j<4;j++)B(u-.239,4.531,.37+j*.494,u+.237,4.547,.819+j*.494,[mauve,ochre,sky,crimson][j]);
  }
  inscription('292',b+.245,-.068,2.139,.473,.244,alloy);
  B(b+.214,-.084,1.449,b+.536,.029,1.832,lead);
}
function signReturn(w,h,offset){
  const part=offset===0,d=part?w:Math.min(w,6.232);
  panel(0,w,0,0,h,sand);
  if(!part)B(d,-.034,0,w,.018,h,cream);
  if(part){
    panel(0,w,-.019,3.022,h,sky);
    inscription('TRANZAC',w*.109,-.044,h-.754,w*.781,.539,cream);
    for(const u of [.361,.639,.863]){
      const x=u*w,z=h-1.432;
      rod(v(x,-.026,z),v(x,-.061,z),.26,cream,11);
      rod(v(x,-.061,z),v(x,-.067,z),.169,sky,9);
    }
    B(.769,-.083,h-1.965,1.617,.043,h-.919,coal);
    B(.817,-.113,h-1.894,1.564,-.079,h-.993,sand);
  }
  // A skyline with overlapping colour blocks. No photo applied to the wall.
  for(let j=0;j<d/.413-1;j++){
    const x=j*.413+.01,y=-.062-(j%2)*.004,t=1.037+1.162*Math.abs(Math.sin((j+offset)*.376));
    const m=[ochre,mauve,sky,crimson,iron][j%5];
    panel(x,x+.411,y,.171,t,m);
    tri(v(x,y,t),v(x+.408,y,t),v(x+.109,y,t+.447),m);
    for(let i=0;i<3;i++)panel(x+.073,x+.222,y-.01,t-.279-i*.283,t-.135-i*.283,i===2?crimson:sand);
  }
  // This flight continues across the small kink between i4 and i0.
  const rise=(h-2.03)/21;
  const start=.549,run=.245;
  if(part){
    B(start,-1.082,h-2.049,1.922,.018,h-1.936,metal);
    for(const s of [.572,1.87])B(s-.033,-1.087,.108,s+.034,-1.015,h-1.079,metal);
    B(.54,-1.092,h-1.108,1.906,-1.038,h-1.062,metal);
    for(let i=0;i<10;i++)B(.646+i*.124,-1.077,h-1.945,.658+i*.124,-1.045,h-1.102,metal);
  }
  for(let j=0;j<21;j++){
    const x=1.919+j*run-offset,z=h-1.948-rise*j;
    if(x<-.001||x>=w)continue;
    B(x,-1.069,z-.071,x+.253,-.109,z,metal);
    for(const y of [-1.053,-.157]){
      const a=v(x,y,z),b=v(x+run+.013,y,z-rise);
      for(const u of [-.147,.872])rod(a.add(Y.scale(.003)).add(v(0,0,u)),b.add(v(0,0,u)),u<0?.074:.031,metal,4);
      B(x-.011,y-.015,z,x+.013,y+.015,z+.862,metal);
    }
  }
}
export function tranzac(i,w,h){
  if(i===4||i===0){signReturn(w,h,i===4?0:5.463);return true}
  if(i!==3)return false;
  const x=w-8.862,l=x-2.223,r=x+2.223;
  const windows=[x+4.161,x+7.071];
  panel(0,l,0,.01,3.351,night);panel(r,w,0,.01,.779,night);
  panel(r,w,0,2.697,3.351,night);
  portal(x);
  let u=r;
  for(const t of windows){
    panel(u,t-.958,0,.779,2.697,night);
    pane(t-.958,t+.958,.106,.779,2.697,false,true);u=t+.958;
  }
  panel(u,w,0,.779,2.697,night);
  u=0;
  for(const t of [x,...windows]){
    panel(u,t-1.038,0,3.351,h,night);
    panel(t-1.038,t+1.038,0,3.351,3.649,night);
    pane(t-1.038,t+1.038,.071,3.649,h-.317,false,false);
    panel(t-1.038,t+1.038,0,h-.317,h,night);
    u=t+1.038;
  }
  panel(u,w,0,3.351,h,night);
  for(const a of [1.133,4.529,7.083,w-.138])B(a-.069,-.097,.123,a+.069,.121,h,coal);
  for(const a of [2.056,5.01]){
    B(a,-.072,1.09,a+1.424,.122,2.719,metal);
    B(a+.081,-.084,1.174,a+1.347,-.061,2.648,a===2.056?sky:crimson);
    for(let j=0;j<4;j++)B(a+.186,-.093,1.254+j*.072,a+1.186-j*.147,-.081,1.279+j*.072,cream);
  }
  return true;
}
