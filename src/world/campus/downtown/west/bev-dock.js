// The two conventional Bike Share stations near AGO and Beverley Manor.
// The kiosk is made here because the sign and the local inset are
// different from the one at St George Street.
import {scene} from '../../../../engine/geometry/context.js';
import {inscription} from './letter.js';
import {stepThrough} from '../../streets/share.js';
import {M,B,v,X,Y,Z,pi,tau,span,place,group,panel,quad,tri,text,frame,div,
  rod,rodZ,beam,swept,Dice,black,lead,iron,snow,onyx,rubber,alloy,zinc,
  ivory,sill,ash,stone,oak,clear} from './craft.js';
import {dockOrigin,dockAxis,kiosk,dockBays,locked,axle,
  johnOrigin,johnAxis,johnTerminal,johnBays,johnLocked} from './bev-dock-plan.js';

const powder=new M(0x25282d,.31),matte=new M(0x393a3a,.33),
  charcoal=new M(0x3d4143,.339),brushed=new M(0x878b8b,.521),
  screen=new M(0x252936,.547),glass=new M(0x4a5863,-7.47),
  lit=new M(0xbadccc,1.582),green=new M(0x17815f,.372),
  read=new M(0x70db90,1.478),off=new M(0x657269,.21),
  white=new M(0xe8ebe8,.247),teal=new M(0x295f6c,.38),
  mapPaper=new M(0xd7cdb9,.281),street=new M(0xf4f1e7,.229),
  woodlot=new M(0x88ad6a,.237),panelGlass=new M(0x253150,.47);
const s=Math.SQRT1_2;
function bay(x,parked,index,station=7027){
  B(x-.385,-.191,-.018,x+.385,.184,.041,powder);
  B(x-.379,-.184,.038,x+.379,.171,.057,charcoal);
  for(let t of [x-.329,x+.321])for(let y of [-.136,.125])
    rodZ(t,y,.054,.074,.019,brushed,6);
  place(v(x,0),v(s,s),()=>{
    B(-.184,-.157,.054,.194,.164,.09,iron);
    for(let i of [-1,1]){
      const u=i*.119;
      B(u-.059,-.121,.085,u+.062,.125,.767,charcoal);
      B(u-.044,-.132,.389,u+.048,-.081,.728,brushed);
      B(u-.038,-.14,.138,u+.038,-.104,.386,matte);
      B(u-.027,-.146,.645,u+.017,-.123,.674,white);
    }
    B(-.086,.058,.077,.086,.147,.699,matte);
    B(-.099,.034,.526,.112,.128,.757,onyx);
    B(-.109,-.123,.688,.113,.083,.769,powder);
    B(-.187,-.138,.749,.19,.144,.857,black);
    B(-.194,-.145,.832,.193,.154,.88,powder);
    B(-.097,-.156,.717,.096,-.137,.819,onyx);
    B(-.064,-.171,.759,.067,-.148,.786,parked?off:read);
    for(let y of [-.066,.044])B(-.124,y,.879,.121,y+.014,.887,brushed);
    text((index<9?'0':'')+(index+1),.124,-.149,.781,.054,.031,snow);
  });
  if(parked)parkedBike(v(x+axle(index)[0],axle(index)[1],.006),station*100+11+index*378);
}
function parkedBike(at,seed){
  const first=scene.v.length;
  stepThrough(at,v(-s,s),new Dice(seed));
  // The standard saddle ends with a 0.13 mm polar ring. At these world
  // coordinates a single float32 y increment is 0.122 mm. Give just
  // the two tiny rings a half-millimetre bearing before translation.
  // Their centres and all seats, frames and tires retain their positions.
  const pts=[];
  let lo=Infinity;
  for(let i=first;i<scene.v.length;i++){
    const vertex=scene.v[i];
    if(Math.abs(vertex.gloss-.132)>1e-6)continue;
    const p=vertex.p;
    lo=Math.min(lo,p.z);pts.push(p);
  }
  for(const z of [lo,lo+.056]){
    const ring=pts.filter(p=>Math.abs(p.z-z)<.000001);
    if(!ring.length)continue;
    const x=(Math.min(...ring.map(p=>p.x))+Math.max(...ring.map(p=>p.x)))*.5;
    const y=(Math.min(...ring.map(p=>p.y))+Math.max(...ring.map(p=>p.y)))*.5;
    for(let p of ring){
      p.x=x+(p.x-x)*5;p.y=y+(p.y-y)*5;
    }
  }
}

