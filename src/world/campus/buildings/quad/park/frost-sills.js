// Frost South. In the frontal elevation the door is on the axis of one
// window. The four stone lobby columns align with the joints between the
// windows. The polished flanks use narrow, almost full-height openings.
import { M,B,v,quad,segment,plate,letters,rod,metal,zinc,aluminium,light,bronze,emitter } from '../../park-east/common.js';
import { frostFlight,landing } from '../../../../../simulation/campus/civic-stairs.js';
import { block } from '../../../../../engine/geometry/context.js';

export const stone=new M(0xbeb3a6,.0216),ivory=new M(0xd2c7b9,.0216),
  granite=new M(0x4a3d37,.0216),ashlar=new M(0xb6a797,.0216),
  bronzeTrim=new M(0x4a4543,.39),green=new M(0x487478,.39),frame=new M(0x677175,.42),
  face=new M(0xc9bfb5,.0216),shadow=new M(0x695d55,.32),low=4.84,top=29.51;
const blind=new M(0xbab8af,.335),fold=new M(0x969790,.34),shade=new M(0x605c54,.37931),
  bay=new M(0x718390,-7),visor=new M(0x727e83,.391),panes=new M(0x78888b,-6),
  tint=new M(0x798287,-6),room=new M(0x44474c,.37926),
  wall=new M(0x675648,.37931),seal=new M(0x373631,.38),wood=new M(0x896445,.0218),
  notice=new M(0xede9df,.337),stop=new M(0x973732,.31),bright=new M(0xffecd3,1.46);

