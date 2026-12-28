// 45 Grosvenor. The tall restaurant volume is a projecting glass box
// with sloped steel mullions. Its outer corner really does lean towards
// Bay. Interior fitted from the current restaurant, not the former pizzeria.
import {
  M,B,v,Z,rod,plate,quad,segment,letters,metal,aluminium,zinc,emitter,
} from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { fit } from './manufactured.js';

const frame=new M(0x353334,.336), clear=new M(0x8096a2,-6),
  linen=new M(0xe1e5e3,-7), roof=new M(0x998e82,.0219),
  pale=new M(0xf1dfc9,.0214),milk=new M(0xffe2ce,1.768),
  maple=new M(0xc29464,.0218),blue=new M(0x283751,.0218),
  orange=new M(0xb9471f,.0218),soft=new M(0xa89b92,.0214),
  brass=new M(0xad8261,.355), banner=new M(0xeee0d9,.37938);
const floor=.174,head=10.776,cornice=11.198;
const east=[[1330.799,-228.826],[1330.872,-234.229],[1332.632,-226.956],[1332.708,-234.267]],
  north=[[1309.205,-229.057],[1330.799,-228.826],[1309.141,-227.227],[1332.632,-226.956]];
function glassPlane(points,n,gap=-1) {
  const [a,b,c,d]=points;
  function point(i,z) {
    const s=(z-floor)/(head-floor),t=i/n;
    return v((a[0]*(1-t)+b[0]*t)*(1-s)+(c[0]*(1-t)+d[0]*t)*s,
      (a[1]*(1-t)+b[1]*t)*(1-s)+(c[1]*(1-t)+d[1]*t)*s,z);
  }
  function pane(i,k,z,h,m) {
    quad(point(k,z),point(i,z),point(i,h),point(k,h),m);
  }
  for(let i=0;i<n;i++) {
    if(i!==gap)pane(i,i+1,.168,3.479,clear);
    pane(i,i+1,3.48,7.139,clear);
    pane(i,i+1,7.14,head,clear);
    rod(point(i,.166),point(i,head+.033),.092,frame,4);
    for(const y of [3.48,7.141])rod(point(i,y),point(i+1,y),.066,frame,4);
    rod(point(i,.208),point(i+1,.208),.131,frame,4);
    for(const y of [3.48,7.141,head-.116]) {
      const p=point(i,y);
      rod(p,p.add(Z.scale(.093)),.112,zinc,6);
    }
  }
  rod(point(n,.166),point(n,head),.092,frame,4);
  const f=segment(c,d);
  f.ledge(-.046,f.width+.038,head-.031,cornice,-.488,.121,frame);
  f.ledge(-.071,f.width+.078,cornice-.034,cornice+.063,-.39,.164,aluminium);
  if(gap<0)return;
  const p=point(gap,.177),q=point(gap+1,.177),g=segment([p.x,p.y],[q.x,q.y]),w=g.width;
  // A separate, truly vertical door pair below the angled transom.
  g.panel(0,w,.169,3.491,-.12,clear);
  for(const a of [0,w*.501,w])g.ledge(a-.036,a+.039,.169,2.636,-.212,-.054,frame);
  for(const s of [-1,1]) {
    const u=w*.5+s*.111;
    rod(g.at(u,.557,.044),g.at(u,1.852,.044),.022,brass,7);
    for(const y of [.615,1.775])rod(g.at(u,y,.045),g.at(u,y,-.117),.019,brass,6);
  }
  g.ledge(-.03,w+.031,2.592,2.711,-.189,.023,frame);
  g.ledge(-.129,w+.214,3.354,3.518,-.283,.81,frame);
  letters(g,'DOPAMINA',w*.5,2.857,1.362,.178,-.051,milk);
  letters(g,'45',w*.785,2.174,.269,.129,-.032,pale);
  g.panel(0,w,.168,2.798,-2.12,clear);
  for(const a of [0,w]) {
    g.ledge(a-.049,a+.043,.158,3.474,-2.227,-.163,frame);
    const k=a===0?gap:gap+1;
    quad(g.at(a,.176,-.131),point(k,.176),point(k,3.48),g.at(a,3.478,-.13),clear);
  }
  g.ledge(0,w,.141,.197,-2.488,.699,soft);
}
function artwork() {
  // A simplified painterly colour study on the far wall, preserving the
  // mass of colour and interrupted white ground. No photo texture is used.
  const f=segment([1309.2,-234.311],[1333.521,-234.311]);
  f.ledge(0,f.width,.14,head,-.24,.017,banner);
  f.ledge(0,f.width,.175,2.468,.01,.091,maple);
  for(let j=0;j<37;j++)f.panel(j*.651,j*.651+.016,.19,2.446,.106,brass);
  const ink=new M(0x223756,.31), poppy=new M(0xd95229,.31),
    yellow=new M(0xf7b044,.34), plum=new M(0x55364c,.38);
  for(const [m,s,pts] of [
    [ink,.203,[[1.23,10.311],[2.26,7.786],[3.194,6.716],[5.11,7.566],[4.337,8.19],[3.423,7.49],[4.97,5.463],[3.888,4.271]]],
    [poppy,.417,[[1.714,8.772],[3.865,6.542],[4.969,3.569],[3.139,5.097],[2.576,6.453]]],
    [yellow,.129,[[4.005,9.626],[5.237,7.528],[3.107,4.604],[4.406,3.884],[5.628,4.67]]],
    [plum,.176,[[6.116,9.12],[7.281,8.51],[8.672,8.76],[6.163,7.453],[6.978,7.21]]],
    [yellow,.234,[[6.911,8.122],[7.264,7.896],[9.788,9.397],[7.423,7.424],[7.079,6.95]]],
    [ink,.106,[[8.792,4.701],[10.54,5.446],[10.183,6.495],[12.278,6.918],[11.299,5.156]]],
    [poppy,.363,[[9.572,5.384],[11.848,6.716],[11.71,4.931],[10.992,5.827],[12.565,8.915]]],
    [plum,.093,[[12.767,3.628],[11.65,6.989],[13.289,9.573],[12.182,8.481]]],
    [yellow,.137,[[13.427,4.037],[11.761,4.793],[13.563,6.321],[13.701,8.241]]],
    [poppy,.241,[[15.559,10.262],[16.479,8.147],[18.932,7.237],[16.632,6.528],[17.889,8.563]]],
    [ink,.327,[[16.997,9.81],[17.609,6.691],[18.723,8.139],[20.72,5.472],[19.164,3.47],[18.267,4.591]]],
    [yellow,.172,[[18.324,6.787],[19.311,8.983],[17.693,7.634],[19.62,5.761],[18.757,3.501]]],
    [poppy,.513,[[19.226,8.972],[20.139,7.588],[21.189,7.177],[18.848,5.635],[20.26,7.661]]],
    [ink,.111,[[20.268,10.321],[21.655,8.517],[22.481,7.096],[20.721,5.033],[22.138,4.584]]],
  ]) {
    for(let k=1;k<pts.length;k++){
      const a=pts[k-1],b=pts[k];
      const mX=b[0]-a[0],mY=b[1]-a[1],scale=s/Math.hypot(mX,mY);
      const stroke=(u,t,n,r)=>f.at(a[0]+mX*u-mY*t*scale,a[1]+mY*u+mX*t*scale,n+s*r);
      quad(stroke(-.117,-.061,.084,.21),stroke(.287,.491,.084,.21),
        stroke(1.039,.09,.084,.21),stroke(.369,-.661,.084,.21),m);
      for(const [u,h,l,w] of [[-.11,.78,.317,.142],[.332,-.6,.583,.063],[.113,.6,.771,.077],
        [.622,.71,.416,.144],[.341,-.82,.493,.212],[.873,.548,.21,.341]]) {
        const o=stroke(u,h,.092,.209),end=stroke(u+l,h-.327,.092,.209);
        const w0=stroke(u+l*.205,h+w,.092,.209),w1=stroke(u+l*.685,h-w,.092,.209);
        quad(o,w0,end,w1,m);
      }
      f.line(...a,...b,.075+s*.216,-s,m);
      f.line(a[0]-.071,a[1]-.149,b[0]+.139,b[1]+.117,.064+s*.214,-s*.175,m);
    }
  }
  // White suspended fabric/glass fins, rising and falling separately.
  for(const [y,l,r,height,fall,phase] of [
    [-230.08,1312.318,1329.969,9.291,1.08,0],[-230.847,1313.716,1328.361,8.689,1.092,.8],
    [-231.628,1312.986,1329.527,9.027,1.061,.44],[-232.506,1314.901,1329.468,7.925,.991,.11],
  ]){
    const at=(i,h=0)=>v(l+(r-l)*i/24,y+Math.cos(.613*i)*.292,height+Math.cos(.643*i+phase)*fall+h);
    for(let i=0;i<24;i++) {
      quad(at(i),at(i+1),at(i+1,.681),at(i,.681),linen);
      rod(at(i),at(i+1),.013,pale,4);
      if(i%5===2) {
        const p=at(i,.68);
        if(p.z<head-.05)rod(p,v(p.x,p.y,head),.009,zinc,4);
      }
    }
  }
}
function sideChair(fine) {
  B(-.223,-.207,.388,.226,.233,.478,orange);
  B(-.212,.175,.437,.21,.252,.811,orange);
  if(fine)for(const s of [-1,1]) {
    B(.206*s-.034,-.079,.427,.206*s+.034,.227,.638,orange);
    for(const t of [-1,1])
      rod(v(s*.147,t*.128,.409),v(s*.182,t*.194,.012),.021,maple,5);
  }else B(-.15,-.14,.013,.15,.14,.398,maple);
}
const row=[1314.624,1318.651,1319.994,1321.337,1322.681,1324.024,1325.367,1326.71,1328.053,1329.396];
export function dopaminaOrders() {
  for(const x of row)fit(sideChair,v(x,-230.864,floor),Math.PI,1,1,26);
  for(const x of [1318.976,1321.769,1324.559,1327.341])
    for(const d of [-1,1])fit(sideChair,v(x+.712*d,-232.017,floor),-Math.PI*d*.5,1,1,26);
}
function dining() {
  B(1313.929,-229.913,.178,1315.373,-229.249,.661,blue);
  B(1318.117,-229.913,.178,1330.218,-229.249,.661,blue);
  B(1313.877,-229.48,.618,1315.378,-229.301,1.142,blue);
  B(1318.153,-229.48,.618,1330.262,-229.301,1.142,blue);
  for(const x of row) {
    B(x-.442,-230.616,.883,x+.441,-229.826,.962,pale);
    B(x-.081,-230.266,.161,x+.08,-230.148,.89,metal);
    B(x-.081,-230.161,.963,x+.053,-230.067,1.134,milk);
    for(let i=0;i<5;i++)
      B(x-.568+i*.268,-229.514,.67,x-.553+i*.268,-229.468,1.128,metal);
  }
  for(const x of [1318.976,1321.769,1324.559,1327.341]) {
    B(x-.486,-232.447,.89,x+.486,-231.634,.958,pale);
    B(x-.057,-232.073,.161,x+.062,-231.981,.904,metal);
    B(x-.144,-232.09,.962,x+.031,-231.972,1.162,milk);
  }
  for(const x of [1316.291,1318.757,1321.221,1323.684,1326.15]) {
    B(x-1.16,-234.048,.173,x+1.119,-233.421,.653,blue);
    B(x-1.164,-234.127,.649,x+1.147,-233.956,1.227,blue);
    B(x-1.232,-234.156,.178,x-.707,-232.719,.652,blue);
    B(x-1.235,-234.141,.649,x-1.056,-232.732,1.232,blue);
    B(x-.606,-233.749,.888,x+.63,-232.954,.976,pale);
    B(x-.074,-233.23,.168,x+.072,-233.099,.89,brass);
  }
  // Wide timber host station and illuminated arches behind the bar.
  B(1312.115,-233.844,.168,1314.401,-232.871,1.285,maple);
  B(1312.066,-233.897,1.277,1314.407,-232.804,1.328,pale);
  B(1310.289,-233.753,.181,1311.133,-231.063,2.361,maple);
  for(const a of [1311.422,1313.116]){
    for(let i=0;i<12;i++) {
      const at=k=>v(a+.695*Math.cos(k*Math.PI/12),-233.98,2.061+.693*Math.sin(k*Math.PI/12));
      rod(at(i),at(i+1),.039,milk,5);
    }
    for(const x of [a-.696,a+.696])B(x-.035,-234.012,1.194,x+.033,-233.944,2.068,milk);
  }
  for(const x of [1313.292,1318.893,1324.53,1329.231]) {
    B(x-1.739,-234.002,10.363,x+1.737,-233.636,10.438,milk);
    emitter(v(x,-231.692,5.972),9.201,33,0xffdbc9);
  }
}
export function dopamina() {
  glassPlane(north,13,4);
  glassPlane(east,4);
  plate([north[0],north[1],east[1],[1309.214,-234.309]],floor,pale);
  B(1309.156,-234.318,10.747,1332.727,-227.144,11.126,pale);
  B(1309.149,-234.233,11.129,1332.66,-227.209,11.177,roof);
  for(const x of [1312.208,1316.586,1321.032,1325.537,1330.149])
    B(x,-234.191,11.141,x+.037,-227.285,11.192,zinc);
  artwork();
  dining();
  block(1309.229,-234.234,1330.793,-229.118);
  block(1309.184,-229.14,1309.54,-227.327);
  block(1315.864,-229.349,1317.571,-228.942);
}
