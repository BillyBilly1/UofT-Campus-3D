// 197 John. The low Garden Court wall is separate from the hall and
// leaves a narrow gate at the porch. A continuous footway passes in
// front of the old east tower door and the round terrace.
import {
  M,B,X,Y,Z,v,pi,tau,quad,tri,panel,place,span,emitter,
  rod,rodZ,beam,plate,slab,rim,frame,rect,div,mix,text,flasher,rainpipe,
  onyx,highGlass,black,clear,zinc,lead,alloy,ash,stone,shell,cream,sill,
  iron,brass,snow,ivory,warmWall,lamp,rubber,oak,cedar,walnut,pine,
} from './craft.js';

const old=new M(0xb5a17c,.0215),jamb=new M(0x635a53,.0212),brick=new M(0xa59176,.0215),
  white=new M(0xc8c5bb,.0214),knot=new M(0xbe8b5c,.0218),
  dark=new M(0x4e3f3b,.3791),pave=new M(0xaaa295,.0212),
  creamBrick=new M(0xb8a884,.0215),grey=new M(0x756e66,.0212),
  chalk=new M(0xc3b7a2,.0212),powder=new M(0x99a1a4,.194),
  accent=new M(0x632927,.0218),wine=new M(0x792f2e,.0218),
  cypress=new M(0x404e42,.0218),plaque=new M(0x282923,.399),
  trims=[new M(0x9f5a31,.0218),new M(0xac6538,.0218),new M(0xb96f3f,.0218),
    new M(0xb4693b,.0218),new M(0xb76b3f,.0218)],
  marble=[0x1b3342,0x8b9b97,0xdddace,0x67837f,0x304c56,0xa2b5b8].map(c=>new M(c,.46)),
  river=[0x235e77,0x266572,0x81aeab,0x558497,0xb0c7b6,0x586868,0x417068,0x936e4c].map(c=>new M(c,.487)),
  teal=new M(0x7bafa4,-7),mirror=new M(0x88a8b3,-8);

