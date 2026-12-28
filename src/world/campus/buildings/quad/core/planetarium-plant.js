import { scene } from "../../../../../engine/geometry/context.js";
// At 90 Queen's Park the hook and the two demolition tools are at rest.
// Chassis positions follow the May 12 overhead. Slew, boom elevations,
// counterweights and the visible lettering follow the May 17 street view.
import { M, B, v, X, Y, Z, quad, rod, place, segment, letters, group } from '../../park-east/common.js';
import { inscription } from '../../bloor/detail.js';
import { zinc, lead, iron, sides } from './joinery.js';
import { boxSection, silver, glass, black, graphite, nickel } from './sport.js';
import { fit } from './fittings.js';

const white=new M(0xdedfdc,.39), paint=new M(0xc9cccc,.38), red=new M(0xae1c2c,.36),
  burgundy=new M(0x8c0b1d,.31), yellow=new M(0xe4a028,.33), amber=new M(0xd17b21,.29),
  tyre=new M(0x282727,.23), dirt=new M(0x72695d,.24), steel=new M(0x555457,.43),
  oak=new M(0x9e7854,.0218), chrome=new M(0xb0b6bb,.62), tackle=new M(0x903532,.39),
  block=new M(0x393939,.25), rubber=new M(0x252729,.24), blue=new M(0x1c344f,.34);
