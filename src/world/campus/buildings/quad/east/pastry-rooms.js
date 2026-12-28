// 506: CBRE sheet 2 for the splayed door, sheet 3 for the empty
// white shop and ceiling channel. 508: the older navy sign board and
// separate return door survive in the last straight-on street image.
// Shirin Jaan appears at unit 2 in November 2026. No replacement
// sign for the full fascia is confirmed.
import { M,B,v,X,Y,Z,rod,quad,face,panel,glazing,group,span,place,grille,
  lead,zinc,ash,iron,brass,oak,cream,emitter } from '../../axis-north/fabric.js';
import { label,ivory } from '../../yonge-mid/finishes.js';
import { pendant,cashier } from './bay-interiors.js';
import { pastryEnds,studioEntry,pastryDoor } from './grosvenor-site.js';
const clay=new M(0x957258,.0214),tile=new M(0xaa917a,.0216),plane=new M(0xada9a4,.0216);
const envelope=new M(0xc7bdb0,.0214),white=new M(0xd9d7ce,.347),milk=new M(0xedeee9,.338);
const plaster=new M(0xc1baaa,.0214),chalk=new M(0xd4cdc4,.0214),aluminium=new M(0xbec2c1,.454);
const brushed=new M(0x918b85,.439),grey=new M(0x777376,.0216),fog=new M(0xa8bbb8,.37);
const charcoal=new M(0x262429,.343),board=new M(0x322d30,.0218),casework=new M(0x865936,.0218);
const nut=new M(0x573723,.0218),baklava=new M(0xd9a451,.342),pistachio=new M(0x8e973f,.317);
const paper=new M(0xeddbb0,.341),rose=new M(0xcf7949,.317),ginger=new M(0xc48234,.339);
const tileRed=new M(0xa83b2e,.354),brandy=new M(0xd2a113,.325),green=new M(0x375545,.328);
const navy=new M(0x283141,.332),azure=new M(0x327c85,.353),blue=new M(0x35818c,.354);
const glazingFront=glazing(-8);
function pull(x,y,h,m){
  B(x-.037,y-.044,h,x+.046,y+.019,h+.393,m);
  for(const z of [h+.063,h+.347])rod(v(x,y-.057,z),v(x,y-.127,z),.024,brushed,7);
  rod(v(x,y-.119,h+.034),v(x,y-.118,h+.377),.025,m,7);
}
function sixPanel(x,y,w){
  B(x-.108,y,.219,x+w+.134,y+.104,2.889,plaster);
  B(x-.049,y-.061,.217,x+w+.07,y+.048,2.511,grey);
  B(x,y-.101,.252,x+w,y+.033,2.438,board);
  for(const u of [x+.129,x+w-.369])for(const [z,h]of [[.469,1.081],[1.236,1.973],[2.107,2.304]]){
    B(u-.031,y-.127,z-.037,u+.278,y-.099,h+.028,charcoal);
    B(u+.009,y-.143,z+.014,u+.238,y-.122,h-.018,board);
  }
  pull(x+.071,y-.119,.987,brushed);
  label('506A',x+w*.51,y-.136,2.322,.349,.086,cream);
  B(x+w+.115,y-.079,1.311,x+w+.211,y,1.646,lead);
  for(let i=0;i<6;i++)B(x+w+.127,y-.089,1.331+i*.048,x+w+.188,y-.061,1.358+i*.048,white);
  B(x+w*.5-.067,y-.113,2.681,x+w*.5+.078,y+.034,2.863,ink);
  B(x+w*.5-.056,y-.128,2.713,x+w*.5+.063,y-.11,2.831,cream);
}
const ink=new M(0x26262a,.347);
function doorway(){
  const [m,[x,y],[u,t],[r]]=studioEntry;
  const l=m[0];
  B(l,-.052,.094,r,1.498,.237,tile);
  for(let i=0;i<8;i++)B(l,-.034+i*.197,.233,r,-.026+i*.197,.241,ash);
  for(let i=0;i<9;i++)B(l+.193*i,-.052,.231,l+.193*i+.009,1.475,.244,ash);
  B(l,-.065,2.739,r,1.569,2.881,envelope);
  span([x,y],[u,t],w=>{
    for(const a of [0,w-.149])B(a-.024,-.061,.226,a+.153,.108,2.821,plaster);
    B(.133,-.044,.222,w-.116,.059,2.309,grey);
    B(.276,-.061,.613,w-.296,.012,2.094,iron);
    B(.296,-.074,.641,w-.318,-.018,2.071,plane);
    panel(.297,w-.318,-.087,.637,2.062,glazingFront);
    B(.112,-.078,2.273,w-.104,.039,2.359,aluminium);
    panel(.143,w-.135,.04,2.351,2.703,glazingFront);
    rod(v(w-.221,-.04,1.094),v(w-.223,-.196,1.093),.038,brass,6);
    rod(v(w-.221,-.197,1.093),v(w-.22,-.237,1.092),.059,brass,8);
    rod(v(w-.222,-.064,1.323),v(w-.222,-.103,1.321),.041,brushed,7);
  });
  sixPanel(u+.114,t+.051,.846);
  B(l-.258,-.146,.163,l+.049,.182,2.824,brushed);
  // Layered temporary permits on the return pier, with no private contact data.
  for(const [i,h,m]of [[0,.303,tileRed],[1,.641,brandy],[2,.983,green],[3,1.332,tileRed],[4,1.68,white]]){
    B(l-.214,-.164,h,l+.002,-.131,h+(i===4?.743:.324),m);
    for(let j=0;j<3;j++)B(l-.192,-.177,h+.081+j*.053,l-.061,-.157,h+.104+j*.053,i===4?lead:paper);
  }
}
function works(){
  B(.181,.081,.118,3.127,12.107,.218,plane);
  B(.164,.189,.201,.286,12.218,3.062,chalk);
  B(3.153,1.461,.215,3.308,6.32,3.112,plaster);
  B(.156,.093,3.036,3.278,12.18,3.269,chalk);
  B(.175,12.083,.226,3.308,12.304,3.139,plaster);
  B(2.314,12.017,.229,3.206,12.107,2.536,lead);
  B(2.862,6.064,.209,4.515,6.571,3.034,envelope);
  B(.214,5.855,2.716,3.155,6.846,3.111,chalk);
  B(1.479,.832,2.763,1.801,11.863,3.128,aluminium);
  for(let j=0;j<6;j++){
    const y=1.016+j*1.656;
    B(1.46,y,2.742,1.812,y+.076,3.094,zinc);
  }
  for(const x of [.556,2.623])for(const y of [1.182,3.213,8.869])
    B(x-.046,y,2.988,x+.057,y+1.514,3.061,milk);
  B(0,-.076,.122,.34,.266,2.911,grey);
  B(.219,-.079,.172,2.678,.126,.598,white);
  B(.251,-.077,2.717,2.694,.179,2.89,white);
  for(const a of [.407,1.523]){
    B(a-.041,-.099,.273,a+.996,-.068,.557,aluminium);
    B(a+.014,-.111,.324,a+.947,-.08,.498,white);
  }
  for(const x of [.357,1.452,2.496])B(x-.034,-.109,.27,x+.037,.182,2.88,aluminium);
  for(const [x,u]of [[.389,1.419],[1.484,2.461]]){
    panel(x,u,.087,.591,2.771,glazingFront);
    panel(x+.014,u-.014,.204,.635,1.697,fog);
    B(x,.15,1.67,u,.218,1.725,white);
  }
  B(.169,-.103,2.831,4.521,.289,3.975,plane);
  B(.198,-.151,2.967,4.421,.283,3.933,white);
  B(.202,-.177,2.964,1.391,-.118,3.918,tileRed);
  label('FOR',.791,-.199,3.493,.779,.193,white);
  label('LEASE',.788,-.203,3.216,.927,.168,paper);
  label('506 YONGE',2.877,-.187,3.358,1.972,.259,lead);
  for(const x of [1.822,2.714,3.893])B(x-.221,-.173,3.083,x+.181,-.151,3.145,grey);
  doorway();
}
function pastryTray(x,y,z,m){
  B(x-.242,y-.135,z,x+.232,y+.154,z+.041,brass);
  for(const s of [-.13,.014,.151])for(const t of [-.058,.078]){
    B(x+s-.061,y+t-.051,z+.04,x+s+.059,y+t+.056,z+.118,m);
    rod(v(x+s,y+t,z+.115),v(x+s,y+t,z+.137),.029,pistachio,6);
  }
}
function pastryShop(){
  B(4.612,.062,.128,8.611,8.544,.228,tile);
  B(4.59,.089,.219,4.735,8.603,3.173,clay);
  B(8.457,.019,.177,8.652,8.595,3.196,casework);
  B(4.602,8.406,.201,8.597,8.616,3.245,nut);
  B(4.604,.085,3.111,8.571,8.571,3.294,clay);
  for(const y of [1.173,2.914,5.896])for(const x of [5.414,7.699])pendant(x,y,2.786,3.142,brass);
  B(5.917,.647,.214,7.463,1.423,.714,nut);
  B(5.864,.601,.707,7.52,1.472,.786,brass);
  B(5.922,.734,1.211,7.478,1.473,1.243,casework);
  B(5.857,.776,1.666,7.531,1.498,1.76,nut);
  for(const x of [5.949,7.436])B(x-.032,.772,.757,x+.031,1.516,1.733,brass);
  face(v(5.944,.643,.79),X.scale(1.496),v(0,.188,.867),glazingFront);
  for(const z of [.782,1.247]){
    for(const [x,m]of [[6.202,baklava],[6.731,rose],[7.197,ginger]])pastryTray(x,z>1?1.121:.919,z,m);
  }
  B(5.904,2.856,.228,8.503,3.49,1.154,casework);
  B(5.838,2.788,1.099,8.508,3.518,1.218,cream);
  cashier(6.263,3.017,1.222);
  for(const t of [1.269,1.836,2.358]){
    B(6.08,4.94,t,8.497,5.303,t+.073,nut);
    for(const x of [6.313,6.776,7.382,7.894,8.26]){
      rod(v(x,5.082,t+.067),v(x,5.083,t+.359),.112,x<7?paper:green,7);
      rod(v(x,5.082,t+.362),v(x,5.081,t+.388),.113,brass,7);
    }
  }
  B(4.742,6.052,.201,5.614,8.41,1.88,board);
  emitter(v(6.821,1.44,2.302),4.252,36,0xffcc8b,2);
  emitter(v(6.233,3.871,2.377),4.86,41,0xffd7a6,2);
}
function rosette(x,y,h,m){
  const q=(a,r)=>v(x+r*Math.cos(a),y,h+r*Math.sin(a));
  for(let j=0;j<10;j++){
    const a=j*Math.PI/5;
    quad(q(a,0),q(a-.301,.105),q(a,.197),q(a+.301,.105),m);
  }
  rod(v(x,y+.023,h),v(x,y-.046,h),.066,brass,9);
}
function entry(w){
  const [l,r,d]=pastryDoor;
  pastryShop();
  B(4.441,-.087,.119,l+.074,.124,4.099,plane);
  B(l,.009,.139,r,d+.104,.229,ash);
  B(l-.044,-.031,2.283,r+.043,.194,2.379,brushed);
  panel(l+.063,r-.086,.078,2.387,2.731,glazingFront);
  B(l,-.032,2.728,r+.061,.206,2.847,plane);
  for(const u of [l+.046,r-.056])B(u-.057,-.032,.217,u+.055,d+.064,2.801,aluminium);
  B(l+.038,d-.098,.238,r-.029,d+.042,.531,brushed);
  B(l+.047,d-.107,2.216,r-.053,d+.028,2.311,brushed);
  panel(l+.074,r-.093,d-.021,.531,2.211,glazingFront);
  pull(r-.133,d-.089,1.019,white);
  label('508',(l+r)/2,-.048,2.486,.502,.133,cream);
  for(const u of [5.763,7.352,8.163])B(u-.043,-.068,.214,u+.054,.162,2.99,brushed);
  B(5.751,-.183,.17,8.227,.218,.448,grey);
  B(5.671,-.084,2.654,8.227,.214,2.871,brushed);
  panel(5.773,7.326,.121,.447,2.672,glazingFront);
  panel(7.389,8.154,.104,.442,2.664,glazingFront);
  B(7.393,.065,2.226,8.142,.118,2.659,board);
  label('508',7.768,.049,2.369,.508,.186,paper);
  B(7.51,.064,1.101,8.047,.153,1.853,board);
  label('PASTRY',7.771,.036,1.449,.456,.092,paper);
  B(8.177,-.176,.114,w,.439,4.173,grey);
  B(8.238,-.217,.239,w-.046,.386,1.163,plane);
  B(8.238,-.221,1.233,w-.033,.197,2.706,shale);
  B(8.317,-.231,1.537,8.747,-.119,1.899,aluminium);
  B(4.658,-.183,2.823,8.631,.173,3.926,navy);
  for(const h of [2.951,3.781])for(const x of [4.782,7.483]){
    const n=17;
    for(let j=0;j<n;j++){
      const p=k=>v(x+k*.058,-.195,h+.026*Math.sin(k*.681));
      rod(p(j),p(j+1),.017,azure,4);
    }
  }
  for(const u of [5.14,8.111])rosette(u,-.199,3.354,brass);
  // A removable unit identification panel. The lease photograph
  // predates the 2026 pastry licence and still shows the old tenant.
  B(5.476,-.223,2.926,7.816,-.164,3.819,green);
  B(5.53,-.243,2.981,7.767,-.205,3.778,board);
  label('SHIRIN JAAN',6.649,-.259,3.393,2.062,.192,ivory,.129);
  label('PASTRY',6.662,-.262,3.112,1.191,.143,paper);
}
const shale=new M(0x625e5c,.0216);
export function pastryRooms(){
  group('央街斜门廊和点心铺 · Angled entry at 506 and unit 2 at 508 Yonge');
  span(...pastryEnds,w=>{
    works();entry(w);
    B(.011,-.15,3.928,w-.091,.322,4.032,grey);
    B(.018,-.236,3.998,w-.138,.321,4.047,plane);
    for(const x of [.195,4.573,w-.203]){
      B(x-.156,-.268,3.101,x+.147,.138,4.137,grey);
      B(x-.174,-.298,3.776,x+.175,.191,4.253,plane);
      B(x-.188,-.308,3.961,x+.183,.143,4.297,grey);
    }
  });
}
