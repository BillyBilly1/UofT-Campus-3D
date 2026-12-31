// The 232/234 elevations show slatted blinds and pale two-leaf sashes.
// The 250/252 photographs show paired downpipes and a fence with side
// returns. Interior furnishings and the open fractions are interpretations.
// Keep the full depth of the recess and the existing continuous glass.
import { B, M, v, panel, quad, rod, lead, brass, cream, oak, stone, iron, chalk, ink } from '../buildings/axis-north/fabric.js';

import {lamp} from '../spadina-north/parts.js';
const linen = new M(0xd7c8ae, .37), blue = new M(0x394658, .37),
  umber = new M(0x6b5043, .37), sage = new M(0x737e71, .37),
  flax = new M(0x9d937e, .37), green = new M(0x486139, .33);
// Number, type of inner bay, left and right curtain, shade drop, trim.
const rooms = new Map([
  [226, ['books', .13, .27, .11, sage]], [228, ['seat', .29, .14, 0, blue]],
  [230, ['table', .11, .09, .61, flax]], [232, ['seat', .04, .04, .83, linen]],
  [234, ['table', .08, .06, .78, linen]], [236, ['books', .07, .03, .41, sage]],
  [238, ['seat', .06, .14, .58, flax]], [240, ['lamp', .16, .29, 0, umber]],
  [242, ['books', .24, .18, .14, linen]], [244, ['table', .21, .08, 0, sage]],
  [246, ['seat', .11, .29, 0, flax]], [248, ['lamp', .07, .17, .22, sage]],
  [250, ['seat', .17, .08, .06, blue]], [252, ['books', .18, .08, .43, linen]],
  [254, ['table', .1, .24, .1, sage]], [256, ['lamp', .24, .18, .05, linen]],
  [258, ['table', .18, .11, .25, flax]], [260, ['seat', .19, .08, .32, blue]],
  [262, ['books', .07, .04, .68, flax]],
]);
function drape(u, sign, width, z, t, cloth) {
  const n = Math.ceil(width / .045) * 2;
  const point = (i, top) => v(u + sign * width * i / n * (top ? .88 : 1),
    .32 + (i % 2) * .054 + (top ? .022 : 0), top ? t - .027 : z + .016 + .012 * (i % 2));
  for (let i=0; i<n; i++) {
    const j = sign > 0 ? i : i + 1, k = j + sign;
    quad(point(j,false), point(k,false), point(k,true), point(j,true), i % 2 ? cloth : linen);
  }
}
export function sittingRoom(number, a, b, z, t) {
  const [kind, left, right, drop, cloth] = rooms.get(number);
  const x = (a+b)*.5, w = b-a, y = .81;
  B(a+.01,.31,t-.044,b-.01,.44,t-.016,brass);
  if(number===248||number===256){
    // A stepped interior return, visible beside the linen shade.
    const u=number===248?b-.197:a+.155;
    B(u-.023,.492,z,u+.024,1.388,t,oak);
    B(u-.034,.479,z+.039,u+.032,.548,t-.074,brass);
  }
  if(number===244||number===250||number===260){
    const u=number===250?a+.239:b-.48;
    B(u,1.312,z+.731,u+.346,1.415,z+1.184,oak);
    panel(u+.026,u+.318,1.305,z+.775,z+1.149,number===244?flax:linen);
    B(u-.039,1.119,z+.684,u+.389,1.407,z+.739,blue);
  }
  if(number===234){
    B(a+.036,.549,z+.018,a+.243,.756,z+.413,umber);
    B(a+.024,.507,z+.405,a+.268,.764,z+.431,brass);
    for(const [i,k] of [sage,flax,blue].entries())
      B(a+.047,.533,z+.431+.034*i,a+.241,.721,z+.465+.034*i,k);
  }else if(number===238){
    B(a+.244,1.397,z+.742,b-.169,1.416,z+1.078,oak);
    panel(a+.278,b-.203,1.388,z+.783,z+1.039,sage);
  }
  // Movable furniture is interpretive. Leave the exterior, outer pane
  // and sill untouched, and keep the lamp out of the blind travel.
  if(number===226||number===252) {
    const cx=number===226?a+.261:b-.25;
    rod(v(cx,.829,z),v(cx,.829,z+.054),.18,oak,9);
    rod(v(cx,.829,z+.05),v(cx,.829,z+.633),.019,brass,7);
    rod(v(cx,.829,z+.615),v(cx,.829,z+.702),.087,blue,8,.145);
    rod(v(cx,.829,z+.701),v(cx,.829,z+.826),.145,blue,8,.066);
    rod(v(cx,.829,z+.826),v(cx,.829,z+.927),.065,linen,8,.154);
  }
  if(number===238||number===250||number===260){
    const u=number===238?x-w*.227:x+w*.227;
    const pages=number===260?[blue,linen,oak]:[sage,umber];
    for(const [k,mat] of pages.entries()){
      const l=u-.122+.017*k;
      B(l,.719,z+.283+.048*k,l+.252,.898,z+.331+.048*k,mat);
    }
  }
  drape(a+.01,1,w*left,z,t,cloth);
  drape(b-.01,-1,w*right,z,t,cloth);
  if (drop) {
    const low = t - (t-z)*drop;
    for (let i=t-.058;i>low;i-=.058)
      quad(v(a,.472,i-.034),v(b,.472,i-.034),v(b,.511,i+.008),v(a,.511,i+.008),cream);
    B(a,.469,low-.025,b,.513,low,stone);
    for(const u of [x-w*.29,x+w*.29]) rod(v(u,.462,low),v(u,.462,t-.03),.004,flax,4);
  }
  for(const s of [-1,1]){
    const k=x+s*.046;
    B(k-.011,.046,z+.52,k+.011,.087,z+.636,lead);
    rod(v(k,.034,z+.607),v(k+s*.074,.034,z+.584),.011,brass,6);
    B(k-.009,.026,z+.592,k+.009,.06,z+.62,brass);
  }
  // A low dado runs behind the furnishing. Return the baseboard along
  // the visible wall, so a raking view never terminates at a floating edge.
  panel(a,b,1.412,z,z+.61,cloth);
  B(a,1.367,z+.606,b,1.415,z+.649,cream);
  if(kind === 'seat'){
    B(a+.041,.678,z+.024,b-.041,1.271,z+.188,cloth);
    B(a+.053,1.135,z+.177,b-.053,1.302,z+.52,cloth);
    for(const s of [-1,1]) {
      const k=x+s*w*.227;
      B(k-w*.206,.671,z+.183,k+w*.206,1.131,z+.283,linen);
      B(k-.154,.927,z+.276,k+.154,1.12,z+.574,s<0?flax:cloth);
    }
  } else if(kind === 'books') {
    const edge = number===236 || number===252 ? a+.064 : b-.542;
    for(const u of [edge,edge+.45]) B(u,1.031,z,u+.027,1.39,z+1.24,oak);
    for(let k=0;k<4;k++) {
      const h=z+.034+.391*k;
      B(edge,1.019,h,edge+.477,1.385,h+.026,oak);
      if(k<3) for(let i=0;i<6-k;i++) {
        const u=edge+.035+i*.067;
        B(u,1.047+.019*(i%3),h+.027,u+.061,1.308,h+.216+.041*((i+2*k)%4),
          [sage,linen,umber,blue,flax][(i+k)%5]);
      }
    }
  } else {
    const p=x+(left>right ? -.12 : .12), h=z+.283;
    B(p-.317,y,h-.032,p+.317,1.307,h,oak);
    for(const k of [p-.252,p+.252]) B(k-.019,y+.034,z,k+.019,y+.072,h,umber);
    if(kind==='lamp'){
      rod(v(p,1,h),v(p,1,h+.032),.123,brass,9);
      if(number===248||number===256){
        const s=number===248?-1:1;
        const a=v(p,1,h+.032),b=v(p-s*.114,1.083,h+.292);
        const c=v(p+s*.092,1.029,h+(s<0?.504:.633));
        rod(a,b,.018,brass,6);rod(b,c,.016,lead,6);
        rod(c,v(c.x+.098*s,.966,c.z-.116),.046,lamp,9,.124);
      }else{
        rod(v(p,1,h),v(p,1,h+.406),.015,brass,6);
        rod(v(p,1,h+.37),v(p,1,h+.611),.174,lamp,10,.108);
      }
    } else {
      if(number===230||number===244||number===254){
        const u=number===230?p-.295:p+.138;
        B(u,.847,h,u+.154,1.117,h+.056,sage);
        B(u+.019,.861,h+.056,u+.166,1.134,h+.088,linen);
      }
      rod(v(p,1,h),v(p,1,h+.201),.086,umber,8,.117);
      for(let i=0;i<7;i++){
        const r=i*2.4, end=v(p+.14*Math.cos(r),1+.12*Math.sin(r),h+.368+.092*(i%3));
        rod(v(p,1,h+.19),end,.009,green,4);
        rod(end,v(end.x+.084*Math.cos(r),end.y+.071*Math.sin(r),end.z+.063),.043,sage,5,.006);
      }
    }
  }
}

