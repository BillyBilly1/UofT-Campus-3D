// Provincial garage. Clip 25 at 709–715 s from Wellesley and the
// December 2024 construction bulletin show a glass shelter over one
// descending driveway. The east end of the sign reads entrance.
import { parkRamp as p,rampPoint,rampGrade as level } from '../../../../../simulation/campus/quad-park.js';
import { M,rod,quad,segment,letters,metal,emitter,aluminium } from '../../park-east/common.js';
import { flank,joint,nickel,satin,deep,carbon,cap } from './mac-stone.js';
const w=p.width,L=p.length;
const n=segment(rampPoint(0,0),rampPoint(w,0)),
  s=segment(rampPoint(w,L),rampPoint(0,L)),
  e=segment(rampPoint(w,0),rampPoint(w,L)),
  west=segment(rampPoint(0,L),rampPoint(0,0));
const asphalt=new M(0x454649,.0213),concrete=new M(0x99968f,.0214),
  paste=new M(0xcac4b9,.0214),curb=new M(0x908a83,.0216),dark=new M(0x252628,.33),
  seal=new M(0x171b1d,.37926),black=new M(0x17181a,.36),amber=new M(0xeebf40,.37),
  yellow=new M(0xf4da47,.42),red=new M(0xae2930,.31),green=new M(0x4ea477,1.24),
  lit=new M(0xffebc3,1.78),sign=new M(0xe5e3dd,.35),sky=new M(0x97aeb4,-6),
  membrane=new M(0xc4c5c1,.0219),weld=new M(0xa5a7a7,.0219);
function point(u,d,h=0){return n.at(u,level(d)+h,-d)}
function top(u,v,a,b,h,m){
  quad(point(u,b,h),point(v,b,h),point(v,a,h),point(u,a,h),m);
}
function line(u,v,z,h,d,t,m){
  n.ledge(u,v,z,h,-t,-d,m);
  quad(n.at(u,z,-t),n.at(v,z,-t),n.at(v,h,-t),n.at(u,h,-t),m);
}
function flankWall(f){
  const x=f.width,center=f===e;
  const paneEnds=[0,4.428,8.921,13.409,17.887,22.392,26.861,31.393,35.656,x];
  f.ledge(.013,x-.013,.109,1.062,-.485,-.003,concrete);
  f.ledge(.007,x-.007,1.049,1.218,-.513,.038,dark);
  f.ledge(.018,x-.018,3.894,4.518,-.533,.043,dark);
  f.ledge(-.006,x+.006,4.51,4.602,-.412,.069,nickel);
  for(let i=1;i<paneEnds.length;i++){
    const a=paneEnds[i-1],b=paneEnds[i],d=(b-a)/3;
    const centerline=a+.113;
    if(i>1)f.panel(a-.008,a+.008,.145,1.082,.003,joint);
    f.ledge(a,a+.241,.281,4.439,-.439,-.057,deep);
    for(let j=0;j<3;j++){
      const u=a+j*d;
      f.panel(u,u+d,1.198,3.913,-.162,sky);
      f.ledge(u-.029,u+.031,1.192,3.915,-.243,-.039,black);
      f.ledge(u-.016,u+.017,1.236,3.875,-.038,-.025,satin);
    }
    f.ledge(a,b,3.799,3.911,-.184,-.059,black);
    f.ledge(a,b,1.17,1.247,-.172,-.09,metal);
    if(i===3||i===7){
      const x=centerline+.331;
      f.panel(x,x+.418,1.871,2.457,-.146,paste);
      f.panel(x+.041,x+.372,2.341,2.431,-.14,red);
      // The small maintenance notice is illegible on the street footage.
    }
    f.panel(centerline-.009,centerline+.009,3.993,4.524,.047,black);
    if(i===2||i===6)for(const a of [.081,.162]) {
      const u=centerline+.371;
      rod(f.at(u,.717,.031),f.at(u,.717,.141),a*.622,metal,8);
    }
  }
  const inner=center?southEast():westInner();
  inner.panel(0,L,-4.876,1.098,-.008,curb);
  inner.ledge(0,L,1.087,1.238,-.072,.026,black);
  for(let i=0;i<12;i++){
    const d=1.011+i*2.879,x=center?L-d:d,z=level(d);
    inner.panel(x-.01,x+.01,z,1.08,.003,joint);
    inner.ledge(x-.181,x+.181,z+.406,z+.614,-.032,.026,black);
    inner.panel(x-.118,x+.118,z+.46,z+.559,.031,lit);
    if(i%3===0)emitter(inner.at(x,z+.531,.074),2.684,14,0xffeac9);
  }
}
const southEast=()=>segment(rampPoint(w-.479,L),rampPoint(w-.479,0));
const westInner=()=>segment(rampPoint(.479,0),rampPoint(.479,L));

