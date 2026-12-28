// ERA photographs from 2024, Toronto report 259851, figures 3–6.
// The uninterrupted office lights and chimney are in the setback above
// the shop heads. The more recent photo from Breadalbane shows Offset.
import { B,M,X,Y,Z,v,panel,quad,rod,span,plate,group,place,face,door,cream,zinc,
  grille,ash,brass,lead,lamp,iron,oak,emitter } from '../../axis-north/fabric.js';
import { label,enamel,ivory } from '../../yonge-mid/finishes.js';
import { sash,elevation,cooler,exhaust,roomLight,jamb,guard,handrail } from './assembly.js';
import { slats,studio } from './suites.js';
import { stool,cashier,pendant } from './bay-interiors.js';
import { steelDoor,services,conduit,roofMembrane,duct,rainPipe,lowerSash,light,glass,hopper,
  coal,red,back,shingles,brownstone,workshop,creamBrick } from './st-luke-craft.js';
import { point530 as P,parksideWidth as width,parksideDepth as depth,post530,corner530,steps530,lane145 } from './parkside-site.js';
const granite=new M(0x5a5e69,.0214),rim=new M(0x5d5e63,.359),charcoal=new M(0x202529,.396);
const recess=new M(0x34363f,.0214),bronze=new M(0x957d61,.424),black=new M(0x16181e,.314);
const teal=new M(0x516c77,-7),floor=new M(0x827d79,.0214),smoke=new M(0x343039,.37914);
const oakSeat=new M(0x724a37,.0218),warm=new M(0xedc292,1.121),ice=new M(0xbdd9e8,1.114);
const oakTop=new M(0xa08360,.0218),taupe=new M(0x655e55,.0214),brown=new M(0x482e32,.315);
const coalBrick=new M(0x503831,.0231),blueBrick=new M(0x585967,.0231);
const twin=sash([.5],zinc,[.731],[1,.04,.725]),band=sash([.333,.666],zinc,[.723],[0,.035,.718]);
const leaded=sash([.516],charcoal,[.319],[0,.34,.95]);
const zShop=3.693,zRoof=9.131,zBack=7.231;
function ribbon(fit,w,stations,base,head){
  let last=0;
  for(const [u,r,n]of stations){
    panel(last,u,0,zShop,zRoof,granite);
    panel(u,r,0,zShop,base,granite);
    panel(u,r,0,head,zRoof,granite);
    B(u-.06,-.041,base-.079,r+.06,.237,base+.021,rim);
    B(u-.047,-.034,head-.036,r+.049,.281,head+.069,recess);
    for(const x of [u,r])B(x-.047,-.034,base,x+.047,.182,head,recess);
    const dx=(r-u)/n;
    for(let j=0;j<n;j++){
      const x=u+j*dx;
      roomLight(fit,x,x+dx,base,head,{frame:n===1?twin:band,back:smoke,glass:teal,depth:2.77,
        set:.197,contents:j===0?slats:studio,trim:recess});
      if(j)B(x-.036,.073,base,x+.036,.305,head,zinc);
    }
    last=r;
  }
  panel(last,w,0,zShop,zRoof,granite);
  B(.009,-.046,zShop-.067,w,.117,zShop+.097,granite);
  B(.017,-.057,zShop+.068,w,.139,zShop+.101,rim);
  B(-.024,-.071,zRoof-.239,w+.039,.158,zRoof+.131,granite);
  B(-.032,-.103,zRoof+.112,w+.061,.195,zRoof+.201,lead);
  panel(0,w,-.017,zRoof-.253,zRoof-.224,recess);
}
function illuminated(txt,x,y,z,w,h){
  B(x-w*.43,y+.047,z+h*.463,x+w*.43,y+.093,z+h*.58,charcoal);
  label(txt,x,y+.033,z-.047,w,h,charcoal,.161);
  label(txt,x,y,z,w,h,warm,.161);
  for(const f of [-.302,.315]){
    rod(v(x+f*w,y+.066,z+.133),v(x+f*w,.012,z+.124),.029,lead,6);
  }
}
function east(w,fit){
  ribbon(fit,w,[[1.123,3.981,1],[5.045,12.747,3],[13.674,16.46,1]],5.703,7.453);
  B(2.03,-.148,7.909,2.615,.047,8.219,lead);
  B(2.046,-.172,7.894,2.571,-.034,8.102,ivory);
  for(const x of [6.017,7.324])grille(x,x+.939,-.109,4.217,4.657,rim);
  illuminated('OFFSET',3.653,-.241,4.121,3.171,.626);
  // The shopfront from nos. 534–536 has two shallow stone-framed
  // entrances. The old online tenant association predates the vacant bay.
  B(2.773,.015,.132,5.447,.254,zShop,granite);
  B(2.791,.141,.084,17.861,5.936,.249,floor);
  B(2.793,.214,zShop-.153,w,5.931,zShop,granite);
  B(3.417,-.059,2.727,3.573,.048,2.938,lead);
  B(3.437,-.11,2.681,3.556,-.031,2.788,ivory);
  for(const t of [5.477,6.824,8.138,9.459]){
    B(t-.037,-.044,.231,t+.037,.207,zShop,charcoal);
    if(t>8.2)break;
    panel(t,t+1.31,.157,.443,3.537,teal);
    panel(t,t+1.309,.187,2.986,3.481,smoke);
    B(t,.032,.146,t+1.31,.437,.468,granite);
    B(t,.071,2.895,t+1.308,.227,2.974,black);
  }
  B(9.461,.027,.123,11.013,.266,zShop,granite);
  B(11.013,.069,.129,11.768,.491,zShop,rim);
  B(11.771,.011,.137,12.546,.411,zShop,cream);
  B(14.403,.015,.14,15.219,.41,zShop,cream);
  B(17.173,.013,.141,w,.411,zShop,granite);
  panel(11.892,12.376,-.008,.516,3.327,taupe);
  for(const [a,b]of [[12.546,14.403],[15.219,17.173]]){
    const x=(a+b)/2;
    door(x,.337,.243,b-a-.124,2.319,zinc);
    panel(a,b,.239,2.587,zShop,light);
    B(a,.064,2.536,b,.284,2.669,zinc);
    panel(a+.023,.5*(x+b),.831,.247,2.546,cream);
    B(x-.448,.799,1.924,x+.452,.824,2.379,ash);
    label('RETAIL',x,.777,2.166,.766,.111,lead);
    label('FOR LEASE',x,.768,1.986,.714,.081,charcoal);
    for(const z of [1.682,1.497,1.312])panel(x-.309,x+.286,.78,z,z+.027,zinc);
    panel(a+.03,b-.03,4.827,.233,zShop,ash);
    for(const t of [a,b])jamb(t,4.893,.239,zShop,ash,t===a?1:-1);
  }
  B(11.056,.023,.206,11.77,.263,3.404,steelSheet);
  for(const x of [11.219,11.439,11.651])B(x-.008,.019,.22,x+.009,.121,3.379,rim);
  // The exterior support stays outside the recessed, operable leaf.
  const [x,d,r]=post530;
  rod(v(x,d,.131),v(x,d,zShop),r,granite,20);
  rod(v(x,d,.131),v(x,d,.337),r+.018,rim,20);
  rod(v(x,d,3.523),v(x,d,zShop+.035),r+.022,rim,20);
  B(.033,.036,zShop-.157,3.167,3.159,zShop,rim);
  B(1.414,1.181,zShop-.192,1.769,1.562,zShop-.147,ivory);
}
const steelSheet=new M(0xbcbab5,.361);
function portal(){
  const p=corner530.map(([x,y])=>P(x,y));
  plate(steps530,.239,floor);
  span(p[0],p[1],w=>{
    door(w*.477,.113,.277,1.864,2.451,charcoal);
    panel(0,w,.157,2.735,zShop,glass);
    B(0,-.012,2.653,w,.23,2.764,charcoal);
    B(0,-.034,2.894,w,.218,3.343,charcoal);
    label('530',w*.551,-.048,2.972,.773,.237,ivory);
    B(.493,-.089,.824,1.18,-.053,1.631,paper);
    panel(.627,1.042,-.097,.994,1.513,black);
    label('OPEN',.841,-.106,1.141,.366,.081,ice);
    for(const x of [0,w])B(x-.094,-.029,.142,x+.082,.247,zShop,charcoal);
  });
  for(let j=1;j<3;j++)span(p[j],p[j+1],w=>{
    panel(0,w,.096,.341,zShop,light);
    B(0,-.021,.178,w,.179,.372,granite);
    B(0,-.019,2.551,w,.161,2.647,black);
    for(const x of [0,w])B(x-.081,-.039,.236,x+.081,.193,zShop,charcoal);
    if(j===2)B(w*.484,-.028,.342,w*.524,.154,zShop,charcoal);
  });
}
const paper=new M(0xe9e4d9,.344);
function south(w,fit){
  const a=w-13.219;
  B(10.712,.057,.127,w-13.296,.312,zShop,blueBrick);
  B(.013,.074,.131,10.714,.271,zBack,coalBrick);
  B(10.747,.064,7.914,w-12.698,.243,zRoof,blueBrick);
  for(const u of [1.134,4.719,9.73,11.361,20.66,23.779])B(u,-.073,.154,u+.212,.169,u<10.7?zBack:zRoof,u<10.7?coalBrick:blueBrick);
  for(const z of [3.699,6.822])B(.134,-.086,z,10.937,.169,z+.142,coalBrick);
  B(10.763,-.066,zRoof-.214,a+.083,.147,zRoof+.149,granite);
  B(10.763,-.138,zRoof+.111,a+.087,.16,zRoof+.193,lead);
  // Old, now blank west run of masonry and the recessed side entrance.
  steelDoor(2.476,1.271,2.671,.242,charcoal);
  services(6.497,1.381);
  grille(7.357,9.465,-.079,1.32,2.976,lead);
  rainPipe(10.479,.561,zBack);
  const lo=11.391,hi=24.961;
  let last=lo;
  for(const [u,d]of [[12.688,2.262],[15.614,1.079],[17.514,1.121],[19.563,1.127],[22.634,2.412]]){
    const l=u-d/2,r=u+d/2;
    B(last,-.179,3.778,l,.046,7.898,blueBrick);
    B(l,-.181,3.771,r,.046,5.359,blueBrick);
    B(l,-.181,6.981,r,.046,7.909,blueBrick);
    lowerSash(fit,u,d,5.359,6.98,d>1.4?hopper:leaded,lead,slats,-.211);
    last=r;
  }
  B(last,-.182,3.771,hi,.041,7.904,blueBrick);
  B(lo,-.209,7.888,hi,.09,8.143,blueBrick);
  // A 6/8 Breadalbane address panel is visible across from The Fry.
  B(17.088,-.084,.136,19.826,.124,3.221,charcoal);
  steelDoor(18.341,1.173,2.712,.264,rim,true);
  B(17.446,-.225,2.729,19.546,-.031,3.173,rim);
  label('8',18.509,-.234,2.804,.356,.257,cream);
  B(a,.169,.142,w-2.79,4.93,.232,floor);
  B(a,.042,3.483,w-.031,4.811,zShop,steelSheet);
  B(a-.081,-.021,2.643,a+2.277,.398,3.582,recess);
  panel(a-.084,a+2.28,5.024,.218,zShop,smoke);
  for(let j=0;j<11;j++)B(a+.031,.337+j*.322,.249,a+2.209,.666+j*.322,.324+.152*j,rim);
  door(a+1.187,-.086,.271,1.93,2.443,charcoal);
  B(a-.087,-.417,2.714,a+2.337,.147,3.312,black);
  label('INBLACK',a+1.112,-.438,2.969,1.784,.226,ivory);
  label('ESCAPE ROOM',a+1.112,-.439,2.778,1.625,.101,ice);
  B(a+2.287,-.026,.119,a+3.209,.386,zShop,granite);
  for(const x of [a+3.207,a+4.929,a+6.617]){
    panel(x,x+1.71,.151,.436,zShop,teal);
    B(x,.027,.136,x+1.727,.187,.473,granite);
    B(x-.032,.033,.223,x+.034,.204,zShop,charcoal);
  }
  B(a+8.301,.024,.141,w-2.797,.289,zShop,granite);
  B(a+8.355,-.103,2.156,a+8.653,.092,2.451,steelSheet);
  // An eight-light band continues around the south corner.
  place(v(a,0,0),X,()=>{
    const shifted=(draw,x,...rest)=>fit(draw,x+a,...rest);
    ribbon(shifted,w-a,[[1.606,10.951,3]],5.697,7.453);
    illuminated('BAR',w-a-2.114,-.263,4.103,2.274,.686);
  });
  B(w-1.824,-.147,7.897,w-1.174,.056,8.221,zinc);
  B(w-1.762,-.163,7.875,w-1.211,-.077,8.011,lamp);
}
function bar(){
  // Sightlines through the corner and street windows meet the same
  // long bar. The low counter and racks are independent of the doors.
  B(2.618,2.831,.158,9.981,11.14,.244,floor);
  B(2.839,10.719,.216,10.415,10.912,3.721,brown);
  B(9.542,5.332,.221,9.79,10.843,3.72,smoke);
  B(4.168,7.432,.211,8.686,8.289,1.277,oakSeat);
  B(4.062,7.358,1.222,8.774,8.329,1.337,oakTop);
  B(4.153,7.334,1.17,8.667,7.38,1.198,warm);
  for(let x=4.267;x<8.628;x+=.18)B(x,7.411,.277,x+.024,7.461,1.157,brown);
  for(const x of [4.767,5.687,6.618,7.567,8.313])stool(x,6.941,.739,oakSeat);
  cashier(8.174,7.722,1.321);
  for(const z of [1.662,2.191,2.719]){
    B(3.757,10.147,z,8.993,10.737,z+.083,oakTop);
    B(3.946,10.127,z-.028,8.795,10.187,z+.022,warm);
    for(const [j,m]of [brown,enamel.green,bronze,ash,brown,enamel.pine,oakTop,brass,smoke,brown].entries()){
      const x=4.161+j*.459;
      rod(v(x,10.492,z+.079),v(x,10.493,z+.314),.079,m,7,.056);
      rod(v(x,10.492,z+.306),v(x,10.493,z+.411),.029,m,7);
      B(x-.044,10.407,z+.111,x+.043,10.439,z+.19,paper);
    }
  }
  for(const x of [4.909,6.508,8.13])pendant(x,7.814,3.491,2.489,bronze);
  for(const [x,y]of [[6.119,1.861],[8.354,1.984],[3.961,4.417],[1.688,6.388]]){
    rod(v(x,y,.244),v(x,y,1.367),.041,rim,7);
    rod(v(x,y,1.283),v(x,y,1.402),.458,oakTop,12);
    for(const s of [-1,1])stool(x+s*.707,y,.722,oakSeat);
    pendant(x,y,3.453,2.578,bronze);
  }
  emitter(v(5.404,3.721,2.614),6.328,.951,0xffc48c);
  emitter(v(7.196,7.684,2.914),4.224,.862,0xffc195);
}
function roofDeck(){
  const k=27.198,z=zRoof;
  const roofM=new M(0x635f5a,.0219),gravel=new M(0xa99d8c,.0214);
  const low=[P(0,depth),P(0,k),P(width,k),P(width,depth)];
  const upper=[P(0,k),P(0,0),P(width,0),P(width,k)];
  roofMembrane(low,zBack,gravel);
  roofMembrane(upper,z,roofM);
  span(P(width,k),P(0,k),w=>{
    B(0,.043,zBack,w,.239,z,blueBrick);
    B(0,-.039,z-.077,w,.306,z+.087,ash);
    grille(3.917,6.472,-.071,zBack+.363,z-.212,zinc);
  });
  // Equipment shadows and the light strip in ortho 41 delineate the
  // raised central bay and separate rear loading roof.
  const lightBay=[P(0,18.037),P(0,26.857),P(17.118,26.857),P(17.118,18.037)];
  plate(lightBay,z+.093,gravel);
  for(const [a,b]of [[1.27,19.02],[4.712,19.02],[7.318,19.02],[10.166,19.02],[13.47,19.02]]){
    const p=P(a,b),q=P(a,26.29);
    rod(v(...p,z+.084),v(...q,z+.084),.033,lead,4);
  }
  B(1551.975,-98.383,z-.227,1553.174,-97.232,z+2.766,granite);
  B(1551.914,-98.456,z+2.766,1553.226,-97.136,z+2.869,lead);
  B(1552.013,-98.379,z+2.868,1553.147,-97.391,z+2.89,black);
  for(const [x,y,w,d,h]of [[1547.17,-86.131,2.313,1.64,.798],
    [1546.892,-93.287,2.172,1.506,.962],[1536.721,-89.432,2.414,1.672,.912],
    [1517.023,-95.872,1.773,2.722,.881],[1521.994,-95.713,1.693,2.139,.863]]){
    cooler(x,y,x<1526?zBack:z,w,d,h,1);
  }
  for(const [x,y]of [[1531.25,-96.869],[1531.347,-88.249],[1543.344,-88.913],[1544.534,-96.299]])
    exhaust(x,y,z+.05,.206,.349);
  duct([[1546.968,-92.117],[1545.508,-92.117],[1545.508,-85.118],[1547.311,-85.118]],z+.138,.292,.283);
  conduit(1549.294,-92.502,1551.961,-92.502,z+.154);
  conduit(1551.961,-92.502,1551.961,-97.636,z+.152);
  B(1521.372,-90.476,zBack,1522.776,-84.247,zBack+.628,steelSheet);
  B(1521.31,-90.556,zBack+.57,1522.828,-84.159,zBack+.673,ash);
  exhaust(1522.078,-87.438,zBack+.666,.464,.226);
  B(1522.079,-90.166,zBack+.112,1524.283,-88.449,zBack+.761,iron);
  duct([[1522.5,-89.623],[1522.526,-93.759]],zBack+.075,.454,.313);
}
function loading(w,fit){
  B(0,.012,.132,w,.289,3.723,coalBrick);
  B(.417,-.044,.188,w-.314,.107,.556,paving);
  steelDoor(2.247,1.138,2.621,.272,lead,true);
  B(5.278,-.109,.145,9.439,.057,3.481,iron);
  B(5.42,-.119,.199,9.318,.081,3.216,steelSheet);
  for(let j=0;j<19;j++)panel(5.44,9.303,-.139,.331+j*.153,.368+j*.153,lead);
  B(5.103,-.586,3.479,9.623,.164,3.641,lead);
  B(5.734,-.386,3.431,9.007,-.314,3.498,lamp);
  for(const x of [5.171,9.539])rod(v(x,-.408,.151),v(x,-.408,1.227),.083,enamel.gold,8);
  grille(12.281,15.794,-.132,1.019,2.946,rim);
  services(11.587,1.242);
  steelDoor(w-1.3,1.074,2.488,.261,rim);
  let prev=0;
  for(const u of [2.333,6.182,8.817,13.914]){
    panel(prev,u-.814,0,3.723,zBack,coalBrick);
    panel(u-.814,u+.814,0,3.723,4.623,coalBrick);
    lowerSash(fit,u,1.628,4.624,6.14,workshop,ash,slats);
    panel(u-.814,u+.814,0,6.138,zBack,coalBrick);
    prev=u+.814;
  }
  panel(prev,w,0,3.723,zBack,coalBrick);
  for(const x of [.766,4.43,10.227,w-.422]){
    B(x-.131,-.078,.145,x+.148,.103,zBack+.09,coalBrick);
    B(x-.147,-.089,zBack+.092,x+.163,.156,zBack+.187,ash);
  }
  rainPipe(3.813,.58,zBack);
  rainPipe(15.984,.537,zBack);
}
const paving=new M(0x9e968b,.0214);
export function parkside(){
  group('央街五三〇号与布雷德奥尔本街入口 · Offset Bar and Inblack, 530 Yonge');
  elevation(P(0,0),P(width,0),(w,fit)=>{east(w,fit);bar()});
  elevation(P(0,depth),P(0,0),south);
  portal();
  elevation(P(width,depth),P(0,depth),loading);
  span(P(width,0),P(width,depth),w=>{
    const d=27.198;
    B(0,.023,.131,d,.148,zRoof,coalBrick);
    B(d,.023,.119,w,.139,zBack,coalBrick);
    for(const x of [14.212,18.139,22.271,d-.197,31.697,w-.319]){
      const h=x<d?zRoof:zBack;
      B(x-.121,-.101,.151,x+.13,.078,h,coalBrick);
      B(x-.149,-.139,h-.127,x+.168,.101,h+.074,ash);
    }
    grille(19.763,21.984,-.162,1.77,3.062,steelSheet);
  });
  roofDeck();
}

