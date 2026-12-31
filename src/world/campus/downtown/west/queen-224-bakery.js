// Queen elevation (#184 eastbound 295.4–307.0). The second doorway
// at 226 serves upstairs; do not continue the sales window through it.
import {M,B,v,X,Y,Z,pi,tau,div,place,rod,rodZ,beam,frame,fittedDoor,emitter,
  panel,quad,tri,tube,lead,ash,brass,alloy,walnut,glass,clear,ivory,zinc,snow,
  granite,onyx,black,ice,cream,text} from './craft.js';
import {lowercase,contour} from './queen-type.js';
import {mcEast} from './queen-224-plan.js';
import {kiln,paleKiln,lowerGlass,band,interior} from './queen-224-east.js';
import {ink,smoked,sideGlazing,paleLight,glassLight,whiteMetal,linen} from './queen-joinery.js';
const crystal=new M(0xb0c1c6,-8.365),silk=new M(0x19191d,.0212),basalt=new M(0x25242a,.0212),
  grout=new M(0x55545a,.0212),merlot=new M(0x773d32,.0212),
  enamel=new M(0x323039,.391),oxide=new M(0x825133,.0212),
  pastry=new M(0xc9863a,.0218),butter=new M(0xe6ad5b,.0218),
  flour=new M(0xefe4d8,.0218),cocoa=new M(0x583227,.0218),
  card=new M(0xb8997a,.0218),mint=new M(0x29775d,.0218),
  fine=new M(0xeee5d6,.428),gilt=new M(0xd2ae63,.493),
  glossy=new M(0xf4ddaa,.521),lit=new M(0xffdd94,1.665),
  pearl=new M(0xffedcc,1.573),counterTop=new M(0x905239,.0212),
  ironBlue=new M(0x37383e,.396),tinLight=new M(0xb8ad9a,.396);
