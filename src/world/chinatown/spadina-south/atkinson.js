import {block} from '../../../engine/geometry/context.js';
import {shrubLine} from './border-leaves.js';
// Atkinson / Alexandra Park. The court buildings use short, nearly flush
// metal sliders and broad bronze fascias, not the neighbouring Victorian
// townhouse vocabulary. Recesses follow City 3D massing. Interior finishes
// and grouping behind individual panes are interpretations.
import {
  B,
  v,
  rod,
  pole,
  panel,
  roofPanel,
  quad,
  letters,
  roundel,
  cream,
  tin,
  iron,
  zinc,
  cast,
  glass,
  windowGlass,
  oak,
  daylight,
  slate,
} from './kit.js';
import { paint, black, chalk, brass, redOak, mould, sill, surround, chamber, scupper, flutes } from './joinery.js';
import { florist } from './fittings.js';
import { ventilator } from './lofts.js';
const copper = paint(0x84513d, 0.0215),
  biscuit = paint(0x916348, 0.0215),
  red = paint(0x854f41, 0.0215),
  ironspot = paint(0x754f43, 0.0215),
  wheat = paint(0xae866a, 0.0215),
  butter = paint(0xdcc196, 0.0214),
  linen = paint(0xddd9cd),
  mortar = paint(0xaca190, 0.0214),
  bronzeCap = paint(0x5e5751, 0.351),
  aluminium = paint(0xe1ded4, 0.381),
  room = paint(0x766453),
  forest = paint(0x275449),
  soil = paint(0x51412c, 0.0217),
  moss = paint(0x607943, 0.0217),
  canvas = paint(0x49576d),
  teak = paint(0x976b49, 0.0218);
