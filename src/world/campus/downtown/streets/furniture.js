// Street-facing side -Y. Keep every inventory item on its own surveyed
// anchor and put any adjustment needed for clearance in street-inventory.csv.
import { M,group,basis,rod,pole,v,quad,face,two,glazing,railPane,emitter,
  steel,iron,ink,dark,black,soot,zinc,edge,paper,white,pine,amber } from '../geometry.js';
import { stations } from './stations.js';
import { furniture as sohoStreet } from '../../../../simulation/campus/downtown/soho.js';
import { westboundStop,stopPole } from './soho.js';
import { fixtureFoot } from '../../../../simulation/campus/downtown/fixtures.js';
import { place } from '../../buildings/design.js';
import { inscription } from '../../../chinatown/buildings/dundas-inscriptions.js';
import { mast } from '../../streets/axis/fixtures.js';

const amberRed=new M(0xc14a2e,.338),signalRed=new M(0xbe2c27,.34),
  royal=new M(0x204264,.36),gold=new M(0xdda121,.338),dull=new M(0x77746b,.37),
  enamel=new M(0x395d55,.31),shell=new M(0x69716a,.393),pale=new M(0xc9c6b9,.39),
  tin=new M(0x7c8583,.409),bulb=new M(0xffe1ba,1.84),glow=new M(0xf9efc8,1.442),
  silver=new M(0xabb0ae,.462),reed=new M(0x946d4a,.0218),cedar=new M(0x785435,.0218),
  concrete=new M(0xb3ada0,.0214),glass=glazing(railPane);
