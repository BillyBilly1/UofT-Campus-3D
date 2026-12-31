// Maindale Mall and the stepped east return beside Jean Lumb Lane.
// City 2025 polygons 141354/358 and two residual sections of 141360.
// TTC 505 street film 164, 248–262 s. The actual signs and long rows
// are visible from Dundas. No source establishes private room layouts.
import {ShapeUtils,Vector2} from 'three';
import {block} from '../../../engine/geometry/context.js';
import {M,v,B,pole,rod,quad,section,lamp,letters,panel,roundel,iron,zinc,tin,cream,
  glass,windowGlass,daylight,roofPanel} from '../spadina-south/kit.js';
import {brick,concrete} from '../buildings/china-blocks.js';
import {pit,bottom,landing,slope,outerStair} from './lumb-level.js';
const rust=brick(0x864439),rose=brick(0x743834),chalk=concrete(0xb6a799),grout=concrete(0x716359),
  ash=concrete(0xbcb6b1), clay=new M(0xa39384,.31),gray=new M(0x625a50,.273),
  sill=new M(0x3d3837,.391),merlot=new M(0x691522,.29),garnet=new M(0x821c2d,.241),
  copper=new M(0x8d6d37,.293),gold=new M(0xe5c882,.251),legend=new M(0x392719,.27),
  chart=new M(0xf3eee0,.153),scarlet=new M(0xd4ac8d,.289),wine=new M(0x48121d,.343),
  black=new M(0x262327,.233),warm=new M(0xffde99,1.24),biscuit=new M(0xe1d8c7,.341),
  navy=new M(0x1c273c,.27),blind=new M(0x312b30,.31),brown=new M(0x61422e,.27),
  cerise=new M(0xac1623,.235),tar=new M(0x635f5b,.261),creamLight=new M(0xfdeacd,.737);
const sides=[-1,1];
const high=13.351,top=13.806;
const back=[[205.798,-21.08],[218.05,-20.804],[218.109,-24.723],[222.709,-24.679],
  [222.951,-27.292],[228.704,-27.34],[228.932,-65.729],[228.25,-65.732],[206.157,-65.128]];
const lift=[[218.05,-20.804],[218.033,-18.757],[219.283,-17.441],[221.432,-17.356],
  [222.722,-18.75],[222.934,-19.476],[222.709,-24.679],[218.109,-24.723]];
function plate(ring,z,m,down=false){
  const q=ring.map(([x,y])=>new Vector2(x,y));
  for(let [a,b,c] of ShapeUtils.triangulateShape(q,[])){
    const p=i=>v(q[i].x,q[i].y,z);
    if(down)[b,c]=[c,b];
    quad(p(a),p(b),p(c),p(c),m);
  }
}
function between(ring,i,fn){
  const a=ring[(i+1)%ring.length],b=ring[i];
  section(v(...a),v(...b),fn);
}
function hand(a,b,r=.023,m=tin){rod(v(...a),v(...b),r,m,10);}
function rampRail(l,r,y,Z,stop){
  const n=Math.ceil((r-l)/1.208);
  for(let j=0;j<=n;j++){
    const x=l+(r-l)*j/n,z=Z(x);
    pole(x,y,z-.136,z+.978,.024,tin);
    pole(x,y,z-.012,z+.031,.059,zinc);
  }
  for(const h of [.126,.621,.976]){
    hand([l,y,Z(l)+h],[r,y,Z(r)+h],h===.976?.033:.021);
    if(stop&&h>.14){
      hand([l-.151,y,Z(l)+h],[l,y,Z(l)+h],.024);
      hand([l-.151,y,Z(l)+h],[l-.151,y,Z(l)+h-.167],.024);
    }
  }
}