function inset(){
  // OpenStreetMap contributors, ODbL. Street tangents clipped to this
  // kiosk's own extent, with label sizes adjusted for a legible inset.
  // The reach of narrower paths through Grange Park is schematic.
  B(-.379,-.171,.598,.378,-.146,1.546,mapPaper);
  const x=u=>(u-512.336)*.001108,z=y=>1.073+(y+1056.977)*.001108;
  const at=(u,y,d=-.18)=>v(x(u),d,z(y));
  const fill=(a,b,c,d,m)=>B(x(a),m===woodlot?-.174:m===teal?-.176:-.178,z(b),x(c),-.169,z(d),m);
  fill(525,-1273,649,-1093,woodlot);fill(536,-1105,637,-1068,woodlot);
  fill(515,-1075,687,-984,teal);fill(644,-1169,688,-1078,teal);
  fill(545,-1241,578,-1188,mapPaper);fill(529,-1195,596,-1163,mapPaper);
  for(const [xa,ya,xb,yb,size] of [
    [182,-739,698,-741],[182,-1373,395,-1375],[700,-853,182,-852],
    [729,-1472,729,-1450],[699,-795,842,-794],[502,-1090,235,-1092],
    [235,-1092,182,-1096],[630,-1187,704,-1187],[596,-644,597,-741],
    [304,-644,310,-1299],[590,-1296,591,-1472],[235,-1092,234,-1009],
    [798,-1242,842,-1242],[833,-644,837,-794],[376,-1472,376,-1451],
    [182,-1299,219,-1299],[232,-1299,384,-1299],[384,-1299,408,-1308],
    [408,-1308,504,-1309],[423,-1252,423,-1308],[396,-1303,395,-1451],
    [791,-795,800,-1450],[504,-1296,706,-1295],[182,-1203,503,-1204],
    [498,-644,504,-1451,.016],[696,-644,708,-1450,.014],
    [182,-966,772,-968,.02],[772,-968,805,-979,.02],[805,-979,842,-979,.02],
    [182,-1451,842,-1449,.02],
  ]){
    const w=size??.0085;
    const a=at(xa,ya,-.178-w*.39),b=at(xb,yb,-.178-w*.39);
    const f=b.sub(a).cross(Y).unit().scale(w*.5);
    quad(a.sub(f),b.sub(f),b.add(f),a.add(f),street);
  }
  for(let [u,y,name,w,h,m]of [[346,-934,'DUNDAS W',.146,.023,black],
    [601,-1028,'AGO',.082,.031,snow],[591,-1139,'GRANGE',.104,.023,black],
    [338,-1416,'QUEEN W',.137,.021,black],
    [753,-716,'N',.046,.04,black]])
    text(name,x(u),-.193,z(y),w,h,m);
  inscription('BEVERLEY',at(469,-799,-.194),Z,X.scale(-1),.137,.021,black);
  tri(at(735,-678,-.191),at(769,-678,-.191),at(752,-648,-.191),black);
  rod(at(512,-1057,-.177),at(512,-1057,-.203),.023,green,12);
  rod(at(512,-1057,-.203),at(512,-1057,-.211),.009,white,10);
}
function ticket(john=false){
  const number=john?'7542':'7027';
  B(-.521,-.206,-.011,.531,.218,.084,powder);
  B(-.445,-.149,.071,.444,.151,2.284,matte);
  for(let u of [-.44,.44])B(u-.033,-.157,.083,u+.031,.171,2.308,powder);
  B(-.482,-.146,2.237,.486,.156,2.317,black);
  B(-.39,-.176,1.804,.39,-.146,2.187,powder);
  text(john?'QUEEN ST W':'BEVERLEY ST',-.039,-.198,2.112,.568,.088,white);
  text(john?'JOHN ST':'DUNDAS ST W',-.033,-.196,1.982,.58,.077,white);
  text(number,-.203,-.194,1.87,.25,.057,white);
  rod(v(.305,-.171,2.119),v(.305,-.197,2.119),.061,green,14);
  rod(v(.305,-.197,2.119),v(.305,-.204,2.119),.029,white,14);
  B(-.405,-.179,1.569,.408,-.164,1.756,green);
  text('BIKE SHARE TORONTO',.004,-.197,1.667,.699,.066,white);
  if(john)johnInset();else inset();
  B(-.413,-.198,.286,.419,-.153,.557,black);
  for(let i=0;i<5;i++)B(-.339,-.214,.351+.036*i,.088-.048*(i%2),-.201,.359+.036*i,brushed);
  B(.199,-.201,.325,.369,-.191,.502,white);
  for(let i=0;i<7;i++)for(let j=0;j<6;j++)if(((i*37+j*17)%5)>1){
    const a=.213+i*.021,t=.339+j*.024;
    B(a,-.209,t,a+.017,-.202,t+.021,onyx);
  }
  place(v(0,.176),X.scale(-1),()=>{
    B(-.391,-.007,.417,.39,.038,1.957,teal);
    text('BIKE SHARE',0,-.022,1.773,.658,.116,snow);
    text('TORONTO',0,-.023,1.618,.519,.099,snow);
    for(let x of [-.173,.171]){
      const line=[];
      for(let i=0;i<=18;i++){
        const a=tau*i/18;
        line.push(v(x+.119*Math.cos(a),-.031,1.081+.119*Math.sin(a)));
      }
      swept(line,.009,.017,snow,Y);
    }
    const p=v(-.173,-.034,1.083),r=v(.171,-.034,1.083),
      h=v(-.061,-.034,1.26),b=v(-.013,-.034,1.082),t=v(.114,-.034,1.241);
    for(let [a,c]of [[p,b],[b,h],[p,h],[b,t],[h,t],[t,r]])beam(a,c,.011,.018,snow,Y);
    text(number,0,-.034,.634,.381,.127,snow);
  });
  rodZ(0,.022,2.294,2.972,.046,charcoal,8);
  const at=(x,y,z)=>v(x,y,2.986+.56*y+z);
  quad(at(-.547,-.372,0),at(.547,-.372,0),at(.547,.37,0),at(-.547,.37,0),panelGlass);
  quad(at(-.547,-.372,-.033),at(-.547,.37,-.033),at(.547,.37,-.033),at(.547,-.372,-.033),lead);
  for(let i=0;i<=6;i++){
    const x=div(i,6,-.541,.542);
    beam(at(x,-.383,-.008),at(x,.385,-.008),i%6?.014:.037,i%6?.019:.057,brushed,X);
  }
  for(let y of [-.379,.376])beam(at(-.561,y,-.013),at(.558,y,-.013),.047,.039,alloy,Z);
}