export function gardenReturn(a,e,reach,right) {
  const x=right?e:a, end=-.205;
  B(x-.055,-reach,.169,x+.055,end,.373,stone);
  B(x-.068,-reach,.368,x+.068,end,.42,cream);
  for (const h of [.56,1.2]) B(x-.019,-reach,h,x+.019,end,h+.037,iron);
  const n=Math.ceil((reach+end)/.151);
  for (let j=1;j<=n;j++) {
    const y=-reach+(reach+end)*j/n, r=j===n?.028:.011;
    B(x-r,y-r,.411,x+r,y+r,1.273,ink);
    if(j===n) rod(v(x,y,1.272),v(x,y,1.35),.047,lead,6,.014);
  }
}

// Partial upper shades seen from Spadina. Exact draw lengths and the
// interior linings are inferred. Each tilted slat has open space below it.
export function upperRoom(number, a, b, z, t, floor, leftBay) {
  const [, left, right, drop, cloth] = rooms.get(number);
  if(upperBays[number])upperLiners(number,a,b,z,t,floor,leftBay);
  const tall = floor === 1;
  const draw = number === 248 && tall ? 1.327
    : Math.min(t-z-.093, (leftBay ? left : right) + drop*(tall ? 1.14 : .78));
  const edge = leftBay ? a+.032 : b-.032;
  const clothWidth = Math.min(.284,(leftBay ? left : right)*(tall ? .97 : .72));
  if (clothWidth>.068) drape(edge, leftBay ? 1 : -1, clothWidth, z, t, cloth);
  const y = .509;
  // A subset of upper rooms has an internally lit pendant, mounted
  // above a linen blind or behind the open half of a paired light.
  const pendants={
    226:[1,0,.405],230:[2,1,.494],232:[1,1,.537],
    234:[1,0,.562],238:[2,1,.466],240:[1,1,.424],
    242:[2,0,.589],244:[1,0,.446],246:[2,1,.522],
    248:[2,0,.406],250:[1,1,.531],254:[1,0,.476],
    256:[1,1,.437],260:[2,1,.525],262:[1,0,.562],
  }[number];
  if(pendants&&floor===pendants[0]&&+leftBay===pendants[1]){
    const cx=a+(b-a)*pendants[2],low=t-Math.min(t-z-.517,draw+.352);
    rod(v(cx,.896,t),v(cx,.896,low+.121),.012,iron,5);
    rod(v(cx,.896,low),v(cx,.896,low+.137),.141,lamp,8,.078);
    B(cx-.221,1.35,low-.293,cx+.221,1.414,low+.122,cloth);
  }
  const room={
    226:'RC-L',228:'-CLB',230:'B-CL',232:'CR-B',
    234:'LBCR',236:'BCLR',238:'L-RC',240:'BRL-',
    242:'RC-B',244:'C--L',246:'-BRC',248:'--BC',250:'BL-R',252:'C-RL',
    254:'RB-L',256:'L-CB',258:'-RLC',260:'CB-R',262:'B--L'
  }[number]?.[(tall?0:2)+(leftBay?0:1)];
  if(room&&room!=='-'){
    const u=room==='L'?a+.067:b-.447;
    const front=upperBays[number]? .769 : .688;
    if(room==='R'||room==='L'){
      B(u,front,z+.045,u+.355,.931,t-.061,cloth);
      for(const q of [u+.06,u+.221])B(q,front-.018,z+.048,q+.049,.793,t-.064,linen);
    }else{
      B(u,.965,z+.047,u+.384,1.37,z+.451,oak);
      B(u-.019,.948,z+.451,u+.398,1.366,z+.484,linen);
      if(room==='B')for(let i=0;i<4;i++){
        const k=u+.032+i*.077;
        B(k,1.114,z+.484,k+.066,1.302,z+.819-.04*i,i===1?blue:sage);
      }
    }
  }
  for (let h=t-.063; h>t-draw+.027; h-=.078) {
    quad(v(a+.025,y-.024,h-.026),v(b-.025,y-.024,h-.026),
      v(b-.025,y+.036,h+.026),v(a+.025,y+.036,h+.026),linen);
  }
  if (draw>.13) B(a+.019,y-.034,t-draw-.019,b-.019,y+.033,t-draw+.014,flax);
  const u=leftBay?b-.069:a+.069;
  B(u-.018,.103,z+.39*(t-z),u+.018,.153,z+.39*(t-z)+.133,brass);
  if (tall && drop<.29) {
    panel(a+.029,b-.029,1.04,z+.102,z+.488,cloth);
    B(a+.014,.829,z+.096,b-.018,1.075,z+.151,oak);
  }
}