function badge(x,z,parking){
  const a=n.at(x,z,.267);
  rod(a,n.at(x,z,.294),.158,sign,16);
  rod(n.at(x,z,.297),n.at(x,z,.303),.145,parking?carbon:red,16);
  if(parking)letters(n,'P',x,z-.086,.113,.178,.309,sign);
  else n.panel(x-.113,x+.113,z-.026,z+.027,.311,sign);
}
function gantry(){
  line(-.012,w+.012,3.953,4.521,-.131,.993,dark);
  line(-.043,w+.043,4.497,4.624,-.153,.344,nickel);
  line(.847,w-.949,3.981,4.61,-.221,.066,black);
  const slash=(u,z,h,d=.264)=>n.line(u+.052,z,u-.052,z+h,d,-.014,sign);
  letters(n,'RESTRICTED PARKING',6.281,4.372,2.029,.128,.234,sign);
  slash(5.181,4.374,.118);
  letters(n,'STATIONNEMENT RESTREINT',3.856,4.372,2.437,.125,.234,sign);
  letters(n,'RECEIVING',5.782,4.132,1.063,.131,.234,sign);
  slash(5.138,4.132,.129);
  letters(n,'LIVRAISONS',4.453,4.132,1.18,.129,.234,sign);
  badge(7.733,4.251,true);
  badge(2.313,4.251,false);
  for(const [u,l,r,a,b] of [[8.291,'ENTER','ENTRÉE',.438,.473],[1.823,'EXIT','SORTIE',.338,.462]]){
    letters(n,l,u,4.278,a,.093,.236,sign);
    letters(n,r.replace('É','E'),u,4.125,b,.091,.236,sign);
  }
  rod(n.at(8.198,4.229,.239),n.at(8.161,4.252,.239),.005,sign,4);
  // Suspended headroom beam. Clearance numerals are not legible.
  for(const u of [2.416,7.906])rod(n.at(u,3.996,.063),n.at(u,3.591,.057),.014,satin,5);
  line(2.078,8.274,3.58,3.872,-.117,.042,black);
  for(const u of [2.173,6.249])for(let i=0;i<9;i++) {
    const x=u+i*.203;
    quad(n.at(x+.101,3.598,.123),n.at(x,3.598,.123),n.at(x+.171,3.866,.123),n.at(x+.272,3.866,.123),amber);
  }
  line(4.224,6.174,3.514,3.895,-.158,-.081,dark);
  for(const [z,t,r] of [[3.748,'PARKING','STATIONNEMENT'],[3.608,'RECEIVING','LIVRAISONS']]){
    letters(n,t,5.744,z,.607,.068,.169,sign);
    slash(5.375,z,.061,.171);
    letters(n,r,4.883,z,.803,.068,.169,sign);
  }
  for(const u of [.231,.902]){
    line(u-.142,u+.142,.225,.351,-.711,-.272,concrete);
    rod(n.at(u,.291,.456),n.at(u,1.165,.456),.103,yellow,10);
    rod(n.at(u,1.132,.456),n.at(u,1.213,.456),.102,amber,10,.072);
  }
  line(-.032,1.128,.054,.274,-.835,.143,paste);
  for(const [u,v] of [[.014,.475],[w-.472,w-.014]]){
    line(u,v,.076,4.022,-.042,.461,deep);
    line(u+.059,v-.053,1.221,3.869,-.046,-.021,nickel);
  }
}
function back(){
  s.ledge(.003,w-.003,.121,1.284,-.411,.009,concrete);
  s.ledge(0,w,1.217,3.939,-.036,.014,seal);
  for(let i=0;i<6;i++){
    const x=w*i/6;
    s.ledge(x+.047,x+.142,1.198,3.849,-.111,.089,metal);
    s.ledge(x+.147,x+w/6-.016,1.271,3.799,.014,.077,nickel);
    for(let j=0;j<20;j++){
      const z=1.287+j*.125;
      s.ledge(x+.156,x+w/6-.028,z,z+.071,.072,.108,dark);
    }
  }
  s.ledge(-.04,w+.041,3.821,4.603,-.243,.107,metal);
}
export function garage(f) {
  if(f.n.y>.9)gantry();
  else if(f.n.y<-.9)back();
  else flankWall(f.n.x>0?e:west);
}
export function garageRoof(){
  driveway();
  roof();
}