const axis=t=>v(Math.cos(t),Math.sin(t));
const between=(a,b,i)=>a.add(b.sub(a).scale(i));
function pin(at,w,r,m){
  rod(at.sub(Y.scale(w)),at.add(Y.scale(w)),r,m,12);
  for(const s of sides)rod(at.add(Y.scale(s*w)),at.add(Y.scale(s*(w+.039))),r*.626,chrome,9);
}
function ram(a,b,r,m,k=.618){
  const t=b.sub(a).unit();
  rod(a,between(a,b,k),r,m,9);
  rod(between(a,b,k-.012),between(a,b,k).add(t.scale(.124)),r*1.078,steel,9);
  rod(between(a,b,k),b,r*.668,chrome,9);
  pin(a,r+.043,r*1.14,iron);pin(b,r+.036,r*.993,lead);
}
// Each tapered box has two flanges. XZ is the pivot plane of the boom.
function girder(a,b,w,d,e,m){
  const n=b.sub(a).unit().cross(Y),q=Y.scale(w*.5);
  const edges=(p,h)=>[p.add(q).add(n.scale(h)),p.sub(q).add(n.scale(h)),
    p.sub(q).sub(n.scale(h)),p.add(q).sub(n.scale(h))];
  const u=edges(a,d/2),t=edges(b,e/2);
  for(let i=0;i<4;i++){const j=(i+1)%4;quad(u[i],u[j],t[j],t[i],m);}
  quad(...u.reverse(),m);quad(...t,m);
}
// Empty operator compartment. Roof guards over the windshield of the
// high reach machine enclose clear panes and a tilting console.
function cab(x,y,z,l,w,h,m,guards=false){
  const a=x-l/2,b=x+l/2,c=y-w/2,d=y+w/2,t=z+h;
  B(a,c,z,b,d,z+.465,m);
  B(a+.06,c+.062,z+.454,b-.038,d-.062,z+.491,black);
  B(a-.043,c-.047,t-.117,b+.077,d+.047,t,m);
  B(a-.031,c-.026,t-.187,b+.046,d+.029,t-.115,iron);
  B(a+.076,y-.236,z+.49,x+.116,y+.236,z+.727,graphite);
  B(a+.128,y-.229,z+.709,a+.268,y+.229,t-.437,rubber);
  B(b-.334,c+.062,z+.479,b-.068,d-.062,z+.866,iron);
  for(const u of [a+.042,b-.047]){
    for(const r of [c+.041,d-.042])B(u-.039,r-.038,z+.388,u+.039,r+.038,t-.124,iron);
    B(u-.009,c+.046,z+.431,u+.009,d-.046,t-.175,glass);
    B(u-.057,c+.041,z+.446,u+.059,d-.039,z+.514,black);
  }
  for(const r of [c+.033,d-.031]){
    B(a+.046,r-.008,z+.459,b-.047,r+.008,t-.171,glass);
    for(const u of [x-.191,a+.156])B(u-.018,r-.032,z+.423,u+.018,r+.031,t-.172,iron);
    B(a+.09,r-.046,z+.457,b-.088,r+.044,z+.5,black);
    B(b-.425,r-.069,z+.532,b-.226,r+.061,z+.564,zinc);
    rod(v(b-.16,r,t-.317),v(b+.12,r+(r>y?.172:-.172),t-.322),.022,steel,5);
    B(b+.099,r+(r>y?.123:-.227),t-.563,b+.149,r+(r>y?.228:-.124),t-.295,black);
  }
  rod(v(b+.016,c+.16,z+.503),v(b+.016,y+.12,t-.603),.014,iron,5);
  if(guards){
    for(let i=0;i<=8;i++){
      const r=c+.012+(w-.024)*i/8;
      rod(v(b+.117,r,z+.46),v(b+.194,r,t+.136),.023,steel,6);
      rod(v(b+.194,r,t+.136),v(a+.161,r,t+.113),.023,steel,6);
    }
    for(const u of [a+.146,b+.195])B(u-.032,c,t+.097,u+.039,d,t+.161,zinc);
    B(b+.11,c,z+.419,b+.183,d,z+.496,zinc);
  }
}
function wheel(fine){
  rod(v(0,-.474,0),v(0,-.033,0),.658,tyre,fine?20:10);
  rod(v(0,-.036,0),v(0,.019,0),.578,rubber,fine?20:10,.533);
  rod(v(0,.016,0),v(0,.037,0),.364,chrome,fine?16:8);
  rod(v(0,.031,0),v(0,.063,0),.304,steel,12);
  rod(v(0,.062,0),v(0,.137,0),.165,lead,10);
  if(!fine)return;
  for(let k=0;k<10;k++){
    const a=Math.PI*.2*k,p=v(.231*Math.cos(a),.059,.231*Math.sin(a));
    rod(p,p.add(Y.scale(.039)),.033,silver,6);
  }
  for(let k=0;k<28;k++){
    const a=k*Math.PI/14,p=v(.655*Math.cos(a),-.434,.655*Math.sin(a));
    boxSection(p,p.add(v(-.081*Math.sin(a),.367,.081*Math.cos(a))),.021,.044,block);
  }
}
function roadAxle(x,y,z,w){
  for(const s of sides)fit(wheel,v(x,y+s*w,z),s===1?0:Math.PI,1,1,48);
  rod(v(x,y-w+.22,z),v(x,y+w-.218,z),.164,lead,8);
}
function stripes(f,x,z,w,h,d,reverse=false){
  const span=w/5;
  for(let i=0;i<4;i++){
    const u=x+span*(i+(reverse?1:0)),b=u+(reverse?-1:1)*span;
    quad(f.at(b,z+h,d),f.at(b+span,z+h,d),f.at(u+span,z,d),f.at(u,z,d),i%2?white:red);
  }
}
function sheave(){
  for(const j of [-.225,.225]){
    B(-.328,j-.052,-.361,.328,j+.052,.312,tackle);
    B(-.317,j-.055,-.226,.317,j+.055,.232,red);
  }
  for(const x of [-.153,.153])pin(v(x,0,.114),.299,.179,lead);
  pin(v(0,0,-.347),.313,.106,steel);
  B(-.116,-.137,-.532,.116,.137,-.313,red);
  rod(v(0,0,-.472),v(0,0,-.621),.125,iron,9);
  const hook=[[0,-.561],[-.023,-.65],[-.144,-.795],[-.17,-.916],[-.097,-1.041],[.048,-1.068],[.163,-1.014],[.225,-.882],[.231,-.782]];
  for(let i=1;i<hook.length;i++){
    const p=j=>v(hook[j][0],0,hook[j][1]);
    rod(p(i-1),p(i),i<7?.073:.055,silver,8,i===8?.018:.073);
  }
  for(const s of sides)stripes(segment([s*.349,s*.286],[-s*.349,s*.286]),0,-.349,.699,.212,.009,s<0);
}
function tadano(){
  const x=907.348,y=445.721;
  // Six axles with two separated steering pairs. Four deployed outriggers
  // bear on timber cribbing either side of the carrier.
  for(const a of [-5.206,-3.62,-1.699,-.114,2.382,3.978])roadAxle(x+a,y,.872,1.481);
  place(v(x,y),X,()=>{
    B(-6.271,-1.018,.798,6.944,1.018,1.762,graphite);
    B(-6.432,-1.424,1.559,5.021,1.424,1.807,white);
    B(4.856,-1.469,.667,7.327,1.469,.954,white);
    cab(6.131,0,.791,2.447,2.837,2.102,white);
    B(7.324,-1.443,.777,7.409,1.447,1.258,white);
    for(let j=0;j<4;j++)B(7.398,-.731,.812+.115*j,7.437,.731,.876+.115*j,black);
    for(const s of sides){
      B(7.381,s*.948,.861,7.436,s*1.331,1.058,silver);
      B(-6.183,s*1.431,1.526,4.773,s*1.476,1.592,lead);
      for(const a of [-6.392,1.083,4.846]){
        B(a-.142,s*1.211,.524,a+.121,s*1.448,1.633,iron);
        B(a-.169,s*1.439,1.172,a+.108,s*1.461,1.454,red);
      }
      for(const a of [-4.524,3.297]){
        const u=s*4.613;
        B(a-.978,u-.814,.196,a+.986,u+.814,.319,oak);
        for(let i=0;i<5;i++)B(a-.962+i*.392,u-.817,.306,a-.58+i*.392,u+.817,.39,dirt);
        B(a-.444,s*.838,1.254,a+.452,s*2.679,1.78,lead);
        B(a-.319,s*2.44,1.308,a+.322,u,1.68,steel);
        rod(v(a,u,.38),v(a,u,.501),.441,graphite,13);
        rod(v(a,u,.491),v(a,u,1.404),.147,chrome,10);
        rod(v(a,u,1.032),v(a,u,1.916),.284,paint,10);
        rod(v(a,u,1.814),v(a,u,1.954),.298,red,10);
      }
    }
    rod(v(0,0,1.781),v(0,0,2.186),1.285,steel,20);
  });
  place(v(x,y),axis(3.22),()=>{
    B(-3.227,-1.45,2.136,1.718,1.42,2.974,paint);
    cab(.989,-1.176,2.633,1.99,1.071,1.743,white);
    B(-2.816,-1.328,2.796,-.481,1.292,3.46,white);
    for(let k=0;k<4;k++){
      const z=2.15+k*.356;
      B(-3.886,-1.639,z,-2.537,1.669,z+.328,lead);
      B(-3.903,-1.293,z+.035,-3.873,1.283,z+.27,steel);
      for(const s of sides)stripes(segment([-3.911,-1.639],[-3.911,1.669]),1.202+s*.884,z+.035,.848,.247,.012,s>0);
    }
    const tail=segment([-2.886,-1.279],[-2.886,1.297]);
    tail.ledge(.043,2.434,3.547,4.194,-.759,.041,white);
    letters(tail,'TADANO',1.292,3.703,1.013,.196,.056,blue);
    for(const s of sides) {
      rod(v(-2.611,s*1.021,4.144),v(-2.611,s*1.021,4.289),.136,black,8);
      rod(v(-2.611,s*1.021,4.278),v(-2.611,s*1.021,4.449),.114,red,8,.084);
    }
    // Six telescopic stages and the stowed lattice fly jib, distinct from
    // the four fall load line hanging vertically through the upper block.
    const a=v(-1.94,0,3.649),b=v(16.734,0,23.127),n=b.sub(a).unit().cross(Y);
    const point=(k,d=0,r=0)=>between(a,b,k).add(n.scale(d)).add(Y.scale(r));
    pin(a,1.336,.319,iron);
    const spans=[0,.468,.63,.77,.879,.947,1];
    for(let j=1;j<spans.length;j++){
      const l=spans[j-1],r=spans[j],w=1.182-j*.117;
      girder(point(l-.004),point(r),w,w*1.24,w*1.24,j<3?white:paint);
      girder(point(r-.014),point(r-.001),w+.171,w*1.24+.152,w*1.24+.152,j<4?paint:zinc);
    }
    for(const s of sides){
      ram(v(1.23,s*.478,2.871),point(.313,-.584,s*.466),.216,white,.656);
      rod(point(.006,.701,s*.429),point(.454,.697,s*.437),.028,zinc,5);
    }
    const jib=(k,r,d)=>point(.048+k*.407,d,-r);
    for(const [r,d] of [[.64,.458],[.64,-.452],[1.365,0]]){
      rod(jib(0,r,d),jib(1,r,d),.061,white,7);
    }
    for(let j=0;j<12;j++){
      const l=j/12,r=(j+1)/12;
      for(const s of sides){
        rod(jib(l,.64,s*.458),jib((r+l)/2,1.365,0),.035,white,6);
        rod(jib((r+l)/2,1.365,0),jib(r,.64,s*.458),.035,white,6);
      }
      rod(jib(l,.64,j%2?.454:-.454),jib(r,.64,j%2?-.454:.454),.038,white,6);
    }
    for(const k of [.013,.116,.19,.271,.357,.426])rod(point(k,.714,-.541),point(k,.714,.638),.057,zinc,7);
    pin(b,.514,.386,black);
    pin(b.add(v(.424,0,-.177)),.43,.194,lead);
    for(const s of sides){
      rod(point(.17,.812,.122*s),point(.989,.511,.122*s),.023,black,5);
      rod(point(.983,.232,.451*s),point(1.023,.22,.451*s),.039,lead,6);
      rod(point(1.023,.22,.451*s),point(1.023,.749,.451*s),.035,lead,5);
    }
    const hook=v(b.x+.225,0,16.559);
    for(const s of sides)for(const t of sides){
      const p=hook.add(v(.152*s,.121*t,.129));rod(p,v(p.x,p.y,b.z-.061),.017,black,5);
    }
    place(hook,X,sheave);
  });
}

