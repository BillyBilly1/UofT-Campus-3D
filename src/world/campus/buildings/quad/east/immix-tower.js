// IMMIX. T137687–95. The south wing stops halfway. The north wing
// stops below the crown. The broad east loggia bridges over the pool.
// Municipal 2017 Attachment 2 and measured roof lines with the completed
// building photographs. Module widths belong to the apartment stacks.
import { B,M,v,X,Y,Z,quad,face,plate,span,rect,rod,panel,group,iron,ash,zinc,lead,cream,grille } from '../../axis-north/fabric.js';
import { elevation,levels,roomLight,coping,housing,cooler,exhaust } from './assembly.js';
import { roofMembrane,duct,conduit } from './st-luke-craft.js';
import { strip,suites,reveal,fixCorner,ribbonRail } from './immix-screen.js';
import { westTip,westStep,westKnee,terraceWest,terraceEast,eastKnee,eastStep,
  roofSouth,roofTip,occupied,lobbyNorth,notch,corner,terraceNE,penthouse,mechanical,flyingBase,upperStreet } from './immix-site.js';
const lower=levels(flyingBase,62.15,16);
const mid=levels(62.15,110.95,16);
const upper=levels(110.95,121,3);
const lowerMid=[...lower,...mid.slice(1)];
const main=[...lowerMid,...upper.slice(1)];
const roofF=[...main,124.15];
const glassLine=lower[2],westNorth=upperStreet[3],wing=[1517.77,-249.84];
const slate=new M(0x454548,.431),gunmetal=new M(0x292c33,.392),rivet=new M(0x6e7175,.46);
const soffit=new M(0x88867f,.0214),stone=new M(0xb0ada4,.0214),white=new M(0xcccac2,.446);
const concrete=new M(0xa49f92,.0214),frit=new M(0xc4c7c7,.412),roof=new M(0x767470,.0219);
const metal=new M(0x7b7772,.436),reed=new M(0x80834f,.023),moss=new M(0x62683c,.024);
const bronze=new M(0x7b6654,.449),amber=new M(0xe4c992,1.203);
const terrace=new M(0x7c785a,.0219),block=new M(0x5c5a57,.0214);
function pier(a,b,z,t,skin=gunmetal){
  span(a,b,w=>{
    panel(0,w,0,z,t,skin);
    B(-.018,-.031,z,w+.013,.157,z+.127,slate);
    B(-.024,-.061,t-.139,w+.023,.141,t,rivet);
  });
}
function sideStack(a,b,edges,plan,d,bracket,etch=true){
  elevation(a,b,(w,fit)=>{
    strip(fit,0,w,edges,plan,d,etch,bracket);
    if(!d)return;
    fixCorner(fit,.11,d,edges);
    fixCorner(fit,w-.11,d,edges,-1);
  });
}
function south(){
  group('南侧分段退台 · IMMIX southern cutback and south terrace');
  const southVestibule=[...mid,...upper.slice(1)];
  elevation(westTip,roofSouth,(w,fit)=>{
    const l=2.978,r=w-3.181;
    const lining=59.59;
    // The unfenestrated centre, visible over 478, is the fire
    // separation on the boundary. The edge suites return around it.
    panel(l,r,.031,flyingBase,lining,block);
    const spacing=(r-l)/9;
    for(let j=0;j<9;j++){
      const x=l+j*spacing;
      panel(x+.036,x+spacing-.029,.005,flyingBase,lining,soffit);
      face(v(x+.024,-.053,flyingBase),Y.scale(.101),Z.scale(lining-flyingBase),slate);
      panel(x-.011,x+.039,-.061,flyingBase,lining,slate);
    }
    for(const z of lower.slice(1,-1)){
      B(l-.027,-.059,z-.102,r+.02,.144,z+.066,concrete);
      for(const x of [l+.028,r-.074])B(x-.046,-.109,z-.509,x+.047,.081,z+.313,rivet);
    }
    strip(fit,0,l,lower,[[3,'den']],1.129,false);
    strip(fit,r,w,lower,[[1,'corner'],[2,'den']],1.136,false);
    reveal(fit,l,1.183,flyingBase,62.15,false);
    reveal(fit,r,1.193,flyingBase,62.15,true);
    strip(fit,l,r,[59.59,62.15],[[3,'bed'],[4,'main'],[3,'den'],[3,'kitchen'],[4,'main'],[3,'bed']],1.179,true,[2,4]);
    B(-.011,-.057,62.024,w+.021,1.18,62.15,slate);
  });
  sideStack(westStep,eastStep,southVestibule,[[2.9,'bed'],[3.88,'main'],[2.57,'den'],
    [3.36,'main'],[3.81,'kitchen'],[3.76,'main'],[2.9,'bed'],[2.68,'den']],1.721,[2,5]);
  sideStack(westStep,westTip,lower,[[3.5,'main'],[3.013,'bed'],[3.4,'den']],1.244,[2],false);
  sideStack(roofSouth,roofTip,lower,[[4.1,'main'],[2.611,'kitchen'],[2.571,'bed']],1.61,[1]);
  pier(roofTip,occupied,12.301,62.151);
  // Low roof carries a green strip across the full south elevation.
  const p=[westTip,roofSouth,roofTip,occupied,eastStep,westStep];
  coping(p,62.128,slate,roof,.281);
  B(1518.043,-267.548,62.128,1541.744,-260.762,62.247,concrete);
  B(1518.169,-267.372,62.217,1541.552,-260.91,62.294,reed);
  for(const x of [1521.226,1528.916,1535.394,1540.117]){
    B(x-.193,-266.854,62.178,x+.207,-266.411,62.439,metal);
    exhaust(x,-266.629,62.392,.131,.319);
  }
  B(1543.973,-267.631,62.136,1546.296,-264.72,62.379,concrete);
  grille(1544.007,1546.221,-267.685,62.214,62.345,iron);
  B(1543.924,-267.679,62.361,1546.35,-264.642,62.421,white);
  conduit(1543.224,-260.362,1543.264,-266.093,62.311,.072);
  B(1528.124,-261.842,62.289,1528.302,-260.804,62.416,moss);
}
function yongeline(){
  group('钟楼上方的深阳台与跨柱玻璃 · IMMIX clock recess facing Yonge Street');
  const entrance=[...lower.slice(2,6)],small=[...lowerMid.slice(5),...upper.slice(1),125.15];
  // Behind the first two columns is the glazed fourth floor. A taller
  // five-part bay sits over the clock, above two round concrete columns.
  sideStack(occupied,notch,entrance,[[2.21,'den'],[2.39,'joint'],[2.42,'joint'],[2.22,'den']],0,[]);
  sideStack(occupied,notch,small,[[3.17,'bed'],[3.41,'main'],[2.648,'den']],1.648,[1],false);
  const eastOpen=[1545.386,-258.062],eastClose=[1545.317,-248.843];
  sideStack(eastOpen,eastClose,lower.slice(0,3),[[2.21,'den'],[4.386,'main'],[2.64,'dining']],0,[]);
  plate([eastOpen,occupied,notch,eastClose],glassLine,soffit,true);
  for(const [x,y]of [[1546.077,-257.438],[1546.011,-249.713]]){
    rod(v(x,y,12.126),v(x,y,glassLine-.133),.349,stone,16);
    rod(v(x,y,glassLine-.311),v(x,y,glassLine+.062),.386,slate,14);
    rod(v(x,y,12.373),v(x,y,12.551),.415,rivet,14);
  }
  B(1545.214,-258.131,glassLine-.222,1546.741,-248.786,glassLine+.093,gunmetal);
  B(1546.592,-258.124,glassLine-.166,1546.813,-257.79,125.199,gunmetal);
  B(1546.539,-249.084,glassLine-.163,1546.769,-248.715,124.415,gunmetal);
  B(1546.381,-258.101,125.081,1546.783,-248.677,125.263,slate);
  pier(eastStep,occupied,62.073,125.179,gunmetal);
  // A broad, deep loggia is recessed above the amenity deck.
  const p=[1545.241,-248.818],q=[1545.092,-231.85];
  sideStack(p,q,lower.slice(0,3),[[3.5,'main'],[3.26,'kitchen'],[4.118,'main'],[3.763,'den'],[2.236,'bed']],0,[]);
  const full=main.slice(2);
  sideStack(notch,corner,full,[[3.096,'bed'],[3.23,'main'],[2.595,'kitchen'],[3.511,'main'],[2.282,'den'],[2.27,'bed']],1.789,[1,3,5]);
  plate([p,notch,corner,q],glassLine-.056,slate,true);
  for(const [x,y]of [[1546.229,-246.571],[1546.376,-242.018],[1546.502,-237.81],[1546.607,-233.32]]){
    rod(v(x,y,12.207),v(x,y,glassLine-.086),.317,stone,14);
    rod(v(x,y,glassLine-.228),v(x,y,glassLine+.016),.356,rivet,14);
  }
  B(1546.738,-232.093,glassLine-.137,1547.022,-231.519,120.995,gunmetal);
  const rest=[1545.004,-220.872],windows=[[3.638,'main'],[3.198,'kitchen'],[4.137,'main']];
  sideStack(q,rest,lower.slice(0,3),windows,0,[]);
  sideStack(corner,lobbyNorth,lowerMid.slice(2),windows,1.328,[1],false);
  const overhang=[q,corner,lobbyNorth,rest];
  plate(overhang,glassLine-.067,slate,true);
  for(const [x,y]of [[1546.517,-229.353],[1546.484,-225.742],[1546.433,-221.963]]){
    rod(v(x,y,12.398),v(x,y,glassLine-.002),.329,stone,16);
    rod(v(x,y,glassLine-.188),v(x,y,glassLine-.019),.343,rivet,14);
  }
  span(lobbyNorth,rest,w=>{
    panel(0,w,0,flyingBase,glassLine,gunmetal);
    B(0,-.01,glassLine-.147,w,.101,glassLine+.009,slate);
  });
  B(1546.856,-231.769,12.307,1547.043,-231.391,110.943,gunmetal);
}
function laneway(){
  group('后巷分户和北面阳台 · IMMIX St Luke and Grosvenor apartment walls');
  sideStack(lobbyNorth,westNorth,lowerMid,[[2.387,'den'],[3.996,'main'],[3.733,'bed'],[2.806,'kitchen'],
    [3.33,'dining'],[3.649,'main'],[3.721,'den'],[3.43,'bed'],[2.483,'corner']],1.721,[2,4,6]);
  sideStack(westNorth,terraceWest,lowerMid,[[2.313,'den'],[3.413,'main'],[2.69,'bed']],1.222,[1]);
  sideStack(terraceWest,westKnee,main,[[2.769,'den'],[4.226,'main'],[2.591,'bed'],
    [3.12,'kitchen'],[4.11,'main'],[3.231,'bed']],1.641,[2,4]);
  B(1518.013,-229.921,flyingBase-.049,1518.369,-229.432,110.973,gunmetal);
  B(1518.247,-249.937,12.451,1518.503,-249.713,121.188,slate);
  pier(westKnee,wing,flyingBase,121.021);
  sideStack(wing,westStep,main,[[2.501,'joint'],[3.13,'main'],[2.619,'den']],1.446,[1],false);
  // West of the upper terrace a full-width dining room opens onto
  // the north roof. Floor-to-ceiling glass at the double-height step.
  sideStack(terraceEast,terraceWest,upper,[[2.671,'bed'],[3.791,'main'],[3.417,'kitchen'],[3.4,'dining'],
    [3.121,'main'],[3.422,'bed'],[3.753,'main'],[2.333,'den']],1.692,[2,5]);
  sideStack(terraceNE,terraceEast,upper,[[2.389,'den']],.791,[],false);
  pier(corner,terraceNE,110.807,121);
  const p=[terraceWest,terraceEast,terraceNE,corner,lobbyNorth,westNorth];
  coping(p,110.948,slate,roof,.394);
  B(1518.79,-228.733,110.952,1542.866,-221.622,111.033,concrete);
  B(1518.94,-228.631,111.008,1542.739,-221.712,111.117,reed);
  B(1542.883,-228.666,110.956,1546.409,-221.48,111.088,white);
  for(const x of [1519.563,1523.844,1532.056,1536.243,1541.527])exhaust(x,-222.777,111.084,.131,.406);
  B(1528.346,-225.479,111.113,1530.512,-222.406,111.192,moss);
}
function crown(){
  group('公寓露台和机房 · IMMIX separated roof and mechanical terraces');
  const cheek=[1541.72,-248.85],elbow=[1541.63,-238.05],back=[1519.84,-238.24];
  const p=[westKnee,wing,westStep,eastStep,occupied,notch,corner,terraceNE,terraceEast,terraceWest];
  roofMembrane(p,121.003,terrace);
  // Mechanical room with inset north step and an exposed maintenance gallery.
  const northWest=[1519.8,-234.12],northEast=[1541.59,-233.93];
  housing([back,elbow,northEast,northWest],120.94,124.15,metal,[1,2,3]);
  roofMembrane([[1544.27,-258.08],occupied,notch,eastKnee],125.134,roof,zinc);
  const [a,b,c,d,e,f]=mechanical;
  const [sw,se,r,k,l,m,n,t,o]=penthouse;
  const seWall=[c[0],-258.19],eastCut=[1544.209,d[1]];
  const northCut=[1517.783,a[1]];
  // The outdoor condenser well drops almost seven metres below the
  // surrounding green roof. Keep its full depth visible from above.
  for(const [j,u]of penthouse.entries()){
    const v=penthouse[(j+1)%penthouse.length];
    span(u,v,w=>{
      panel(.002,w-.001,.003,120.86,131.071,slate);
      if(w>2.473)grille(.344,w-.291,-.079,124.646,129.518,gunmetal);
      for(let x=.761;x<w-.041;x+=1.49)B(x-.039,-.117,121.134,x+.037,.144,130.857,metal);
      B(-.022,-.079,130.922,w+.033,.126,131.171,white);
      B(-.061,-.119,131.116,w+.054,.21,131.236,zinc);
    });
  }
  for(const [j,u]of mechanical.entries())span(mechanical[(j+1)%mechanical.length],u,w=>{
    panel(0,w,.017,124.008,131.034,metal);
    if(w>1.01)grille(.109,w-.094,-.061,126.116,130.073,gunmetal);
    B(-.071,-.092,130.892,w+.069,.123,131.044,white);
  });
  plate([sw,seWall,c,b],130.998,concrete);
  plate([sw,b,a,northCut],130.998,concrete);
  plate([c,seWall,se,eastCut,d],130.974,reed);
  plate([f,e,d,eastCut,r,k,l,m,n,t,o,northCut,a],130.987,reed);
  B(1525.08,-250.248,130.972,1527.423,-242.578,131.161,concrete);
  B(1525.613,-250.003,131.137,1526.943,-243.146,131.237,moss);
  for(const [x,y]of [[1538.996,-243.251],[1537.284,-243.292],[1535.834,-243.322],
    [1533.373,-243.249],[1537.562,-254.347],[1539.217,-254.291],[1541.277,-254.246]])
    exhaust(x,y,130.932,.208,.392);
  // T137695 marks the open western terrace of the fan bank at 124.15 m.
  // The roof around the machinery is retained as an upstand on three sides.
  roofMembrane(mechanical,124.15,metal,lead);
  for(const [l,r]of [[a,b],[b,c],[c,d],[e,f]])span(l,r,w=>{
    B(0,.019,124.13,w,.167,124.79,white);
    B(-.036,-.037,124.774,w+.048,.211,124.857,zinc);
  });
  for(const x of [1519.028,1520.909,1522.801,1524.734,1526.631]){
    cooler(x,-255.681,124.21,1.681,2.022,1.236,1);
    B(x+.416,-256.272,124.163,x+1.204,-255.574,124.683,rivet);
  }
  duct([[1519.083,-252.827],[1529.596,-252.827],[1529.616,-257.241]],124.314,.497,.557);
  conduit(1520.229,-256.817,1527.984,-256.766,124.35,.162);
  B(1530.331,-251.92,131.024,1532.201,-248.957,131.977,white);
  B(1530.249,-251.996,131.866,1532.304,-248.924,132.106,slate);
  grille(1530.652,1531.945,-251.96,131.182,131.79,iron);
  conduit(1526.202,-250.656,1530.647,-250.614,131.186);
  for(const [a,b]of [[notch,corner],[corner,terraceNE],[terraceEast,terraceWest],[terraceWest,westKnee]]){
    elevation(a,b,(w,fit)=>ribbonRail(fit,0,w,.138,121.109,false));
  }
}
export function immixTower(){
  south();
  yongeline();
  laneway();
  crown();
}