export function beverleyDock(){
  group('Beverley / Dundas W · Bike Share Toronto 7027');
  place(v(...dockOrigin,.211),v(...dockAxis),()=>{
    for(let [i,x]of dockBays.entries())bay(x,locked.includes(i),i);
    place(v(kiosk,0),X,()=>ticket());
  });
}

function johnInset(){
  // This kiosk faces John. Keep north up and the viewer's location at
  // the centre, including the staggered west end of Queen's cross streets.
  B(-.379,-.171,.598,.378,-.146,1.546,mapPaper);
  const x=u=>(u-583.19)*.001145,z=t=>1.093+(t+1431.91)*.001145;
  const at=(u,t,d=-.182)=>v(x(u),d,z(t));
  const fill=(a,b,c,d,m)=>B(x(a),m===woodlot?-.174:m===teal?-.176:-.178,z(b),x(c),-.169,z(d),m);
  fill(525,-1273,649,-1093,woodlot);fill(536,-1105,637,-1068,woodlot);
  fill(515,-1075,687,-1049,teal);fill(644,-1169,688,-1078,teal);
  fill(545,-1241,578,-1188,mapPaper);
  for(const [a,b,c,d,w=.0085] of [
    [255,-1092,505,-1090],[510,-1241,595,-1241],[624,-1190,702,-1188],
    [302,-1041,311,-1300],[253,-1299,410,-1309],[399,-1308,395,-1451],
    [414,-1308,506,-1308],[500,-1040,505,-1451,.014],
    [253,-1373,394,-1375],[506,-1374,590,-1375],
    [503,-1296,704,-1295],[590,-1296,588,-1451,.013],
    [699,-1039,707,-1451,.014],[797,-1040,806,-1450,.014],
    [639,-1382,710,-1381],[705,-1298,805,-1297],[806,-1371,912,-1372],
    [255,-1451,912,-1450,.021],
    [260,-1451,258,-1601],[371,-1451,371,-1600],
    [512,-1451,510,-1602],[583,-1451,581,-1602,.013],
    [738,-1451,736,-1602],[808,-1451,805,-1601,.014],
  ]){
    const p=at(a,b,-.178-w*.39),q=at(c,d,-.178-w*.39);
    const h=q.sub(p).cross(Y).unit().scale(w*.5);
    quad(p.sub(h),q.sub(h),q.add(h),p.add(h),street);
  }
  text('GRANGE',x(592),-.192,z(-1138),.123,.024,black);
  text('QUEEN W',x(423),-.193,z(-1490),.173,.03,black);
  text('N',x(857),-.193,z(-1174),.048,.039,black);
  inscription('JOHN',at(630,-1358,-.194),Z,X.scale(-1),.097,.022,black);
  tri(at(837,-1142,-.191),at(877,-1142,-.191),at(857,-1094,-.191),black);
  rod(at(583,-1432,-.178),at(583,-1432,-.205),.026,green,12);
  rod(at(583,-1432,-.205),at(583,-1432,-.21),.01,white,10);
}
export function johnDock(){
  group('John / Queen W · Bike Share Toronto 7542');
  place(v(...johnOrigin,.139),v(...johnAxis),()=>{
    for(let [i,x]of johnBays.entries())bay(x,johnLocked.includes(i),i,7542);
    place(v(johnTerminal,0),X,()=>ticket(true));
    plankSeat();
  });
}