function flights(){
  const [l,b,r,t]=pit;
  B(l-.057,b-.11,bottom-.291,r+.069,t+.037,bottom,ash);
  const run=.318,dz=(.145-bottom)/12;
  for(let j=0;j<12;j++){
    const x=l+j*run,z=.145-(j+1)*dz;
    if(j<11)B(x,b,bottom-.029,x+run,t,z,grout);
    B(x+.268,b+.058,z-.021,x+.317,t-.06,z+.006,zinc);
    B(x+.215,b+.058,z,x+.238,t-.06,z+.005,sill);
  }
  B(l-.094,b,bottom-.036,l,t,.137,grout);
  // Raked storefront. Stop the previous kerb at the basement reveal.
  B(l-.004,b-.087,bottom-.083,211.496,b,.176,clay);
  B(211.441,b-.296,bottom-.063,r+.153,b,bottom,ash);
  B(l-.076,t,bottom-.125,r+.047,t+.143,.148,grout);
  // Retaining wall runs past the pavement cut with a single top cap.
  B(r,b-.193,bottom-.053,r+.169,t+.172,landing-.058,ash);
  B(r-.009,b-.052,landing-.061,r+.195,t+.177,landing,sill);
  for(const y of [b+.052,t-.073]){
    const end=y<b+.1?211.507:l+3.805;
    rampRail(l+.018,end,y,x=>.145-(x-l)*dz/run,false);
    if(y>b+.1)rampRail(end,r-.079,y,()=>bottom,false);
    else for(const h of [.621,.976]){
      const z=.145-(end-l)*dz/run+h;
      hand([end,y,z],[end,y-.105,z],.026);
    }
  }
  for(let i=0;i<4;i++)B(212.055+i*.193,-19.946,bottom+.002,212.077+i*.193,-18.605,bottom+.009,iron);
  B(207.724,-20.982,.144,207.852,-19.157,.677,grout);
  B(205.866,-21.029,.142,207.738,-19.246,.607,ash);
  // Twin grey rectangular guard panels, with open top and bottom.
  // The rail sign is visible in the street film but its print is not.
  for(const z of [.663,1.045,1.529])B(205.847,-19.331,z,207.763,-19.224,z+.091,zinc);
  for(const x of [205.91,206.825,207.696]){
    B(x-.064,-19.352,.56,x+.065,-19.221,1.62,zinc);
    B(x-.073,-19.359,1.616,x+.073,-19.213,1.647,tin);
    for(const h of [.707,1.091,1.57])hand([x,-19.204,h],[x,-19.226,h],.017,iron);
  }
  B(208.07,-17.496,.565,209.235,-17.459,.993,chart);
  for(const z of [.572,.943])B(208.084,-17.454,z,209.223,-17.449,z+.037,garnet);
  for(let i=0;i<7;i++){
    const x=208.12+i*.151;
    B(x,-17.453,.761,x+.083,-17.445,.899,merlot);
    B(x,-17.453,.625,x+.121,-17.445,.682,gray);
  }
  for(const x of [208.115,209.184]){
    const high=.145-(x-l)*dz/run+.976;
    for(const z of [.619,.966])hand([x,-17.455,z],[x,-17.611,z],.012,zinc);
    pole(x,-17.599,Math.min(.602,high-.034),Math.max(.987,high+.036),.016,zinc,7);
  }

  // Upper accessible approach. It runs parallel to the street and
  // terminates on the same landing as the eastern stair.
  const low=-17.36,front=-16.143,x0=209.284,x1=outerStair[0];
  for(let i=0;i<9;i++){
    const a=x0+i*(x1-x0)/9,c=x0+(i+1)*(x1-x0)/9;
    const p=(x,y)=>v(x,y,slope(x));
    quad(p(a,low),p(c,low),p(c,front),p(a,front),ash);
    for(const y of [low,front]){
      const u=y===low?a:c,w=y===low?c:a;
      quad(v(u,y,.071),v(w,y,.071),p(w,y),p(u,y),chalk);
    }
    if(i)B(a-.013,low,slope(a)-.011,a+.014,front,slope(a)+.006,i%2?grout:gray);
  }
  for(const y of [low,front])rampRail(x0,x1-.064,y,slope,true);
  B(r+.132,-20.975,.025,x1,-17.36,landing-.038,ash);
  B(r+.195,-20.975,landing-.048,x1,-17.36,landing,ash);
  B(x1,-20.985,.024,218.025,-16.072,landing,ash);
  B(r+.182,-17.401,landing-.023,216.815,-17.356,landing+.012,grout);
  rampRail(213.135,216.64,-17.428,()=>landing,false);
  for(const y of [-18.336,-19.536])B(213.101,y-.016,landing-.023,217.986,y+.013,landing+.006,grout);
  const [u,vv,first,,n,d,base,rise]=outerStair;
  for(let j=0;j<n;j++){
    const y=first-j*d,z=base+(j+1)*rise;
    B(u,y-d,.033,vv,y,z,chalk);
    B(u+.026,y-.074,z-.021,vv-.033,y+.006,z+.009,sill);
  }
  for(const x of [u,vv]){
    for(const j of [0,2,4])pole(x,first-j*d-.119,base+j*rise,base+j*rise+1.114,.029,tin);
    for(const h of [.611,.973])hand([x,first-.079,.299+h],[x,first-1.423,landing+h],.031);
  }
  for(const y of [-17.352,-16.143])block(x0-.151,y-.033,x1-.049,y+.033);
  block(l-.042,b+.025,211.521,b+.083);
  block(l-.042,t-.1,r-.034,t-.042);
  for(const x of [u,vv])block(x-.03,first-1.44,x+.032,first-.048);
  block(213.029,b,213.116,t+.121);
  block(207.684,b,207.888,-19.12);
  block(205.828,-21.005,207.795,-19.216);
  block(213.047,-17.476,216.664,-17.364);
}


