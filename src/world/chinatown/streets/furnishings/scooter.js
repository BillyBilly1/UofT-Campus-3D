// Parked single-track vehicle. No rider, personal items or simulated joint.
import { M, block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../../simulation/chinatown/coordinates.js';
import { B, quad, rod } from '../../core/geometry.js';
import { section } from '../../buildings/china-blocks.js';

const trim=new M(0x242329,.36), lacquer=new M(0x302d30,.52);
const rubber=new M(0x19181b,.132), steel=new M(0x847f7c,.6);
const stop=new M(0xb72721,.29), clear=new M(0xb7c1c5,.67);
const orange=new M(0xda461e,.264), enamel=new M(0xed6528,.26);

function wheel(x) {
  const hub=new V(x,0,.219);
  const point=(i,s,r)=>hub.add(new V(Math.cos(i*Math.PI/10)*r,s,Math.sin(i*Math.PI/10)*r));
  // A rounded ring section gives the tyres their contact patch and
  // keeps the brake discs distinguishable from the rubber.
  const rim=[[-.047,.154],[-.061,.181],[-.038,.219],[.031,.219],
    [.062,.185],[.047,.154],[.032,.145],[-.03,.145],[-.047,.154]];
  for(let i=0;i<20;i++) {
    for(let j=0;j<8;j++){
      const a=point(i,...rim[j]),b=point(i,...rim[j+1]);
      quad(a,b,point(i+1,...rim[j+1]),point(i+1,...rim[j]),j>=5?steel:rubber);
    }
    if(!(i%2)) rod(hub,point(i,.013,.149),.007,steel,5);
    if(i<10) {
      const f=(j,s)=>point(j,s*.077,.265);
      quad(f(i,1),f(i+1,1),f(i+1,-1),f(i,-1),lacquer);
    }
  }
  const at=d=>hub.add(Y.scale(d));
  rod(at(-.085),at(.085),.052,steel,10);
  rod(at(-.042),at(-.029),.084,trim,10);
  rod(at(.036),at(.062),.077,trim,10);
}

function fairing(sections,m) {
  const at=(i,j)=>{
    const [x,z,d,h]=sections[i];
    const a=j*Math.PI/5;
    return new V(x,d*Math.cos(a),z+h*Math.sin(a));
  };
  for(let i=0;i<sections.length-1;i++)for(let j=0;j<10;j++)
    quad(at(i,j),at(i,j+1),at(i+1,j+1),at(i+1,j),m);
}

function scooter() {
  wheel(-.572);
  wheel(.571);
  for(const s of [-1,1]){
    const y=s*.068;
    rod(new V(-.568,y,.219),new V(-.132,y,.436),.031,trim,8);
    rod(new V(-.574,y,.224),new V(-.326,y,.659),.028,steel,8);
    rod(new V(.571,y,.219),new V(.384,y,.887),.026,steel,8);
    rod(new V(.494,y,.517),new V(.4,y,.823),.041,trim,8);
    rod(new V(-.148,-.025,.298),new V(-.211,s*.217,.019),.014,trim,6);
    rod(new V(.322,0,1.044),new V(.287,s*.311,1.104),.021,steel,7);
    rod(new V(.287,s*.248,1.083),new V(.26,s*.387,1.099),.03,trim,8);
    rod(new V(.293,s*.205,1.092),new V(.329,s*.281,1.259),.009,trim,6);
    rod(new V(.338,s*.289,1.28),new V(.298,s*.289,1.28),.061,trim,9);
    rod(new V(.308,s*.289,1.28),new V(.293,s*.289,1.28),.054,clear,9);
  }
  fairing([[-.686,.617,0,0],[-.57,.577,.158,.163],[-.359,.528,.202,.212],
    [-.169,.49,.179,.231],[.034,.31,.14,.068],[.242,.327,.139,.092],
    [.334,.576,.148,.223],[.413,.816,.171,.161],[.535,.796,0,0]],lacquer);
  B(-.004,-.165,.336,.329,.165,.376,rubber);
  rod(new V(.382,0,.829),new V(.321,0,1.053),.037,trim,9);
  rod(new V(.292,0,1.043),new V(.436,0,1.039),.088,lacquer,10);
  rod(new V(.423,0,1.039),new V(.452,0,1.039),.078,clear,10);
  fairing([[-.677,.729,0,0],[-.571,.74,.181,.086],[-.291,.724,.198,.071],
    [-.069,.689,.143,.066],[.009,.666,0,0]],rubber);
  B(-.684,-.099,.612,-.651,.099,.696,stop);
  B(-.693,-.085,.512,-.671,.085,.602,clear);
  rod(new V(-.63,-.178,.319),new V(-.241,-.153,.319),.047,steel,10);
  rod(new V(-.644,-.179,.319),new V(-.628,-.178,.319),.039,trim,10);

  // Strapped, empty, high visibility cargo box with wraparound piping.
  B(-.906,-.233,.799,-.412,.233,.849,trim);
  B(-.887,-.224,.844,-.429,.224,1.154,orange);
  B(-.899,-.23,1.113,-.424,.23,1.177,trim);
  B(-.895,-.229,1.168,-.429,.229,1.208,enamel);
  for(const s of [-1,1]){
    const y=.209*s;
    rod(new V(-.48,s*.129,.65),new V(-.843,y,.811),.013,steel,5);
    B(-.887,y-.019,.972,-.427,y+.019,.994,clear);
    B(-.893,y-.013,.857,-.883,y+.013,1.126,trim);
    B(-.891,s*.174-.031,.872,-.889,s*.174+.031,.944,enamel);
  }
  B(-.891,-.182,.994,-.887,.181,1.069,clear);
  for(let j=0;j<4;j++)
    B(-.896,-.153+j*.086,.992,-.892,-.107+j*.086,1.064,orange);
}

export function parkedScooter() {
  const p=new V(63.19,6.893,.156),axis=new V(.267,.964).unit();
  section(p,p.add(axis),scooter);
  for (const [q,w] of [[-.661,.219],[-.247,.168],[.169,.123],[.535,.077]]){
    const u=p.add(axis.scale(q));
    block(u.x-w,u.y-.202,u.x+w,u.y+.202);
  }
}
