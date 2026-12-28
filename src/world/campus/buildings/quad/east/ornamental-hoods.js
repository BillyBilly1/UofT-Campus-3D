// Yonge at 506 and 502A. Hood profiles and sash widths from the
// CBRE street photo for 506. Two distinct cornice courses. Only the
// small manufactured brackets, metal sashes and coolers are instanced.
import { B,M,v,X,Y,Z,quad,tri,rod,face,panel,group,iron,lead,zinc,ash,cream,grille } from '../../axis-north/fabric.js';
import { roomLight,sash,elevation } from './assembly.js';
import { studio,dining,slats,centuryFlat } from './suites.js';
import { back,glass } from './st-luke-craft.js';
import { pastryEnds,milanoEnds } from './grosvenor-site.js';
const grey=new M(0x69686d,.0231),sliver=new M(0x868388,.0231),cloud=new M(0x918e8f,.0216);
const shale=new M(0x717175,.0216),marble=new M(0xb5b0a9,.0216),white=new M(0xd7d5cc,.448);
const graphite=new M(0x423d40,.0231),char=new M(0x4e4646,.0231),cocoa=new M(0x493f3e,.0216);
const fillet=new M(0x644d4a,.0216),bare=new M(0x744036,.0231),charcoal=new M(0x282427,.337);
const crimson=new M(0xb92b28,.357),fabric=new M(0xd0cbbe,.0212),creamTile=new M(0xbcb4a4,.0216);
const wire=new M(0x4e4541,.379),aluminium=new M(0xaca69b,.438),dark=new M(0x393234,.372);
const hung=sash([],white,[.204]),soot=sash([],charcoal,[.288],[0,.041,.265]);
const screen=new M(0x695953,.3793),umber=new M(0x503a31,.0218);
function bracket(main,edge,cap,form){
  return fine=>{
    B(-.061,-.117,-.572,.066,.029,-.052,main);
    B(-.096,-.181,-.147,.091,.04,-.004,edge);
    panel(-.064,.061,-.154,-.69,-.491,main);
    if(!fine)return;
    // Long fluted console with stepped abacus and curled roll.
    B(-.111,-.211,-.088,.112,.037,-.037,cap);
    B(-.146,-.247,-.059,.149,.036,-.006,cap);
    B(-.152,-.252,-.022,.154,.038,.021,edge);
    B(-.09,-.183,-.197,.088,.021,-.173,cap);
    for(const u of [-.048,.002,.049]){
      B(u-.014,-.156,-.49,u+.015,-.116,-.196,edge);
      B(u-.009,-.169,-.448,u+.011,-.154,-.224,main);
    }
    for(const [r,a,b,m]of [[.079,.017,.143,main],[.068,.126,.173,edge],[.038,.151,.191,cap]]){
      if(form===1)rod(v(0,-a,-.544),v(0,-b,-.544),r,m,11);
      else B(-r,-b,-.571-r*.693,r,-a,-.571+r*.691,m);
    }
    B(-.031,-.138,-.664,.036,.006,-.592,main);
    for(const s of [-1,1])quad(v(s*.069,-.079,-.139),v(s*.069,-.137,-.554),
      v(s*.069,-.147,-.545),v(s*.069,-.24,-.098),main);
  };
}
const cornice=bracket(shale,cloud,marble,1),volute=bracket(charcoal,cocoa,fillet,2);
function cooler(fine){
  B(-.224,-.284,.01,.226,.139,.342,aluminium);
  panel(-.192,.198,-.292,.041,.307,dark);
  if(!fine)return;
  for(let i=1;i<11;i++)B(-.195,-.308,.034+i*.024,.191,-.284,.042+i*.024,zinc);
  for(const x of [-.219,-.062,.073,.209])B(x-.007,-.317,.037,x+.011,-.282,.313,aluminium);
  B(-.254,-.312,-.019,.247,.16,.008,lead);
  for(const u of [-.174,.183])rod(v(u,-.285,-.021),v(u,-.017,-.238),.022,iron,5);
}
function rakingMould(x,r,z,s,depth,thick,rise,tint){
  const end=x+s*r;
  const l=v(s<0?end:x,-depth,s<0?z:z+rise),u=v(s<0?x:end,-depth,s<0?z+rise:z);
  const h=Z.scale(thick),y=Y.scale(depth+.016);
  quad(l,u,u.add(h),l.add(h),tint);
  quad(l.add(h),u.add(h),u.add(h).add(y),l.add(h).add(y),tint);
  quad(l.add(y),u.add(y),u,l,tint);
  const endPoint=s<0?l:u;
  quad(endPoint,endPoint.add(h),endPoint.add(h).add(y),endPoint.add(y),tint);
}
function stoneHood(x,z,peak,ornament,tint,inner,fit,wide){
  const a=x-wide,b=x+wide;
  for(const u of [a+.16,b-.16])fit(ornament,u,-.056,z,1,1,48);
  B(a+.069,-.128,z-.144,b-.069,.052,z-.059,tint);
  B(a+.031,-.181,z-.082,b-.033,.09,z-.021,inner);
  B(a-.022,-.257,z-.047,b+.023,.098,z+.034,tint);
  B(a-.051,-.286,z+.024,b+.05,.11,z+.067,inner);
  if(!peak){
    B(a-.087,-.293,z+.057,b+.089,.113,z+.113,tint);
    B(a-.094,-.308,z+.106,b+.098,.145,z+.159,inner);
    return;
  }
  tri(v(a,-.097,z+.063),v(b,-.097,z+.063),v(x,-.097,z+.44),tint);
  tri(v(a+.242,-.112,z+.076),v(b-.241,-.112,z+.076),v(x,-.112,z+.321),inner);
  for(const s of [-1,1]){
    rakingMould(x,wide+.061,z+.032,s,.169,.072,.354,tint);
    rakingMould(x,wide+.087,z+.094,s,.217,.044,.362,inner);
    rakingMould(x,wide+.112,z+.133,s,.263,.057,.371,tint);
    rakingMould(x,wide+.126,z+.184,s,.282,.032,.386,inner);
  }
}
function steelFrame(x,r,z,t,m,dim){
  for(const u of [x-r,x+r])B(u-.057,.036,z-.023,u+.054,.226,t+.114,m);
  B(x-r-.04,.034,t-.048,x+r+.037,.215,t+.096,m);
  B(x-r-.128,-.114,z-.167,x+r+.138,.221,z-.015,dim);
  B(x-r-.156,-.179,z-.087,x+r+.142,.236,z-.012,m);
  B(x-r-.103,-.079,z-.219,x+r+.097,.139,z-.152,dim);
}
function northPair(w,fit){
  const z=3.993,mid=6.928,t=10.667;
  let done=0;
  for(const [i,x]of [1.406,3.509,5.569,7.599].entries()){
    const a=x-.479,b=x+.475;
    panel(done,a,0,z,t,grey);
    panel(a,b,0,z,4.251,grey);
    roomLight(fit,a,b,4.25,6.19,{frame:hung,back,glass,contents:i<2?centuryFlat:dining,
      set:.213,depth:1.873,trim:shale});
    panel(a,b,0,6.187,mid+.158,grey);
    roomLight(fit,a,b,mid+.154,8.915,{frame:hung,back:screen,glass,contents:i===2?dining:studio,
      set:.213,depth:2.01,trim:shale});
    panel(a,b,0,8.915,t,grey);
    steelFrame(x,.479,4.25,6.19,shale,cloud);
    steelFrame(x,.48,mid+.154,8.915,shale,cloud);
    stoneHood(x,6.344,true,cornice,cloud,marble,fit,.788);
    stoneHood(x,9.146,false,cornice,shale,cloud,fit,.799);
    for(const h of [4.669,7.461]){
      B(x-.018,.149,h-.37,x+.028,.232,h,white);
      B(x-.467,.147,h-.026,x+.474,.218,h+.021,white);
    }
    done=b;
  }
  panel(done,w,0,z,t,grey);
  for(const [x,h]of [[1.136,4.247],[5.32,4.243],[7.835,4.246],[1.161,7.094],[7.841,7.097]])
    fit(cooler,x,.027,h,1,1,55);
  B(2.357,-.116,4.378,2.506,.077,4.541,cloud);
  for(const t of [2.392,2.467]){
    rod(v(t,-.09,4.475),v(t,-.073,6.969),.013,wire,5);
    B(t-.021,-.119,6.832,t+.023,-.065,6.972,white);
  }
  for(const x of [.187,w-.227]){
    B(x-.183,-.179,3.812,x+.179,.152,t+.121,grey);
    B(x-.203,-.229,9.78,x+.193,.209,9.911,shale);
    B(x-.188,-.191,9.888,x+.192,.151,t+.116,cloud);
    B(x-.123,-.202,9.976,x+.113,-.179,t-.086,sliver);
  }
  B(.282,-.114,9.824,w-.249,.193,9.943,sliver);
  B(.256,-.094,9.902,w-.219,.175,10.145,grey);
  for(const [l,r]of [[.531,2.313],[2.56,4.369],[4.648,6.44],[6.723,8.51]]){
    B(l,-.081,10.173,r,.124,10.343,sliver);
    B(l,-.091,10.346,r,.152,10.431,shale);
  }
  B(-.094,-.168,t-.246,w+.044,.182,t+.103,grey);
  B(-.109,-.263,t+.023,w+.059,.23,t+.127,cloud);
  B(-.127,-.307,t+.117,w+.096,.242,t+.196,lead);
}
function southPair(w,fit){
  // The 502A/504 row has triangular heads on the upper floor only.
  // Below them are square brick hood bands and steel drip moulds.
  const h=10.814;
  let prev=0;
  for(const [j,x]of [1.257,3.294,5.437,7.569].entries()){
    const a=x-.489,b=x+.487;
    panel(prev,a,0,4.007,h,graphite);
    panel(a,b,0,4.008,4.241,char);
    roomLight(fit,a,b,4.238,6.047,{frame:soot,glass,back,trim:cocoa,set:.211,depth:2.041,
      contents:j===2?slats:studio});
    panel(a,b,0,6.045,7.162,graphite);
    roomLight(fit,a,b,7.159,9.019,{frame:soot,glass,back:screen,trim:charcoal,set:.212,
      depth:2.119,contents:j===3?centuryFlat:dining});
    panel(a,b,0,9.018,h,graphite);
    steelFrame(x,.49,4.241,6.047,charcoal,cocoa);
    steelFrame(x,.49,7.159,9.019,charcoal,cocoa);
    stoneHood(x,6.169,false,volute,char,cocoa,fit,.798);
    stoneHood(x,9.197,true,volute,cocoa,fillet,fit,.779);
    B(a-.018,-.029,6.342,b+.013,.107,6.477,char);
    for(const [k,w]of [[0,.398],[1,.341],[2,.276]])
      B(x-w,-.049+k*.008,6.413+k*.063,x+w,.121,6.493+k*.069,graphite);
    prev=b;
  }
  panel(prev,w,0,4.007,h,graphite);
  // Exposed lower left ashlar sill, vented upper sash and sign supports
  // at the joints in the painted brick.
  for(const [x,z]of [[3.533,4.241],[5.432,4.239],[7.564,4.239],[3.055,7.172]])
    fit(cooler,x,.032,z,1.026,1,44);
  B(.166,-.107,4.009,.373,.147,h+.132,char);
  B(.124,-.163,4.059,.44,.163,4.417,cocoa);
  for(let j=0;j<4;j++){
    const l=.212+j*2.104,b=l+1.885;
    B(l,-.081,10.017,b,.058,10.129,char);
    B(l+.082,-.091,10.149,b-.083,.135,10.301,cocoa);
  }
  B(-.022,-.093,h-.171,w+.016,.116,h+.054,char);
  B(-.066,-.141,h+.022,w+.023,.179,h+.134,cocoa);
  B(-.091,-.166,h+.128,w+.046,.216,h+.181,lead);
  for(const t of [5.752,6.215]){
    B(6.322,-.363,t,6.447,.117,t+.052,iron);
    B(6.305,-.132,t-.109,6.461,.06,t+.116,lead);
  }
  B(4.26,-.176,6.692,4.488,.075,6.916,lead);
  B(4.217,-.258,6.673,4.512,-.162,6.941,cream);
  for(const [x,z]of [[.581,4.279],[6.573,5.09],[6.649,5.242],[.665,6.682]])
    B(x,-.024,z,x+.181,.074,z+.067,bare);
}
export function greyRow(){
  group('央街四间灰砖旧宅窗楣 · Stone hoods of 506–508 Yonge');
  elevation(...pastryEnds,northPair);
  group('央街复兴式店宅双墙 · Renaissance Revival windows, 502A–504 Yonge');
  elevation(...milanoEnds,southPair);
}