function mark(x,y,z,R){
  roundel(x,y,z,R,copper,36);
  roundel(x,y-.005,z,R*.916,gold,36);
  for(const s of sides){
    const p=a=>[x+s*R*.547*Math.sin(a),y-.023,z+s*R*.752*Math.cos(a)];
    for(let j=0;j<11;j++)hand(p(-1.201+j*.27),p(-1.201+(j+1)*.27),R*.061,legend);
    roundel(x+R*.27*s,y-.033,z-.147*R*s,R*.134,legend,12);
  }
}
function lamb(x,y,z,r){
  roundel(x,y,z,r,chart,20,1.196*r);
  roundel(x+r*.993,y-.009,z+.351*r,.631*r,chart,15);
  roundel(x+r*1.155,y-.017,z+.452*r,.094*r,black,8);
  for(const q of [-.791,-.489,.516,.872]){
    hand([x+q*r,y-.012,z-.343*r],[x+q*r,y-.012,z-r*1.337],r*.095,chart);
  }
  for(const h of [0,.408,.81]){
    roundel(x+r*(.765+h*.656),y-.005,z+r*(1.052-h*.285),.234*r,chart,10);
  }
}
function screen(a,b,y,z,t,n,entry,shadow){
  const s=(b-a)/n;
  B(a,y+.18,z-.026,b,y+2.919,z+.058,gray);
  B(a,y+2.874,z,b,y+2.934,t,shadow);
  B(a,y+.007,t-.043,b,y+2.945,t+.054,clay);
  for(let i=0;i<n;i++){
    const l=a+s*i,r=l+s,door=entry.includes(i);
    const d=y+(door?.162:.036);
    panel(l+.021,r-.015,d,z+.095,t-.014,door?glass:windowGlass);
    B(l-.025,d-.042,z,l+.024,d+.065,t,black);
    if(door){
      B(l-.039,d-.185,z,l+.027,d+.087,t,iron);
      const q=l+(i===entry[0]?.875:.125)*s;
      pole(q,d-.09,z+.771,z+1.419,.018,tin,8);
      for(const h of [.825,1.358])hand([q,d,z+h],[q,d-.093,z+h],.017,tin);
      B(l,d-.025,z+2.016,r,d+.034,z+2.094,iron);
      for(let j=0;j<6;j++)B(l+.114+.119*j,d-.016,z+1.137,l+.159+.119*j,d-.007,z+1.176,biscuit);
    }else{
      B(l+.072,d+.096,z+.317,r-.048,d+.119,z+1.027,shadow);
      for(let j=0;j<4;j++){
        const x=l+.144+(r-l-.199)*j/4;
        B(x-.031,d+.069,z+.587,x+.071,d+.091,z+.875+j%2*.076,j%3?copper:scarlet);
      }
      B(l+.091,d+.457,z+.038,r-.146,d+.982,z+.699,brown);
      B(l+.068,d+.435,z+.697,r-.122,d+1.024,z+.751,biscuit);
    }
    B(l,d-.062,z,r,d+.068,z+.144,sill);
    B(l,d-.068,t-.077,r,d+.128,t,black);
    B(l+.093,y+.822,t-.106,r-.121,y+1.109,t-.026,creamLight);
  }
  B(b-.03,y-.012,z,b+.033,y+.231,t,black);
}

