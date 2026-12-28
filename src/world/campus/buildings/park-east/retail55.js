// Charles at Bay. The NW café face and the Bay arcade share a low roof,
// but have different parapets, setbacks and shop fronts. A shop address
// may serve several tenants. Stations follow the survey, not unit numbers.
import { B, M, v, rod, pole, quad, tri, reveal, letters, aluminium, metal, ash, light, bronze } from './common.js';
import { block } from '../../../../engine/geometry/context.js';
const oxide=new M(0x864537,.0215),dark=new M(0x25262b,.37),
  white=new M(0xe7e6df,.0214),cream=new M(0xe1c89b,.34),
  lit=new M(0xfceaba,1.18),opaque=new M(0x484348,.34),
  green=new M(0x12653d,.34),mustard=new M(0xf2bb1b,.37),
  denim=new M(0x355282,.34),ruby=new M(0xba2926,.372),
  teal=new M(0x167b82,.36),walnut=new M(0x815841,.0218),
  pane=new M(0x64828c,-6);
function room(f,a,b,x,n,h,wall,depth=3.1){
  // Partitioning stops at each door jamb. Use separate leaves and
  // transoms rather than drawing a door over a continuous window.
  const first=x-.609,last=x+.609;
  for(const [l,r] of [[a+.112,first],[last,b-.113]]){
    if(r-l<.13)continue;
    f.ledge(l,r,.097,.393,-.42,.076,oxide);
    reveal(f,l,r,.394,h,{frame:dark,plane:-.196,depth,divisions:Math.max(1,Math.round((r-l)/n)),
      transom:h-2.477,tint:wall,glass:pane,blind:false,sill:false});
    f.ledge(l,r,.349,.417,-.357,.093,ash);
  }
  reveal(f,first,last,.179,h,{frame:dark,plane:-.376,depth:depth-.179,
    transom:h-2.477,tint:wall,glass:pane,blind:false,sill:false});
  for(const t of [a+.059,b-.059])f.ledge(t-.062,t+.062,.119,h+.011,-.534,.066,dark);
  for(const t of [first,last])f.ledge(t-.046,t+.046,.179,h,-.747,-.047,metal);
  f.ledge(first,last,.162,.229,-.61,.049,light);
  for(const z of [.838,1.427])f.ledge(x+.386,x+.414,z,z+.036,-.402,-.163,aluminium);
  f.ledge(x+.375,x+.425,.719,1.551,-.194,-.134,aluminium);
  for(let i=a+.781;i<b-.34;i+=1.736)f.ledge(i-.224,i+.224,h-.164,h-.097,-1.614,-1.243,lit);
}
function booth(f,x,d){
  f.ledge(x-.411,x+.411,.19,.686,d-.403,d+.381,walnut);
  f.ledge(x-.403,x+.404,.644,1.115,d-.401,d-.278,bronze);
  f.ledge(x-.389,x+.391,.654,.711,d-.29,d+.369,opaque);
}
function till(f,x){
  f.ledge(x-.207,x+.207,1.263,1.352,-1.326,-1.129,dark);
  f.ledge(x-.046,x+.046,1.332,1.665,-1.284,-1.187,metal);
  f.ledge(x-.249,x+.249,1.42,1.687,-1.199,-1.148,opaque);
}
function menu(f,x,d,z=1.97){
  f.ledge(x-.547,x+.547,z,z+.711,d-.036,d+.059,dark);
  for(let i=0;i<5;i++){
    const h=z+.094+i*.112;
    f.panel(x-.349,x+.138+.07*Math.sin(i*2),h,h+.031,d+.067,cream);
    f.panel(x+.221,x+.391,h,h+.031,d+.067,white);
  }
}
// NW diagonal. The table line and two red parasols are visible on the
// spring orthophoto. Keep the aisle behind the parking sign open.
export function espresso(f){
  const w=f.width;
  for(const x of [0,w-.646])f.ledge(x,x+.646,-.107,4.715,-.471,.058,oxide);
  room(f,.642,w-.642,9.877,1.478,3.603,0x714d34,3.74);
  f.ledge(.572,w-.566,3.585,4.713,-.453,.24,dark);
  f.ledge(-.05,w+.051,4.665,4.786,-.51,.317,ash);
  letters(f,'AROMA',8.751,4.004,3.918,.492,.261,white);
  letters(f,'ESPRESSO BAR',8.74,3.696,2.849,.16,.258,ruby);
  for(const x of [1.126,4.234,7.343,12.338,14.464]){
    f.ledge(x-.064,x+.064,.173,3.707,-.247,.034,dark);
    f.ledge(x-.026,x+.026,3.505,3.623,.037,.347,metal);
    f.ledge(x-.107,x+.107,3.453,3.512,.206,.384,lit);
  }
  f.ledge(2.563,8.866,.197,1.294,-2.083,-1.072,walnut);
  for(let x=2.665;x<8.804;x+=.247)f.ledge(x,x+.023,.209,1.253,-1.079,-1.045,bronze);
  f.ledge(2.415,8.907,1.249,1.332,-2.102,-.987,light);
  till(f,7.821);
  for(const x of [4.162,5.421,6.68])menu(f,x,-3.891);
  f.ledge(3.034,5.943,1.33,1.903,-1.937,-1.139,pane);
  for(const h of [1.481,1.691,1.889])f.ledge(3.082,5.919,h,h+.026,-1.821,-1.093,aluminium);
  for(const x of [11.486,12.947,14.116])booth(f,x,-1.801);
  for(const x of [3.151,12.73]){
    const p=f.at(x,0,2.532);
    pole(p.x,p.y,.193,3.325,.038,metal,8);
    const point=(i,z)=>v(p.x+1.393*Math.cos(i*Math.PI/4),p.y+1.393*Math.sin(i*Math.PI/4),z);
    const peak=v(p.x,p.y,3.311);
    for(let i=0;i<8;i++){
      const a=point(i,2.754),b=point(i+1,2.754);
      tri(peak,a,b,ruby);
      tri(peak,b,a,ruby);
      quad(a,point(i,2.618),point(i+1,2.618),b,ruby);
      rod(peak,a,.014,bronze,5);
    }
    pole(p.x,p.y,.89,.965,.586,ash,16);
    pole(p.x,p.y,.202,.301,.307,dark,8);
    for(const side of [-1,1]){
      const u=x+side*.902;
      for(const r of [-.193,.193])for(const d of [2.291,2.719])
        rod(f.at(u+r,.211,d),f.at(u+r,.667,d),.026,metal,6);
      f.ledge(u-.211,u+.211,.64,.73,2.271,2.761,dark);
      f.ledge(u+side*.2-.032,u+side*.2+.032,.705,1.123,2.306,2.714,bronze);
      const q=f.at(u,0,2.532);
      block(q.x-.21,q.y-.21,q.x+.21,q.y+.21);
    }
    block(p.x-.425,p.y-.425,p.x+.425,p.y+.425);
  }
}
export function lowShops(f){
  room(f,0,6.892,1.398,1.253,3.169,0xbbc8b6,2.167);
  room(f,6.892,12.33,10.663,1.143,3.169,0xabaca7,2.801);
  room(f,12.33,f.width,15.241,1.157,3.169,0x98adb5,3.066);
  f.ledge(0,f.width,3.159,4.418,-.36,.113,opaque);
  f.ledge(0,f.width,4.321,4.51,-.413,.283,metal);
  for(const [a,b,m] of [[.149,6.739,green],[7.016,9.526,ruby],[9.526,12.205,denim],[12.482,18.345,teal]])
    f.ledge(a,b,2.521,3.189,-.329,.087,m);
  letters(f,'IMPERFECT',3.418,2.772,3.996,.316,.099,white);
  letters(f,'FRESH EATS',3.397,2.579,2.061,.119,.099,lit);
  letters(f,'DOLLAR',8.26,2.744,1.894,.266,.11,white);
  letters(f,'THRIFTY',10.863,2.744,2.163,.266,.11,white);
  letters(f,'VITE CLEANERS',15.394,2.742,4.411,.282,.109,white);
  for(const x of [.362,3.309,6.881,9.566,12.387,15.486,18.241]){
    f.ledge(x-.041,x+.041,3.413,3.631,-.134,1.418,dark);
    f.ledge(x-.348,x+.348,3.201,3.302,.624,.843,lit);
  }
  for(const t of [3.332,4.567,5.821])menu(f,t,-2.316,1.709);
  f.ledge(2.363,6.461,.173,1.271,-1.417,-.847,walnut);
  f.ledge(2.326,6.494,1.228,1.307,-1.491,-.719,light);
  f.ledge(3.412,6.312,1.319,1.701,-1.417,-.87,pane);
  till(f,2.893);
  for(const x of [7.639,8.682,11.661])booth(f,x,-1.985);
  f.ledge(7.881,9.623,.183,1.292,-1.532,-1.031,white);
  f.ledge(7.824,9.68,1.266,1.327,-1.663,-.927,denim);
  till(f,8.469);
  // Separate garment rack and counter. No display of the shoe shop
  // which announced its closure on 2 July 2026.
  f.ledge(15.983,18.294,.2,1.221,-1.547,-1.067,white);
  f.ledge(15.931,18.348,1.197,1.293,-1.612,-.967,teal);
  till(f,16.49);
  for(const start of [12.678,16.009]){
    rod(f.at(start,2.174,-2.417),f.at(start+1.964,2.174,-2.417),.035,aluminium);
    for(let i=0;i<8;i++){
      const x=start+.127+i*.238;
      f.ledge(x-.026,x+.022,1.991,2.188,-2.478,-2.359,aluminium);
      f.ledge(x-.089,x+.089,.654+.106*Math.cos(i),2.036,-2.697,-2.147,[denim,white,cream,bronze][i%4]);
    }
  }
}
export function towerShop(f,id){
  const w=f.width;
  if(f.n.x<.989||w<6.124||w>6.61)return false;
  if(id===139290&&f.o.y<391){
    room(f,0,w,4.621,1.258,3.166,0xc3c8ae);
    f.ledge(0,w,3.104,3.919,-.343,.21,green);
    letters(f,'SUB',4.227,3.308,1.522,.399,.219,mustard);
    letters(f,'WAY',2.631,3.308,1.531,.399,.219,white);
    f.ledge(.502,3.72,.173,1.249,-1.887,-1.017,walnut);
    f.ledge(.508,3.709,1.249,1.721,-1.816,-1.103,pane);
    for(let i=0;i<6;i++)f.ledge(.658+.476*i,1.062+.476*i,1.247,1.312,-1.652,-1.168,[green,mustard,ruby][i%3]);
    for(const t of [.816,2.011,3.206])menu(f,t,-3.214);
    booth(f,5.794,-1.832);
    return true;
  }
  if(id===139289&&f.o.y>407){
    room(f,0,w,2.189,1.203,3.083,0x997d6a);
    f.ledge(0,w,3.076,3.914,-.368,.262,dark);
    letters(f,'RALPHS',w/2,3.439,2.523,.349,.268,white);
    letters(f,'BARBER SHOP',w/2,3.171,2.142,.154,.269,cream);
    for(let i=0;i<12;i++)f.ledge(1.006,1.198,1.571+i*.069,1.642+i*.069,-.077,.227,[ruby,white,denim,white][i%4]);
    for(const t of [3.638,5.361]){
      f.ledge(t-.572,t+.572,1.07,2.493,-3.257,-3.134,bronze);
      f.panel(t-.507,t+.507,1.146,2.424,-3.11,new M(0x98b3b2,.536));
      f.ledge(t-.593,t+.593,.886,1.017,-3.167,-2.614,walnut);
      f.ledge(t-.079,t+.079,.212,.713,-1.631,-1.48,aluminium);
      f.ledge(t-.378,t+.378,.667,.837,-1.974,-1.168,bronze);
      f.ledge(t-.357,t+.357,.816,1.391,-1.971,-1.764,bronze);
    }
    return true;
  }
  return false;
}
