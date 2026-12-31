// Street-facing rooms only. Each letter represents one opening, in wall order,
// starting with the lower floor. The building survey establishes the openings,
// not occupancy or how far a private shade was lowered on a particular day.
import { B, rod, quad, v, panel, span, brass, timber, cream, white, lead, ash,
  lightGold, oak, copper, moss, sill, navy, claret, iron, lamp } from './parts.js';

// Blinds and tiebacks occupy separate planes beyond the sash. Their open edges
// leave both the old glass and the far end of the window well visible.
function drape(x,sign,width,y,z,t,m) {
  const p=(i,h)=>v(x+sign*(.022+width*(i/8)*(h===0?.93:h===1?.58:1)),
    y+(i%2?.044:0)+[0,.067,.013][h], [z+.055,z+(t-z)*.32,t-.014][h]);
  for(let i=0;i<8;i++)for(let h=0;h<2;h++){
    const l=sign===1?i:i+1,r=sign===1?i+1:i;
    quad(p(l,h),p(r,h),p(r,h+1),p(l,h+1),m);
  }
  const u=x+sign*.018,a=u+sign*width*.61,h=z+(t-z)*.32;
  panel(Math.min(u,a),Math.max(u,a),y+.058,h-.026,h+.026,oak);
}
export function louvres(l,r,y,z,t,count,m=white) {
  for(let i=0;i<count;i++){
    const u=t-(t-z)*(i+1)/count;
    quad(v(l,y,u),v(r,y,u),v(r,y+.046,u+.046),v(l,y+.046,u+.046),m);
  }
  for(const u of [l+.062,r-.062]) panel(u-.007,u+.007,y+.05,z,t,ash);
  B(l,y-.006,z-.023,r,y+.053,z+.007,oak);
}
export function readingLight(x,y,z,h=.61){
  rod(v(x,y,z),v(x,y,z+.044),.109,brass,7);
  rod(v(x,y,z+.038),v(x,y,z+h-.064),.02,lead,5);
  rod(v(x,y,z+h-.238),v(x,y,z+h),.162,lightGold,8,.095);
}
export function volumes(x,y,z,w) {
  let a=x;
  for(const [f,h,m] of [[.18,.307,lead],[.12,.275,cream],[.24,.354,claret],[.19,.322,moss],[.27,.214,oak]]) {
    const b=a+w*f;
    B(a,y+h*.16,z,b-.006,y+.253,z+h,m);
    panel(a+.004,b-.01,y+h*.16-.003,z+h*.77,z+h*.81,sill);
    a=b;
  }
}
// L and R are tied curtains, H is a lower half screen, V and S are adjustable
// blinds. B is a bookcase, T a reading corner, N a window seat and C a cupboard.
// The stock shallowest .72 m well has room for a .324 m shade and two air gaps.
export function furnish(type,l,r,y,z,t,d=.72) {
  const w=r-l,h=t-z;
  if(!type||type==='-'||w<.38||h<.47)return;
  const a=l+.041,b=r-.041,back=y+d-.043,shelf=y+.264;
  if(type==='L'||type==='R'){
    drape(type==='L'?l:r,type==='L'?1:-1,w*(type==='L'?.43:.37),shelf,z,t,type==='L'?cream:sill);
    panel(a,b,shelf+.151,t-.099,t-.021,oak);
    return;
  }
  if(type==='V'||type==='S'){
    const height=Math.min(type==='V'?.57*h:.275*h,1.026);
    louvres(a,b,y+.248,t-.042-height,t-.042,Math.max(3,Math.round(height/.082)),type==='V'?sill:white);
    return;
  }
  if(type==='H'){
    rod(v(a,shelf,z+h*.481),v(b,shelf,z+h*.481),.017,brass,5);
    for(let i=0;i<12;i++){
      const x=a+(b-a)*i/12,q=a+(b-a)*(i+1)/12,dy=i%2?.028:0;
      quad(v(x,shelf+dy,z+.071),v(q,shelf+.028-dy,z+.071),
        v(q,shelf+.028-dy,z+h*.48),v(x,shelf+dy,z+h*.48),sill);
    }
    return;
  }
  // An actual side wall and a board across the bottom of the reveal.
  const left=type==='B'||type==='N',wall=left?a:b;
  B(wall-.022,shelf+.064,z,wall+.022,back,t,cream);
  B(a,shelf,z+.013,b,back,z+.063,oak);
  const s=z+.063;
  if(type==='T'&&w>.65&&h>.83){
    readingLight(l+w*.388,back-.177,s,Math.min(.87,h*.626));
    if(w>1.26) drape(r,-1,w*.305,shelf,z,t,cream);
  }else if(type==='B'&&w>.67&&h>.92){
    const stop=Math.min(b-.037,a+w*.63);
    B(a+.029,back-.291,s,stop,back,s+.041,timber);
    volumes(a+.048,back-.292,s+.041,Math.min(.446,stop-a-.066));
    B(a+.029,back-.28,s+.448,stop,back,s+.492,timber);
    B(stop,back-.28,s,stop+.028,back,s+.492,timber);
    if(h>1.42)panel(stop+.047,b,back-.092,s+.18,t-.186,sill);
  }else if(type==='N'&&h>.86){
    B(a+.033,back-.331,s,b,back,s+.108,copper);
    B(a+.033,back-.085,s+.108,b,back,s+.41,navy);
    B(a+.082,back-.196,s+.108,a+w*.418,back-.081,s+.354,cream);
  }else{
    const mid=a+(b-a)*.43;
    B(mid,back-.24,s,b-.03,back,z+h*.681,oak);
    for(const q of [mid+.019,b-.072])panel(q,q+.022,back-.244,z+h*.371,z+h*.5,brass);
    B(mid-.023,back-.257,z+h*.681, b-.02,back,z+h*.681+.033,sill);
  }
}