function patterned(x,u,z,t,y,slender,seed){
  const n=slender?13:7,h=slender?4:5;
  const a=slender?river:marble;
  function at(i,j){
    const s=j/h;
    const w=i===0||i===n?0:slender?.221*Math.sin(i*2.1+seed+s*2):.587*Math.cos(seed+i*.41+s*4.37);
    return v(x+(u-x)*(i+w)/n,y,z+s*(t-z));
  }
  for(let j=0;j<h;j++)for(let i=0;i<n;i++){
    quad(at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1),a[(i+seed+Math.round(j*.51))%a.length]);
  }
  panel(x,u,y-.027,z,t,slender?teal:mirror);
}
function slot(a,b,j) {
  B(a-.052,-.077,.331,b+.051,.126,.466,old);
  frame(a,b,.055,.436,3.132,.041,.083,accent);
  for(let k=0;k<7;k++){
    const z=div(k,7,.476,3.091),t=div(k+1,7,.476,3.091);
    if(k)B(a+.028,.059,z-.028,b-.029,.13,z+.025,wine);
    if(k>4)panel(a+.039,b-.039,.116,z+.014,t-.021,mirror);
    else patterned(a+.034,b-.032,z+.014,t-.019,.131,false,k+j+1);
  }
  panel(a,b,.815,.467,3.127,dark);
  for(let x of [a,b])B(x-.019,.071,.442,x+.022,.843,3.119,accent);
}
function woodEntry(c,a,b) {
  frame(a-.046,b+.046,.031,.313,2.717,.043,.108,walnut);
  for(let j=0;j<2;j++){
    const x=j?c+.003:a,u=j?b:c-.004,k=j?c+.264:c-.269;
    for(let i=0;i<9;i++){
      const l=div(i,9,x,u),r=div(i+1,9,x,u),m=trims[(i*3+j*4)%5];
      B(l,.089,.315,r-.002,.17,.715,m);
      B(l,.09,2.244,r-.002,.168,2.664,m);
      for(let [g,h] of [[l,Math.min(r,k-.08)],[Math.max(l,k+.088),r]]){
        if(h-g>.008)B(g,.088,.712,h-.002,.167,2.245,m);
      }
    }
    frame(k-.096,k+.103,.079,.701,2.262,.017,.048,walnut);
    for(let i=0;i<9;i++){
      const z=div(i,9,.716,2.244),h=div(i+1,9,.716,2.244);
      patterned(k-.078,k+.087,z,h,.141,true,1+i*2+j);
      if(i)B(k-.078,.105,z-.003,k+.087,.128,z+.004,lead);
    }
    for(let i=1;i<6;i++){
      const x=k-.08+.027*i;
      B(x-.002,.107,.719,x+.002,.117,2.245,zinc);
    }
    for(const z of [.489,1.167,1.854,2.444])rodZ(j?u:x,.058,z,z+.134,.016,lead,7);
  }
  B(c-.172,.066,1.175,c-.065,.099,1.614,brass);
  for(let z of [1.273,1.533])rod(v(c-.115,-.031,z),v(c-.115,.09,z),.017,brass,7);
  rodZ(c-.114,-.034,1.25,1.568,.02,brass,8);
  panel(a,b,.687,.347,2.69,dark);
}
export function porch(w){
  const c=w*.49,a=c-.847,b=c+.847;
  B(.002,.021,.151,w-.003,.52,.322,old);
  B(.001,.022,3.1,w-.002,.38,3.711,old);
  B(a,.017,2.666,b,.424,3.132,old);
  let last=0;
  for(const [i,[x,u]]of [[a-.83,a-.428],[a,b],[b+.437,b+.844]].entries()){
    B(last,.02,.313,x,.433,3.139,creamBrick);
    if(i===1)woodEntry(c,x,u);else slot(x,u,i);
    last=u;
  }
  B(last,.015,.312,w,.44,3.143,old);
  for(let j=0;j<21;j++){
    const x=div(j,21,a-.051,b+.041);
    B(x,-.008,2.697,x+.077,.058,2.973,[old,brick,creamBrick][(j*5+3)%3]);
  }
  const k=b+1.263;
  B(k-.374,-.031,1.755,k+.372,.04,2.507,plaque);
  frame(k-.372,k+.371,-.052,1.749,2.515,.022,.029,iron);
  for(let [s,z,l,h]of [['SAINT GEORGE',2.247,.643,.077],['THE MARTYR',2.148,.628,.076],
    ['ENTER',2,.327,.073],['AND',1.94,.147,.038],['WORSHIP',1.863,.475,.068]])
    text(s,k,-.044,z,l,h,brass);
  B(-1.601,-1.32,.192,w+.175,.394,.313,pave);
  for(let i=1;i<8;i++){
    const y=-1.322+i*.174;
    B(-1.582,y,.306,w+.148,y+.01,.316,grey);
  }
  B(-1.722,-1.454,3.178,w+.313,.594,3.525,white);
  B(-1.744,-1.499,3.444,w+.327,.596,3.611,lead);
  for(let [y,z,h,m]of [[-1.51,3.151,.074,powder],[-1.549,3.32,.075,ash],[-1.585,3.456,.053,white],[-1.607,3.489,.063,ash]]){
    B(-1.752,y,z,w+.337,-1.398,z+h,m);
    B(-1.752,y,z,-1.628,4.602,z+h,m);
  }
  for(let i=0;i<39;i++){
    const x=div(i,39,-1.666,w+.248);
    B(x,-1.451,3.141,x+.179,.14,3.183,white);
  }
  for(let x of [-1.423,w-.149]){
    B(x-.088,-1.391,.209,x+.096,-1.162,3.307,powder);
    B(x-.086,-1.397,.421,x-.053,-1.358,3.194,alloy);
    B(x-.212,-1.484,.182,x+.207,-1.069,.539,stone);
    B(x-.214,-1.486,.327,x+.211,-1.065,.338,grey);
    B(x-.234,-1.505,.488,x+.231,-1.041,.501,chalk);
    B(x-.174,-1.451,.501,x+.176,-1.123,.583,alloy);
    B(x-.141,-1.423,.571,x+.143,-1.131,.595,powder);
    for(let k of [-1,1])B(x+k*.076-.003,-1.394,.603,x+k*.076+.003,-1.386,3.137,lead);
    for(let t of [x-.154,x+.147])for(let y of [-1.419,-1.128])rodZ(t,y,.553,.598,.019,iron,6);
  }
  for(let x of [-.771,.702,3.678]){
    rodZ(x,-.762,3.107,3.15,.128,alloy,12);
    rodZ(x,-.765,3.099,3.127,.093,lamp,12);
  }
  emitter(v(c,-.747,3.017),4.721,.789,0xffd3a1);
}

