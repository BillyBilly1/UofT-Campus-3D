// May 2026, film 164 at 149, 157 and 164 s. The two projecting signs
// occupy different planes. Do not repeat the bank ribbon on the return.
import {M,v,X,Y,Z,B,rod,panel,section,letters,iron,zinc,cream,lamp} from '../spadina-south/kit.js';
import {front,tile} from '../core/geometry.js';
import {Panel} from '../buildings/china-signs.js';
const wine=new M(0x981332,.23),edge=new M(0x481e28,.328),taupe=new M(0x743333,.26),
      bright=new M(0xf7f0e4,1.41),silver=new M(0xd9d2be,.3),sugar=new M(0xa31f2b,.14),
      blue=new M(0x223b5b,.159),paper=new M(0xe6dfcc,.117);
function emblem(x,y,z,r,mat){
  const p=(s,d)=>v(x+s*r,y,z+d*r);
  for(const d of [-1,1]){
    rod(p(-.819,0),p(-.119,d*.904),r*.17,mat,6);
    rod(p(-.119,d*.904),p(.119,d*.904),r*.17,mat,6);
    rod(p(.119,d*.904),p(.819,0),r*.17,mat,6);
  }
}
function blade(x,d,a,b,z,t,bg,draw){
  for(const h of [z+.494,t-.375]){
    B(x-.063,b,h-.062,x+.063,.031,h+.061,iron);
    B(x-.136,-.113,h-.121,x+.137,.026,h+.127,zinc);
    for(const s of [-1,1])rod(v(x+s*.095,-.127,h),v(x+s*.095,-.098,h),.021,iron,6);
  }
  B(x-d,a,z,x+d,b,t,edge);
  for(const s of [-1,1]){
    section(v(x+d*s,s>0?a:b),v(x+d*s,s>0?b:a),w=>{
      B(.038,-.043,z+.031,w-.028,.012,t-.032,bg);
      draw(w);
    });
  }
}
export function upperBankSign(){
  // The right end stops over the bank doors, several metres short of
  // the corner. The street lettering includes the original Han characters.
  const a=3.176,b=22.251;
  B(a,-.264,3.832,b,.036,5.212,edge);
  B(a+.049,-.319,3.875,b-.054,-.263,5.158,wine);
  for(const h of [3.84,5.19])B(a,-.306,h,b,-.143,h+.02,zinc);
  for(const x of [8.707,15.542])B(x-.012,-.33,3.876,x+.012,-.317,5.155,edge);
  const p=new Panel(v((a+b)/2,-.321,4.508),X.scale(b-a),Z.scale(1.274));
  p.print('CIBC',.096,.5,.123,.554,bright,.005,.041);
  emblem(6.735,-.384,4.528,.382,bright);
  p.print('Banking Centre',.709,.501,.244,.344,bright,.007,.03);
  p.print('銀行中心',.911,.494,.119,.387,bright,.006,.03);
  blade(1.471,.124,-1.704,-.424,4.666,10.713,wine,w=>{
    const q=new Panel(v(w*.5,-.046,7.678),X.scale(w),Z.scale(5.46));
    q.print('CIBC',.495,.412,2.27,.114,bright,.027,.025,Math.PI/2);
    emblem(w*.5,-.119,9.153,.356,bright);
  });
  for(const x of [5.13,18.967])lamp(x,-.928,4.279,2.96,1.48,0xffbd9e);
}
export function coffeeSigns(){
  for(const [a,b] of [[.249,4.656],[5.052,8.346]]){
    B(a,-.237,3.097,b,.057,3.772,taupe);
    B(a,-.256,3.769,b,-.022,3.827,edge);
    front((a+b)/2,-.243,3.114,b-a-.061,.636,tile('tim'),1);
  }
  blade(2.093,.119,-1.383,-.281,3.868,5.398,sugar,w=>{
    const box=new Panel(v(w*.5,-.051,4.633),X.scale(w),Z.scale(1.395));
    // The projecting case has a two-line lockup, unlike the two fascias.
    letters('Tim',w*.5,-.063,4.919,.469,.191,bright,2,.015);
    letters('Hortons',w*.5,-.063,4.661,.888,.201,bright,2,.015);
    box.slab(.5,.06,.856,.013,silver,.005,.014);
  });
}
export function pharmacySigns(){
  B(10.948,-.211,3.099,13.966,.042,3.787,edge);
  B(10.993,-.245,3.144,13.936,-.207,3.754,taupe);
  letters('安康藥房',11.881,-.25,3.221,1.611,.391,cream,1,.021);
  for(const [s,z,w,h] of [['ON CARE',3.55,.759,.122],['PHARMACY',3.367,1.039,.125]])
    letters(s,13.272,-.257,z,w,h,bright,1,.01);
  // Tax office lightbox above its own separate entrance.
  B(8.696,-.395,2.946,10.627,.046,3.878,zinc);
  B(8.741,-.408,2.984,10.582,-.379,3.859,paper);
  B(8.744,-.429,3.577,10.581,-.407,3.852,taupe);
  B(8.744,-.429,3.317,10.581,-.407,3.578,blue);
  for(const x of [8.826,10.459])B(x-.02,-.418,2.812,x+.029,-.299,3.814,zinc);
  // The pharmacy shares the upper strip of the projecting directory.
  // The Chinese tax-office name and phone numbers remain illegible.
  letters('安康藥房',9.351,-.438,3.621,.993,.181,paper,1,.009);
  letters('ON CARE',10.219,-.438,3.738,.512,.068,paper,1,.009);
  letters('PHARMACY',10.218,-.438,3.642,.589,.072,paper,1,.009);
  letters("Emily's Bookkeeping and",9.655,-.436,3.373,1.657,.153,paper,1,.009);
  letters('TAX',9.075,-.432,3.077,.513,.197,blue,1,.016);
  B(8.777,-.421,3.027,10.546,-.409,3.051,blue);
}
export function smallBankSign(x,y,z){
  letters('CIBC',x,y,z,.777,.27,bright,1,.025);
  emblem(x+.574,y-.021,z+.134,.141,bright);
}