// Match the exposed wall runs in elevations.js and edge-homes.js. Each line
// is a floor. A hyphen leaves a doorway or solid wall for the parcel builder.
const fronts={
  357407:['-TB','BLC','VHT'],
  357676:['BN-RT','VRLHS'],
  357873:['NT','SL/R'],
  357926:['-BT','HVS'],
  359903:['B/T','V/-/L'],
  356967:['-/-N','-L/VR'],
  359828:['T/-/-BN','S/H/VRL'],
  357749:['BT','LVS'],
  357918:['--T','HSV'],
  359848:['TCB'],
  359831:['N-B','SRV'],
  357914:['-NT','SVR'],
  357518:['B-LT/-N','VRHS/SL'],
  359972:['-BTN','LSVRH'],
  359971:['NT/--RBC','LS/VHLRS'],
  359824:['B/-/-NT','R/S/VLH','V/L/SHR'],
  357512:['T/BN','SV/RL/HS'],
  357497:['N/-/T/B-R','S/R/H/VLL'],
  357665:['SL-BR','SVHLRV'],
  357427:['T'],
  356968:['T/B-N/H','V/LRH/S'],
  359853:['N-BT/C','RVSL/H'],
  357364:['NB','SH/V'],
  357172:['-B/TN','LR/SV'],
  357986:['-TB','VHR'],
  357973:['NT','LR/H'],
  357597:['BN/-C/T','HSV/RL/H'],
  357010:['-/BNT','L/VSH/R'],
  357623:['C/T/-BN/R','SL/H/VRS/L'],
  359967:['B--T','LVSR'],
  357540:['BN--TC','LSRVSH'],
  359961:['B-N--T','SLVRHS'],
  357762:['-TC','SHL'],
  357189:['-BN','VLS'],
  357601:['TC--NBR','LRVSLVH','SVHRSVL'],
  359990:['TB/L','RH/V/S'],
  359991:['T/N/-/-B','V/L/S/RH'],
  357506:['B/-/TCH-NR/N/L','L/H/SRVHLV/S/R','V/S/LHSRVL/R/H'],
  359988:['NT/-B/H','VLS/RH/L'],
  359992:['BT/-C','LV/RS'],
  358004:['B','R/V'],
  357791:['N/-/T','L/H/V','V/R/S'],
  357765:['TB','SV/H'],
  357711:['T/-/B/N','S/R/L/V'],
  357788:['-NT','RVH'],
  357168:['-/BT','V/LR/H'],
  357398:['TN','VRS'],
  357021:['TB-/-N/R','VSL/RH/S'],
  357260:['BTV/-','SLR/V'],
  357751:['BT--'],
  357337:['-T/B','VS/L'],
  356981:['N/-S/TB-R','L/RV/VHRS','S/LV/SVRL'],
  357996:['T--','BRS','VLS'],
  357641:['T-LB','HSLV','SVRH'],
  359830:['RT/BN-','SV/LRH'],
  357366:['--B---','VRSTNL'],357086:['S-H-N-','SBLNVR'],357104:['V-T-S','BNRSH'],
  359857:['-HR','BLV'],357257:['-B','LV'],356992:['-/VLS','R/BLST'],
  357393:['-NB','HSL'],359970:['-BT','LVS'],
  357892:['-TB','LRV'],
  359964:['TN--BR','VHLRSV','SLVSRL'],
  357817:['BTN-','RLSV','SVHL'],
  359826:['B/-/T','V/S/R'],
  357675:['-RTB-N','SLVRSV','VRLHSV'],
  357502:['-BTH-N','RSLVHS','VSLHRC'],
  357610:['-BTN--','VSLRVS','SLVRHL'],
  357602:['BT---N','LVSRCV','SRVLHL'],
  359953:['B/T-R','V/NLH','L/SVR'],
  357449:['B/-/T','S/V/L','L/R/V'],
  359854:['BT-/N','VLR/S','RSV/H'],
  357725:['TB/-','VR/L','SH/V'],
  357523:['TNB-R','VRLSV','SLVHS'],
  359960:['TB-/-NR','VLS/RSH','HSR/LSV'],
  357525:['B/T-H-/N','L/SVCR/V','V/HLSV/R'],
  357534:['B--TR','VSRLH','LHVSV'],
  357561:['NT--BR','VLSHSV','RSVLHS'],
  359966:['B-/H/-T','VL/S/HR','SV/L/RV'],
  357560:['N/B/--/T/H','V/L/RV/B/S','S/R/LS/V/H'],
  357253:['TB-','SRV'],
  357855:['B/-N','L/SV','H/VR'],
  357620:['TN--BR','VSLSRH','SVRHLV'],
  357595:['B/T-/-N/RH','L/SV/RV/HS','V/RS/LH/SV'],
  357564:['T-/BN-/R','LV/RHS/S','VS/LRV/H'],
  357088:['-/BTN/-','L/VRH/S'],
  357615:['T-/-B/N/L','VS/RL/H/S','LH/SV/R/V'],
  357786:['-/BT','S/RV','V/LS'],
  357424:['-N/T','LB/H'],
  357806:['R/-/TB','V/L/RS','S/H/LV'],
  357308:['B-/T/-','VL/H/R'],
  357207:['-/BT/-','S/LR/V'],
};
// Dupont lots have a surveyed edge number rather than a wall ordinal.
const duplex={
  357718:{6:['','VLS'],7:['','H'],9:['','RS'],11:['','L']},
  357724:{1:['B','H'],11:['TN','LV'],13:['','SR']},
  357970:{0:['B-T','SLV']},
  356330:{0:['BN-','LSV'],14:['-','H']},
  357072:{1:['T-','VS'],3:['B','R'],5:['-','L']},
  357194:{5:['B','V'],7:['--','LS'],9:['T','R']},
  357603:{7:['N','V'],9:['--','LS'],11:['T','B']},
  357611:{2:['BT','VS','LS','RV'],4:['N--R','CLVS','HSVH','VRLS']},
  357700:{11:['T--B','LVSR'],1:['RN','VS']},
  359817:{0:['T','L'],2:['--BN','VRSL']},
  359820:{8:['-','R','S'],10:['TB','VL','SR'],14:['NR','SV','LH'],16:['-','H','V']},
  357737:{2:['-BTL','VSRH']},
  357954:{11:['-','L']},
  359818:{7:['B','L'],9:['--','SV'],11:['T','R']},
};
export function openingStyle(id,edge,b,j){
  return duplex[id]?.[edge]?.[j]?.[b]??fronts[id]?.[j]?.split('/')[edge]?.[b];
}