// The south map case, backrest boards, open under-seat bays and worn
// timber show up in the 207.3–209.2 eastbound sequence. The artwork
// on the map case had faded almost completely at this date.
function plankSeat(){
  const pine=[0x89513b,0x9d6245,0x9a6f54,0x7e4430,0x875337].map(c=>new M(c,.0218));
  const orange=new M(0xc34522,.0219),under=new M(0x573e32,.0218);
  for(let i=0;i<=20;i++){
    const x=-10.52+i*.911;
    B(x-.048,.306,-.009,x+.049,.765,.456,under);
    B(x-.038,.324,.431,x+.039,.425,.921,pine[3]);
    if(i%2===0)for(let j=0;j<3;j++){
      const t=.388+j*.156;
      rodZ(x,t,.503,.511,.013,iron,7);
    }
  }
  for(let i=0;i<10;i++){
    const a=-10.569+i*1.822,r=a+1.816;
    for(let j=0;j<3;j++){
      const t=.307+j*.161;
      B(a,t,.452,r,t+.153,.506,pine[(2*i+3*j)%5]);
    }
    for(let j=0;j<2;j++){
      const z=.684+j*.139;
      B(a,.422,z,r,.476,z+.132,pine[(i+j)%5]);
      for(let x of [a+.071,a+.964,r-.067])
        rod(v(x,.472,z+.066),v(x,.483,z+.066),.011,iron,7);
    }
    B(a,.302,.951,r,.482,.985,pine[(2*i+1)%5]);
  }
  place(v(-10.775,.093),Y.scale(-1),()=>{
    B(-.509,-.127,-.007,.51,.131,.103,black);
    B(-.494,-.121,.086,.489,.113,2.039,orange);
    B(-.508,-.136,.33,.509,-.117,2.047,powder);
    B(-.469,-.144,.363,.474,-.13,1.781,new M(0xc3c5c8,.0219));
    for(const side of [-1,1]) B(.484*side-.012,-.149,.354,.484*side+.013,-.128,1.805,lead);
    text('QUEEN ST W',-.093,-.15,1.962,.58,.059,white);
    rod(v(.216,-.15,1.929),v(.243,-.15,1.994),.004,white,6);
    text('JOHN ST',-.19,-.15,1.872,.392,.06,white);
    text('TORONTO',.291,-.13,.163,.261,.043,white);
    for(const z of [.237,1.928])
      rod(v(.381,-.12,z),v(.381,-.155,z),.058,green,13);
  });
}
