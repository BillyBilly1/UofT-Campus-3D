// Service lane between the hospital and Burano. Site plan p.17 has the
// U-turn into the underground ramp at its northern end. The long horizontal
// bank of grilles stops at the step over the loading court (west elevation).
import {
  M,B,v,Z,rod,quad,plate,segment,letters,aluminium,metal,zinc,ash,lamp,emitter,
} from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { ringPost,fit } from './manufactured.js';
import { buff,sand,cap,grey,terra,grout,glass,pane,milk,oak } from './mclaughlin-door.js';
const wall=new M(0x988576,.0214),tile=new M(0xb7aea4,.0214),asphalt=new M(0x605e5e,.0222),
  joint=new M(0x817770,.33),dark=new M(0x36393a,.32),steel=new M(0x727479,.333),
  grille=new M(0x575756,.437),blade=new M(0x908b87,.446),sign=new M(0xeead4f,.353),
  red=new M(0x992b21,.33),soil=new M(0x634f3f,.0217),leaf=new M(0x6c7a49,.0217);
function louvers(f,a,b,z,h,n,d=-.095) {
  f.ledge(a,b,z,h,d-.321,d,dark);
  const count=Math.round((h-z)/.159);
  for(let i=0;i<count;i++){
    const y=z+(h-z)*i/count;
    quad(f.at(b,y,d+.128),f.at(a,y,d+.128),f.at(a,y+.106,d+.021),f.at(b,y+.106,d+.021),blade);
  }
  for(let i=0;i<=n;i++){
    const u=a+(b-a)*i/n;
    f.ledge(u-.031,u+.036,z,h,d-.15,d+.164,grille);
  }
  for(const y of [z,h])f.ledge(a-.033,b+.031,y-.023,y+.032,d-.294,d+.191,grille);
}
function shutter(f,a,b,t,garage=false) {
  const h=t-.238,width=b-a,mid=(a+b)/2;
  f.ledge(a,b,.161,t,-1.274,-1.212,dark);
  for(const u of [a,b])f.ledge(u-.037,u+.036,.15,t,-1.234,.081,steel);
  f.ledge(a,b,.144,.185,-1.247,.127,asphalt);
  f.ledge(a,b,h,t,-1.274,.041,metal);
  f.panel(a+.036,b-.035,.184,h,-1.164,steel);
  for(let y=.262;y<h-.03;y+=garage?.113:.242)f.panel(a+.03,b-.031,y,y+.019,-1.15,dark);
  const n=garage?8:5;
  for(let j=0;j<n;j++){
    const x=a+.113+j*(width-.217)/n;
    f.ledge(x,x+(width-.217)/n-.096,1.396,1.814,-1.179,-1.107,metal);
    f.panel(x+.038,x+(width-.217)/n-.13,1.434,1.77,-1.097,glass);
  }
  for(const s of [-1,1]){
    const u=mid+s*(width*.5+.159),p=f.at(u,.154,.579);
    rod(p,p.add(Z.scale(.852)),.09,sign,8);
    rod(p.add(Z.scale(.745)),p.add(Z.scale(.786)),.091,dark,8);
    block(p.x-.075,p.y-.076,p.x+.074,p.y+.076);
    f.ledge(u-.081,u+.079,1.67,2.109,.022,.163,dark);
    rod(f.at(u,1.956,.134),f.at(u,1.956,.199),.064,red,7);
  }
  if(garage) {
    const y=h+.127;
    for(let j=0;j<12;j++) {
      const u=mid-2.375+j*.418;
      f.line(u-.083,y-.111,u+.029,y+.069,.049,-.121,sign);
    }
    f.ledge(mid-.178,mid+.176,.16,1.139,-.988,.277,tile);
    f.ledge(mid-.118,mid+.127,1.116,1.39,.023,.262,steel);
    f.panel(mid-.058,mid+.06,1.228,1.315,.273,dark);
    for(const s of [-1,1]){
      const u=mid+s*1.381;
      f.ledge(u-.452,u+.456,h-.039,h+.02,-.923,-.716,milk);
    }
    emitter(f.at(mid,h-.216,-.314),5.423,17,0xffd7a7);
  }
}
function exit(f,u){
  f.ledge(u-.739,u+.737,.162,2.844,-.387,-.212,dark);
  f.panel(u-.557,u+.558,.176,2.703,-.189,steel);
  f.ledge(u-.311,u+.31,1.446,2.229,-.261,-.111,dark);
  f.panel(u-.264,u+.264,1.511,2.161,-.104,glass);
  f.ledge(u-.469,u-.278,1.149,1.194,-.219,-.083,aluminium);
  f.ledge(u-.727,u+.724,.151,.216,-.269,.387,tile);
  f.ledge(u-.784,u+.781,2.835,2.943,-.42,.451,steel);
  f.ledge(u-.218,u+.217,2.807,2.838,.065,.326,lamp);
}
function panels(f,a,b,z,h,n,mat=wall) {
  f.ledge(a,b,z,h,-.466,.009,mat);
  for(let i=1;i<n;i++){
    const x=a+(b-a)*i/n;
    f.panel(x-.009,x+.008,z,h,.023,joint);
  }
}
function alley(f,i) {
  const w=f.width;
  if(i===1) {
    panels(f,0,5.237,.155,3.577,3);
    panels(f,5.237,6.738,2.84,3.577,1);
    exit(f,5.986);
    panels(f,6.738,11.117,.158,3.577,2);
    louvers(f,11.117,17.163,.501,3.577,4);
    panels(f,11.117,17.163,.152,.501,3,grey);
    panels(f,17.163,w,.158,3.577,2);
    panels(f,0,w,3.564,6.921,11);
    louvers(f,0,w,6.921,7.731,10);
    panels(f,0,w,7.731,10.939,11,sand);
  }else if(i===3) {
    panels(f,0,2.241,.15,4.606,2);
    shutter(f,2.241,6.807,4.607);
    panels(f,6.807,7.861,.15,4.606,1);
    shutter(f,7.861,12.44,4.607);
    panels(f,12.44,14.801,.15,4.606,2);
    panels(f,14.801,16.293,2.842,4.606,1);
    exit(f,15.547);
    panels(f,16.293,w,.15,4.606,2);
    panels(f,0,w,4.606,6.926,10);
    louvers(f,0,w,6.924,7.733,10);
    panels(f,0,w,7.734,10.941,10,sand);
    f.ledge(1.912,12.843,4.517,4.826,-.24,1.179,grille);
    for(const u of [2.551,7.229,12.158]) {
      rod(f.at(u,4.793,1.077),f.at(u,5.739,.11),.038,metal,6);
      f.ledge(u-.295,u+.294,4.477,4.54,.388,.718,milk);
    }
  } else if(i===5) {
    panels(f,0,4.73,.152,3.63,3);
    exit(f,5.452);
    panels(f,4.716,6.195,2.834,3.643,1);
    panels(f,6.19,17.633,.15,3.633,6);
    shutter(f,17.633,23.408,3.633,true);
    panels(f,23.408,w,.15,3.633,1);
    panels(f,0,w,3.63,5.477,13);
    louvers(f,0,w,5.475,7.733,13);
    panels(f,0,w,7.734,9.319,13,sand);
    f.ledge(0,w,9.272,9.398,-1.18,.159,steel);
    f.ledge(0,w,9.353,10.917,-1.468,-1.082,wall);
    f.ledge(0,w,10.881,10.955,-1.441,-.914,zinc);
    for(let j=0;j<7;j++){
      const a=1.836+j*3.562;
      f.ledge(a,a+.072,9.402,10.91,-1.176,-.957,blade);
    }
  } else if(i===7) {
    // The opaque end return masks the service core of the restaurant.
    panels(f,0,w,.145,10.791,5,terra);
    louvers(f,.574,3.798,2.068,3.867,3,.019);
    f.ledge(0,w,10.721,11.172,-.392,.069,metal);
    f.ledge(0,w,.155,.526,-.276,.042,grey);
    return;
  } else {
    panels(f,0,w,.141,10.879,Math.ceil(w/1.54),i===16?terra:sand);
    if(i===16) {
      louvers(f,1.584,5.218,5.751,7.342,3,.064);
      f.ledge(0,w,.149,.521,-.34,.088,grey);
    }
  }
  if(i!==5){
    f.ledge(0,w,10.784,10.934,-.422,.149,steel);
    f.ledge(0,w,10.932,10.998,-.443,.169,aluminium);
  }
  if(w>5) {
    for(const y of [3.581,5.422,8.969])f.panel(.011,w-.01,y,y+.029,.034,joint);
  }
}
function junction() {
  // The vent and three wall inlets face north beside the splayed glass.
  const f=segment([1330.69,-234.279],[1333.769,-234.249]);
  const w=f.width;
  f.ledge(0,w,.132,10.878,-.179,.027,terra);
  f.ledge(.017,w,.155,.564,-.164,.077,grey);
  louvers(f,2.043,2.799,1.92,3.978,1,.058);
  f.ledge(1.944,2.869,1.172,1.58,.037,.096,grey);
  for(let j=0;j<3;j++) {
    const u=2.107+j*.309;
    rod(f.at(u,1.367,.094),f.at(u,1.367,.188),.107,metal,8);
    rod(f.at(u,1.367,.183),f.at(u,1.367,.244),.079,red,8);
  }
  f.ledge(2.054,2.436,1.626,1.788,.029,.093,metal);
  f.ledge(1.83,3.006,10.795,10.968,-.25,.068,steel);
}
export function serviceLane(f,i) {
  if(i===10)junction();
  else if(i<8||i===16)alley(f,i);
}
export function sidewalk() {
  B(1303.595,-298.944,.124,1308.151,-227.369,.169,asphalt);
  B(1303.629,-299.136,.143,1307.319,-298.85,.193,grey);
  for(const y of [-291.368,-277.736,-266.361,-251.98,-239.355]){
    B(1301.156,y-.264,.162,1301.683,y+.257,.179,dark);
    for(let j=0;j<6;j++)B(1301.177,y-.243+j*.081,.173,1301.66,y-.221+j*.081,.187,steel);
  }
  // The low planters turn the north corner into the glass terrace.
  B(1319.236,-228.892,.137,1332.748,-225.304,.241,tile);
  B(1330.737,-234.218,.14,1332.744,-228.759,.24,tile);
  for(const [x,y,u,t] of [[1319.157,-225.871,1324.281,-225.318],[1328.417,-225.88,1332.719,-225.31],
    [1332.087,-234.023,1332.701,-229.06]]) {
    B(x,y,.212,u,t,.559,tile);
    B(x+.036,y+.032,.557,u-.039,t-.032,.581,soil);
    B(x+.079,y+.07,.576,u-.078,t-.081,.747,leaf);
    block(x,y,u,t);
  }
  for(let j=0;j<9;j++){
    const x=1320.176+j*1.472;
    B(x,-228.882,.236,x+.022,-225.866,.248,joint);
  }
  for(let j=0;j<3;j++){
    const u=1324.417+1.298*j;
    rod(v(u,-225.424,.241),v(u,-225.424,1.282),.025,zinc,6);
  }
  rod(v(1324.299,-225.424,1.275),v(1328.389,-225.424,1.275),.034,zinc,6);
  block(1324.309,-225.478,1328.419,-225.343);
  for(const x of [1319.563,1322.131,1324.702,1327.263,1329.835]) {
    B(x-.444,-227.408,.953,x+.461,-226.546,1.021,oak);
    B(x-.039,-226.992,.24,x+.037,-226.911,.966,steel);
    block(x-.405,-227.474,x+.411,-226.523);
  }
}
function terraceChair(fine) {
  B(-.242,-.221,.393,.242,.192,.478,tile);
  B(-.231,.159,.444,.232,.229,.834,tile);
  if(fine)for(const x of [-.208,.208]) {
    rod(v(x,-.184,.009),v(x,.178,.016),.021,zinc,5);
    rod(v(x,-.171,.014),v(x,-.152,.416),.022,zinc,5);
    rod(v(x,.163,.016),v(x,.141,.459),.023,zinc,5);
  }else B(-.137,-.125,.009,.133,.128,.41,zinc);
}
export function sidewalkOrders() {
  for(const x of [1319.563,1322.131,1324.702,1327.263,1329.835])for(const d of [-1,1])
    fit(terraceChair,v(x+.717*d,-227.014,.242),-d*Math.PI*.5,1,1,28);
  for(const y of [-228.936,-230.203,-231.496,-232.788])fit(ringPost,v(1336.987,y,.165),0,1,1,29);
}
