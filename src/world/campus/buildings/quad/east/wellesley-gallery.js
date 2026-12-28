// 1–7 Wellesley W. The glass addition occupies only the first five
// metres. A long, low roof and the 564 rear door are set behind it.
import { B,M,X,Y,Z,v,span,rod,plate,place,panel,face,quad,ash,lead,brass,zinc,door,
  iron,cream,group,grille,oak,lamp,emitter } from '../../axis-north/fabric.js';
import { enamel,ivory,label } from '../../yonge-mid/finishes.js';
import { cooler,coping,elevation,exhaust } from './assembly.js';
import { cashier,pendant } from './bay-interiors.js';
import { studioSign } from './wellesley-georgian.js';
import { services,rainPipe,steelDoor,back,light,coal,conduit,duct,roofMembrane,red,
  glass,creamBrick,charcoal,shingles,paving } from './st-luke-craft.js';
const coral=new M(0x8c4b43,.0231),claret=new M(0x583139,.0231),concrete=new M(0x8c8179,.0214);
const walnut=new M(0x5a4145,.0218),black=new M(0x191a21,.337),steel=new M(0x4c464c,.36);
const bronzeMirror=new M(0xac7e89,-7),grey=new M(0x4b494a,.361),satin=new M(0x6d7777,.472);
const peach=new M(0xe1a982,.366),mochi=new M(0xf0d7b9,.319),porcelain=new M(0xdcdcd4,.354);
const pearl=new M(0xf5dfc7,.37929),tea=new M(0x4e4933,.289),rust=new M(0x7b3936,.346);
const logo=new M(0xffaea0,1.322),blue=new M(0x123278,.382),wine=new M(0x8d3035,.381);
const floor=.213,level=3.58,eave=7.839;
function lightRing(x,y,z,sign){
  for(const side of [-1,1]){
    const a=side*.059;
    for(let j=0;j<20;j++){
      const p=i=>v(x+a,y+.334*Math.cos(i*Math.PI/10),z+.334*Math.sin(i*Math.PI/10));
      rod(p(j),p(j+1),.019,black,5);
    }
    rod(v(x+a,y,z),v(x+a+side*.012,y,z),.308,sign,16);
  }
  B(x-.042,y-.03,z+.223,x+.042,.017,z+.301,black);
  B(x-.042,y-.03,z-.301,x+.042,.017,z-.223,black);
  for(const s of [-1,1])place(v(x+s*.079,y,z),Y.scale(s),()=>{
    label('SHU',0,-.017,-.018,.392,.128,ivory);
    label('CAKE',0,-.02,-.154,.379,.077,ivory);
  });
}
function roundel(x,y,z,r,side,shade=porcelain){
  rod(v(x,y,z),v(x,y-.018,z),r,shade,16);
  rod(v(x,y-.017,z),v(x,y-.031,z),r*.756,side,16);
  for(const [u,h,d]of [[-.714,.117,.289],[-.211,.401,.174],[.229,.281,.356],[.153,-.472,.149],[-.549,-.252,.196]]){
    const p=v(x+u*r*.71,y-.021,z+h*r);
    rod(p,p.sub(Y.scale(.027)),r*d,d<.221?mochi:peach,8);
  }
}
function bakeCase(x,y){
  B(x,y,.194,x+3.191,y+1.02,.993,walnut);
  B(x-.061,y-.042,.951,x+3.242,y+1.06,1.034,ash);
  B(x,y+.98,1.023,x+3.016,y+1.054,1.861,pearl);
  for(const z of [1.054,1.433]){
    B(x+.05,y+.076,z,x+2.934,y+.981,z+.037,porcelain);
    for(const [i,m]of [peach,tea,mochi,walnut,pearl].entries()){
      const u=x+.341+i*.58;
      rod(v(u,y+.441,z+.041),v(u,y+.441,z+.187),.199,m,10,.213);
      rod(v(u,y+.441,z+.193),v(u,y+.441,z+.225),.205,mochi,10);
      for(const d of [-1,1])rod(v(u+d*.074,y+.44,z+.212),v(u+d*.074,y+.44,z+.267),.047,wine,7,.031);
      B(u-.083,y+.125,z+.037,u+.081,y+.141,z+.125,cream);
    }
  }
  panel(x,x+3.02,y+.036,1.036,1.811,light);
  for(const u of [x,x+1.51,x+3.02])B(u-.023,y+.014,1.021,u+.022,y+.084,1.853,brass);
  B(x-.013,y+.027,1.811,x+3.04,y+1.048,1.87,brass);
  B(x+.064,y+.09,1.759,x+2.937,y+.181,1.815,lamp);
}
function brickReturn(w){
  B(.081,.316,.111,w-.021,4.912,floor,ash);
  B(.091,.241,level-.128,w-.049,4.986,level+.081,steel);
  B(.08,.227,7.62,w-.033,4.873,7.776,lead);
  panel(.071,w-.082,4.693,level,7.718,back);
  panel(.16,w-.071,4.835,floor,level,walnut);
  for(const [a,d]of [[.44,steel],[4.639,claret],[9.121,walnut],[13.752,coal],[w-.387,claret]])
    B(a-.092,.482,floor,a+.053,4.772,7.721,d);
  // The upper rooms are shallow photographic studios. The overshelf,
  // rail and white hanging backgrounds remain behind the operable lights.
  for(const x of [2.769,7.012,11.378,15.922]){
    B(x-1.906,3.911,3.89,x+1.911,4.135,7.247,pearl);
    B(x-1.847,1.488,6.964,x+1.765,1.575,7.103,iron);
    for(const d of [-.84,.861]){
      rod(v(x+d,1.543,6.833),v(x+d,1.543,7.017),.082,black,8);
      rod(v(x+d,1.543,6.671),v(x+d,1.543,6.851),.171,steel,8,.074);
      rod(v(x+d,1.543,6.638),v(x+d,1.543,6.684),.128,lamp,8);
    }
  }
  bakeCase(5.036,1.302);
  cashier(8.412,1.547,1.088);
  B(9.726,2.119,.211,12.617,3.139,1.138,ash);
  B(9.656,2.117,1.088,12.653,3.171,1.246,oak);
  B(9.737,2.183,1.214,12.783,3.01,1.717,new M(0x93c6c1,-8));
  for(const x of [10.21,11.149,12.112]){
    B(x-.371,2.532,1.213,x+.35,2.923,1.347,zinc);
    B(x-.262,2.624,1.323,x+.299,2.847,1.364,peach);
  }
  for(const x of [5.994,7.506,10.247,11.773])pendant(x,1.607,level-.149,2.441,walnut);
  for(const x of [2.461,6.772,10.92,15.901])emitter(v(x,2.256,2.524),4.117,.706,0xffd1ac);
}
function gallery(w){
  brickReturn(w);
  B(.021,-.041,.114,w,.21,.198,claret);
  B(.079,-.023,7.407,w-.093,.291,7.833,steel);
  for(const x of [.076,4.518,9.089,13.716,w-.174]){
    B(x-.084,-.087,.209,x+.092,.351,eave,steel);
    B(x-.038,-.107,.213,x+.037,-.023,eave,black);
    B(x-.092,-.142,eave-.237,x+.113,-.051,eave-.077,zinc);
  }
  // Vertical runs follow the jambs in the film. The narrow door at the
  // right edge is the separate stair to the upper photography studio.
  const parts=[
    [ [.16,1.121,2.279,3.412,4.441], [.538,2.79,4.731,5.939,6.571,7.453] ],
    [ [4.592,5.593,6.769,7.922,8.991], [.536,2.788,4.739,5.973,6.539,7.451] ],
    [ [9.203,10.276,11.468,12.611,13.617],[.537,2.779,4.719,5.949,6.483,7.449] ],
    [ [13.786,14.812,16.017,17.181,w-.213],[.539,2.803,4.743,5.961,6.436,7.446] ],
  ];
  for(const [p,[x,z]]of parts.entries()){
    for(let j=1;j<x.length;j++){
      const l=x[j-1],r=x[j],doorway=j===4;
      if(doorway){
        B(l,-.339,.208,r,.794,.279,zinc);
        B(l,-.051,.156,r,.153,.285,iron);
        door((l+r)/2,.127,.302,r-l-.037,2.396,black);
        B(l-.047,-.031,2.668,r+.052,.212,2.873,steel);
        panel(l,r,.147,2.69,2.827,glass);
        if(p===3)for(let i=0;i<9;i++)B(l,.973+i*.302,.204,r,1.295+i*.302,.336+i*.158,ash);
      }else B(l,-.041,.194,r,.229,.546,claret);
      for(let k=1;k<z.length;k++){
        const a=z[k-1],b=z[k];
        const panelled=j===2&&k===2&&p===0;
        if(!doorway||k>1)panel(l,r,.147,a,b,panelled?steel:k>1?bronzeMirror:light);
        B(l-.019,-.014,b-.027,r+.019,.184,b+.034,steel);
        if(k===3&&j>1&&j<4)B(l+.041,-.009,b-.19,r-.044,.191,b-.172,zinc);
      }
      B(l-.023,-.013,.526,l+.024,.156,eave,black);
    }
  }
  B(1.083,.073,2.847,3.387,.143,4.704,grey);
  for(let j=0;j<4;j++)for(let i=0;i<4;i++)panel(1.111+.564*i,1.618+.564*i,.059,2.873+.451*j,3.282+.451*j,steel);
  B(5.492,-.026,2.846,8.036,.209,4.788,rust);
  roundel(7.243,-.061,3.661,.729,peach);
  roundel(5.979,-.067,4.129,.441,tea);
  label('SHU',5.951,-.129,3.462,.771,.229,ivory);
  label('CAKE',5.993,-.134,3.133,.89,.222,ivory);
  B(10.242,-.029,2.833,12.665,.197,4.734,porcelain);
  label('FISH BUY BUY',11.491,-.052,4.209,1.897,.186,wine);
  for(const [x,h,n]of [[10.508,3.881,4],[11.649,3.938,5]])for(let i=0;i<n;i++)panel(x,x+.619,-.041,h-.153*i,h+.027-.153*i,steel);
  B(14.778,-.024,2.88,17.122,.189,4.721,wine);
  roundel(15.494,-.066,3.704,.661,walnut,peach);
  B(15.991,.076,4.828,17.091,.165,5.499,black);
  label('UMING',16.55,.049,5.011,.937,.166,cream);
  B(14.011,2.786,.216,15.687,3.393,1.088,walnut);
  B(13.987,2.751,1.069,15.719,3.41,1.138,ash);
  B(14.04,1.835,.203,15.339,2.006,2.312,black);
  for(const z of [.387,1.32])for(const x of [14.378,15.006]){
    panel(x-.267,x+.271,1.831,z,z+.799,porcelain);
    panel(x-.223,x+.219,1.81,z+.079,z+.759,z>1.1?claret:steel);
    panel(x-.182,x+.137,1.798,z+.026,z+.063,lead);
  }
  for(const x of [1.191,2.44]){
    B(x-.46,1.218,.212,x+.458,1.998,1.134,coral);
    B(x-.49,1.098,1.117,x+.49,2.001,1.216,cream);
    for(const u of [x-.248,x+.226])rod(v(u,1.468,1.21),v(u,1.468,1.382),.163,porcelain,9,.184);
  }
  B(.371,.041,7.737,3.274,.318,8.457,porcelain);
  label('SHU CAKE',1.842,.037,7.96,2.121,.255,wine);
  lightRing(4.441,-.497,3.021,wine);
  B(w-.301,-.23,2.793,w+.046,.166,4.778,blue);
  B(w-1.619,-.301,2.668,w-.029,.147,4.011,blue);
  studioSign(w-1.539,-.319,3.178,.262);
  label('PHOTOGRAPHY',w-.791,-.319,2.827,1.412,.154,ivory);
  B(w-.183,-.983,2.873,w+.024,.054,4.519,blue);
  for(const d of [-1,1])place(v(d<0?w-.204:w+.029,-.477,3.127),Y.scale(d),()=>{
    label('UMING',0,-.019,.306,.81,.169,ivory);
    label('PHOTO',0,-.019,.091,.71,.107,cream);
    const x=.043;
    rod(v(x,-.018,.836),v(x,-.043,.836),.282,ivory,16);
    rod(v(x,-.039,.836),v(x,-.052,.836),.213,blue,16);
  });
}
function roofLadder(x,base,top) {
  for(const t of [x-.253,x+.253]){
    rod(v(t,-.297,base),v(t,-.297,top),.025,iron,7);
    for(const z of [base+.342,top-1.276])rod(v(t,.026,z),v(t,-.346,z),.026,iron,6);
  }
  for(let z=base+.218;z<top;z+=.306)rod(v(x-.249,-.291,z),v(x+.252,-.291,z),.018,lead,6);
}
function westWall(w){
  B(.006,0,.133,w,.216,7.954,concrete);
  B(.005,-.057,.101,w,.053,2.525,creamBrick);
  for(const u of [.312,1.864,3.695]){
    B(u,-.079,2.456,u+.742,.113,3.537,concrete);
    B(u+.033,-.099,2.386,u+.426,.076,2.641,concrete);
  }
  B(.077,-.132,.115,.371,.153,7.91,red);
  B(.145,-.181,.142,.287,.137,7.922,coral);
  B(2.906,-.473,2.353,3.795,.033,3.041,ash);
  for(const x of [2.938,3.746])B(x-.038,-.566,2.256,x+.031,.109,2.361,lead);
  rod(v(3.266,-.472,2.713),v(3.266,-.502,2.713),.269,lead,14);
  rod(v(3.266,-.498,2.713),v(3.266,-.521,2.713),.226,steel,14);
  for(let i=0;i<8;i++)panel(3.088,3.457,-.529,2.537+.048*i,2.548+.048*i,zinc);
  conduit(3.516,0,4.824,0,2.759,.039);
  roofLadder(4.32,3.51,8.737);
  services(1.794,1.536);
}
function serviceCourt(w){
  B(0,.048,.121,w,.347,4.193,concrete);
  B(0,-.013,2.846,w,.074,4.122,ash);
  B(.154,-.073,4.147,w,.169,4.256,zinc);
  B(.794,-.114,.213,6.412,.112,2.808,black);
  B(.799,-.147,2.487,6.398,-.033,2.789,steel);
  for(let z=.352;z<2.436;z+=.131)panel(.814,6.386,-.127,z,z+.029,grey);
  B(1.714,-.209,.232,2.146,.118,2.498,coal);
  for(const t of [.812,2.197,5.946])B(t-.068,-.213,.202,t+.069,.227,2.691,lead);
  for(let z=1.048;z<2.18;z+=.119)panel(2.284,3.121,-.139,z,z+.036,steel);
  // Short, disconnected outline of the wall painting seen in clip 25.
  const paths=[
    [[.32,3.119],[.47,3.813],[1.135,3.864],[1.646,3.663],[1.432,3.481],[1.829,3.226],[1.647,2.997],[.918,3.019],[.714,3.298],[.594,3.132],[.32,3.119]],
    [[1.418,3.853],[2.833,3.928],[3.111,3.762],[2.896,3.571],[3.262,3.422],[2.83,3.232],[3.042,3.051],[1.891,3.007]],
    [[3.194,3.896],[3.798,3.937],[4.517,3.471],[4.581,3.897],[5.376,3.952],[5.038,3.003],[4.249,3.009],[3.937,3.378],[3.738,2.977],[3.122,3.101]],
    [[5.087,3.079],[5.54,3.904],[6.249,3.927],[6.438,3.107],[5.952,3.08],[5.839,3.402],[5.528,3.026],[5.091,3.066]],
  ];
  for(const p of paths)for(let i=1;i<p.length;i++){
    const to=([u,z])=>v(.244+u,-.021,z);
    rod(to(p[i-1]),to(p[i]),.025,black,5);
  }
  steelDoor(7.637,1.03,2.528,.221,steel);
  services(9.098,1.626);
  rainPipe(w-.207,.558,4.211);
  B(7.009,-.364,2.986,8.447,.097,3.138,lead);
  B(7.354,-.382,2.912,8.114,-.069,2.989,lamp);
}
function distinctRoof(){
  const top=7.843,rear=4.446;
  const gallery=[[1521.394,-3.096],[1539.86,-3.096],[1539.816,1.981],[1521.394,1.981]];
  coping(gallery,top,grey,concrete,.201);
  for(const x of [1523.996,1526.84,1529.609,1531.704,1537.939])
    B(x,-2.917,top,x+.033,1.741,top+.032,satin);
  cooler(1529.785,-2.409,top,1.631,1.683,.986,1);
  cooler(1532.087,-2.523,top,1.872,2.334,1.136,1);
  B(1536.124,-2.446,top,1538.283,.523,top+.864,claret);
  B(1536.047,-2.488,top+.821,1538.377,.64,top+.926,zinc);
  B(1536.396,-2.491,top+.909,1537.372,.081,top+.964,steel);
  duct([[1532.67,-.258],[1532.67,.845],[1535.968,.845],[1535.968,-.088]],top+.055,.491,.456);
  conduit(1525.414,1.671,1528.891,-1.764,top+.17,.111);
  conduit(1528.891,-1.764,1529.814,-1.764,top+.17,.111);
  // 2023 HRDEM heights break at the former rear extension. Keep its
  // low deck behind the tall parapet rather than a continuous 5 m roof.
  const lower=3.167;
  const kitchen=[[1532.501,-14.921],[1539.979,-14.921],[1539.86,-3.095],[1532.522,-3.095]];
  const storeroom=[[1521.592,-14.918],[1532.501,-14.918],[1532.522,-3.095],[1521.396,-3.095]];
  coping(kitchen,rear,concrete,shingles,.199);
  roofMembrane(storeroom,lower,concrete);
  B(1532.49,-14.915,lower,1532.64,-3.096,rear,paving);
  B(1521.541,-14.897,lower,1532.515,-14.843,rear,concrete);
  for(const y of [-4.129,-6.194,-8.427,-10.553,-12.984]){
    B(1521.762,y,lower,1532.476,y+.036,lower+.033,lead);
    B(1532.611,y,rear,1539.761,y+.036,rear+.033,lead);
  }
  for(const [a,b,z] of [[1521.557,1532.51,lower],[1532.588,1539.817,rear]]){
    B(a,-8.679,z,b,-8.476,z+.237,concrete);
    B(a,-8.721,z+.217,b,-8.438,z+.286,zinc);
  }
  duct([[1528.202,-3.438],[1528.202,-7.948],[1532.643,-7.948]],lower+.071,.323,.292);
  B(1532.156,-8.124,lower+.121,1532.473,-7.779,rear+.299,zinc);
  cooler(1532.749,-12.567,rear,1.757,1.938,.883,1);
  B(1535.201,-12.357,rear,1536.834,-9.853,rear+.736,red);
  B(1535.121,-12.427,rear+.697,1536.878,-9.784,rear+.809,lead);
  duct([[1535.571,-10.042],[1535.571,-7.948],[1532.316,-7.948]],rear+.071,.323,.292);
  exhaust(1533.981,-7.922,rear,.377,.381);
  exhaust(1537.909,-11.813,rear,.338,.537);
  span([1521.394,-3.09],[1539.86,-3.09],w=>{
    B(.013,.008,lower,w,.127,top,claret);
    for(const [x,u]of [[1.239,2.592],[4.744,6.241],[8.034,9.744],[13.811,15.341]]){
      B(x-.131,-.038,rear+.599,u+.129,.036,rear+2.19,lead);
      panel(x,u,-.052,rear+.644,rear+2.11,back);
      panel(x,u,-.067,rear+.648,rear+2.107,glass);
      B((x+u)/2-.027,-.098,rear+.664,(x+u)/2+.026,-.044,rear+2.129,zinc);
    }
    grille(10.356,11.932,-.103,5.531,6.916,lead);
  });
}
export function wellesleyGallery(){
  group('韦尔斯利西街蛋糕铺与摄影室 · Shu Cake and Uming, 3 and 7 Wellesley West');
  elevation([1539.815,1.98],[1521.394,1.98],gallery);
  span([1521.394,1.98],[1521.394,-3.095],westWall);
  span([1521.394,-3.095],[1521.59,-14.929],serviceCourt);
  distinctRoof();
}
