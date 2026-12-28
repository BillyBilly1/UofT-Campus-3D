// Ontario Police Memorial. The cast bronze group is integral to the
// granite pedestal, facing the diagonal path. No names are guessed on
// the incised panels of the eight-part Wall of Honour.
import { M,B,v,segment,plate,quad,tri,rod,group,letters,emitter,pair } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { hedge } from '../../design.js';

const dark=new M(0x333838,.44),bronze=new M(0x494c48,.41),rim=new M(0x595b52,.39),
  cavity=new M(0x292b2c,.33),gold=new M(0xc19659,.53),
  granite=new M(0xabaeae,.0216),face=new M(0xb7b7b4,.0216),cap=new M(0xc6c4ba,.0216),
  letter=new M(0x8b8e89,.0216),marble=new M(0xc8bfb2,.0216),steel=new M(0xaaaba4,.56),
  flag=new M(0xb13632,.0218),white=new M(0xe5decd,.0218),lamp=new M(0xffe2ae,1.38),
  pewter=new M(0x81796e,.52),maple=new M(0x983a33,.0218);
const court=segment([1079.16,-146.463],[1078.455,-147.172]);
function sculpture(c,early){
  // Coat, sleeves and peaked cap of the earlier relief. The second
  // casting has a shorter waist and projects at the shoulder.
  const q=(x,z,d)=>court.at(c+x,z+2.36,d-5.523);
  const body=(rows,m=bronze,n=9)=>{
    const point=([x,z,d,w,r],i)=>{
      const a=i*Math.PI*2/n;
      return q(x+w*Math.cos(a),z,d+r*Math.sin(a));
    };
    for(let j=1;j<rows.length;j++)for(let i=0;i<n;i++)quad(point(rows[j-1],i),
      point(rows[j-1],i+1),point(rows[j],i+1),point(rows[j],i),m);
    const end=rows.at(-1),p=q(end[0],end[1],end[2]);
    for(let i=0;i<n;i++)tri(point(end,i),point(end,i+1),p,m);
  };
  const rib=(a,b,r,k=r,m=bronze)=>rod(q(...a),q(...b),r,m,7,k);
  const s=early?1:-1;
  for(const k of pair){
    const leg=k*.161,step=k===s?.139:-.138;
    body([[leg,.019,step+.084,.117,.248],[leg,.099,step+.104,.12,.229],
      [leg,.192,step,.113,.157],[leg,.35,step,.119,.123],
      [leg,.588,step*.697,.123,.139],[leg-.031,.731,step*.564,.119,.153],
      [leg,.986,step*.38,.151,.157],[leg,1.223,0,.174,.169]],bronze,7);
    rib([leg+.041,.287,step+.098],[leg+.029,.657,step*.697+.125],.014,.024,rim);
  }
  body([[0,early?.947:1.162,0,.377,.223],[.014,1.24,.032,.316,.219],
    [.022,1.476,.032,.277,.181],[.041,1.756,.071,.327,.212],
    [.023,1.922,.054,.354,.169],[-.002,2.044,.018,.157,.119]]);
  body([[.021,1.364,.048,.317,.213],[.021,1.444,.048,.311,.211]],dark);
  for(const k of pair){
    const u=k*.311,a=k*.407,n=k===s;
    const b=early&&n?[.521,1.452,.388]:!early&&n?[-.261,1.294,.417]:[a,1.133,.092];
    rib([u,1.91,.048],[a,1.559,.152],.141,.119);
    rib([a,1.562,.152],b,.12,.087);
    rib([b[0],b[1]-.095,b[2]+.018],b,.074,.082,rim);
    rib([.022,1.698,.281],[k*.181,1.978,.173],.024,.04,rim);
    rib([k*.285,1.986,.083],[k*.123,2.041,.035],.034,.021,dark);
    for(let j=0;j<3;j++)rib([k*.079,1.486+j*.103,.235],[k*.079,1.486+j*.103,.267],.018,.016,pewter);
  }
  body([[.012,1.989,.038,.103,.112],[.007,2.096,.121,.148,.164],
    [.005,2.241,.112,.183,.18],[.011,2.334,.073,.179,.183],
    [.014,2.392,.041,.114,.148]],bronze,10);
  for(const k of pair){
    rib([k*.123,2.219,.243],[k*.017,2.232,.289],.021,.026,rim);
    rib([k*.108,2.18,.237],[k*.049,2.187,.282],.014,.011,cavity);
  }
  rib([0,2.191,.277],[0,2.126,.322],.021,.038,rim);
  rib([-.038,2.086,.281],[.071,2.094,.262],.014,.016,dark);
  if(early){
    rib([.003,2.292,.132],[.014,2.331,.114],.237,.219,dark);
    rib([.012,2.322,.092],[.002,2.433,.113],.198,.235,bronze);
    rib([.014,2.417,.092],[.003,2.467,.111],.244,.213,rim);
  }else{
    rib([0,2.304,.066],[-.011,2.426,.119],.2,.112,dark);
    rib([-.109,2.277,-.039],[-.082,2.098,-.13],.136,.098,dark);
    rib([-.148,1.899,-.071],[-.439,1.261,-.086],.052,.083,dark);
  }
}
function memorial(){
  const q=(u,t,d)=>court.at(u,t,d-5.498);
  const side=(s,z,w,k)=>q(s*w,z,k);
  for(const s of pair){
    const w=s===-1?1.267:1.273;
    const a=q(s*w,.207,.473),b=q(s*w,.207,-.557),
      c=q(s*1.092,2.181,-.515),d=q(s*1.092,2.181,.433);
    quad(...(s<0?[a,b,c,d]:[b,a,d,c]),granite);
  }
  for(const s of pair){
    const d=s>0?.473:-.557,t=s>0?.433:-.515;
    quad(side(s,.207,1.273,d),side(-s,.207,1.267,d),
      side(-s,2.181,1.092,t),side(s,2.181,1.092,t),granite);
  }
  court.ledge(-1.084,1.084,2.127,2.281,-6.011,-5.034,cap);
  court.ledge(-.976,.974,2.277,2.371,-5.961,-5.099,dark);
  court.ledge(-.673,.672,1.004,1.841,-5.043,-4.994,gold);
  court.ledge(-.641,.64,1.035,1.81,-4.997,-4.969,cavity);
  letters(court,'HEROES IN LIFE NOT DEATH',0,1.481,.957,.054,-4.964,gold);
  letters(court,'LA VIE EN FIT DES HEROS NON LA MORT',0,1.124,1.138,.042,-4.964,gold);
  for(const [z,w] of [[1.714,.829],[1.672,.746],[1.381,.366],[1.319,.663],[1.263,.818]]){
    court.panel(-w/2,w/2,z,z+.012,-4.961,pewter);
  }
  sculpture(.426,true);sculpture(-.416,false);
  for(const s of pair)for(let i=0;i<4;i++){
    const pt=k=>court.at(s*5.806*Math.sin(.193+.335*k),.209,-5.638*Math.cos(.193+.335*k));
    const a=pt(i),b=pt(i+1),mid=pt(i+.5);
    const f=segment(s>0?[a.x,a.y]:[b.x,b.y],s>0?[b.x,b.y]:[a.x,a.y]);
    const h=1.891-i*.168;
    f.ledge(-.022,f.width+.023,.206,h,-.211,.168,face);
    f.ledge(-.034,f.width+.037,h-.072,h+.047,-.261,.212,cap);
    f.ledge(.009,f.width-.009,.208,.267,.132,.201,granite);
    for(let j=0;j<2;j++){
      const x=(j+.5)*f.width/2;
      f.panel(x-.191,x+.191,h-.227,h-.207,.175,letter);
      for(let k=0;k<11;k++){
        const t=h-.281-k*.073;
        if(t<.36)break;
        f.panel(x-.291,x+.291,t,t+.012,.174,letter);
        f.panel(x-.334,x-.313,t,t+.012,.174,letter);
      }
    }
    for(let j=0;j<5;j++){
      const p=f.at(j*f.width*.249,.219);
      block(p.x-.224,p.y-.229,p.x+.228,p.y+.235);
    }
    // The clipped screen runs above all eight tablets, level at the
    // centre and stepping down only at the outside piers.
    hedge(f.at(-.106,.179,-.699),f.at(f.width+.105,.179,-.699),
      .923,[2.732,2.717,2.511,2.197][i],0x455832,19);
  }
  for(let j=-3;j<=3;j++){
    const p=q(.368*j,.143,0);
    block(p.x-.464,p.y-.462,p.x+.477,p.y+.471);
  }
}
function poles(){
  for(const s of pair){
    const at=(t,u=0)=>court.at(s*6.008+u,t,1.476);
    rod(at(.119),at(8.369),.053,steel,9,.036);
    rod(at(8.348),at(8.406),.085,pewter,8,.076);
    const material=s>0?flag:maple;
    const curtain=(u,z)=>court.at(s*(6.022-u*.611),z+.934*u,1.48+.165*Math.sin(u*Math.PI*2));
    for(let i=0;i<6;i++){
      const a=i/6,b=(i+1)/6;
      const ps=[curtain(a,6.207-.936*a),curtain(b,6.207-.936*b),curtain(b,7.999-1.426*b),curtain(a,7.999-1.426*a)];
      const m=i===1||i===4?white:material;
      quad(...ps,m);quad(...ps.reverse(),m);
    }
    const p=at(.219);
    block(p.x-.118,p.y-.115,p.x+.121,p.y+.119);
    const l=(h)=>court.at(s*5.94,h,-1.684);
    rod(l(.214),l(4.103),.064,dark,10,.055);
    rod(l(4.036),l(4.189),.089,dark,9,.173);
    rod(l(4.192),l(4.358),.145,lamp,10,.212);
    rod(l(4.351),l(4.551),.214,lamp,10,.082);
    emitter(l(4.364),6.111,33,0xffdcaa);
  }
}
export function honour(){
  group('惠特尼广场花岗岩纪念墙 · Ontario Police Memorial at Whitney Plaza');
  const turf=[[1073.991,-152.084],[1071.922,-147.842],[1072.279,-142.562],[1075.873,-140.243],
    [1080.371,-139.697],[1084.979,-141.474],[1086.307,-144.272],[1078.022,-153.49]];
  plate(turf,.208,marble);
  for(let j=-5;j<5;j++){
    const d=1.003*j,w=Math.sqrt(33.52-d*d);
    court.ledge(-w,w,.164,.212,d-.012,d+.012,granite);
  }
  memorial();poles();
}
