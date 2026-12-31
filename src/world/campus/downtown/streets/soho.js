// SH-01646, Enseicom on the north walk outside the former Black Bull.
// Field walk 184 (84.3 and 86.4 s), frontage and orthophoto 2025 1-5.
// Pole and tree positions use City records. The inventory point for the
// shelter sits at its west end. The ridge midpoint below is photo-fitted.
import {stop,corner,outer,ceiling,joinZ,sohoFloor} from '../../../../simulation/campus/downtown/soho.js';
import {M,group,tile,quad,rod,v,basis,steel,iron,ink,edge,zinc,glazing,railPane,white,two,emitter} from '../geometry.js';
import {place} from '../../buildings/design.js';
import {inscription} from '../../../chinatown/buildings/dundas-inscriptions.js';

const sea=new M(0x809994,.409),mast=new M(0xa39f95,.39),pale=new M(0xbbbcb5,.468),
 slate=new M(0x535257,.34),smoke=glazing(railPane),enamel=new M(0xb22126,.174),
 bronze=new M(0x795942,.36),gold=new M(0xe0ad42,.171);
function pavement(){
  const stone=tile('curb',1.72,0xe5d9cb,.0214);
  // The raised commercial frontage falls to the old Queen footway.
  // Keep the side against Soho on the measured taper. Depth joints
  // stop short of the walk skin and have an unbroken mortar bed.
  const edges=[401.235,402.666,404.31,405.888,407.568,409.052,410.729,412.847,415];
  for(let i=1;i<edges.length;i++){
    const a=edges[i-1],b=edges[i],end=ceiling((a+b)/2);
    const p=(x,t,h=0)=>{
      const y=outer(x)+(end-outer(x))*t;
      if(x===edges[0])x=corner(y)-.001;
      return v(x,y,joinZ(x,y)+h);
    };
    for(const [l,r] of [[0,.426],[.426,.741],[.741,1]]){
      quad(p(a,l,-.008),p(b,l,-.008),p(b,r,-.008),p(a,r,-.008),edge);
      const left=i===1?a:a+.007,right=b===415?b:b-.005;
      const m=l?l+.001:l,n=r<1?r-.001:r;
      quad(p(left,m),p(right,m),p(right,n),p(left,n),stone);
    }
    quad(p(a,1),p(b,1),p(b,1,-.23),p(a,1,-.23),edge);
    quad(p(a,0,-.171),p(b,0,-.171),p(b,0),p(a,0),edge);
  }
}
function badge(f,text,x,d,z,w,h,m){
 place(f.p(x,d,z),f.along,()=>inscription(text,-w/2,0,0,w,h,m));
}
export function stopPole(f,z){
  const {p}=f;
  rod(p(0,0,z-.14),p(0,0,z+3.611),.056,steel,10);
  for(const h of [.037,.481,2.193,2.834,3.536])rod(p(0,0,z+h),p(0,0,z+h+.05),.072,zinc,10);
  for(const s of two){
    const q=basis(p(0,.069*s,z).x,p(0,.069*s,z).y,-s,0);
    q.box(-.156,0,z+2.297,.156,.032,z+3.43,white);
    q.box(-.156,-.013,z+3.099,.156,.004,z+3.427,enamel);
    q.wall(-.152,.152,-.003,z+2.301,z+2.374,enamel);
    badge(q,'TTC',0,-.023,z+3.214,.238,.101,white);
    badge(q,'501',0,-.006,z+2.867,.225,.107,ink);
    for(let j=0;j<6;j++)q.wall(-.113,.088-.017*(j%2),-.006,z+2.477+j*.057,z+2.492+j*.057,slate);
  }
}
export function westboundStop(){
  group('Queen W at Soho / joint walk and westbound shelter SH-01646');
  pavement();
  const {x,y,dx,dy}=stop,f=basis(x,y,dx,dy),{p,box,wall}=f;
  const z=sohoFloor(x,y),h=z+2.31;
  for(const a of [-1.947,1.965]){
    for(const d of [-.627,.621]){
      rod(p(a,d,z-.082),p(a,d,h+.061),.071,mast,12);
      rod(p(a,d,z-.071),p(a,d,z+.116),.117,pale,12);
      for(const k of [z+.283,z+1.507,h-.119])rod(p(a,d,k-.017),p(a,d,k+.034),.083,zinc,12);
    }
  }
  for(let i=0;i<3;i++){
    const a=-1.911+1.278*i;
    wall(a,a+1.263,.632,z+.207,h-.038,smoke);
    for(const t of [z+.31,z+1.611,h-.238]){
      for(const u of [a+.052,a+1.205])rod(p(u,.601,t),p(u,.676,t),.032,steel,8);
    }
    for(let j=0;j<10;j++)wall(a+.068+.119*j,a+.117+.119*j,.626,z+1.07,z+1.093,white);
    if(i)box(a-.03,.598,z+.203,a+.011,.669,h-.036,steel);
  }
  for(const l of [z+.14,h-.066])box(-1.944,.579,l,1.96,.68,l+.077,pale);
  for(const s of two)box(-2.161,s*.829-.069,h-.041,2.161,s*.829+.069,h+.055,sea);
  const roof=(a,i,r=1.932)=>p(a,r*Math.sin((i/14-.5)*.942),h-1.716+r*Math.cos((i/14-.5)*.942));
  for(let j=0;j<14;j++){
    quad(roof(-2.123,j),roof(2.123,j),roof(2.123,j+1),roof(-2.123,j+1),smoke);
    for(const a of [-2.112,-1.943,-.61,.668,1.955,2.104])rod(roof(a,j),roof(a,j+1),.032,sea,7);
  }
  for(const s of two){
    const a=2.116*s;
    for(let j=0;j<14;j++)quad(roof(a,j),roof(a,j+1),roof(a,j+1,1.85),roof(a,j,1.85),sea);
  }
  box(-1.947,-.671,z+.136,-1.804,.656,h-.024,pale);
  box(-1.993,-.586,z+.28,-1.906,.559,h-.155,ink);
  const w=basis(p(-1.994,0,z).x,p(-1.994,0,z).y,-dy*-1,-dx);
  badge(w,'astral'.toUpperCase(),0,-.011,h-.118,.318,.05,ink);
  // Poster colours only. Do not distribute the photographed artwork.
  for(const [l,r,t] of [[.414,.718,bronze],[.744,1.024,enamel],[1.051,1.427,slate]]){
    w.wall(-.463,.46,-.008,z+l,z+r,t);
  }
  for(const [i,b] of [.248,.416,.201,.403,.372].entries())w.wall(-b,b,-.012,z+1.559+i*.079,z+1.594+i*.079,i===2?white:gold);
  quad(p(1.974,-.598,z+.193),p(1.974,.57,z+.193),p(1.974,.57,h-.021),p(1.974,-.598,h-.021),smoke);
  for(const a of [.249,1.271]){
    box(a-.087,.144,z-.045,a+.082,.447,z+.433,slate);
    box(a-.171,.103,z-.033,a+.166,.478,z+.087,pale);
    rod(p(a,.153,z+.45),p(a,.124,z+.667),.023,steel);
    rod(p(a,.124,z+.667),p(a,.452,z+.667),.024,steel);
  }
  for(let i=0;i<6;i++)box(.008,.076+i*.073,z+.423,1.523,.139+i*.073,z+.478,steel);
  box(-1.782,-.398,h-.061,1.813,-.32,h+.021,white);
  emitter(p(0,-.359,h-.076),4.23,14,0xffedbf);
}