// Figure 4 of attachment 2 shows the two roller shutters stopped just
// above the curb, the high south firewall and the five window heads. A
// later aerial view shows a narrow roof with a raised eastern return.
function laneElevation(w,fit){
  const h=7.743;
  const westWall=new M(0x60626c,.0231),redWall=new M(0x68382d,.0231);
  const frames=[1.137,4.775,8.482,12.477,16.54];
  const doors=[1.12,4.612,16.632];
  const hatches=[[7.341,9.645],[11.099,13.463]];
  let last=0;
  for(const [i,x]of frames.entries()){
    const d=[.411,.494,.573,.609,.681][i],b=[5.173,5.112,5.049,4.972,4.82][i];
    const t=[6.937,6.986,7.008,7.012,7.027][i];
    panel(last,x-d,0,3.516,h,westWall);
    panel(x-d,x+d,0,3.516,b,westWall);
    panel(x-d,x+d,0,t,h,westWall);
    lowerSash(fit,x,2*d,b,t,leaded,lead,i===3?slats:studio);
    B(x-d-.098,-.041,t-.013,x+d+.11,.129,t+.192,westWall);
    B(x-d-.063,-.077,t-.029,x+d+.082,.104,t+.038,charcoal);
    last=x+d;
  }
  panel(last,w,0,3.516,h,westWall);
  B(.004,-.025,h-.094,w,.313,h+.246,westWall);
  B(-.016,-.086,h+.21,w+.036,.216,h+.307,lead);
  for(const [a,b]of [[0,7.341],[9.645,11.099],[13.463,w]]){
    B(a,.013,.098,b,.302,3.516,westWall);
    B(a,-.021,.094,b,.161,.312,recess);
  }
  for(const [i,u]of doors.entries()){
    steelDoor(u,i===2?1.286:.982,i===2?2.993:2.622,.256,charcoal,i===2);
    B(u-.274,-.131,2.497,u+.239,-.059,2.722,black);
    if(i===2)label('145',u,-.148,2.541,.427,.139,ivory);
  }
  for(const [l,r]of hatches){
    const u=(l+r)/2;
    B(l,.105,.091,r,.338,3.516,lead);
    B(l-.086,-.017,.135,r+.092,.316,.627,brownstone);
    B(l-.061,-.063,.606,r+.074,.194,.721,ash);
    B(l-.059,-.031,2.97,r+.076,.169,3.517,westWall);
    for(const x of [l,r])B(x-.062,-.07,.679,x+.059,.228,3.149,rim);
    B(l+.027,.076,.715,r-.023,.133,3.037,taupe);
    for(let j=0;j<20;j++)panel(l+.031,r-.022,.064,.746+j*.108,.765+j*.108,rim);
    B(u-.241,-.017,.759,u+.238,.066,.803,brass);
  }
  B(6.01,-.048,.68,7.116,.029,2.99,new M(0xcebb96,.0218));
  for(const x of [6.128,6.985])for(const z of [.901,2.833])rod(v(x,-.051,z),v(x,-.072,z),.024,iron,6);
  for(const [x,z]of [[3.626,1.82],[14.872,2.316],[14.876,1.918]]){
    B(x-.232,-.054,z-.118,x+.227,.027,z+.143,paper);
    panel(x-.186,x+.125,-.059,z+.026,z+.071,enamel.red);
  }
  B(w-.136,-.106,.134,w+.036,.098,7.941,redWall);
  B(w-.157,-.164,3.963,w+.028,.071,4.153,paper);
  rod(v(w-.064,-.197,3.948),v(w-.137,-.362,3.891),.063,paper,8);
  rainPipe(.124,.48,h,-.106,0,recess);
}
function alleyBack(w,fit){
  const upper=7.741;
  B(.013,.031,.109,w,.262,3.754,red);
  steelDoor(1.824,1.072,2.544,.246,brown);
  steelDoor(13.782,1.088,2.493,.331,lead,true);
  grille(8.119,10.042,-.096,2.477,3.223,rim);
  services(15.196,1.663);
  let prev=0;
  for(const c of [2.284,5.792,9.149,14.063]){
    panel(prev,c-.624,0,3.754,upper,red);
    panel(c-.624,c+.624,0,3.754,4.729,red);
    lowerSash(fit,c,1.248,4.729,6.511,leaded,ash,slats);
    panel(c-.624,c+.624,0,6.511,upper,red);
    prev=c+.624;
  }
  panel(prev,w,0,3.754,upper,red);
  for(const x of [.367,7.34,16.734])rainPipe(x,.519,upper,-.151);
  const z=3.553;
  B(.86,-1.178,z,3.489,.029,z+.183,rim);
  B(.819,-1.235,z+.151,3.546,-1.154,z+.246,zinc);
  for(const t of [1.226,3.044])rod(v(t,.017,2.604),v(t,-1.091,z),.046,lead,6);
}
export function stLuke145(){
  group('圣卢克巷一四五号 · 145 St Luke Lane');
  const [a,b,c,d]=lane145,z=7.739;
  elevation(a,b,laneElevation);
  elevation(c,d,alleyBack);
  roofMembrane(lane145,z,new M(0x535052,.0219));
  span(d,a,w=>{
    B(0,.021,.111,w,.314,z+.47,red);
    B(.012,-.027,z+.401,w-.017,.38,z+.564,brownstone);
    B(.019,-.061,z+.518,w-.031,.421,z+.621,ash);
    grille(2.519,4.329,-.069,2.513,3.357,lead);
    services(1.608,1.348);
    rainPipe(w-.309,.567,z);
  });
  span(b,c,w=>{
    B(0,.012,.111,w,.297,z+.911,red);
    B(-.039,-.051,z+.911,w+.017,.322,z+1.025,ash);
    B(.077,-.017,3.916,w,.161,4.069,coal);
    for(const x of [.197,w-.327])B(x-.097,-.079,.104,x+.094,.234,z+.891,red);
  });
  const raised=[[1518.657,-79.442],[1520.891,-79.377],[1520.503,-63.512],[1518.571,-63.607]];
  const raisedZ=8.33;
  for(let i=0;i<raised.length;i++)span(raised[i],raised[(i+1)%4],w=>panel(0,w,0,z,raisedZ,rim));
  roofMembrane(raised,raisedZ,shingles);
  conduit(1518.497,-64.528,1518.59,-78.512,z+.19);
  for(const [x,y,u]of [[1515.402,-67.761,1518.48],[1515.573,-74.901,1518.557],
    [1516.172,-77.942,1518.597],[1518.773,-67.577,1520.186]]){
    conduit(x,y,u,y,x>1518.6?raisedZ+.166:z+.182);
  }
  duct([[1518.815,-77.509],[1519.989,-77.509],[1520.102,-75.574]],raisedZ+.041,.362,.297);
  exhaust(1520.16,-77.815,raisedZ,.273,.458);
  exhaust(1516.923,-64.511,z,.23,.28);
  B(1516.453,-70.412,z,1517.773,-68.727,z+.117,brownstone);
  B(1516.559,-70.322,z+.101,1517.683,-68.796,z+.149,iron);
  // The fenced loading court immediately to the north is open above
  // the parked truck in the 2024 municipal orthophoto.
  span([1521.61,-56.785],[1514.729,-56.863],w=>{
    B(0,-.046,.182,w,.138,1.906,coalBrick);
    B(-.023,-.114,1.886,w+.054,.177,2.021,ash);
  });
}
