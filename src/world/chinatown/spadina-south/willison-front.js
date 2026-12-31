// 16 Willison Sq stands on its own just west of the Dragon podium.
// The projecting white vestibule and both returns follow the original
// City polygon. Interior joinery, upper sashes and dimensions are inferred.
import {block} from '../../../engine/geometry/context.js';
import {willisonDoor as door,willisonPoint} from '../../../simulation/willison-entrance.js';
import {B,v,quad,rod,pole,roundel,panel,roofPanel,letters,cream,oak,iron,zinc,cast,
  slate,windowGlass,tin,daylight} from './kit.js';
import {chamber,surround,paint,sill,flutes,redOak} from './joinery.js';
const ivory=paint(0xede9da,.0215),pearl=paint(0xe8e1d6,.198),orange=paint(0xc86a39,.28),
  soot=paint(0x282a2a,.273),store=paint(0x647473,.0217),bronze=paint(0x645046,.34);
function stop(l,r,a,b){
  const [p,q]=willisonPoint(l,a),[x,y]=willisonPoint(r,b);
  block(p-door.s*(b-a),q,x+door.s*(b-a),y);
}
function barred(a,b){
  const z=.217,h=.737;
  chamber(a,b,z,h,0,1.219,slate,store,cast);
  B(a+.059,.762,z,b-.081,1.106,.38,redOak);
  for(const u of [a+.159,b-.343])B(u,.713,.373,u+.146,.96,.589,bronze);
  panel(a,b,.176,z,h,windowGlass);
  surround(a+.019,b-.023,z+.016,h-.023,.068,.19,soot,.042);
  for(let j=1;j<4;j++){
    const p=a+(b-a)*j/4;
    B(p-.028,.075,z,p+.029,.195,h,iron);
  }
  for(const q of [.298,.682])B(a-.063,-.087,q,b+.069,-.047,q+.029,iron);
  const n=Math.ceil((b-a)/.109);
  for(let j=0;j<=n;j++)pole(a+(b-a)*j/n,-.069,.284,.726,.009,iron,5);
}
function lowWindow(l,r,a,b,ac){
  const t=3.421,s=1.052,h=2.931;
  panel(l,a,0,.078,t,ivory);
  panel(b,r,0,.078,t,ivory);
  panel(a,b,0,.078,.217,ivory);
  panel(a,b,0,.737,s,ivory);
  panel(a,b,0,h,t,ivory);
  barred(a,b);
  chamber(a,b,s,h,0,2.183,oak,pearl,ivory);
  panel(a,b,.176,s,h,windowGlass);
  surround(a+.031,b-.03,s+.026,h-.023,.061,.198,soot,.063);
  for(const q of [.324,.714]){
    const p=a+(b-a)*q;
    B(p-.031,.073,s,p+.03,.187,h,soot);
  }
  B(a,.052,2.542,b,.211,2.599,soot);
  sill(a,b,s,cast,.207);
  if(ac){
    B(a-.012,-.356,s+.059,a+.683,.261,s+.489,pearl);
    B(a+.021,-.37,s+.102,a+.603,-.344,s+.438,soot);
    for(let j=0;j<8;j++){
      const z=s+.119+j*.04;
      B(a+.028,-.386,z,a+.597,-.35,z+.023,tin);
    }
    for(const q of [.192,.289])roundel(a+.637,-.364,s+q,.026,iron,7);
    for(const x of [a+.081,a+.563])rod(v(x,-.257,s+.037),v(x,-.034,s-.175),.019,zinc,5);
    B(a+.213,1.484,s,b-.239,2.062,1.836,redOak);
    B(a+.157,1.393,1.826,b-.177,2.112,1.887,oak);
    for(let j=0;j<8;j++){
      const x=a+.267+.094*j;
      B(x,1.561,1.885,x+.087,1.786,2.157+.047*(j%4),[soot,cream,orange,store][j%4]);
    }
    flutes(b-.339,b-.021,s,h,.578,6,cream,cast);
  }else{
    B(a+.089,1.097,s,b-.198,1.864,1.453,store);
    B(a+.132,1.691,1.431,b-.256,1.907,1.849,store);
    B(a+.293,1.527,1.442,a+.687,1.721,1.774,orange);
    pole(b-.203,1.897,s,2.477,.019,bronze,6);
    rod(v(b-.203,1.897,2.331),v(b-.203,1.897,2.555),.191,cream,9,.096);
    flutes(a+.015,a+.491,s,h,.533,8,store,cream);
  }
}
function scrollwork(x,y,z,scale){
  // A pair of opposed curls is welded to the porch post, below the
  // underside of the canopy. The gate and stairs remain unobstructed.
  for(const sign of [-1,1]){
    let last=v(x,y,z);
    for(let i=1;i<=12;i++){
      const a=i*.412,r=(.144-i*.007)*scale;
      const p=v(x+sign*(.144*scale-r*Math.cos(a)),y,z+r*Math.sin(a));
      rod(last,p,.008,iron,4);
      last=p;
    }
  }
}
function stoop(w){
  const {u,d,z,count,rise,tread,pad,w:width,base,toe}=door;
  const a=u-width*.5,b=u+width*.5;
  panel(2.287,a,0,.057,3.421,ivory);
  panel(b,w,0,.057,3.421,ivory);
  panel(a,b,0,.057,z,ivory);
  panel(a,b,0,3.102,3.421,ivory);
  chamber(a,b,z,3.102,0,1.858,oak,cream,pearl);
  surround(a-.016,b+.014,z+.023,3.112,-.07,.104,pearl,.078);
  panel(a,b,d,z,3.102,windowGlass);
  surround(a+.063,b-.067,z+.068,3.061,d-.081,d+.041,pearl,.077);
  B(a+.018,d-.096,z+.021,b-.013,d+.029,z+.967,pearl);
  surround(a+.128,b-.127,z+.185,z+.794,d-.129,d-.063,cream,.031);
  B(a+.05,d-.092,2.733,b-.047,d+.041,3.003,orange);
  letters('16',u,d-.103,2.864,.33,.16,pearl,0,.011);
  pole(b-.166,d-.158,z+.764,z+1.214,.024,tin,7);
  for(const q of [.799,1.186])rod(v(b-.166,d-.168,z+q),v(b-.166,d,z+q),.021,zinc,5);
  B(a+.056,1.366,z,b-.077,1.819,z+.876,redOak);
  B(a+.031,1.336,z+.856,b-.052,1.841,z+.917,oak);
  B(a+.149,1.767,1.866,b-.161,1.84,2.471,bronze);
  panel(a+.195,b-.206,1.758,1.916,2.412,cream);
  B(a-.063,d-.086,z-.043,b+.051,d+.049,z+.016,cast);
  for(let i=0;i<count;i++){
    const y=toe+i*tread,q=base+(i+1)*rise,end=i===count-1?d+.021:y+tread;
    B(a-.166,y,.048,b+.161,end,q-.041,cast);
    B(a-.172,y-.003,q-.041,b+.169,end,q,cream);
    B(a-.123,y-.007,q-.029,b+.114,y+.012,q-.015,zinc);
  }
  for(const x of [a-.126,b+.119]){
    for(const [y,h]of [[toe+.017,base+rise],[-pad,z],[-.074,z]]){
      pole(x,y,h-.027,h+.913,.023,soot,7);
      pole(x,y,h-.029,h+.092,.048,iron,7);
    }
    for(const q of [.337,.896]){
      rod(v(x,toe+.012,base+rise+q),v(x,-pad,z+q),.023,iron,7);
      rod(v(x,-pad,z+q),v(x,-.057,z+q),.023,iron,7);
    }
    const p=-pad+.051;
    for(const offset of [-.048,.048])pole(x,p+offset,z,3.258,.018,iron,7);
    for(let j=0;j<7;j++)rod(v(x,p-.048,1.056+j*.306),v(x,p+.048,1.056+j*.306),.013,iron,5);
    for(const q of [1.792,2.543,2.984])scrollwork(x,p,q,.427);
    stop(x-.047,x+.047,toe-.021,-.052);
  }
  B(.101,-1.031,3.269,w-.08,.129,3.421,pearl);
  for(let i=0;i<10;i++){
    const y=-1.021+i*.102;
    B(.132,y,3.238,w-.104,y+.094,3.273,i%2?pearl:cream);
  }
  B(.069,-1.108,3.294,w-.069,-.984,3.437,pearl);
  // Two different rooftop ornaments, separate from the small number
  // above the white door. Colour, outlines and size are approximate.
  const green=paint(0x24553b,.176),gold=paint(0xd9b141,.374);
  B(w-1.287,-1.129,3.43,w-.164,-1.041,4.152,green);
  letters('16',w-.733,-1.143,3.793,.691,.483,gold,0,.012);
  for(const x of [.301,1.106,w-1.227,w-.229])
    rod(v(x,-.42,3.467),v(x,-1.066,3.951),.018,zinc,6);
  rod(v(.301,-1.065,3.945),v(.371,-1.076,3.951),.014,zinc,5);
  rod(v(1.106,-1.066,3.942),v(1.087,-1.077,4.026),.014,zinc,5);
  for(const row of [
    [[.201,3.889],[.371,4.071],[.371,3.512]],
    [[.214,3.514],[.516,3.514]],
    [[1.093,4.034],[.966,4.092],[.798,4.049],[.688,3.853],[.692,3.634],[.779,3.527],[.988,3.508],[1.11,3.616],[1.092,3.781],[.954,3.855],[.788,3.822],[.69,3.728]]
  ])for(let i=1;i<row.length;i++){
    const [u,z]=row[i-1],[q,h]=row[i];
    rod(v(u,-1.077,z),v(q,-1.077,h),.027,gold,7);
  }
  B(.038,-1.147,3.412,w-.042,.127,3.486,slate);
  for(const p of [.184,.283])pole(p,-.803,.129,3.257,.022,iron,7);
  for(const q of [.543,1.774,2.624])scrollwork(.231,-.803,q,.551);
  for(const q of [.311,.963])rod(v(.19,-.818,q),v(a-.126,-.631,q),.024,soot,6);
  for(let p=.352;p<a-.202;p+=.125)pole(p,-.81+.179*(p-.19)/(a-.316),.302,.968,.012,iron,5);
  stop(.151,a-.11,-.847,-.601);
  B(u-.081,-.634,3.201,u+.087,-.487,3.245,daylight);
}
function upper(w,h,key){
  for(let j=0;j<2;j++){
    const start=3.421+(h-3.421)*j/2,end=start+(h-3.421)/2;
    const a=key===0?.413:key===2?.711:.426,b=w-(key===2?.739:.357);
    const s=start+(j===0?.727:.814),t=end-(j===0?.618:.72);
    panel(0,w,0,start,s,ivory);
    panel(0,a,0,s,t,ivory);
    panel(b,w,0,s,t,ivory);
    panel(a,b,0,t,end,ivory);
    chamber(a,b,s,t,0,1.61,oak,pearl,cream);
    panel(a,b,.181,s,t,windowGlass);
    surround(a+.028,b-.024,s+.031,t-.018,.087,.201,soot,.062);
    B(a,.069,t-.513,b,.19,t-.453,iron);
    const n=key===0?1:key===2?3:2;
    for(let i=1;i<n;i++){
      const x=a+(b-a)*i/n;
      B(x-.032,.086,s,x+.033,.19,t,iron);
    }
    sill(a,b,s,cast,.175);
    if(key===2&&!j){
      B(a+.109,.892,s,b-.21,1.541,s+.457,redOak);
      for(const p of [a+.496,b-.578]){
        B(p-.214,.951,s+.441,p+.221,1.347,s+.597,cast);
        B(p-.15,1.132,s+.594,p+.179,1.429,s+.762,store);
      }
    }else if(key===4&&j){
      for(let i=0;i<14;i++){
        const p=a+.116+(b-a-.241)*i/14;
        B(p,1.041,s,p+.104,1.261,s+.193+(i%4)*.079,[cast,slate,orange,store][i%4]);
      }
      flutes(b-.568,b-.021,s,t,.625,7,store,cream);
    }else{
      for(let q=t-.06;q>t-(j+key===1?.321:.817);q-=.093)
        B(a+.024,.46,q,b-.024,.513,q+.062,j?cast:oak);
      B(a+.089,1.03,s,b-.074,1.491,s+.237,slate);
    }
  }
}
// The west-facing view from 11 shows a long painted flank beside
// the projecting front and escape flights on the back half. The exact
// sill rhythm and arrangement of the window units are reconstructed.
function eastReturn(w,h){
  const rust=paint(0x692f2f,.24);
  panel(0,w,0,.051,.599,ivory);
  for(const [j,[base,top]]of [[.599,3.414],[3.414,6.748],[6.748,h]].entries()){
    const a=j===0?4.219:4.364,b=j===0?5.682:5.598;
    const s=base+(j===0?.579:.711),t=top-.611;
    panel(0,a,0,base,top,ivory);
    panel(a,b,0,base,s,ivory);
    panel(a,b,0,t,top,ivory);
    chamber(a,b,s,t,0,1.48,oak,cream,ivory);
    panel(a,b,.189,s,t,windowGlass);
    surround(a+.023,b-.029,s+.018,t-.023,.068,.211,soot,.06);
    B(a+.024,.068,t-.533,b-.027,.227,t-.476,soot);
    B(a+.07,-.45,s+.011,a+.868,.284,s+.441,pearl);
    B(a+.116,-.467,s+.061,a+.779,-.338,s+.396,iron);
    for(let i=0;i<9;i++)B(a+.131,-.478,s+.079+i*.034,a+.768,-.443,s+.098+i*.034,tin);
    for(const x of [a+.181,a+.764])
      rod(v(x,-.361,s),v(x,-.044,s-.316),.022,zinc,5);
    sill(a,b,s,cast,.196);
    if(j===1){
      B(a+.099,.752,s,b-.067,1.361,s+.219,redOak);
      B(a+.164,.897,s+.198,b-.111,1.039,s+.806,slate);
    }else flutes(a+.102,b-.04,s+.071,t-.021,.64,11,pearl,j?cream:store);
    if(!j){
      panel(b,w,0,base,top,ivory);
    }else{
      const l=6.577,r=7.671,y=.184;
      panel(b,l,0,base,top,ivory);
      panel(r,w,0,base,top,ivory);
      panel(l,r,0,t,top,ivory);
      panel(l,r,0,base,base+.104,cast);
      chamber(l,r,base+.104,t,0,1.347,oak,slate,pearl);
      panel(l,r,y,base+.104,t,windowGlass);
      surround(l+.033,r-.035,base+.117,t-.019,.041,y+.018,rust,.068);
      B(l+.036,.059,base+.122,r-.037,.236,base+1.019,rust);
      B(l+.124,.613,base+.108,r-.175,1.334,base+.624,oak);
      pole(r-.191,.029,base+.879,base+1.312,.021,tin,6);
    }
  }
  B(.002,-.13,h-.18,w-.006,.112,h-.029,pearl);
  B(.002,-.171,h-.056,w-.002,.13,h+.035,slate);
  // Both raised landings are bracketed into masonry. Below the lower
  // one a retracted ladder clears the grade, not a third street door.
  for(const z of [3.514,6.848]){
    for(const u of [5.968,7.764]){
      B(u-.039,-2.431,z-.128,u+.038,.126,z-.036,rust);
      rod(v(u,.027,z-1.106),v(u,-1.995,z-.084),.04,rust,5);
    }
    for(const p of [-2.422,-1.604,-.106])B(5.872,p-.039,z-.084,7.904,p+.036,z-.017,rust);
    for(let i=0;i<21;i++){
      const x=5.896+i*.097;
      B(x,-2.444,z-.027,x+.072,-.022,z,rust);
    }
    for(const y of [-.109,-2.396])for(const x of [5.928,7.863])
      pole(x,y,z-.046,z+.974,.022,rust,6);
    for(const q of [.122,.577,.956]){
      B(5.899,-2.417,z+q,7.88,-2.369,z+q+.036,rust);
      B(7.843,-2.422,z+q,7.887,-.096,z+q+.036,rust);
    }
    for(let x=6.091;x<7.823;x+=.161)pole(x,-2.396,z,z+.968,.011,rust,4);
    for(let y=-2.294;y<-.118;y+=.176)pole(7.859,y,z,z+.968,.011,rust,4);
    // Leave the stair side open only at its corresponding landing.
    const [l,r]=z<5?[-2.416,-1.51]:[-1.492,-.083];
    for(const q of [.085,.941])B(5.896,l,z+q,5.941,r,z+q+.043,rust);
    for(let p=l+.044;p<r-.03;p+=.128)pole(5.917,p,z,z+.976,.011,rust,4);
  }
  // A dog-leg intermediate landing and open grating allow light below.
  const bottom=3.514,step=(6.848-bottom)/18;
  B(2.182,-2.426,bottom+step*9-.071,3.102,-.48,bottom+step*9,rust);
  for(const x of [2.244,2.97])rod(v(x,.047,4.11),v(x,-2.226,5.125),.038,rust,5);
  for(let j=0;j<2;j++){
    const z=bottom+j*step*9,d=j?-2.354:-1.431;
    const p=j?3.078:5.907,s=j?1:-1;
    for(const y of [d,d+.821]){
      rod(v(p,y,z-.045),v(p+s*2.822,y,z+9*step-.043),.051,rust,5);
      rod(v(p,y,z+.943),v(p+s*2.822,y,z+9*step+.941),.025,rust,6);
    }
    for(let i=0;i<9;i++){
      const x=p+s*i*.313,z1=z+(i+1)*step;
      B(x-Math.max(0,-s*.313),d-.017,z1-.036,x+Math.max(0,s*.313),d+.84,z1,rust);
      for(const y of [d,d+.82])pole(x+.176*s,y,z1-.106,z1+.893,.012,rust,5);
    }
  }
  for(const x of [2.222,2.979])pole(x,-2.384,5.176,6.149,.021,rust,6);
  for(const z of [5.318,5.854,6.121]){
    B(2.213,-2.416,z,3.064,-2.371,z+.039,rust);
    B(2.188,-2.389,z,2.235,-.489,z+.039,rust);
  }
  for(const u of [6.996,7.579])B(u-.021,-2.539,2.422,u+.021,-2.487,4.446,rust);
  for(let i=0;i<8;i++)B(6.974,-2.527,2.447+i*.269,7.597,-2.479,2.472+i*.269,rust);
  // A sloping cap to the low side retaining wall, clear of the drive.
  const l=.229,r=3.887,y=-.667;
  for(let j=0;j<18;j++){
    const a=l+(r-l)*j/18,b=l+(r-l)*(j+1)/18,top=.426+.014*j;
    B(a,y,.071,b,y+.26,top,ivory);
  }
  quad(v(l,y-.027,.444),v(r,y-.027,.692),v(r,y+.283,.692),v(l,y+.283,.444),cast);
  block(-84.887,-76.436,-84.466,-72.709);
}
export function willisonFront(i,w,h){
  if(i===5){eastReturn(w,h);return true;}
  if(i>4)return false;
  if(i===1||i===3)panel(0,w,0,.024,h,ivory);
  else{
    if(i===2){
      lowWindow(0,2.287,.308,2.105,true);
      stoop(w);
    }else lowWindow(0,w,i===4?.443:.256,w-(i===4?.492:.321),false);
    upper(w,h,i);
  }
  B(.021,-.087,h-.186,w-.014,.057,h-.032,pearl);
  B(.009,-.137,h-.061,w-.008,.116,h+.073,slate);
  return true;
}
