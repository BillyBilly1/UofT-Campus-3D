// The May clip at full resolution shows the yellow clearance
// board above the lower automatic door, at the far end of the
// concrete retaining walls. The north lip is at Y -166.7.
import { surreyCut as cut,surreyProfile } from '../../../../../simulation/campus/quad-park.js';
import { M,B,v,quad,rod,segment,group,emitter,letters,metal } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
const {west:x,east:y,mouth:a,back:b}=cut,D=b-a;
const concrete=new M(0x978e84,.0214),wall=new M(0xa59d92,.0214),pale=new M(0xbdb6ab,.0216),
  gap=new M(0x655e57,.0214),asphalt=new M(0x756e69,.0213),iron=new M(0x303333,.43),
  dark=new M(0x363837,.0216),light=new M(0xd3c9b9,.0214),gold=new M(0xefd352,.42),
  red=new M(0xb72f2c,.43),text=new M(0xf0efe9,.27),steel=new M(0x706e67,.49),
  enamel=new M(0x394343,.46),lamp=new M(0xffdfaf,1.65);
const p=(u,d,h=0)=>v(u,a+d,surreyProfile(d)+h);
function apron(){
  for(const [d,e] of [[0,2.4],[2.4,30.6],[30.6,32.7],[32.7,D]]){
    quad(p(x,d),p(y,d),p(y,e),p(x,e),concrete);
    for(const [l,r] of [[x+.079,x+.697],[y-.698,y-.082]]){
      quad(p(l,d,.131),p(r,d,.131),p(r,e,.131),p(l,e,.131),pale);
      const z=l>x+1?l:r;
      quad(p(z,d),p(z,d,.133),p(z,e,.132),p(z,e),wall);
      const m=l>x+1?z-.119:z+.126;
      quad(p(m-.026,d,.002),p(m+.026,d,.002),p(m+.026,e,.002),p(m-.026,e,.002),gap);
    }
  }
  for(let j=1;j<=11;j++){
    const d=j*2.797;
    quad(p(x+.698,d,.003),p(y-.698,d,.003),p(y-.698,d+.017,.003),p(x+.698,d+.017,.003),gap);
  }
  const d=31.196;
  quad(p(x+.692,d,.004),p(y-.69,d,.004),p(y-.69,d+.283,.004),p(x+.694,d+.283,.004),dark);
  for(let j=0;j<53;j++){
    const u=x+.75+j*.137;
    quad(p(u,d,.007),p(u+.063,d,.007),p(u+.063,d+.274,.007),p(u,d+.274,.007),steel);
  }
  B(x-.026,a-5.888,.101,y+.715,a,.171,asphalt);
  for(const u of [x-.386,y-.147])B(u,a-4.111,.081,u+.631,a+.207,.24,concrete);
}
function wallLine(u,s){
  const t=u+s*.414,l=Math.min(t,u),r=Math.max(t,u);
  B(l-.171,a-.012,-4.576,r+.141,b+.187,1.162,wall);
  B(l-.19,a-.025,1.127,r+.15,b+.238,1.273,pale);
  B(l-.213,a-.052,1.218,r+.199,b+.251,1.242,concrete);
  const face=s>0?r+.144:l-.174;
  for(let j=0;j<19;j++){
    const d=.183+j*1.837;
    const h=surreyProfile(d);
    B(face-.059,a+d,h,face+.064,a+d+.018,1.201,gap);
    if(j<18&&j%2===1){
      B(face-.059,a+d+.259,h+.674,face+.084,a+d+.56,h+.811,iron);
      B(face-.087,a+d+.292,h+.701,face+.109,a+d+.534,h+.778,lamp);
    }
    if(j%3===0){
      B(face-.081,a+d+.648,.663,face+.083,a+d+.836,.926,dark);
      B(face-.095,a+d+.682,.697,face+.093,a+d+.813,.874,iron);
    }
  }
  // Steel perimeter pickets along the slope, doubled horizontal cap.
  const c=(l+r)/2;
  for(const h of [1.338,2.376,2.46])B(c-.041,a,h,c+.042,b,h+.054,iron);
  for(let i=0;i<=194;i++) {
    const n=a+D*i/194;
    const q=i%12===0?.043:.016;
    B(c-q,n-q,1.253,c+q,n+q,2.517,iron);
  }
}
function headwall(){
  const f=segment([y-.391,b-.407],[x+.387,b-.407]),w=f.width;
  f.ledge(-.018,w+.018,-.314,1.273,-.497,.063,wall);
  f.ledge(-.03,w+.026,-.461,.026,-.576,.139,steel);
  f.ledge(-.032,w+.033,1.19,1.294,-.519,.104,pale);
  for(const u of [.032,w*.5,w-.038]){
    f.ledge(u-.073,u+.071,1.25,2.563,-.118,.109,iron);
    f.ledge(u-.09,u+.092,2.512,2.614,-.142,.132,steel);
  }
  for(const z of [1.317,1.56,2.438])f.ledge(0,w,z,z+.065,-.067,.093,iron);
  for(let i=1;i<=45;i++){
    const u=w*i/46;
    f.ledge(u-.017,u+.017,1.293,2.443,-.036,.033,iron);
  }
  f.ledge(.112,3.329,.126,1.14,.071,.159,gold);
  f.ledge(.243,.922,.379,.899,.141,.174,red);
  letters(f,'DRIVE SLOW',2.103,.716,1.748,.175,.186,iron);
  letters(f,'AUTOMATIC DOOR',2.107,.414,2.123,.152,.188,iron);
  letters(f,'EXIT',6.866,-.255,.591,.147,.152,text);
  letters(f,'ENTER',1.367,-.255,.772,.147,.152,text);
  for(const h of [.19,1.028])for(let j=0;j<18;j++) {
    const q=.211+j*.171;
    f.panel(q,q+.084,h,h+.069,.177,iron);
  }
  f.ledge(4.465,4.986,.261,1.247,.096,.227,steel);
  for(const h of [.526,.896])f.ledge(4.514,4.939,h,h+.241,.217,.278,lamp);
  f.ledge(3.476,4.131,.363,.868,.073,.11,text);
  f.panel(3.526,4.077,.686,.742,.116,dark);
  f.panel(3.526,4.077,.459,.533,.116,dark);
  block(x-.18,a-.051,x+.599,b+.361);
  block(y-.606,a-.051,y+.169,b+.361);
  block(x,b-.234,y,b+.718);
}
function tunnelEnd(){
  B(x-.32,b-.347,-.254,y+.399,b+1.343,.314,wall);
  B(x-.347,b-.352,.278,y+.422,b+.514,.441,pale);
  B(x+.43,b-.109,-4.446,y-.411,b+.172,-.232,dark);
  B(x+.667,b-.145,-4.301,y-.691,b-.092,-.438,steel);
  for(let i=0;i<22;i++) {
    const z=-4.127+i*.168;
    B(x+.642,b-.181,z,y-.598,b-.117,z+.039,iron);
  }
  B(x+2.941,b-.52,-.403,x+5.902,b-.214,-.243,metal);
  B(x+3.117,b-.526,-.424,x+5.721,b-.258,-.379,lamp);
  emitter(v(1154.138,b-.781,-.449),4.437,19,0xffe0bd);
  for(const u of [x,y])for(const y0 of [a,b-.766]){
    B(u-.297,y0-.011,.056,u+.317,y0+.579,1.382,concrete);
    B(u-.317,y0-.026,1.347,u+.333,y0+.633,1.449,pale);
  }
}
export function surreyDrive(){
  group('格罗夫纳街车道与自动门 · Grosvenor service drive and automatic door');
  apron();wallLine(x,1);wallLine(y,-1);headwall();tunnelEnd();
}
