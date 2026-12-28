// Glazing based on the measured relationship of the two transoms
// to the three shop lights in Michael Eats, 10 October 2018. The city's
// HCD plate shows the old red sign band and vertical end strip.
// Mars lettering follows the eatery's red mark. Its mounting is inferred.
import { B,M,Y,v,quad,tri,rod,group,panel,glazing,iron,lead,zinc,ash } from '../../axis-north/fabric.js';
import { label,ivory } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { villageEnds,marsDoor,chickenDoor } from './lemon-site.js';
import { bowlName } from './bowl-sign.js';
import { supperRoom } from './mars-dining.js';
const dark=new M(0x242226,.323),choco=new M(0x382725,.352),slate=new M(0x353130,.346);
const milk=new M(0xe3e1d8,.425),tomato=new M(0xbf2921,.398),burgundy=new M(0x921f20,.331);
const red=new M(0xec2e26,1.254),scarlet=new M(0xff4834,1.276),rose=new M(0xb52120,1.157);
const orange=new M(0xed5c2b,1.255),bright=new M(0xfaf3e1,1.294),blue=new M(0x504fdb,1.479);
const honey=new M(0xbd7742,.331),egg=new M(0xddac4b,.353),ginger=new M(0x845337,.322);
const herb=new M(0x556236,.364),sea=new M(0x44676a,.313),paper=new M(0xe4caa3,.313);
const black=new M(0x271c1a,.343),glass=glazing(-8);
const zTop=4.457;
function badge(x,y,z,size){
  // The rising orange terminal is not flush with the ruby return.
  const at=(u,t,d)=>v(x+size*u,y+d,z+size*t);
  const facets=[
    [[0,0],[.246,.099],[.246,.462],[0,.781],rose],
    [[0,.781],[.247,.951],[.53,.638],[.53,.097],red],
    [[.502,.119],[.502,.657],[.781,.97],[.979,.752],scarlet],
    [[.542,.689],[.79,.965],[1,.778],[.542,.273],orange],
    [[.722,.259],[1,.326],[1,.77],[.722,.491],rose],
  ];
  for(const [a,b,c,d,m]of facets){
    const corners=[a,b,c,d];
    if((b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])<0)corners.reverse();
    quad(...corners.map(point=>at(...point,-.049)),m);
    for(const [l,r]of [[a,b],[b,c],[c,d],[d,a]])
      quad(at(...l,-.049),at(...l,.014),at(...r,.014),at(...r,-.049),tomato);
  }
  rod(at(.872,.133,.018),at(.872,.133,-.082),.105*size,red,16);
}
// Wide square-cut rails in the restaurant's own lettering.
const marsText={
  M:['00 09 53 99 90'],A:['00 09 99 90','05 95'],R:['00 09 99 95 05','55 90'],
  S:['99 09 05 95 90 00'],V:['09 40 99'],I:['49 40'],L:['09 00 90'],
  G:['99 09 00 90 95 45'],E:['99 09 00 90','05 85'],
};
function letters(fine){
  const words='MARS VILLAGE',step=.286;
  let x=0;
  for(const ch of words){
    if(ch===' '){x+=.179;continue;}
    const width=ch==='I'?.113:.217;
    for(const set of marsText[ch]){
      const pts=set.split(' ').map(s=>v(x+Number(s[0])*width/9,-.012,.327*Number(s[1])/9));
      for(let i=1;i<pts.length;i++){
        const a=pts[i-1],b=pts[i],q=b.sub(a).unit().cross(Y).scale(.022);
        quad(a.sub(q),b.sub(q),b.add(q),a.add(q),red);
        if(fine)for(const n of [1,-1]){
          const t=a.add(q.scale(n)),p=b.add(q.scale(n));
          quad(t,p,p.add(Y.scale(.041)),t.add(Y.scale(.041)),tomato);
        }
      }
    }
    x+=ch==='I'?.098:step;
  }
  if(fine)for(const z of [.074,.225])panel(-.019,3.192,-.018,z,z+.014,dark);
}
function signs(w,fit){
  B(.001,-.129,2.938,4.749,.211,4.43,choco);
  B(.074,-.242,3.241,4.724,.162,zTop,dark);
  B(-.014,-.266,4.406,4.753,.189,4.501,lead);
  badge(.338,-.258,3.403,.87);
  fit(letters,1.358,-.264,3.742,.991,1.194,56);
  label('EATERY',2.697,-.266,3.431,1.212,.162,ivory);
  // 512 has a narrow projecting fin, a white border and the original
  // side identification strip running down to pavement level.
  B(4.698,-.259,2.982,w-.028,.201,4.416,burgundy);
  for(const x of [4.81,w-.944])B(x-.02,-.281,3.098,x+.018,-.252,4.289,milk);
  for(const z of [3.106,4.271])B(4.791,-.284,z,w-.951,-.255,z+.038,milk);
  fit(bowlName,5.035,-.323,3.571,.481,.571,61);
  label('PERFECT MEAT BOWL',6.684,-.287,3.251,2.958,.231,bright,.052);
  B(w-.769,-.292,2.938,w-.049,.021,4.427,tomato);
  B(w-.709,-.317,2.941,w-.091,-.276,4.411,burgundy);
  for(const [i,txt]of ['PERFECT','MEAT','BOWL'].entries())
    label(txt,w-.421,-.343,3.917-.321*i,.539,.141,bright,.036);
  B(w-.799,-.078,.167,w-.086,.198,2.981,burgundy);
  fit(bowlName,w-.781,-.135,2.391,.096,.196,40);
  for(const [i,txt]of ['FRIED','SKEWERS','SPICY','BEEF','BROTH'].entries())
    label(txt,w-.451,-.115,2.052-.239*i,.534,.104,milk);
  for(const z of [.614,.681,2.318])B(w-.773,-.109,z,w-.104,-.051,z+.027,milk);
}
function plateArt(x,y,z,r){
  rod(v(x,y,z),v(x,y-.009,z),r,paper,10);
  rod(v(x,y-.011,z),v(x,y-.021,z),r*.85,ginger,9);
  for(const [dx,dz,s,m]of [[-.247,.367,.284,honey],[.267,.146,.282,egg],[.063,-.344,.241,herb],
    [-.209,-.072,.274,egg],[.457,-.15,.151,honey]]){
    const u=x+dx*r,h=z+dz*r;
    rod(v(u,y-.023,h),v(u,y-.032,h),r*s,m,6);
  }
}
function glassDoor(door,number){
  const [l,r,d]=door,w=r-l;
  B(l,.003,.072,r,d+.086,.224,ash);
  B(l-.088,-.034,2.837,r+.042,d+.087,3.068,milk);
  for(const u of [l,r])B(u-.046,-.04,.177,u+.043,d+.058,2.883,milk);
  B(l-.004,d-.116,.193,r+.036,d+.05,.361,zinc);
  B(l,d-.051,2.201,r,d+.041,2.27,milk);
  for(const u of [l+.062,r-.071])B(u-.036,d-.032,.236,u+.028,d+.031,2.191,milk);
  panel(l+.032,r-.054,d,.344,2.193,glass);
  panel(l+.023,r-.017,d+.007,2.262,2.873,glass);
  for(const h of [1.079,1.529])rod(v(r-.116,d-.011,h),v(r-.116,d-.167,h),.016,zinc,7);
  rod(v(r-.116,d-.167,1.072),v(r-.116,d-.167,1.538),.026,iron,8);
  label(number,l+w*.478,d-.029,1.941,.617,.095,milk);
  if(number==='510 YONGE')for(let j=0;j<5;j++)B(l+.324,d-.025,1.521-.056*j,l+.766,d-.017,1.532-.056*j,milk);
}
function front(w,fit){
  supperRoom();
  for(const [x,r,m]of [[0,.331,slate],[4.557,4.96,choco],[w-.154,w,burgundy]])
    B(x,-.031,.081,r,.204,zTop,m);
  signs(w,fit);
  const [,a]=marsDoor,[,c]=chickenDoor;
  glassDoor(marsDoor,'510 YONGE');glassDoor(chickenDoor,'512 YONGE');
  B(.254,-.053,2.872,w-.792,.293,3.039,milk);
  B(.217,-.192,3.022,4.562,.231,3.19,slate);
  B(.311,-.219,3.021,4.523,-.175,3.066,lead);
  for(const [l,r,m]of [[a,4.618,slate],[c,w-.726,tomato]]){
    B(l,-.017,.167,r,.19,.412,m);
    B(l,-.029,.381,r,.223,.449,milk);
    const u=(l+r)*.5;
    B(u-.025,.036,.445,u+.022,.167,2.883,milk);
    panel(l+.019,u-.023,.095,.429,2.878,glass);
    panel(u+.018,r-.012,.095,.429,2.878,glass);
  }
  B(c+.016,.118,.492,w-.764,.174,1.382,burgundy);
  for(const x of [6.579,7.389,8.259]){
    plateArt(x,.086,.919,.307);
    B(x-.239,.067,.576,x+.243,.083,.62,paper);
  }
  B(6.522,.234,2.023,7.121,.309,2.469,black);
  label('OPEN',6.818,.211,2.177,.516,.157,scarlet);
  for(const z of [2.109,2.374])B(6.514,.197,z,7.112,.211,z+.032,blue);
  B(1.627,.152,1.379,2.297,.189,1.63,sea);
  label('PICK UP',1.936,.119,1.451,.557,.101,milk);
}
export function marsSign(){
  group('央街双铺白钢门面 · Mars Village and Perfect Meat Bowl, 510–512 Yonge');
  elevation(...villageEnds,front);
}