function method(){
  B(21.521,0,.107,21.813,2.816,3.788,kiln);
  B(23.932,.001,.109,24.244,2.712,3.744,paleKiln);
  B(23.927,.031,.315,23.986,.889,3.05,kiln);
  B(21.791,-.006,2.964,23.945,.685,3.66,kiln);
  B(21.799,.053,2.906,23.944,3.242,2.993,ink);
  B(21.902,.025,.324,23.887,.634,.332,merlot);
  for(const x of [21.989,22.485,22.981,23.477])B(x,.026,.33,x+.005,.626,.335,grout);
  frame(21.82,23.939,.613,.318,2.957,.046,.081,ironBlue);
  for(let k=0;k<2;k++){
    const x=21.854+k*1.027;
    panel(x,x+1.028,.653,.342,2.923,lowerGlass);
    B(x,.618,.338,x+1.024,.714,.399,band);
    B(x,.611,2.85,x+1.024,.727,2.947,band);
    const b=k?x+.137:x+.885;
    rodZ(b,.567,.835,1.956,.016,alloy,9);
    for(const z of [.898,1.859])rod(v(b,.567,z),v(b,.675,z),.013,alloy);
  }
  B(21.796,.716,.224,21.907,4.41,2.961,ink);
  B(23.817,.774,.211,23.948,4.417,2.966,ink);
  for(let j=0;j<13;j++){
    const z=.329+.174*j,y=1.014+j*.244;
    B(21.884,y,.239,23.854,y+.244,z,interior);
    B(21.884,y-.013,z-.019,23.856,y+.035,z+.005,tinLight);
  }
  B(21.715,4.085,.19,23.91,4.356,4.749,ink);
  B(22.011,.459,2.823,22.211,.596,2.921,onyx);
  B(21.907,.157,.335,22.036,.481,.618,ink);
  lowercase('methodfive',22.874,-.087,3.227,1.986,.244,whiteMetal,.133,.015);
  for(let x of [21.994,22.542,23.119,23.718])
    rod(v(x,.01,3.204),v(x,-.092,3.204),.013,lead,6);
  lowercase('methodfive',23.28,.622,1.754,.751,.085,snow,.113,.02);
  B(23.227,.617,1.201,23.821,.62,1.218,whiteMetal);
  B(23.888,.118,1.148,23.946,.238,1.367,ironBlue);
}
function sign(x,y,z,w,h,inkColor,small=false){
  lowercase('Marvelous',x-.032*w,y,z,w*.806,h,inkColor,.067,.029,.267);
  if(small)lowercase('by Fred',x+w*.214,y,z-h*1.236,w*.356,h*.581,inkColor,.074,.002,.221);
  const at=(u,vz)=>v(x+u*w,y,z+vz*h);
  contour(at,[[-.437,-.26],[-.559,-.76,-.421,-.714],[.001,-.69,.348,-.561]],.047*h,.021,inkColor);
}
function badge(x,y,z,w){
  for(const t of [-1,1]){
    const b=x+t*w*.403;
    B(b-.1,y-.022,z-.117,b+.099,y+.043,z+.12,gilt);
    B(b-.077,y-.036,z-.078,b+.071,y-.018,z+.087,ink);
    for(let i=0;i<4;i++)B(b-.076+i*.042,y-.044,z-.068,b-.063+i*.042,y-.022,z+.057,gilt);
    B(b-.106,y-.048,z+.043,b+.109,y-.024,z+.073,gilt);
    for(const n of [-1,1])rodZ(b+n*.079,y-.041,z+.049,z+.156,.017,glossy,7);
  }
}
function blade(){
  const x=32.93,y=-.699,b=3.363,cy=3.716,r=.357;
  for(const h of [3.491,3.782]){
    B(x-.032,-.43,h-.031,x+.031,.132,h+.029,onyx);
    B(x-.049,-.032,h-.083,x+.053,.075,h+.08,black);
  }
  B(x-.056,y-r,b,x+.057,y+r,cy,ink);
  const node=(s,a)=>v(x+s*.0567,y+r*Math.cos(a),cy+r*Math.sin(a));
  for(let i=0;i<18;i++){
    const a=pi*i/18,d=pi*(i+1)/18;
    quad(node(1,a),node(-1,a),node(-1,d),node(1,d),ink);
    tri(v(x+.0567,y,cy),node(1,a),node(1,d),ink);
    tri(v(x-.0567,y,cy),node(-1,d),node(-1,a),ink);
  }
  for(const s of [-1,1])place(v(x+s*.057,y),Y.scale(s),()=>{
    sign(0,-.026,3.769,.707,.111,glossy,true);
    for(let i=0;i<16;i++){
      const a=div(i,16,-r,r);
      tri(v(a,-.001,b+.019),v(a+.044,-.001,b+.019),v(a+.021,-.001,b+.061),glossy);
    }
  });
  B(x-.089,y-r-.021,b-.034,x+.089,y+r+.022,b+.024,gilt);
  B(x-.081,y-r-.018,b-.042,x+.081,y+r+.018,b-.032,lit);
}
function avenue(){
  B(24.212,-.011,.093,31.342,.248,.854,grout);
  for(let i=0;i<12;i++){
    const l=div(i,12,24.209,31.322);
    B(l,-.052,.119,l+.584,.113,.828,i===6||i===11?silk:basalt);
  }
  B(24.201,-.082,.825,31.353,.267,.861,black);
  B(24.204,-.018,.86,31.36,.14,.893,enamel);
  panel(24.23,31.356,.026,.893,3.413,lowerGlass);
  for(let i=0;i<=3;i++){
    const x=div(i,3,24.226,31.324);
    B(x-.007,.011,.87,x+.008,.145,3.417,band);
  }
  for(const x of [27.789,28.44]){
    B(x-.233,-.074,.436,x+.231,-.024,.671,alloy);
    for(const d of [-.116,.116]){
      const u=x+d;
      rod(v(u,-.066,.537),v(u,-.117,.537),.067,lead,11);
      rod(v(u,-.116,.537),v(u,-.155,.537),.065,alloy,11,.051);
      rod(v(u,-.153,.537),v(u,-.163,.537),.038,zinc,6);
      B(u-.038,-.096,.642,u+.046,-.071,.65,onyx);
    }
  }
  B(30.967,.031,.897,31.27,.046,1.239,whiteMetal);
  B(30.97,.022,1.096,31.267,.037,1.238,mint);
  text('PASS',31.119,.019,1.143,.19,.057,snow);
  B(31.314,-.016,.217,31.43,.604,.851,black);
  place(v(31.345,0),Y,()=>sideGlazing(.019,.659,.017,.847,3.421,black,1,0,lowerGlass));
  B(33.122,.002,.129,mcEast,.648,3.611,enamel);
  fittedDoor(31.347,33.163,.639,.22,2.697,black,lowerGlass,true);
  sideGlazing(31.352,33.153,.642,2.686,3.461,onyx,2,0,lowerGlass);
  B(33.213,-.034,1.011,33.378,.022,1.196,alloy);
  rod(v(33.293,-.029,1.102),v(33.293,-.058,1.102),.056,ash,10);
  rodZ(32.222,.539,.713,2.015,.017,onyx);
  B(24.188,-.08,3.384,33.518,.216,3.64,basalt);
  B(24.191,-.201,3.478,33.539,.251,3.585,onyx);
  B(24.186,-.238,3.56,33.537,-.056,3.61,enamel);
  B(24.19,-.167,3.607,33.526,.163,3.661,band);
  B(31.342,-.211,3.306,mcEast,.692,3.428,silk);
  for(const x of [31.736,32.567])rodZ(x,.084,3.292,3.318,.071,lit,10);
  for(const x of [26.437,31.013]){
    const l=x-2.117,b=x+2.117;
    B(l,-.084,3.661,b,.069,4.299,silk);
    B(l-.045,-.143,4.27,b+.034,.083,4.341,onyx);
    B(l-.031,-.125,3.642,b+.037,-.008,3.699,black);
    badge(x,-.106,3.991,4.131);
    sign(x,-.127,3.987,2.335,.222,glossy);
    lowercase('by Fred',x+.721,-.131,3.83,.62,.088,glossy,.078,.062,.221);
  }
  blade();
}
function eastGlass(){
  const s=-.492,t=10.366;
  B(s,.012,3.572,t,.274,4.672,paleKiln);
  B(s,-.027,.116,t,.218,.657,basalt);
  B(s,-.062,.612,t,.226,.667,onyx);
  B(s,-.053,3.378,t,.203,3.62,black);
  B(s,-.148,3.499,t,.239,3.571,band);
  let prev=s;
  for(const [l,r]of [[-.492,1.461],[1.716,4.576],[4.798,7.656],[8.101,10.366]]){
    sideGlazing(l,r,.021,.656,3.412,onyx,1,0,lowerGlass);
    if(l>s)B(prev-.013,-.014,.591,l+.014,.251,3.445,onyx);
    prev=r;
  }
  B(10.26,.019,.181,10.373,6.433,4.187,interior);
  B(2.497,-.074,3.831,8.372,.024,4.328,silk);
  sign(5.243,-.101,4.102,3.197,.282,glossy,true);
}
export function bakeryFront(){
  place(v(0,-1.083),X,()=>{method();avenue();});
  place(v(mcEast,0),Y,eastGlass);
  counters();
}