// #164 at 259 s. A green printed strip hangs below the black Happy
// Lamb sign. Its left half is type, with food imagery clustered to
// the right. Individual dishes and illegible prices are not identified.
function lambBanner(){
  const fern=new M(0x397568,.164),jade=new M(0x85ac90,.19),
    mint=new M(0xb3d4a9,.17),broth=new M(0x914638,.24);
  B(.795,-.271,2.848,4.965,-.163,3.442,fern);
  for(const h of [2.85,3.428])B(.778,-.288,h,4.987,-.236,h+.022,tin);
  for(const x of [.858,2.882,4.893])B(x,-.252,3.442,x+.026,-.176,3.511,iron);
  panel(.856,2.118,-.279,2.901,3.404,jade);
  for(const [i,w] of [.874,1.056,.743,1.093].entries()){
    const z=3.327-i*.105;
    panel(.926,.926+w,-.282,z-.046,z,i===0?chart:fern);
    panel(.927,.927+w*.64,-.283,z-.075,z-.063,chart);
  }
  // Small muted shapes preserve the colour breaks in the awning art.
  roundel(2.604,-.284,3.141,.239,cream,24,.402);
  roundel(2.604,-.288,3.142,.189,broth,24,.361);
  for(let j=0;j<7;j++){
    const a=(j-3)*.376,x=2.604+.248*Math.sin(a);
    roundel(x,-.296,3.139+.082*Math.cos(a),.043,j%2?biscuit:gold,9,.048);
  }
  for(const [x,z,r,col] of [[3.382,3.081,.18,mint],[3.318,3.292,.086,scarlet],
    [3.918,3.121,.214,cream],[4.38,3.215,.177,broth],[4.616,3.061,.131,jade]]){
    roundel(x,-.283,z,r,chart,16,r*1.489);
    roundel(x,-.29,z,r*.827,col,16,r*1.306);
    for(let j=-2;j<=2;j++){
      const h=z+j*r*.311,k=r*(1.011-Math.abs(j)*.157);
      panel(x-k,x+k,-.295,h-.012,h+.008,j%2?scarlet:cream);
    }
  }
}
function streetFront(w){
  // x increases towards the lane. The storefronts sit at different
  // elevations under a single horizontal bank of upper windows.
  B(.074,.061,3.381,w-.121,4.567,5.38,clay);
  B(.094,.197,5.223,w-.066,4.543,5.481,gray);
  B(.012,.181,7.483,w-.046,4.843,9.147,rust);
  B(0,.154,11.946,w,4.682,high-.081,rust);
  B(.018,3.694,5.369,w-.036,4.671,12.215,blind);
  for(const x of [.065,5.335,11.794]){
    B(x,-.116,x===5.335?.886:bottom-.064,x+.317,4.603,5.418,grout);
    for(let j=0;j<12;j++){
      const z=.234+.426*j;
      if(x!==5.335||z>.894)B(x-.032,-.154,z,x+.334,-.104,z+.417,clay);
    }
  }
  for(const [l,r,y,z,t,n,doors,col] of [
    [.351,5.171,.098,landing,3.396,5,[2,3],wine],
    [5.685,7.067,.024,.927,3.395,2,[],brown],
    [7.094,10.086,.027,.856,3.395,3,[],merlot],
    [10.116,11.759,.11,.834,3.402,2,[],brown]]){
    screen(l,r,y,z,t,n,doors,col);
  }
  // The sill is visible from Dundas. The split behind the ramp is
  // reconstructed from the landing width and remains to be verified.
  B(4.704,.069,bottom-.071,5.097,3.335,.902,grout);
  B(6.467,.071,bottom-.064,6.845,3.39,.846,grout);
  screen(5.083,6.472,.034,bottom,.819,2,[0,1],brown);
  B(5.025,-.079,.787,6.583,.453,.928,sill);
  B(6.485,.005,bottom-.069,11.816,.203,.846,clay);
  B(6.613,-.022,.157,11.798,.017,.824,chalk);
  B(6.623,-.064,.818,11.806,.094,.872,gray);
  B(10.776,-.105,.339,11.018,-.019,.617,zinc);
  panel(10.804,10.986,-.108,.372,.583,sill);
  for(const h of [.437,.518])B(10.815,-.131,h,10.971,-.107,h+.019,iron);
  // Two warm fixtures and an opaque interior baffle below the canopy.
  B(5.119,.524,.703,6.421,.697,.774,creamLight);
  lamp(5.783,.252,.698,1.925,.783,0xffdfbd);
  B(5.238,1.458,bottom+.051,6.356,1.616,bottom+.171,clay);
  B(5.201,1.601,bottom+.042,6.397,2.762,bottom+.271,gray);
  for(const [z,t,n,s] of [[5.456,7.514,11,.015],[9.167,11.973,9,.47]]){
    const a=.443,b=w-.556,d=(b-a)/n;
    B(a-.13,-.112,z-.117,b+.154,.366,z+.124,sill);
    B(a-.13,-.107,t-.142,b+.154,.407,t+.061,sill);
    for(let i=0;i<n;i++){
      const x=a+i*d;
      const p=(u,k)=>v(u,.069+s*(k-z)/(t-z),k);
      quad(p(x,z+.089),p(x+d,z+.089),p(x+d,t-.073),p(x,t-.073),windowGlass);
      rod(p(x,z),p(x,t),.037,iron,6);
      rod(p(x,z+.806),p(x+d,z+.806),.023,iron,6);
      if(i%3===1)B(x+.074,.904,z+.042,x+d-.107,.928,t-.246,blind);
    }
    rod(v(b,.069,z),v(b,.069+s,t),.037,iron,6);
    for(const u of [0,b+.086])B(u,.025,z,u+.431,3.749,t,rust);
  }
  // Happy Lamb and Zao use separate sign boxes, underneath the large
  // yellow Dim Sum King nameboard and set-back upper glazing.
  B(.38,-.312,3.463,5.123,.064,5.118,black);
  lamb(1.045,-.335,4.349,.287);
  letters('快乐小羊',3.166,-.348,4.596,3.06,.561,chart,1,.053);
  letters('Happy Lamb Hot Pot',3.186,-.349,3.955,3.164,.238,chart,1,.024);
  lambBanner();
  B(5.558,-.316,3.438,11.716,.067,5.126,gray);
  B(5.602,-.361,3.479,11.674,-.314,5.096,chart);
  roundel(6.445,-.377,4.271,.66,garnet,36);
  roundel(6.445,-.384,4.271,.598,chart,36);
  letters('卤',6.445,-.395,4.27,.826,.97,garnet,1,.027);
  for(const [i,c] of [...'烤江湖'].entries())letters(c,7.977+1.262*i,-.391,4.456,.879,.724,navy,1,.027);
  letters('ZAO BAR AND GRILL',9.194,-.381,3.832,2.993,.137,navy);
  B(7.037,-.562,2.723,11.778,-.067,3.457,merlot);
  for(const z of [2.702,3.442])B(7.003,-.596,z,11.806,-.012,z+.036,copper);
  letters('三五好友  燒烤配酒',9.379,-.593,3.071,3.674,.264,scarlet,0,.009);
  // The pavement under the two Happy Lamb lights is the high landing.
  // Seat both fittings against the lower rail of the green sign.
  for(const j of [1.276,3.896]){
    pole(j,-.194,2.764,2.833,.071,daylight,12);
    pole(j,-.194,2.821,2.866,.083,iron,12);
  }
  for(const j of [7.301,9.537,11.309])pole(j,-.194,2.658,2.733,.071,daylight,12);
  lamp(2.441,-.379,2.721,4.883,4.761,0xffe7bd);
  lamp(9.687,-.494,2.633,4.16,4.215,0xffd5b2);
  B(1.069,-.359,7.65,10.597,.014,9.168,legend);
  B(1.117,-.411,7.714,10.549,-.354,9.117,gold);
  mark(1.91,-.431,8.416,.569);
  letters('翠濠庭海鮮酒家',6.503,-.455,8.682,6.718,.498,legend,0,.022);
  letters('Dim Sum King',4.544,-.454,8.137,3.634,.31,legend,0,.018);
  letters('SEAFOOD RESTAURANT',8.397,-.456,8.188,3.395,.185,legend,0,.009);
  letters('ALL DAY DIM SUM',8.421,-.457,7.921,3.072,.154,legend,0,.009);
  B(.327,-.172,12.314,7.854,.211,13.677,rust);
  lamb(1.077,-.233,12.973,.326);
  letters('快乐小羊',3.772,-.229,13.144,3.967,.411,chart,1,.059);
  letters('Happy Lamb Hot Pot',3.781,-.233,12.642,4.022,.231,chart,1,.036);
}


