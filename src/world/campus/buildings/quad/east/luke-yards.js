// Back-buildings between Breadalbane and the Gothic block. Lot boundaries
// are irregular on St Luke. The pale winter survey and TRCA 2023 give the
// setbacks and relative heights. Window subdivisions facing each private
// service roof are reconstructed, not readings of unseen sash profiles.
import { B,M,v,X,Y,Z,face,plate,rod,span,quad,grille,panel,iron,lead,zinc,ash,
  brass,cream,oak,group } from '../../axis-north/fabric.js';
import { fronts } from '../../yonge-mid/plan.js';
import { elevation,cooler,exhaust } from './assembly.js';
import { lowerSash,narrow,broad,workshop,hopper,slide,hood,rainPipe,services,steelDoor,
  conduit,duct,chimney,roofMembrane,brownstone,red,back,light,felt,coal } from './st-luke-craft.js';
import { slats,studio } from './suites.js';
import { return538 } from './yard-site.js';

const umber=new M(0x714538,.0215),sand=new M(0x977457,.0231),salmon=new M(0x9a5643,.0231);
const grey=new M(0x97908a,.0214),cinder=new M(0x766e62,.0214),roof=new M(0x858487,.0219);
const snow=new M(0xafa9a0,.0219),tar=new M(0x474446,.0219),bitumen=new M(0x615b57,.0219);
const fibre=new M(0x69635e,.349),steel=new M(0x858381,.421),powder=new M(0x3a4140,.35);
const toe=.082;
const f=id=>fronts.find(q=>q.id===id&&q.s===-1);
const se=id=>f(id).ring[0],ne=id=>f(id).ring[1];
function lightWell(x,y,z,w,d){
  // Wired glazing above the centre of the deep plots.
  B(x-.109,y-.103,z-.057,x+w+.108,y+d+.144,z+.155,lead);
  B(x,y,z+.137,x+w,y+d,z+.42,ash);
  B(x+.04,y+.03,z+.411,x+w-.038,y+d-.03,z+.444,iron);
  const cap=(x,y,h)=>v(x,y,z+h);
  const a=cap(x,y,.469),b=cap(x+w,y,.469),c=cap(x+w,y+d,.469),e=cap(x,y+d,.469);
  const r=cap(x+w/2,y,.709),s=cap(x+w/2,y+d,.709);
  quad(a,r,s,e,light);quad(r,b,c,s,light);
  for(const [u,v] of [[a,r],[r,b],[e,s],[s,c],[r,s],[a,e],[b,c]])rod(u,v,.037,zinc,5);
  for(const t of [.333,.666]){
    rod(cap(x,y+d*t,.47),cap(x+w/2,y+d*t,.712),.019,ash,5);
    rod(cap(x+w,y+d*t,.47),cap(x+w/2,y+d*t,.712),.019,ash,5);
  }
}
function fireWall(a,b,z,t,m,thick=.188){
  span(a,b,w=>{
    B(-.003,-.017,z,w+.007,thick,t,m);
    B(-.017,-.057,t,w+.04,thick+.033,t+.084,zinc);
    B(-.021,-.063,t+.057,w+.046,thick+.046,t+.104,lead);
  });
}
function stairs(x,z,t,width=1.01){
  for(const u of [x-width/2,x+width/2]){
    B(u-.033,-.342,z,u+.034,-.258,t+.873,iron);
    rod(v(u,-.302,t+.831),v(u,.096,t+.616),.034,iron,6);
    rod(v(u,.096,t+.632),v(u,.113,t),.037,iron,6);
    for(let h=z+.171;h<t;h+=1.308)B(u-.057,-.31,h,u+.057,.11,h+.077,iron);
  }
  for(let h=z+.09;h<t;h+=.277)rod(v(x-width/2,-.295,h),v(x+width/2,-.295,h),.021,lead,6);
}
function fan(x,y,z,r,h){
  B(x-r-.066,y-r-.056,z-.028,x+r+.051,y+r+.058,z+.232,lead);
  rod(v(x,y,z+.22),v(x,y,z+h),r*.767,zinc,12,r);
  rod(v(x,y,z+h-.04),v(x,y,z+h+.013),r+.034,lead,12);
  rod(v(x,y,z+h),v(x,y,z+h+.022),r*.794,iron,12);
  for(let i=-2;i<=2;i++)rod(v(x-r*.277*i,y-r*.789,z+h+.028),
    v(x-r*.277*i,y+r*.789,z+h+.028),.013,zinc,5);
}
function rearWall(fit,w,base,t,m,windows){
  // A schedule, in metres, per masonry bay. Some bathrooms have no
  // lower light where a kitchen exhaust was fitted against the rear wall.
  let x=0;
  for(const [centre,width,rows]of windows){
    const l=centre-width/2,r=centre+width/2;
    panel(x,l,0,base,t,m);
    let z=base;
    for(const [bottom,top,sash,room]of rows){
      panel(l,r,0,z,bottom,m);
      lowerSash(fit,centre,width,bottom,top,sash,brownstone,room);
      if(sash===narrow||sash===broad)hood(centre,width/2+.043,top-.057,.099,m,.053,.156,9);
      else B(l-.083,-.055,top,r+.067,.119,top+.121,grey);
      z=top;
    }
    panel(l,r,0,z,t,m);
    x=r;
  }
  panel(x,w,0,base,t,m);
  B(-.014,-.044,t-.097,w+.016,.182,t+.139,m);
  B(-.041,-.099,t+.116,w+.029,.219,t+.225,ash);
}
function backKitchen(p,z,m=grey){
  // Low walls terminate at the party line. The high historic brickwork
  // behind them has its own independent face and roof plane.
  for(let j=0;j<p.length-1;j++){
    span(p[j],p[j+1],w=>{
      panel(0,w,0,toe,z,m);
      B(0,-.021,.114,w,.086,.367,cinder);
      B(-.014,-.037,z-.204,w+.013,.084,z+.084,lead);
    });
  }
}
function mansardYard(){
  group('央街法式屋顶与内院 · Mansard roof and service court, 538 to 544 Yonge Street');
  const a=[1539.58,-80.45],b=[1539.639,-71.23],c=[1539.66,-61.91],z=11.011;
  const e=id=>[se(id)[0]-1.472,se(id)[1]-.0178];
  const p=e(538),q=e(542),r=[ne(544)[0]-1.472,ne(544)[1]-.0178];
  roofMembrane([a,p,q,b],z,tar);
  roofMembrane([b,q,[1551.43,-66.577],[1539.657,-66.57]],z,bitumen);
  roofMembrane([[1539.657,-66.57],[1551.43,-66.577],r,c],z,snow);
  // A narrow two-storey firewall rises above the roof at 530.
  fireWall(a,se(538),8.62,z+.249,umber);
  fireWall(b,q,z-.082,z+.157,red);
  fireWall(ne(544),c,8.917,z+.192,red);
  for(const [y,l]of [[-79.397,1542.435],[-77.559,1540.163],[-76.194,1541.129],
    [-72.294,1544.873],[-68.241,1541.323],[-65.813,1541.679],[-63.879,1540.316]]){
    B(l,y,z,1551.247,y+.026,z+.021,lead);
  }
  lightWell(1545.516,-64.088,z,.914,.873);
  lightWell(1545.499,-70.584,z,.993,.821);
  chimney(1542.214,-71.19,z,1.401,.628,1.37,umber,4);
  exhaust(1549.916,-70.477,z,.219,.664);
  fan(1548.807,-70.641,z,.357,.482);
  conduit(1547.11,-71.968,1551.138,-71.996,z+.142,.061);
  B(1539.62,-64.798,z-.041,1545.056,-64.673,z+.252,lead);
  const two=[[5.124,6.892,narrow,studio],[8.104,9.793,narrow,slats]];
  elevation(c,b,(w,fit)=>{
    rearWall(fit,w,3.861,z,sand,[
      [1.094,1.104,[[5.126,6.594,broad,slats],[8.233,9.67,broad,studio]]],
      [3.761,.79,two],[5.578,.911,[[7.911,9.61,narrow,studio]]],[7.903,.903,two],
    ]);
    B(4.643,-.053,4.208,4.906,.111,z+.189,salmon);
    stairs(6.712,4.952,z,.622);
    rainPipe(.291,4.707,z);
    grille(5.094,6.028,-.093,5.702,6.361,lead);
  });
  elevation(b,a,(w,fit)=>{
    rearWall(fit,w,3.879,z,umber,[
      [1.28,.846,two],[3.336,.971,[[8.109,9.637,narrow,slats]]],
      [5.917,1.108,[[5.053,6.847,broad,studio],[8.373,9.864,broad,studio]]],
      [8.114,.823,two],
    ]);
    B(4.331,-.15,4.296,4.609,.109,z+.161,sand);
    B(2.714,-.067,5.038,3.879,.142,6.784,salmon);
    B(2.684,-.106,4.917,3.94,.111,5.041,brownstone);
    rainPipe(4.884,4.702,z);
  });
  const r538=return538[538],r540=return538[540],r542=return538[542],r544=return538[544];
  const u=[1539.599,-75.91],wCorner=[1539.657,-66.57];
  for(const [p,z,m,cover]of [
    [[u,...r538,a],4.111,umber,tar],
    [[b,...r540,u],4.27,red,bitumen],
    [[wCorner,...r542,b],4.468,cinder,felt],
    [[c,...r544,wCorner],4.689,sand,tar],
  ]){
    backKitchen(p,z,m);
    roofMembrane(p,z,cover);
  }
  span(...r538,w=>{
    steelDoor(1.044,.927,2.288,.253,powder,true);
    grille(2.461,3.919,-.102,2.622,3.358,lead);
    services(2.183,1.215);
    rainPipe(w-.318,.46,4.089);
  });
  span(r540[0],r540[1],w=>{
    B(.512,-.039,.533,2.403,.145,2.817,grey);
    for(let i=0;i<5;i++)panel(.546,2.382,-.052,.743+.401*i,.773+.401*i,cinder);
    steelDoor(3.442,.983,2.221,.231,lead);
    services(.371,1.301,.313);
  });
  span(r542[2],r542[3],w=>{
    steelDoor(1.082,1.21,2.402,.263,lead,true);
    grille(1.956,2.747,-.105,1.731,2.592,lead);
    rainPipe(w-.13,.43,4.408);
  });
  span(r542[1],r542[2],w=>{
    for(const x of [.413,3.912,w-.296])B(x-.106,-.106,.119,x+.139,.106,4.496,grey);
    grille(4.909,6.473,-.093,2.72,3.724,iron);
    for(const z of [2.613,3.993])rod(v(.177,-.181,z),v(w-.193,-.181,z),.041,ash,6);
  });
  span(...r544,w=>{
    services(.533,1.52);
    steelDoor(1.707,1.012,2.34,.219,iron,true);
    stairs(w-.711,.934,4.839,.628);
    grille(2.477,3.259,-.102,2.625,3.61,iron);
  });
  B(1532.047,-68.946,4.432,1535.917,-67.735,4.631,lead);
  duct([[1534.463,-68.227],[1537.899,-68.227],[1537.899,-69.781]],4.655,.586,.437);
  fan(1538.127,-69.751,4.481,.498,.898);
  cooler(1535.063,-65.653,4.689,1.029,2.363,.953,2);
  duct([[1535.773,-64.906],[1537.97,-64.906],[1537.97,-63.397],[1538.863,-63.397]],4.786,.454,.313);
  fan(1538.801,-63.337,4.689,.316,.621);
  exhaust(1537.963,-78.191,4.112,.196,.976);
}

