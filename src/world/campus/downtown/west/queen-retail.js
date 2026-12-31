// Queen W. The May walk records several temporary sidewalk boards.
// Their two faces share the same hinge and their feet project beyond the
// shop line. The corresponding obstacles are in soho-plan.js.
import {M,B,X,Y,Z,v,pi,tau,rod,rodZ,tri,quad,panel,place,beam,tube,text,
  div,frame,face,mix,snow,black,iron,brass,alloy,ash,lead,lamp,cream,
  ivory,clear,onyx,highGlass,walnut,emitter} from './craft.js';
import {board,ink,linen,glassLight,smoked,whiteMetal,sideGlazing,
  charcoal,yellowLight,tin} from './queen-joinery.js';
import {contour} from './queen-type.js';
import {leaflet} from './shrubs.js';
import {inscription} from './letter.js';

const plum=new M(0x56223b,.28),berry=new M(0xb15a84,.297),wine=new M(0x8d2341,.313),
  rose=new M(0xb3394a,.272),pink=new M(0xd89299,.246),mint=new M(0x547c46,.244),
  shamrock=new M(0x3a6134,.237),darkLeaf=new M(0x2b492c,.239),silk=new M(0xa5aabd,.0218),
  caramel=new M(0xae7d57,.241),salt=new M(0xe2e0dd,.32),stone=new M(0x8e8982,.0212),
  copper=new M(0x8f6f4b,.421),gold=new M(0xe6b76f,.489),enamel=new M(0x3a3836,.513),
  oyster=new M(0xe5dbcb,.352),sky=new M(0x9bcdde,.251),dusk=new M(0x577ca2,.369),
  blue=new M(0x26368b,.337),garnet=new M(0xb72443,.343),turquoise=new M(0x467675,.263),
  violet=new M(0xe86dd4,1.56),lampWarm=new M(0xffd698,1.61),midBlue=new M(0x3c4df7,1.559),
  stained=new M(0x612634,.341),chalk=new M(0xfff5e6,1.497);

