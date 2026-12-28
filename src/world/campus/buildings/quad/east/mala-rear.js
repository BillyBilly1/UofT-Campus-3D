// The coach yard and equipment wells run across the lease boundaries.
// Cuts and parapets follow the municipal massing T139478/80/81, with
// roof machinery positioned from the 2024 winter orthophoto. Rear
// windows, grilles and stair heights are reconstructed between returns.
import { B,M,X,Y,Z,v,rod,quad,tri,face,panel,grille,plate,span,group,iron,zinc,
  lead,cream,oak,ash } from '../../axis-north/fabric.js';
import { elevation,cooler,exhaust } from './assembly.js';
import { narrow,broad,hopper,workshop,lowerSash,rainPipe,services,steelDoor,
  conduit,duct,chimney,roofMembrane,coal,red,brownstone } from './st-luke-craft.js';
import { studio,slats } from './suites.js';
import { canteenNorth,canteenSouth,effiSouth } from './kitchen-site.js';
const umber=new M(0x664437,.0231),apricot=new M(0x9c755c,.0231),sand=new M(0xae895a,.0231);
const marl=new M(0x776c62,.0214),stone=new M(0x938775,.0216),cement=new M(0x958d84,.0214);
const dark=new M(0x262326,.336),back=new M(0x4e4c43,.382),metal=new M(0x9c9a97,.397);
const tar=new M(0x585358,.0219),roll=new M(0x79736d,.0219),concrete=new M(0x989082,.0214);
const clad=new M(0xa19688,.34);
const cooker=7.475;
function edge(a,b,z,t,m,height=.197){
  span(a,b,w=>{
    panel(0,w,0,z,t,m);
    B(.013,-.034,t-.099,w+.012,.134,t+height,m);
    B(-.047,-.076,t+height-.032,w+.022,.187,t+height+.054,ash);
  });
}
function exhaustBox(x,y,z,w,d,h){
  B(x-.068,y-.058,z,x+w+.066,y+d+.078,z+.153,lead);
  B(x,y,z+.147,x+w,y+d,z+h,clad);
  B(x-.041,y-.058,z+h-.047,x+w+.051,y+d+.054,z+h+.068,metal);
  grille(x+w*.111,x+w*.827,y-.057,z+.193,z+h-.091,lead);
  exhaust(x+w*.458,y+d*.467,z+h+.041,Math.min(w,d)*.278,.246);
}
function hatch(x,y,z,w,h){
  B(x-.073,y-.081,z-.049,x+w+.07,y+h+.079,z+.173,lead);
  B(x,y,z+.122,x+w,y+h,z+.293,metal);
  B(x+.062,y+.119,z+.274,x+w-.081,y+h-.121,z+.315,back);
  for(const u of [y+.231,y+h-.238])B(x-.041,u,z+.27,x+.068,u+.176,z+.361,zinc);
}
function canteenLane(w,fit){
  // The floor plan locates a narrow back exit at the south end, next
  // to the open end of the delivery corridor. Keep the aperture clear.
  B(.008,.011,.087,w,.236,3.796,umber);
  steelDoor(w-.951,1.041,2.481,.238,dark);
  steelDoor(3.874,.966,2.409,.274,lead,true);
  grille(5.044,6.81,-.148,1.849,2.899,iron);
  B(.329,-.097,.538,2.986,.137,2.927,apricot);
  B(.287,-.123,2.812,3.091,.097,2.981,stone);
  services(7.243,1.429,.483);
  const windows=[[1.24,.93,4.573,6.207],[3.931,1.238,4.212,6.193],[7.674,1.804,4.636,6.047]];
  let end=0;
  for(const [x,r,y,t]of windows){
    const a=x-r/2,b=x+r/2;
    panel(end,a,0,3.795,cooker,umber);
    panel(a,b,0,3.795,y,umber);
    lowerSash(fit,x,r,y,t,r>1.3?workshop:narrow,brownstone,r>1?slats:studio);
    B(a-.133,-.071,t,b+.086,.132,t+.163,stone);
    panel(a,b,0,t,cooker,umber);
    end=b;
  }
  panel(end,w,0,3.795,cooker,umber);
  for(const x of [.254,5.047,w-.284]){
    B(x-.107,-.124,.122,x+.119,.166,cooker+.201,apricot);
    B(x-.143,-.131,cooker+.137,x+.163,.19,cooker+.236,stone);
  }
  rainPipe(.613,.498,cooker);
  rainPipe(5.406,.419,cooker);
  B(.001,-.137,3.546,w,.174,3.692,apricot);
  B(-.027,-.156,cooker-.082,w+.019,.22,cooker+.253,stone);
  B(-.044,-.217,cooker+.181,w+.067,.264,cooker+.298,ash);
}
function yard(w,fit){
  B(.007,.018,.16,w,.263,3.637,red);
  steelDoor(2.397,1.074,2.581,.246,lead,true);
  B(1.632,-.553,2.903,3.111,.103,3.036,zinc);
  B(1.697,-.607,2.817,3.057,-.467,2.927,lead);
  grille(3.637,4.917,-.083,2.291,3.116,lead);
  for(const x of [.263,3.368,w-.197])B(x-.137,-.146,.118,x+.127,.143,cooker+.097,umber);
  rainPipe(.676,.467,cooker);
  services(5.271,1.487,.33);
  const a=1.195,b=2.899;
  panel(0,a,0,3.634,cooker,red);panel(a,b,0,3.634,4.34,red);
  lowerSash(fit,(a+b)/2,b-a,4.339,6.146,hopper,stone,slats);
  B(a-.078,-.063,6.141,b+.067,.083,6.257,sand);
  panel(a,b,0,6.144,cooker,red);panel(b,w,0,3.634,cooker,red);
  grille(4.201,5.483,-.088,4.873,5.661,lead);
  B(.017,-.091,cooker-.036,w+.013,.151,cooker+.173,apricot);
  B(-.041,-.128,cooker+.167,w+.039,.193,cooker+.294,ash);
}
function kitchenRoof(){
  const [east,hi,west,m,n,k]=canteenNorth;
  const [p,r,s,t]=canteenSouth;
  const turn=[1540.911,-126.283],mid=[1541.177,-130.247],end=[1553.803,-130.13];
  const crest=9.079,low=8.366;
  // The replacement front gable conceals two roofs of different heights,
  // split on the 522A party wall. The kitchen roof drops another metre.
  // The built-up edge sits behind the cartouche. End flashing at
  // the back of the front wall so a roll cannot pierce the oval.
  const fold=([x,y])=>[x-.217,y-.004];
  plate([s,t,end,mid],low,tar);
  plate([mid,end,east,hi,turn],crest,roll);
  roofMembrane([p,r,s,mid,turn,west,m,n,k],cooker,roll);
  edge(fold(east),hi,8.409,crest,apricot);
  edge(hi,turn,7.344,crest,apricot);
  edge(turn,mid,cooker-.119,crest,apricot);
  edge(mid,s,cooker-.059,low,umber);
  edge(mid,fold(end),low-.117,crest,red);
  edge(s,fold(t),7.103,low,wall);
  edge(r,s,7.012,cooker,wall);
  edge(p,r,7.012,cooker,wall);
  edge(turn,west,7.073,cooker,apricot);
  edge(west,m,4.575,cooker,apricot);
  edge(n,k,7.063,cooker,umber);
  elevation(m,n,yard);
  elevation(k,p,canteenLane);
  // Raised central service hatch and two parallel conduits.
  B(1541.565,-130.119,crest,1542.131,-126.954,crest+.19,lead);
  hatch(1544.054,-128.903,crest,.717,.729);
  hatch(1550.438,-130.977,low,1.106,1.243);
  hatch(1547.366,-134.867,low,1.068,1.028);
  exhaust(1548.719,-129.471,crest,.219,.918);
  exhaust(1548.689,-130.573,low,.154,.671);
  B(1549.723,-130.892,low+.039,1550.082,-129.627,crest+.178,zinc);
  for(const x of [1542.273,1543.956,1545.833,1547.681,1549.519,1551.337]){
    B(x,-135.221,low+.002,x+.029,-130.311,low+.023,lead);
  }
  B(1541.827,-132.676,low,1547.013,-132.342,low+.283,lead);
  conduit(1543.181,-133.825,1549.439,-133.716,low+.159,.081);
  // The pale bridge and hatch run along the centre seam at the old
  // western end. Their location is more distinct in the winter image.
  B(1528.937,-135.413,cooker,1530.462,-132.183,cooker+.401,umber);
  B(1528.86,-135.437,cooker+.332,1530.503,-132.119,cooker+.476,lead);
  cooler(1529.069,-135.301,cooker+.484,1.279,2.177,.736,2);
  B(1527.739,-133.766,cooker-.025,1528.941,-131.319,cooker+.938,red);
  B(1527.687,-133.888,cooker+.895,1529.058,-131.179,cooker+1.021,tin);
  for(const [x,y,h] of [[1517.864,-129.337,.517],[1519.087,-132.175,.778],
    [1521.104,-133.259,.629],[1524.633,-133.707,.483],[1533.825,-132.897,.649]])
    exhaust(x,y,cooker,.194,h);
  for(const x of [1527.638,1530.641,1531.241])B(x,-135.031,cooker,x+.164,-126.617,cooker+.137,zinc);
  conduit(1516.988,-135.21,1527.219,-135.162,cooker+.131,.081);
  chimney(1534.539,-135.493,cooker,.776,.479,.998,apricot,2);
  B(1527.191,-128.597,cooker,1531.685,-126.618,cooker+.131,tin);
  B(1527.281,-128.534,cooker+.112,1531.571,-126.657,cooker+.227,tar);
  for(let y=-134.223;y< -126.767;y+=1.549)B(1531.812,y,cooker,1540.663,y+.042,cooker+.022,lead);
}
const tin=new M(0x7c7671,.35),wall=new M(0x745843,.0231);
function backBlock(w,fit){
  const high=10.709;
  B(.007,.012,.117,w,.231,3.817,apricot);
  steelDoor(1.036,1.172,2.504,.224,lead,true);
  // Single flush loading shutter and the return door of the gym stair.
  B(2.131,-.099,.159,5.326,.047,3.392,iron);
  B(2.224,-.128,.221,5.209,.068,3.186,back);
  for(let i=0;i<18;i++)panel(2.263,5.161,-.136,.371+i*.151,.413+i*.151,zinc);
  B(2.046,-.453,3.329,5.428,.071,3.456,lead);
  steelDoor(7.641,1.164,2.663,.224,dark);
  services(6.32,1.301);
  grille(5.679,6.911,-.106,2.215,3.372,iron);
  for(const x of [.29,5.428,w-.511])B(x-.094,-.081,.161,x+.103,.179,high+.123,umber);
  let last=0;
  for(const [x,d,a,b]of [[1.328,1.224,4.311,6.127],[3.717,1.613,4.367,6.137],
    [6.842,1.986,4.297,6.179]]){
    const l=x-d/2,r=x+d/2;
    panel(last,l,0,3.817,high,apricot);
    panel(l,r,0,3.817,a,apricot);
    lowerSash(fit,x,d,a,b,x>2?workshop:broad,brownstone,studio);
    panel(l,r,0,b,7.358,apricot);
    lowerSash(fit,x,d,7.358,9.441,x<5?hopper:workshop,brownstone,slats);
    panel(l,r,0,9.439,high,apricot);
    for(const u of [b,9.439]){
      B(l-.127,-.053,u-.034,r+.121,.177,u+.137,stone);
      B(l-.084,-.096,u,r+.081,.117,u+.091,sand);
    }
    last=r;
  }
  panel(last,w,0,3.817,high,apricot);
  B(.012,-.139,3.746,w,.122,3.961,red);
  B(.023,-.061,6.769,w-.076,.181,6.897,red);
  B(-.017,-.078,high-.154,w+.027,.097,high+.264,umber);
  B(-.061,-.118,high+.213,w+.059,.143,high+.323,ash);
  rainPipe(w-.143,.491,high);
  rainPipe(5.571,.393,high);
}
function gymWell(a,b,top,warm,backing){
  elevation(a,b,(w,fit)=>{
    const l=1.37,r=3.614,c=5.671,e=7.431;
    panel(0,l,0,7.262,top,backing);panel(l,r,0,7.265,8.031,backing);
    lowerSash(fit,(l+r)*.5,r-l,8.031,9.867,workshop,marl,warm?studio:slats);
    B(l-.146,-.129,9.842,r+.119,.146,10.079,sand);
    panel(l,r,0,9.857,top,backing);panel(r,c,0,7.263,top,backing);
    panel(c,e,0,7.264,8.034,backing);panel(c,e,0,9.833,top,backing);
    lowerSash(fit,(c+e)*.5,e-c,8.034,9.833,hopper,marl,warm?slats:studio);
    panel(e,w,0,7.262,top,backing);
    B(c-.112,-.07,9.789,e+.127,.218,9.997,stone);
    grille(4.141,5.049,-.092,8.901,9.619,lead);
    B(.007,-.121,top-.098,w+.016,.167,top+.174,backing);
    B(-.067,-.183,top+.128,w+.058,.217,top+.239,zinc);
    rainPipe(w-.248,8.127,top);
  });
}
function cycleRoof(){
  const [a,b,c,d]=canteenSouth,[e,g,i,j,k,l]=effiSouth;
  const westRoof=10.709,frontRoof=11.451,wellRoof=7.643;
  // Between the old brick rear block and the glass front is the long
  // service terrace visible over both adjacent sites.
  const p=[e,g,i,b,a],q=[i,j,k,c,b],r=[k,l,d,c];
  roofMembrane(p,westRoof,roll);
  roofMembrane(q,wellRoof,tar);
  roofMembrane(r,frontRoof,new M(0x737272,.0219));
  edge(b,a,cooker-.053,westRoof,red);
  edge(c,b,7.032,wellRoof,apricot);
  edge(d,c,8.059,frontRoof,wall);
  edge(k,l,8.238,frontRoof,wall);
  edge(j,k,6.943,wellRoof,wall);
  edge(i,j,7.114,wellRoof,wall);
  edge(g,i,6.77,westRoof,apricot);
  elevation(a,e,backBlock);
  elevation(e,g,(w,fit)=>{
    B(.01,.021,.109,w,.218,3.672,umber);
    steelDoor(3.637,.969,2.365,.232,lead,true);
    grille(.767,2.064,-.116,2.237,3.201,iron);
    services(2.51,1.473,.314);
    panel(0,1.211,0,3.672,westRoof,umber);
    panel(1.211,2.732,0,3.672,4.277,umber);
    lowerSash(fit,1.971,1.521,4.275,6.079,workshop,brownstone,slats);
    panel(1.211,2.732,0,6.078,7.382,umber);
    lowerSash(fit,1.971,1.521,7.381,9.393,workshop,brownstone,studio);
    panel(1.211,2.732,0,9.39,westRoof,umber);
    panel(2.732,w,0,3.671,westRoof,umber);
    B(.208,-.077,3.673,w-.134,.132,3.926,red);
    B(.028,-.076,westRoof-.184,w+.133,.205,westRoof+.261,red);
    B(.011,-.156,westRoof+.219,w+.169,.241,westRoof+.331,stone);
    rainPipe(w-.589,.511,westRoof);
  });
  gymWell(i,b,westRoof,true,red);gymWell(c,k,frontRoof,false,apricot);
  // Southwest rooftop, two fans on separate pads next to a duct crossing.
  cooler(1525.921,-141.942,westRoof,1.378,2.717,1.188,1);
  cooler(1522.267,-142.187,westRoof,1.824,1.482,.856,1);
  exhaustBox(1522.266,-138.116,westRoof,1.436,.983,.952);
  hatch(1517.095,-137.613,westRoof,1.419,.913);
  conduit(1517.111,-138.076,1517.063,-143.889,westRoof+.17,.102);
  duct([[1522.347,-137.696],[1520.221,-137.696],[1520.221,-144.009]],westRoof+.089,.364,.297);
  conduit(1524.098,-136.756,1527.767,-136.81,westRoof+.142,.088);
  for(const x of [1518.214,1519.701,1524.618,1527.994])B(x,-144.691,westRoof,x+.038,-136.353,westRoof+.027,lead);
  // Equipment court. The pair of parallel trunks, the large square unit
  // and short raised plenum match the light grey rectangle in the ortho.
  B(1536.073,-142.79,wellRoof,1539.599,-138.111,wellRoof+.371,marl);
  B(1536.019,-142.842,wellRoof+.347,1539.624,-138.119,wellRoof+.446,metal);
  cooler(1536.432,-142.202,wellRoof+.44,2.767,3.745,1.467,2);
  B(1529.613,-142.988,wellRoof,1534.008,-140.973,wellRoof+.273,lead);
  for(const x of [1529.871,1530.491,1531.075,1531.707,1532.376,1533.001])
    B(x,-142.869,wellRoof+.262,x+.413,-141.001,wellRoof+.381,tin);
  exhaustBox(1534.431,-138.68,wellRoof,1.264,1.124,1.237);
  duct([[1529.359,-136.694],[1538.916,-136.694],[1538.916,-138.021]],wellRoof+.141,.375,.441);
  duct([[1530.289,-143.594],[1538.004,-143.594],[1538.004,-142.493]],wellRoof+.083,.467,.431);
  conduit(1534.463,-143.409,1534.335,-139.111,wellRoof+.221);
  exhaust(1531.081,-137.478,wellRoof,.361,.619);
  exhaust(1532.247,-137.522,wellRoof,.198,.899);
  // North and south exhaust on the taller front deck.
  cooler(1542.166,-142.501,frontRoof,1.914,2.338,1.124,1);
  B(1542.013,-144.117,frontRoof,1544.147,-142.419,frontRoof+.924,clad);
  cooler(1547.553,-141.22,frontRoof,2.307,1.428,.879,1);
  duct([[1543.913,-141.133],[1546.517,-141.133],[1546.517,-140.463],[1547.623,-140.463]],frontRoof+.114,.437,.492);
  conduit(1544.873,-144.007,1546.713,-144.016,frontRoof+.163,.106);
  exhaust(1545.272,-137.379,frontRoof,.214,.469);
  for(const y of [-143.418,-142.001,-139.116,-137.475])B(1548.917,y,frontRoof,1553.781,y+.026,frontRoof+.017,lead);
}
export function malaRear(){
  group('央街马车房院南墙与餐饮后厨 · Coach yard and kitchens, 522 and 524 Yonge');
  kitchenRoof();
  group('央街健身房后翼与设备院 · Telomere rear wing and service terrace');
  cycleRoof();
}
