// 518 Yonge showroom below Telomere Fitness. Window film, sloping
// turquoise fascia, training studio stair, indoor planting and upper
// curtains after the CBRE photograph at 522A, sheet 7. CBRE's plate
// shows the northern part, remaining equipment is reconstructed.
import { B,M,X,Y,Z,v,panel,plate,face,rod,quad,tri,lead,zinc,iron,cream,ash,oak,
  brass,group,emitter,glazing } from '../../axis-north/fabric.js';
import { label,ivory } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { cashier } from './bay-interiors.js';
import { effiEnds,show518,stairs518 } from './kitchen-site.js';
const ink=new M(0x152027,.355),tire=new M(0x201f21,.334),chrome=new M(0xb8bbc5,.447);
const foam=new M(0x463e3d,.308),grey=new M(0x70665f,.0214),white=new M(0xf0eee4,.309);
const light=new M(0xfff4da,1.291),green=new M(0x46bbb2,.373),orange=new M(0xea5719,.365);
const gold=new M(0xdda62c,.376),petrol=new M(0x285496,.351),plain=new M(0xd8d5ce,.0214);
const chalk=new M(0xc5baa5,.0216),mist=glazing(-8),smoke=glazing(-7);
const fern=new M(0x407246,.0212),overcast=new M(0xbcbcb8,.0212);
const back=new M(0x39414c,.37915),rubber=new M(0x454445,.0219);
function loop(x,y,z,r,radius,m,n=18){
  const p=i=>v(x+r*Math.cos(Math.PI*2*i/n),y,z+r*Math.sin(Math.PI*2*i/n));
  for(let j=0;j<n;j++)rod(p(j),p(j+1),radius,m,5);
}
function wheel(x,fine){
  const n=fine?22:9,z=.307;
  const p=(i,r,t=0)=>v(x+r*Math.cos(Math.PI*2*i/n),t,z+r*Math.sin(Math.PI*2*i/n));
  const rings=fine?[[.242,-.041],[.286,-.047],[.313,-.021],[.313,.021],
    [.286,.047],[.242,.041],[.235,0]]:[[.234,-.035],[.31,-.023],[.31,.029],[.234,.035]];
  for(let i=0;i<n;i++){
    for(let j=0;j<rings.length;j++){
      const a=rings[j],b=rings[(j+1)%rings.length];
      quad(p(i,...a),p(i+1,...a),p(i+1,...b),p(i,...b),j===rings.length-1?lead:tire);
    }
    if(fine){
      rod(p(i,.239,-.039),p(i+1,.239,-.039),.012,zinc,4);
      rod(p(i,.227,-.019),p(i+1,.037,-.053),.005,chrome,4);
    }
  }
  rod(v(x,-.067,z),v(x,.062,z),.057,lead,8);
  if(fine){
    rod(v(x,-.071,z),v(x,-.044,z),.091,zinc,12);
    rod(v(x,-.083,z),v(x,-.068,z),.031,ink,8);
    for(let i=0;i<n;i+=3)rod(p(i,.064,-.071),p(i,.064,-.077),.015,lead,6);
  }
}
function cycle(paint,step){
  return fine=>{
    wheel(-.559,fine);wheel(.594,fine);
    const seat=v(-.209,-.022,.907),hub=v(-.061,-.022,.303),fork=v(.411,-.022,.878);
    rod(v(-.561,-.059,.307),hub,.026,paint,6);
    rod(v(-.561,-.059,.307),seat,.017,paint,6);
    rod(hub,seat,.024,lead,6);
    rod(hub,fork,.049,paint,7);
    rod(v(.038,-.018,.439),v(.329,-.018,.786),.061,ink,7);
    if(!step)rod(v(-.194,-.017,.84),fork,.031,paint,6);
    rod(v(.431,-.061,.827),v(.595,-.062,.311),.029,paint,6);
    rod(v(.372,-.022,1.078),fork,.022,ink,6);
    rod(v(.351,-.263,1.071),v(.351,.231,1.071),.019,ink,6);
    B(-.343,-.085,.889,-.091,.092,.942,tire);
    B(-.601,-.081,.651,-.283,.096,.685,lead);
    B(-.568,-.074,.528,-.347,.056,.65,ink);
    if(!fine)return;
    for(const x of [-.586,-.329])rod(v(x,-.067,.673),v(-.552,-.056,.311),.014,lead,5);
    for(const y of [-.27,.23])rod(v(.289,y,1.081),v(.361,y,1.082),.031,tire,6);
    rod(v(.482,-.035,.778),v(.608,-.036,.778),.046,lead,7);
    rod(v(.601,-.036,.778),v(.615,-.036,.778),.037,cream,8);
    rod(v(-.076,-.064,.303),v(-.076,-.093,.303),.089,ink,12);
    rod(v(-.093,-.087,.287),v(-.061,-.11,.169),.013,zinc,5);
    B(-.112,-.177,.146,.022,-.102,.183,tire);
    for(const c of [.243,.364])rod(v(-.557,-.064,c),v(-.07,-.073,c),.007,lead,4);
    B(-.639,-.081,.642,-.589,-.063,.703,orange);
    rod(fork,v(.154,-.114,1.036),.009,tire,6);
    rod(v(.154,-.114,1.036),v(.27,-.224,1.09),.009,tire,6);
    B(-.731,-.162,-.023,-.471,.13,.021,zinc);
  };
}
const city=cycle(green,true),work=cycle(white,false),touring=cycle(orange,false);
function plant(x,d,z,h){
  rod(v(x,d,z),v(x,d,z+.211),.097,white,9,.153);
  for(const [a,b,k]of [[-.267,.133,.822],[.131,.071,.756],[.218,-.145,.944],
    [-.116,-.182,.881],[-.124,.174,.554],[.239,.224,.601]]){
    const base=v(x,d,z+.171),tip=v(x+a,d+b,z+k*h);
    const m=base.add(tip.sub(base).scale(.526));
    const e=v(.086,.059,.033);
    rod(base,tip,.009,fern,5);
    tri(base,m.add(e),tip,fern);tri(base,tip,m.sub(e),fern);
    tri(tip,m.add(e),base,fern);tri(tip,base,m.sub(e),fern);
  }
}
function fitnessLogo(x,y,z,w,h){
  B(x-w/2,y,z,x+w/2,y+.121,z+h,white);
  B(x-w/2,y-.023,z+.016,x+w/2,y+.137,z+.036,lead);
  label('FITNESS',x-.122*w,y-.025,z+h*.72,w*.32,h*.129,petrol);
  label('TELOMERE',x-.09*w,y-.022,z+h*.381,w*.737,h*.28,petrol,.117);
  constantMark(x+w*.381,y-.041,z+.563*h,.209*h);
  label('TRAINING',x,y-.022,z+.129*h,w*.531,.105*h,ink);
}
function constantMark(x,y,z,r){
  loop(x,y,z,r,.014,petrol,21);
  rod(v(x-r*.168,y,z-.753*r),v(x+.281*r,y,z+.828*r),.023,petrol,6);
  rod(v(x-r*.816,y,z+.189*r),v(x+r*.819,y,z+.189*r),.021,petrol,6);
}
// The 518 sign has a heavy forward rake and a separate yellow cut
// through the centre of each F. Stack the strokes above a deep return.
function bikeWord(fine){
  const letter={
    E:['99 09 00 90','05 75'],F:['99 09 00','05 75'],I:['49 40'],
    B:['00 09 69 88 86 75 05','65 94 91 70 00'],K:['09 00','99 05 90'],
  };
  let x=.182;
  for(const c of 'EFFI BIKE'){
    if(c===' '){x+=.262;continue;}
    const w=c==='I'?.137:.423,h=c==='E'&&x<1?.462:.413;
    for(const line of letter[c]){
      const points=line.split(' ').map(p=>v(x+w*Number(p[0])/9+.245*Number(p[1])/9,-.018,h*Number(p[1])/9));
      for(let j=1;j<points.length;j++){
        const a=points[j-1],b=points[j],d=b.sub(a).unit(),q=d.cross(Y).scale(.049);
        const l=a.sub(d.scale(.019)),r=b.add(d.scale(.019));
        quad(l.sub(q),r.sub(q),r.add(q),l.add(q),ivory);
        if(fine)for(const k of [-1,1]){
          const u=l.add(q.scale(k)),t=r.add(q.scale(k));
          quad(u,t,t.add(Y.scale(.084)),u.add(Y.scale(.084)),chrome);
        }
      }
    }
    if(c==='F')panel(x+.35,x+.52,-.041,.178,.271,gold);
    x+=w+.19;
  }
}
function showroom(w,fit){
  const [l,r,d]=show518,[a,b,q]=stairs518;
  B(.041,.036,.118,w-.019,8.097,.217,rubber);
  B(.032,-.012,2.909,w-.031,8.079,3.158,plain);
  B(.027,.087,.149,.101,8.133,2.913,chalk);
  B(6.893,.019,.165,7.022,8.154,2.97,ink);
  B(6.903,.022,.168,a+.017,.193,2.914,ink);
  B(b-.022,.036,.184,w,.191,3.11,ink);
  B(w-.146,.041,.166,w,7.39,2.961,plain);
  B(.027,7.933,.184,w-.028,8.096,2.953,foam);
  for(const x of [l+.267,3.381,5.524]){
    for(const y of [1.331,3.619,5.931]){
      B(x-.316,y-.227,2.831,x+.333,y+.217,2.919,zinc);
      B(x-.281,y-.212,2.812,x+.302,y+.196,2.84,light);
    }
  }
  B(.246,5.792,.197,2.529,6.581,1.096,ink);
  B(.187,5.777,1.016,2.561,6.614,1.129,oak);
  cashier(1.644,5.998,1.146);
  B(.393,7.883,1.311,3.169,8.007,2.446,green);
  label('EFFI',1.674,7.841,1.678,1.247,.497,white,.289);
  for(const [i,craft]of [work,city,touring].entries()){
    fit(craft,5.468,1.008+1.407*i,.241,1.071,.986,38);
    fit(craft,1.076,1.344+1.341*i,.247,.952,.923,36);
  }
  // Separate rack of helmets and a small folded charger on the rear
  // wall. Only the closest displays need individual wheel spokes.
  for(const z of [1.137,1.729,2.334]){
    B(4.066,7.308,z,6.447,7.924,z+.054,lead);
    for(const [j,m]of [white,orange,ink,green].entries()){
      const x=4.307+j*.567;
      rod(v(x,7.538,z+.039),v(x,7.535,z+.202),.161,m,9,.122);
      B(x-.078,7.387,z+.074,x+.129,7.569,z+.177,ink);
    }
  }
  for(const [x,t]of [[.19,l],[r,6.749]]){
    B(x,.027,.132,t,.327,.359,base);
    panel(x,t,.114,.351,2.811,mist);
    for(const u of [x,t])B(u-.041,.021,.167,u+.039,.273,2.909,zinc);
    B(x,-.018,2.764,t,.174,2.824,lead);
    B(x,.027,.331,t,.231,.419,lead);
  }
  B(5.536,.033,.314,5.571,.198,2.803,lead);
  B(.009,.007,.103,.181,.303,2.994,ink);
  B(6.749,.011,.137,6.929,.299,3.012,ink);
  for(const x of [l,r]){
    B(x-.053,.001,.202,x+.047,d+.067,2.794,lead);
    B(x-.065,-.028,.191,x+.057,.231,.337,iron);
  }
  for(const x of [l+.034,(l+r)/2,r-.034])B(x-.042,d-.067,.214,x+.048,d+.047,2.614,zinc);
  B(l,d-.056,2.449,r,d+.097,2.519,zinc);
  B(l,d-.046,.211,r,d+.069,.354,zinc);
  panel(l,r,d,.348,2.841,mist);
  for(const x of [(l+r)/2-.131,(l+r)/2+.136])rod(v(x,d-.087,.981),v(x,d-.087,1.529),.024,iron,6);
  B(l+.137,d-.108,1.464,l+.662,d-.061,1.856,paper);
  label('518',l+.405,d-.124,1.578,.322,.163,ink);
  // Telomere occupies a separate stair, visible behind black glazing.
  for(const x of [a,b])B(x-.039,.001,.164,x+.041,q+.149,2.861,ink);
  B(a,-.027,2.476,b+.016,.383,2.916,ink);
  B(a+.014,q-.064,.147,b-.021,q+.086,.273,ash);
  panel(a,b,q-.021,.277,2.442,smoke);
  for(let i=0;i<15;i++){
    const y=q+i*.263,t=.238+i*.168;
    B(a-.035,y,.128,b+.039,y+.281,t,foam);
    B(a-.043,y-.02,t-.041,b+.022,y+.051,t+.022,lead);
  }
  rod(v(a+.123,q,1.097),v(a+.123,q+3.996,3.651),.031,zinc,7);
  B(7.073,-.113,1.104,7.516,.053,1.896,oak);
  panel(7.113,7.46,-.134,1.143,1.863,cream);
  label('518A',(a+b)/2,-.041,2.59,.362,.127,ivory);
  B(.029,-.193,2.889,6.913,.129,3.937,green);
  B(.039,-.263,2.844,6.943,.112,2.938,ink);
  B(.019,-.217,3.944,w-.031,.13,4.033,lead);
  fit(bikeWord,.69,-.267,3.172,1,1.028,58);
  label('518',5.991,-.236,3.247,.644,.182,gold);
  fitnessLogo(7.958,-.184,2.893,2.13,1.021);
  emitter(v(2.164,1.898,2.534),5.489,51,0xf2f7ff,2);
  emitter(v(5.379,3.841,2.38),5.431,55,0xddfcff,2);
}
const paper=new M(0xe1ccad,.338),base=new M(0x262628,.341);
function curtain(x,left,right,bottom,top,y,tied){
  // Pairs of drawn sheers alternate with visible tied sections in the
  // upper storey. Opening width comes from the surviving mullion grid.
  for(const [a,b,c,d]of [[left,x-.013,left+.196,left+.468],[x+.013,right,right-.468,right-.196]]){
    const part=(i,j)=>{
      const k=i/11,t=j===0?0:j===1?.327:1;
      const s=tied&&j<2?c+(d-c)*k+(j===0?(k-.5)*.373:0):a+(b-a)*k;
      return v(s,y+(i%2?.073:.016),bottom+(top-bottom)*t);
    };
    for(let i=0;i<11;i++)for(let j=0;j<2;j++)quad(part(i,j),part(i+1,j),part(i+1,j+1),part(i,j+1),overcast);
    if(tied)rod(v(c-.048,y+.018,bottom+.327*(top-bottom)),v(d+.043,y+.019,bottom+.327*(top-bottom)),.019,ash,6);
  }
}
function studio(w){
  for(const x of [.166,w-.168]){
    B(x-.174,-.061,4.014,x+.162,.397,11.692,plain);
    for(const z of [5.533,7.44,9.596,11.241])B(x-.172,-.073,z,x+.167,.171,z+.027,grey);
  }
  for(const [i,b,t]of [[0,4.016,7.032],[1,7.873,10.643]]){
    B(.306,.126,b,w-.324,6.911,b+.142,rubber);
    B(.309,.097,t-.121,w-.323,6.93,t,plain);
    B(.315,6.866,b,w-.318,7.012,t,back);
    for(const x of [.34,w-.362])B(x-.039,.04,b,x+.047,6.939,t,grey);
    for(const x of [.347,2.433,4.496,6.625,w-.34])B(x-.046,.083,b,x+.047,.281,t,lead);
    B(.324,.063,b+.073,w-.342,.353,b+.159,lead);
    B(.341,.081,t-.167,w-.326,.248,t-.061,lead);
    panel(.329,w-.338,.237,b+.118,t-.135,smoke);
    for(const x of [2.63,5.727,7.917])B(x-.346,3.358,t-.143,x+.342,3.463,t-.101,light);
    if(i===0){
      for(const x of [.892,2.847,4.328,5.787,8.088])plant(x,.783,4.384,x>6?1.579:1.067);
      B(.376,.348,4.19,w-.407,1.094,4.419,oak);
      for(const x of [2.378,5.656,7.204])B(x-.144,2.163,b+.134,x+.146,2.646,t-.121,foam);
      loop(6.701,2.961,5.027,.422,.067,lead,12);
      loop(5.343,2.943,5.022,.422,.066,lead,12);
      B(4.762,2.433,4.182,7.621,3.483,4.381,iron);
      rod(v(7.001,2.862,4.377),v(7.309,2.818,5.471),.057,iron,7);
      B(7.101,2.664,5.369,7.749,2.743,5.869,ink);
      for(const x of [1.058,2.367])for(const z of [4.811,5.332,5.867]){
        rod(v(x-.439,2.553,z),v(x+.469,2.553,z),.024,zinc,7);
        for(const t of [x-.264,x+.272])B(t-.079,2.472,z-.183,t+.094,2.661,z+.176,ink);
      }
      fitnessLogo(5.204,.007,5.952,3.584,.917);
      B(7.024,-.029,5.962,8.081,.111,6.829,white);
      for(let i=0;i<4;i++)panel(7.141,7.991,-.047,6.078+i*.154,6.114+i*.154,petrol);
    }else{
      curtain(1.364,.432,2.393,8.131,10.551,.589,false);
      curtain(3.448,2.488,4.432,8.119,10.544,.652,true);
      curtain(5.598,4.566,6.561,8.107,10.547,.639,false);
      curtain(7.702,6.693,8.642,8.136,10.549,.603,true);
    }
  }
  B(.352,.013,7.004,w-.319,.686,7.211,oak);
  B(.326,.044,7.167,w-.341,.341,7.869,lead);
  B(.362,.026,7.232,w-.367,.191,7.846,mist);
  B(.292,-.074,7.861,w-.325,.148,7.947,zinc);
  for(const x of [.411,2.449,4.501,6.636,w-.39]){
    B(x-.041,-.019,7.087,x+.04,.18,7.894,zinc);
    B(x-.034,.083,7.718,x+.036,.214,7.834,ash);
  }
  B(.009,-.041,10.591,w-.014,.233,11.728,plain);
  for(const x of [.373,2.44,4.513,6.673,w-.394])B(x-.014,-.053,10.633,x+.026,.036,11.686,grey);
  B(-.025,-.094,11.661,w+.033,.309,11.782,lead);
}
export function effi(){
  group('央街电助力车展厅和健身房 · EFFI Bike and Telomere Fitness, 518–520 Yonge');
  elevation(...effiEnds,(w,fit)=>{showroom(w,fit);studio(w)});
}
