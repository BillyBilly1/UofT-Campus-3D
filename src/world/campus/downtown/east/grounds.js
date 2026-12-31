import {
  M,v,B,group,slab,plate,strip,rod,tube,pole,quad,tri,span,bay,ccw,TAU,disk,
  concrete,steel,aluminium,nickel,bronze,brass,white,warm,led,sand,grout,teak,emitter,Dice,type,
} from './construction.js';
import { plaza,archer } from './civic-plan.js';
import { civicPlanting,lowerSeats,bikeRacks,bubblers,info,bins } from './sites.js';
import { hills,memorials } from './garden-plan.js';
import { lawns } from './osm-civic.js';
import { plantBed,hull,pebbles,slate,granite,gravel,bronzeGreen,black,turf,soil,patina } from './garden-kit.js';
import { civicSeat,civicBin } from './seats.js';
import { inside } from './navigation.js';
const metal=new M(0x737875,.483), resin=new M(0x5b554b,.34), reed=new M(0x856738,.023),
  ash=new M(0x9f997f,.0214), night=new M(0x2f414b,.416), navy=new M(0x284667,.323),
  grass=new M(0x727943,.023),mulch=new M(0x735547,.0216),plane=new M(0x999989,.0214);
function treeWell(x,y){
  const z=plaza+.019;
  B(x-.729,y-.72,plaza-.023,x+.728,y+.722,z,granite);
  B(x-.677,y-.667,z,x+.679,y+.667,z+.016,soil);
  for(const s of [-1,1]){
    const d=s*.497;
    for(let i=0;i<16;i++){
      const t=-.661+i*.082;
      B(x+t,y+d-.158,z+.016,x+t+.063,y+d+.164,z+.029,metal);
      if(i>3&&i<12)B(x+d-.163,y+t,z+.016,x+d+.164,y+t+.061,z+.029,metal);
    }
  }
}
function lawnBeds(){
  group('Nathan Phillips Square • Queen grove and Law Courts planting');
  for(const [key,p] of Object.entries(lawns)){
    if(+key>900000000){
      plantBed(p,plaza+.109,+key,1.189,true);continue;
    }
    const m=+key===198501629?mulch:+key===198502996?grass:turf;
    slab(p,plaza-.003,plaza+.096,m,slate,null);
    strip(p,.037,-.057,plaza-.002,plaza+.141,pebbles,granite,null,true);
  }
  for(const [x,y] of civicPlanting){
    if(x<1169||y< -1399||x<1190&&y<-1245)continue;
    if(!Object.values(lawns).some(p=>inside(x,y,p)))treeWell(x,y);
  }
  for(const [x,y] of civicPlanting) {
    if(x<1212||x>1279||y> -1403)continue;
    const p=disk(x,y,.831,23);
    plate(p,plaza+.12,soil);
    strip(p,.017,-.074,plaza+.096,plaza+.138,slate,slate,null,true);
  }
  // The east-west retaining bench faces the Queen Street sidewalk.
  for(let j=0;j<17;j++) {
    const l=1233.71+j*3.344,r=l+3.332,y=-1428.351+j*.016;
    B(l,y,plaza,r,y+.58,plaza+.328,granite);
    B(l-.012,y-.035,plaza+.326,r+.004,y+.638,plaza+.417,sand);
    B(l+.822,y-.027,plaza+.139,r-.732,y,plaza+.224,night);
    if(j%3===1)B(l+.841,y-.033,plaza+.159,r-.757,y-.027,plaza+.209,warm);
  }
}
function racks(x,y,a,n){
  span([x,y],[x+Math.cos(a),y+Math.sin(a)],()=>{
    const z=plaza;
    if(n===1){
      pole(0,0,z,z+.918,.032,aluminium,9);
      pole(0,0,z,z+.053,.101,steel,9);
      for(let j=0;j<18;j++){
        const pt=k=>v(.257*Math.cos(TAU*k/18),0,z+.557+.257*Math.sin(TAU*k/18));
        tube(pt(j),pt(j+1),.026,nickel,6);
      }
      B(-.054,-.05,z+.856,.052,.05,z+.912,brass);return;
    }
    const w=n*1.067;
    for(const d of [-.253,.253])B(-w*.5,d-.043,z,w*.5,d+.037,z+.058,steel);
    for(let i=0;i<n*2;i++){
      const x=(i+.5)*.5335-w*.5;
      const parts=[[0,-.255,0],[.03,-.241,.397],[.042,-.151,.741],[.053,-.076,.832],
        [.063,.041,.851],[.081,.147,.802],[.097,.233,.609],[.115,.255,.022]];
      const p=j=>v(x+parts[j][0],parts[j][1],z+parts[j][2]);
      for(let j=0;j+1<parts.length;j++)tube(p(j),p(j+1),.022,nickel,6);
    }
  });
}
function drink(x,y){
  const z=plaza;
  pole(x,y,z,z+.108,.237,steel,12);
  pole(x,y,z+.088,z+.977,.178,nickel,16);
  for(const [u,h] of [[x,.979],[x-.313,.763]]){
    const t=z+h;
    hull([[u,y,t-.135,.104,.108],[u,y,t-.119,.174,.167],
      [u,y,t-.071,.222,.19],[u,y,t,.234,.19]],metal,13);
    pole(u,y,t,t+.006,.156,steel,13);
    pole(u+.091,y+.111,t-.008,t+.093,.036,aluminium,8);
    tube(v(u+.091,y+.111,t+.087),v(u+.059,y+.066,t+.116),.026,aluminium,6);
    B(u+.077,y-.174,t-.098,u+.118,y-.146,t-.028,navy);
  }
  B(x-.349,y-.076,z+.556,x,y+.078,z+.686,steel);
}
function wayfinding(){
  span(info[0],info[1],n=>{
    B(0,-.141,plaza,n,.12,plaza+2.861,steel);
    B(0,-.153,plaza+.349,n,.131,plaza+2.533,night);
    B(.036,-.173,plaza+.624,n-.037,.137,plaza+2.042,sand);
    for(let j=0;j<7;j++)B(.144,-.179,plaza+.744+.177*j,n-.086,-.175,plaza+.751+.177*j,slate);
    for(let j=0;j<4;j++)B(.166+j*.246,-.18,plaza+.699,.18+j*.246,-.171,plaza+1.801,grout);
    B(.546,-.182,plaza+1.256,.94,-.163,plaza+1.486,navy);
    type('TORONTO',n*.5,-.174,plaza+2.347,n*.695,.129,white,1,.014,metal);
    B(.095,-.131,plaza+2.698,n-.093,-.064,plaza+2.735,led);
  });
}
function plinth(x,y){
  const rng=new Dice(1966);
  B(x-3.954,y-3.937,plaza,x+3.963,y+3.984,plaza+.044,pebbles);
  for(let i=0;i<736;i++){
    const u=rng.sample(-3.894,3.894),t=rng.sample(-3.829,3.912);
    if(u*u+t*t<2.14**2)continue;
    const r=rng.sample(.025,.076);
    pole(x+u,y+t,plaza+.037,plaza+.05+r*.295,r,rng.pick([ash,pebbles,slate,concrete,gravel]),5);
  }
  pole(x,y,plaza+.015,plaza+.394,2.077,granite,48);
  pole(x,y,plaza+.389,plaza+.419,2.081,sand,48);
  for(let j=0;j<6;j++) {
    const a=TAU*j/6,u=x+Math.cos(a)*1.703,t=y+Math.sin(a)*1.703;
    pole(u,t,plaza+.411,plaza+.427,.164,steel,14);
    pole(u,t,plaza+.426,plaza+.437,.116,warm,14);
    for(const d of [-.071,0,.071])B(u-.096,t+d-.009,plaza+.435,u+.096,t+d+.008,plaza+.449,nickel);
  }
}
function sculpture(){
  group('Civic court • bronze forms and inset lights');
  const [x,y]=archer;plinth(x,y);
  const z=plaza+.417;
  span([x,y],[x+.901,y-.435],()=>{
    const metal=new M(0x515e59,.491),edge=new M(0x464843,.474),
      verdigris=[0x4a5651,0x4a615a,0x4f6359,0x506860,0x517367,0x588275].map(c=>new M(c,.488));
    // Interpolate the changes in curvature between optically surveyed
    // stations. The lower arch and the oblique upper arm have separate
    // profiles, the lower one rolling up into the shoulder on the rear.
    function resample(path){
      const a=[];
      for(let i=0;i<path.length-1;i++){
        const p=path[Math.max(0,i-1)],q=path[i],r=path[i+1],s=path[Math.min(path.length-1,i+2)];
        a.push(q,q.map((u,j)=>u*.5625+r[j]*.5625-.0625*(p[j]+s[j])));
      }
      a.push(path[path.length-1]);
      return a;
    }
    function tone(p){
      const h=p.z-z,u=p.x,t=p.y;
      const d=Math.cos(h*6.17+t*2.31)*.296+Math.sin(11.927*u+21*t+14.1*h)*.167+
        Math.cos(15*h-8*u-4*t)*.133+Math.min(.54,h*.17);
      return verdigris[Math.max(0,Math.min(5,Math.floor(1.59+d*3.186)))];
    }
    function bent(path,rot=false,n=36,cap=metal){
      const frames=resample(path);
      function p(k,j){
        const [u,t,h,r,s]=frames[k],a=TAU*j/n;
        return rot?v(u,t+r*Math.cos(a),z+h+s*Math.sin(a)):v(u+r*Math.cos(a),t+s*Math.sin(a),z+h);
      }
      for(let j=0;j<n;j++){
        for(let k=1;k<frames.length;k++){
          const a=p(k-1,j),b=p(k-1,j+1),c=p(k,j+1),d=p(k,j);
          quad(a,b,c,d,tone(a));
        }
        const k=frames.length-1,[u,t,h]=frames[k];
        tri(v(u,t,z+h),p(k,j),p(k,j+1),cap);
      }
    }
    bent([[-.547,-.39,0,.038,.151],[-.772,-.317,.137,.24,.278],[-1.055,-.286,.486,.465,.416],
      [-1.143,-.236,.84,.579,.498],[-1.246,-.218,1.266,.686,.646],[-1.236,-.096,1.65,.777,.742],
      [-1.19,.021,1.993,.844,.727],[-1.142,.068,2.271,.813,.621],[-1.137,.088,2.634,.765,.552],
      [-1.085,.116,2.941,.708,.492],[-.919,.148,3.197,.578,.409],[-.735,.204,3.359,.428,.321],
      [-.593,.24,3.437,.29,.221],[-.492,.268,3.464,.174,.117]]);
    bent([[.443,.447,0,.381,.318],[.461,.437,.229,.37,.335],[.461,.408,.497,.43,.341],
      [.506,.418,.754,.542,.411],[.529,.415,.916,.625,.482],[.523,.417,1.115,.767,.563],
      [.412,.419,1.372,.997,.632],[.397,.426,1.57,1.047,.639],[.551,.443,1.847,.878,.603],
      [.727,.512,2.046,.713,.512],[.942,.557,2.237,.549,.469],[1.061,.603,2.547,.475,.429],
      [1.159,.648,2.942,.411,.391],[1.19,.673,3.236,.374,.331]]);
    bent([[-1.34,.145,1.456,.412,.56],[-1.118,.189,1.52,.578,.739],
      [-.857,.196,1.509,.633,.788],[-.642,.188,1.432,.672,.769],
      [-.522,.178,1.371,.687,.706],[-.368,.188,1.343,.681,.628],
      [-.163,.217,1.321,.694,.563],[.082,.264,1.285,.691,.556],
      [.241,.344,1.254,.654,.648],[.413,.389,1.235,.616,.706],[.649,.416,1.255,.502,.647]],true);
    bent([[-.926,-.097,1.88,.519,.682],[-.597,-.153,1.946,.588,.559],
      [-.303,-.328,2.012,.514,.44],[.083,-.434,2.034,.518,.401],[.424,-.541,1.993,.554,.398],
      [.873,-.751,1.837,.562,.427],[1.439,-.918,1.751,.587,.463],[1.681,-.982,1.716,.612,.472],
      [1.801,-1.016,1.694,.577,.464],[1.894,-1.037,1.677,.48,.427]],true,40,edge);
    bent([[-.729,-.473,2.01,.577,.589],[-.637,-.544,2.031,.583,.636],
      [-.541,-.61,2.06,.558,.663],[-.442,-.644,2.074,.537,.666],
      [-.346,-.64,2.089,.463,.626],[-.228,-.596,2.074,.297,.431]],true,32,patina);
  });
}
export function civicGrounds(){
  lawnBeds();
  group('Nathan Phillips Square • seats, drinking fountains and bicycle racks');
  for(const q of lowerSeats)civicSeat(...q);
  for(const q of bins)civicBin(...q,plaza);
  for(const q of bubblers)drink(...q);
  for(const q of bikeRacks)racks(...q);
  wayfinding();
  sculpture();
}
