// Queen Richmond Centre West II, street level. Sweeny&Co AM101 as
// reproduced on p.6 of the JLL 375 Queen brochure. The two double doors
// open to Queen and the third to Peter. Bay positions were scaled to the
// existing north survey. Tenant and present-day fittings are unknown.
// The eastern furnishings interpret the leasing concept on p.5.
// a vacant front was visible near No.381 in April 2026. Exact lease limits are uncertain.
// Slab joints, service colour and overhead runs are illustrative.
import {v,B,pole,rod,panel,quad,roofPanel,tin,zinc,oak,daylight,cream,slate,
        glass,iron,cast,letters} from './kit.js';
import {chamber,surround,paint,brass,black} from './joinery.js';
const terrazzo=paint(0xbdafa0,.0215),wine=paint(0x895341),lichen=paint(0x768164),
  leather=paint(0xa1704d),spruce=paint(0x455648),umber=paint(0x543d32),
  denim=paint(0x526481),linen=paint(0xe6ddc1),ash=paint(0xd5bd9b);
function screw(u,z){
  pole(u,.022,z,z+.256,.016,brass,7);
  for(const h of [z+.041,z+.218])B(u-.013,.013,h-.009,u+.013,.207,h+.016,brass);
}
export function leaseFront(l,r,j){
  const centre=[2.182,7.369,12.269,18.39][j];
  const entrance=j===1||j===3;
  const a=centre-1.019,b=centre+1.019;
  B(l,-.069,.046,r,.181,.153,slate);
  // Keep the strike edges and thresholds at the walk mask and leave
  // clear display glass above the low exterior sill.
  for(const [s,t] of entrance?[[l,a],[b,r]]:[[l,r]]){
    B(s,-.066,.139,t,.201,.267,slate);
    panel(s,t,.157,.253,3.732,glass);
    const n=entrance?Math.max(1,Math.round((t-s)/1.27)):3;
    for(let i=0;i<=n;i++){
      const x=s+i*(t-s)/n;
      B(x-.034,.047,.252,x+.034,.187,3.732,iron);
    }
    for(const z of [.26,2.736,3.662])B(s,.039,z,t,.217,z+.067,iron);
    for(const z of [1.092,1.188]){
      for(let u=s+.122;u<t-.061;u+=.217)panel(u-.021,u+.023,.146,z,z+.029,cream);
    }
  }
  if(entrance){
    B(a,-.104,.107,b,.331,.16,tin);
    panel(a,b,.12,2.719,3.736,glass);
    B(a,.039,2.673,b,.217,2.753,iron);
    B(centre-.027,.065,2.731,centre+.027,.18,3.702,iron);
    for(const hand of [-1,1]){
      const u=Math.min(centre,centre+hand*1.019),t=u+1.019;
      panel(u,t,.082,.162,2.694,glass);
      surround(u+.005,t-.005,.166,2.674,.007,.154,iron,.063);
      B(u,.01,.155,t,.144,.357,iron);
      B(u+.038,.152,1.12,t-.035,.22,1.183,brass);
      screw(centre+hand*.147,1.039);
      B(u+.058,.093,2.519,t-.058,.224,2.604,zinc);
    }
    B(centre-.475,.044,2.748,centre+.475,.143,3.096,iron);
    letters(j===1?'375':'381',centre,.036,2.924,.564,.182,cream,1,.006);
  }
}
// A section across a hanging garment. Connect four edges, including the
// two returns, so the sleeves and the split hems read from Peter as well.
function garment(x,y,h,m,style) {
  const at=(u,d,z)=>v(x+.421*u-.907*d*1.23,y+.907*u+.421*d*1.23,z);
  const cut=(u,d,z,r,t)=>[at(u-r,d-t,z),at(u+r,d-t,z),at(u+r,d+t,z),at(u-r,d+t,z)];
  const drape=(top,hem)=>{
    for(let i=0;i<4;i++)quad(hem[i],hem[(i+1)%4],top[(i+1)%4],top[i],m);
    quad(...hem.slice().reverse(),m);
  };
  pole(x,y,h,h+.132,.009,black,5);
  for(const hand of [-1,1])rod(at(0,0,h),at(hand*.199,0,h-.081),.009,oak,5);
  if(style==='jeans'||style==='crop'){
    const belt=cut(0,0,h-.059,.177,.029);
    quad(...belt,m);
    drape(belt,cut(0,0,h-.296,.183,.039));
    for(const s of [-1,1]){
      drape(cut(.09*s,0,h-.295,.088,.038),
        cut(.103*s,.017*s,h-(style==='crop'?.817:1.108),style==='crop'?.078:.063,.024));
      B(x+.048*s-.015,y+.115*s-.021,h-.117,x+.048*s+.016,y+.115*s+.023,h-.051,leather);
    }
  }else{
    const neck=cut(0,0,h-.008,.065,.029),shoulder=cut(0,0,h-.102,.226,.052);
    const waist=cut(0,0,h-.418,.159,.041),coat=style==='coat';
    quad(...neck,m);
    drape(neck,shoulder);drape(shoulder,waist);
    drape(waist,cut(0,-.009,h-(coat?1.176:.747),coat?.234:.192,.046));
    for(const s of [-1,1])
      drape(cut(.185*s,0,h-.102,.043,.044),cut(.224*s,.016*s,h-(coat?.749:.332),.035,.026));
    if(coat)rod(at(-.043,.033,h-.07),at(-.08,.058,h-.326),.016,umber,4);
  }
}
function rack(x,y,z,w,clothes,styles){
  for(const s of [-1,1]){
    const u=x+s*w*.5;
    pole(u,y,z,z+1.68,.02,brass,6);
    B(u-.038,y-.267,z,u+.038,y+.267,z+.038,black);
  }
  rod(v(x-w*.5,y,z+1.677),v(x+w*.5,y,z+1.677),.018,brass,6);
  for(let i=0;i<clothes.length;i++){
    const a=x-w*.5+(i+.5)*w/clothes.length;
    const drop=x>20?[.095,.031,.057,.013,.182,.116][i]:0;
    garment(a,y,z+1.559-drop,clothes[i],styles[i]);
    if(drop>0){
      pole(a,y,z+1.657-drop,z+1.689,.01,brass,6);
      rod(v(a-.033,y,z+1.687),v(a,y+.016,z+1.712),.009,brass,5);
    }
  }
}
function lowTable(x,y,w,h){
  for(const d of [-.265,.265])B(x-w*.441,y+d-.033,.179,x+w*.439,y+d+.033,h,umber);
  B(x-w*.5,y-.339,h-.084,x+w*.5,y+.32,h,oak);
  for(let i=0;i<3;i++){
    const u=x-w*.31+i*w*.302;
    for(let j=0;j<=i+1;j++){
      const t=h+j*.058;
      B(u-.196,y-.21,t,u+.196,y+.222,t+.054,[denim,linen,lichen,wine][i+j&3]);
      B(u-.041,y-.216,t+.006,u+.029,y-.207,t+.048,cream);
    }
  }
}
// Illustrative merchandising within the single room. Stations of the
// structural piers and the uninterrupted approaches to 375/381 stay fixed.
function wallCase(x,end,y,depth,h){
  B(x,y+depth-.085,.178,end,y+depth,h,spruce);
  for(const s of [x,end-.053])B(s,y,.177,s+.053,y+depth,h,umber);
  for(const [i,z] of [.322,.923,1.414,1.915,2.451].entries()){
    const t=(end-x-.273)/3;
    B(x+.043,y,z,end-.045,y+depth-.061,z+.063,ash);
    if(i>0)B(x+.072,y+.039,z-.019,end-.072,y+.121,z,daylight);
    if(i===4)continue;
    for(let j=0;j<3;j++){
      const u=x+.12+t*(j+.5),span=t*(j===1?.358:.426);
      const rolls=(i+2*j)%4;
      if(!rolls&&i===1)continue;
      for(let k=0;k<=rolls;k++){
        const p=z+.064+.073*k;
        B(u-span,y+.047+.019*k,p,u+span,y+depth-.102,p+.071,[denim,wine,linen,leather,lichen][(i+2*j+k)%5]);
        B(u-.041,y+.043+.019*k,p+.023,u+.047,y+.064+.019*k,p+.051,cream);
      }
    }
  }
}
function eastWindow(){
  // 375 first light. Low and high displays face each other at an angle
  // to the original rear fitting bench, with an independent side return.
  B(.182,.681,.181,.286,3.171,2.823,umber);
  for(const z of [.431,1.123,1.839,2.531]){
    B(.23,.741,z,.802,3.091,z+.051,ash);
    B(.658,.778,z-.024,.745,3.048,z,daylight);
    if(z>2.5)continue;
    for(let k=0;k<3;k++){
      const y=1.017+k*.638;
      B(.36,y,z+.054,.68,y+.398,z+.273+k*.047,k===0?linen:k===1?leather:denim);
      B(.642,y+.136,z+.082,.684,y+.254,z+.153,cream);
    }
  }
  B(1.193,2.358,.18,2.91,3.021,.508,lichen);
  B(1.269,2.41,.509,2.81,2.946,1.23,oak);
  B(1.204,2.378,1.208,2.866,3.003,1.281,terrazzo);
  for(const [x,w,h,m]of [[1.618,.393,.286,wine],[2.364,.561,.439,leather]]){
    B(x-w*.5,2.473,1.281,x+w*.5,2.831,1.281+h,m);
    B(x-.063,2.461,1.331+h*.4,x+.061,2.471,1.354+h*.4,brass);
    const p=i=>v(x+w*.298*Math.cos(i*Math.PI/8),2.572,1.279+h+.186*Math.sin(i*Math.PI/8));
    for(let i=0;i<8;i++)rod(p(i),p(i+1),.019,umber,5);
  }
}
function vacantShell(w){
  // Leave the full western bay visible from the glass to the service
  // wall. The continuous floor, column grid and inner head remain.
  const a=14.932,b=w-.102;
  for(let u=a;u<b;u+=1.462)roofPanel(u,u+.014,.208,12.682,.174,tin);
  for(let y=1.5;y<12.46;y+=1.571)roofPanel(a,b,y,y+.013,.175,cast);
  B(a,12.409,.172,b,12.705,4.512,linen);
  B(a,12.333,.172,b,12.411,.332,slate);
  B(b-.039,.26,.17,b+.057,12.621,.349,slate);
  for(const d of [.38,2.632,5.14,7.683,10.761,12.227]){
    B(b-.091,d,.17,b+.071,d+.069,4.482,cast);
    B(b-.106,d-.019,.184,b+.017,d+.082,.448,zinc);
  }
  // Utility access and visible trunking on the rear wall.
  B(16.819,12.346,.185,18.032,12.42,2.493,iron);
  B(16.892,12.313,.211,17.968,12.412,2.425,cast);
  B(16.944,12.299,.242,17.912,12.322,.521,tin);
  B(17.695,12.241,1.196,17.891,12.32,1.24,iron);
  for(const x of [15.593,18.789,20.862]){
    pole(x,12.252,.289,4.487,.023,zinc,6);
    B(x-.232,12.192,.916,x+.221,12.435,1.689,tin);
    B(x-.217,12.175,.941,x+.196,12.224,1.654,cast);
    B(x+.114,12.152,1.191,x+.155,12.194,1.348,iron);
  }
  for(const y of [1.387,5.862,9.721]){
    B(a,y,4.051,b,y+.263,4.52,cast);
    B(a,y-.038,4.019,b,y+.302,4.098,slate);
  }
  for(const x of [15.372,17.522,19.664]){
    for(const [i,d] of [1.733,3.929,6.475,8.183,10.532].entries()){
      const h=x<16?.366:.196;
      B(x-.239,d,3.977-h,x+.242,d+1.66,3.974,tin);
      for(const y of [d+.022,d+1.595]){
        B(x-.253,y,3.963-h,x+.257,y+.028,3.972,zinc);
        for(const u of [x-.224,x+.23])pole(u,y+.015,3.955,4.542,.009,iron,5);
      }
      if(i%2!==0)continue;
      B(x-.212,d+.456,3.935-h,x+.212,d+1.182,3.984-h,iron);
      for(let j=0;j<11;j++){
        const y=d+.47+j*.066;
        B(x-.196,y,3.917-h,x+.197,y+.034,3.949-h,cast);
      }
    }
  }
  // Tall beams at the recorded column line and a protective floor grille.
  for(const x of [11.073,21.794]){
    B(x-.164,.264,4.194,x+.161,12.545,4.509,cast);
    B(x-.202,.258,4.153,x+.209,12.594,4.226,slate);
  }
  B(17.358,.344,.172,19.427,1.723,.188,slate);
  for(let i=0;i<21;i++)B(17.378,.368+i*.064,.188,19.412,.396+i*.064,.194,zinc);
  for(const y of [3.707,9.855]){
    for(const a of [10.695,11.412,21.416,22.133]){
      B(a-.022,y-.379,.188,a+.02,y+.38,3.721,cast);
      B(a-.041,y-.398,.18,a+.037,y+.409,.341,iron);
    }
  }
}
function alcove(x,y,m){
  B(x-1.129,y,.186,x+1.124,y+.241,3.763,ash);
  for(let u=x-1.099;u<x+1.1;u+=.063)B(u-.016,y-.061,.198,u+.013,y,3.744,oak);
  const p=k=>v(x+.727*Math.cos(k*Math.PI/16),y-.092,2.443+.727*Math.sin(k*Math.PI/16));
  for(let i=0;i<16;i++){
    quad(v(x,y-.091,2.441),p(i),p(i+1),p(i+1),m);
    rod(p(i),p(i+1),.027,brass,5);
  }
  panel(x-.727,x+.727,y-.093,.193,2.444,m);
  for(let i=0;i<10;i++){
    const u=x-.712+i*.096;
    B(u,y-.151-(i%2)*.043,.193,u+.093,y-.105,2.464,i%2?m:spruce);
  }
  for(const s of [-1,1])pole(x+.733*s,y-.141,.193,2.451,.029,brass,5);
}
export function queenInterior(w){
  // Shared column grid and open storefront. Do not put a room back at
  // the junction of the two massing polygons, just 3 m behind the glass.
  chamber(.052,w-.061,.171,4.527,.164,12.707,terrazzo,linen,ash,cream);
  for(const x of [.492,11.073,21.794])for(const y of [3.707,9.855]){
    B(x-.375,y-.364,.144,x+.373,y+.359,4.522,cast);
    B(x-.382,y-.372,.143,x+.381,y+.365,.367,slate);
  }
  for(const x of [1.276,4.312,8.39,12.727,16.239,20.48]){
    B(x-.042,.56,4.262,x+.044,12.608,4.357,iron);
    for(const y of [1.004,2.883,5.193,8.237,10.594]){
      pole(x,y,3.924,4.303,.022,black,5);
      pole(x,y,3.764,3.939,.086,black,7);
      pole(x,y,3.747,3.766,.078,daylight,7);
    }
  }
  for(const x of [1.822,4.194,6.568])alcove(x,8.63,lichen);
  // Fitting bench, wall displays and the ribbed cash desk.
  for(const y of [4.937,6.533]){
    for(const x of [2.301,3.871])B(x-.044,y-.338,.18,x+.045,y+.336,.521,iron);
    B(2.106,y-.321,.488,4.193,y+.324,.661,leather);
  }
  B(10.092,6.035,.186,14.654,6.944,1.211,oak);
  for(let u=10.139;u<14.622;u+=.096)B(u-.017,5.964,.224,u+.017,6.056,1.198,ash);
  B(9.993,5.924,1.201,14.739,7.041,1.283,terrazzo);
  for(const x of [10.914,13.862]){
    pole(x,6.457,1.281,1.593,.029,tin,7);
    B(x-.226,6.351,1.392,x+.232,6.499,1.707,iron);
  }
  eastWindow();
  lowTable(2.326,1.419,2.062,.877);
  // The clear double doors are held separate from the fixed shop pane.
  B(11.928,3.995,.175,13.137,4.832,.297,slate);
  B(12.031,4.094,.294,13.016,4.743,.976,cast);
  B(11.982,4.032,.974,13.078,4.797,1.027,ash);
  for(const [x,y,h,m] of [[12.278,4.242,.382,linen],[12.81,4.566,.734,umber]]){
    pole(x,y,1.025,1.025+h,.116,m,8);
    pole(x,y,1.018+h,1.062+h,.146,brass,8);
  }
  // Short louvered return north of the 375 fitting rooms.
  for(let j=0;j<13;j++){
    const y=3.094+j*.149;
    B(4.947,y,.178,5.111,y+.042,2.922,j%2?oak:umber);
  }
  B(4.931,3.086,2.913,5.142,4.964,2.976,ash);
  wallCase(8.813,10.489,4.138,.701,2.931);
  rack(4.278,2.331,.178,1.617,[linen,ash,leather,denim,wine,spruce,lichen],
    ['shirt','coat','coat','jeans','crop','shirt','shirt']);
  for(const x of [3.47,5.086]){
    pole(x,2.331,.178,.367,.057,iron,7);
    rod(v(x,2.331,1.583),v(x+(x<4?.242:-.242),2.331,1.856),.016,brass,5);
  }
  vacantShell(w);
}
