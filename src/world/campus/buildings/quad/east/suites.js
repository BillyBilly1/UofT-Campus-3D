// Window-side furniture and blinds. The documented rooms are a guide to
// finishes and use. Contents of individual private apartments are inferred.
// Width of reference opening 2 m, the pivots sit behind the actual glass.
import { B,M,v,X,Y,Z,panel,face,quad,iron,ash,oak,brass,zinc,cream,chalk,lead } from '../../axis-north/fabric.js';

const wool=new M(0xa9a096,.0212),linen=new M(0xd6cfc2,.0212),cord=new M(0xada8a1,.3);
const shade=new M(0xd5b98f,.37942),walnut=new M(0x6c4839,.0218),lightOak=new M(0xb08860,.0218);
const leather=new M(0x433e39,.364),moss=new M(0x43513a,.0212),sea=new M(0x396862,.0212);
function drape(a,b,fine,finish=linen) {
  if(!fine)return panel(a,b,.14,.011,1.954,finish);
  const p=(t,y)=>v(a+(b-a)*t,y,.037);
  for(let j=0;j<8;j++){
    const l=p(j/8,j%2?.084:.173),r=p((j+1)/8,j%2?.173:.084);
    quad(l,r,r.add(Z.scale(1.917)),l.add(Z.scale(1.917)),finish);
  }
  B(a,.117,1.926,b,.211,1.982,cord);
}
function readingLamp(x,y,fine) {
  panel(x-.139,x+.139,y,1.166,1.41,shade);
  panel(x-.014,x+.014,y+.012,.024,1.226,brass);
  if(!fine)return;
  for(const s of [-1,1])
    face(v(x+s*.138,y,1.166),Y.scale(.252),Z.scale(.244),shade);
  face(v(x-.14,y,1.165),X.scale(.28),Y.scale(.249),cream);
  B(x-.125,y-.012,.02,x+.133,y+.229,.071,lead);
}
function pothos(x,y,fine) {
  panel(x-.113,x+.112,y,0,.229,walnut);
  panel(x-.039,x+.053,y+.044,.204,.773,moss);
  if(!fine)return;
  B(x-.111,y,.007,x+.111,y+.217,.224,walnut);
  for(const [dx,h,dz]of [[-.201,.392,.113],[.216,.511,.147],[-.171,.688,.183],[.129,.729,.173]]){
    const p=v(x,y+.031,h),q=p.add(v(dx,-.065,dz)),a=p.add(v(dx*.467,.048,dz-.023)),b=p.add(v(dx*.572,-.091,dz-.153));
    quad(p,a,q,b,moss);
  }
}
function sofa(l,r,y,fine,m){
  panel(l,r,y,.074,.551,m);
  if(!fine)return;
  B(l,y+.031,.038,r,y+.496,.327,m);
  B(l+.026,y+.393,.304,r-.021,y+.518,.635,m);
  B(l-.028,y+.014,.125,l+.073,y+.461,.552,m);
  B(r-.072,y+.014,.114,r+.027,y+.462,.552,m);
}
export function operaBalcony(fine) {
  // 889 #408. Double drapes behind the sliding door, a long grey seat and
  // a floor lamp tucked into the window corner.
  drape(-.95,-.71,fine);drape(.653,.953,fine);
  readingLamp(-.622,.644,fine);sofa(.136,.836,.578,fine,wool);
  if(fine) {
    B(-.57,.841,.072,.058,1.221,.127,leather);
    B(-.584,.833,.269,.081,1.238,.323,walnut);
  }
}
export function bayLibrary(fine){
  // The wall of bookcases and the long reading table in the club room.
  panel(-.914,.168,1.092,.019,1.769,walnut);
  panel(-.89,.072,1.077,.351,1.672,leather);
  panel(.078,.89,.467,.423,.521,lightOak);
  for(const x of [.163,.781])panel(x-.038,x+.038,.521,.042,.439,walnut);
  if(!fine)return;
  for(const y of [.332,.682,1.036,1.377,1.674])B(-.897,.895,y,.113,1.16,y+.042,walnut);
  for(const x of [-.872,-.518,-.167])for(const [h,col]of [[.409,wool],[.754,linen],[1.114,sea],[1.433,lightOak]]){
    B(x,.954,h,x+.207,1.092,h+.181,col);
    panel(x+.078,x+.113,.942,h+.021,h+.178,walnut);
  }
  B(.061,.469,.434,.917,.917,.516,lightOak);
  sofa(.374,.761,.765,fine,linen);
}
export function bayCorner(fine){
  drape(-.971,-.49,fine,wool);
  sofa(-.6,.469,.463,fine,linen);
  readingLamp(.569,.717,fine);
  if(fine) {
    B(-.478,.491,.319,-.198,.736,.587,sea);
    B(.13,.491,.333,.34,.717,.541,leather);
  }
}
export function dining(fine){
  // 909 #601. Fine supports, hanging track, dark dining chairs against the
  // timber table. Keep the table visible above the high apartment sill.
  panel(-.719,.637,.293,.203,.286,lightOak);
  for (const x of [-.458,.418])panel(x-.178,x+.178,.54,.029,.477,leather);
  panel(-.39,.231,.729,1.795,1.842,lead);
  if(!fine)return;
  B(-.713,.299,.211,.628,.861,.281,lightOak);
  for(const x of [-.458,.418]){
    B(x-.172,.538,.013,x+.171,.607,.468,leather);
    B(x-.039,.329,.017,x+.039,.402,.218,zinc);
  }
  B(-.142,.737,1.821,-.117,.768,1.996,iron);
  for(const x of [-.366,-.116,.134])B(x-.039,.691,1.697,x+.039,.783,1.799,shade);
}
export function slats(fine) {
  if(!fine) {
    panel(-.938,.94,.169,1.119,1.916,cord);
    panel(-.944,.951,.171,1.102,1.132,ash);
    return;
  }
  for(let j=0;j<11;j++){
    const z=1.129+j*.077;
    face(v(-.94,.156,z),X.scale(1.884),v(0,.082,.066),linen);
  }
  B(-.952,.147,1.072,.948,.237,1.12,cord);
  for(const x of [-.811,.807])panel(x-.009,x+.008,.134,1.106,1.986,iron);
  B(-.971,.127,1.929,.966,.236,1.993,linen);
}
export function studio(fine) {
  slats(fine);
  panel(-.564,.758,.49,.178,.243,walnut);
  panel(-.496,-.021,.684,.336,.661,lead);
  if(!fine)return;
  B(-.57,.497,.183,.781,1.062,.246,walnut);
  B(-.522,.677,.337,.006,.709,.648,iron);
  B(-.341,.673,.224,-.297,.756,.347,lead);
  B(.459,.638,.248,.778,.921,.344,linen);
  B(.521,.663,.347,.748,.94,.418,sea);
  for (const x of [-.512,.717])B(x-.031,.53,.014,x+.038,.593,.187,lead);
}
export function solarium(fine){
  // 24 Wellesley lounge. Potted ficus, two armchairs and low tables on the
  // inner side of the full-height glass, visible from the courtyard.
  pothos(-.684,.397,fine);
  sofa(-.337,.196,.689,fine,leather);sofa(.309,.843,.688,fine,leather);
  panel(-.178,.489,.317,.236,.277,lightOak);
  if(!fine)return;
  B(-.183,.329,.241,.495,.587,.283,lightOak);
  for(const x of [-.131,.438])B(x-.025,.371,.002,x+.029,.427,.24,lead);
}
export function centuryFlat(fine) {
  drape(-.961,-.781,fine);
  drape(.426,.971,fine);
  sofa(-.615,.203,.501,fine,wool);
  pothos(.485,.611,fine);
}