function romanKitchens(){
  group('央街罗马式商铺的后厨与烟道 · Service wings and flues, 546 to 550 Yonge Street');
  const a=[1536.39,-61.91],b=[1536.451,-56.53],c=[1536.514,-51.13],d=[1536.57,-45.81];
  const s=return538[546],t=return538[548],u=return538[550];
  // The front cornices screen the deck. A small hatch punctuates each
  // of the two southern black membranes. No repeating AC pods here.
  roofMembrane([a,se(546),ne(546),b],11.304,roof);
  roofMembrane([b,se(548),ne(548),c],11.414,bitumen);
  roofMembrane([c,se(550),ne(550),d],11.257,roof);
  fireWall(a,se(546),4.513,11.601,red);
  fireWall(b,se(548),11.248,11.716,salmon);
  fireWall(c,se(550),11.221,11.668,umber);
  fireWall(ne(550),d,5.117,11.544,umber);
  lightWell(1543.978,-58.219,11.304,1.731,.614);
  lightWell(1543.976,-52.668,11.414,1.644,.805);
  B(1536.612,-59.538,11.299,1536.716,-56.914,11.599,lead);
  B(1536.779,-52.915,11.403,1536.911,-51.462,11.619,lead);
  B(1536.677,-47.031,11.208,1541.561,-46.832,11.594,lead);
  B(1541.369,-47.015,11.23,1541.626,-46.384,11.745,zinc);
  chimney(1548.707,-61.736,11.304,1.119,.484,.929,red,3);
  chimney(1540.996,-51.193,11.262,1.257,.519,1.479,coal,3);
  for(const [x,y,z,h]of [[1547.664,-56.391,11.414,.667],[1550.872,-51.866,11.414,.571],
    [1547.692,-46.777,11.257,.927],[1537.373,-48.012,11.257,.873]])exhaust(x,y,z,.177,h);
  // The offsets measured from the western end of the upper building
  // leave three independent kitchen roofs at 5.6, 6.7 and 5.2 m.
  const z=5.512,h=6.613,k=5.071;
  elevation(b,a,(w,fit)=>{
    rearWall(fit,w,z-.19,11.304,salmon,[
      [1.39,.928,[[7.636,9.684,narrow,slats]]],
      [3.908,.926,[[7.642,9.681,narrow,studio]]],
    ]);
    grille(2.292,2.968,-.091,6.238,6.983,iron);
    rainPipe(w-.196,z+.344,11.246);
    B(.252,-.155,z,.678,.094,10.289,lead);
    B(.289,-.273,z,.655,-.159,10.189,zinc);
    grille(.327,.604,-.321,9.679,10.143,lead);
  });
  elevation(c,b,(w,fit)=>{
    rearWall(fit,w,h-.149,11.414,red,[[2.881,2.303,[[7.692,9.711,broad,slats]]]]);
    stairs(4.719,h+.351,11.501,.612);
    grille(.571,1.153,-.091,7.392,8.273,lead);
    rainPipe(.296,h+.288,11.479);
  });
  elevation(d,c,(w,fit)=>{
    rearWall(fit,w,k-.136,11.257,umber,[
      [1.692,1.13,[[7.803,9.701,narrow,studio]]],
      [3.857,1.128,[[7.765,9.697,narrow,slats]]],
    ]);
    B(2.342,-.317,k-.079,2.834,.081,11.822,zinc);
    for(const t of [5.692,6.977,8.261,9.576,10.893,11.821])B(2.305,-.351,t,2.879,.131,t+.082,lead);
    exhaust(2.579,-.129,11.854,.219,.477);
    rainPipe(w-.215,k+.347,11.437);
    grille(.394,1.443,-.082,5.663,6.468,iron);
  });
  const m=[b,...s,a],n=[c,...t,b],o=[d,...u,c];
  for(const [p,l,wall,top]of [[m,z,sand,bitumen],[n,h,cinder,roof],[o,k,umber,tar]]){
    backKitchen(p,l,wall);
    roofMembrane(p,l,top);
  }
  span(s[0],s[1],w=>{
    steelDoor(3.942,.948,2.38,.214,lead,true);
    grille(.646,2.42,-.118,3.433,4.425,iron);
    services(2.652,1.286,.471);
    rainPipe(w-.319,.539,z);
    for(const x of [1.079,1.464])rod(v(x,-.134,.183),v(x,-.134,3.317),.049,zinc,7);
    B(.694,-.312,.741,1.895,.052,1.536,steel);
    for(const t of [.978,1.198])panel(.747,1.859,-.323,t,t+.054,iron);
  });
  span(t[0],t[1],w=>{
    steelDoor(1.207,1.161,2.637,.261,powder,true);
    services(2.355,1.383);
    B(2.891,-.044,.439,4.314,.118,3.061,grey);
    grille(3.055,4.134,-.132,2.083,2.774,lead);
    for(const x of [.248,w-.329])B(x-.103,-.093,.149,x+.133,.077,h+.148,red);
    stairs(4.711,1.932,h+.096,.602);
    rainPipe(.578,.493,h);
  });
  span(u[0],u[1],w=>{
    steelDoor(3.827,1.057,2.363,.249,iron);
    grille(.782,2.26,-.078,2.891,4.112,lead);
    rainPipe(w-.219,.436,k);
    services(.557,1.192,.321);
    for(const x of [1.27,2.351]){
      B(x-.209,-.149,1.437,x+.194,.056,2.37,powder);
      for(let t=1.548;t<2.317;t+=.157)panel(x-.116,x+.116,-.162,t,t+.023,zinc);
      rod(v(x,-.091,.176),v(x,-.091,1.547),.047,iron,7);
    }
  });
  span(s[1],a,w=>{
    for(const x of [.306,4.965,9.076])B(x-.116,-.093,.149,x+.094,.112,z+.091,sand);
    rainPipe(4.649,.629,z);
    for(const x of [1.541,6.248])grille(x,x+1.291,-.081,2.946,4.064,iron);
  });
  // Duct turns and fans are located by the winter view. Lower racks
  // and strapping are reconstructed from scale, including the flue
  // crossing the firebreak between the tea room and no. 548.
  exhaust(1525.131,-57.818,z,.293,.893);
  exhaust(1526.422,-57.803,z,.279,.616);
  fan(1523.992,-56.779,z,.378,.864);
  fan(1535.846,-60.811,z,.312,.962);
  duct([[1524.74,-61.194],[1529.42,-61.194],[1529.42,-60.868],[1535.46,-60.868]],z+.073,.476,.325);
  duct([[1525.023,-57.949],[1525.023,-58.517],[1529.153,-58.517]],z+.056,.315,.199);
  B(1525.178,-60.809,z+.018,1528.964,-58.868,z+.113,tar);
  conduit(1532.614,-56.976,1532.597,-60.541,z+.121,.065);
  cooler(1534.581,-53.211,h,1.286,2.016,1.122,2);
  B(1532.732,-55.619,h,1535.196,-54.061,h+.192,tar);
  exhaust(1535.314,-53.939,h,.334,.893);
  fan(1527.207,-54.278,h,.391,.716);
  duct([[1524.788,-54.494],[1527.195,-54.494],[1527.195,-55.322],[1531.94,-55.322]],h+.053,.371,.318);
  duct([[1535.025,-51.705],[1531.861,-51.705],[1531.861,-52.47]],h+.051,.497,.36);
  exhaust(1525.154,-51.952,h,.229,.763);
  B(1526.558,-48.992,k-.089,1529.196,-47.683,k+.147,lead);
  B(1526.677,-48.886,k+.143,1529.071,-47.848,k+.221,iron);
  duct([[1535.517,-48.433],[1533.761,-48.433],[1533.761,-50.383],[1526.024,-50.383]],k+.076,.418,.385);
  for(const x of [1524.767,1525.579])fan(x,-50.431,k,.333,.804);
  conduit(1524.518,-46.844,1535.726,-46.746,k+.155,.072);
  fan(1535.811,-49.443,k,.431,.997);
}

