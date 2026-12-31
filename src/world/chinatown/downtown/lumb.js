// South Dundas, west to east in the street survey. Camera 164 at 253–257s.
// 433 and 435 share 141350's two-storey brick shell with Apollo Optical.
// East of the lane take the complete three-storey volume, down to the
// split street entrance. No solid crosses TCL 14674626.
import {maindale} from './maindale.js';
import {cuts} from '../../campus/buildings/bloor-annex/shop-cuts.js';
import { M,v,X,Y,Z,B,quad,rod,pole,section,lamp,letters,panel,roundel,iron,zinc,tin,cream,glass,windowGlass,daylight } from '../spadina-south/kit.js';
import { block } from '../../../engine/geometry/context.js';
import { brick,concrete,entry,vitrine,wares } from '../buildings/china-blocks.js';
import { Room } from '../buildings/interiors.js';

const blue=new M(0x153781,.175), gold=new M(0xe3c584,.175), red=new M(0x8a2021,.193),
  cloth=new M(0xbc172e,.214), porcelain=new M(0xf2dfb5,.17), white=new M(0xf6f5ed,.2),
  russet=brick(0x883f32), almond=concrete(0xb4a492), sash=new M(0x676462,.41), tar=new M(0x433f3e,.26);

// The broad white rosette has pointed tips with a notch between petals
// (164 at 252s). Both faces of the small blade carry a vertical Latin run.
function sunflower(x,y,z,r){
  const at=(a,b)=>v(x+Math.cos(a)*r*b,y,z+Math.sin(a)*r*b);
  const delta=Math.PI/10;
  for(let i=0;i<20;i++){
    const a=i*delta,l=at(a-delta*.5,.72),t=at(a,1),p=at(a+delta*.5,.72);
    quad(l,at(a-.32*delta,.89),t,t,white);
    quad(l,t,at(a+.32*delta,.89),p,white);
  }
  roundel(x,y-.001,z,r*.735,white,40);
}
function upright(text,x,y,z,length,width,col){
  let advance=0,b=Infinity,t=-Infinity;
  const sections=[];
  for(const c of text){
    const [step,...parts]=cuts[0][c];
    for(const [points,indices] of parts){
      for(let j=1;j<points.length;j+=2){b=Math.min(b,points[j]); t=Math.max(t,points[j]);}
      sections.push([advance,points,indices]);
    }
    advance+=step;
  }
  for(const [dx,q,tri] of sections){
    const p=[];
    for(let j=0;j<q.length;j+=2)p.push(v(x+width*((q[j+1]-b)/(t-b)-.5),y,z-length*(dx+q[j])/advance));
    for(let j=0;j<tri.length;j+=3){
      const a=p[tri[j]],c=p[tri[j+1]],d=p[tri[j+2]];
      if((c.x-a.x)*(d.z-a.z)>(d.x-a.x)*(c.z-a.z))quad(a,c,d,d,col);
      else quad(a,d,c,c,col);
    }
  }
}
function blade(x,b,t,bg,ink,caption,flower=false){
  for(const z of [b+.248,t-.196]){
    B(x-.044,-1.58,z,x+.044,.098,z+.075,iron);
    rod(v(x,-.782,z),v(x,.01,z+.325),.025,iron);
  }
  B(x-.136,-1.65,b,x+.136,-.684,t,iron);
  for(const s of [-1,1]){
    section(v(x+s*.137,-1.167-s*.466),v(x+s*.137,-1.167+s*.466),w=>{
      B(.026,-.024,b+.039,w-.023,.002,t-.039,bg);
      if(flower){
        sunflower(w*.5,-.036,t-.438,.324);
        upright('Sunflower Health Beauty Centre',w*.817,-.04,t-.888,t-b-1.104,.112,white);
      }
      const h=(t-b-(flower?1.01:.824))/caption.length;
      for(const [i,c] of [...caption].entries())
        letters(c,w*(flower?.374:.5),-.053,t-(flower?.847:.18)-h*(i+.5),flower?.398:.517,h*.837,ink,1,.022);
      if(!flower)for(const y of [b+.103,t-.087]){
        for(const s of [-1,1])scroll(w*.5+s*.218,-.033,y,.164,.062,s,red);
      }
      if(!flower)for(const [s,z] of [['CHINESE',b+.443],['BAKERY',b+.231]])letters(s,w/2,-.042,z,.667,.122,red);
    });
  }
}
function vent(x,z,d){
  B(x-.316,d-.217,z,x+.316,d+.116,z+.341,tin);
  B(x-.251,d-.227,z+.04,x+.248,d-.214,z+.301,iron);
  for(let j=0;j<6;j++)B(x-.25,d-.245,z+.074+.04*j,x+.245,d-.225,z+.084+.04*j,sash);
}

