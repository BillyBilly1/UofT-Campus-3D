// 1925 corner entry, 832 Bay at Grenville. Shallow pointed stone hood
// outside a timber frame. The seven lights of the transom and three of
// each leaf are independent openings. Coordinates run right to left.
import {
  M,quad,v,Z,rod,letters,aluminium,brass,bronze,zinc,metal,lamp,emitter,
} from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { arch,trim,mould,opening,infill,intrados } from './arches.js';
export const grey=new M(0x807973,.0216),buff=new M(0xcab7a0,.0216),sand=new M(0xb6a18a,.0216),
  relief=new M(0x96816b,.0216),cap=new M(0xd6c3ab,.0216),
  terra=new M(0xa88f79,.0215),grout=new M(0x867666,.0214),
  copper=new M(0x6b9485,.423),verdigris=new M(0x94bca7,.36),
  oak=new M(0x845336,.0218),lightOak=new M(0x996847,.0218),darkOak=new M(0x533a2d,.0218),
  pane=new M(0x5f7071,-6),glass=new M(0x82929b,-7),
  milk=new M(0xf5ead3,1.732),enamel=new M(0xc63d2d,1.396);
const slab=new M(0xa5a095,.0214);
function head(x,z,r,h){
  const p=[];
  for(let i=-9;i<=9;i++) {
    const u=i/9;
    p.push([x+u*r,z+(1-.265*Math.abs(u)-.735*u*u)*h]);
  }
  return p;
}
export function courses(f,l,r,z,t,d,sx,sy){
  const n=Math.ceil((t-z)/sy);
  for(let i=0;i<n;i++){
    const y=z+(t-z)*i/n,h=y+(t-z)/n;
    f.panel(l,r,y,y+.013,d,grout);
    for(let a=l+sx*(i%2?.466:.982);a<r-.009;a+=sx)
      f.panel(a,a+.013,y,h,d,grout);
  }
}
// The oxidised hanging sconces have a polygonal cap, finial, shade and
// little cusps applied over the milk glass. Both doorways use this type.
export function sconce(f,x,y,d,r=.191) {
  const at=(z,o=0)=>f.at(x+o,z,d+.207);
  f.ledge(x-r*.683,x+r*.689,y-.207,y+.216,d-.119,d+.029,copper);
  rod(f.at(x,y+.155,d-.02),at(y+.155),.038,copper,8);
  rod(at(y-.292),at(y+.224),r,milk,8);
  for(const h of [y-.296,y-.234,y+.181,y+.224])
    rod(at(h),at(h+.037),r+.036,copper,8);
  rod(at(y+.256),at(y+.408),r+.052,verdigris,8,.05);
  rod(at(y+.411),at(y+.487),.043,copper,7,.023);
  rod(at(y-.336),at(y-.287),r*.731,verdigris,8,r+.029);
  for(let k=0;k<8;k++) {
    const a=k*Math.PI/4;
    const edge=t=>f.at(x+r*Math.cos(a),t,d+.207+r*Math.sin(a));
    rod(edge(y-.28),edge(y+.207),.02,copper,5);
    if(k<4) {
      const p=edge(y+.118),q=f.at(x+r*Math.cos(a+.394),y+.191,d+.207+r*Math.sin(a+.394));
      rod(p,q,.013,copper,5);
      rod(q,f.at(x+r*Math.cos(a+.786),y+.114,d+.207+r*Math.sin(a+.786)),.014,copper,5);
    }
  }
  emitter(f.at(x,y,d+.529),4.339,21,0xffebc6);
}
function quatrefoil(f,u,z,r,d,m){
  for(const [a,b] of [[1,0],[0,1],[-1,0],[0,-1]]) {
    const x=u+r*a*.58,y=z+r*b*.58;
    rod(f.at(x,y,d),f.at(x,y,d+.045),r*.478,m,7,r*.387);
  }
  rod(f.at(u,z,d+.016),f.at(u,z,d+.085),r*.487,relief,7,r*.211);
}
// Raised blackletter text below the pointed dripstone. Four-by-eight
// unit strokes trace the historic McLaughlin Building name.
const glyph={
  M:['001728384951','282140','58474660','221133','4558677760'],
  c:['65452413214162','4346'],L:['676846261606','352212214060','34114167'],
  a:['1525455160','4522013051','24213554'],u:['1511204255','555061'],
  g:['45251410204055','5550310100'],h:['170213','1345555060'],l:['17101130','141928'],
  i:['15112031','1817'],n:['151000','1435555060'],B:['170130535545','1858654453','1445263718'],
  d:['3858555020102454','141114'],
};
function legend(f,x) {
  const str='McLaughlin Building';
  const sizes=Array.from(str,c=>c===' '?3.3:c==='M'||c==='B'?8.74:c==='i'||c==='l'?4.1:6.903);
  const scale=4.038/sizes.reduce((a,b)=>a+b,0);
  let cursor=x+2.019;
  for(let i=0;i<str.length;i++) {
    const c=str[i],w=sizes[i],small=c==='c';
    const base=5.262+(small?.139:0),h=small?.029:.041;
    if(glyph[c])for(const stroke of glyph[c]) {
      let p;
      for(let k=0;k<stroke.length;k+=2) {
        const a=cursor-Number(stroke[k])*scale*(small?.657:.857);
        const b=base+Number(stroke[k+1])*h;
        if(p&&Math.hypot(p[0]-a,p[1]-b)>.004){
          f.line(...p,a,b,.319,-.044,relief);
          f.line(p[0]-.009,p[1]+.011,a-.009,b+.011,.341,-.035,cap);
        }
        p=[a,b];
      }
    }
    cursor-=w*scale;
  }
}
function pediment(f,x){
  const l=x-2.265,r=x+2.265;
  f.ledge(l,r,4.934,5.723,-.403,.256,buff);
  f.ledge(l+.086,r-.086,5.181,5.691,.251,.298,sand);
  f.ledge(l+.147,r-.147,5.208,5.663,.288,.307,grout);
  const p=[[l,5.721],[x,6.477],[r,5.721]];
  infill(f,p,5.699,.254,sand);
  for(const [d,h,t,m] of [[.286,.036,.088,relief],[.341,.126,.086,buff],[.407,.192,.051,cap]]) {
    const q=p.map(([u,z])=>[u,z+h]);
    trim(f,q,q.map(([u,z])=>[u,z+t]),d,m);
    intrados(f,q,d,d-.139,m);
    for(const side of [-1,1]) {
      const u=x+side*2.258;
      f.ledge(u-.09,u+.08,5.57+h,5.754+h,-.02,d,m);
    }
  }
  legend(f,x);
}
function casement(f,x,z,r,h,d) {
  const p=arch(x,z,r,h,4),q=arch(x,z,r+.021,h+.047,4);
  trim(f,p,q,d,lightOak);
  intrados(f,p,d,d-.052,darkOak);
  const t=z+h;
  for(const s of [-1,1]){
    rod(f.at(x+s*r,z-.017,d),f.at(x+s*r*.33,z+h*.352,d),.011,oak,4);
    rod(f.at(x+s*r*.33,z+h*.352,d),f.at(x+s*r*.227,t-.034,d),.013,oak,4);
  }
}
function leaves(f,x) {
  const d=-.401,r=1.194,z=.194,h=2.796;
  for(const s of [-1,1]){
    const u=x+s*.583;
    f.panel(u-.585,u+.582,z,h,d-.132,pane);
    f.ledge(u-.586,u+.587,z,.591,d-.211,d,oak);
    f.ledge(u-.569,u+.571,z+.046,.52,d-.034,d+.036,slab);
    f.ledge(u-.581,u+.588,2.647,h,d-.167,d+.009,oak);
    for(const a of [u-.529,u+.531])
      f.ledge(a-.061,a+.062,z,h,d-.163,d+.018,oak);
    for(const y of [1.202,1.854])
      f.ledge(u-.495,u+.498,y,y+.049,d-.152,d-.014,lightOak);
    for(let i=0;i<3;i++){
      const a=u-.334+i*.334;
      casement(f,a,2.475,.147,.166,d-.021);
      for(const dx of [-.162,.161])
        f.ledge(a+dx-.02,a+dx+.021,.517,2.686,d-.134,d-.033,oak);
    }
    const a=x+s*.103;
    for(const y of [1.043,1.509])
      rod(f.at(a,y,d-.032),f.at(a,y,d+.151),.031,aluminium,8);
    rod(f.at(a,1.011,d+.123),f.at(a,1.544,d+.123),.028,aluminium,8);
    f.ledge(a-.033,a+.034,.941,1.677,d-.028,d+.034,brass);
  }
  f.ledge(x-r-.079,x+r+.079,h,2.934,d-.224,d+.087,darkOak);
  const crown=head(x,3.228,r,.389);
  infill(f,crown,2.911,d-.116,pane);
  mould(f,crown,d,.061,oak,6);
  for(let i=-3;i<=3;i++) {
    const a=x+.325*i;
    const h=3.353-.028*i*i;
    casement(f,a,h,.139,.179,d-.019);
    for(const dx of [-.156,.159])f.ledge(a+dx-.019,a+dx+.018,2.933,h+.031,d-.169,d-.025,oak);
  }
  letters(f,'NANDOS',x,3.008,1.566,.209,d+.108,enamel);
  letters(f,'NANDOS',x+.014,3.02,1.566,.209,d+.103,enamel);
  f.panel(x-.546,x-.52,3.176,3.248,d+.094,enamel);
}
export function showroomDoor(f) {
  const w=f.width,x=w*.5,r=1.298;
  const curve=head(x,3.382,r,.435);
  for(const [l,r] of [[0,x-1.297],[x+1.297,w]]) {
    f.ledge(l,r,.141,.598,-.323,.118,grey);
    f.ledge(l,r,.598,4.987,-.45,.022,buff);
    courses(f,l,r,.606,4.986,.034,.951,.478);
  }
  opening(f,curve,.158,4.998,-.557,buff,sand);
  for(const s of [-1,1]) {
    const u=x+s*1.259,t=x+s*1.509;
    f.ledge(u-.079,u+.079,.181,3.436,-.631,-.353,oak);
    f.ledge(t-.175,t+.176,.194,.679,-.441,.241,sand);
    f.ledge(t-.199,t+.199,.583,.681,-.201,.293,cap);
    f.ledge(t-.154,t+.157,.659,3.632,-.504,.152,buff);
    for(const k of [-1,1]) {
      const a=t+.12*k;
      rod(f.at(a,.698,.143),f.at(a,3.637,.143),.037,cap,6);
    }
    for(const z of [1.071,1.549,2.027,2.505,2.983,3.461])
      f.panel(t-.129,t+.133,z,z+.014,.161,grout);
    quatrefoil(f,x+s*1.814,3.555,.146,.216,cap);
    sconce(f,x+s*2.207,3.107,.183,.169);
    const e=x+s*(x-.089);
    f.ledge(e-.097,e+.104,.143,11.472,-.429,.17,sand);
    f.ledge(e-.139,e+.134,.145,.547,-.42,.211,grey);
  }
  let q=curve,b=.014;
  for(const [radius,z,h,d,m] of [
    [1.355,3.429,.461,.106,sand],[1.441,3.479,.478,.172,relief],
    [1.498,3.516,.498,.243,cap],[1.646,3.571,.522,.154,relief],
    [1.712,3.634,.536,.28,buff],[1.779,3.694,.564,.331,sand],
    [1.836,3.768,.576,.414,cap],
  ]) {
    const next=head(x,z,radius,h);
    trim(f,q,next,d,m);
    intrados(f,q,Math.max(d,b),Math.min(d,b),m);
    if(radius===1.646)for(let j=2;j<17;j+=3)quatrefoil(f,next[j][0],next[j][1]-.071,.069,.18,cap);
    if(radius===1.836)mould(f,next,.426,.045,cap,6);
    q=next;b=d;
  }
  for(let j=1;j<10;j++) {
    const z=.645+j*.479;
    if(z>4.361)f.panel(0,w,z,z+.014,.018,grout);
  }
  for(let i=0;i<5;i++){
    const u=x+(i-2)*.929;
    f.panel(u-.01,u+.01,4.441,4.974,.024,grout);
  }
  leaves(f,x);
  f.ledge(x-1.336,x+1.336,.131,.194,-.826,.332,grey);
  f.ledge(x-1.253,x+1.253,.16,.193,-3.671,-.338,darkOak);
  f.ledge(x-.992,x+.989,2.996,3.066,-2.875,-2.437,milk);
  const left=x+2.198;
  for(const [r,d,m] of [[.217,.091,brass],[.201,.121,bronze]])
    rod(f.at(left,1.623,d-.063),f.at(left,1.623,d),r,m,15);
  letters(f,'1925',left,1.607,.29,.053,.134,cap);
  f.ledge(x-1.676,x-1.588,1.339,1.455,.195,.266,bronze);
  f.ledge(0,w,4.977,6.648,-.396,.017,sand);
  pediment(f,x);
  f.ledge(x-1.891,x+1.894,6.491,6.673,-.46,.193,cap);
  const p=f.at(x,-.181,-.798);
  block(p.x-.418,p.y-.464,p.x+.437,p.y+.455);
}