function edge(l, r, t, lip = 0.41) {
  mould(l, r, -0.179, 0.069, t - lip, t - 0.085, bronzeCap);
  mould(l - 0.021, r + 0.019, -0.223, 0.089, t - 0.098, t + 0.013, tin);
  mould(l, r, -0.133, 0.008, t - lip - 0.071, t - lip, black);
  for (let x = l + 0.709; x < r; x += 0.793) panel(x, x + 0.013, -0.181, t - lip, t - 0.093, slate);
}
export function band(l, r, b, t, s, u, wall, n, finish) {
  const x = (l + r) * 0.5,
    d = r - l,
    a = l + Math.min(0.262, d * 0.094),
    c = r - Math.min(0.26, d * 0.093),
    step = (c - a) / n;
  panel(l, a, 0, b, t, wall);
  panel(c, r, 0, b, t, wall);
  panel(a, c, 0, b, s, wall);
  panel(a, c, 0, u, t, wall);
  chamber(a, c, s, u, 0, 1.783, teak, room, linen, cream);
  panel(a, c, 0.168, s, u, windowGlass);
  surround(a + 0.038, c - 0.04, s + 0.039, u - 0.043, 0.064, 0.19, aluminium, 0.043);
  for (let j = 1; j < n; j++) {
    const p = a + step * j;
    mould(p - 0.034, p + 0.032, 0.073, 0.178, s + 0.044, u - 0.041, aluminium);
    if (j === 1 || (n > 3 && j === n - 1)) mould(p - 0.024, p + 0.017, 0.044, 0.091, s + 0.041, u - 0.061, cream);
  }
  sill(a, c, s, aluminium, 0.098);
  if (finish === 'shade' || finish === 'blind') {
    const z = s + (u - s) * (finish === 'shade' ? 0.413 : 0.134);
    panel(a, c, 0.459, z, u, finish === 'shade' ? linen : mortar);
    for (let h = z; h < u; h += 0.093) panel(a, c, 0.453, h, h + 0.014, finish === 'shade' ? cast : cream);
    for (const p of [a + 0.07, c - 0.068]) pole(p, 0.413, z, u, 0.008, slate, 5);
  } else if (finish === 'drape') {
    flutes(a + 0.016, a + 0.29 * (c - a), s, u, 0.478, 6, linen, cast);
    flutes(c - 0.166 * (c - a), c - 0.016, s, u, 0.481, 4, chalk, mortar);
    B(a + 0.056, 1.124, s, c - 0.059, 1.782, s + 0.224, canvas);
  } else if (finish === 'records') {
    B(a + 0.022, 0.581, s, c - 0.053, 1.063, s + 0.129, oak);
    for (const [p, q, m] of [
      [0.092, 0.137, teak],
      [0.162, 0.081, cream],
      [0.267, 0.116, canvas],
      [0.399, 0.122, iron],
      [0.53, 0.168, teak],
    ]) {
      B(a + p, 0.663, s + 0.121, a + p + q, 0.936, s + 0.481, m);
      panel(a + p + 0.016, a + p + q - 0.019, 0.654, s + 0.366, s + 0.4, chalk);
    }
    if (d > 1.59) {
      B(c - 0.731, 0.669, s + 0.129, c - 0.113, 1.041, s + 0.238, iron);
      pole(c - 0.461, 0.872, s + 0.219, s + 0.251, 0.151, slate, 9);
      pole(c - 0.461, 0.872, s + 0.249, s + 0.268, 0.05, cream, 7);
      B(c - 0.436, 1.269, s + 0.043, c - 0.134, 1.528, s + 0.587, runner);
      roundel(c - 0.284, 1.252, s + 0.232, 0.117, black, 9);
      roundel(c - 0.284, 1.244, s + 0.466, 0.048, tin, 7);
    }
  } else if (finish === 'kitchen') {
    B(a + 0.031, 0.647, s, c - 0.051, 1.216, s + 0.079, mortar);
    B(x - 0.271, 0.676, s + 0.079, x + 0.283, 1.053, s + 0.115, tin);
    pole(x, 0.983, s + 0.114, s + 0.351, 0.022, zinc, 6);
    rod(v(x, 0.99, s + 0.338), v(x + 0.146, 0.849, s + 0.348), 0.026, tin, 6);
    pole(x + 0.146, 0.849, s + 0.293, s + 0.358, 0.021, tin, 6);
    for (const p of [a + 0.179, a + 0.347]) {
      pole(p, 0.804, s + 0.075, s + 0.239, 0.063, p < a + 0.211 ? cream : oak, 7);
      pole(p, 0.804, s + 0.227, s + 0.257, 0.069, zinc, 7);
    }
    panel(a, c, 0.447, u - 0.119, u, cream);
  } else if (finish === 'library') {
    for (const p of [a + 0.028, c - 0.091]) B(p, 1.039, s, p + 0.057, 1.534, u, teak);
    for (const z of [s + 0.046, s + 0.463, s + 0.898]) {
      if (z > u - 0.326) break;
      B(a + 0.03, 1.01, z, c - 0.044, 1.521, z + 0.039, oak);
      for (let j = 0; j < 5; j++) {
        const p = x + (j - 3) * 0.1;
        B(
          p,
          1.045,
          z + 0.039,
          p + 0.094,
          1.278,
          z + (j === 3 ? 0.353 : 0.308),
          [canvas, iron, cream, redOak, forest][j],
        );
      }
    }
    flutes(a + 0.019, a + 0.241, s, u, 0.611, 4, butter, mortar);
  } else if (finish === 'lamp') {
    B(a + 0.029, 0.568, s, c - 0.037, 1.222, s + 0.108, teak);
    pole(x - 0.18, 0.93, s + 0.108, s + 0.51, 0.027, brass, 7);
    rod(v(x - 0.18, 0.93, s + 0.416), v(x - 0.18, 0.93, s + 0.632), 0.19, cream, 9, 0.118);
    panel(a, c, 1.48, u - 0.199, u, cast);
    B(x + 0.206, 0.728, s + 0.116, x + 0.482, 1.13, s + 0.163, canvas);
    B(x + 0.203, 0.731, s + 0.163, x + 0.476, 1.112, s + 0.209, chalk);
  } else if (finish === 'fern') {
    florist(x, 0.679, s + 0.021, 4);
    flutes(a + 0.041, a + 0.235, s, u, 0.514, 4, linen, cream);
  } else if (finish === 'fold') {
    const p = x - step * 0.5;
    panel(a, c, 0.648, s, u, canvas);
    for (let x = a + 0.078; x < c - 0.047; x += 0.109) panel(x, x + 0.026, 0.639, s, u, paint(0x62687b));
    B(p - 0.218, 0.442, s, p + 0.154, 0.598, s + 0.119, chalk);
  } else {
    panel(a, c, 0.742, s + 0.022, u, paint(0xb6b2a7));
    for (let p = a + 0.064; p < c; p += 0.128) panel(p, p + 0.035, 0.729, s, u, linen);
  }
}
const runner = paint(0x825038, 0.0218);
// Napanee Court backs onto the lawn. Interior returns and the opening
// of the blinds are estimates, with the actual glass and sill left clear.
function lawnVestibule(a,c,head,roomId) {
  const x=(a+c)/2;
  if(roomId==='vanauley') {
    panel(a+.026,c-.021,.56,1.817,head-.057,linen);
    B(a+.026,.528,1.79,c-.021,.588,1.823,oak);
    B(a+.028,1.448,.17,c-.031,2.19,.916,teak);
    B(a+.024,1.409,.916,c-.023,2.212,.975,cream);
    for(const [u,h,m] of [[a+.213,.209,canvas],[x,.287,red],[c-.171,.177,forest]]) {
      pole(u,1.65,.974,.974+h,.078,m,9);
      pole(u,1.65,.965+h,1.005+h,.083,tin,9);
    }
    B(a+.022,2.089,1.573,c-.018,2.265,1.616,oak);
    for(const d of [-.307,-.172,.043,.168,.293])
      rod(v(x+d,2.148,1.615),v(x+d,2.148,1.762),.056,cream,8,.068);
  } else if(roomId==='study' || roomId==='landing') {
    const desk=roomId==='study';
    const left=desk ? a+.153 : a+.437;
    flutes(a+.024,left,.492,head-.089,.564,desk?3:6,desk?canvas:linen,cast);
    if(desk) flutes(c-.21,c-.028,.506,head-.093,.562,4,canvas,iron);
    B(a+.036,1.334,.161,c-.048,1.868,.832,desk?oak:forest);
    B(a+.022,1.311,.824,c-.027,1.881,.879,birchTop);
    if(desk){
      for(let i=0;i<7;i++){
        const u=x-.238+i*.046;
        B(u,1.372,.88,u+.041,1.597,1.148+.033*(i%3),[redOak,cream,forest,canvas][i%4]);
      }
      pole(x+.187,1.636,.874,1.336,.021,brass,6);
      rod(v(x+.187,1.636,1.245),v(x+.187,1.636,1.43),.146,butter,8,.086);
      panel(x-.349,x+.306,2.353,1.338,1.842,teak);
      panel(x-.299,x+.256,2.348,1.388,1.792,linen);
    }else{
      for(let j=0;j<4;j++){
        const z=.882+j*.185;
        B(left-.039,1.862,z,c-.033,2.231,z+.039,oak);
        B(left-.026,1.864,z+.036,left+.021,2.203,z+.189,bronzeCap);
      }
      panel(x+.062,c-.092,2.346,1.711,2.085,canvas);
    }
  } else {
    const end=roomId==='reed' ? .92 : .51;
    flutes(a+.038,c-.038,end,head-.119,.629,roomId==='reed'?8:11,cream,cast);
    B(a+.08,1.232,.171,c-.115,2.048,.383,teak);
  }
}
const birchTop=paint(0xc09d75,.0218);
// The ten Dundas thresholds share a measured datum. Fabrics, small lights,
// and cupboards are inferred inside the reveal, away from the fixed plate.
const dundasDoors={
  529:[.318,0,canvas,'disc'],
  531:[.086,.327,teak,'bar'],
  533:[.619,0,linen,'cap'],
  535:[0,-.292,butter,'disc'],
  537:[.161,.183,forest,'long'],
  539:[.383,0,mortar,'cap'],
  541:[.093,-.371,linen,'bar'],
  543:[0,.238,canvas,'disc'],
  545:[.248,0,teak,'long'],
  547:[.107,-.215,forest,'cap'],
};
function dundasHall(a,p,c,head,no){
  const [drop,draw,fabric]=dundasDoors[no],x=(p+a)*.5;
  const l=a+.061,r=p-.012;
  if(drop){
    const z=head-.076-drop;
    panel(l,r,.323,z,head-.073,fabric);
    B(l,.296,z-.023,r,.342,z+.013,bronzeCap);
    if(no===533||no===539)for(let h=z+.066;h<head-.092;h+=.09)
      panel(l+.014,r-.012,.319,h,h+.019,no===533?cast:chalk);
  }
  if(draw){
    const edge=draw<0?r+draw:l;
    flutes(edge,edge+Math.abs(draw),.988,head-.08-drop,.408,no===537?4:6,fabric,no===535?teak:linen);
  }
  // Keep the City recess and original handle, door leaf, and number
  // locations. Vary the returns beyond each sidelight. No new text.
  const reveal={
    529:[.61,1.283,teak],531:[.397,.797,canvas],
    533:[1.049,1.34,bronzeCap],535:[.868,1.109,forest],
    537:[.421,1.368,slate],539:[.729,.967,teak],
    541:[.576,1.161,ironspot],543:[1.011,1.241,linen],
    545:[.837,1.091,forest],547:[.682,1.458,redOak],
  };
  const [y,h,m]=reveal[no];
  const u=p+.083,v0=c-.059;
  if(no===529||no===535||no===543||no===547){
    B(u,y,.214,v0,y+.182,h+.549,m);
    B(u-.01,y-.026,h+.545,v0+.01,y+.202,h+.588,linen);
    for(const z of [h-.282,h+.001,h+.285]){
      B(u+.016,y-.012,z,v0-.015,y+.021,z+.238,no===543?teak:slate);
      B(u+.036,y-.026,z+.134,v0-.032,y-.004,z+.16,brass);
    }
  }else{
    B(v0-.038,y,.178,v0+.032,y+.437,head-.062,m);
    for(const z of [h-.374,h+.083,h+.511]){
      B(u,y-.027,z,v0,y+.245,z+.031,m);
      if(no===531||no===545){
        pole((u+v0)/2,y+.081,z+.031,z+.197,.061,z<h?linen:teak,8);
      }else{
        B(u+.017,y+.036,z+.031,v0-.031,y+.176,z+.189,z<h?cast:teak);
      }
    }
  }
  if(no===531||no===537||no===545){
    const z=head-.474;
    B(l,.499,z,r,.668,z+.072,no===545?forest:iron);
    for(const k of [l+.081,r-.072])B(k-.016,.537,z+.037,k+.015,.625,head,iron);
    B(l+.057,.531,z-.016,r-.062,.64,z+.001,daylight);
  }
  const left=a+.073,right=p-.026;
  // Small fittings behind the common glass leaf. Keep the plate,
  // exterior pull, and swing edge free of any added material.
  if(no===529){
    const x=right-.157;
    B(x-.085,1.317,1.19,x+.083,1.596,1.364,cream);
    for(const [i,mat]of [runner,teak,butter].entries()){
      const u=x-.061+i*.043;
      B(u,1.343,1.362,u+.039,1.517,1.491+.057*i,mat);
    }
    for(const z of [1.912,2.007])B(left,.688,z,left+.234,.713,z+.043,brass);
    B(left,.669,1.876,left+.036,.799,head,teak);
    B(left+.198,.661,1.884,left+.234,.786,head,teak);
  }else if(no===533){
    const u=right-.183;
    B(right-.06,.602,.168,right,.872,1.449,teak);
    B(u-.169,.641,.988,right,.92,1.043,redOak);
    pole(u,.76,1.042,1.294,.071,forest,8);
    pole(u,.76,1.288,1.358,.037,tin,7);
    for(const d of [-.086,.023,.066])
      rod(v(u,.76,1.341),v(u+d,.721,1.472+d),.021,moss,5,.044);
  }else if(no===539){
    const u=left+.158;
    B(u-.093,1.389,1.189,u+.092,1.629,1.414,iron);
    B(u-.104,1.378,1.389,u+.105,1.642,1.437,tin);
    for(const d of [-.056,.04])roundel(u+d,1.382,1.304,.033,linen,9);
    // Two folded curtains run to different drops alongside the blind.
    flutes(left,left+.122,.987,2.023,.509,4,forest,teak);
    flutes(right-.073,right,.987,1.868,.553,3,teak,linen);
  }else if(no===543){
    const u=left+.219;
    B(left+.041,1.658,.167,u+.158,2.027,1.214,slate);
    B(left+.032,1.628,1.205,u+.166,2.058,1.252,teak);
    B(u-.147,1.697,1.25,u+.089,1.916,1.312,canvas);
    B(u-.097,1.701,1.312,u+.1,1.871,1.357,butter);
    B(left+.104,2.285,1.859,right-.077,2.365,2.36,redOak);
    panel(left+.132,right-.106,2.282,1.898,2.317,linen);
    roundel(x,2.278,2.11,.152,forest,12,.098);
  }
  if(no===529||no===539||no===545){
    B(left,1.269,.166,right,1.764,1.143,no===529?teak:no===545?bronzeCap:canvas);
    B(left-.011,1.247,1.122,right+.016,1.817,1.19,linen);
    const u=no===529?left+.137:right-.159;
    if(no===545){
      pole(u,1.513,1.19,1.391,.092,copper,8);
      for(const dx of [-.137,.038,.166])rod(v(u,1.513,1.353),v(u+dx,1.472,1.7+dx*.681),.051,moss,6,.013);
    }else{
      pole(u,1.432,1.19,1.58,.019,brass,5);
      rod(v(u,1.432,1.501),v(u,1.432,1.709),.121,no===539?butter:daylight,7,.083);
    }
    panel(left+.016,right-.017,2.344,1.352,2.183,no===545?cream:no===529?copper:forest);
  }else if(no===533||no===537||no===543){
    const q=no===543?right-.254:left, m=no===533?bronzeCap:no===543?redOak:teak;
    B(q,1.178,.166,q+.249,1.749,2.173,m);
    for(const z of [1.051,1.461,1.947]){
      B(q+.014,1.135,z,q+.226,1.214,z+.19,no===537?linen:slate);
      B(q+.064,1.112,z+.123,q+.173,1.143,z+.145,tin);
    }
    const u=no===543?left+.182:right-.169;
    pole(u,1.032,1.949,head,.013,iron,5);
    rod(v(u,1.032,1.886),v(u,1.032,2.065),.121,no===533?cream:daylight,7,.064);
  }else{
    const m=no===531?canvas:no===535?forest:no===541?redOak:teak;
    B(a+.051,2.173,.163,c-.065,2.359,2.261,m);
    panel(a+.122,p-.05,2.167,.434,2.171,no===547?mortar:linen);
    panel(a+.169,p-.109,2.161,1.042,1.817,m);
    B(p-.203,2.102,1.094,p-.076,2.189,1.137,brass);
    if(no===541||no===535){
      const u=no===541?p-.116:left+.131;
      B(u-.081,.964,.174,u+.113,1.376,1.491,teak);
      B(u-.067,.95,1.037,u+.099,.983,1.421,slate);
    }
  }
}
// The recurring brick surround follows the survey. Items fitted to
// the interior of each leaf use local dimensions. Leave the civic
// number centred and the approach and original pull unobstructed.
function doorKit(a,p,c,head,num,trim){
  const x=(a+p)*.5,b=a+.074,d=p-.041;
  if([529,539,545].includes(num)){
    const z=num===529?1.941:num===539?2.221:2.044;
    B(b,.115,z,d,.223,z+.057,trim);
    const n=num===529?3:num===539?2:4;
    for(let i=1;i<n;i++){
      const q=b+(d-b)*i/n;
      B(q-.015,.128,z+.047,q+.015,.209,head-.047,trim);
    }
    if(num===529){
      for(const h of [1.178,1.458,1.923])B(b,.132,h,d,.198,h+.026,aluminium);
      B(p+.059,.129,1.061,c-.046,.213,2.319,bronzeCap);
      for(let j=0;j<7;j++)B(p+.087,.112,1.122+j*.151,c-.069,.163,1.168+j*.151,aluminium);
    }
  }else if([531,535,543].includes(num)){
    const rail=num===531?1.269:num===535?1.149:1.409;
    B(b,.114,.974,d,.177,rail,trim);
    for(const q of [b+.038,d-.039])B(q-.023,.107,rail,q+.023,.207,head-.061,num===535?forest:bronzeCap);
    if(num===535){
      for(let i=0;i<4;i++){
        const p=b+i*(d-b)*.25;
        B(p+.026,.108,.328,p+.068,.134,.871,bronzeCap);
      }
    }else if(num===543){
      for(const z of [1.536,1.851,2.353])B(b,.078,z,d,.198,z+.039,cream);
      for(const q of [b+.014,d-.019])B(q-.017,.096,1.565,q+.018,.219,2.339,cream);
    }
  }else{
    const n=num===537?3:num===541?2:5;
    for(let i=0;i<n;i++){
      const q=b+(d-b)/n*(i+.5);
      B(q-.028,.082,.303,q+.028,.181,.93,num===537?teak:num===547?bronzeCap:trim);
    }
    if(num===547||num===533)B(b,.119,2.019,d,.182,2.103,trim);
  }
  const inserts={531:[1.192,1.761,2.174],533:[.76,1.118,1.947,2.236],535:[.973,2.091],
    537:[.926,1.42,2.037],539:[1.318,2.223],541:[1.213,1.659,1.798,2.131],
    543:[1.515,1.816,2.331],545:[1.422,2.048],547:[.512,.984,1.291]};
  for(const z of inserts[num]||[])B(p+.061,.12,z,c-.037,.199,z+.041,num===543?cream:trim);
}
function threshold(l, r, t, num, wall, trim, publicDoor = false, roomId) {
  const x = (l + r) * 0.5,
    half = Math.min(0.587, (r - l) * 0.405),
    a = x - half,
    c = x + half,
    head = publicDoor ? 2.509 : 2.392;
  panel(l, a, 0, 0, t, wall);
  panel(c, r, 0, 0, t, wall);
  panel(a, c, 0, 0, 0.175, cast);
  panel(a, c, 0, head, t, wall);
  chamber(a, c, 0.164, head, 0, 2.371, cast, room, mortar, cream);
  B(a - 0.058, -0.116, 0.096, c + 0.057, 0.173, 0.184, mortar);
  surround(a + 0.048, c - 0.049, 0.206, head - 0.048, 0.061, 0.206, trim, 0.052);
  panel(a, c, 0.169, 0.183, head, glass);
  if (publicDoor) {
    const p = x + half * 0.439;
    mould(a + 0.047, p, 0.121, 0.233, 0.241, 0.974, trim);
    mould(p, p + 0.065, 0.091, 0.21, 0.214, head, trim);
    if(dundasDoors[num]){
      dundasHall(a,p,c,head,num);
      doorKit(a,p,c,head,num,trim);
    }
    else panel(a + 0.062, p - 0.011, 0.297, 0.962, head - 0.074, linen);
    if (num) {
      // A backed number plate can be read against either glass reflection.
      const u=x-.129;
      B(u-.231,.084,1.593,u+.231,.149,1.806,trim);
      panel(u-.214,u+.214,.082,1.608,1.791,chalk);
      letters(String(num),u,.073,1.701,.339,.131,black,0,.006);
      for(const dx of [-.188,.188])roundel(u+dx,.071,1.684,.009,brass,6);
    }
    if([533,539,543,547].includes(num)){
      B(a+.081,.086,.264,p-.06,.137,.486,num===543?cream:zinc);
      if(num===539||num===547)roundel(p-.127,.081,.884,.028,brass,9);
    }else mould(a + 0.168, p - 0.113, 0.065, 0.169, 0.713, 0.775, zinc);
    B(p + 0.079, 1.621, 0.17, c - 0.049, 1.977, 1.328, oak);
  } else {
    mould(a, c, 0.107, 0.209, 0.196, 0.467, trim);
    mould(a, c, 0.127, 0.212, 1.158, 1.213, trim);
    lawnVestibule(a,c,head,roomId);
  }
  for (const z of [1.042, 1.281]) rod(v(a + 0.137, 0.143, z), v(a + 0.137, -0.037, z), 0.014, tin, 6);
  pole(a + 0.137, -0.043, 1.011, 1.328, 0.02, tin, 7);
  mould(l + 0.028, r - 0.038, -0.152, 0.023, head + 0.028, head + 0.132, wall);
  if(roomId==='vanauley' || roomId==='landing'){
    const u=roomId==='vanauley'?a-.114:c+.12;
    B(u-.07,-.107,1.706,u+.07,.009,1.993,slate);
    B(u-.054,-.129,1.754,u+.054,-.102,1.96,daylight);
    for(const z of [1.766,1.84,1.917])B(u-.066,-.136,z,u+.065,-.121,z+.017,iron);
  }else if(publicDoor&&(num===535||num===543||num===547)){
    const p=num===535?l+.082:r-.077,z=num===543?1.997:2.177;
    B(p-.086,-.093,z-.204,p+.086,.021,z+.206,trim);
    if(num===543){
      pole(p,-.122,z-.181,z+.174,.068,daylight,9);
      for(const h of [z-.175,z+.146])pole(p,-.122,h,h+.045,.098,black,9);
    }else{
      const w=num===547?.118:.077;
      B(p-w,-.145,z-.157,p+w,-.082,z+.171,daylight);
      for(const d of [-.178,.012,.161])B(p-w-.015,-.167,z+d,p+w+.015,-.052,z+d+.031,bronzeCap);
    }
  }else if(publicDoor&&dundasDoors[num]&&dundasDoors[num][3]!=='disc'){
    const type=dundasDoors[num][3];
    if(type==='cap'){
      const u=x+(num===533?.157:num===539?-.161:0);
      B(u-.124,-.17,head+.013,u+.129,-.063,head+.129,iron);
      B(u-.096,-.182,head-.078,u+.099,-.073,head+.022,daylight);
      B(u-.152,-.219,head+.061,u+.157,-.094,head+.115,num===539?tin:bronzeCap);
    }else{
      const half=type==='long'?.36:.214;
      B(x-half,-.199,head+.011,x+half,-.098,head+.1,type==='long'?black:bronzeCap);
      B(x-half+.046,-.211,head-.019,x+half-.046,-.16,head+.036,daylight);
      if(num===531||num===545){
        for(const q of [x-.094,x+.094])B(q-.016,-.217,head-.024,q+.013,-.151,head+.049,iron);
      }
    }
  }else{
    pole(x, -0.152, head - 0.047, head + 0.049, 0.081, daylight, 8);
    pole(x, -0.152, head + 0.039, head + 0.081, 0.111, bronzeCap, 8);
  }
}
function southLawn(w, h) {
  // 128 through 134. The three storey block projects well above the
  // two adjacent wings. Door side and windows refer to each lot width.
  const axes = [0, 4.624, 9.532, 14.716, w];
  for (let j = 0; j < 4; j++) {
    const l = axes[j],
      r = axes[j + 1],
      left = j === 1 || j === 3,
      cut = left ? l + 1.627 : r - 1.673,
      a = left ? cut : l,
      c = left ? r : cut,
      p = left ? l : cut,
      q = left ? cut : r;
    const finish = [ironspot, red, red, copper][j],
      shade = [forest, bronzeCap, black, canvas][j];
    threshold(p, q, 3.013, null, finish, shade,false,['reed','closed','study','landing'][j]);
    band(
      a,
      c,
      0,
      3.013,
      j === 1 ? 1.16 : 0.796,
      2.505,
      finish,
      j === 3 ? 2 : 3,
      ['library', 'kitchen', 'lamp', 'drape'][j],
    );
    band(p, q, 3.013, 5.938, 3.793, 5.301, finish, 1, ['drape', 'shade', 'fold', 'fern'][j]);
    band(a, c, 3.013, 5.938, 3.84, 5.311, finish, 2, ['shade', 'records', 'blind', 'library'][j]);
    band(l, r, 5.938, h, 7.31, 8.124, finish, 4, ['fold', 'blind', 'shade', 'records'][j]);
    edge(l, r, h, 0.83);
    mould(a + 0.066, c - 0.116, -0.052, 0.013, 0.126, 0.312, cast);
    // Two individual door caps and one shared canopy. The lower lip
    // drains away from each threshold toward the side of the planter.
    const projection=[.565,.862,.722,.722][j];
    const pad=[mortar,runner,slate,cast][j];
    roofPanel(p+.052,q-.062,-1.256,.042,.159,pad);
    for(let y=-1.175;y<-.193;y+=j===0?.241:.338)
      roofPanel(p+.084,q-.096,y,y+.018,.162,iron);
    if(j===0||j===3){
      for(let x=p+.132;x<q-.144;x+=.224)roofPanel(x,x+.013,-1.226,-.103,.163,iron);
    }else{
      roofPanel(p+.221,q-.223,-.757,-.183,.164,j===1?forest:teak);
      for(let x=p+.267;x<q-.273;x+=.098)roofPanel(x,x+.023,-.733,-.201,.169,black);
    }
    if(j===1){
      for(const x of [p+.073,q-.124]){
        B(x,-.833,2.281,x+.062,.029,2.364,slate);
        rod(v(x+.033,-.756,2.322),v(x+.033,-.077,1.907),.028,slate,6);
      }
      B(p+.034,-.891,2.354,q-.043,.011,2.412,teak);
      for(let x=p+.111;x<q-.071;x+=.114)B(x,-.849,2.407,x+.047,-.772,2.636,teak);
    }
    mould(p+.043,q-.047,-projection,.018,2.615,2.747,bronzeCap);
    mould(p+.022,q-.026,-projection-.021,.027,2.745,2.78,tin);
    for(const u of [p+.149,q-.151])
      rod(v(u,-projection+.035,2.714),v(u,-.041,2.954),.019,iron,6);
    for(let u=p+.121;u<q-.07;u+=.157)
      B(u,-projection+.061,2.598,u+.083,-.024,2.615,j<2?teak:slate);
    if (j === 0 || j === 3) {
      const u = j === 0 ? l + 0.173 : r - 0.169;
      scupper(u, -0.125, h - 0.892, aluminium);
      B(u - 0.121, -0.212, 0.165, u + 0.133, 0.022, 0.431, cast);
    }
    if (j === 1) {
      const u = (a + c) * 0.5;
      B(u - 0.572, -0.427, 0.133, u + 0.513, -0.045, 0.488, oak);
      mould(u - 0.58, u + 0.517, -0.467, -0.289, 0.475, 0.554, teak);
      for (const z of [0.747, 0.943]) mould(u - 0.548, u + 0.511, -0.118, 0.014, z, z + 0.074, runner);
    } else if (j === 2) {
      B(a + 0.168, -0.148, 0.181, a + 0.395, 0.033, 2.251, ironspot);
      mould(a + 0.228, a + 0.328, -0.209, -0.083, 1.778, 2.147, bronzeCap);
      mould(a + 0.239, a + 0.317, -0.22, -0.18, 1.84, 2.09, daylight);
    }
  }
}
function endHouses(i, w, h) {
  if (i === 8) {
    // Corner facing east into the fenced play court, Vanauley Walk.
    panel(0, 1.018, 0, 0, h, ironspot);
    band(1.018, 4.788, 0, 2.966, 0.839, 2.349, copper, 3, 'kitchen');
    band(1.018, 4.788, 2.966, h, 3.894, 5.026, copper, 2, 'shade');
    threshold(4.788, 6.671, 2.966, null, copper, forest,false,'vanauley');
    // Dishes on the draining board and wall cabinets either side of the sink.
    // Open shelving beside the window. Keep the opposite closed cabinet.
    B(1.312,1.684,1.262,2.189,1.769,2.264,forest);
    for(const z of [1.311,1.728,2.142]){
      B(1.288,1.219,z,2.216,1.717,z+.049,teak);
      if(z>2)continue;
      for(const [x,h,m] of (z>1.4?[[1.471,.142,cream],[1.678,.292,copper],[2.016,.243,linen]]:[[1.533,.199,iron],[1.916,.149,teak]])){
        pole(x,1.384,z+.047,z+.049+h,.093,m,8);
        pole(x,1.384,z+.048+h,z+.082+h,.101,zinc,8);
      }
    }
    for(const x of [4.19]){
      B(x-.329,1.359,1.662,x+.329,1.766,2.302,teak);
      for(const d of [-.164,.164]){
        B(x+d-.157,1.324,1.671,x+d+.157,1.365,2.291,linen);
        B(x+d-.09,1.312,1.728,x+d+.08,1.326,1.759,iron);
      }
    }
    for(let j=0;j<6;j++)
      rod(v(3.438+j*.057,.946,1.061),v(3.455+j*.057,.946,1.061),.131,j===2?canvas:cream,12);
    for(const y of [.812,1.037])B(3.397,y,.918,3.811,y+.018,.982,zinc);
    panel(4.788, 6.671, 0, 2.966, h, copper);
    band(6.671, w, 0, 2.966, 1.304, 2.172, red, 3, 'records');
    band(6.671, w, 2.966, h, 4.348, 5.076, red, 3, 'fold');
    edge(0, w, h, 0.553);
    B(4.378, -0.981, 2.647, 7.065, 0.056, 2.793, bronzeCap);
    for (const u of [4.584, 6.879]) rod(v(u, -0.887, 2.681), v(u, -0.033, 3.139), 0.035, iron, 5);
    scupper(0.593, -0.141, h, cast);
    for (const [l, r] of [
      [0.921, 3.137],
      [7.41, w - 0.32],
    ]) {
      B(l, -.946, .146, r, -.359, .344, soil);
      B(l, -.422, .143, r, -.355, .365, teak);
      for (const u of [l,r-.046]) B(u,-.978,.146,u+.046,-.391,.361,teak);
      if(l<2){
        shrubLine(l+.167,l+.811,-.543,.344,.291);
        shrubLine(l+.982,r-.116,-.667,.344,.657,true);
      }else{
        shrubLine(l+.196,l+(r-l)*.43,-.688,.344,.689,true);
        shrubLine(l+(r-l)*.57,r-.145,-.604,.344,.327);
      }
      B(l, -1.166, 0.13, r, -0.953, 0.254, runner);
      for (let z = 0.272; z < (l<2?.672:.416); z += 0.139) B(l, -1.069, z, r, -1.021, z + 0.114, teak);
      for (const x of [l + 0.069, r - 0.071]) B(x - 0.04, -1.116, 0.168, x + 0.04, -1.036, 1.014, bronzeCap);
    }
  } else if (i === 6) {
    panel(0, 2.441, 0, 0, h, copper);
    for (const [a, c] of [
      [2.441, 7.627],
      [7.627, w],
    ]) {
      const first = a < 3,
        p = first ? a + 1.811 : c - 1.641;
      threshold(first ? a : p, first ? p : c, 2.986, null, copper, first ? forest : bronzeCap,false,first?'vanauley':'study');
      const A=first?a:p,C=first?p:c;
      roofPanel(A,C,-1.859,.041,.158,first?cast:runner);
      for(let u=A+.199;u<C-.06;u+=first?.173:.334)roofPanel(u,u+.024,-1.831,-.137,.161,slate);
      if(first){
        for(let z=1.071;z<2.511;z+=.151)mould(a+.136,a+.218,-1.759,-.117,z,z+.073,teak);
      }else{
        B(c-.334,-.142,1.33,c-.052,.021,1.691,forest);
        mould(c-.341,c-.049,-.179,-.11,1.58,1.622,iron);
        roundel(c-.202,-.15,1.452,.047,cream,8);
      }
      band(first ? p : a, first ? c : p, 0, 2.986, first ? 0.948 : 0.766, 2.312, copper, 3, first ? 'kitchen' : 'library');
      band(a, c, 2.986, h, 4.266, 5.013, copper, 4, first ? 'shade' : 'fold');
      B(a + 0.138, -1.924, 2.544, c - 0.166, 0.023, 2.711, first ? teak : bronzeCap);
      for (const x of [a + 0.237, c - 0.246])
        B(x - 0.039, -1.772, 0.143, x + 0.043, -1.692, 2.571, first ? black : bronzeCap);
      for (let x = a + 0.147; x < c - 0.16; x += 0.29) mould(x - 0.036, x + 0.038, -2.006, 0.012, 2.696, 2.777, teak);
    }
    ventilator(1.341, -0.091, 1.962, 1.098, 0.369);
    scupper(0.479, -0.139, h, bronzeCap);
    edge(0, w, h, 0.562);
  } else if (i === 7 || i === 9) {
    const m = i === 7 ? red : ironspot;
    panel(0, w, 0, 0, h, m);
    edge(0, w, h);
    mould(0, w, -0.051, 0.022, 0.144, 0.359, mortar);
    if (i === 7) ventilator(w * 0.5, -0.11, 1.896, 1.141, 0.462);
  }
}
function parkingWing(w, h) {
  // 138 Napanee. The meter cabinet wraps the south corner, the
  // aluminium kitchen opening faces the parking apron, no front door.
  panel(0, 2.677, 0, 0, h, copper);
  band(2.677, 5.986, 0, 2.869, 0.975, 2.278, copper, 3, 'kitchen');
  band(2.677, 5.986, 2.869, h, 4.212, 5.026, copper, 3, 'drape');
  band(5.986, w, 0, 2.869, 1.218, 2.31, ironspot, 2, 'records');
  band(5.986, w, 2.869, h, 4.18, 5.021, ironspot, 2, 'shade');
  // Paired meter boxes face the parking apron. The dwelling itself
  // retains the two existing lights, sink and record ledge.
  B(3.009,1.577,1.456,4.017,1.748,2.246,teak);
  for(const x of [3.032,3.515]){
    B(x,1.523,1.471,x+.45,1.606,2.224,linen);
    B(x+.098,1.494,1.528,x+.311,1.54,1.57,bronzeCap);
  }
  panel(4.09,5.631,1.773,1.088,2.189,forest);
  for(const z of [1.417,1.807]){
    B(4.481,1.412,z,5.633,1.778,z+.038,teak);
    for(const [q,h,m] of (z<1.6?[[4.649,.209,copper],[4.916,.14,cream],[5.397,.183,canvas]]:[[4.753,.119,zinc],[5.093,.212,chalk]])){
      pole(q,1.536,z+.038,z+.038+h,.087,m,8);
      pole(q,1.536,z+.037+h,z+.06+h,.09,iron,8);
    }
  }
  B(6.401,1.371,1.219,7.697,1.731,2.197,teak);
  panel(6.531,7.608,1.357,1.319,2.064,canvas);
  panel(6.642,7.485,1.352,1.458,1.976,slate);
  B(0.343, -0.218, 0.201, 2.188, 0.02, 2.323, bronzeCap);
  for (const [a, c] of [
    [0.379, 1.23],
    [1.284, 2.143],
  ]) {
    mould(a, c, -0.254, -0.173, 0.263, 2.241, slate);
    for (let z = 0.337; z < 0.992; z += 0.071) mould(a + 0.092, c - 0.084, -0.287, -0.216, z, z + 0.031, zinc);
    B(a + 0.119, -0.305, 1.541, c - 0.142, -0.231, 1.889, black);
    panel(a + 0.147, c - 0.172, -0.313, 1.576, 1.855, canvas);
    for (const p of [a + 0.202, c - 0.259]) roundel(p, -0.336, 1.746, 0.057, aluminium, 9);
    B(c - 0.163, -0.311, 1.196, c - 0.124, -0.251, 1.383, zinc);
  }
  scupper(2.389, -0.172, h, aluminium);
  mould(0.154, 2.431, -0.378, 0.073, 2.336, 2.464, tin);
  mould(2.818, 5.919, -0.217, 0.031, 0.196, 0.431, cast);
  for (const x of [3.086, 5.707]) pole(x, -0.463, 0.141, 0.71, 0.048, bronzeCap, 6);
  rod(v(3.091, -0.463, 0.706), v(5.704, -0.463, 0.706), 0.037, bronzeCap, 6);
  edge(0, w, h, 0.543);
}
export function napaneeRange(id, i, w, h) {
  if (id === 140711 && i === 17) southLawn(w, h);
  else if (id === 140710 && [6, 7, 8, 9].includes(i)) endHouses(i, w, h);
  else if (id === 140712 && i === 2) parkingWing(w, h);
  else return false;
  return true;
}
const slots = {
  118: ['blind', 'kitchen', biscuit],
  122: ['shade', 'drape', copper],
  127: ['fold', 'kitchen', red],
  131: ['blind', 'records', ironspot],
  135: ['drape', 'shade', red],
  140: ['drape', 'fold', ironspot],
  144: ['kitchen', 'shade', ironspot],
  148: ['shade', 'drape', red],
  152: ['records', 'blind', red],
};
const entrances = { 120: 531, 124: 533, 129: 535, 133: 537, 137: 539, 142: 541, 146: 543, 150: 545 };
// The small end return west of 547 is only 1.56 m and stays solid.
export function recessed(l, r, h, no, skin, trim) {
  threshold(l, r, 3.043, no, skin, trim, true);
  const x=(l+r)/2;
  // Window above the entrance recess, distinct from the sidelights.
  const left=x-.489,right=x+.487;
  panel(l,left,0,3.043,h,skin);
  panel(right,r,0,3.043,h,skin);
  band(left,right,3.043,h,h-2.957,h-.952,skin,1,no===535||no===543?'drape':'shade');
  edge(l, r, h, 0.229);
  mould(l + 0.027, r - 0.017, -0.039, 0.055, 2.821, 2.936, bronzeCap);
  if (no === 531 || no === 537) {
    const p = r - 0.183;
    B(p - 0.111, -0.132, 0.914, p + 0.091, 0.028, 1.22, bronzeCap);
    panel(p - 0.089, p + 0.057, -0.144, 1.127, 1.158, cream);
  }
}
function slider(l, r, h, materials, num) {
  const [ground, upper, skin] = materials;
  const casing=3;
  band(l,r,0,3.081,1.314,1.966,skin,casing,ground);
  const p=l+(r-l)*(num===116||num===135?.358:.702);
  if(r-l>1.49){
    B(p-.044,1.166,1.315,p+.061,1.774,1.963,num===116?redOak:iron);
    panel(p+.062,r-.281,1.773,1.408,1.87,num===144?cream:bronzeCap);
    if(num===116||num===131||num===144){
      mould(l+.275,p-.066,1.113,1.592,1.753,1.79,teak);
      mould(l+.3,p-.085,1.19,1.412,1.791,1.886,linen);
    }
  }
  // The brick openings keep their common datum. Interior variation
  // is visible through each unobscured end pane of these short sliders.
  const x0=l+.296,x1=r-.292;
  if(num===152 || num===127 || num===140 || num===116&&l>0){
    const u=num===140||num===152?x0+.318:x1-.341;
    const ledge=num===127?1.419:1.332;
    B(u-.249,.531,1.314,u+.256,.894,ledge+.039,teak);
    if(num===152||num===140){
      for(const [i,m]of [cream,tin,bronzeCap].entries()){
        const p=u-.171+i*.17;
        pole(p,.646,ledge+.039,ledge+.217+i*.039,.069,m,7);
        pole(p,.646,ledge+.21+i*.039,ledge+.239+i*.039,.049,iron,7);
      }
    }else{
      for(const [i,m]of [slate,linen,canvas].entries()){
        B(u-.163,.602,ledge+.039+i*.053,u+.151,.82,ledge+.094+i*.053,m);
      }
    }
  }else if(num===135||num===144||num===118){
    const u=x0+(x1-x0)*(num===135?.436:.693);
    B(u-.046,.594,1.317,u+.041,1.062,1.965,num===118?redOak:aluminium);
    const a=num===144?u+.076:x0+.082,b=num===144?x1-.076:u-.088;
    panel(a,b,1.069,1.357,1.888,num===135?runner:teak);
    for(let x=a+.086;x<b-.043;x+=.113)B(x-.017,.701,1.324,x+.016,1.077,1.583,bronzeCap);
  }
  // Stepped two-storey return on Dundas. Lower sliders sit in the
  // shadow of a cast-concrete eyebrow, upper lights are paired. The
  // location of the white projecting surround is an approximation.
  const box=num===122;
  const upperSill=h-(num===152?2.456:2.679),head=h-.772;
  band(l,r,3.081,h,upperSill,head,skin,2,upper);
  if(box){
    for(const x of [l+.099,r-.209])B(x,-.487,upperSill-.166,x+.111,.086,head+.177,chalk);
    for(const z of [upperSill-.176,head+.089])B(l+.087,-.533,z,r-.088,.132,z+.104,chalk);
    B(l+.174,-.506,upperSill-.071,r-.143,-.398,upperSill+.009,aluminium);
  }
  const q=1.984;
  B(l+.094,-.524,q,r-.093,.016,q+.276,mortar);
  B(l+.086,-.548,q+.247,r-.083,.046,q+.291,aluminium);
  for(const p of [l+.104,r-.207])B(p,-.482,1.459,p+.114,.014,q+.026,mortar);
  for(const p of [l+.188,r-.201])B(p,-.535,q+.037,p+.009,-.523,q+.221,slate);
  mould(l+.022,r-.024,-.066,.03,0,.27,mortar);
  edge(l,r,h,.556);
  if(num===140||num===148){
    const x=(l+r)/2;
    roofPanel(x-.588,x+.591,-.516,-.089,.17,black);
    for(let j=0;j<9;j++)roofPanel(x-.571+j*.132,x-.539+j*.132,-.476,-.116,.176,zinc);
  }
}
function yardStop(l,r,a,b){
  const c=9.12/Math.hypot(9.12,.01),s=.01/Math.hypot(9.12,.01);
  block(-106.79-c*r-s*b,-24.22+s*l-c*b,-106.79-c*l-s*a,-24.22+s*r-c*a);
}
function dundasFence(l,r){
  for(const z of [.279,.968,1.039])B(l,-6.936,z,r,-6.886,z+.039,black);
  const m=Math.ceil((r-l)/1.848);
  for(let i=0;i<=m;i++){
    const p=l+(r-l)*i/m;
    B(p-.027,-6.948,.121,p+.026,-6.87,1.154,black);
    B(p-.042,-6.96,1.145,p+.041,-6.86,1.199,iron);
    const n=Math.ceil((r-l)/m/.133);
    if(i===m)continue;
    for(let j=1;j<n;j++){
      const x=p+(r-l)*j/(m*n);
      B(x-.011,-6.921,.201,x+.011,-6.899,1.101,black);
      rod(v(x,-6.91,1.091),v(x,-6.91,1.186),.025,black,4,.003);
    }
  }
  yardStop(l-.034,r+.034,-6.944,-6.874);
}
function dundasWalk() {
  // Drawn in the slight skew of the northern wall (east to west).
  B(-0.019, -7.004, 0.063, 55.857, 13.182, 0.127, paint(0x76736e, 0.0213));
  B(-0.084, -6.846, 0.119, 55.018, 12.667, 0.136, mortar);
  for (let i = 0; i < 24; i++) {
    const x = i * 2.357;
    roofPanel(x, x + 0.025, -6.829, 12.599, 0.142, cast);
  }
  for (let y = -5.897; y < 12.421; y += 1.996) roofPanel(0.084, 54.886, y, y + 0.018, 0.143, slate);
  // Break the low walls and lawn at every direct entrance approach.
  // Local u increases west, toward 547, with the same minor skew as
  // edge 116. Keep the paved cross-route behind the hedge uninterrupted.
  for(const [a,c,t]of [[.096,3.28,-4.274],[5.46,12.284,-4.303],
    [14.462,17.79,-4.361],[19.987,23.2,-3.88],[25.554,28.621,-3.936],
    [31.078,34.081,-3.776],[36.531,39.221,-3.727],[41.667,44.232,-3.958],
    [46.607,49.035,-3.978],[51.414,52.589,-4.268]]){
    const b=-6.734;
    B(a-.072,b-.076,.134,c+.072,t+.079,.197,mortar);
    B(a,b,.186,c,t,.211,soil);
    roofPanel(a+.05,c-.052,b+.047,t-.049,.223,moss);
    dundasFence(a-.036,c+.052);
    const n=Math.max(1,Math.floor((c-a)/1.055));
    for(let j=0;j<n;j++){
      const x=a+(j+.51)*(c-a)/n;
      const y=-5.864+.193*Math.sin(x),z=.611+.091*Math.sin(2*x),r=.373+.069*Math.cos(x);
      pole(x,y,.211,z,.047,redOak,6);
      for(const [dz,scale,next]of [[-.282,.473,.982],[-.081,.982,.906],[.098,.906,.271]])
        rod(v(x,y,z+dz),v(x,y,z+(dz<-.1?-.081:dz<0?.098:.27)),r*scale,forest,8,r*next);
      shrubLine(x-r,x+r,y-.216,.228,z-.026);
      yardStop(x-r*.657,x+r*.657,y-r*.657,y+r*.657);
    }
  }
  // Yellow hydrant observed toward the Dundas curb. Exact location and
  // branch diameter are inferred. Keep it inside the verge, off the walk.
  const x=8.719,y=-7.21,ochre=paint(0xe9b632);
  pole(x,y,.103,.234,.183,iron,11);
  pole(x,y,.213,.886,.132,ochre,11);
  for(const z of [.246,.753,.858])pole(x,y,z,z+.052,.168,ochre,10);
  rod(v(x,y,.893),v(x,y,1.003),.157,ochre,9,.058);
  pole(x,y,.985,1.063,.041,iron,6);
  for(const dir of [-1,1]){
    rod(v(x,y,.683),v(x+dir*.211,y,.683),.075,ochre,9);
    rod(v(x+dir*.196,y,.683),v(x+dir*.25,y,.683),.086,iron,8);
  }
  rod(v(x,y,.558),v(x,y-.193,.558),.104,ochre,9);
  rod(v(x,y-.182,.558),v(x,y-.237,.558),.113,iron,10);
  yardStop(x-.218,x+.218,y-.218,y+.164);
}
export function dundasCourt(i, w, h) {
  if (i === 116) {
    dundasWalk();
    slider(0, 3.182, h, ['records', 'drape', red], 116);
    recessed(3.182, 5.536, h, 529, red, chalk);
    slider(5.536, w, h, ['shade', 'blind', ironspot], 116);
    for (const p of [3.118, 5.612]) mould(p - 0.074, p + 0.076, -0.188, 0.11, 0.149, h - 0.088, ironspot);
  } else if (i === 152) {
    slider(0, w - 1.408, h, slots[i], i);
    recessed(w - 1.408, w, h, 547, red, chalk);
  } else if (entrances[i]) {
    const no = entrances[i];
    recessed(
      0,
      w,
      h,
      no,
      no >= 541 ? ironspot : no >= 535 ? red : copper,
      chalk,
    );
  } else if (slots[i]) slider(0, w, h, slots[i], i);
  else if (i === 126 || i === 139 || i === 155) {
    panel(0, w, 0, 0, h, ironspot);
    edge(0, w, h, 0.25);
    scupper(0.234, -0.13, h - 0.267, aluminium);
    mould(0, w, -0.056, 0.041, 0.107, 0.327, mortar);
    if (i === 139) ventilator(w - 0.959, -0.097, 2.123, 1.157, 0.366);
  } else return false;
  return true;
}
