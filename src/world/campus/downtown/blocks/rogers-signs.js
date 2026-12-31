// The overhead corner signs are individually cut. These are modelled
// identification marks visible from the public right of way. No photos
// or web textures are used in the game.
import {M,white,ink,black,steel,zinc,rod,quad,tri} from '../geometry.js';
import {raised} from '../architecture/sign.js';
import {lettering,led,ceramic,wire,satin} from './parts.js';
import {line,box,limestone,sand,soffit,slate,fin,brushed,curtainBlack} from './rogers-site.js';
import {cutCorner} from './rogers-plan.js';

const vermilion=new M(0xd52123,.166),scarlet=new M(0xe32e28,.267),
  leaf=new M(0x217445,.28),canary=new M(0xffdb00,.142),ochre=new M(0xb88015,.342),
  night=new M(0x11171c,.463),milk=new M(0xf0efdf,.231),tangerine=new M(0xfa852e,.127),
  ledWhite=new M(0xf6f7ee,1.047),ledRed=new M(0xee241e,1.113);
function tire(f,c,d,h,w){
  const p=(x,y,e=0)=>f.p(c+w*x,d+w*e,h+w*y);
  const shield=(a,b,z,t,e,m)=>{
    quad(p(-a,t,e),p(-b,z,e),p(b,z,e),p(a,t,e),m);
  };
  shield(.516,.017,0,.807,.029,night);
  shield(.496,.008,.014,.791,.019,milk);
  shield(.468,.009,.051,.765,.009,vermilion);
  const half=[[0,1],[.051,.898],[.098,.918],[.079,.832],[.134,.876],
    [.14,.833],[.208,.843],[.18,.792],[.21,.779],[.13,.736],[.142,.701],[.021,.712],[.012,.65]];
  const pts=half.concat(half.slice().reverse().map(([x,y])=>[-x,y])).slice(0,-1);
  for(let i=0;i<pts.length;i++){
    const a=pts[i],b=pts[(i+1)%pts.length];
    tri(p(0,.779,-.031),p(...b,-.031),p(...a,-.031),leaf);
    quad(p(...a,-.031),p(...b,-.031),p(...b,-.002),p(...a,-.002),leaf);
  }
}
export function buy(f,c,d,h,w){
  const angle=-.086,si=Math.sin(angle),co=Math.cos(angle);
  const p=(x,y,delta=0)=>f.p(c+w*(x*co-y*si),d+delta,h+w*(x*si+y*co));
  const vertices=[[-.49,0],[-.359,-.236],[.445,-.236],[.47,-.211],[.47,.212],
    [.445,.236],[-.365,.236]];
  for(let i=0;i<vertices.length;i++){
    const a=vertices[i],b=vertices[(i+1)%vertices.length];
    tri(p(0,0),p(...a),p(...b),canary);
    quad(p(...a),p(...a,.198),p(...b,.198),p(...b),ochre);
  }
  const ax=p(-.409,.004,-.009);
  rod(ax,p(-.409,.004,-.041),w*.019,black,16);
  for(const [s,x,y,u,v] of [['BEST',.047,.099,.697,.169],['BUY',.117,-.099,.556,.172]]){
    const a=x*co-y*si,b=x*si+y*co;
    raised(f,s,c+w*a,d-.047,h+w*(b-v*.5),u*w,v*w,night,'black',.053,0,false,angle);
  }
}
export function marks(f,c,d,z,w){
  f.rail(c-w/2,c+w/2,d,d+.129,z,z+w*.311,night);
  f.box(c-.482*w,d-.039,z+w*.063,c-.302*w,d-.011,z+w*.244,tangerine);
  raised(f,"Mark’s",c+.089*w,d-.058,z+w*.062,w*.716,w*.189,ledWhite,'bold',.047,.063);
}
export function redLetters(f,a,b,z,h){
  raised(f,'CANADIAN TIRE',(a+b)/2,-.378,z,b-a,h,vermilion,'bold',.229,.064);
  raised(f,'CANADIAN TIRE',(a+b)/2,-.409,z,b-a,h,ledRed,'bold',.034,.064);
}
export function tireBlade(f,a,b,h,w){
  f.rail(a,b,-.253,-.064,3.699,12.911,night);
  for(let x=a+.352;x<b-.051;x+=.38){
    f.rail(x-.005,x+.005,-.268,-.249,3.72,12.887,curtainBlack);
  }
  const c=(a+b)/2;
  tire(f,c,-.427,h,w);
  for(const z of [h-.286,h+w+.136])f.rail(a+.062,b-.061,-.302,-.231,z,z+.048,steel);
}
export function cornerScreen(){
  const f=line(cutCorner[1],cutCorner[0]),w=f.width,c=w/2;
  // The truncated corner has an inset screen over the diagonal entry
  // and a separate soffit at the higher, square university facade.
  f.box(-.055,-1.111,3.653,w+.052,.52,4.602,wire);
  f.rail(-.098,w+.097,-1.183,-1.017,3.666,3.805,curtainBlack);
  f.rail(.012,w-.012,-1.203,-1.09,3.801,4.609,milk);
  raised(f,'CANADIAN TIRE',c,-1.298,3.944,w*.93,.519,vermilion,'black',.097,.051);
  for(let i=0;i<4;i++){
    const a=i*w/4,b=a+w/4;
    f.rail(a+.007,b-.007,-.224,.012,4.542,7.915,i%2?milk:soffit);
  }
  // The 2025 screen floats on two outriggers. Use an original graphic
  // with no ad or third-party picture. The red triangles flank this bay.
  const tv=new M(0x314e7c,1.063),bar=new M(0x6799bc,1.171);
  const bottom=7.528,top=10.947,left=-.133,right=w+.136;
  for(const x of [.212,w-.295]){
    f.box(x,-.87,bottom+.084,x+.117,.211,top+.263,wire);
    rod(f.p(x,-.856,bottom-.038),f.p(x,.031,bottom-.708),.046,steel,9);
    f.box(x-.136,-.187,bottom-.855,x+.213,.018,bottom-.539,zinc);
  }
  f.box(left,-1.143,bottom,right,-.833,top,night);
  f.wall(left+.075,right-.075,-1.155,bottom+.084,top-.077,tv);
  for(let j=0;j<9;j++){
    const x=left+.081+j*(right-left-.166)/9,b=x+(right-left-.166)/9;
    const base=bottom+1.809+Math.sin(j*.836)*.431;
    quad(f.p(x,-1.171,bottom+1.252),f.p(b-.005,-1.171,bottom+1.252),
         f.p(b-.005,-1.171,base+.383),f.p(x,-1.171,base),j%3?bar:slate);
  }
  raised(f,'TMU',left+.787,-1.184,bottom+.391,1.022,.404,ledWhite,'black',.017);
  for(let j=0;j<3;j++){
    const z=bottom+.44+j*.128;
    f.wall(left+1.676,right-1.857+j*.361,-1.165,z,z+.075,j===1?bar:ledWhite);
  }
  for(const d of [-1.07,-.41,.34])f.box(.114,d,3.587,w-.114,d+.083,3.661,satin);
  for(let i=0;i<5;i++)f.box(.199+i*w*.197,-.87,3.572,.718+i*w*.197,.169,3.635,led);
  for(const x of [-.08,w-.03])f.rail(x,x+.093,-.268,.248,4.579,10.824,steel);
}