function vents(x,y,r,t,h,z=high){
  const w=r-x,d=t-y;
  B(x,y,z-.026,r,t,z+.17,sill);
  B(x+.093,y+.092,z+.156,r-.095,t-.085,h-.086,zinc);
  B(x+.032,y+.022,h-.101,r-.03,t-.024,h,tin);
  const n=Math.max(1,Math.floor((h-z-.35)/.081));
  for(let j=0;j<n;j++){
    const u=z+.21+j*.081;
    B(x+.181,y+.045,u,r-.188,y+.097,u+.039,iron);
  }
  if(w>1.423&&d>1.48){
    const q=Math.max(1,Math.floor(w/1.42)),rad=Math.min(w/q,d)*.36;
    for(let i=0;i<q;i++){
      const u=x+(i+.5)*w/q,v0=(y+t)/2;
      pole(u,v0,h-.013,h+.062,rad,gray,18);
      pole(u,v0,h+.061,h+.077,rad-.045,iron,18);
      for(let j=-4;j<=4;j++){
        const a=rad*j/5,w0=Math.sqrt(rad*rad-a*a);
        B(u+a-.011,v0-w0,h+.076,u+a+.011,v0+w0,h+.101,tin);
      }
    }
  }
}
function service(w,lane){
  B(.017,0,.011,w-.02,.165,high-.042,rust);
  for(const [z,t,m] of [[.047,.643,grout],[4.559,4.634,rose],[9.108,9.228,rose],[high-.176,high+.012,rose]]){
    B(.014,-.032,z,w-.017,.053,t,m);
  }
  const doors=lane?[9.58,27.177]:[1.729,13.218,17.495];
  for(const [i,x] of doors.entries()){
    const d=lane?1.019:i===1?2.898:1.316,z=.158;
    B(x-.091,-.104,z,x+d+.081,.018,z+2.55,gray);
    B(x,-.119,z,x+d,-.092,z+2.471,i%2?sill:grout);
    if(d>2){
      for(let j=0;j<18;j++)B(x+.018,-.131,z+.146+j*.127,x+d-.032,-.118,z+.182+j*.127,zinc);
    }else{
      B(x+.079,-.177,z+.995,x+.346,-.114,z+1.036,tin);
      for(const h of [.285,2.096])pole(x+d-.038,-.124,h,h+.162,.024,zinc);
      B(x+.125,-.127,z+1.333,x+d-.148,-.11,z+1.937,black);
    }
    B(x-.214,-.553,z+2.556,x+d+.233,.076,z+2.649,sill);
    B(x+.197,-.181,z+2.501,x+.681,-.086,z+2.558,creamLight);
  }
  for(const x of lane?[3.009,17.371,35.013,42.992]:[.614,9.762,21.452]){
    pole(x,-.088,.372,high+.059,.062,zinc);
    hand([x,-.088,.403],[x,-.222,.246],.059,zinc);
    for(let h=.662;h<high;h+=2.576)B(x-.116,-.167,h,x+.116,.008,h+.053,iron);
  }
  for(const [x,z,n] of lane?[[5.191,2.737,9],[14.416,7.013,11],[33.22,3.171,16],[38.625,3.342,12]]:
       [[6.319,2.854,13],[15.615,6.917,10],[18.717,10.865,11]]){
    B(x,-.065,z,x+1.193,.01,z+n*.064+.125,iron);
    for(let i=0;i<n;i++)B(x+.041,-.113,z+.056+i*.064,x+1.132,-.062,z+.085+i*.064,tin);
  }
  if(lane){
    for(const z of [4.011,4.128,4.559])hand([.128,-.059,z],[w-.342,-.059,z],.024,sill);
    for(const x of [8.616,17.016,34.654]){
      B(x-.437,-.176,1.303,x+.451,.018,2.209,zinc);
      B(x-.391,-.203,1.337,x+.408,-.175,2.159,sill);
      for(const s of sides)pole(x+s*.268,-.063,2.201,4.568,.019,tin);
    }
  }
}
function directory(){
  plate(lift,12.032,sill);
  for(let i=0;i<lift.length;i++)between(lift,i,w=>{
    B(0,.007,.023,w,.292,12.011,i===2?black:rose);
    B(0,-.029,11.902,w,.318,12.076,sill);
    if(i===2){
      for(let j=0;j<7;j++)B(.025+j*.3,-.027,7.322,.039+j*.3,.014,11.866,sill);
      for(const z of [2.451,2.76,8.45])B(.051,-.101,z,w-.038,.031,z+.081,iron);
    }
  });
  // Full-width panel rack on brackets in front of the chamfered tower.
  section(v(222.892,-17.211),v(218.11,-17.373),w=>{
    for(const x of [.132,w-.143])B(x-.054,.104,2.412,x+.068,1.583,8.321,iron);
    B(0,0,2.181,w,.172,8.572,sill);
    const sign=(b,t,m)=>B(.061,-.037,b,w-.06,.028,t,m);
    sign(7.289,8.426,black);
    lamb(.605,-.068,7.89,.226);
    letters('快乐小羊',2.796,-.081,8.087,2.673,.37,chart,1,.019);
    letters('Happy Lamb Hot Pot',2.841,-.076,7.593,2.834,.191,chart);
    sign(6.398,7.221,biscuit);
    letters('北美大型傢俬展',2.396,-.065,6.938,4.166,.293,garnet,1,.017);
    letters('BEST CANADA FURNITURE CENTRE',2.373,-.061,6.595,4.192,.149,navy);
    sign(5.517,6.352,gold);
    letters('翠濠庭海鮮酒家',2.346,-.063,6.044,3.839,.289,legend);
    letters('Dim Sum King',2.396,-.063,5.723,2.609,.153,legend);
    sign(4.238,5.472,chart);
    letters('CHAMPIONS',2.366,-.086,4.729,4.141,.462,garnet,1,.039);
    const p=x=>v(x,-.084,4.995+.33*Math.sin((x-.78)*Math.PI/3.275));
    for(let j=0;j<20;j++)rod(p(.781+j*.162),p(.785+(j+1)*.162),.032,navy,6);
    sign(3.216,4.171,merlot);
    sign(2.241,3.155,navy);
    letters('OFF TRACK BETTING',2.335,-.092,4.408,3.517,.147,gray);
    // Camera 164 at 266 s resolves the two lower panels.
    letters('恒興海味',1.381,-.084,3.908,2.237,.26,cream);
    B(.071,-.079,3.195,4.719,-.048,3.676,chart);
    letters('保康國藥材行',2.441,-.091,3.43,3.981,.26,garnet);
    letters('Blue Sky Health Center',2.966,-.082,2.887,3.108,.176,chart);
    for(const a of [2.415,2.59])B(1.507,-.072,a,4.361,-.047,a+.049,cream);
    B(.219,-.078,2.363,1.255,-.044,3.051,scarlet);
    for(const x of [.427,.743,.918])roundel(x,-.091,2.776,.185,garnet,14);
    B(2.838,-.088,8.447,3.496,.148,11.974,gold);
    for(const [i,c] of [...'全日供應點心'].entries())
      letters(c,3.165,-.114,11.646-i*.526,.401,.422,legend,1,.017);
  });
  section(v(219.417,-17.285),v(218.278,-18.632),w=>{
    B(.078,-.096,6.089,.987,.108,10.585,gold);
    for(const [i,c] of [...'翠濠庭'].entries())letters(c,.543,-.132,10.018-i*.736,.531,.542,legend,1,.026);
    for(const [i,c] of [...'Dim Sum King'].entries())if(c!==' ')letters(c,.59,-.147,7.912-i*.138,.176,.126,legend);
    B(.101,-.098,10.696,1.378,.123,11.903,gold);
    mark(.733,-.123,11.285,.494);
  });
}
function shell(){
  plate(back,high,tar);
  for(let i=0;i<back.length;i++)between(back,i,w=>{
    B(0,.006,high-.134,w,.217,top-.073,rust);
    B(-.012,-.043,top-.086,w+.012,.273,top,tin);
    if(i===0)streetFront(w);
    else if(i>=7)service(w,i===8);
    else B(0,.019,.021,w,.128,high-.049,rose);
  });
  // Main roof returns show long units and ducts on both sides of the
  // large centre rectangle, plus the smaller blocks along the rear.
  for(const box of [[207.91,-27.19,211.64,-25.337,14.023],[215.484,-36.522,219.619,-32.128,15.16],
    [224.313,-34.851,227.812,-32.117,14.728],[221.034,-46.748,225.201,-36.523,14.618],
    [206.972,-49.033,211.771,-46.391,14.983],[220.336,-49.581,224.324,-47.576,15.086],
    [222.135,-55.291,226.123,-51.417,16.136],[209.735,-60.329,212.302,-57.522,14.644],
    [218.625,-65.115,221.232,-62.419,14.051]])vents(...box);
  for(const [l,b,r,t,z] of [[209.237,-46.51,209.928,-27.108,13.763],[216.579,-50.081,217.149,-36.441,13.949],
    [217.097,-50.121,225.519,-49.621,13.886],[224.818,-51.559,225.432,-49.976,13.84]]){
    B(l,b,high+.031,r,t,z,zinc);
    const n=Math.max(2,Math.ceil(Math.max(r-l,t-b)/1.076));
    for(let j=1;j<n;j++){
      const x=l+(r-l)*j/n,y=b+(t-b)*j/n;
      if(r-l>t-b)B(x-.026,b-.027,high-.005,x+.035,t+.027,z+.031,tin);
      else B(l-.028,y-.031,high-.01,r+.028,y+.03,z+.031,tin);
    }
  }
  // The side walls follow the small bearing shift. Stepped rectangles
  // are used only by the street-level collision grid.
  for(let j=0;j<18;j++){
    const y=-21.034-2.453*j;
    block(205.794+.359*j/18,y-2.456,218.054,y);
  }
  block(218.077,-65.549,222.718,-24.692);
  block(222.719,-65.621,228.732,-27.324);
  block(218.071,-24.723,222.753,-18.659);
  block(219.227,-18.784,221.517,-17.346);
  block(218.113,-18.794,222.921,-17.244);
  block(213.033,-21.135,218.042,-20.827);
  // Keep the cheek of the stair and the recessed lower door apart.
  // Its centre stile sits at y=-20.945. The east end of the angled
  // frame stands 15 mm farther forward than the meeting stile.
  block(207.879,-21.149,211.521,-20.724);
  block(211.521,-21.149,212.921,-20.941);
  block(212.921,-21.149,213.054,-20.928);
}
export function maindale(){
  shell();
  directory();
  clinic();
  flights();
}


