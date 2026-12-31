// #164, 150, 248 and 251 s. Split doors, three openings, continuous
// dark bands and a flush top. Keep the bins on the narrow kerb strip.
import { M, group, block } from '../../../../engine/geometry/context.js';
import { V, RandomStream } from '../../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../../simulation/chinatown/coordinates.js';
import { B, face, quad, pole, rod } from '../../core/geometry.js';
import { inscription } from '../../buildings/dundas-inscriptions.js';
import { section } from '../../buildings/china-blocks.js';

const cabinet=new M(0x797974,.36);
const grey=new M(0x898a86,.42);
const zinc=new M(0xa6a6a1,.57);
const charcoal=new M(0x393a3e,.324);
const gap=new M(0x232328,.18);
const white=new M(0xc8c7c0,.189);
const pi=Math.PI;

function inlet(u,z,w,h) {
  const point=(j,round,y)=>{
    const a=j*pi/12,c=Math.cos(a),s=Math.sin(a);
    const x=round ? c*(w-.03*3.2*Math.abs(s)) : c*w/Math.max(Math.abs(c),Math.abs(s));
    const t=round ? s*h/Math.max(.825,Math.abs(s)) : s*h/Math.max(Math.abs(c),Math.abs(s));
    return new V(u+x*.5,y,z+t*.5);
  };
  // The top and sides of the opening are recessed. The black finish
  // changes at the back to keep the opening visibly deep at grazing view.
  for(let j=0;j<24;j++){
    const a=point(j,true,-.307),b=point(j+1,true,-.307);
    const c=point(j,true,-.193),d=point(j+1,true,-.193);
    quad(point(j,false,-.309),point(j+1,false,-.309),b,a,cabinet);
    quad(a,b,d,c,j%12>6?gap:charcoal);
    quad(new V(u,-.193,z),c,d,d,gap);
  }
}

function division(u,z,metal) {
  B(u-.009,-.308,z,u+.009,-.273,z+.137,metal);
  B(u-.023,-.333,z+.041,u+.022,-.306,z+.083,charcoal);
  rod(new V(u,-.334,z+.062),new V(u,-.341,z+.062),.009,zinc,6);
}

function recycle(u,z) {
  const center=new V(u,-.322,z);
  function rotate(x,y,a) {
    const c=Math.cos(a),s=Math.sin(a);
    return center.add(new V(x*c-y*s,0,x*s+y*c));
  }
  for(let i=0;i<3;i++){
    const at=(x,y)=>rotate(x,y,i*2*pi/3);
    quad(at(-.03,-.026),at(.012,-.026),at(.012,-.014),at(-.024,-.014),white);
    quad(at(.007,-.034),at(.032,-.021),at(.007,-.005),at(.007,-.005),white);
  }
}

function station(x,y,w,s) {
  section(new V(x,y,.14),new V(x-s,y,.14),()=>{
    const r=w*.5, pitch=w/3;
    B(-r+.051,-.251,-.025,r-.051,.251,.062,charcoal);
    B(-r+.027,-.278,.056,r-.027,.278,.847,gap);
    B(-r+.016,-.189,.83,r-.016,.294,1.229,gap);
    for(const side of [-1,1]) {
      const u=r*side;
      B(u-side*.011,-.288,.051,u+side*.006,.298,1.231,grey);
      B(u,-.298,.636,u+side*.012,.293,.792,charcoal);
      section(new V(u+.015*side,0,.674),new V(u+.015*side,side,.674),()=>{
        inscription('LITTER',-.149,-.011,.002,.34,.077,white);
      });
    }
    B(-r-.012,-.322,1.213,r+.012,.313,1.239,zinc);
    B(-r,-.312,1.157,r,.308,1.216,cabinet);
    B(-r,-.301,.814,r,.286,.917,cabinet);
    B(-r,-.294,.788,r,-.277,.879,charcoal);
    B(-r,-.298,.638,r,-.277,.785,charcoal);
    for(const side of [-1,1]){
      const a=side===1?.009:-r+.012,b=side===1?r-.012:-.009;
      B(a,-.296,.071,b,-.272,.618,cabinet);
      B(a,-.299,.632,b,-.287,.761,charcoal);
      B(a,-.304,.774,b,-.284,.819,cabinet);
      for(let j=0;j<3;j++)B(side*(r-.019),-.311,.073+.234*j,side*r,-.288,.106+.234*j,grey);
    }
    division(-.008,.636,grey);
    for(let j=-1;j<=1;j++) {
      const u=j*pitch;
      inlet(u,1.038,pitch-.068,.252);
      for(const sign of [-1,1])
        B(u+sign*(pitch-.069)*.5,-.313,.913,u+sign*pitch*.5,-.172,1.163,cabinet);
      inscription(j===0?'LITTER':'RECYCLING',u-.096,-.316,.847,.202,.031,white);
      if(j!==0)recycle(u,.701);
      else for(let i=-1;i<=1;i++)face(new V(u-.164+i*.028,-.321,.669),X.scale(.014),Z.scale(.052),white);
    }
  });
  block(x-w*.5,y-.297,x+w*.5,y+.297);

  // Worn pavement at the inner side of the bins. Each fleck has an
  // independent deterministic seed and sits on the sidewalk, not a decal.
  const random=new RandomStream(Math.floor(x*711));
  for(let j=0;j<46;j++){
    const a=x+(random.fraction()-.5)*w;
    const b=y+s*(.352+.376*random.fraction()**2);
    const d=.007+random.fraction()*.013;
    const m=new M([0x7a7065,0x978b7e,0x817267,0x544d49][j%4],.0214);
    const p=new V(a,b,.15);
    quad(p.add(new V(-d,0)),p.add(new V(d*.8,-d*.5)),p.add(new V(d,d)),p.add(new V(-d*.6,d*.8)),m);
  }
}

function servicePlate() {
  const rim=new M(0x77645a,.348), iron=new M(0x6f584d,.303);
  const x=175.334,y=1.968;
  B(x-.923,y-.292,.132,x+.923,y+.292,.148,charcoal);
  for(const s of [-1,1]){
    const u=x+s*.457;
    face(new V(u-.444,y-.278,.151),X.scale(.89),Y.scale(.552),rim);
    for(let i=0;i<11;i++)for(let j=0;j<5;j++){
      const a=u-.384+i*.077,b=y-.204+j*.099;
      const p=new V(a,b,.153);
      face(p,new V(.043,s*.033,0),new V(-s*.011,.012,0),iron);
      face(p.add(X.scale(.037)),new V(.032,s*.024,0),new V(-s*.011,.012,0),cabinet);
    }
    pole(u,y,.153,.156,.133,charcoal,12);
    pole(u,y,.155,.157,.101,rim,12);
    const rand=new RandomStream(161155+s);
    for(let i=0;i<33;i++){
      const a=i*pi/16;
      const p=new V(u+Math.cos(a)*.192,y+.152*Math.sin(a),.159);
      face(p,X.scale(.029+rand.fraction()*.031),Y.scale(.014),new M(0xbe7850,.219));
    }
  }
}

export function sidewalkDetails() {
  group('Dundas / kerbside sorting stations and utility access');
  for(const x of [31.6,42.8])station(x,1.58,1.341,1);
  for(const x of [101.1,124.6])station(x,-12.64,1.212,-1);
  station(177.832,1.793,1.513,1);
  station(52.829,-12.786,1.496,-1);
  servicePlate();
}