function arcade(w){
  // Open upper arch around the narrow gate. Outside x = 632.56.
  const a=.326,b=w-.318,c=(a+b)/2,r=(b-a)/2;
  B(0,-.036,.154,a,.334,2.896,creamBrick);
  B(b,-.046,.139,w,.354,2.892,creamBrick);
  const arc=(t,y)=>v(c+r*Math.cos(t*pi),y,2.246+.432*Math.sin(t*pi));
  for(let i=0;i<16;i++){
    const t=i/16,u=(i+1)/16;
    const p=arc(t,-.053),q=arc(u,-.053);
    const l=arc(t,.31),k=arc(u,.31);
    quad(q,p,v(p.x,p.y,2.932),v(q.x,q.y,2.932),old);
    quad(p,q,k,l,chalk);
    quad(l,k,v(k.x,k.y,2.932),v(l.x,l.y,2.932),brick);
    beam(p,q,.072,.106,chalk,Y);
  }
  for(let x of [a-.109,b+.111]){
    B(x-.154,-.153,2.121,x+.15,.346,2.234,chalk);
    for(let j=-1;j<=1;j++)rodZ(x+j*.079,-.084,.193,2.151,.052,chalk,7);
  }
  // A closed, setback garden gate and stone-clad utility closet.
  for(let i=0;i<17;i++){
    const x=div(i,16,a+.013,b-.02);
    B(x-.021,.418,.267,x+.021,.483,2.079,iron);
    rodZ(x,.446,2.044,2.138,.022,iron,6,.006);
  }
  for(let z of [.32,1.637,2.017])B(a,.395,z,b,.497,z+.054,black);
  B(c-.055,.462,.926,c+.114,.566,1.059,lead);
}
function wall(w) {
  const c=w*.733,r=.399,t=1.936,base=.841;
  B(.005,-.128,.151,w-.007,.259,.716,grey);
  B(-.02,-.192,.649,w+.024,.287,.833,chalk);
  B(.003,-.125,.82,c-r,.235,2.491,jamb);
  B(c+r,-.127,.822,w-.004,.237,2.496,jamb);
  B(-.03,-.154,2.433,w+.033,.268,2.54,grey);
  for(let i=0;i<12;i++){
    const z=.827+i*.133;
    const x=i%2?.234:.042;
    B(.013,-.134,z,c-r-.017,-.107,z+.009,grey);
    B(c+r+.017,-.133,z,w-.013,-.105,z+.008,grey);
    for(let u=x;u<w;u+=.529)if(Math.abs(u-c)>.411)
      B(u,-.135,z,u+.006,-.108,z+.134,grey);
  }
  for(let s of [-1,1]){
    const at=(t0,y)=>v(c+s*r*(2*Math.cos(.867*t0)-1)*1.406-s*.158,y,
      t+.586*Math.sin(.867*t0)/Math.sin(.867));
    B(c+s*r-.032,-.143,.779,c+s*r+.034,.247,t+.019,chalk);
    for(let i=0;i<9;i++){
      const l=at(i/9,-.13),h=at((i+1)/9,-.13);
      const a=s===1?h:l,b=s===1?l:h,p=a.add(Y.scale(.364)),q=b.add(Y.scale(.364));
      quad(a,b,v(b.x,b.y,2.537),v(a.x,a.y,2.537),jamb);
      quad(q,p,v(p.x,p.y,2.537),v(q.x,q.y,2.537),jamb);
      quad(a,p,q,b,chalk);
      beam(a,b,.087,.061,grey,Y);
    }
  }
  B(c-r-.088,-.176,.743,c+r+.082,.235,base,pave);
  for(let i=0;i<13;i++){
    const x=div(i,12,c-r+.028,c+r-.022);
    const h=t+.522*Math.sqrt(Math.max(0,1-(x-c)**2/(r*r)));
    B(x-.013,.092,base,x+.014,.176,h,iron);
  }
  B(c-r,.09,1.491,c+r,.198,1.535,black);
  for(let i=0;i<79;i++){
    const u=div(i,79,.246,w-.191),length=.099+.521*Math.sin(i*.91)**4;
    const a=v(u,-.238,2.611),b=v(u+.149*Math.sin(1.327*i),-.265,2.521-length);
    beam(a,b,.012,.013,cypress,X);
    for(let j=0;j<8;j++){
      const q=mix(a,b,j/8),s=j%2===1?1:-1;
      const r=.071+.034*Math.sin(i+j*.597),l=q.add(v(s*r,-.041,.013)),p=q.add(v(s*r*.753,-.021,-.126));
      const m=[cypress,new M(0x556f3c,.232),new M(0x70914b,.221)][(i+j)%3];
      if(s<0)tri(q,l,p,m);else tri(q,p,l,m);
      tri(q,q.add(v(-s*.049,.011,.068)),l,m);
    }
  }
  for(let i=0;i<23;i++){
    const x=div(i,23,.317,w-.152),h=2.427-.518*Math.abs(Math.sin(i));
    if(i>12&&i<19)continue;
    for(let j=0;j<5;j++){
      const t=j*.057+i*2.45,x0=x+.073*Math.sin(t),z=div(j,4,2.549,h);
      const m=[cypress,new M(0x57643f,.23),new M(0x707549,.23)][(i+j)%3];
      const a=v(x0,-.102,z+.099),b=v(x0+.121,-.287,z-.073);
      quad(a,b,v(x0-.087,-.22,z-.17),v(x0-.154,-.182,z+.012),m);
    }
  }
}
export function courtyard(){
  span([615.245,-1278.861],[632.507,-1278.983],wall);
  span([632.508,-1279.714],[634.458,-1279.712],arcade);
  B(634.111,-1283.887,.167,635.874,-1279.697,3.189,chalk);
  // Utility door, narrow call buttons and the inset lower access plate.
  // The lettering of the two small exterior notices is unresolved.
  const steel=new M(0x4b4944,.337),facing=new M(0x918778,.0214);
  B(634.477,-1283.94,.316,635.46,-1283.801,2.602,steel);
  frame(634.431,635.498,-1283.968,.281,2.66,.044,.082,jamb);
  B(634.571,-1283.958,1.107,634.617,-1283.931,1.239,iron);
  rod(v(634.593,-1283.955,1.201),v(634.593,-1283.996,1.201),.024,alloy,8);
  for(let j=1;j<15;j++){
    const z=.193+j*.193;
    B(634.094,-1283.902,z,634.429,-1283.868,z+.012,grey);
    B(635.498,-1283.903,z,635.868,-1283.864,z+.014,grey);
    if(z>=2.667)B(634.397,-1283.902,z,635.511,-1283.864,z+.013,grey);
    B(634.103,-1283.897,z,634.147,-1279.806,z+.014,grey);
    for(let i=0;i<9;i++){
      const t=-1283.734+.45*i;
      B(634.102,t,z,634.127,t+.011,z+.194,grey);
    }
  }
  B(634.136,-1283.93,1.341,634.391,-1283.899,1.994,facing);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    const x=634.201+.129*i,z=1.604+j*.239;
    B(x-.043,-1283.945,z-.093,x+.042,-1283.92,z+.086,zinc);
    rod(v(x,-1283.938,z+.018),v(x,-1283.958,z+.018),.032,onyx,8);
    rod(v(x,-1283.958,z+.018),v(x,-1283.966,z+.018),.017,brass,8);
    B(x-.027,-1283.957,z-.063,x+.027,-1283.939,z-.045,grey);
  }
  B(634.263,-1283.963,1.352,634.386,-1283.934,1.461,iron);
  span([634.097,-1282.985],[634.097,-1283.777],w=>{
    B(.09,-.035,.667,.591,.013,1.213,facing);
    frame(.085,.603,-.047,.657,1.216,.03,.03,grey);
    tri(v(.142,-.049,.731),v(.536,-.049,.731),v(.325,-.049,1.115),chalk);
    for(let i=0;i<4;i++)B(.246+.066*i,-.069,.801,.269+.066*i,-.049,.851,grey);
    B(.109,-.067,1.627,.292,.018,1.917,steel);
    rod(v(.202,-.065,1.883),v(.202,-.081,1.883),.042,iron,7);
    B(.131,-.077,1.693,.265,-.067,1.752,alloy);
  });
  for(let [x,y,d]of [[634.168,-1283.919,0],[634.084,-1283.674,-1.571]]){
    place(v(x,y),v(Math.cos(d),Math.sin(d)),()=>{
      B(0,-.027,2.324,.196,.014,2.581,chalk);
      rod(v(.096,-.029,2.569),v(.096,-.007,2.569),.094,chalk,13);
      for(let k=0;k<3;k++){
        const h=2.361+k*.062;
        B(.019+k*.014,-.035,h,.177-k*.014,-.026,h+.019,steel);
      }
      B(.012,-.033,2.488,.181,-.024,2.531,grey);
    });
  }
  // Stone fan and path joints in the court. The half-circle is flush.
  const at=(t,r)=>v(631.691+r*Math.cos(tau*(t+.25)),-1270.874+r*Math.sin(tau*(t+.25)),.218);
  for(let k=0;k<20;k++){
    const s=k/40,u=(k+.976)/40;
    for(let j=0;j<4;j++){
      const a=j*.528,b=a+.514;
      if(j)quad(at(s,a),at(s,b),at(u,b),at(u,a),[pave,chalk,white][(j+k)%3]);
      else tri(at(s,0),at(s,b),at(u,b),pave);
    }
  }
  for(let i=0;i<16;i++){
    const y=-1277.602+i*.789;
    B(631.661,y,.206,634.035,y+.014,.217,grey);
  }
  for(let i=0;i<26;i++){
    const x=613.999+i*.677;
    B(x,-1278.727,.205,x+.011,-1277.545,.219,grey);
  }
  // Deck between the kitchen and garden path.
  B(631.318,-1253.745,.163,636.318,-1247.225,.293,jamb);
  for(let i=0;i<25;i++){
    const x=631.323+i*.199;
    B(x,-1253.744,.292,x+.193,-1247.224,.349,[knot,cedar,knot,pine][i%4]);
    for(let y of [-1253.654,-1247.337])rodZ(x+.101,y,.34,.354,.012,iron,5);
  }
  B(636.351,-1253.723,.126,636.636,-1247.181,.279,pave);
  for(let y of [-1252.41,-1251.114,-1249.821,-1248.511]){
    B(638.551,y,.187,641.152,y+.043,.224,jamb);
  }
}

