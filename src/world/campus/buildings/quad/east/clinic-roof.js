// The bright U-shaped manifold, two air handlers, two intake wells,
// little roof hatch and wide rear exhaust register are located from
// the 2024 leaf-off and 2025 summer imagery at 500 Yonge Street.
// T139474 has a separate polygon though both surfaces are level.
import { B,M,v,Z,rod,quad,span,panel,grille,group,iron,ash,zinc,lead,cream } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation,exhaust,cooler } from './assembly.js';
import { slats,studio } from './suites.js';
import { roofMembrane,hopper,narrow,broad,lowerSash,rainPipe,conduit,steelDoor,services } from './st-luke-craft.js';
import { clinicEnds,clinicRear,clinicBack } from './grosvenor-site.js';
const high=10.879;
const white=new M(0xc9c9c0,.436),machine=new M(0xbab9aa,.414),dark=new M(0x47494b,.337);
const foil=new M(0xe1dcce,.432),slate=new M(0x3c3b39,.0219),rubber=new M(0x5c524e,.0219);
const shell=new M(0xb6afa1,.0216),cast=new M(0x969187,.0214),block=new M(0x84796c,.0216);
const brick=new M(0x9b795a,.0231),joint=new M(0x72655b,.0231),shadow=new M(0x706760,.0214);
const board=new M(0x485064,.422),buff=new M(0xbba980,.0214),black=new M(0x212124,.378);
const glow=new M(0xffdd99,1.139),dim=new M(0xbfc6bf,.421);
function courses(w,z){
  B(-.023,-.049,high-.528,w+.017,.238,high+.181,cast);
  B(-.044,-.087,high+.161,w+.034,.243,high+.257,zinc);
  B(.031,-.038,high-.664,w-.041,.179,high-.448,block);
  for(const h of [3.432,6.974]){
    if(h<z)continue;
    B(.029,-.054,h-.063,w-.031,.183,h+.238,cast);
    B(.007,-.093,h+.139,w-.029,.19,h+.238,shadow);
  }
}
function rear(w,fit){
  panel(0,w,.019,.109,3.716,block);
  B(-.029,-.084,.109,w-.021,.187,.659,cast);
  steelDoor(1.572,1.241,2.626,.291,dark,true);
  B(.746,-.163,2.746,2.378,.161,3.126,board);
  label('500 YONGE',1.554,-.184,2.933,1.223,.147,cream);
  B(.455,-.663,3.106,2.771,.081,3.213,lead);
  B(.491,-.696,3.073,2.81,-.611,3.254,zinc);
  B(1.22,-.483,3.037,1.962,-.308,3.122,glow);
  for(const x of [.636,2.512])rod(v(x,-.63,3.188),v(x,-.04,3.466),.018,zinc,6);
  services(3.346,1.128,.441);
  services(3.924,1.135,.434);
  grille(3.09,4.414,-.091,1.764,2.663,dark);
  for(const x of [3.12,4.359]){
    B(x-.037,-.098,.231,x+.041,.212,3.313,black);
    rod(v(x,-.087,.227),v(x,-.101,3.483),.044,lead,6);
  }
  B(4.973,.031,.214,8.989,.231,3.067,black);
  for(const x of [5.049,6.889]){
    B(x,-.091,.231,x+1.762,.124,2.915,board);
    grille(x+.063,x+1.708,-.131,.448,2.713,dark);
    B(x+.021,-.181,1.663,x+1.739,-.129,1.729,zinc);
  }
  for(const x of [5.048,6.841,8.702])B(x-.047,-.142,.178,x+.071,.103,2.983,lead);
  B(4.994,-.263,2.838,8.817,.115,2.967,lead);
  B(5.183,-.178,.147,8.713,.144,.289,cast);
  B(6.539,-.176,1.081,7.266,-.101,1.441,black);
  label('500',6.916,-.195,1.263,.486,.166,cream);
  let left=0;
  for(const [x,r,frame]of [[1.476,.824,broad],[4.297,.696,narrow],[7.139,1.354,hopper]]){
    const a=x-r,b=x+r;
    panel(left,a,.007,3.531,high,brick);
    panel(a,b,.007,3.534,4.639,brick);
    lowerSash(fit,x,r*2,4.629,6.134,frame,block,x>6?studio:slats);
    panel(a,b,.007,6.131,8.049,brick);
    lowerSash(fit,x,r*2,8.049,9.724,frame,block,slats);
    panel(a,b,.007,9.724,high,brick);
    for(const z of [6.132,9.718])B(a-.088,-.091,z,b+.102,.142,z+.204,shell);
    left=b;
  }
  panel(left,w,.012,3.516,high,brick);
  for(const x of [.199,2.996,5.331,w-.217]){
    B(x-.128,-.071,.121,x+.124,.194,high-.538,joint);
    B(x-.136,-.139,.119,x+.138,.232,.782,cast);
  }
  rainPipe(w-.531,.473,high+.139,-.164);
  rainPipe(2.721,.467,high+.136,-.158);
  courses(w,.113);
}
function northCourt(w){
  panel(0,w,0,.138,high,brick);
  B(.021,-.094,.087,w-.017,.26,.799,block);
  for(const [a,b]of [[.243,3.941],[4.134,7.918]]){
    B(a,-.044,4.136,b,.092,6.322,joint);
    B(a,-.064,4.158,b,.118,4.378,block);
    B(a+.121,-.059,4.446,b-.13,.126,6.203,brick);
    B(a+.344,-.119,8.193,b-.278,.082,9.449,block);
    grille(a+.439,b-.393,-.169,8.316,9.361,dark);
    B(a+.152,-.143,9.452,b-.136,.137,9.618,cast);
  }
  for(const x of [.166,4.034,w-.179]){
    B(x-.119,-.081,.108,x+.134,.114,high-.59,brick);
    B(x-.157,-.106,.121,x+.152,.201,.793,block);
  }
  for(const z of [3.211,3.085])rod(v(.033,-.146,z),v(w-.528,-.139,z),.032,zinc,7);
  services(5.23,1.169,.474);
  services(6.041,1.158,.456);
  B(.487,-.117,.532,3.136,.11,2.337,joint);
  grille(.596,3.031,-.153,.653,2.232,dark);
  rainPipe(w-.443,.466,high+.137,-.173);
  courses(w,.108);
}
function southCourt(w,fit){
  const sill=3.495;
  panel(0,w,0,.118,sill,block);
  B(.034,-.071,.143,w-.031,.224,.718,cast);
  steelDoor(w-1.419,1.167,2.713,.286,board);
  B(w-2.142,-.399,2.834,w-.661,.161,2.927,lead);
  B(w-1.735,-.307,2.762,w-1.114,-.147,2.852,glow);
  for(const [a,b]of [[1.038,4.569],[5.497,8.949]]){
    B(a-.128,-.137,.651,b+.139,.162,2.871,cast);
    B(a,-.162,.749,b,.069,2.792,joint);
    B(a+.101,-.197,.823,b-.134,.036,2.678,brick);
    grille(b-1.263,b-.274,-.238,1.696,2.336,dark);
  }
  let start=0;
  for(const [x,r]of [[2.871,1.526],[7.217,1.491],[10.744,.654]]){
    const a=x-r,b=x+r;
    panel(start,a,.008,sill,high,brick);
    panel(a,b,.008,sill,4.856,brick);
    lowerSash(fit,x,2*r,4.856,6.218,r>1?hopper:narrow,block,slats);
    panel(a,b,.008,6.218,8.22,brick);
    lowerSash(fit,x,2*r,8.22,9.681,r>1?hopper:narrow,cast,r<1?studio:slats);
    panel(a,b,.008,9.681,high,brick);
    for(const z of [6.217,9.681])B(a-.117,-.108,z,b+.108,.103,z+.148,block);
    start=b;
  }
  panel(start,w,.012,sill,high,brick);
  for(const x of [.187,5.032,9.513,w-.24]){
    B(x-.129,-.101,.258,x+.131,.111,high-.616,joint);
    B(x-.157,-.134,.119,x+.151,.188,.816,block);
    B(x-.138,-.136,9.994,x+.139,.146,10.257,cast);
  }
  rainPipe(.494,.487,high+.129,-.161);
  courses(w,.109);
}
function party(a,b,z){
  span(a,b,w=>{
    panel(.008,w-.009,.026,.145,high,brick);
    courses(w,z);
    for(const h of [4.131,7.843,9.649])if(z<h)B(.071,-.038,h,w-.058,.128,h+.139,joint);
    for(let x=1.467;x<w-.21;x+=3.574)B(x,-.023,z,x+.117,.114,high-.628,joint);
  });
}
function sheet(points,width,h){
  const z=high+.207;
  const r=width/2;
  function corner(i,sign){
    const l=points[Math.max(0,i-1)],p=points[i],u=points[Math.min(points.length-1,i+1)];
    const dir=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]);
    const a=i===0?dir(p,u):dir(l,p),b=i===points.length-1?a:dir(p,u);
    const q=Math.atan2(Math.sin(b-a),Math.cos(b-a)),d=r*sign/Math.cos(q*.5);
    return v(p[0]-Math.sin(a+q*.5)*d,p[1]+Math.cos(a+q*.5)*d,z);
  }
  for(let i=1;i<points.length;i++){
    const a=corner(i-1,-1),b=corner(i-1,1),c=corner(i,-1),d=corner(i,1);
    const rise=Z.scale(h);
    quad(a,c,c.add(rise),a.add(rise),machine);
    quad(b,b.add(rise),d.add(rise),d,machine);
    quad(a.add(rise),c.add(rise),d.add(rise),b.add(rise),foil);
    quad(a,b,d,c,shadow);
    if(i===1)quad(a,a.add(rise),b.add(rise),b,machine);
    if(i===points.length-1)quad(c,d,d.add(rise),c.add(rise),machine);
    const [x,y]=points[i-1],[u,t]=points[i];
    const n=Math.max(1,Math.floor(Math.hypot(x-u,y-t)/1.32));
    for(let j=0;j<n;j++){
      const f=(j+.5)/n,k=x+(u-x)*f,m=y+(t-y)*f;
      B(k-.229,m-.169,high-.022,k+.221,m+.174,z+.048,lead);
    }
    rod(a.add(rise),b.add(rise),.024,zinc,5);
  }
}
function equipment(){
  // Bright square wells either side of the clinic's extraction header.
  for(const y of [-183.69,-187.097]){
    const x=1538.171;
    B(x-.81,y-.792,high,x+.793,y+.824,high+.214,slate);
    B(x-.733,y-.684,high+.138,x+.702,y+.719,high+.506,machine);
    B(x-.642,y-.592,high+.476,x+.617,y+.634,high+.526,dim);
    B(x-.041,y-.606,high+.496,x+.037,y+.662,high+.549,foil);
    for(const u of [x-.731,x+.681])B(u-.062,y-.704,high+.467,u+.066,y+.726,high+.551,foil);
  }
  cooler(1526.902,-187.047,high,1.688,3.022,1.091,2);
  cooler(1535.122,-189.013,high,1.986,3.711,1.073,2);
  cooler(1532.856,-184.265,high,1.492,2.936,1.148,2);
  B(1523.412,-185.063,high,1525.907,-183.804,high+.669,white);
  grille(1523.526,1525.821,-185.103,high+.127,high+.581,dark);
  exhaust(1523.951,-184.419,high+.644,.318,.175);
  B(1524.194,-189.211,high,1526.608,-187.148,high+.322,cast);
  B(1524.276,-189.102,high+.29,1526.504,-187.244,high+.391,shell);
  grille(1524.386,1526.41,-189.272,high+.023,high+.247,iron);
  sheet([[1528.178,-184.26],[1529.872,-184.416],[1530.232,-184.817],[1530.287,-187.59]],1.174,.694);
  sheet([[1530.137,-187.471],[1530.983,-187.481],[1532.761,-185.786],[1535.771,-185.75]],.693,.663);
  sheet([[1531.97,-188.641],[1534.624,-188.572],[1535.563,-188.104]],.954,.691);
  sheet([[1527.823,-183.094],[1529.591,-181.925],[1532.326,-181.58]],.488,.392);
  conduit(1523.913,-185.337,1523.922,-188.612,high+.149,.072);
  conduit(1523.892,-188.61,1526.913,-188.669,high+.151,.076);
  conduit(1526.316,-187.675,1528.227,-187.752,high+.178,.084);
  conduit(1535.897,-185.923,1535.982,-181.616,high+.148,.057);
  for(const x of [1519.635,1521.687,1547.833,1551.729])
    B(x,-190.027,high-.007,x+.058,-181.474,high+.021,shadow);
  B(1517.384,-190.237,high-.008,1524.483,-189.802,high+.031,rubber);
  B(1541.709,-190.247,high-.007,1553.893,-189.741,high+.027,slate);
  B(1541.771,-189.94,high,1544.372,-186.178,high+.168,slate);
  B(1541.853,-189.862,high+.121,1544.283,-186.291,high+.247,cast);
  for(const z of [high+.199,high+.307])B(1541.841,-186.429,z,1544.337,-186.288,z+.059,lead);
  for(const x of [1544.629,1552.721]){
    B(x-.721,-190.16,high,x+.684,-189.641,high+.517,machine);
    for(const u of [x-.316,x+.319])exhaust(u,-189.917,high+.451,.192,.216);
    B(x-.799,-190.24,high+.498,x+.784,-189.579,high+.578,zinc);
  }
  B(1546.88,-188.284,high-.026,1548.186,-183.019,high+.023,rubber);
  B(1546.983,-187.212,high+.018,1548.043,-184.081,high+.053,slate);
  exhaust(1549.744,-184.319,high,.14,.544);
}
export function clinicRoof(){
  group('央街医疗后楼及折管 · 500 Yonge service elevation and roof');
  const [a,b,c,d,e,f,g]=clinicRear,r=clinicBack[0],[l,u]=clinicEnds;
  elevation(a,b,northCourt);
  elevation(b,c,rear);
  elevation(c,d,southCourt);
  party(d,e,8.518);
  party(e,f,9.206);
  party(f,g,9.689);
  party(g,l,9.114);
  party(u,r,10.359);
  party(r,a,3.769);
  roofMembrane([l,u,r,a,b,c,d,e,f,g],high,rubber,lead);
  equipment();
}
