import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { gb, pitch, deck, glassLine, apron, flight, platforms } from '../../../../simulation/campus/galbraith.js';
import { objects } from '../../../../simulation/campus/trail-grade.js';
import { B, face, rod, quad, pole } from '../../core/geometry.js';
import { emitter, place, Dice } from '../design.js';
import { glazing } from '../interiors.js';
import { panel } from '../circle-west-masonry.js';
import { sign } from '../robarts/huron-detail.js';

const sand=new M(0xc9b89c,.0212), buff=new M(0xb79972,.0215);
const red=new M(0x862e20,.283);
const frame=new M(0xaca9a1,.47), seal=new M(0x353532,.315);
const dark=new M(0x212022,.21), pull=new M(0xd4cebb,.54);
const ash=new M(0x827e72,.0214), cream=new M(0xf3ead6,.32);
const glow=new M(0xffe6b5,1.69), pane=glazing(), oak=new M(0x6b462f,.0218);
const granite=new M(0x464345,.0212), graniteEdge=new M(0x252525,.293);
const portal=2*pitch-.26;
function pair(x,y,z,w) {
  for(const s of [-1,1]) {
    const a=x+s*.014,b=x+s*(w-.038);
    panel(Math.min(a,b),Math.max(a,b),y,z+.151,z+2.219,pane);
    for(const t of [a,b])B(t-.026,y-.047,z,t+.026,y+.043,z+2.244,frame);
    B(a,y-.052,z,b,y+.049,z+.177,frame);
    B(a,y-.063,z+.895,b,y+.042,z+1.139,seal);
    B(a,y-.08,z+1.008,b,y-.059,z+1.026,dark);
    B(a,y-.052,z+2.19,b,y+.047,z+2.244,frame);
    for(const h of [.931,1.112])
      B(a+s*.078-.014,y-.139,z+h-.013,a+s*.078+.014,y-.045,z+h+.013,pull);
    B(a+s*.078-.014,y-.163,z+.918,a+s*.078+.014,y-.134,z+1.129,pull);
    for(const h of [.251,1.097,2.019]) {
      pole(b,y-.054,z+h,z+h+.126,.018,seal,7);
      B(b-.036,y-.058,z+h+.042,b+.036,y-.036,z+h+.092,pull);
    }
  }
  B(x-w,y-.139,z-.021,x+w,y+.193,z+.017,frame);
}
function curtain(d,rear) {
  const w=1.056, edge=3*w;
  for(const j of [-1,0,1])pair(j*2*w,d,deck,w);
  for(const s of [-1,1]) {
    panel(Math.min(edge*s,portal*s),Math.max(edge*s,portal*s),d,deck,4.611,pane);
    for(let j=0;j<=3;j++) {
      const u=s*(edge+(portal-edge)*j/3);
      B(u-.044,d-.084,deck,u+.044,d+.062,4.617,frame);
      panel(u-.017,u+.017,d-.086,deck,4.611,seal);
    }
    B(edge*s,d-.061,deck+1.01,portal*s,d+.072,deck+1.072,frame);
    B(edge*s,d-.048,deck+.106,portal*s,d+.082,deck+.194,frame);
  }
  const fascia=rear?edge:portal;
  B(-fascia,d-.087,deck+2.238,fascia,d+.068,deck+2.678,dark);
  B(-portal,d-.093,deck+2.658,portal,d+.055,deck+2.717,frame);
  B(-portal,d-.094,deck+2.216,portal,d+.065,deck+2.266,frame);
  panel(-edge,edge,d,deck+2.717,4.617,pane);
  for(const x of [-w,w])B(x-.051,d-.095,deck,x+.051,d+.083,4.633,frame);
  if(!rear) {
    // The name is split across two recessed panels on the street side.
    for (const x of [-edge,-w,0,w,edge]) B(x-.027,d-.118,deck+2.241,x+.027,d-.086,deck+2.702,frame);
    B(-edge,d-.144,deck+2.268,edge,d-.121,deck+2.652,dark);
    B(-.031,d-.158,deck+2.234,.031,d-.116,deck+2.679,frame);
    sign('GALBRAITH',-1.002,d-.15,deck+2.373,1.623,.161,cream);
    sign('BUILDING',.923,d-.15,deck+2.373,1.426,.161,cream);
  }
}
function lobby(d) {
  const rear=d+2.529;
  curtain(d,false);
  curtain(rear,true);
  B(-portal,d,deck-.227,portal,12.313,deck-.006,sand);
  B(-portal,d,4.613,portal,12.33,4.742,ash);
  B(-portal,12.216,deck,portal,12.417,4.63,new M(0x665751,-1.243));
  for(const s of [-1,1]) {
    B(s*portal,d-.117,deck,s*(portal+.1),12.28,4.621,oak);
    B(s*3.74,d+.05,deck+.17,s*3.802,rear,2.969,pane);
    for(const y of [d+.007,rear-.024])B(s*3.685,y,deck,s*3.832,y+.082,4.629,seal);
    B(s*3.727,d+.027,deck+1.012,s*3.784,rear,deck+1.068,frame);
    for(const x of [1.71,4.626,7.056]) {
      B(x*s-.082,d+.27,4.53,x*s+.082,11.88,4.62,glow);
      B(x*s-.168,d+.22,4.555,x*s+.168,11.92,4.592,frame);
    }
    // Concrete lobby piers, stained wood bench and directory.
    for(const y of [8.384,10.983]) {
      B(4.109*s,y,deck,4.59*s,y+.479,4.616,sand);
      B(4.014*s,y-.099,deck,4.689*s,y+.573,deck+.122,seal);
    }
    B(4.693*s,8.744,deck+.422,7.096*s,9.347,deck+.554,oak);
    for(const x of [4.94,6.892])B(x*s,8.849,deck,(x+.061)*s,9.261,deck+.467,seal);
    B(4.69*s,9.288,deck+.538,7.092*s,9.399,deck+.99,oak);
    B(1.523*s,12.056,deck+.698,3.741*s,12.211,deck+2.418,seal);
    for(let i=0;i<7;i++)B(1.714*s,12.036,deck+.9+i*.192,3.47*s,12.067,deck+.954+i*.192,sand);
  }
  emitter(new V(0,8.455,3.915),7.53,13.11,0xffdfb3);
}
// Bent metal numerals pinned to the pale stone. The sides are dark,
// with a thin brushed face. Local d is negative towards St George.
function streetNumber(x) {
  const silver=new M(0xe3e3d8,.562);
  const three=[[0,1],[.7,1],[.98,.88],[.98,.67],[.79,.55],[.45,.51],[.79,.49],[1,.35],[.98,.14],[.73,.02],[.21,0],[0,.12]];
  const five=[[1,1],[.09,1],[.035,.56],[.65,.58],[.96,.46],[1,.19],[.77,.035],[.21,0],[0,.107]];
  for(const [offset,path] of [[-.162,three],[.026,five]]){
    for(let i=1;i<path.length;i++){
      const [a,b]=path[i-1],[c,d]=path[i];
      const X=x+offset+.132*a,Z=2.912+.223*b,dx=.132*(c-a),dz=.223*(d-b);
      const k=.014/Math.hypot(dx,dz);
      const point=(t,s,y)=>new V(X+t*dx-s*dz*k,y,Z+t*dz+s*dx*k);
      for(const s of [-1,1])quad(point(0,s,-.198),point(1,s,-.198),point(1,s,-.241),point(0,s,-.241),seal);
      quad(point(0,-1,-.242),point(1,-1,-.242),point(1,1,-.242),point(0,1,-.242),silver);
    }
  }
}
export function westEntrance() {
  const d=glassLine;
  lobby(d);
  // Four open bays in front of the recessed curtain, one black seat
  // between the outer columns and the original bronze relief at left.
  B(-portal,0,-.08,portal,d,deck,ash);
  B(-portal,0,4.62,portal,d,4.81,sand);
  for(const s of [-1,1]) {
    B(portal*s,0,-.113,(portal+.19)*s,d+.178,4.788,buff);
    B(s*portal,0,deck,s*(portal-.066),d,deck+.14,sand);
    streetNumber(s*pitch);
    B(s*pitch-.142,-.211,1.677,s*pitch+.141,-.206,1.892,seal);
    B(s*pitch-.118,-.213,1.711,s*pitch+.116,-.212,1.867,frame);
  }
  B(-portal+.01,.622,2.856,-portal+.079,3.783,3.396,new M(0x6e3824,.344));
  for(let j=0;j<36;j++) {
    const y=.719+.082*j;
    rod(new V(-portal+.081,y,2.918+.058*Math.sin(j)),new V(-portal+.096,y+.073,3.31+.043*Math.cos(j)),.036,new M(j%3===0?0x7b422c:0x8c5742,.364),5);
  }
  for(let j=-2;j<=2;j++) {
    const x=pitch*j;
    if(j>-2&&j<2) {
      B(x-.272,-.199,-.043,x+.272,.33,4.811,sand);
      B(x-.287,-.212,deck-.12,x+.284,.344,deck+.3,new M(0xb29f87,.0212));
      for(let i=1;i<4;i++)panel(x-.268,x+.268,-.201,deck+i-.005,deck+i+.008,ash);
    }
    if(j===2)break;
    const a=x+.273,b=x+pitch-.273;
    B(a,-.122,4.055,b,.041,4.773,seal);
    for(let i=0;i<4;i++) {
      const u=a+(b-a)*i/4;
      panel(u+.014,u+(b-a)/4-.014,-.124,4.087,4.702,new M(0x45413e,.319));
    }
    B(a,-.156,4.734,b,.154,4.913,sand);
    B(a,-.079,4.072,b,d,4.628,ash);
    for(const t of [a+.187,b-.187])B(t-.058,-.043,4.011,t+.058,d,4.086,cream);
    const c=(a+b)/2;
    B(c-.216,1.477,3.999,c+.216,1.932,4.084,dark);
    B(c-.147,1.564,3.983,c+.147,1.851,4.003,glow);
    emitter(new V(c,1.676,3.882),5.252,5.243,0xffe2b2);
  }
  for(let i=0;i<8;i++) {
    const a=-4.087+i*1.022;
    B(a,.521,deck,a+1.013,1.154,deck+.421,graniteEdge);
    B(a,.475,deck+.416,a+1.014,1.199,deck+.506,granite);
  }
  for(let j=0;j<13;j++)B(-7.52+j*1.239,.011,deck,-7.511+j*1.239,d,deck+.004,granite);
}
export function courtEntry(x,r,side) {
  B(x-r,-.101,.114,x+r,.281,.183,ash);
  for(const s of [-1,1])B(x+r*s,-.104,.181,x+(r+.061)*s,.341,3.661,seal);
  pair(x,.032,.184,r);
  panel(x-r,x+r,.031,2.421,3.662,pane);
  B(x-r,-.056,2.389,x+r,.08,2.491,seal);
  B(x-.035,-.027,2.469,x+.035,.079,3.659,frame);
  B(x-r-.143,-.326,3.649,x+r+.143,.131,3.786,frame);
  B(x-.398,-.221,3.617,x+.394,-.06,3.664,glow);
  B(x-r,.26,.101,x+r,2.902,.182,ash);
  for(const s of [-1,1])B(x+r*s,.241,.178,x+(r+.063)*s,2.8,3.659,buff);
  B(x-r,2.787,.161,x+r,2.895,3.687,new M(0x857059,-1.243));
  B(x-r,.221,3.577,x+r,2.808,3.661,ash);
  for(const s of [-1,1])B(x+s*r*.926,2.623,.173,x+s*r*.99,2.799,2.612,dark);
  B(x-r,2.671,2.575,x+r,2.767,2.673,seal);
  if(side==='north')emitter(new V(x,-.48,3.472),4.1,3.27,0xffdfb4);
}