function mcDonaldsWing(){
  group('央街麦当劳后厨与装卸巷 · Kitchen flights and delivery passage, 552–554 Yonge Street');
  const [a,b,c,d,e,g]=return538[552],l=[1535.5,-45.81],r=[1535.95,-35.58],k=[1538.87,-35.54];
  const deck=11.173,service=5.121;
  roofMembrane([l,se(552),ne(552),k,r],deck,roof);
  fireWall(l,se(552),4.918,11.413,sand);
  fireWall(ne(552),r,10.799,11.627,red);
  B(1538.354,-44.526,deck-.112,1544.875,-43.941,deck+.26,lead);
  duct([[1536.141,-43.712],[1539.817,-43.712],[1539.817,-43.159]],deck+.039,.302,.341);
  fan(1539.969,-43.211,deck,.368,.813);
  lightWell(1543.784,-42.273,deck,2.002,1.659);
  chimney(1549.497,-45.689,deck,1.149,.416,.974,umber,3);
  exhaust(1541.377,-36.886,deck,.187,.664);
  exhaust(1546.627,-36.781,deck,.203,.381);
  conduit(1541.445,-36.733,1546.627,-36.673,deck+.094,.048);
  for(const x of [1539.614,1544.369,1548.984])B(x,-44.664,deck+.001,x+.022,-35.982,deck+.022,lead);
  elevation(r,l,(w,fit)=>{
    rearWall(fit,w,service-.314,deck,sand,[
      [1.209,1.268,[[7.809,9.714,broad,studio]]],
      [3.288,1.191,[[7.811,9.708,broad,slats]]],
      [7.081,1.201,[[7.792,9.706,broad,slats]]],
      [9.042,1.201,[[7.82,9.733,broad,studio]]],
    ]);
    for(const x of [.483,4.549,5.987,w-.459])B(x-.077,-.109,service,x+.098,.034,deck+.118,sand);
    B(4.84,-.48,service,5.659,.044,deck+.823,zinc);
    for(let i=0;i<6;i++)B(4.777,-.524,service+.992+i*1.093,5.712,.073,service+1.053+i*1.093,lead);
    fan(5.244,-.227,deck+.77,.417,.706);
    rainPipe(4.279,service+.2,deck);
    stairs(8.098,service+.777,deck,.617);
    for(const x of [1.27,3.256,7.191])grille(x-.561,x+.561,-.091,5.809,6.704,lead);
  });
  // A slot between two roofs opens to the loading court. The wall
  // across its east end carries the inward door and steel kick plates.
  const p=[r,a,b,c,d,e,g,l];
  backKitchen(p,service,cinder);roofMembrane(p,service,bitumen);
  span(a,b,w=>{steelDoor(w*.5,1.064,2.536,.227,steel,true);rainPipe(w-.249,.439,service)});
  span(b,c,w=>{
    for(const x of [.538,w-.513])B(x-.119,-.136,.124,x+.121,.228,service+.116,grey);
    for(const z of [2.864,3.104])rod(v(.243,-.163,z),v(w-.191,-.163,z),.058,iron,7);
    services(3.106,1.472,.508);
    grille(5.463,7.251,-.095,3.588,4.476,lead);
  });
  span(c,d,w=>{
    steelDoor(w/2,1.524,2.554,.238,steel,true);
    B(.213,-.121,.313,w-.21,-.054,.711,lead);
    B(.264,-.622,2.941,w-.29,.134,3.069,zinc);
    B(.391,-.623,2.919,w-.458,-.551,2.968,cream);
    grille(.37,w-.387,-.051,3.661,4.671,iron);
  });
  span(d,e,w=>{
    for(const [a,b]of [[.322,1.091],[3.496,4.572],[6.773,7.224]])B(a,-.096,.262,b,.14,2.149,steel);
    for(const x of [1.634,5.797,w-.366])B(x-.106,-.119,.146,x+.116,.122,service+.137,grey);
    for(const l of [.293,4.367,7.521])grille(l,l+1.625,-.112,3.631,4.681,lead);
  });
  span(e,g,w=>{
    B(.407,-.146,.209,3.657,.064,3.649,iron);
    B(.513,-.177,.251,3.552,.051,3.481,steel);
    for(let j=0;j<22;j++)panel(.552,3.519,-.19,.358+j*.141,.391+j*.141,lead);
    B(.294,-.489,3.598,3.747,.069,3.812,zinc);
    grille(.587,3.521,-.081,4.057,4.869,iron);
    steelDoor(w-.803,1.031,2.427,.231,powder);
    services(3.912,1.312);
    rainPipe(.215,.426,service);
  });
  // Exhaust air travels towards the wall. Coolers sit across the wing
  // rather than along its length. Positions read off the 2024 survey.
  cooler(1527.831,-44.816,service,1.407,2.989,1.094,2);
  coolPair(1531.363,-43.477,service);
  B(1533.291,-43.811,service,1534.207,-42.566,service+.927,steel);
  for(const x of [1524.591,1525.424])fan(x,-43.889,service,.399,.693);
  exhaust(1525.578,-42.323,service,.316,.95);
  duct([[1534.091,-42.871],[1534.777,-42.871],[1534.777,-45.189],[1525.936,-45.189],
    [1525.936,-44.043]],service+.097,.303,.418);
  duct([[1528.019,-41.733],[1528.019,-41.154],[1534.893,-41.154],[1534.893,-40.397]],service+.167,.327,.373);
  conduit(1527.179,-41.085,1525.619,-41.085,service+.168,.091);
  B(1525.748,-37.652,service,1530.318,-37.393,service+.354,lead);
  for(const x of [1527.121,1528.498,1529.729])exhaust(x,-36.964,service,.251,.631);
  duct([[1526.922,-36.483],[1534.89,-36.483],[1534.89,-37.336]],service+.109,.319,.297);
  fan(1535.139,-37.467,service,.391,1.261);
}
function coolPair(x,y,z){
  B(x,y,z,x+2.749,y+1.527,z+.161,lead);
  B(x+.044,y+.058,z+.15,x+2.687,y+1.466,z+1.12,grey);
  for(const t of [y+.154,y+1.35])B(x+.073,t,z+1.102,x+2.629,t+.059,z+1.163,zinc);
  for(const t of [x+.539,x+1.443]){
    fan(t,y+.753,z+1.107,.387,.263);
    grille(t-.347,t+.344,y+.049,z+.328,z+.987,lead);
  }
  B(x+1.979,y+.051,z+.226,x+2.573,y+1.487,z+1.188,ash);
  rod(v(x+2.421,y+.044,z+.754),v(x+2.427,y+.016,z+.756),.074,iron,7);
}
function highStudio(){
  group('央街五五六号西翼与天窗 · West studio wing and skylights, 556 Yonge Street');
  const [a,b,c,d,e,g,j,k]=return538[556],base=11.813,top=13.183;
  const p=[k,se(556),ne(556),a],r=[a,b,c,d,e,g,j,k];
  roofMembrane(p,base,tar);roofMembrane(r,top,bitumen);
  lightWell(1540.077,-34.661,base,1.376,1.734);
  exhaust(1544.622,-33.313,base,.219,.719);
  for(const y of [-31.262,-32.762,-34.459])B(1542.141,y,base,1552.221,y+.031,base+.018,lead);
  fireWall(ne(556),a,.131,12.103,salmon);
  fireWall(k,se(556),5.056,12.102,salmon);
  fireWall(k,a,base-.094,top+.219,umber);
  span(ne(556),a,w=>{
    // North return of the rebuilt face next to 558's recessed step.
    for(const x of [.261,.794,4.211,8.109,w-.411]){
      const low=x<1?.149:8.127;
      B(x-.112,-.093,low,x+.128,.122,12.173,salmon);
      B(x-.154,-.108,12.072,x+.154,.206,12.241,ash);
    }
    for(const z of [2.795,4.122,7.331,8.443,11.384]){
      B(.069,-.067,z,z<8?1.029:w-.13,.127,z+.126,umber);
    }
    B(.102,-.141,3.304,1.003,.107,4.189,cream);
  });
  // Taller west addition has a long blank party wall over the market,
  // turning into the vertical stair bay over the alley at the NW corner.
  span(a,b,w=>{
    panel(0,w,0,7.487,top,red);
    B(-.013,-.022,top-.105,w+.027,.109,top+.139,salmon);
    B(-.047,-.104,top+.127,w+.074,.162,top+.224,zinc);
    for(const x of [.312,5.773,11.237,w-.198]){
      B(x-.106,-.079,8.067,x+.129,.079,top+.174,red);
      for(const z of [8.867,11.494])B(x-.124,-.091,z,x+.149,.107,z+.104,sand);
    }
    for(const x of [2.163,8.613,14.242]){
      B(x-.572,-.036,9.833,x+.58,.068,11.177,umber);
      B(x-.624,-.084,11.145,x+.626,.113,11.303,sand);
    }
  });
  fireWall(b,c,7.775,top+.078,red);
  elevation(c,d,(w,fit)=>{
    rearWall(fit,w,toe,top,umber,[
      [1.426,1.182,[[4.724,6.983,broad,slats],[8.476,10.699,broad,studio]]],
      [4.23,1.487,[[5.067,7.199,workshop,studio],[8.884,11.193,workshop,slats]]],
    ]);
    B(2.768,-.106,.13,3.036,.118,top+.249,sand);
    grille(3.591,5.293,-.098,1.831,2.926,iron);
    services(5.566,1.291,.366);
    steelDoor(1.643,1.071,2.544,.239,iron,true);
    rainPipe(w-.354,.519,top);
  });
  elevation(d,e,(w,fit)=>{
    rearWall(fit,w,toe,top,red,[
      [1.317,1.432,[[4.871,6.787,workshop,studio],[8.718,10.806,workshop,studio]]],
      [4.021,1.613,[[4.872,6.788,workshop,slats],[8.716,10.803,workshop,slats]]],
    ]);
    B(.297,-.142,.193,3.643,.063,3.568,lead);
    B(.421,-.166,.259,3.498,.081,3.388,powder);
    for(let i=0;i<15;i++)panel(.47,3.456,-.182,.437+i*.19,.469+i*.19,steel);
    B(.246,-.446,3.474,3.688,.06,3.656,zinc);
    steelDoor(4.637,1.061,2.447,.258,powder,true);
    grille(.824,3.46,-.097,3.831,4.409,lead);
    for(const x of [.124,w-.163])B(x-.086,-.082,.089,x+.083,.09,top+.161,red);
    B(.034,-.078,7.684,w-.061,.149,7.841,umber);
    rainPipe(w-.461,.391,top);
    stairs(2.676,3.897,top,.647);
  });
  elevation(e,g,(w,fit)=>{
    rearWall(fit,w,toe,top,red,[
      [1.378,1.341,[[4.879,6.788,slide,studio],[8.489,10.926,slide,slats]]],
      [4.248,1.347,[[4.871,6.779,slide,studio],[8.487,10.92,slide,studio]]],
      [6.916,1.371,[[4.877,6.783,slide,slats],[8.451,10.903,slide,slats]]],
    ]);
    steelDoor(1.183,1.054,2.324,.262,steel);
    B(2.63,-.084,.218,5.79,.041,3.541,umber);
    B(2.708,-.14,3.474,5.743,.156,3.618,sand);
    grille(6.151,7.723,-.092,2.319,3.317,lead);
    services(7.928,1.428,.398);
    rainPipe(2.032,.437,top);
    B(.074,-.084,7.684,w-.061,.112,7.856,umber);
  });
  span(g,j,w=>{
    panel(0,w,0,4.769,top,red);
    B(.002,-.091,top-.103,w,.212,top+.161,umber);
    B(-.011,-.12,top+.162,w+.019,.278,top+.261,ash);
    for(const x of [.327,5.024,9.781])B(x-.131,-.084,5.052,x+.124,.092,top+.161,salmon);
    B(.039,-.089,7.684,w-.083,.164,7.852,umber);
    for(const x of [2.219,7.047])grille(x-.552,x+.548,-.081,9.511,10.381,lead);
    rainPipe(w-.281,5.421,top);
  });
  fireWall(j,k,5.017,top+.109,red);
  // Three separate condenser runs sit north, west and south of the
  // light well, connected by a perimeter supply run on the high roof.
  cooler(1520.699,-33.954,top,1.625,2.979,1.181,2);
  cooler(1536.512,-33.811,top,1.344,3.199,1.163,2);
  coolPair(1532.803,-35.063,top);
  lightWell(1528.927,-32.549,top,1.799,1.095);
  lightWell(1528.901,-35.189,top,1.752,.787);
  for(const x of [1525.85,1526.722])fan(x,-32.358,top,.393,.521);
  duct([[1521.516,-34.01],[1521.516,-34.864],[1527.183,-34.864]],top+.113,.479,.579);
  duct([[1533.604,-34.301],[1531.682,-34.301],[1531.682,-33.704],[1522.016,-33.704]],top+.192,.431,.357);
  duct([[1536.953,-32.636],[1536.021,-32.636],[1536.021,-33.381],[1532.781,-33.381]],top+.143,.372,.521);
  conduit(1515.884,-34.643,1520.348,-34.656,top+.212);
  conduit(1522.677,-30.584,1536.166,-30.449,top+.128,.077);
  exhaust(1517.863,-31.044,top,.254,.763);
  B(1516.173,-31.731,top-.067,1517.492,-30.706,top+.211,lead);
  B(1516.241,-31.664,top+.204,1517.426,-30.774,top+.292,salmon);
}
export function lukeYards(){
  mansardYard();
  romanKitchens();
  mcDonaldsWing();
  highStudio();
}
