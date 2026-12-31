// Folded-aluminium channel letters of the Queen/Beverley drugstore.
// The split red/clear signs and blue circular mark have separate returns.
import {M,B,X,Y,Z,v,pi,rod,panel,quad,place,frame,beam,tri,text,
  zinc,snow} from './craft.js';
import {contour,lowercase} from './queen-type.js';
import {glassLight} from './queen-joinery.js';
import {inscription} from './letter.js';
export const silver=new M(0xc9c8cb,.472),lightAlloy=new M(0xd6d6d9,.487),
  redFace=new M(0xb9233c,1.513),redReturn=new M(0x6f1b2e,.449),
  burgundy=new M(0xb52339,.342),carmine=new M(0xb91831,.258),
  cyan=new M(0x44addf,1.517),blueEdge=new M(0x387690,.449),
  bright=new M(0xf6f4ee,1.529),signGlass=new M(0x94acc0,-7.45),
  blush=new M(0xdf9aad,.0218),ink=new M(0x2a282d,.0218);

const letters={
  S:[[[.836,.786],[.746,.94,.441,.917],[.144,.902,.137,.706],[.119,.551,.549,.479],[.912,.418,.867,.244],[.807,.058,.496,.081],[.179,.068,.109,.241]]],
  H:[[[.131,.022],[.131,.977]],[[.865,.022],[.865,.977]],[[.132,.514],[.866,.514]]],
  O:[[[.51,.083],[.113,.081,.106,.488],[.097,.91,.49,.917],[.9,.924,.896,.512],[.903,.081,.51,.083]]],
  P:[[[.128,.02],[.128,.904],[.571,.904],[.89,.904,.872,.638],[.881,.403,.546,.403],[.128,.403]]],
  E:[[[.906,.107],[.131,.107],[.132,.898],[.886,.898]],[[.132,.516],[.806,.516]]],
  D:[[[.138,.099],[.138,.903],[.452,.903],[.86,.907,.876,.503],[.88,.099,.452,.099],[.138,.099]]],
  U:[[[.126,.979],[.126,.416],[.12,.07,.5,.083],[.889,.061,.864,.431],[.864,.979]]],
  G:[[[.825,.744],[.778,.912,.495,.913],[.104,.903,.112,.473],[.121,.087,.495,.088],[.796,.075,.867,.395]],[[.897,.013],[.897,.464],[.509,.464]]],
  M:[[[.111,.019],[.111,.91],[.182,.91],[.499,.225],[.809,.91],[.894,.91],[.894,.018]]],
  A:[[[.062,.041],[.467,.899],[.547,.899],[.942,.041]],[[.219,.324],[.774,.324]]],
  T:[[[.05,.906],[.946,.906]],[[.498,.911],[.498,.029]]],
};
letters.R=[...letters.P,[[.505,.396],[.878,.056]]];
Object.assign(letters,{
  V:[[[.055,.942],[.452,.071],[.55,.071],[.947,.942]]],
  N:[[[.118,.022],[.118,.947],[.24,.947],[.82,.067],[.89,.067],[.889,.976]]],
  W:[[[.091,.966],[.224,.079],[.303,.079],[.49,.721],[.524,.721],[.684,.079],[.768,.079],[.918,.958]]],
  I:[[[.501,.019],[.501,.978]]],
  B:[[[.127,.096],[.127,.914],[.584,.914],[.834,.907,.83,.705],[.835,.51,.566,.503],[.13,.503]],[[.503,.503],[.865,.49,.865,.297],[.876,.09,.611,.096],[.128,.096]]],
  L:[[[.142,.977],[.142,.093],[.87,.093]]],
  C:[[[.845,.762],[.723,.929,.514,.922],[.083,.915,.087,.494],[.099,.083,.506,.076],[.799,.073,.86,.283]]],
  K:[[[.121,.016],[.121,.971]],[[.12,.34],[.869,.927]],[[.429,.56],[.885,.082]]],
  Q:[[[.51,.083],[.113,.081,.106,.488],[.097,.91,.49,.917],[.9,.924,.896,.512],[.903,.081,.51,.083]],[[.608,.336],[.928,.025]]],
});
export function raised(words,x,y,z,w,h,target,depth,back=redReturn){
  const scale=t=>t===' '? .473:t==='M'?1.136:t==='T'?.931:t==='I'?.42:t==='W'?1.16:1;
  const cursors=[...words],pitch=w/cursors.reduce((a,t)=>a+scale(t),0);
  let u=x-w/2;
  for(let glyph of cursors){
    const t=scale(glyph)*pitch;
    if(glyph!==' ')for(const path of letters[glyph]){
      for(const [d,fat,r,colour]of [[depth/2,.246,depth,back],[depth+.009,.206,.019,target]]){
        const at=(a,b)=>{
          const x=u+(.038+.908*a)*t;
          return v(x,(typeof y==='number'?y:y(x))-d,z+(b-.5)*h);
        };
        contour(at,path,Math.min(h,t)*fat,r,colour);
      }
    }
    u+=t;
  }
}
function circle(x,y,z,r){
  // The mark is an oblique oval. Its long axis rises to the right.
  const at=(a,d)=>v(x+(Math.cos(a)+.22*Math.sin(a))*r,y-d,z+r*Math.sin(a));
  for(let i=0;i<28;i++){
    const a=pi*i/14,b=pi*(i+1)/14;
    tri(v(x,y-.161,z),at(a,.161),at(b,.161),cyan);
    quad(at(a,0),at(b,0),at(b,.161),at(a,.161),blueEdge);
    tri(v(x,y,z),at(b,0),at(a,0),blueEdge);
  }
  const p=(u,t)=>v(x+r*u,y-.173,z+r*t);
  contour(p,[[-.509,.235],[.419,.235],[.485,.179,.401,.126],[.147,.025]],.106*r,.017,bright);
  contour(p,[[-.421,.089],[.356,-.647],[-.329,-.657],[-.127,-.453]],.121*r,.014,bright);
  contour(p,[[-.446,.432],[.246,.432]],.154*r,.012,bright);
  rod(p(.421,.551).add(Y.scale(.014)),p(.421,.551),.094*r,bright,9);
}
export function drugName(l,r,y,z,h){
  const edge=r-h*2.345;
  raised('SHOPPERS DRUG MART',(edge+l)*.5,y,z,edge-l,h,redFace,h*.368);
  circle(r-h*.69,y,z,h*1.081);
}
export function mainName(){
  // DVT sheet 2. The backing stands on steel brackets, with a shallow
  // bow across 8.23 m. Channel face stands 127 mm off the curved panel.
  const a=14.177,b=22.407,z=3.361,h=z+1.278,mid=(a+b)/2;
  const slate=new M(0x45454a,.47),curve=x=>-.458+.003393*(x-mid)**2;
  for(let x of [a+.23,b-.23])for(let t of [z+.225,h-.232]){
    B(x-.132,-.089,t-.137,x+.131,.083,t+.133,slate);
    B(x-.069,-.444,t-.071,x+.063,-.065,t+.066,zinc);
  }
  for(let i=0;i<18;i++){
    const x=a+(b-a)*i/18,r=a+(b-a)*(i+1)/18;
    const p=(u,t,d)=>v(u,curve(u)+d,t);
    quad(p(x,z,0),p(r,z,0),p(r,h,0),p(x,h,0),lightAlloy);
    quad(p(r,z,.082),p(x,z,.082),p(x,h,.082),p(r,h,.082),silver);
    for(let t of [z+.083,h-.091])beam(p(x,t,.077),p(r,t,.077),.164,.166,silver,Z);
    if(i%3===0)beam(p(x,z+.094,.083),p(x,h-.071,.083),.041,.116,zinc,X);
  }
  for(let u of [a,b])B(u-.037,curve(u),z,u+.043,curve(u)+.143,h,silver);
  raised('SHOPPERS',17.538,curve,4.202,4.672,.452,bright,.127);
  raised('DRUG MART',18.656,curve,3.685,2.79,.259,bright,.127);
  circle(20.819,curve(20.819)+.011,4.002,.553);
}
export function redBlade(x,y,z,name=true) {
  const h=z+3.044;
  for(const t of [z,h]){
    B(x-.082,y-.061,t-.103,x+.078,y+.091,t+.109,silver);
    B(x-.029,y-.891,t-.029,x+.03,y,t+.03,zinc);
    B(x-.053,y-.914,t-.018,x+.054,y-.448,t+.021,silver);
  }
  B(x-.014,y-.879,z+.009,x+.014,y-.499,h-.006,burgundy);
  const slate=new M(0x45454a,.47);
  B(x-.328,y-.684,h+.073,x+.326,y-.657,h+.108,slate);
  B(x-.021,y-.699,h,x+.023,y-.637,h+.118,zinc);
  for(const k of [-1,1]){
    const a=v(x+k*.016,y-.691,z+1.522);
    rod(v(x+.318*k,y-.667,h+.089),v(x+.275*k,y-.66,h-.014),.051,slate,8,.075);
    rod(v(x+.275*k,y-.66,h-.014),v(x+.266*k,y-.659,h-.027),.067,glassLight,8);
    if(name?k<0:k>0){
      inscription('SHOPPERS',a.add(Y.scale(k*.072)).sub(Z.scale(.288)),Z,Y.scale(-k),1.947,.127,bright);
      inscription('DRUG MART',a.add(Y.scale(-k*.076)).sub(Z.scale(.664)),Z,Y.scale(-k),1.241,.082,bright);
      place(v(x+k*.019,y-.693),Y.scale(k),()=>{
        rod(v(0,.011,h-.462),v(0,-.013,h-.462),.16,cyan,16);
        const p=(u,t)=>v(u,-.021,h-.462+t);
        contour(p,[[-.077,.027],[.049,.027],[.03,.014]],.015,.01,bright);
        contour(p,[[-.052,.01],[.06,-.086],[-.047,-.086]],.018,.011,bright);
      });
    }else inscription('OPEN TO MIDNIGHT',a,Z,Y.scale(-k),2.391,.12,snow);
  }
}
export function promotions(a,b,y,z,h) {
  const x=(a+b)*.5,w=b-a,d=h-z;
  B(a+.012,y,z+.012,b-.013,y+.076,h-.009,silver);
  frame(a,b,y-.047,z,h,.038,.066,lightAlloy);
  for(let [j,m]of [carmine,new M(0x417eac,.381),ink].entries())
    panel(a+.031,b-.031,y-.019,z+d*j/3,z+d*(j+1)/3,m);
  text('OPEN TO MIDNIGHT',x,y-.032,z+.828*d,.829*w,.057*d,snow);
    lowercase('beauty',x-.207*w,y-.037,z+.516*d,.373*w,.082*d,snow,.067,.082);
  text('BOUTIQUE',x+.192*w,y-.041,z+.507*d,.406*w,.051*d,snow);
  lowercase("Food you'll love",x,y-.034,z+.181*d,.839*w,.087*d,bright,.117,.082);
  frame(a+.046,b-.046,y-.057,z+.037,h-.034,.014,.038,silver);
  panel(a+.062,b-.062,y-.061,z+.044,h-.047,signGlass);
}
