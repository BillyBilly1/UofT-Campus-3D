// The north end of 160 Kendal and the one-storey shopping block at
// 603 Davenport, immediately outside the walking limit. CRAFT's 2024
// property gallery shows the north and east elevations, west entry,
// equipment, shared parking and the lawn in aerial perspective.
import { B,v,M,span,group,line,panel,plate,pipe,quad,opening,
  cream,lead,iron,zinc,ink,stone,concrete,sill,soil,
  porcelain,mahogany,paint,shrub,species,block } from './park-detail.js';
import { under,side,place,X } from '../spadina-link/detail.js';
import { shops603 } from './walmer-rings.js';
import { vehicle } from '../spadina-north/parking.js';
const brick=new M(0x9f6043,.0215),rib=new M(0xccbfab,.0216),soffit=new M(0xb5aa96,.0216),
  slate=new M(0x394253,.0216),wood=new M(0x8c5134,.0218),green=new M(0x066641,.268),
  red=new M(0xb52923,.316),tile=new M(0xe2d6be,.0216),asphalt=new M(0x706963,.0213),
  walk=new M(0xb8afa1,.0214),screen=new M(0x364133,.0217),h=4.31;
function upper(l,r){
  panel(l,r,0,2.686,h,rib);
  for(let x=l+.084;x<r-.015;x+=.149)panel(x,x+.023,-.014,2.686,h,soffit);
  B(l,-.049,h-.09,r,.066,h+.02,lead);
}
function band(l,r){
  panel(l,r,0,2.692,h,wood);
  for(let z=2.741;z<h-.04;z+=.167)panel(l,r,-.014,z,z+.014,mahogany);
  B(l,-.055,h-.096,r,.079,h+.028,lead);
}
function nova(x,w){
  B(x-w*.5,-.189,2.631,x+w*.5,-.017,3.403,green);
  line('PIZZA NOVA',x,-.208,2.773,w*.806,.464,red,1,.012);
  for(const a of [x-w*.485,x+w*.484])B(a-.019,-.215,2.651,a+.02,-.194,3.386,paint.bottle);
}
function tim(x,z,w){
  line('Tim Hortons',x+.048,-.081,z-.026,w,.513,ink,1,.021);
  line('Tim Hortons',x,-.11,z,w,.533,red,1,.03);
}
function handle(x,y,c){
  B(x-.024,y,.948,x+.022,y+.044,1.501,c);
  for(const z of [.979,1.457])B(x-.019,y,z,x+.019,y+.182,z+.032,c);
}
function booth(x,d){
  B(x-1.081,d,.138,x+1.047,d+.764,.889,wood);
  B(x-1.136,d-.067,.877,x+1.119,d+.818,.954,stone);
  B(x-.495,d+.174,.953,x-.119,d+.506,1.241,ink);
  for(const t of [x+.316,x+.564,x+.814])pipe(t,d+.372,.948,1.17,.067,cream,7);
}
function north(w){
  const a=w*.49;
  opening(0,5.053,.08,2.686,.672,5.031,.498,2.594,brick,iron,3,sill,2.514,wood);
  booth(2.81,1.17);
  // Pizza Nova has a deep rectangular recess with a glazed return on
  // its left. The red brick corner is visible in both adjacent streets.
  panel(6.867,9.574,0,.073,2.686,brick);
  side(5.053,0,1.321,.127,2.686,iron);
  side(6.867,0,1.321,.127,2.686,brick,true);
  under(5.038,6.877,-.053,1.335,.171,concrete);
  B(5.028,-.035,2.643,6.883,1.363,2.719,cream);
  place(v(0,1.321,0),X,()=>opening(5.046,6.87,.12,2.686,5.242,6.693,.178,2.44,ink,iron,1,null,1.741,lead));
  // Move the complete door frame to the inner plane. Its recess is
  // open from the street, not a dark panel at the brick line.
  handle(6.43,1.217,cream);
  opening(9.574,a,.13,2.686,9.592,a-.018,.185,2.481,brick,lead,3,null,2.862,stone);
  handle(11.083,-.034,ink);
  B(10.53,.039,2.171,11.681,.155,2.226,lead);
  upper(0,a);nova(4.35,6.26);
  B(9.411,-.146,2.539,a,-.019,3.164,lead);
  B(9.457,-.157,2.614,a-.047,-.152,3.098,cream);
  for(const x of [.719,6.74]){
    B(x-.085,-.133,3.629,x+.086,.016,3.833,ink);
    B(x-.053,-.151,3.672,x+.057,-.11,3.77,cream);
  }
  opening(a,w,.094,2.692,a+.117,w-.393,.566,2.636,slate,ink,8,null,2.127,wood);
  for(const x of [a+.261,a+1.791,a+3.32]){
    panel(x,x+1.522,.11,.595,2.511,red);
    B(x,.102,.676,x+1.506,.109,.711,cream);
  }
  line('OPEN',a+2.532,.097,2.148,1.114,.213,cream,1,.009);
  line('24',a+2.532,.097,1.281,1.012,.637,cream,1,.009);
  line('HRS',a+2.532,.097,.866,.887,.249,cream,1,.009);
  for(const x of [a+5.11,a+6.732,a+8.224])panel(x,x+1.479,.107,.597,2.518,x===a+5.11?cream:slate);
  band(a,w);tim(w-6.189,3.201,5.027);
}
function coffee(w){
  const a=w*.342,b=w*.849,x=a+.791;
  opening(0,a,.092,2.692,.347,a-.065,.533,2.637,slate,iron,5,null,2.217,wood);
  band(0,a);
  opening(a,b,.071,h,a+.613,b-.588,.218,2.594,tile,ink,5,null,2.904,lead);
  for(const l of [x-.185,x+1.001,x+2.145])B(l,-.018,.184,l+.116,.128,2.392,red);
  for(const z of [.188,2.292])B(x-.185,-.018,z,x+2.269,.128,z+.11,red);
  for(const l of [x-.101,x+1.081]){
    B(l+.144,1.793,.281,l+.952,1.881,.773,mahogany);
  }
  for(const u of [x+.876,x+1.19])handle(u,-.101,lead);
  B(x+2.288,.016,.179,b-.573,.166,.561,tile);
  for(const u of [a+.312,b-.299]){
    B(u-.049,-.155,2.079,u+.054,-.046,2.55,ink);
    for(const z of [2.103,2.22,2.338,2.448])B(u-.057,-.17,z,u+.056,-.099,z+.097,cream);
  }
  for(const y of [2.721,3.846])panel(a,b,-.021,y,y+.026,soffit);
  for(const l of [a,b])B(l-.083,-.12,.14,l+.08,.093,h+.093,wood);
  tim((a+b)/2,3.042,5.621);booth(b-1.959,1.328);
  panel(b,w,0,.11,2.692,slate);band(b,w);
  for(const l of [a-.473,b-.512]){
    B(l-1.035,-1.032,.15,l+.028,-.176,.771,lead);
    B(l-1.058,-1.059,.738,l+.041,-.173,.831,screen);
  }
}
function parking(){
  under(-201.336,-171.019,1852.731,1876.176,.156,asphalt);
  under(-183.822,-140.931,1847.736,1859.123,.153,asphalt);
  under(-199.864,-174.471,1876.169,1880.078,.151,asphalt);
  for(let i=0;i<8;i++){
    const x=-197.249+i*2.772;under(x,x+.052,1853.166,1858.384,.163,cream);
  }
  for(let i=0;i<5;i++){
    const x=-196.693+i*2.776;under(x,x+.062,1871.061,1876.176,.164,cream);
  }
  under(-182.279,-179.347,1869.614,1875.785,.164,paint.bottle);
  for(const y of [1863.181,1866.219,1869.394])under(-179.287,-174.053,y,y+.075,.166,cream);
  for(const [x,y,t,c] of [[-177.321,1864.697,0,0x494648],[-176.737,1867.93,0,0x8f2f22],
    [-193.184,1855.518,1,0xaab0b3],[-181.815,1855.719,1,0x423f3e],[-187.677,1873.289,3,0x323b43],
    [-161.392,1854.42,1,0x3a424d],[-149.199,1854.183,1,0xa4a9a4]])vehicle(x,y,t,c);
  for(const x of [-198.763,-194.71,-189.468,-183.14,-176.434,-170.725,-166.009])
    shrub(x,1846.849,species.Yew,1.732,1.672,.126,.047*x);
  pipe(-173.087,1874.611,.152,.269,1.856,soil,16);
  shrub(-173.311,1874.569,species.Box,1.481,1.712,.253,0);
  // Parking strip and concrete pad of the college on the south side
  // of the acute bend, including the service entrance opposite 574.
  for(const [a,b]of [[-145.969,-127.918],[-127.918,-108.449],[-108.449,-89.793],[-89.793,-75.241]]){
    const lip=x=>1854.158+(-75.241-x)*.195+Math.max(0,-108.449-x)*.085;
    quad(v(a,1845.31,.157),v(b,1845.31,.157),v(b,lip(b),.157),v(a,lip(a),.157),walk);
  }
  for(const x of [-94.418,-99.41,-104.302,-111.401]){
    pipe(x,1853.166,.147,.813,.061,paint.yellow,6);
    block(x-.062,1853.101,x+.062,1853.218);
  }
}
export function davenportShops(){
  group('达文波特路商铺 · 603 Davenport');
  plate(shops603,h,porcelain);
  for(const [i,p]of shops603.entries())span(p,shops603[(i+1)%shops603.length],w=>{
    if(i===3)north(w);
    if(i===4)coffee(w);
    if(i===2)panel(0,w,0,.097,h,brick);
    if(i===1){
      upper(0,w);nova(w-3.161,4.39);
      opening(0,w,.091,2.686,w-5.369,w-.997,.553,2.501,brick,iron,3,sill,1.616,wood);
    }
    if(!i){
      panel(0,w,0,.072,2.692,brick);upper(0,w);
      for(const x of [3.814,12.974,20.192]){
        B(x-.563,-.053,.155,x+.561,.078,2.437,lead);
        B(x-.437,-.083,.998,x-.326,.021,1.281,zinc);
        B(x-.647,-.447,2.451,x+.622,.053,2.573,iron);
      }
    }
    if(i>=3){
      under(0,w,-2.954,.113,.175,concrete);
      for(let t=1.772;t<w;t+=1.917)under(t,t+.024,-2.919,.011,.179,sill);
    }
  });
  for(const [x,y,k]of[[-167.661,1864.111,1.545],[-161.092,1861.534,1.745],[-154.476,1865.706,1.041],
    [-151.615,1860.711,1.721],[-162.462,1866.757,1.904]]){
    B(x-k,y-.679,h,x+k,y+.716,h+.54,zinc);
    B(x-k-.04,y-.694,h+.492,x+k+.051,y+.756,h+.612,stone);
    pipe(x+.318,y,h+.59,h+.638,.46,lead,10);
  }
  parking();
}
