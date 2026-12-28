// Wymilwood (Falconer Hall). Casements are set into the individual
// limestone blocks, with a leaded upper light and a separate storm frame.
// The clerestory, study and dining room use different cuts in the stone.
import { M, v, B, rod, quad, tri, segment } from '../park-east/common.js';
import { cutWall, sides, zinc, lead, iron } from '../quad/core/joinery.js';
import { fit } from '../quad/core/fittings.js';
import { boxSection } from '../quad/core/sport.js';

export const old=new M(0x694238,.0231), damson=new M(0x573934,.0231), rubbed=new M(0x80503f,.0231),
  red=new M(0x714233,.0231), glaze=new M(0x5d3b32,.31), joint=new M(0x473634,.0212),
  shale=new M(0x514139,.023), cut=new M(0xb3a48b,.0212), buff=new M(0xc3b49a,.0212),
  pale=new M(0xd2c7b0,.0212), shadow=new M(0x746954,.0212), sand=new M(0xaa9984,.0212),
  wood=new M(0x472e22,.0218), oak=new M(0x674932,.0218), ebony=new M(0x251e1a,.0218),
  sash=new M(0xcbbf9e,.0218), gold=new M(0x9b764a,.46), copper=new M(0x63907c,.48),
  patina=new M(0x435d54,.43), slate=new M(0x55545a,.0228), lining=new M(0x393435,.0213),
  plaster=new M(0xcbbd9e,.0214), milk=new M(0xe1dacc,.0214), grille=new M(0x2f2b29,.41),
  pane=new M(0xb8cfd1,-7), clear=new M(0xb9cbcc,-6), room=new M(0x453832,.0214),
  rear=new M(0x564236,.0218), floor=new M(0x5d4533,.0218), lamp=new M(0xffdea4,1.38);