// South-looking local x increases to the west. Sash divisions, light boxes
// and transom vents are counted in the oblique street view. Rear conjectural.
function shell(w,d,l,r,depth,bake){
  const h=bake?6.918:6.846, metal=bake?tin:sash, colour=bake?0xc4bfad:0x342f2e;
  B(0,6.56,0,w,d,h,russet);
  B(0,.021,2.869,w,6.56,4.242,russet);
  B(0,2.168,4.23,w,6.56,h,russet);
  B(0,0,6.313,w,2.178,h,russet);
  for(const x of [0,w-.181]){
    B(x,.008,0,x+.181,6.56,h,russet);
    B(x,.002,4.167,x+.18,.041,6.361,bake?cream:iron);
  }
  B(.121,0,.055,w-.115,2.283,.147,almond);
  B(.176,.02,4.227,w-.174,2.177,4.36,almond);
  B(.176,.021,6.235,w-.174,2.175,6.345,tar);
  B(.128,-.105,6.366,w-.115,.184,6.519,iron);
  B(0,-.022,h-.006,w,d,h+.045,tar);
  B(.016,-.101,h+.033,w-.006,.134,h+.172,iron);
  for(const x of [.012,w-.127])B(x,.133,h+.029,x+.112,d,h+.138,almond);
  for(let i=0;i<5;i++){
    const dx=(w-.398)/5,x=.198+dx*i;
    panel(x+.042,x+dx-.007,.098,4.36,6.243,windowGlass);
    B(x,.026,4.24,x+.057,.186,6.321,metal);
    B(x,.039,4.824,x+dx,.143,4.883,metal);
    if(bake){
      B(x+.023,.183,4.936,x+dx-.014,.192,6.236,new M([0xafa6a0,0xbdbbb4,0xb5b0ac,0xb3a8a1,0xd1c9be][i],.22));
      if(i===1||i===4)vent(x+dx*.53,4.403,.085);
    }else{
      B(x+.098,.637,4.365,x+dx-.059,1.077,4.744,new M(0x785e4f));
      if(i===0)vent(x+dx*.49,4.396,.096);
      else if(i===1)letters('Estyle',x+dx*.54,.067,5.874,.967,.293,cream,0,.014);
      else if(i>1)panel(x+.132,x+dx-.144,.613,4.786,6.177,new M(i===3?0x652e34:0x625d53));
    }
  }
  B(w-.241,.013,4.244,w-.171,.167,6.38,metal);
  B(.148,-.04,4.239,w-.161,.162,4.361,metal);
  entry(l,r,depth,colour,false);
  for(const [a,b] of [[.181,l],[r,w-.181]]){
    const z=bake?.557:.372;
    B(a,.027,0,b,.447,z,russet);
    vitrine(a,b,.069,z,Math.max(1,Math.round((b-a)/1.077)),colour);
  }
  B(.05,-.311,2.843,w-.038,.094,4.198,iron);
  B(.091,-.346,2.919,w-.071,-.282,4.131,bake?porcelain:blue);
  lamp((l+r)/2,-.145,2.772,4.41,3.37,bake?0xffd1a2:0xffedce);
  for(const x of [l-.412,r+.429])pole(x,-.163,2.794,2.847,.085,daylight);
  const u=bake?1.895:3.527;
  B(u,9.625,h+.04,u+1.123,10.984,h+.153,iron);
  B(u+.085,9.677,h+.145,u+1.049,10.933,h+.593,zinc);
  for(let i=0;i<6;i++)B(u+.139,9.65,h+.2+i*.06,u+.988,9.678,h+.224+i*.06,tar);
}
function salon(w){
  shell(w,18.91,1.153,2.523,.856,false);
  sunflower(.649,-.367,3.54,.449);
  letters('Sunflower Health Beauty Centre',3.508,-.379,3.898,4.702,.198,gold,1,.023);
  letters('葵花美容養生館',3.471,-.384,3.508,4.568,.382,gold,1,.029);
  letters('435 Dundas St. W.',2.133,-.364,3.14,1.785,.134,cream);
  letters('Tel: 416 599 1688',4.593,-.364,3.14,1.899,.134,cream);
  letters('435',.66,-.018,2.602,.689,.224,cream);
  blade(.244,2.942,6.781,blue,gold,'葵花美容養生館',true);
  // White-on-violet leaflets have different sizes. Reconstruct their
  // colour fields, line breaks and floral graphics. Unreadable copy omitted.
  const lilac=new M(0xbca4b2,.17), rose=new M(0xa46778,.19),plum=new M(0x553948,.17);
  const leaf=(x,z,w,h,m)=>roundel(x,.032,z,h,m,16,w);
  panel(.225,1.086,.057,1.133,2.311,new M(0x506276,.24));
  panel(.286,.991,.041,1.814,2.061,lilac);
  for(let j=0;j<3;j++)leaf(.429+j*.149,1.631,.139,.127,j===1?white:rose);
  for(const [x,z,w,h,col] of [[3.139,1.332,.879,1.229,lilac],[4.253,1.17,.808,1.42,plum]]){
    const a=x-w/2,b=x+w/2;
    panel(a,b,.053,z,z+h,white);
    panel(a+.016,b-.016,.046,z+.023,z+h-.265,col);
    panel(a+.052,b-.059,.041,z+h-.538,z+h-.307,rose);
    for(let k=0;k<4;k++){
      const j=a+.058+k*.13;
      panel(j,j+.117,.034,z+h-.467,z+h-.372,k===2?lilac:cream);
    }
    leaf(x-.034,z+.355,.301,.216,white);
    for(let k=0;k<6;k++){
      const c=k*Math.PI/3;
      roundel(x-.035+Math.cos(c)*.141,.023,z+.356+.107*Math.sin(c),.075,k%2?rose:plum,12,.091);
    }
    roundel(x-.035,.017,z+.351,.071,gold,16);
    // The reversed PHARMACY in this pane is a reflection, not vinyl.
  }
}
function bakery(w){
  shell(w,19.01,3.965,5.231,.411,true);
  letters('大龍鳳餅家',3.082,-.382,3.748,4.394,.494,red,1,.035);
  letters('CHINESE BAKERY',3.068,-.374,3.221,3.915,.245,new M(0x482827),1,.026);
  for(const s of [-1,1])dragon(3.068+s*2.576,-.379,3.517,s);
  for(const h of [2.978,4.078])B(.148,-.361,h,w-.135,-.343,h+.019,red);
  blade(.226,3.181,5.913,porcelain,red,'大龍鳳餅家');
  const a=.094,b=w-.159;
  for(const x of [a,b]){
    rod(v(x,-1.208,2.465),v(x,.003,2.947),.027,tin);
    rod(v(x,-1.207,2.465),v(x,.009,2.385),.023,iron);
  }
  // Red fabric on a pair of folding arms, cylindrical leading edge.
  const side=X.scale(b-a),span=v(0,1.106,.412);
  const p=v(a,-1.215,2.504);
  for(const [at,axis,cross] of [[p,side,span],[p.add(v(0,0,-.016)),span,side]]){
    const q=at.add(axis),r=q.add(cross);
    // Split orientation via the two span orders for a visible underside.
    fabric(at,q,r,at.add(cross),cloth);
  }
  rod(v(a,-1.213,2.473),v(b,-1.213,2.473),.044,red);
  B(a,-1.227,2.302,b,-1.209,2.465,cloth);
  for(const z of [.676,.985,1.281]){
    B(.342,.269,z,3.795,.999,z+.052,almond);
    wares(.395,.397,z+.052,11,.293,Math.round(z*21));
  }
  for(const x of [.329,2.015,3.749])B(x,.217,.547,x+.042,.856,1.634,tin);
  B(.318,.201,1.603,3.837,.804,1.671,sash);
}
import {quad as fabric} from '../spadina-south/kit.js';