function bold(str,x,y,z,w,h,m,width=.009){
  for(let k of [-1,0,1])text(str,x+k*width,y+.003*k,z,w,h,m);
}
function ellipse(x,y,z,w,h,m,n=18,rotation=0){
  const c=v(x,y,z);
  const point=t=>{
    const a=w*Math.cos(t),b=h*Math.sin(t);
    return c.add(v(a*Math.cos(rotation)-b*Math.sin(rotation),0,b*Math.cos(rotation)+a*Math.sin(rotation)));
  };
  for(let j=0;j<n;j++)tri(c,point(tau*j/n),point(tau*(j+1)/n),m);
}
function percent(x,y,z,h,m){
  rod(v(x-.043,y+.006,z+.047),v(x-.043,y,z+.047),h*.123,m,8);
  rod(v(x+.043,y+.006,z-.047),v(x+.043,y,z-.047),h*.123,m,8);
  beam(v(x-.069,y,z-.117),v(x+.071,y,z+.117),.012,.021,m,Y);
}
export function anniversary(i,x){
  const c=i===1?x-.193:x-.25;
  B(c-.628,.33,.607,c+.626,.357,2.789,salt);
  rod(v(c-.632,.343,.617),v(c+.634,.343,.617),.025,alloy,8);
  // Pale apparel, seam and elastic details on a free-standing roll-up.
  for(let [j,m] of [pink,rose,berry].entries()){
    const a=1.372-j*.182;
    quad(v(c-.419,.313,a),v(c-.106,.312,a-.319),v(c+.106,.312,a-.319),v(c+.429,.313,a),m);
    for(let k of [0,1])B(c-.421,.304,a-.032*k,c+.429,.313,a-.032*k+.014,linen);
    for(let s of [-1,1])beam(v(c+.41*s,.297,a),v(c+.106*s,.297,a-.319),.007,.018,m,Y);
  }
  text('THE',c,.304,2.596,.237,.096,plum);
  bold('ANNIVERSARY',c,.303,2.426,1.13,.186,plum);
  bold('SALE',c,.302,2.217,.591,.192,plum);
  if(i===1){
    const t=x+.683;
    for(let [r,z,h,m,n]of [[.251,2.19,.166,plum,'39'],[.296,1.091,.231,berry,'20']]){
      ellipse(t,.151,z,r,r,m,23);
      text(n,t-.041,.138,z,.201,h,snow);
      if(n==='20')percent(t+.118,.124,z,.181,snow);
    }
  }else{
    const t=x+.766;
    ellipse(t,.146,1.749,.294,.293,berry,22);
    text('LEAKPROOF',t,.129,1.861,.383,.047,ink);
    bold('13',t,.131,1.694,.238,.194,snow);
    bold('30',x-.213,.118,1.791,.596,.526,snow,.015);
    percent(x+.257,.107,1.93,.277,snow);
    bold('OFF',x+.263,.112,1.653,.292,.216,snow);
    bold('LEAKPROOF',x-.116,.121,1.402,1.057,.146,snow,.006);
  }
}
function spectacles(x,y,z,w,tilt,m){
  const at=(u,vv)=>v(x+w*u,y+.008*u,z+w*(vv+u*tilt));
  for(let s of [-1,1]){
    const p=[];
    for(let k=0;k<=11;k++){
      const a=tau*k/11;
      p.push(at(s*.257+.216*Math.cos(a),.149*Math.sin(a)+.036*Math.cos(2*a)));
    }
    tube(p,w*.026,m,4);
    rod(at(.476*s,.068),at(.459*s,.077).add(Y.scale(w*.393)),w*.019,m,4);
  }
  rod(at(-.059,.048),at(.059,.047),w*.029,m,4);
}
export function eyewear(){
  // An actual spectacles case instead of an unlit dark shopfront.
  B(.363,.316,.294,2.983,.657,.359,ink);
  for(let h of [.407,.811,1.268,1.697]){
    B(.407,.366,h,2.956,.721,h+.041,tin);
    for(let i=0;i<5;i++){
      const x=.638+i*.511,y=.419+.071*Math.sin(i+h);
      const col=[brass,ink,garnet,turquoise,oyster][(i+Math.floor(h*7))%5];
      B(x-.15,y+.023,h+.041,x+.153,y+.112,h+.113,col);
      spectacles(x,y,h+.178,.218+.039*Math.cos(4.38*i),.063*Math.sin(i+h),col);
    }
  }
  for(let x of [.417,1.743,2.938])B(x-.016,.447,.292,x+.017,.491,1.761,ink);
  B(.287,.221,2.781,3.019,.294,3.111,silk);
  for(let i=0;i<4;i++)spectacles(.69+i*.635,.189,2.938,.34,.016,[ink,gold,plum,ink][i]);
  emitter(v(1.6,.681,1.682),2.711,.912,0xffb86d);
}
export function sleepShop(){
  // Storefront addressing reads 290 in the footage, despite 290A
  // being the city address for the unit. The O is a crescent.
  text('D',6.083,-.268,3.199,.364,.452,chalk);
  text('ZY',7.264,-.267,3.199,.829,.452,chalk);
  const c=v(6.55,-.278,3.202);
  for(let i=0;i<19;i++){
    const t=k=>pi*(.752+1.72*k/19);
    const point=(k,r)=>c.add(v(.209*r*Math.cos(t(k)),0,.229*r*Math.sin(t(k))));
    const inner=k=>point(k,1-.329*Math.sin(pi*k/19));
    if(i===0)tri(point(i,1),point(i+1,1),inner(i+1),chalk);
    else if(i===18)tri(point(i,1),point(i+1,1),inner(i),chalk);
    else quad(point(i,1),point(i+1,1),inner(i+1),inner(i),chalk);
  }
  for(let i=0;i<2;i++){
    const x=7.82+.533*i;
    rod(v(x-.247,.573,2.414),v(x+.248,.573,2.414),.044,brass,7);
    B(x-.224,.561,.596,x+.226,.684,2.417,i===1?silk:cream);
    for(let j=0;j<3;j++)B(x-.209+.146*j,.537,.624,x-.149+.146*j,.564,2.366,i?linen:snow);
    for(let z of [.73,.76,1.373])B(x-.229,.529,z,x+.228,.558,z+.008,iron);
  }
  B(7.482,.213,.447,8.808,.243,.766,salt);
  text('TEMPERATURE REGULATING',8.144,.199,.694,1.222,.065,ink);
  text('BEDDING COLLECTION',8.144,.198,.576,1.14,.077,ink);
  for(let [i,str]of ['DUVETS','BEDDING','MATTRESSES'].entries())text(str,6.787,.155,1.934-i*.181,.873,.094,midBlue);
  emitter(v(7.957,.118,1.501),3.307,.882,0xffecd4);
}