function shadeDepth(i,j){
  // Open, part-dropped and shut blinds follow the front photograph.
  // Outer columns beyond that frame use the fully extended west view.
  if(i<9||i>31)return .839;
  if([[15,22,25,26,27],[11,15,18,23,26],[10,11,14,16,19,20,24,26,28],
    [12,13,14,16,18,20,21,24,27],[11,13,14,17,23,24,27],[11,13,14,15,17,18,23,28,29]][j].includes(i))
    return .912;
  if(i===20&&j===1)return .433;
  if(i===26&&j===5)return .384;
  return .147;
}
function office(f,i,j,rear) {
  const z=low+4.04*j,h=z+4.04,w=f.width;
  const a=rear?.314:.303,b=w-a,c=w/2,l=z+(j===0?.861:.43),t=h-.343,d=rear?-.344:-.48;
  const r=rear?1.65:1.928;
  f.panel(0,w,z,l,.004,stone);
  f.panel(0,w,t,h,.004,ivory);
  f.panel(0,a,l,t,.004,face);
  f.panel(b,w,l,t,.004,face);
  f.panel(0,.016,z,h,.019,shadow);
  if(!rear) {
    // The continuous narrow shadow joint is interrupted only at the
    // concrete sill. There are no masonry lintels across the muntin.
    f.ledge(-.014,.031,z,h,-.041,.051,ivory);
    f.panel(.035,.054,z,h,.018,ashlar);
  }
  for(const u of [a,b]) {
    quad(f.at(u,l,.006),f.at(u,l,-r),f.at(u,t,-r),f.at(u,t,.006),ashlar);
    f.panel(u===b?u-.033:u,u===b?u:u+.033,l,t,d+.066,frame);
    f.panel(u===b?u-.072:u,u===b?u:u+.072,l,t,d+.041,seal);
    for(const v of [l+.644,l+1.381,l+2.126])
      quad(f.at(u+(u===b?-.009:.009),v,.002),f.at(u+(u===b?-.009:.009),v,d),
        f.at(u+(u===b?-.009:.009),v+.019,d),f.at(u+(u===b?-.009:.009),v+.019,.002),shadow);
  }
  quad(f.at(a,l,.003),f.at(b,l,.003),f.at(b,l,-r),f.at(a,l,-r),visor);
  quad(f.at(a,t,.006),f.at(b,t,.006),f.at(b,t,-r),f.at(a,t,-r),shadow);
  f.panel(a,b,l,t,-r,rear?room:shade);
  f.panel(a,b,l,t,d,bay);
  f.panel(a,b,l+.039,l+.124,d+.059,frame);
  f.panel(a,b,t-.105,t-.046,d+.052,frame);
  f.ledge(a-.036,b+.037,l-.084,l+.014,d-.117,.065,visor);
  if(rear) {
    f.ledge(c-.033,c+.033,l,t,d-.046,d+.084,frame);
    f.panel(a,b,t-.703,t-.621,d+.073,aluminium);
    f.panel(a+.117,b-.133,l+.15,l+.567,-1.407,blind);
    return;
  }
  const fraction=shadeDepth(i,j),at=t-.056-(t-l-.218)*fraction;
  f.panel(a+.069,b-.071,at,t-.068,d-.12,blind);
  f.panel(a+.073,b-.075,at,at+.043,d-.09,frame);
  f.panel(a+.106,b-.104,l+.134,l+.247,d-.257,bronzeTrim);
  if(fraction>.301) {
    const n=Math.round((t-at)/.116);
    for(let k=1;k<n;k++){
      const y=at+k*(t-.059-at)/n;
      f.panel(a+.073,b-.071,y,y+.016,d-.087,fold);
    }
  }
}
export function row(f,i,rear=false){
  const w=f.width;
  for(let j=0;j<6;j++)office(f,i,j,rear);
  f.panel(0,w,29.08,top,.004,ivory);
  f.panel(0,w,29.392,29.51,.011,ashlar);
  f.ledge(-.047,w+.034,29.46,29.638,-.274,.078,metal);
  f.ledge(-.051,w+.027,29.567,29.644,-.297,.109,zinc);
  f.ledge(-.024,w+.029,4.436,low+.026,-.394,.043,stone);
  f.panel(0,.017,4.431,low+.033,.063,shadow);
}
export function rearSill(f,i) {
  const w=f.width,a=i%3===1?.348:.03;
  f.ledge(0,w,.081,.89,-.525,.041,granite);
  f.ledge(0,w,4.096,low,-.996,.03,green);
  if(i%3===1)f.ledge(-.148,a,.121,low,-.521,.113,ivory);
  f.ledge(a,w,.832,.98,-.441,.136,stone);
  if(i===4||i===5||i===32||i===33) {
    f.panel(a,w,.946,4.116,-.051,metal);
    for(let k=0;k<17;k++){
      const z=1.013+.181*k;
      quad(f.at(a,z,-.012),f.at(w,z,-.012),f.at(w,z+.095,.079),f.at(a,z+.095,.079),zinc);
    }
  }else {
    const m=(a+w)/2;
    for(const u of [a,m,w])f.ledge(u-.035,u+.034,.932,4.11,-.339,-.214,frame);
    f.panel(a,w,.89,4.109,-.263,panes);
    f.panel(a,w,.903,4.086,-1.817,room);
    f.panel(a,w,1.558,3.82,-.887,fold);
    f.ledge(a,w,3.087,3.169,-.384,-.19,aluminium);
    quad(f.at(a,4.102,.012),f.at(w,4.102,.012),f.at(w,4.102,-1.834),f.at(a,4.102,-1.834),ashlar);
  }
}
export function groundSill(g,i) {
  const w=g.width;
  g.ledge(0,w,.101,.924,-.439,.021,green);
  g.panel(0,w,.921,4.543,-.02,tint);
  g.panel(0,w,.977,4.495,-1.179,room);
  g.panel(.079,w-.106,1.216,4.468,-.196,blind);
  for(let k=0;k<13;k++){
    const u=.064+(w-.106)*k/13;
    g.panel(u,u+.022,1.224,4.46,-.169,fold);
  }
  g.ledge(-.046,.041,.919,4.549,-.101,.073,frame);
  for(const z of [.835,2.832,4.413])g.ledge(0,w,z,z+.091,-.093,.072,frame);
  g.panel(0,w,4.477,low,.014,bronzeTrim);
  // Structural bays have a different pitch from the curtain subdivisions.
  if([1,4,7,10,13,28,31,34,37,40].includes(i)) {
    g.ledge(-.722,.746,.091,4.479,-.155,.698,ivory);
    g.ledge(-.766,.766,.105,.744,-.212,.715,granite);
    for(const z of [1.483,2.265,3.026,3.796])g.panel(-.717,.741,z,z+.021,.715,ashlar);
  }
}
function doorLeaf(f,c,u,d,z){
  const x=c+u;
  f.panel(x-.436,x+.435,z,2.99,d,panes);
  for(const a of [x-.433,x+.433])f.ledge(a-.026,a+.028,z,2.99,d-.067,d+.047,bronzeTrim);
  for(const y of [z+.023,z+.672,2.906])f.ledge(x-.427,x+.426,y,y+.058,d-.08,d+.029,frame);
  const knob=x-Math.sign(u)*.318;
  for(const y of [z+.381,z+.967])rod(f.at(knob,y,d+.032),f.at(knob,y,d+.152),.019,aluminium,6);
  rod(f.at(knob,z+.37,d+.148),f.at(knob,z+.987,d+.148),.017,zinc,6);
  f.panel(x-.156,x+.155,2.264,2.513,d+.024,notice);
  f.panel(x-.121,x+.126,2.379,2.448,d+.042,stop);
}
export function reception(f,c,half) {
  const z=landing(frostFlight),d=-2.728;
  f.ledge(c-half,c+half,.11,z,-9.842,d+.178,granite);
  f.ledge(c-half,c+half,4.529,4.806,-9.845,.004,stone);
  f.panel(c-half,c+half,z,4.552,-9.477,room);
  for(const s of [-1,1]){
    const a=c+half*s;
    f.ledge(a-.106,a+.109,z,4.538,-9.71,d-.022,wood);
    f.ledge(a-.081,a+.082,z,4.449,d-.079,d+.104,frame);
    for(const offset of [1.443,2.911,4.691,6.563,8.427]){
      const x=c+s*offset;
      f.ledge(x-.037,x+.034,z,4.546,d-.066,d+.089,bronzeTrim);
    }
    const u=c+3.406*s;
    f.ledge(u-1.282,u+1.269,z,z+.918,-7.631,-6.536,wood);
    f.ledge(u-1.332,u+1.329,z+.911,z+1.001,-7.704,-6.451,ivory);
    f.ledge(u-.313,u+.328,z+1.014,z+1.413,-7.276,-7.209,metal);
    f.ledge(u-1.534,u+1.532,4.387,4.531,-6.433,-6.243,bright);
    for(const k of [3.126,9.613]){
      const x=c+s*k;
      f.ledge(x-.395,x+.394,.152,4.474,-2.318,-1.449,granite);
      f.ledge(x-.419,x+.421,4.322,4.526,-2.379,-1.428,bronzeTrim);
      for(let i=0;i<6;i++){
        const h=.624+.619*i;
        f.panel(x-.396,x+.392,h,h+.013,-1.426,shadow);
      }
      for(const t of [-.184,.184])for(const h of [1.725,2.901]) {
        const p=f.at(x+t,h,-1.438);
        rod(p,p.add(f.n.scale(.036)),.018,zinc,5);
      }
      const p=f.at(x,0,-1.774);
      block(p.x-.405,p.y-.443,p.x+.415,p.y+.425);
    }
  }
  for(const [a,b] of [[-half,-.904],[.904,half]])f.panel(c+a,c+b,z,4.479,d,panes);
  for(const j of [-.441,.441])doorLeaf(f,c,j,d,z);
  f.panel(c-.933,c+.937,2.969,4.494,d,panes);
  f.panel(c-half,c+half,3.013,4.412,-6.419,panes);
  for(const u of [-1.38,0,1.38])f.ledge(c+u-.036,c+u+.038,z,4.387,-6.477,-6.354,bronzeTrim);
  f.panel(c-1.476,c+1.471,z,3.093,-6.418,panes);
  f.ledge(c-half,c+half,2.966,3.083,d-.078,d+.077,frame);
  f.ledge(c-1.398,c+1.411,2.938,3.097,d-.104,d+.124,bronzeTrim);
  f.ledge(c-1.386,c+1.411,2.953,3.048,d+.107,d+.154,aluminium);
  f.ledge(c-1.391,c+1.393,3.089,3.438,d-.077,d+.021,bronzeTrim);
  letters(f,'7',c,3.135,.178,.241,d+.132,notice);
  f.ledge(c-1.271,c+1.276,z-.007,z+.026,d-.073,-1.402,seal);
  for(const u of [c-1.73,c+1.726])f.ledge(u-.511,u+.505,4.372,4.514,-2.187,-1.714,bright);
  emitter(f.at(c,4.101,-1.923),6.391,41,0xffdec7);
  emitter(f.at(c,4.152,-6.541),7.627,32,0xffdfba);
}