function lane(){
  const x=200.353,y=-15.359;
  pole(x,y,.129,3.374,.057,zinc);
  pole(x,y,.11,.285,.105,iron);
  block(x-.075,y-.075,x+.075,y+.075);
  for(const s of [-1,1])section(v(x-.941*s,y-.056*s),v(x+.941*s,y-.056*s),w=>{
    B(0,-.046,2.886,w,0,3.217,cream);
    B(.026,-.051,2.914,w-.026,-.045,3.192,new M(0x203e55));
    letters('Jean Lumb Lane',w*.5,-.068,3.053,w-.151,.157,white);
  });
  // Twin municipal parking notices above the lane name.
  for(const h of [3.469,3.99]){
    B(x-.154,y-.048,h,x+.154,y+.022,h+.483,white);
    section(v(x+.154,y+.047),v(x-.154,y+.047),w=>{
      roundel(.15,-.009,h+.335,.111,red,18);
      roundel(.15,-.014,h+.335,.088,white,18);
      letters('P',.15,-.022,h+.333,.092,.124,iron);
      rod(v(.075,-.028,h+.258),v(.229,-.028,h+.41),.009,red,6);
      for(let j=0;j<3;j++)B(.04,-.021,h+.062+j*.046,.25-(j%2)*.029,-.014,h+.078+j*.046,iron);
    });
  }
  pole(x,y,3.364,4.499,.033,zinc);
  // Exposed kitchen return along the lane.
  B(200.942,-36.622,.101,200.984,-17.714,1.071,brick(0x614332));
  for(const y of [-20.295,-30.601]){
    pole(201.033,y,.32,6.912,.065,zinc);
    for(const z of [.59,3.173,6.8])B(200.944,y-.086,z,201.105,y+.083,z+.044,iron);
  }
  B(200.93,-28.041,.148,200.997,-26.753,2.57,iron);
  B(200.99,-27.941,.194,201.023,-26.839,2.481,new M(0x655754,.281));
  B(201.016,-27.816,1.144,201.07,-27.566,1.199,tin);
  B(200.949,-28.153,2.551,201.277,-26.689,2.684,zinc);
  for(let i=0;i<9;i++)B(200.943,-25.789,3.1+i*.071,201.057,-24.927,3.143+i*.071,sash);
}
export function jeanLumb(idx){
  if(idx===2)return maindale();
  const [a,b,y,back,door,draw]=[
    [188.75,194.8,-17.72,-36.63,[1.153,2.523,.856],salon],
    [194.8,200.95,-17.62,-36.63,[3.965,5.231,.411],bakery],
  ][idx];
  const [l,r,d]=door;
  block(a,back,b-r,y);
  block(b-r,back,b-l,y-d);
  block(b-l,back,b,y);
  new Room(a+.19,b-.19,y,-1,.15).furnish(idx?'cafe':'spa');
  if(idx===1)lane();
  section(v(b,y),v(a,y),draw);
}