// qmarv0 / qmarv5. Two rows and a low gallery of pendants hang
// directly above the pastry case. The faceted lobes hang from the
// outside of the swept arms; no separate detail mesh needed at night.
function chandelier(x,y){
  rodZ(x,y,2.185,3.773,.036,gilt,9);
  rodZ(x,y,3.631,3.769,.234,gilt,14,.161);
  rodZ(x,y,2.298,3.124,.127,brass,12,.184);
  const drop=(p,r,l,m)=>{
    const n=5,c=p.sub(Z.scale(l*.631)),b=p.sub(Z.scale(l));
    const at=i=>c.add(v(r*Math.cos(tau*i/n),r*Math.sin(tau*i/n)));
    for(let j=0;j<n;j++){
      const u=at(j),t=at(j+1);
      tri(u,t,p,j%3===1?glossy:m);
      tri(t,u,b,j%3===0?pearl:m);
    }
  };
  for(const [k,n,r,h]of [[0,18,1.091,2.857],[1,13,.775,2.693],[2,8,.411,2.465]]){
    const at=(j,d,z)=>v(x+d*Math.cos(tau*(j+.16*k)/n),y+d*Math.sin(tau*(j+.16*k)/n),z);
    for(let j=0;j<n;j++){
      const p=at(j,r,h);
      tube([at(j,.11,h+.14),at(j,.5*r,h-.073),at(j,.78*r,h-.099),p],.012,gilt,5);
      rod(p,p.add(Z.scale(.121)),.031,brass,6);
      rod(p.add(Z.scale(.119)),p.add(Z.scale(.215)),.034,lit,7,.009);
      const c=at(j+.5,r*.978,h-.112);
      tube([p,c,at(j+1,r,h)],.007,glossy,5);
      drop(p,.027,.229+.016*(j%4),gilt);
      drop(c,.036,.188+.027*(j%3),fine);
      for(const s of [.25,.75]){
        const d=at(j+s,r*.978,h-.056);
        drop(d,.022,.092+.027*((j+Math.round(4*s))%3),glossy);
      }
      const f=at(j,.739*r,h-.197);
      tube([at(j,.223,h+.079),f,at(j+1,.731*r,h-.106)],.007,gilt,5);
      drop(f,.028,.185+.047*(j%2),j%2?fine:pearl);
      drop(at(j,.782*r,h-.099),.023,.271,glossy);
      drop(at(j,.496*r,h-.071),.027,.177,gilt);
    }
  }
  drop(v(x,y,2.241),.086,.191,gilt);
  emitter(v(x,y,2.741),3.166,9.5,0xffd883);
}
function goods(x,y,z,w,n,pastryColor){
  const pitch=w/n;
  for(let i=0;i<n;i++){
    const u=x+pitch*(i+.5),radius=Math.min(pitch*.423,.111);
    const q=.048+(i%3)*.005;
    rodZ(u,y,z,z+q,radius*.842,pastryColor,8,radius);
    rodZ(u,y,z+q-.002,z+q+.031,radius,i%5===2?flour:butter,8,radius*.524);
    if(i%3===0)rodZ(u,y,z+q+.031,z+q+.038,radius*.21,cocoa,6);
  }
}
function retailRoom(){
  // The inset black diamonds are set into the cream tiles along the
  // customer aisle. Do not carry the pattern into the service corridor.
  for(let i=0;i<15;i++)for(let j=0;j<13;j++){
    const x=24.672+i*.601,y=-.479+.608*j;
    if(x<31.03&&y>1.359)continue;
    const p=v(x,y,.231);
    quad(p.sub(X.scale(.088)),p.sub(Y.scale(.088)),p.add(X.scale(.088)),p.add(Y.scale(.088)),silk);
  }
  // Recessed drink shelf, next to the final glass showcase. This is an
  // actual recess in the front of the counter, not a picture over it.
  B(29.66,1.527,.209,30.852,2.434,.516,basalt);
  B(29.665,1.506,.494,30.867,2.328,.531,counterTop);
  B(29.645,1.943,.511,30.852,2.434,1.145,silk);
  for(const x of [29.672,30.807])B(x,1.509,.508,x+.043,2.418,1.148,enamel);
  for(let j=0;j<4;j++)for(let i=0;i<13;i++){
    const x=29.768+i*.082,y=1.607+j*.091,h=.731+.021*((i*3+j*4)%4);
    const m=[merlot,mint,crystal,butter,cocoa][(Math.floor(i/3)+Math.floor(j/3))%5];
    rodZ(x,y,.526,h,.036,m,6);
    rodZ(x,y,h-.017,h+.028,.036,m,6,.013);
    rodZ(x,y,h+.023,h+.079,.014,m,6);
    rodZ(x,y,h+.074,h+.096,.017,i===9?gilt:fine,6);
    if(!j)rodZ(x,y,.576,.658,.037,i<6?cream:merlot,6);
  }
  B(29.632,1.508,1.061,30.866,2.38,1.154,onyx);
  B(29.827,1.704,1.208,30.459,2.181,1.309,black);
  B(29.969,1.977,1.304,30.313,2.113,1.546,onyx);
  B(29.868,1.886,1.488,30.435,1.987,1.854,enamel);
  panel(29.901,30.401,1.879,1.512,1.827,smoked);
  // Upper box shelving, offset from the end of the sales counter.
  B(28.737,4.979,.218,30.423,5.633,3.74,ink);
  for(let j=0;j<5;j++){
    const z=1.596+j*.38;
    B(28.717,4.521,z,30.457,5.082,z+.048,black);
    for(let i=0;i<6;i++){
      const x=28.745+i*.281;
      B(x,4.569,z+.048,x+.271,5.004,z+.311,j===4?card:flour);
      B(x-.005,4.558,z+.287,x+.274,5.018,z+.329,cream);
      B(x+.018,4.549,z+.076,x+.251,4.577,z+.262,linen);
      rod(v(x+.131,4.556,z+.176),v(x+.131,4.534,z+.176),.061,[gilt,cocoa,mint,merlot][(i+3*j)%4],9);
    }
  }
  B(27.318,4.589,.213,28.721,5.632,3.741,flour);
  for(const [word,z,w]of [['Merveilleux',2.845,1.17],['Incroyable',2.529,1.034],['Sans Gluten',2.183,1.062]]){
    lowercase(word,27.964,4.582,z,w,.128,oxide,.067,.046,.245,.008);
  }
  for(let i=0;i<108;i++){
    const t=-.217+i*.095;
    B(32.632,t,3.451,32.76,t+.061,3.571,cream);
    if(i<61)B(24.184+i*.138,-.056,3.518,24.247+i*.138,.048,3.621,cream);
  }
  B(32.604,-.298,3.529,32.759,10.302,3.589,flour);
  B(24.168,-.2,3.527,32.669,.026,3.561,fine);
}
function counters(){
  B(24.133,-.858,.143,33.431,10.334,.228,linen);
  B(24.073,-.784,3.75,33.387,10.319,4.713,ivory);
  B(23.873,-.963,.199,24.111,10.991,4.973,ivory);
  B(24.089,9.10,.185,33.361,10.411,4.096,linen);
  B(24.223,-.697,3.605,33.205,-.127,3.771,cream);
  B(32.662,-.302,3.552,33.452,10.342,3.779,ivory);
  for(const x of [25.517,27.637,29.791,31.948]){
    rodZ(x,-.392,3.589,3.621,.065,paleLight,9);
    for(const y of [4.094,7.625])rodZ(x,y,3.735,3.767,.077,paleLight,9);
  }
  for(let i=0;i<62;i++)B(24.273+i*.144,-.142,3.592,24.343+i*.144,-.048,3.671,ivory);
  // Main case and marbled counter, facing down Queen.
  retailRoom();
  B(24.249,1.527,.22,29.67,2.433,1.145,basalt);
  B(24.223,1.474,1.143,30.903,2.489,1.216,counterTop);
  B(24.302,1.494,.24,30.839,1.559,.33,onyx);
  for(let i=0;i<5;i++){
    const c=24.824+i*1.088;
    frame(c-.454,c+.454,1.512,.371,1.06,.013,.031,gilt);
    rodZ(c+.507,1.502,.301,1.14,.023,brass,7);
  }
  for(const x of [24.352,27.016,29.652]){
    for(const d of [1.586,2.293])rodZ(x,d,1.197,1.953,.013,brass,6);
    B(x-.015,1.567,1.916,x+.016,2.316,1.942,gilt);
  }
  for(const [i,h]of [1.242,1.467,1.695].entries()){
    B(24.335,1.561,h,29.672,2.362,h+.022,i?black:cocoa);
    B(24.339,1.556,h-.008,29.672,1.571,h+.023,brass);
    for(let j=0;j<3;j++){
      const a=24.486+1.708*j;
      goods(a,1.766,h+.022,1.539,7+i-j,[pastry,cocoa,flour,butter][(i+2*j)%4]);
      B(a+.913,1.569,h+.023,a+1.097,1.601,h+.137,flour);
      for(let r=0;r<2;r++)B(a+.936,1.565,h+.081+.017*r,a+1.043,1.573,h+.086+.017*r,cocoa);
    }
  }
  panel(24.35,29.659,1.549,1.212,1.942,crystal);
  B(24.314,1.535,1.931,29.674,2.373,1.947,crystal);
  // Product bags and stacked pastry boxes in the west display.
  B(24.413,.207,.219,26.489,.634,1.876,walnut);
  B(24.372,.19,1.874,26.541,.729,1.902,ink);
  for(let i=0;i<5;i++){
    const x=24.466+.413*i,h=2.319-.057*(i%3);
    B(x,.264,1.902,x+.346,.452,h,card);
    B(x+.017,.251,1.994,x+.107,.268,2.077,merlot);
    tube([v(x+.07,.31,h),v(x+.106,.297,h+.101),v(x+.219,.297,h+.107),
      v(x+.265,.319,h)],.006,brass,5);
  }
  B(24.292,4.207,.223,25.135,8.881,3.606,enamel);
  for(let i=0;i<6;i++){
    const z=1.203+i*.391;
    B(24.947,4.268,z,25.719,8.872,z+.057,black);
    for(let j=0;j<9;j++){
      const y=4.29+j*.491;
      B(25.128,y,z+.057,25.641,y+.466,z+.364,linen);
      rod(v(25.639,y+.247,z+.21),v(25.646,y+.247,z+.21),.079,[gilt,cocoa,mint,merlot][(i+3*j)%4],9);
    }
  }
  B(30.027,2.427,.213,30.881,7.743,1.056,onyx);
  B(29.945,2.394,1.033,30.927,7.836,1.109,counterTop);
  B(29.931,2.597,1.101,30.912,5.726,1.133,gilt);
  for(let j=0;j<4;j++){
    const t=2.845+j*.723;
    B(30.44,t-.239,1.143,30.828,t+.281,1.163,cream);
    for(let d of [-.123,.019,.158])
      rodZ(30.661,t+d,1.163,1.261,.054,j===1?cocoa:butter,8,.042);
  }
  // The hanging chandelier is fully enclosed by the bakery glass.
  chandelier(28.192,2.289);
}