function clinic(){
  // Commercial passage between the mall and the projecting MIYA sign.
  // Preserve the two bends in the street wall. The rear portion is only
  // seven metres wide where the restaurant's service wing returns.
  const plot=[[222.934,-19.476],[228.807,-19.244],[228.905,-18.399],
    [229.401,-18.391],[234.76,-18.3],[235.7,-15.67],
    [235.85,-52.29],[235.94,-64.92],[228.932,-65.729],
    [228.704,-27.34],[222.951,-27.292],[222.709,-24.679]];
  const h=8.977;
  plate(plot,h,tar);
  for(let i=0;i<plot.length;i++)between(plot,i,w=>{
    B(0,.007,h-.125,w,.151,h+.117,i<5?iron:grout);
    if(i===0||i===3){
      const first=i===0;
      B(0,.015,4.347,w,.253,5.029,first?chalk:sill);
      B(0,.018,6.982,w,.259,h-.088,first?rust:chalk);
      for(const x of [.022,w-.244])B(x,.008,.076,x+.221,4.511,h-.084,first?grout:gray);
      B(.223,.097,.128,w-.201,5.261,.224,ash);
      B(.224,3.671,.211,w-.19,5.251,h-.227,blind);
      screen(.234,w-.24,first?.584:1.221,.216,3.182,5,first?[3,4]:[1,2],first?gray:navy);
      for(let j=0;j<4;j++){
        const a=.23+(w-.467)*j/4,b=a+(w-.467)/4;
        panel(a,b,.109,5.019,7.012,windowGlass);
        B(a-.031,.03,5.009,a+.032,.168,7.025,iron);
        B(a,.758,5.77,b,.779,6.986,first?blind:gray);
      }
      for(const z of [5.012,6.946])B(.179,.004,z,w-.174,.243,z+.086,iron);
      const navyBlue=new M(0x222847,.244);
      B(.142,-.21,3.037,w-.077,.421,4.512,black);
      B(.189,-.296,3.115,w-.109,-.208,4.427,first?navyBlue:biscuit);
      if(first){
        B(.235,-.331,3.179,1.241,-.295,4.349,scarlet);
        for(const u of [.508,.69,.931])roundel(u,-.342,3.663,.186,merlot,10);
        letters('Blue Sky Health Center',3.327,-.341,4.086,3.772,.265,chart,1,.019);
        for(const y of [3.373,3.56,3.741])B(1.536,-.326,y,4.898,-.31,y+.039,cream);
        for(let j=0;j<3;j++){
          const x=w-1.669+j*.552;
          B(x-.006,-.039,.113,x+.032,.044,2.767,iron);
          for(let k=0;k<9;k++){
            const z=.188+k*.251;
            for(const s of sides)hand([x,-.003,z+.139-s*.119],[x+.549,-.003,z+.139+s*.119],.009,iron);
          }
        }
        for(let j=0;j<11;j++){
          const p=k=>v(.913+.781*Math.cos(k*Math.PI/11),-.822,2.658+.417*Math.sin(k*Math.PI/11));
          const a=p(j),b=p(j+1);
          quad(a,a.add(v(0,.928,0)),b.add(v(0,.928,0)),b,j<3?merlot:navyBlue);
          quad(a,b,v(.913,-.82,2.658),v(.913,-.82,2.658),navyBlue);
        }
        roundel(.914,-.84,2.842,.169,merlot,16);
        lamp(2.84,-.098,2.881,3.721,4.78,0xffc9aa);
      }else{
        letters('Cloud Health',w*.53,-.339,3.956,w-1.23,.465,navyBlue,1,.033);
        B(.194,-.343,3.096,w-.095,-.311,3.619,navyBlue);
        letters('MEDICAL   PHARMACY',w*.54,-.378,3.359,w-1.081,.201,chart);
        for(const [x,z,r] of [[.542,3.99,.223],[.798,4.115,.167],[.749,3.924,.141]])
          roundel(x,-.351,z,r,navyBlue,16);
        B(.289,-.389,3.915,.967,-.358,3.961,chart);
        lamp(2.123,.112,3.004,4.36,5.11,0xfff2d9);
      }
    }else B(.002,.008,.017,w,.115,h-.029,i===4||i===5?chalk:rose);
  });
  // West corner of 419, surveyed on the same day as the receipts tower.
  section(v(231.127,-17.807),v(228.473,-17.862),w=>{
    for(const x of [.19,w-.17])B(x-.051,.212,2.116,x+.053,.831,6.62,iron);
    B(.012,-.11,2.072,w,.225,6.588,black);
    B(.092,-.148,5.035,w-.073,-.106,6.515,biscuit);
    letters('云顶',1.526,-.182,6.088,1.318,.39,black,1,.023);
    B(.175,-.165,5.335,2.396,-.131,5.408,copper);
    letters('MIYA',1.324,-.149,4.246,2.073,.486,chart,0,.017);
    letters('BEAUTY CLINIC',1.324,-.141,3.786,2.032,.202,chart,0,.012);
    B(.03,-.153,2.885,w-.041,-.117,3.293,biscuit);
    letters('FOR LEASE',1.32,-.177,3.073,1.951,.194,navy);
  });
  // Directory return with the X symbol and street number is east of
  // the Champions rack. The lower panel is separate from the glazing.
  section(v(223.961,-18.289),v(222.16,-17.985),w=>{
    B(0,-.142,.155,w,.231,6.013,iron);
    B(.138,-.178,1.047,w-.163,-.145,2.871,blind);
    B(.132,-.187,3.721,w-.139,-.15,4.977,gold);
    letters('X',w*.5,-.211,4.341,.918,.974,legend,1,.035);
    letters('421 DUNDAS ST. W.',w*.5,-.218,3.271,w-.13,.159,chart,1,.018);
  });
  block(222.866,-27.264,228.772,-19.317);
  block(228.768,-65.318,235.814,-18.363);
  block(222.297,-19.302,223.975,-18.072);
  block(228.557,-18.657,231.087,-17.782);
  vents(232.018,-36.628,234.829,-33.701,10.318,h);
  vents(229.986,-45.876,232.792,-43.151,10.504,h);
  vents(230.716,-62.739,232.683,-60.838,10.033,h);
}

