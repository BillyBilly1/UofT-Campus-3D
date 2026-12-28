// 472 Yonge. Aluminium double leaf slightly behind two low red
// dish displays. Black projecting cabinet, bilingual sign, grille
// over a sizzling plate and two bronze granite side piers. Photo
// from the Flaming Kitchen branch listing, Toronto rather than Ajax.
import { B,M,v,X,Y,Z,tri,quad,rod,panel,group,glazing,emitter,cream,oak,brass,zinc,ash,lead,iron } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { mounted,trace } from './grenville-letters.js';
import { flaming,leases } from './grenville-site.js';
const black=new M(0x222326,.418),coat=new M(0x38383d,.422),frame=new M(0xa8a192,.437);
const rail=new M(0xb4ac9e,.439),metal=new M(0xc7beb1,.45),steel=new M(0x636266,.452);
const mahogany=new M(0x75483d,.0216),rust=new M(0x8e4e41,.0216),paint=new M(0x9e4031,.0214);
const glazed=glazing(-8),white=new M(0xe5dfca,.427),paper=new M(0xc7b9ab,.0216),red=new M(0xb03029,.412);
const lime=new M(0xecc88c,1.25),bulb=new M(0xffedc2,1.614),tube=new M(0xec4a2a,1.623);
const gold=new M(0xf6c65a,.411),green=new M(0x738147,.403),bowl=new M(0x303031,.433);
const warm=new M(0xeddaac,1.193),darkWood=new M(0x62433a,.0218),panelled=new M(0xb1784d,.0218);
function stove(x){
  const z=3.982,p=(i,d,h,y=-.421)=>v(x+Math.cos(i*Math.PI/16)*d,y,z+Math.sin(i*Math.PI/16)*h);
  for(let j=0;j<32;j++){
    rod(p(j,.443,.168),p(j+1,.443,.168),.021,bulb,6);
    rod(p(j,.489,.219,-.398),p(j+1,.489,.219,-.398),.034,tube,6);
    tri(v(x,-.396,z),p(j,.479,.211,-.396),p(j+1,.479,.211,-.396),red);
  }
  for(let k=0;k<10;k++){
    const t=(k-4.5)*.082,h=.136*Math.sqrt(1-t*t/.179);
    B(x+t-.017,-.462,z-h,x+t+.018,-.423,z+h,bulb);
  }
  const pts=[[-.467,.089],[-.433,.286],[-.337,.207],[-.328,.368],[-.212,.299],[-.169,.474],
    [-.1,.354],[0,.593],[.077,.307],[.13,.372],[.199,.253],[.288,.419],[.349,.192],[.404,.278],[.459,.102]];
  for(let j=1;j<pts.length;j++){
    const a=v(x+pts[j-1][0],-.413,z+pts[j-1][1]),b=v(x+pts[j][0],-.413,z+pts[j][1]);
    tri(b,a,v(x,-.401,z),tube);
    rod(a,b,.018,bulb,6);
  }
}
function sign(w){
  const c=w*.495;
  B(-.011,-.067,3.316,w+.009,.248,4.986,coat);
  B(.371,-.326,3.642,w-.28,-.029,4.774,black);
  B(.281,-.096,4.895,w-.139,.176,5.014,steel);
  B(.583,-.113,3.446,w-.42,.161,3.489,steel);
  mounted('FLAMING',1.602,-.391,4.22,2.044,.322,bulb,.187,.422,.071,frame);
  mounted('KITCHEN',1.592,-.391,3.812,2.063,.334,bulb,.18,.428,.071,frame);
  stove(c-.061);
  mounted('一火堂',5.036,-.394,4.032,2.238,.589,bulb,.109,.322,.076,frame);
  trace(4.812,-.407,4.198,.135,.344,'733462',tube,.056);
  trace(5.298,-.407,4.289,.108,.242,'214894',tube,.051);
  label('HOT PLATE SNACKS DESSERTS',5.06,-.376,3.823,2.212,.113,bulb);
  for(const [x,m]of [[.786,tube],[2.147,tube],[4.271,lime],[5.762,lime]]){
    B(x-.088,-.123,3.263,x+.077,.085,3.366,black);
    rod(v(x,-.034,3.246),v(x,-.034,3.287),.065,m,7);
  }
}
function dish(fine){
  rod(v(0,0,0),v(0,-.013,0),.143,bowl,16);
  rod(v(0,-.014,0),v(0,-.023,0),.106,paper,14);
  if(!fine)return;
  for(const [x,z,r,m]of [[.031,.031,.059,mahogany],[-.049,.023,.044,green],[.013,-.059,.035,gold],[-.068,-.041,.027,red]]){
    rod(v(x,-.022,z),v(x,-.029,z),r,m,8);
  }
}
function specials(fit,a,b,menu){
  B(a,.04,.511,b,.072,1.189,red);
  for(let j=0;j<4;j++){
    const x=a+.231+j*(b-a-.474)/3,z=j%2?.722:.966;
    fit(dish,x,.033,z,1.111,1.061,24);
    B(x-.112,.019,z-.201,x+.103,.038,z-.172,white);
  }
  const x=menu?a+.424:b-.497;
  B(x-.271,.039,1.433,x+.268,.057,2.128,red);
  label('SPECIAL',x,.027,1.967,.437,.092,white);
  fit(dish,x,.023,1.741,1.216,1.051,24);
  if(!menu)return;
  B(b-.824,.041,1.373,b-.158,.071,2.136,paper);
  B(b-.804,.034,1.951,b-.171,.063,2.113,rust);
  label('DAILY',b-.499,.018,1.976,.449,.114,white);
  for(let j=0;j<5;j++){
    const z=1.443+j*.101;
    B(b-.763,.028,z,b-.39,.05,z+.023,black);
    B(b-.328,.024,z,b-.219,.05,z+.026,red);
  }
}
function table(fine){
  const h=.771;
  B(-.417,-.352,h-.078,.413,.354,h,panelled);
  B(-.104,-.104,0,.106,.102,h-.059,black);
  B(-.196,-.224,.014,.204,.231,.052,iron);
  for(const s of [-1,1]){
    const x=s*.686;
    B(x-.196,-.209,.428,x+.193,.204,.487,black);
    B(x+s*.177-.032,-.201,.454,x+s*.177+.037,.213,.873,darkWood);
    for(const m of [-1,1])for(const k of [-1,1]){
      const p=x+m*.164,y=k*.168;
      B(p-.023,y-.023,0,p+.023,y+.021,.444,black);
    }
  }
  if(!fine)return;
  B(-.211,-.101,h,.215,.125,h+.024,darkWood);
  rod(v(.262,.106,h),v(.262,.106,h+.161),.063,mahogany,7);
  B(.153,.241,h,.323,.317,h+.12,cream);
  for(const u of [-.104,.062])B(u-.039,-.081,h+.043,u+.031,.094,h+.053,white);
}
function counter(fit){
  for(const x of [1.236,5.286])for(const y of [2.117,3.162,4.522,5.597,7.014,8.159,9.196])
    fit(table,x,y,.224,1,1,34);
  B(.351,10.371,.229,5.917,11.137,1.243,darkWood);
  B(.289,10.307,1.211,6.057,11.263,1.302,paper);
  for(const x of [1.121,2.556,4.011]){
    B(x-.621,11.964,1.763,x+.616,12.086,2.498,black);
    B(x-.563,11.912,1.832,x+.542,11.998,2.443,white);
    B(x-.423,11.883,2.232,x+.389,11.92,2.341,red);
    fit(dish,x-.196,11.889,2.016,1,1,26);
  }
  B(4.611,10.688,1.281,4.964,10.946,1.571,black);
  B(4.316,10.593,1.469,5.237,10.755,2.001,coat);
}
function kitchen(w,fit){
  const [a,b,d]=leases.kitchen,c=(a+b)/2;
  B(.141,.006,.099,w-.091,12.222,.219,paper);
  B(.122,.113,3.336,w-.009,12.358,3.578,white);
  B(.116,.096,.202,.357,12.133,4.49,paint);
  B(w-.404,.061,.213,w-.127,12.086,4.494,salt);
  B(.179,12.056,.138,w-.163,12.307,3.496,steel);
  B(.322,.106,2.941,.756,9.443,3.364,red);
  B(.718,.231,2.923,.759,9.332,2.964,bulb);
  for(let j=0;j<15;j++){
    const y=.643+j*.714;
    B(.262,y,.21,w-.421,y+.012,.227,salt);
    if(j<5)B(.407,.199,1.081+j*.281,.438,10.309,1.122+j*.281,rust);
  }
  for(const x of [1.387,3.304,5.343])for(let j=0;j<7;j++){
    const y=.557+j*1.451;
    rod(v(x,y,3.284),v(x,y,3.354),.083,steel,8);
    rod(v(x,y,3.277),v(x,y,3.302),.064,bulb,8);
  }
  for(const [l,r]of [[0,.396],[w-.583,w]]){
    B(l,-.092,.149,r,.234,3.394,mahogany);
    for(const z of [.496,1.289,2.088,2.832])B(l,-.106,z,r,.126,z+.018,rust);
  }
  for(const [l,r]of [[.381,a],[b,w-.576]]){
    B(l,.035,.176,r,.262,.548,rail);
    B(l,.053,.219,r,.114,.461,steel);
    panel(l,r,.016,.531,2.476,glazed);
    specials(fit,l+.027,r-.033,l===b);
  }
  for(const x of [.393,a,b,w-.569]){
    B(x-.041,-.03,.201,x+.042,.196,3.379,frame);
    B(x-.013,-.046,.204,x+.017,.044,3.371,rail);
  }
  for(const [l,r]of [[.411,a],[a,b],[b,w-.569]])
    panel(l,r,.023,2.471,3.348,glazed);
  B(.406,-.029,2.434,w-.554,.114,2.521,rail);
  B(.363,-.054,3.286,w-.463,.267,3.387,black);
  label('472',c,-.044,2.719,.762,.239,cream);
  for(const x of [a,b]){
    B(x-.044,.012,.181,x+.044,d+.109,2.497,metal);
    B(x-.009,-.021,.192,x+.021,.066,2.366,rail);
  }
  B(a,.047,2.346,b,d+.079,2.493,frame);
  B(a,d-.032,.222,b,d+.098,.321,rail);
  B(a,d-.056,2.192,b,d+.057,2.358,metal);
  for(const x of [a+.066,c,b-.069]){
    B(x-.043,d-.054,.219,x+.043,d+.07,2.33,rail);
    B(x-.033,d-.076,.229,x+.037,d-.013,2.311,metal);
  }
  for(const [l,r]of [[a+.036,c-.04],[c+.039,b-.054]]){
    panel(l,r,d,.348,2.232,glazed);
    B(l,d-.074,1.261,r,d-.027,1.328,metal);
    const x=l<c?c-.081:c+.117;
    rod(v(x,d-.166,1.09),v(x,d-.164,1.492),.021,zinc,7);
  }
  B(a,d-.066,2.316,b,d+.094,2.411,steel);
  B(a+.096,d-.124,1.486,a+.393,d-.104,1.859,black);
  label('HOURS',a+.249,d-.139,1.767,.243,.047,white);
  B(1.252,.251,1.849,1.841,.283,2.184,black);
  label('OPEN',1.552,.234,1.932,.495,.16,tube);
  counter(fit);sign(w);
  for(const [x,y,m]of [[1.611,1.473,0xffa96e],[4.427,2.213,0xffdc96],[3.153,6.047,0xffca85],[3.812,9.719,0xffd598]])
    emitter(v(x,y,2.687),3.833,29,m,1);
}
const salt=new M(0xb4a08a,.0216);
export function grenvilleSizzle(){
  group('一火堂双门 · Flaming Kitchen 472');
  elevation(...flaming,kitchen);
}
