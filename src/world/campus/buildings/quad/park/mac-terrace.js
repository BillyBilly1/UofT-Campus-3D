// The December 2021 IO elevation establishes the end of each wall,
// benches, planting and the steep-sided blue-and-white accessibility bin.
// The upper matching pairs of rails and sculpture follow September 2026.
import {M,rod,quad,Z,aluminium,metal,light,ash,letters,Front} from '../../park-east/common.js';
import {block} from '../../../../../engine/geometry/context.js';
import {hedge} from '../../design.js';
import {lobbyFace as f} from './mac-lobby.js';
const black=new M(0x212122,.47),wall=new M(0x938a81,.0216),cap=new M(0xaaa29a,.0216),
  brown=new M(0x855e43,.0218), planks=new M(0xac805c,.0218),lid=new M(0x548d91,.36),
  blue=new M(0x327a9f,.37), soil=new M(0x594938,.0217), white=new M(0xe2e0d5,.39);
function box(a,b,z,h,d,t,m){
  f.ledge(a,b,z,h,d,t,m);
  quad(f.at(a,z,d),f.at(b,z,d),f.at(b,h,d),f.at(a,h,d),m);
}
function guard(a,b,d,e){
  const q=f.at(a,0,d),r=f.at(b,0,e);
  block(q.x-.023,r.y-.088,r.x+.023,q.y+.067);
}
function plaque(){
  const d=22.443;
  const a=f.at(10.258,0,d-.908),b=f.at(11.076,0,d+1.019);
  const g=new Front(a,b);
  g.ledge(0,g.width,1.725,2.907,-.311,.047,black);
  quad(g.at(0,1.726,-.304),g.at(g.width,1.726,-.304),g.at(g.width,2.906,-.304),g.at(0,2.906,-.304),black);
  const line=(label,left,z,w,h=.079)=>letters(g,label,g.width-left-w/2,z,w,h,.059,white);
  line('MACDONALD BLOCK',.311,2.713,.838);
  line('MOWAT BLOCK',.311,2.573,.652);
  line('HEARST BLOCK',.311,2.436,.691);
  line('EDIFICES',1.239,2.713,.436);
  rod(g.at(g.width-1.252,2.806,.063),g.at(g.width-1.282,2.827,.063),.005,white,5);
  for(const z of [2.73,2.769])g.panel(g.width-1.712,g.width-1.702,z,z+.011,.063,white);
  line('MACDONALD',1.239,2.573,.517);
  line('MOWAT',1.239,2.436,.329);
  line('HEARST',1.239,2.309,.371);
  line('900 BAY STREET',.31,2.196,.628,.058);
  line('ONTARIO GOVERNMENT BUILDING',.298,2.018,.76,.037);
  line('GOUVERNEMENT DE L ONTARIO',1.112,2.018,.716,.037);
  rod(g.at(g.width-1.079,2.013,.063),g.at(g.width-1.096,2.059,.063),.003,white,5);
  rod(g.at(g.width-1.6,2.058,.063),g.at(g.width-1.605,2.069,.063),.003,white,5);
  line('ONTARIO',.073,2.613,.155,.029);
  const u=g.width-.149;
  for(let k=0;k<3;k++){
    const a=k*2.094+.512;
    const c=u+.031*Math.cos(a),z=2.731+.031*Math.sin(a);
    const pt=t=>g.at(c+.033*Math.cos(t),z+.033*Math.sin(t),.067);
    for(let i=0;i<9;i++)rod(pt(i*.698),pt((i+1)*.698),.006,white,4);
  }
}
function bin(x,d,accessible){
  box(x-.261,x+.263,.242,1.042,d-.277,d+.277,light);
  box(x-.264,x+.264,1.039,1.059,d-.281,d+.281,lid);
  box(x-.179,x+.184,1.055,1.067,d-.076,d+.069,black);
  for(const u of [-.201,.201]){
    for(const s of [-.239,.239])box(x+u-.018,x+u+.019,.158,.277,d+s-.021,d+s+.023,aluminium);
  }
  if(accessible){
    box(x-.122,x+.128,.313,1.613,d-.304,d-.266,metal);
    f.panel(x-.117,x+.12,1.363,1.601,d-.259,blue);
    const c=f.at(x,1.454,d-.248);
    const pt=a=>c.add(f.u.scale(.061*Math.cos(a))).add(Z.scale(.061*Math.sin(a)));
    for(let j=0;j<11;j++)rod(pt(j*.57),pt((j+1)*.57),.007,light,4);
    rod(f.at(x+.026,1.464,d-.238),f.at(x+.026,1.538,d-.238),.013,light,5);
    rod(f.at(x+.031,1.486,d-.24),f.at(x-.073,1.486,d-.24),.011,light,4);
  }
  guard(x-.25,x+.25,d-.255,d+.248);
}
function bench(x,d){
  for(const a of [-.878,0,.878]){
    box(x+a-.05,x+a+.056,.169,.58,d-.242,d+.242,aluminium);
    box(x+a-.048,x+a+.052,.58,1.032,d-.211,d-.149,metal);
    box(x+a-.086,x+a+.086,.171,.215,d-.259,d+.258,metal);
  }
  for(const k of [-.185,0,.185])box(x-1.19,x+1.194,.56,.627,d+k-.088,d+k+.086,brown);
  for(const z of [.734,.902])box(x-1.192,x+1.192,z,z+.142,d-.164,d-.089,planks);
  guard(x-1.173,x+1.173,d-.254,d+.246);
}
export function forecourtWalls(){
  // The planted court wraps around the south-east corner of Hearst.
  const walls=[[-8.821,-7.711,6.419,24.148,1.548],[10.286,11.447,.117,24.147,1.728]];
  for(const [a,b,d,t,z] of walls){
    box(a,b,.128,z,d,t,wall);
    box(a-.017,b+.019,z-.138,z+.022,d-.012,t+.016,cap);
    const side=a<0?b:a;
    for(let i=d+1.36;i<t;i+=1.36){
      f.ledge(side-.006,side+.006,.18,z-.131,i-.009,i+.007,metal);
    }
    guard(a,b,d,t);
  }
  // The long Hearst garden ends north of this corner. The aerial
  // leaves a paved passage at x=1300.2 running beside the low steps.
  box(-10.347,-8.811,.122,.821,11.776,23.719,wall);
  box(-10.365,-8.794,.811,.911,11.759,23.752,cap);
  box(-10.198,-8.846,.91,.928,11.956,23.549,soil);
  guard(-10.306,-8.718,11.806,23.629);
  hedge(f.at(-9.527,.918,12.186),f.at(-9.527,.918,23.181),1.296,.719,0x546b48,9);
  plaque();
  bin(10.826,24.936,true);
  bin(-8.427,24.779,false);
  bench(-14.193,24.374);
  bench(-11.628,24.375);
}