function scroll(x,y,z,w,h,s,m) {
  let a;
  for(let j=0;j<=16;j++){
    const theta=j*.493,scale=1-j*.051;
    const b=v(x+s*w*Math.cos(theta)*scale,y,z+h*Math.sin(theta)*scale);
    if(j)rod(a,b,.009,m,5);
    a=b;
  }
}
function dragon(x,y,z,s){
  // A pair of slender coiled dragons flank the lettering. Use a curved
  // centre line, separate tail, spine, crest, claws and whiskers.
  const c=new M(0x973426,.243);
  const p=(t,d=0)=>v(x+s*(.211*Math.sin(t*8.331-.717)+d),y-.017,z+.428-t*.834);
  for(let i=0;i<30;i++){
    const t=i/30,k=(i+1)/30;
    rod(p(t),p(k),.036-.021*t,c,6);
    rod(p(t,.044),p(k,.044),.009,red,5);
    if(i%2===0)rod(p(t,.032),p(k,.073),.012,c,5);
    if(i===7||i===17||i===23){
      const w=p(t,-.072);
      rod(p(t),w,.015,c,6);
      for(const a of [-.041,0,.041])rod(w,w.add(v(-s*.064,0,a)),.009,c,5);
    }
  }
  roundel(x-s*.148,y-.049,z+.387,.063,c,10,.089);
  roundel(x-s*.184,y-.054,z+.411,.013,porcelain,8);
  for(const h of [.392,.453])scroll(x-s*.055,y-.049,z+h,.134,.063,s,red);
  scroll(x+s*.027,y-.052,z-.386,.185,.096,-s,c);
}