// On the long runs of plain sashes the daylight view used to stop at
// the same dark plane, even in adjacent dwellings. These are inferred
// room returns, not surveyed interior partitions. Leave all projecting
// bays, special stair lights and unassigned side-wall apertures alone.
const parlours = {
  357366:[1.721,1.431,lead],357086:[1.814,1.263,ash],357104:[1.623,1.413,copper],
  359857:[1.712,1.324,moss],357257:[1.766,1.52,navy],356992:[1.69,1.49,claret],
  357393:[1.873,1.436,copper],359970:[1.841,1.344,lightGold],357088:[1.918,1.377,lead],
  357407:[1.842,1.581,ash],357676:[1.736,1.381,moss],357873:[1.912,1.43,lightGold],
  357926:[1.688,1.55,copper],359903:[1.868,1.428,navy],356967:[1.776,1.533,ash],
  359828:[1.971,1.469,moss],357749:[1.641,1.522,copper],357918:[1.916,1.336,claret],
  359848:[1.795,1.322,lead],359831:[1.968,1.408,moss],357914:[1.816,1.357,navy],
  357518:[1.697,1.399,copper],359972:[2.327,1.782,lightGold],359971:[1.834,1.521,moss],
  359824:[1.939,1.491,ash],357512:[1.782,1.392,navy],357497:[1.662,1.528,moss],
  357665:[1.909,1.363,claret],356968:[1.644,1.328,ash],359853:[1.826,1.553,copper],
  357364:[1.837,1.466,lead],357172:[1.913,1.446,claret],357986:[1.898,1.368,moss],
  357973:[1.668,1.306,lightGold],357597:[1.801,1.536,copper],357010:[1.964,1.433,moss],
  357623:[1.866,1.589,ash],359967:[1.794,1.442,lead],357540:[1.956,1.472,claret],
  359961:[1.85,1.339,copper],357762:[1.697,1.279,moss],357189:[1.877,1.521,navy],
  357601:[1.925,1.465,moss],359990:[1.618,1.359,ash],359991:[1.879,1.533,lightGold],
  357506:[1.933,1.359,copper],359988:[1.667,1.518,lead],359992:[1.767,1.398,claret],
  358004:[1.859,1.568,navy],357791:[1.965,1.438,moss],357765:[1.772,1.351,copper],
  357711:[1.702,1.507,lead],357788:[1.895,1.381,ash],357168:[1.809,1.479,claret],
  357398:[1.617,1.384,moss],357718:[1.968,1.529,lightGold],357724:[1.753,1.423,copper],
  357804:[1.864,1.446,navy],357818:[1.897,1.32,moss],357900:[1.877,1.558,copper],
  357970:[1.612,1.45,ash],357993:[1.979,1.398,claret],357998:[1.857,1.313,navy],
  359989:[1.964,1.544,lead],357471:[1.927,1.427,lightGold],357466:[1.956,1.589,navy],
  357021:[1.73,1.25,moss], 357260:[1.62,1.42,copper], 356981:[1.86,1.47,claret],
  357641:[1.61,1.344,ash],359830:[1.766,1.49,copper],
  357892:[1.536,1.25,claret],359964:[1.84,1.451,lead],357817:[1.86,1.375,moss],
  359826:[1.64,1.56,copper],357675:[1.918,1.512,lightGold],357502:[1.703,1.55,navy],
  357610:[1.833,1.469,moss],357602:[1.69,1.317,ash],359953:[1.941,1.582,claret],
  359854:[1.78,1.449,navy],357725:[1.675,1.328,copper],357523:[1.61,1.286,ash],
  359960:[1.81,1.438,lightGold],357534:[1.769,1.361,copper],357561:[1.765,1.333,lead],
  357560:[1.614,1.341,claret],357253:[1.884,1.498,moss],357855:[1.616,1.265,ash],
  357620:[1.624,1.465,copper],357595:[1.814,1.535,navy],357564:[1.741,1.542,moss],
  357615:[1.792,1.324,lightGold],357786:[1.858,1.538,claret],357424:[1.56,1.295,moss],
  357806:[1.916,1.422,navy],357590:[1.8,1.483,moss],357649:[1.571,1.382,copper],
  357672:[1.6,1.306,claret],357949:[1.544,1.314,moss],357953:[1.76,1.488,lightGold],
};
export function returnDepth(id,style,j){
  if(!parlours[id]||!style||style==='-')return;
  const extra={T:.223,N:.086,B:.157,H:.131,L:.041,R:.179,S:.099,V:.016,C:.068};
  return parlours[id][j?1:0]+extra[style];
}
export function parlour(id,style,a,b,z,t,d){
  if(!style||style==='-')return;
  furnish(style,a,b,0,z,t,d);
  if(!parlours[id]||b-a<.713||t-z<1.077)return;
  const m=parlours[id][2],w=b-a;
  if([359830,357253,357786,357610,357602,357561,359826,359854,357620,357595,357564].includes(id)){
    // Set a discrete rear reveal behind the outer window dressing.
    const q='BRSH'.includes(style)?b-.112:a+.113;
    B(q-.028,d-.448,z,q+.027,d,t,cream);
    B(a+.056,d-.149,t-.144,b-.064,d,t-.081,oak);
    if(t-z>1.266&&'VRLNS'.includes(style)){
      const u='RS'.includes(style)?a+.128:b-.503;
      B(u,d-.143,z+.623,u+.35,d,z+1.077,timber);
      panel(u+.026,u+.324,d-.149,z+.657,z+1.036,lightGold);
      panel(u+.067,u+.283,d-.153,z+.723,z+.981,m);
    }
  }
  if(style==='T'){
    const x=a+.557*w;
    B(x,d-.231,z+.069,b-.112,d-.19,z+.432,oak);
    panel(x+.022,b-.132,d-.235,z+.091,z+.402,m);
    if(w>1.55)volumes(a+.153,d-.417,z+.063,.254);
  }else if(style==='N'){
    const x=b-.357*w;
    B(x,d-.277,z+.174,b-.158,d-.114,z+.423,m);
    B(x-.025,d-.287,z+.423,b-.14,d-.177,z+.443,sill);
  }else if(style==='B'){
    const l=a+.076,r=a+Math.min(.536,w*.527),h=z+.735;
    B(l,d-.35,z+.553,r,d-.274,h,timber);
    B(l-.016,d-.36,h,r+.019,d,h+.032,m);
    B(l+.03,d-.332,h+.032,r-.046,d-.111,h+.12,oak);
  }else if(style==='H'){
    for(const u of [a,b-.063])B(u,.221,z+.481*(t-z)-.027,u+.063,.308,z+.481*(t-z)+.027,brass);
  }else if(style==='V'||style==='S'){
    B(a+.032,.238,t-.063,b-.031,.32,t,m);
    if(style==='S'){
      const x=a+.161*w;
      B(x,d-.178,z+.159,b-.193*w,d,z+.548,oak);
      panel(x+.027,b-.193*w-.027,d-.183,z+.191,z+.526,m);
    }
  }else if(style==='L'||style==='R'){
    B(a,.238,t-.044,b,.414,t,oak);
    const x=style==='L'?a+w*.624:a+w*.168,u=x+w*.201;
    B(x,d-.376,z,u,d,z+.246,m);
    B(x-.026,d-.411,z+.244,u+.018,d,z+.283,oak);
  }
}
export function livingBay(style,x,y,z,h,r,d,trim,room=0) {
  if(!style||style==='-')return;
  const a=x-r*.69,b=x+r*.69,lo=z+.19,t=h-.16;
  furnish(style,a+.044,b-.044,y-d,lo,t,room||.72);
  if(room&&t-lo>.92){
    const rear=y-d+room-.026,front=y-d+.207;
    const left='TRSB'.includes(style);
    const u=left?a+.054:b-.462;
    B(a+.051,front,lo-.026,b-.047,front+.274,lo+.038,oak);
    if(style==='B'||style==='N'||style==='T'){
      const q=left?b-.074:a+.074;
      B(q-.029,rear-.476,lo,q+.029,rear,t,cream);
      const l=left?q-.391:q+.014;
      if(t-lo>1.31) {
        B(l,rear-.349,lo+.811,l+.362,rear,lo+.857,oak);
        volumes(l+.026,rear-.344,lo+.857,.3);
      }
      B(q-.011,rear-.51,lo+.218,q+.012,rear-.469,lo+.447,brass);
    }else if(style==='L'||style==='H'||style==='R'){
      B(u,rear-.481,lo,u+.413,rear,lo+.251,navy);
      B(u-.021,rear-.491,lo+.248,u+.438,rear,lo+.298,oak);
      B(u+.049,rear-.203,lo+.298,u+.329,rear,lo+.566,cream);
    }else{
      B(a+.126,rear-.34,lo,b-.129,rear,lo+.352,timber);
      B(a+.108,rear-.368,lo+.352,b-.101,rear,lo+.434,sill);
      if(style==='S'&&t-lo>1.248)readingLight(u+.193,rear-.191,lo+.434,.671);
    }
  }
  // Each wing is its own glazed light. Seat a short stack on the far side,
  // leave the other cheek open and expose its latch and recessed timber board.
  for(const [l,u,side] of [[[x-r,y],[a,y-d],0],[[b,y-d],[x+r,y],1]]){
    span(l,u,w=>{
      if(w<.32)return;
      if(side===('TLNS'.includes(style)?1:0)) {
        louvres(.094,w-.095,.208,t-.422,t-.038,5);
      }else{
        B(.089,.194,lo+.008,w-.092,.363,lo+.071,trim);
        B(w*.5-.052,.105,lo+.451,w*.5+.057,.133,lo+.489,brass);
      }
    });
  }
  if('TBN'.includes(style)){
    for(const q of [a+(b-a)*.327,a+(b-a)*.673])
      B(q-.017,y-d-.071,z+.017,q+.017,y-d-.046,lo-.019,trim);
  }
}
export function houseHardware(id,x,r,z,t,number) {
  if(!fronts[id]&&!duplex[id]&&![357708,358022].includes(id))return;
  const second=number&&parseInt(number,10)%4>=2;
  const hand=second?-1:1,u=x+hand*(r+.109);
  if([357708,357540,357086,357260,357751,357817,357534,357560,357308,357611,359818,357194,356330].includes(id)){
    // Do not infer another exterior door for a lettered unit.
    const pair=[357817,357534,357308,357611].includes(id);
    B(u-.067,-.173,z+1.023,u+.067,.048,z+1.343,iron);
    panel(u-.047,u+.047,-.176,z+1.21,z+1.31,ash);
    for(const h of pair?[1.079,1.163]:[1.121]) {
      B(u-.047,-.192,z+h-.023,u+.017,-.17,z+h+.023,cream);
      rod(v(u+.039,-.206,z+h),v(u+.039,-.173,z+h),.018,brass,6);
    }
  }
  if([358022,357762,357724,357892,359830,359964,357449,357595,357786,357700,359818,357564,357088,357602].includes(id)){
    const a=x-hand*(r+.167);
    B(a-.061,-.157,z+1.443,a+.061,.026,z+1.778,lead);
    B(a-.075,-.272,z+1.51,a+.075,-.141,z+1.733,lamp);
    for(const b of [1.475,1.729])B(a-.099,-.294,z+b,a+.099,-.129,z+b+.04,iron);
  }
  if([357540,357724,357620,357855,357806,357892,357561,357449,359817,357610,357603,357072,357675].includes(id)){
    for(const s of [-1,1]){
      const a=x+s*(r+.057);
      B(a-.053,-.244,t-.167,a+.053,.067,t+.068,sill);
      B(a-.051,-.404,t+.02,a+.051,.053,t+.101,oak);
      rod(v(a,-.128,t-.153),v(a,-.355,t+.041),.038,oak,4);
    }
  }
  if([357762,357086,358022,357525,357502,357260,357021,357641,357194,357700,357602].includes(id))
    B(x-r-.073,-.201,z-.011,x+r+.081,.077,z+.034,sill);
}