function stand(x,y,z,w,h,bg,coat,writing,inkColour){
  board(x,y,z,w,h,bg);
  const a=v(0,.316,h),p=v(x,y-.316,z);
  const at=(t,d)=>p.add(a.scale(t)).sub(Y.scale(d));
  face(at(.068,.009).sub(X.scale(.426*w)),X.scale(.851*w),a.scale(.862),coat);
  for(let [str,t,l,k]of writing)inscription(str,at(t,.022),X,a.unit(),l*w,k*h,inkColour);
}
export function notices(){
  stand(5.116,-.521,.329,.509,.893,charcoal,wine,[['SALE',.557,.738,.142],['SOX',.273,.38,.068]],salt);
  stand(9.454,-.527,.334,.564,.94,ink,stone,[['WALK',.712,.69,.106],['INS',.557,.47,.13],['AVAILABLE',.413,.741,.083]],salt);
}
export function twinBoards(){
  // Two independent framed boards in front of the dark west door.
  for(let [i,x]of [.824,1.391].entries()){
    const m=i?ink:linen;
    stand(x,-.637,.324,.487,.868,ink,m,i?[['FREE',.829,.64,.083],['PIERCING',.678,.731,.087],['OFFER',.529,.582,.084]]:
      [['LMNT',.839,.719,.084],['BEAUTY CLINIC',.712,.811,.052]],i?ivory:charcoal);
    const base=v(x,-.964,.327);
    for(let j=0;j<3;j++){
      const t=.166+j*.038;
      const a=base.add(v(-.178,t*.316,t*.868));
      face(a,X.scale(.227+j*.054),v(0,.004,.011),i?salt:ash);
    }
    if(!i){
      const d=v(0,.316,.879),c=base.add(d.scale(.481));
      for(let j=0;j<9;j++){
        const a=c.add(v(-.219,.023,.061)).sub(d.scale(.018*j));
        face(a,X.scale(.211),d.scale(.008),ink);
      }
      face(c.add(v(.041,0,-.071)),X.scale(.142),d.scale(.201),copper);
    }
  }
}