function trackChain(fine){
  B(-2.196,-.463,.113,2.196,.47,1.117,block);
  for(const x of [-2.174,2.173]){
    rod(v(x,-.437,.615),v(x,.474,.615),.56,tyre,fine?17:9);
    rod(v(x,.469,.615),v(x,.511,.615),.451,steel,fine?13:8);
    rod(v(x,.506,.615),v(x,.547,.615),.193,dirt,9);
  }
  B(-2.199,-.477,.053,2.194,.481,.182,dirt);
  B(-2.198,-.479,1.082,2.193,.478,1.183,steel);
  B(-1.766,.441,.467,1.761,.532,.879,lead);
  if(!fine)return;
  for(let j=0;j<7;j++){
    const x=-1.443+j*.481;
    rod(v(x,.463,.376),v(x,.523,.376),.212,steel,9);
    rod(v(x,.517,.376),v(x,.551,.376),.088,iron,7);
  }
  for(let i=0;i<17;i++){
    const x=-2.04+i*.255;
    for(const z of [.041,1.135]){
      B(x-.117,-.479,z,x+.118,.489,z+.059,steel);
      B(x-.021,-.493,z-.032,x+.021,.495,z+.083,dirt);
    }
  }
  for(const s of sides)for(let i=0;i<8;i++){
    const a=i*Math.PI/8-.5*Math.PI,pt=t=>v(s*(2.177+.566*Math.cos(t)),0,.613+.566*Math.sin(t));
    girder(pt(a+.011),pt(a+Math.PI/8-.011),.958,.071,.071,dirt);
  }
}
function crawler(x,y,yaw,scale){
  const dir=axis(yaw);
  for(const s of sides){
    const at=v(x,y,.186).add(Z.cross(dir).scale(s*1.801*scale));
    fit(trackChain,at,s===1?yaw:yaw+Math.PI,scale,scale,60);
  }
  place(v(x,y,.187),dir,()=>{
    B(-1.859*scale,-1.817*scale,.605*scale,1.835*scale,1.843*scale,1.231*scale,iron);
    rod(v(0,0,1.182*scale),v(0,0,1.543*scale),1.406*scale,steel,19);
    rod(v(0,0,1.239*scale),v(0,0,1.377*scale),1.436*scale,black,19);
  });
}
// Put the actual red Priestly name on both inclined steel cheeks. The
// letter strokes follow the axis of the arm, preserving their extrusion.
function nameplate(a,b,offset){
  const t=b.sub(a).unit(),n=t.cross(Y),o=between(a,b,.482);
  for(const s of sides){
    const u=t.scale(-s),r=Y.scale(-s),base=o.add(Y.scale(s*offset)).sub(n.scale(.221)).sub(u.scale(1.713));
    const first=scene.v.length;
    inscription('PRIESTLY',0,0,0,3.426,.445,burgundy);
    const map=p=>u.scale(p.x).add(r.scale(p.y)).add(n.scale(p.z));
    for(let j=first;j<scene.v.length;j++){
      const vertex=scene.v[j];vertex.p=base.add(map(vertex.p));vertex.n=map(vertex.n);
    }
  }
}
function priestly(){
  const x=902.015,y=436.417;
  crawler(x,y,2.81,1.051);
  place(v(x,y),axis(2.787),()=>{
    B(-3.714,-1.632,1.73,2.324,1.711,2.126,burgundy);
    B(-3.437,-1.581,2.104,-.964,1.642,3.544,red);
    B(-3.391,-1.582,3.526,-.851,1.637,3.681,white);
    for(const s of sides){
      B(-2.881,s*1.604,2.131,-.584,s*1.678,3.477,white);
      for(let j=0;j<14;j++){
        const x=-2.744+j*.089;
        B(x,s*1.671,2.376,x+.046,s*1.703,3.267,lead);
      }
      for(const u of [-2.664,-1.371,-.342])rod(v(u,s*1.271,3.68),v(u,s*1.271,4.139),.027,red,5);
      rod(v(-2.693,s*1.271,4.123),v(-.31,s*1.271,4.123),.031,red,6);
      B(-3.73,s*.37,1.789,-3.414,s*1.393,3.203,red);
    }
    const back=segment([-3.734,-1.376],[-3.734,1.37]);
    back.ledge(.952,1.797,2.241,2.958,-.094,.014,paint);
    letters(back,'PDX',1.374,2.459,.726,.27,.032,red);
    cab(1.113,1.309,2.045,1.896,1.179,1.968,paint,true);
    B(-.997,-1.417,2.092,1.991,-.647,3.43,red);
    for(let j=0;j<8;j++)B(-.918+.197*j,-1.353,3.414,-.827+.197*j,-.766,3.472,iron);
    B(-1.163,-.776,1.916,1.641,.79,3.142,white);
    rod(v(-1.843,-.997,3.571),v(-1.843,-.997,4.207),.092,zinc,8);
    const a=v(.731,0,2.941),b=v(5.514,0,10.357),c=v(15.179,0,19.244),
      d=v(13.907,0,16.027),e=v(14.833,0,14.706);
    // The outer boom elbows down into the open projection room.
    girder(a,b,1.018,1.14,1.328,paint);
    girder(b,c,.943,1.554,.712,white);
    girder(b,between(b,c,.046),1.021,1.667,1.619,red);
    girder(c,d,.537,.831,.586,white);
    girder(d,e,.439,.574,.368,steel);
    nameplate(b,c,.484);
    for(const p of [a,b,c,d])pin(p,p===d?.421:.653,p===b?.404:.255,lead);
    for(const s of sides){
      const r=Y.scale(s*.588);
      ram(v(2.223,s*.698,2.121),between(a,b,.643).add(r),.183,red,.721);
      ram(b.add(v(-1.016,s*.331,.168)),between(b,c,.411).add(v(-.518,s*.331,.433)),.156,white);
      ram(between(b,c,.683).add(r.scale(.873)),between(c,d,.398).add(r.scale(.656)),.12,red,.632);
      for(const [p,q,h] of [[a,b,.764],[b,c,.854],[c,d,.478]]){
        const n=q.sub(p).unit().cross(Y);
        const node=k=>between(p,q,k).add(n.scale(h*(1-.445*k))).add(r.scale(.618));
        for(let j=0;j<7;j++){
          const r=node(j/7),t=node((j+1)/7);
          rod(r,t,.033,black,5);rod(r,r.sub(n.scale(.196)),.039,zinc,6);
        }
      }
      const f=e.add(v(.395,s*.138,-.302)),g=e.add(v(.979,s*.134,-.263));
      girder(e.add(v(-.031,s*.127,0)),f,.179,.281,.223,lead);
      girder(f,g,.182,.195,.053,iron);
    }
    rod(d.add(v(-.167,0,.827)),e.add(v(-.223,0,.168)),.127,red,9);
    pin(e,.342,.229,steel);
    girder(e.add(v(0,0,.111)),e.add(v(.918,0,.259)),.24,.252,.081,zinc);
  });
}
function backhoe(){
  const x=910.34,y=430.65;
  crawler(x,y,2.574,.636);
  place(v(x,y),axis(-2.877),()=>{
    B(-2.302,-1.122,1.157,1.294,1.139,1.532,iron);
    B(-2.345,-1.161,1.511,-.36,1.174,2.653,yellow);
    B(-2.199,-.896,2.647,-.649,.992,2.758,amber);
    B(-2.376,-1.046,1.652,-2.338,1.056,2.014,graphite);
    B(-1.076,-1.174,1.737,.776,-.417,2.482,yellow);
    for(let i=0;i<9;i++)B(-2.051+.102*i,-1.192,1.866,-2+.102*i,-1.143,2.492,steel);
    cab(.604,.771,1.429,1.413,.926,1.581,yellow);
    const a=v(.844,0,1.564),b=v(2.857,0,4.891),c=v(6.496,0,5.987),d=v(7.712,0,1.023);
    girder(a,b,.486,.533,.679,yellow);girder(b,c,.466,.696,.417,yellow);girder(c,d,.379,.59,.352,yellow);
    for(const p of [a,b,c,d])pin(p,.317,.176,steel);
    for(const s of sides)ram(v(1.156,s*.301,1.373),v(2.861,s*.292,4.507),.101,yellow,.648);
    ram(v(2.539,0,5.111),v(5.971,0,6.653),.131,yellow,.619);
    girder(v(5.856,0,6.63),v(6.553,0,5.991),.369,.221,.432,amber);
    ram(v(6.994,0,5.589),v(8.074,0,1.481),.104,amber);
    const a1=v(8.217,0,.489),b1=v(7.213,0,.321);
    girder(d,a1,1.241,.226,.188,dirt);girder(a1,b1,1.251,.165,.11,dirt);
    for(const s of sides)girder(d.add(v(0,.58*s,0)),b1.add(v(0,.58*s,0)),.086,.197,.071,steel);
    for(let i=-2;i<=2;i++)girder(b1.add(v(0,i*.245,0)),v(6.922,i*.245,.263),.131,.128,.037,iron);
  });
}
function tender(){
  // White cylindrical tank on the red trailer, parked along the inside
  // of the east hoarding with the filling rail on the yard side.
  const x=919.175,y=439.627;
  for(const q of [-3.482,-1.919,3.61]){
    for(const s of sides)fit(wheel,v(x+s*1.169,y+q,.699),-s*Math.PI/2,.738,.738,42);
  }
  place(v(x,y),Y,()=>{
    B(-5.078,-1.155,.765,5.395,1.139,1.166,red);
    B(-5.142,-1.171,.632,-4.946,1.147,1.419,tackle);
    rod(v(-4.684,0,2.286),v(4.164,0,2.286),1.114,white,22);
    for(const s of sides){
      const a=s===1?4.163:-4.682;
      rod(v(a,0,2.286),v(a+s*.281,0,2.286),1.108,paint,22,.878);
      for(const q of [-3.815,-.652,2.181,3.66]){
        rod(v(q,0,2.286),v(q+.072,0,2.286),1.132,nickel,22);
        rod(v(q,s*.543,3.165),v(q,s*.543,3.982),.027,silver,6);
      }
      rod(v(-3.867,s*.543,3.969),v(3.711,s*.543,3.969),.026,chrome,6);
      B(-4.842,s*1.108,1.083,4.596,s*1.177,1.232,white);
      for(let i=-4;i<=4;i++)B(i,s*1.161,1.1,i+.51,s*1.181,1.207,red);
      rod(v(-5.094,s*.328,1.037),v(-5.094,s*.328,3.961),.032,zinc,6);
    }
    for(let i=0;i<10;i++)rod(v(-5.099,-.327,1.139+.298*i),v(-5.099,.327,1.139+.298*i),.027,nickel,6);
    for(const q of [-3.141,.347,2.951])rod(v(q,0,3.34),v(q,0,3.548),.351,nickel,11);
    B(4.566,-1.113,1.162,5.257,1.082,2.179,iron);
    for(let i=0;i<5;i++)B(4.959,-.983,1.382+i*.137,5.268,.973,1.433+i*.137,lead);
  });
}
export function plant90(){
  group('天文馆东场 · Tadano mobile crane and suspended hook');
  tadano();
  group('天文馆拆卸机 · Priestly high reach, crawler and water bowser');
  priestly();backhoe();tender();
}