function slab(a,b,l,r,z) {
  B(a,l,-.033,b,r,z-.048,graniteEdge);
  B(a,l,z-.049,b,r,z,granite);
  const n=Math.ceil((r-l)/1.284);
  for(let i=1;i<n;i++) {
    const y=l+(r-l)*i/n;
    B(a,y-.006,z-.004,b,y+.006,z+.003,graniteEdge);
  }
}
function terrace() {
  slab(-8.52,8.52,-13.6,-11.73,apron);
  slab(-4.26,8.52,-11.73,-11.03,apron);
  slab(.26,8.52,-11.03,-10.39,apron);
  // The north approach is a single continuous incline. No hidden
  // collision steps or phantom handrails across this accessible route.
  const lo=-8.52,hi=-4.26;
  for(let i=0;i<11;i++) {
    const d=j=>-11.73+11.73*j/11,h=j=>apron+(deck-apron)*j/11;
    const p=(x,k)=>new V(x,d(k),h(k));
    quad(p(lo,i),p(hi,i),p(hi,i+1),p(lo,i+1),i%2?granite:new M(0x474548,.0212));
    for(const x of [lo,hi])quad(p(x,i),p(x,i+1),new V(x,d(i+1),.081),new V(x,d(i),.081),graniteEdge);
    rod(p(lo,i),p(hi,i),.005,seal,4);
  }
  for(const [i,l] of flight.entries()) {
    const z=apron+(i+1)*(deck-apron)/4;
    slab(4.26,8.52,l,flight[i+1]??0,z);
    for(let j=0;j<36;j++)for(let k=0;k<3;k++)pole(4.384+j*.113,l+.13+k*.069,z,z+.009,.019,pull,6);
  }
  for(const [a,b,l,r,z] of platforms) {
    slab(a,b,l,r,z);
    for(let i=0;i<9;i++)pole(a+.161+i*(b-a-.322)/8,l+.078,z-.002,z+.012,.012,frame,7);
  }
}
// Four beds frame the stepped black granite. In summer their broad
// leaves overlap at the rim, with finer blades and pale seed heads
// behind the first row. Use a private seed for this court.
function plantBed(dice,a,b,d,y) {
  const leaves=[0x304c27,0x42612f,0x536e34,0x6e883a,0x75913e,0x516d29].map(c=>new M(c,.303));
  const russet=new M(0x7e4832,.276),reed=new M(0x7f8a43,.21),seed=new M(0xc5a26b,.32);
  const nx=Math.ceil((b-a)/.37),ny=Math.ceil((y-d)/.37);
  for(let row=0;row<ny;row++)for(let col=0;col<nx;col++){
    const x=a+(col+dice.sample(.27,.73))*(b-a)/nx;
    const t=d+(row+dice.sample(.27,.73))*(y-d)/ny;
    if(Math.hypot(x+11.33,t+7.5)<.38)continue;
    const h=dice.sample(.36,.55)+.055*Math.sin(x*2+t);
    const phase=dice.sample(0,6.283);
    for(let i=0;i<9;i++){
      const theta=phase+i*2.4,c=Math.cos(theta),s=Math.sin(theta);
      const r=dice.sample(.172,.298),w=dice.sample(.042,.081);
      const z=.272+h*(.78+.026*i);
      const p=(q,l,k)=>new V(x+c*q-s*l,t+s*q+c*l,k);
      const m= row<2 && i%6===0 ? russet:leaves[(col+row+i)%leaves.length];
      const root=p(.39*r,0,z-.091),mid=p(.72*r,0,z+.018),tip=p(r,0,z-.024);
      quad(p(-.007,0,.263),p(.008,.008,.265),p(.39*r,.011,z-.096),root,leaves[0]);
      for(const side of [-1,1]){
        const edge=p(.67*r,w*side,z-.026);
        quad(root,p(.53*r,w*.63*side,z-.056),edge,mid,m);
        quad(mid,edge,p(.87*r,w*.56*side,z-.032),tip,m);
      }
    }
    if((row+3*col)%7===0){
      for(let i=0;i<4;i++){
        const r=phase+i*1.64,dx=.144*Math.cos(r),dy=.144*Math.sin(r);
        const top=new V(x+dx,t+dy,.46+h+dice.sample(0,.15));
        rod(new V(x,t,.268),top,.004,reed,4);
        rod(top,new V(top.x+dx*.21,top.y+dy*.21,top.z+.094),.016,seed,5,.006);
      }
    }
  }
}
function garden() {
  const dice=new Dice(35428);
  for(const [a,b,d,y] of [[-15.6,-8.78,-11.8,-.57],[8.77,12.36,-11.59,-.81],[13.01,17.66,-12.1,-5.39],[18.04,23.71,-6.68,-1.381]]) {
    B(a,d,.091,b,y,.249,sand);
    B(a+.133,d+.133,.244,b-.133,y-.133,.271,new M(0x4a3930,.0217));
    plantBed(dice,a,b,d,y);
  }
  // Folded painted steel, the two unequal stems and sloping web.
  B(17.65,-11.04,.038,23.49,-7.47,.364,sand);
  for(const x of [18.72,22.48]) {
    B(x-.069,-10.168,.362,x+.069,-8.869,2.493,red);
    B(x-.127,-9.623,.364,x+.112,-9.506,2.743,red);
    B(x-.161,-9.79,.364,x+.142,-9.391,.419,seal);
  }
  B(18.66,-9.616,1.117,22.56,-9.462,1.499,red);
  const s=(x,y,h)=>new V(x,y,h);
  for(const d of [0,.084])quad(s(19.193,-10.83,.415+d),s(21.886,-10.83,.415+d),s(21.886,-8.08,2.815+d),s(19.193,-8.08,2.815+d),red);
  for(const x of [19.193,21.886])quad(s(x,-10.83,.415),s(x,-10.83,.499),s(x,-8.08,2.899),s(x,-8.08,2.815),red);
  for(const x of [8.486,9.665])B(x-.032,-12.969,.1,x+.032,-12.872,2.33,seal);
  B(8.521,-12.951,.807,9.63,-12.883,2.363,cream);
  for(const z of [1.091,2.044])B(8.529,-12.966,z,9.628,-12.951,z+.04,seal);
  sign('UNIVERSITY OF TORONTO',9.075,-12.965,2.159,.967,.071,seal);
  sign('GALBRAITH BUILDING',9.075,-12.968,1.663,.986,.098,seal);
  sign('35 ST GEORGE',9.075,-12.966,.897,.711,.083,seal);
}
export function plaza() {
  // The old tree and shrub at the two walking approaches predate the
  // granite plinth. Retain both in the planted beds and leave the doors clear.
  for(const o of objects) {
    if(o.tag===1&&Math.hypot(o.x-482.79,o.y+264.77)<.024)Object.assign(o,{x:482.4,y:-249.32,z:.257});
    if(o.tag===5&&Math.hypot(o.x-476.95,o.y+257.91)<.024)Object.assign(o,{x:477.61,y:-255.25,z:.247});
    if(o.tag===1&&Math.hypot(o.x-485.28,o.y+281.65)<.024)Object.assign(o,{x:485.28,y:-284.2,z:.274});
  }
  place(new V(gb.x,gb.y),new V(gb.c,gb.s),()=>{terrace();garden()});
}