function title(f,text,u,d,z,w,h,m=paper){
  const q=text.toUpperCase().replace(/[^ A-Z0-9.']/g,' ').trim();
  if(!q)return;
  place(f.p(u,d,z),f.along,()=>inscription(q,-w/2,0,0,w,h,m));
}
function post(f,z,role) {
  const {p}=f;
  const low=role==='lamp',small=role==='post',h=z+(low?4.73:small?7.17:8.61);
  rod(p(0,0,z-.091),p(0,0,h),low?.084:.126,small?dull:steel,8,low?.046:.068);
  for(const [s,b,r] of [[0,.11,.188],[.11,.215,.148],[.608,.648,.122],[2.19,2.229,.127]]){
    rod(p(0,0,z+s),p(0,0,z+b),r,iron,8);
  }
  if(small){
    for(const t of [.45,1.18]) {
      rod(p(-.595,0,h-t),p(.595,0,h-t),.039,zinc,6);
      for(const s of two)rod(p(s*.465,0,h-t),p(s*.465,0,h-t+.13),.071,pale,7);
    }
    return;
  }
  const out=low?.68:2.184;
  rod(p(0,0,h-.73),p(0,-out*.55,h-.263),.058,tin,7);
  rod(p(0,-out*.55,h-.263),p(0,-out,h-.223),.049,silver,7);
  rod(p(0,0,h-.039),p(0,-out*.76,h-.267),.017,steel,6);
  f.box(-.183,-out-.337,h-.366,.183,-out+.249,h-.248,soot);
  f.box(-.143,-out-.319,h-.397,.143,-out+.238,h-.361,bulb);
  f.box(-.12,-.156,z+.752,.122,-.053,z+1.141,tin);
  f.wall(-.084,.079,-.16,z+.874,z+1.043,dark);
  // Lighting stays local to the actual lantern position. Night-only glass
  // bloom is handled by the common material pipeline.
  if(!low)emitter(p(0,-out,h-.413),11.4,46,0xffe4bc);
}
function torontoPost(f,z){
  const {p}=f;
  rod(p(0,0,z-.056),p(0,0,z+1.026),.036,silver,7);
  rod(p(0,0,z+.016),p(0,0,z+.127),.055,steel,8);
  const at=a=>p(.211*Math.cos(a),0,z+.727+.211*Math.sin(a));
  // Rectangular folded aluminium loop, with a short cast bridging bar.
  for(let j=0;j<14;j++){
    const a=j*2*Math.PI/14,b=(j+1)*2*Math.PI/14;
    const q=(t,r,d)=>p(r*Math.cos(t),d,z+.727+r*Math.sin(t));
    quad(q(a,.188,-.021),q(a,.233,-.021),q(b,.233,-.021),q(b,.188,-.021),silver);
    quad(q(b,.188,.021),q(b,.233,.021),q(a,.233,.021),q(a,.188,.021),tin);
    quad(q(a,.233,-.021),q(a,.233,.021),q(b,.233,.021),q(b,.233,-.021),zinc);
    quad(q(b,.188,-.021),q(b,.188,.021),q(a,.188,.021),q(a,.188,-.021),steel);
  }
  f.box(-.209,-.022,z+.708,.212,.022,z+.746,steel);
  f.box(-.069,-.038,z+.686,.069,.038,z+.775,silver);
}
function rack(f,z){
  for(let i=-2;i<=2;i++){
    const x=.481*i;
    for(const d of [-.301,.301])rod(f.p(x,d,z-.03),f.p(x,d,z+.782),.032,zinc,6);
    rod(f.p(x,-.301,z+.782),f.p(x,.301,z+.782),.032,silver,6);
  }
  for(const d of [-.301,.301])f.box(-1.126,d-.05,z+.06,1.126,d+.05,z+.16,steel);
}
function hydrant(f,z){
  const {p}=f;
  const cylinder=(s,t,r,m,end=r)=>rod(p(0,0,z+s),p(0,0,z+t),r,m,10,end);
  cylinder(-.121,.144,.158,iron);
  cylinder(.135,.203,.174,amberRed);
  cylinder(.198,.754,.119,signalRed);
  cylinder(.742,.792,.154,amberRed);
  cylinder(.779,.897,.141,signalRed,.057);
  cylinder(.887,.946,.041,iron);
  for(const s of two){
    rod(p(.075*s,0,z+.562),p(.222*s,0,z+.562),.078,signalRed,9);
    rod(p(.219*s,0,z+.562),p(.257*s,0,z+.562),.086,dull,8);
    rod(p(.249*s,0,z+.562),p(.288*s,0,z+.562),.035,iron,6);
    rod(p(.243*s,0,z+.514),p(.158*s,-.032,z+.289),.008,iron,4);
    rod(p(.158*s,-.032,z+.289),p(.072*s,-.072,z+.481),.008,iron,4);
  }
  rod(p(0,-.072,z+.484),p(0,-.22,z+.484),.096,signalRed,9);
  rod(p(0,-.219,z+.484),p(0,-.266,z+.484),.105,black,9);
  for(let i=0;i<6;i++){
    const x=.141*Math.cos(i*Math.PI/3),d=.141*Math.sin(i*Math.PI/3);
    rod(p(x,d,z+.201),p(x,d,z+.23),.013,zinc,5);
  }
}
function bench(f,z,w=1.962){
  const {p}=f;
  for(const s of two){
    const a=s*(w*.5-.234);
    f.box(a-.047,-.264,z-.012,a+.047,.257,z+.43,steel);
    f.box(a-.063,-.286,z+.374,a+.062,.301,z+.444,iron);
    rod(p(a,.189,z+.372),p(a,.327,z+.893),.042,steel,6);
    rod(p(a,-.168,z+.421),p(a,-.134,z+.616),.032,steel,6);
    rod(p(a,-.134,z+.616),p(a,.277,z+.661),.036,tin,7);
  }
  for(let j=0;j<6;j++)f.box(-w/2,j*.084-.269,z+.442,w/2,j*.084-.193,z+.482,j===3?cedar:reed);
  for(let j=0;j<4;j++) {
    const h=.533+j*.091;
    f.box(-w/2,.169+j*.023,z+h,w/2,.225+j*.023,z+h+.08,j===2?reed:cedar);
  }
}
function litter(f,z,type) {
  const {p}=f;
  const w=type==='WR4'?.61:.49;
  f.box(-w*.89,-.231,z-.026,w*.89,.243,z+.133,black);
  f.box(-w,-.251,z+.126,w,.251,z+1.046,shell);
  for(const s of two) {
    f.box(-w,.257*s-.011,z+.762,w,.257*s+.011,z+.988,ink);
    for(const t of two) {
      const a=w*t*.486;
      f.box(a-.177,.268*s-.016,z+.812,a+.177,.268*s+.016,z+.929,black);
      f.box(a-.164,.278*s-.013,z+.677,a+.164,.278*s+.013,z+.741,t<0?royal:enamel);
      f.box(a-.159,.274*s-.036,z+.113,a+.159,.274*s+.036,z+.149,steel);
    }
    f.box(-.023,.254*s-.022,z+.163,.023,.254*s+.022,z+1.033,dark);
    f.box(-w-.012,.138*s-.127,z+.248,-w+.018,.138*s+.127,z+.619,tin);
  }
  f.box(-w-.024,-.293,z+1.035,w+.024,.293,z+1.108,dark);
  f.box(-w+.011,-.247,z+1.101,w-.011,.247,z+1.136,tin);
}
function shelter(f,z,wide,name){
  const {p}=f;
  const half=wide?2.693:1.997;
  for(const a of [-half,-.63,.63,half]){
    f.box(a-.039,.522,z-.081,a+.039,.626,z+2.576,tin);
    f.box(a-.081,.486,z-.042,a+.081,.669,z+.192,ink);
    f.box(a-.063,.508,z+2.141,a+.063,.659,z+2.257,silver);
    f.box(a-.034,-.837,z+2.452,a+.034,.637,z+2.513,steel);
  }
  for(const [a,b] of [[-half,-.63],[-.63,.63],[.63,half]]){
    f.wall(a+.033,b-.033,.579,z+.169,z+2.214,glass);
    for(const h of [.132,2.211])f.box(a,.536,z+h,b,.62,z+h+.069,steel);
    for(let x=a+.135;x<b-.083;x+=.157){
      f.wall(x,x+.074,.561,z+1.198,z+1.232,white);
      f.wall(x,x+.074,.561,z+1.246,z+1.276,white);
    }
  }
  for(const s of two){
    const x=s*half;
    f.box(x-.046,-.524,z-.068,x+.046,-.428,z+2.485,steel);
    quad(p(x,-.452,z+.171),p(x,.532,z+.171),p(x,.532,z+2.221),p(x,-.452,z+2.221),glass);
    for(const h of [.112,2.188])f.box(x-.042,-.464,z+h,x+.042,.572,z+h+.081,silver);
    f.box(x-.059,-.612,z+2.24,x+.059,.684,z+2.477,dark);
  }
  f.box(-half-.156,-.906,z+2.366,half+.155,-.813,z+2.493,ink);
  f.box(-half-.122,.66,z+2.366,half+.122,.769,z+2.51,ink);
  f.cap(-half-.113,half+.113,-.885,.72,z+2.487,glass);
  for(const s of two)f.box(-half+.187,s*.363-.094,z+2.378,half-.203,s*.363+.012,z+2.411,glow);
  f.box(-half+.148,-.921,z+2.292,-half+.723,-.829,z+2.583,signalRed);
  title(f,'TTC',-half+.438,-.923,z+2.357,.412,.128);
  f.box(-.849,-.923,z+2.301,half-.135,-.829,z+2.56,royal);
  title(f,name||'TTC',(half-.989)/2,-.928,z+2.351,Math.min(half+.526,(name||'TTC').length*.119),.136);
  f.box(-half+.194,.441,z+.864,-half+.925,.517,z+1.949,pale);
  f.wall(-half+.227,-half+.254+.788,.431,z+1.788,z+1.916,signalRed);
  for(let j=0;j<13;j++)f.wall(-half+.239,-half+.64+(j%3)*.095,.431,z+1.034+j*.051,z+1.049+j*.051,dark);
  // Overlapping transparent side panes are deliberately avoided at the
  // illuminated wayfinding poster.
  for(const s of two){
    f.box(s*.639-.033,.024,z-.046,s*.639+.033,.349,z+.438,steel);
  }
  for(let j=0;j<4;j++)f.box(-.91,.013+.103*j,z+.411,.91,.1+.103*j,z+.466,reed);
  emitter(p(0,0,z+2.35),4.3,19,0xffecd1);
}
function wayfinding(f,z,kind,name) {
  const w=kind==='notice'?.295:kind==='pillar'?.479:.66;
  const t=kind==='news'?1.32:kind==='notice'?2.09:2.59;
  f.box(-w*.84,-.133,z-.064,w*.84,.133,z+.189,ink);
  f.box(-w,-.085,z+.158,w,.085,z+t,steel);
  for(const s of two){
    const h=kind==='news'?.417:.558;
    f.box(-w+.042,.082*s-.022,z+h,w-.042,.082*s+.022,z+t-.262,kind==='ad'?royal:paper);
    f.box(-w+.031,.082*s-.019,z+t-.245,w-.031,.082*s+.019,z+t-.027,royal);
    if(s<0 && kind!=='news')title(f,kind==='pillar'?'TORONTO':kind==='ad'?'TO':'CITY',0,-.114,z+t-.196,Math.min(1.03,w*1.46),.114);
    for(let j=0;j<7;j++){
      const y=z+h+.062+(t-h-.392)*j/7;
      f.box(-w*.725,.11*s-.006,y,w*(.611-.132*(j%3)),.11*s+.006,y+.021,j%2?steel:tin);
    }
    if(kind==='pillar')f.box(-w*.25,.109*s-.008,z+h+.051,-w*.19,.109*s+.008,z+t-.315,amberRed);
  }
  f.box(-w-.019,-.135,z+t-.046,w+.019,.135,z+t+.035,dark);
}
export function furniture(){
  let last;
  westboundStop();
  for(const [name,row] of [...stations,...sohoStreet]) {
    if(name!==last)group('街具 · '+(last=name));
    const [x,y,dx,dy,style,a,b,c,d]=row;
    const z=fixtureFoot(x,y);
    const f=basis(x,y,dx,dy);
    if(name==='light'||name==='post'||name==='lamp')post(f,z,name);
    if(name==='signal'||name==='dual'){
      const sx=a>=0?1:-1,sy=b>=0?1:-1;
      const along= Math.abs(dx)>.65;
      const dir=along?v(0,-sx):v(sy,0);
      const s=along?-sy*sx:sx*sy;
      const q=(along?c:d)||'';
      mast(x,y,dir,s,q.toUpperCase().replace(/[^A-Z0-9 '.]/g,' '),along);
      if(name==='dual'){
        const p=f.p;
        rod(p(0,0,z+6.98),p(0,-1.67,z+7.491),.051,tin,7);
        f.box(-.159,-1.927,z+7.378,.159,-1.516,z+7.53,dark);
        f.box(-.141,-1.898,z+7.338,.141,-1.521,z+7.382,bulb);
      }
    }
    if(name==='stopPole')stopPole(f,z);
    if(name==='hydrant')hydrant(f,z);
    if(name==='shelter')shelter(f,z,/long|double|large|expanded/i.test(a),b);
    if(name==='bench')bench(f,z);
    if(name==='bin')litter(f,z,style);
    if(name==='ring')torontoPost(f,z);
    if(name==='rack')rack(f,z);
    if(['news','ad','pillar','notice'].includes(name))wayfinding(f,z,name,b);
  }
}