export function snacks(){
  for(let [str,x,w,h]of [['EXOTIC',1.229,1.674,.271],['SNAX',3.198,1.209,.291],['GTA',4.017,.422,.161]]){
    bold(str,x,-.256,3.169,w,h,stained,.031);
    bold(str,x,-.278,3.173,w,h,chalk,.013);
  }
  // The graphic is retained as colour fields. No commercial mascot or
  // collectible character has been copied.
  for(let [r,d,m]of [[.361,.224,charcoal],[.34,.291,blue],[.318,.319,dusk]])
    rod(v(2.307,-.127,3.181),v(2.307,-d,3.181),r,m,21);
  ellipse(2.294,-.331,3.252,.206,.169,stained,16,-.229);
  ellipse(2.31,-.339,3.208,.137,.146,caramel);
  for(let s of [-1,1]){
    beam(v(2.31,-.351,3.062),v(2.31+s*.213,-.351,3.204),.031,.052,gold,Y);
    ellipse(2.31+s*.224,-.369,3.226,.031,.052,salt,10);
  }
  B(2.213,-.357,2.936,2.406,-.332,3.123,gold);
  B(2.182,-.357,3.113,2.436,-.332,3.144,gold);
  B(2.924,.213,1.313,4.122,.263,2.312,salt);
  B(2.943,.205,1.626,4.101,.212,2.294,sky);
  text('LABUBU',3.519,.179,2.112,.851,.166,wine);
  bold('SOLD HERE',3.562,.184,1.448,.834,.126,ink,.004);
  for(let j=0;j<10;j++){
    const a=tau*j/10;
    const x=3.521+.391*Math.cos(a),z=1.824+.117*Math.sin(a);
    ellipse(x,.192,z,.044,.067,[wine,berry,turquoise,caramel,dusk][j%5],7);
  }
  for(let j=0;j<4;j++){
    const x=3.164+.243*j,y=.432+.071*Math.sin(j);
    const h=.488+.221*Math.sin(1.887*j),m=[wine,sky,shamrock,gold][j];
    B(x-.092,y,.246,x+.093,y+.225,h+.496,m);
    for(let k=0;k<4;k++)B(x-.086,y-.011,.283+k*.172,x+.092,y+.015,.292+k*.172,salt);
  }
  for(let y of [.791,1.382,1.972])for(let x of [.374,4.209])
    B(x-.019,y-.137,2.62,x+.019,y+.138,2.667,violet);
  for(let i=0;i<4;i++){
    const z=.652+i*.426;
    B(.517,3.517,z,4.097,3.68,z+.046,ink);
    for(let j=0;j<14;j++){
      const x=.593+j*.239;
      B(x,3.522,z+.052,x+.216,3.691,z+.273,[turquoise,sky,rose,gold][(j+i*3)%4]);
    }
  }
}
function wing(){
  // Flying goose on the two side gussets of the canopy. The front
  // carries just the shop name, as in both doorway photographs.
  const wing=[[.051,-.021],[.114,-.048],[.196,-.034],[.255,.033],[.257,.269],
    [.306,.227],[.334,.281],[.369,.22],[.403,.249],[.447,.137],[.496,-.009],
    [.614,-.113],[.681,-.169],[.581,-.16],[.536,-.149],[.426,-.217],
    [.267,-.181],[.109,-.062],[.051,-.076],[.024,-.061]];
  const point=([x,z],d)=>v(x,-d,3.068+z);
  for(let i=0;i<wing.length;i++){
    const a=point(wing[i],.007),b=point(wing[(i+1)%wing.length],.007),c=v(.34,-.007,3.02);
    if(a.sub(c).cross(b.sub(c)).y<0)tri(c,a,b,wine);else tri(c,b,a,wine);
    beam(a.sub(Y.scale(.011)),b.sub(Y.scale(.011)),.01,.021,ivory,Y);
  }
  for(let i=0;i<4;i++){
    const a=v(.259+.053*i,-.029,3.073-.024*i),b=a.add(v(.022,0,.153-.012*i));
    beam(a,b,.015,.018,ivory,Y);
  }
  const a=v(.175,-.029,2.995),b=v(.397,-.029,2.977),c=v(.561,-.029,2.905);
  tri(c,b,a,ivory);
}
export function soxPanel(){
  const x=6.806;
  bold('THE GREAT CANADIAN',x,-.812,3.281,3.328,.215,salt,.009);
  bold('SOX SHOP',x,-.815,2.847,3.257,.383,chalk,.019);
  place(v(4.655,.012),v(.119,-.993),wing);
  place(v(8.881,-.769),v(.118,.993),wing);
  // Red and black pricing tags, colourful cuff/heel and hanging hooks.
  const palette=[rose,caramel,sky,mint,plum,turquoise,blue,gold];
  for(let l of [4.998,8.737])for(let j=0;j<3;j++){
    const z=1.442+.362*j;
    for(let k=0;k<3;k++){
      const x=l-.149+.14*k;
      const m=palette[(k+3*j+Math.round(l))%8];
      B(x-.061,.388,z,x+.061,.48,z+.293,m);
      B(x-.061,.371,z+.201,x+.06,.393,z+.237,salt);
      B(x-.051,.37,z+.171,x+.059,.391,z+.187,[ink,gold][j%2]);
    }
  }
  B(5.021,3.877,.515,8.632,4.073,2.668,walnut);
  for(let j=0;j<5;j++)for(let k=0;k<11;k++){
    const x=5.147+.298*k,z=.615+.376*j;
    B(x-.101,3.808,z,x+.127,3.926,z+.342,palette[(j+3*k)%8]);
    B(x-.112,3.773,z+.226,x+.13,3.821,z+.249,salt);
  }
  B(4.764,.161,1.123,5.646,.193,2.282,charcoal);
  for(let row=0;row<3;row++){
    const z=1.151+.361*row;
    B(4.764,.109,z-.004,5.637,.176,z+.034,ink);
    for(let col=0;col<6;col++){
      const x=4.804+col*.136, h=z+.042;
      const low=[dusk,shamrock,blue,caramel,stained,sky][(col+2*row)%6];
      const cuff=[mint,salt,rose,plum,sky][(col+row*3)%5];
      B(x,.107,h,x+.115,.165,h+.286,low);
      B(x+.007,.102,h+.148,x+.108,.121,h+.225,cuff);
      B(x+.012,.094,h+.085,x+.098,.111,h+.121,salt);
      B(x+.014,.097,h+.066,x+.091,.112,h+.077,chalk);
    }
  }
  B(4.773,.179,.576,5.161,.191,1.088,mint);
  B(4.788,.168,.632,5.137,.181,1.018,sky);
  text('SOX',4.963,.151,.786,.279,.086,blue);
  for(let j=0;j<3;j++){
    const z=.491+j*.316;
    B(5.223,.317,z,5.641,.873,z+.032,tin);
    for(let k=0;k<3;k++)B(5.285+.122*k,.324,z+.038,5.382+.122*k,.589,z+.247,palette[j+k]);
  }
}
function ficus(x,y,z,s){
  place(v(x,y,z),X,()=>{
    rodZ(0,0,0,.329*s,.164*s,stone,11,.223*s);
    rodZ(0,0,.298*s,.351*s,.224*s,enamel,11);
    rodZ(0,0,.346*s,.361*s,.211*s,smoked,10);
    rodZ(0,0,.342*s,1.273*s,.043*s,walnut,6,.019*s);
    for(let j=0;j<12;j++){
      const a=2.398*j,r=.347*s*(1-j/19);
      const d=v(Math.cos(a),Math.sin(a)),u=Z.cross(d);
      const p=v(0,0,s*(.559+.054*j)),b=p.add(d.scale(r)).add(Z.scale(.257*s));
      rod(p,b,.012,walnut,5,.007);
      for(let i=0;i<4;i++)for(let k of [-1,1]){
        const l=mix(p,b,.23+.225*i);
        const tip=l.add(d.scale(.142*s)).add(u.scale(.083*k*s)).add(Z.scale(.061*Math.cos(4.399*i+j)));
        leaflet(l,tip,u.scale(.073*s),Z.scale(.026*s),k===1?shamrock:mint,darkLeaf);
      }
    }
  });
}
export function piercing(x){
  const stem=(p,q,w,m,z=3.397)=>{
    const a=v(x+p[0],-.178,z+p[1]),b=v(x+q[0],-.178,z+q[1]);
    beam(a,b,.119,w,copper,Y);
    beam(a.sub(Y.scale(.061)),b.sub(Y.scale(.061)),.014,w*.842,m,Y);
  };
  stem([-.478,.233],[-.135,-.229],.078,gold);
  stem([-.475,-.228],[-.153,.242],.022,brass);
  for(let a of [-.482,-.135])for(let h of [-.227,.237])stem([a-.071,h],[a+.083,h],.022,gold);
  const curve=[[.446,.157],[.393,.211],[.282,.239],[.199,.227],[.135,.166],[.133,.095],
    [.173,.052],[.386,-.044],[.438,-.091],[.451,-.146],[.413,-.204],[.339,-.233],[.231,-.231],[.151,-.193],[.121,-.107]];
  for(let i=1;i<curve.length;i++)stem(curve[i-1],curve[i],i<4||i>11?.027:.058,gold);
  for(let t of [9.534,10.86,12.359,13.526,14.737,16.02]){
    const a=v(t,.027,3.761),b=v(t,-.378,3.805),c=v(t,-.358,3.733);
    rod(a,b,.014,ink,5);rod(b,c,.063,ink,8,.112);
    rod(c,c.sub(Z.scale(.008)),.081,lampWarm,8);
  }
  for(let t of [.619,1.302])shopSpot(12.811,t,2.79);
  ficus(11.472,.673,.576,.93);ficus(14.826,.712,.557,.816);
  B(14.62,.199,1.747,15.968,.221,2.516,ink);
  for(let [t,h]of [['TATTOO',2.309],['PIERCING',1.961]])text(t,15.325,.188,h,.929,.138,oyster);
  // Fine slanted purple tube in the two display windows. Its letters
  // are narrower than the gold carved capitals of the fascia above.
  const sign=(x,z,k,w,colour)=>{
    const at=(u,s)=>v(x+(u-1.462+s*.051)*w,.087,z+s*w*.62-.094*u*w);
    for(let path of k)contour(at,path,.012,.012,colour,true);
  };
  const fine=[
    [[.271,.397],[.788,.942,.698,.572],[.612,.186,.374,.009],[.278,-.044,.402,.372],[.582,1.073],[.497,.655,.097,.449]],
    [[.625,.197],[.753,.57,.827,.568],[.833,.477,.711,.176],[.913,.018,1.024,.523],[1.154,.714,1.043,.406],[.976,.123,1.234,.169],[1.338,.224,1.47,.526],[1.358,.139,1.459,.145]],
    [[1.59,.216],[1.873,.693,2.503,.694],[2.731,.676,2.382,.48],[1.948,.273,1.791,.348],[1.649,.413,2.066,.85]],
    [[1.989,.246],[2.155,.085,2.243,.356],[2.451,.528,2.327,.254],[2.553,.088,2.737,.419]],
  ];
  sign(10.48,2.316,fine,.384,new M(0xf238e1,1.771));
  sign(15.326,2.412,fine,.422,new M(0xde45e4,1.725));
  for(let [u,z]of [[10.667,2.083],[15.27,2.117]]){
    text('TATTOO',u,.082,z,.63,.088,chalk,.186);
    text('PIERCING',u,.08,z-.185,.85,.085,chalk,.142);
  }
  text('FINE JEWELLERY',15.221,.076,2.644,.941,.091,gold,.104);
  for(let [x,y]of [[11.738,.149],[14.059,.513]]){
    B(x-.096,y,.606,x+.109,y+.027,.959,whiteMetal);
    text('PASS',x,y-.007,.884,.167,.046,shamrock);
    for(let j=0;j<3;j++)panel(x-.076,x+.071,y-.009,.796-j*.046,.811-j*.046,ink);
  }
  for(let [x,y]of [[16.571,-.231]]){
    B(x-.07,y+.04,2.754,x+.075,y+.14,3.321,ink);
    rodZ(x,y,2.73,3.144,.071,oyster,12);
    for(let k=0;k<5;k++){
      const z=2.741+.081*k;
      for(let j=0;j<10;j++){
        const p=u=>v(x+.074*Math.cos(u),y+.074*Math.sin(u),z+u*.012);
        const a=p(j*tau/10),b=p((j+1)*tau/10),d=Z.scale(.043);
        quad(a,b,b.add(d),a.add(d),k%2?blue:rose);
      }
    }
    rodZ(x,y,3.122,3.235,.077,lamp,10,.063);
  }
  rainLink();
}
function rainLink(){
  const path=[v(9.107,-.131,.249),v(9.099,-.163,2.067),v(9.097,-.166,3.71),v(9.17,-.077,4.679)];
  tube(path,.038,dusk,6);
  const p=[v(8.842,-.082,5.617),v(9.372,-.059,5.311),v(9.611,-.03,5.113)];
  tube(p,.015,ink,6);
  for(let [x,z]of [[9.052,5.053],[9.126,4.873]]){
    const pts=[];
    for(let i=0;i<14;i++){
      const t=tau*i/13;
      pts.push(v(x+.138*Math.cos(t),-.091,z+.166*Math.sin(t)));
    }
    tube(pts,.013,ink,5);
  }
}
function shopSpot(x,y,z){
  rodZ(x,y,z-.039,z,.126,ink,10);
  rodZ(x,y,z-.051,z-.036,.084,lamp,10);
}