// Eight continuous stone-front houses. Keep their matching metal rails
// and paired lights. The second layer behind the sash is interpreted.
// Each string gives the first and second floor pairs, in elevation order.
const upperBays={
  248:'FPTR',250:'UBFC',252:'PCTB',254:'RFUL',
  256:'CTLU',258:'TRCP',260:'LPBR',262:'BUFT',
};
function upperLiners(number,a,b,z,t,floor,leftBay){
  const bay=(floor-1)*2+(leftBay?0:1),code=upperBays[number][bay];
  const w=b-a,x=(a+b)*.5,h=t-z,hand=leftBay?1:-1,edge=leftBay?a:b;
  const cloth=rooms.get(number)[4];
  // Face the pleat toward the street on each hand. Keep it inside
  // the original 181 mm glass line and ahead of the old drop shade.
  if(code==='F'||code==='L'||code==='R'){
    const side=code==='F'?hand:code==='L'?1:-1;
    const s=side>0?a+.028:b-.028,span=(code==='F'?.626:.45)*w;
    const p=(j,k)=>v(s+side*j/16*span*[.953,.789,1][k],
      .213+(j%2)*.044+[.012,.036,0][k],[z+.064,z+h*.403,t-.041][k]);
    for(let j=0;j<16;j++)for(let k=0;k<2;k++){
      const i=side===1?j:j+1;
      quad(p(i,k),p(i+side,k),p(i+side,k+1),p(i,k+1),j%2?linen:cloth);
    }
    const r=s+side*span*.782;
    panel(Math.min(s,r),Math.max(s,r),.205,z+h*.4-.038,z+h*.4+.025,brass);
    B(a+.014,.214,t-.037,b-.014,.302,t,oak);
  }else if(code==='P'){
    const low=z+h*(floor===1?.35:.18);
    for(let j=0;j<8;j++){
      const u=a+.027+(w-.054)*j/8;
      panel(u,u+(w-.054)/8-.006,.237+.024*(j%2),low,t-.044,j%2?flax:linen);
    }
    B(a+.015,.231,t-.054,b-.015,.287,t-.021,oak);
    B(a+.029,.227,low-.016,b-.029,.288,low+.009,brass);
  }else if(code==='U'){
    // Raised inner shade with a folded lower edge and two pull tapes.
    const low=t-.314-.078*bay;
    panel(a+.014,b-.014,.232,low,t-.012,linen);
    for(const u of [x-.31*w,x+.31*w])panel(u-.012,u+.012,.226,low,t-.013,cloth);
    for(let i=0;i<3;i++)B(a+.022,.222-i*.009,low+.057*i,b-.022,.299,low+.046+.057*i,cloth);
  }else if(code==='C'){
    // Two timber-framed, half-height privacy screens below a clear light.
    for(const [l,r]of [[a+.031,x-.011],[x+.011,b-.031]]){
      for(const u of [l,r-.034])B(u,.229,z+.063,u+.034,.304,z+h*.53,oak);
      for(const q of [z+.064,z+h*.53-.04])B(l,.223,q,r,.308,q+.04,oak);
      for(let i=0;i<6;i++){
        const q=z+.124+i*(h*.53-.15)/6;
        quad(v(l+.033,.249,q),v(r-.033,.249,q),v(r-.033,.281,q+.078),v(l+.033,.281,q+.078),linen);
      }
    }
  }else{
    // A projecting shelf between the louvres and the inner wall. Keep
    // the pendant and its cord behind the shelf. Attach the rails to
    // the sides so the cabinet is supported from both jambs.
    const top=z+h*(code==='T'?.584:.452),u=edge+hand*.245;
    B(a+.004,.572,top-.042,b-.004,.731,top,oak);
    for(const q of [a+.024,b-.024])B(q-.021,.594,top-.136,q+.021,.708,top,brass);
    if(code==='T'){
      rod(v(u,.647,top),v(u,.647,top+.177),.074,blue,8,.039);
      for(let j=-2;j<=2;j++)rod(v(u,.647,top+.139),v(u+j*.052,.65,top+.294+.057*(j%2)),.016,green,4,.028);
    }else{
      for(let j=0;j<5;j++){
        const q=u+(j-2)*.079;
        B(q-.036,.577,top,q+.036,.722,top+.319-.052*(j%3),[sage,blue,linen,umber,flax][j]);
        panel(q-.027,q+.027,.574,top+.071,top+.09,brass);
      }
    }
  }
}