export const edge=(a,b)=>segment(a,b);
export function course(f,l,r,z,d=.112){
  f.ledge(l,r,z-.136,z-.017,-.042,d,sand);
  f.ledge(l-.009,r+.009,z-.021,z+.035,-.033,d+.025,cut);
  f.ledge(l,r,z+.033,z+.058,-.022,d+.029,lead);
}
export function drip(f,l,r,z,d=.164) {
  f.ledge(l-.037,r+.039,z-.153,z-.104,-.021,d-.073,shadow);
  f.ledge(l-.046,r+.054,z-.104,z-.047,-.079,d-.039,sand);
  f.ledge(l-.062,r+.069,z-.047,z+.023,-.215,d,cut);
  f.ledge(l-.064,r+.07,z+.019,z+.034,-.011,d+.011,buff);
  f.ledge(l-.063,r+.069,z+.033,z+.052,-.042,d-.022,pale);
}
export function bond(f,l,r,z,h,d=.02,m=rubbed,step=.117){
  const n=Math.max(1,Math.round((r-l)/step)),w=(r-l)/n;
  f.ledge(l,r,z,h,-.011,.009,joint);
  for(let j=0;j<n;j++)f.ledge(l+j*w+.004,l+(j+1)*w-.004,z+.006,h-.006,.006,d,m);
}
// A bedded stone has a set-back joint and a bevel to the front arris.
// The return wraps around the outer stone as well as the window reveal.
export function block(f,l,r,z,h,d,m=cut,b=-.167){
  const offset=Math.min(.018,.164*(h-z),.124*(r-l));
  const q=(x,t,w)=>f.at(x,t,w);
  const a=q(l,z,d-offset),c=q(r,z,d-offset),e=q(r,h,d-offset),g=q(l,h,d-offset);
  const A=q(l+offset,z+offset,d),C=q(r-offset,z+offset,d),E=q(r-offset,h-offset,d),G=q(l+offset,h-offset,d);
  quad(C,A,G,E,m);quad(a,A,C,c,m);quad(c,C,E,e,m);quad(e,E,G,g,m);quad(g,G,A,a,m);
  const u=q(l,z,b),o=q(r,z,b),w=q(r,h,b),t=q(l,h,b);
  quad(u,a,c,o,m);quad(o,c,e,w,m);quad(w,e,g,t,m);quad(t,g,a,u,m);
}
function lightBars(fine){
  // Repeated 3 x 2 leaded transom. Kept as a fitting so the far LOD
  // can lose millimetre cames without losing the sash or the glass.
  if(!fine){
    B(.493,-.009,.044,.508,.01,.957,sash);
    return;
  }
  for(const u of [.333,.667]){
    B(u-.012,-.01,.022,u+.012,.013,.979,sash);
    B(u-.005,.01,.036,u+.005,.019,.978,pale);
  }
  B(.013,-.014,.484,.986,.017,.515,sash);
  for(const x of [.05,.949])B(x-.009,-.015,.039,x+.009,.006,.956,wood);
}
function libraryBars(fine){
  for(const u of [.333,.667])B(u-.011,-.018,.009,u+.011,.017,.985,sash);
  if(fine)for(let j=1;j<6;j++)B(.008,-.013,j/6-.006,.992,.013,j/6+.006,sash);
}
function shackle(fine){
  // Keep the three bars across the cellar opening at street distance.
  // The horizontal straps are already continuous in the masonry assembly.
  if(!fine){
    for(const x of [-.114,0,.114])
      quad(v(x+.012,0,0),v(x-.012,0,0),v(x-.012,0,1),v(x+.012,0,1),iron);
    return;
  }
  for(const z of [.113,.897])B(-.054,-.042,z-.018,.054,.028,z+.018,iron);
  for(const u of [-.114,0,.114])rod(v(u,0,0),v(u,0,1),.012,iron,6);
}
function fitting(f,make,l,r,z,h,d){
  fit(make,f.at(l,z,d),Math.atan2(f.u.y,f.u.x),r-l,h-z,53);
}
function shallowStudy(f,l,r,z,h,d,kind){
  const table=kind==='desk',dining=kind==='dining',lo=z-.069;
  f.ledge(l-.051,r+.052,lo-.113,lo,-d,-.162,floor);
  f.ledge(l-.046,r+.047,h-.012,h+.043,-d,-.179,plaster);
  f.ledge(l-.056,l-.004,lo,h,-d,-.171,sand);
  f.ledge(r+.004,r+.058,lo,h,-d,-.171,sand);
  f.panel(l-.061,r+.063,lo-.03,h+.039,-d,kind==='cellar'?ebony:room);
  if(kind==='cellar'||kind==='bay'||d<1.36)return;
  const c=(l+r)/2;
  if(table||dining) {
    f.ledge(l+.066,r-.064,z+.13,z+.208,-d+.621,-.717,oak);
    for(const u of [l+.146,r-.149])f.ledge(u-.038,u+.038,lo,z+.134,-.892,-.79,wood);
    f.ledge(c-.243,c+.241,lo,z+.437,-1.306,-1.23,wood);
    f.ledge(c-.21,c+.21,z+.222,z+.388,-1.231,-1.214,rear);
    if(table){
      f.ledge(l+.183,l+.659,z+.209,z+.272,-1.085,-.779,damson);
      f.ledge(l+.194,l+.612,z+.221,z+.261,-.796,-.773,milk);
      rod(f.at(r-.29,z+.218,-.98),f.at(r-.29,z+.568,-.98),.019,gold,7);
      rod(f.at(r-.29,z+.547,-.98),f.at(r-.29,z+.714,-.98),.161,plaster,9,.103);
    }
  }
  if(kind==='books'||table){
    for(const x of [l+.078,r-.083])f.ledge(x-.039,x+.038,lo,h-.216,-d,-d+.294,wood);
    for(let i=0;i<3;i++){
      const k=z+.142+i*.393;
      if(k+.33>h)continue;
      f.ledge(l+.044,r-.042,k,k+.049,-d,-d+.307,oak);
      for(const [p,a,b,m] of [[.18,.076,.271,red],[.256,.096,.303,patina],[.352,.067,.287,damson],
        [.419,.099,.236,oak],[.529,.089,.196,plaster],[.618,.08,.279,tealBook]]){
        if(p+a<r-l-.13)f.ledge(l+p,l+p+a-.007,k+.051,k+b,-d+.012,-d+.23,m);
      }
    }
  }
  if(dining||table||kind==='upper'){
    f.ledge(c-.261,c+.263,h-.24,h-.193,-d+.244,-d+.546,lamp);
    f.ledge(c-.298,c+.297,h-.189,h-.117,-d+.234,-d+.573,bronzeBead);
  }
  if(kind==='upper'||kind==='drape'){
    for(const s of sides){
      for(let i=0;i<5;i++){
        const x=(s<0?l+.018:r-.018)-s*.059*i;
        f.ledge(x-.031,x+.031,lo+.045,h-.061,-.582,-.427+.037*(i%2),i%2?sash:buff);
      }
    }
    f.ledge(l+.062,r-.062,h-.201,h-.072,-.451,-.313,plaster);
  }
}
const tealBook=new M(0x355051,.18),bronzeBead=new M(0x796451,.39);
// [left, right, sill, lintel, lights, room, transom fraction, recess depth].
// Front windows have dressed, staggered ashlar jambs. Basement guards and
// the bay corner uprights have independent widths.
export function window84(f,[l,r,z,h,n,kind='plain',fraction=.679,d=1.762]){
  const cellar=kind==='cellar',bay=kind==='bay',full=kind==='leaded',small=kind==='attic';
  const frame=cellar?.079:bay?.044:.114,split=z+(h-z)*fraction,step=(r-l)/n;
  const trim=cellar?sand:buff;
  shallowStudy(f,l,r,z,h,d,kind);
  for(const s of sides){
    const x=s===-1?l:r;
    f.ledge(x-frame*.46,x+frame*.46,z-.028,h+.033,-.219,.06,trim);
    if(!bay){
      const rows=Math.max(2,Math.round((h-z)/.38));
      for(let j=0;j<rows;j++){
        const a=z+(h-z)*j/rows,b=a+(h-z)/rows;
        const u=x+s*(j===0||j===rows-1?.108:j%2?.019:.049);
        block(f,Math.min(x,u)-frame*.66,Math.max(x,u)+frame*.66,a+.003,b-.004,.082,
          j===0||j===rows-1?cut:trim);
      }
    }
  }
  if(!bay){
    drip(f,l-.123,r+.123,z,cellar?.111:.168);
    block(f,l-.147,r+.146,h-.041,h+.126,.101,cut);
    block(f,l-.191,r+.182,h+.126,h+.189,.133,trim,-.028);
    if(!cellar&&!small)bond(f,l-.212,r+.204,h+.189,h+.36,.025,damson,.107);
  }
  for(let i=0;i<n;i++){
    const x=l+i*step,a=x+(i?.059:frame*.541),b=x+step-(i+1<n?.059:frame*.541);
    if(i>0){
      block(f,x-.066,x+.066,z,h,.102,buff);
      f.ledge(x-.034,x+.034,z+.031,h-.021,.073,.122,pale);
    }
    // A separately glazed ventilator and fixed pane share the rebate.
    const panes=full||small||cellar?[[z+.028,h-.031]]:[[z+.032,split-.05],[split+.05,h-.042]];
    for(const [low,high] of panes){
      f.panel(a,b,low,high,-.157,pane);
      for(const u of [a+.024,b-.024]) {
        f.ledge(u-.027,u+.027,low,high,-.193,-.099,sash);
        f.ledge(u-.012,u+.012,low,high,-.112,-.081,trim);
      }
      for(const k of [low,high-.049])f.ledge(a,b,k,k+.05,-.194,-.101,sash);
      if(full||small)fitting(f,libraryBars,a,b,low,high,-.112);
      else if(low>split||cellar)fitting(f,lightBars,a,b,low,high,-.114);
      else{
        f.ledge(a+.042,a+.068,low+.227,low+.328,-.107,-.076,gold);
        f.ledge(a+.043,a+.134,low+.281,low+.302,-.082,-.057,bronzeBead);
      }
    }
    if(!full&&!small&&!cellar){
      block(f,a-.01,b+.009,split-.063,split+.058,.079,buff);
      f.ledge(a,b,split-.032,split-.016,.073,.094,pale);
    }
  }
  if(cellar){
    const m=Math.max(2,Math.round((r-l)/.292));
    for(let i=0;i<m;i++){
      const x=l+(r-l)*(i+.5)/m;
      fit(shackle,f.at(x,z-.027,.148),Math.atan2(f.u.y,f.u.x),1,h-z+.113,43);
    }
    for(const k of [z+.069,h-.107])f.ledge(l-.076,r+.072,k,k+.034,.119,.169,iron);
  }
}
export function wall84(f,z,t,openings=[],m=old,base=true){
  cutWall(f,0,f.width,z,t,openings,m);
  for(const h of openings)window84(f,h);
  if(base&&z<=0){
    f.ledge(0,f.width,-.124,.173,-.121,.051,shale);
    if(!openings.some(o=>o[2]<.514)){
      f.ledge(0,f.width,.162,.491,-.066,.035,damson);
      f.ledge(0,f.width,.481,.538,-.077,.049,glaze);
    }
  }
}
export function leader(f,u,z,t,d=.161){
  const a=f.at(u,z,d),b=f.at(u,t-.456,d);
  rod(a,b,.063,patina,9);rod(b,f.at(u,t-.187,d+.249),.064,patina,9);
  rod(f.at(u,t-.185,d+.25),f.at(u,t+.046,d+.251),.077,copper,9,.12);
  for(let k=z+.173;k<t-.474;k+=1.815){
    rod(f.at(u,k,d),f.at(u,k+.073,d),.078,copper,9);
    f.ledge(u-.085,u+.085,k+.019,k+.046,-.032,d+.008,lead);
  }
  rod(a,f.at(u,z-.111,d+.194),.073,copper,8);
}
export function copperReturn(f,l,r,z,d=.367){
  f.ledge(l,r,z-.196,z-.079,-.033,d-.107,wood);
  f.ledge(l-.013,r+.017,z-.104,z-.031,-.014,d-.037,patina);
  f.ledge(l-.014,r+.015,z-.036,z+.031,-.015,d,copper);
  rod(f.at(l,z+.032,d),f.at(r,z+.032,d),.021,lead,6);
}