function driveway(){
  const k=w*.5;
  const run=[-1.633,0,3.8,10.731,29.7,33.1,L-.091];
  for(let j=1;j<run.length;j++){
    const a=run[j-1],b=run[j];
    top(.364,w-.364,a,b,0,asphalt);
    if(j<2)continue;
    for(const u of [.462,w-.72,...(a>10?[k-.249]:[])]){
      const r=u===k-.249?u+.498:u+.271;
      top(u,r,a,b,.169,curb);
      for(const [x,y] of [[u,b],[r,a]]){
        const t=y===a?b:a;
        quad(point(x,y,-.082),point(x,t,-.082),point(x,t,.169),point(x,y,.169),concrete);
      }
    }
    if(a<10)top(k-.036,k+.036,a,b,.006,amber);
    const count=Math.ceil((b-a)/2.22);
    for(let i=0;i<count;i++){
      const d=a+(b-a)*i/count;
      top(.721,w-.721,d,d+.018,.003,seal);
    }
  }
  for(const d of [3.18,30.841]){
    top(.726,w-.711,d,d+.197,.009,black);
    for(let i=0;i<80;i++){
      const x=.751+i*.11;
      top(x,x+.042,d,d+.209,.013,nickel);
    }
  }
  const z=level(p.gate);
  line(.211,w-.217,z-.248,1.199,p.gate+.224,p.gate+.686,seal);
  for(const x of [.414,k,w-.415])line(x-.322,x+.322,z-.143,1.12,p.gate-.224,p.gate+.144,concrete);
  // The visible ramp ends at the paired access controls. No navigable
  // basement beyond the shutters. The turn and height are estimates.
  for(const x of [k*.5,k*1.5]){
    line(x-2.268,x+2.279,z,1.297,p.gate,p.gate+.248,deep);
    for(let j=0;j<30;j++) {
      const h=z+.168*j;
      line(x-2.25,x+2.245,h,h+.124,p.gate-.053,p.gate,nickel);
    }
    line(x-.123,x+.124,z+3.411,z+3.603,p.gate-.138,p.gate-.044,red);
  }
  line(.404,w-.406,z+4.352,1.217,p.gate-.084,p.gate+.132,concrete);
  line(.488,w-.491,1.084,3.865,p.gate+.247,L-.312,dark);
  for(const u of [k-2.316,k+2.315]){
    const x=u<k?k-.196:k+.19,z=level(11.782);
    line(x-.142,x+.142,z+.133,z+1.184,11.509,12.007,amber);
    line(x-.153,x+.153,z+.818,z+1.093,11.501,11.541,black);
    line(x-.033,x+.036,z+.948,z+1.013,11.494,11.503,green);
  }
  const h=level(10.741);
  line(k-.241,k+.241,h-.083,h+.187,10.742,10.888,curb);
  for(const u of [k-.147,k+.147]){
    rod(point(u,10.853,.156),point(u,10.853,.786),.063,yellow,8);
    rod(point(u,10.853,.603),point(u,10.853,.658),.067,black,8);
  }
  for(const u of [1.291,w-1.292])for(const d of [8.673,23.621]){
    line(u-.176,u+.176,3.643,3.758,d-.686,d+.671,satin);
    line(u-.145,u+.145,3.628,3.643,d-.591,d+.612,lit);
    emitter(n.at(u,3.557,-d),6.8,38,0xffefcd);
  }
  for(const u of [1.08,1.347,w-1.067])rod(n.at(u,3.739,-.682),n.at(u,3.753,-L+.233),.057,nickel,8);
}
function roof(){
  line(-.009,w+.009,4.317,4.517,.121,L-.088,concrete);
  line(.014,w-.021,4.515,4.601,.107,L-.061,membrane);
  for(let i=0;i<9;i++){
    const v=.642+i*4.487;
    line(.139,w-.141,3.936,4.365,v,v+.311,deep);
    line(.128,w-.136,3.913,3.967,v-.063,v+.353,metal);
    for(const u of [1.462,8.779]){
      line(u-.212,u+.212,4.147,4.454,v+.29,v+.713,metal);
      line(u-.168,u+.168,4.136,4.166,v+.321,v+.685,nickel);
    }
  }
  for(const u of [.031,w-.123])line(u,u+.096,4.548,4.671,.016,L,nickel);
  for(const d of [0,L-.108])line(.021,w-.022,4.575,4.659,d,d+.104,nickel);
  for(let i=0;i<10;i++)line(.286+i*1.05,.32+i*1.05,4.592,4.606,.127,L-.08,weld);
  for(const d of [5.053,11.849,19.553,25.736,31.169,37.311]){
    line(.178,w-.151,4.596,4.611,d,d+.038,weld);
    for(const u of [.323,w-.334]){
      rod(n.at(u,4.609,-d),n.at(u,4.642,-d),.111,deep,8);
      rod(n.at(u,4.642,-d),n.at(u,4.662,-d),.066,nickel,8);
    }
  }
  // Square curb at the south end of the canopy on the spring 2024
  // orthophoto. A central exhaust and a narrow service grate share it.
  line(3.216,7.366,4.603,4.799,32.954,36.594,deep);
  line(3.272,7.291,4.792,4.886,33.038,36.514,concrete);
  line(3.453,5.439,4.878,5.164,33.113,36.393,seal);
  for(let j=0;j<23;j++){
    const d=33.221+j*.131;
    line(3.513,5.372,5.147,5.291,d,d+.051,nickel);
  }
  for(const u of [3.571,4.484,5.313])line(u,u+.035,5.255,5.331,33.173,36.39,aluminium);
  line(5.627,7.167,4.873,5.167,33.124,36.386,joint);
  for(const d of [33.124,34.706])line(5.668,7.113,5.158,5.231,d+.062,d+1.593,cap);
  for(const [u,d] of [[3.677,27.16],[7.541,20.043],[5.331,6.155]]){
    rod(n.at(u,4.593,-d),n.at(u,4.642,-d),.127,weld,8);
    rod(n.at(u,4.64,-d),n.at(u,4.831,-d),.061,deep,8);
    rod(n.at(u,4.81,-d),n.at(u,4.867,-d),.09,aluminium,8);
  }
}
