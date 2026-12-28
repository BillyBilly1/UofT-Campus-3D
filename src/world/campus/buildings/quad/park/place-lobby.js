// Drive-through under the west end of Queen’s Park Place, and the
// recessed condominium entrance. The 62 is on the black metal drum
// over the doors. The granite garden sign is at the pavement.
import { M,B,v,quad,rod,pole,letters,segment,emitter,aluminium,brass } from '../../park-east/common.js';
import { rose,rowlock,returnBrick,rail,gasket,curb } from './place-house.js';

const pearl=new M(0xc0b9af,.0216),dark=new M(0x302b2c,.38),canopy=new M(0x322e2e,.44),
  line=new M(0x777171,.51),stone=new M(0x79635b,.0216),walnut=new M(0x6e4835,.0218),
  glass=new M(0x779094,-6),blind=new M(0x555656,.37928),
  fabric=new M(0x7f7166,.0218),light=new M(0xffebce,1.72),paper=new M(0xe2e3e0,.34),
  enamel=new M(0x343638,.49),soil=new M(0x393129,.0217),fern=new M(0x4b6339,.0217),
  granite=new M(0x685953,.0214);
const floor=.198;
function digits(f,u,z,h,d,pitch,m) {
  // Wide, chamfered numerals on the hood, separate metal faces.
  const pts=[
    [[8,8],[3,8],[1,6],[1,2],[2,1],[7,1],[8,2],[8,4],[7,5],[1,5]],
    [[1,6],[1,7],[2,8],[7,8],[8,7],[8,6],[7,5],[2,4],[1,3],[1,1],[8,1]],
  ];
  for(let i=0;i<pts.length;i++){
    const row=pts[i],p=k=>f.at(u+pitch*(1-i-(row[k][0]+.5)/10),z+h*row[k][1]/9,d);
    for(let j=0;j<row.length-1;j++){
      rod(p(j),p(j+1),h*.112,m,7);
      if(j!==0)rod(p(j),p(j).add(f.n.scale(-.031)),h*.091,m,6);
    }
  }
}
function lobbyDoors(f,u,d){
  const top=2.636;
  for(const s of [-1,1]){
    const x=u+s*.546;
    f.panel(x-.537,x+.537,floor+.064,top-.053,d,glass);
    for(const k of [-.504,.507])f.ledge(x+k-.038,x+k+.038,floor,top,d-.062,d+.051,rail);
    for(const [z,h] of [[floor,.145],[1.196,.079],[2.513,.126]])f.ledge(x-.542,x+.542,z,z+h,d-.083,d+.067,rail);
    const p=u+s*.193;
    rod(f.at(p,.827,d+.161),f.at(p,1.75,d+.161),.025,brass,8);
    for(const t of [.891,1.698])rod(f.at(p,t,d+.023),f.at(p,t,d+.17),.024,brass,7);
    f.panel(x-.458,x+.464,1.688,1.731,d+.013,pearl);
    f.ledge(u+s*1.154-.075,u+s*1.154+.076,.198,3.565,d-.116,d+.122,dark);
  }
  f.panel(u-1.118,u+1.118,top,3.569,d,glass);
  f.ledge(u-1.163,u+1.162,top-.027,top+.19,d-.061,d+.134,gasket);
  f.ledge(u-1.136,u+1.123,3.448,3.613,d-.096,d+.202,enamel);
  f.ledge(u-.232,u+.226,top+.021,top+.154,d+.126,d+.218,dark);
}
function globe(x,y,z){
  pole(x,y,z,3.621,.014,rail,6);
  pole(x,y,z-.071,z+.11,.164,brass,8,.061);
  pole(x,y,z-.261,z-.068,.19,light,10,.158);
  pole(x,y,z-.318,z-.257,.117,canopy,8,.196);
}
function front(){
  const f=segment([1274.89,37.881],[1264.617,37.881]);
  const u=4.912;
  B(1264.6,37.861,3.611,1274.934,44.631,4.378,rose);
  B(1264.578,37.814,.114,1275.064,44.534,floor,stone);
  B(1268.103,37.298,floor-.004,1271.943,40.184,floor+.013,dark);
  B(1264.558,43.497,floor,1274.948,43.708,3.683,walnut);
  for(let i=0;i<19;i++){
    const t=1264.801+.528*i;
    B(t-.023,43.407,floor,t+.022,43.527,3.564,stone);
  }
  // Stone desk and wood screen behind the lobby glass.
  B(1266.395,41.761,floor,1269.933,42.487,1.169,walnut);
  B(1266.284,41.708,1.16,1270.055,42.549,1.257,pearl);
  for(let j=0;j<13;j++)B(1266.48+j*.276,41.721,.267,1266.523+j*.276,41.794,1.14,stone);
  B(1269.119,42.092,1.265,1269.56,42.189,1.564,enamel);
  for(const x of [1266.909,1268.315,1269.632])globe(x,42.134,2.924);
  const low=2.972;
  for(const [l,r,n] of [[0,u-1.148,3],[u+1.148,f.width,4]]){
    f.ledge(l,r,floor,floor+.181,-.218,.053,stone);
    f.panel(l,r,floor+.179,3.619,-.041,glass);
    f.ledge(l,r,low,low+.103,-.112,.081,enamel);
    for(let j=0;j<=n;j++){
      const x=l+(r-l)*j/n;
      f.ledge(x-.047,x+.046,floor,3.669,-.151,.071,rail);
    }
  }
  lobbyDoors(f,u,-.057);
  lobbyDoors(f,u,-2.187);
  for(const s of [-1,1]){
    const x=u+s*1.193;
    f.ledge(x-.041,x+.038,floor,3.612,-2.351,-.191,gasket);
    f.ledge(x-.094,x+.094,3.499,3.63,-2.464,.089,rail);
  }
  // Access panel and buzzer on the right mullion.
  f.ledge(u-1.54,u-1.209,1.099,1.716,-.142,.134,enamel);
  f.ledge(u-1.498,u-1.241,1.126,1.692,.129,.15,line);
  f.panel(u-1.45,u-1.291,1.479,1.619,.157,gasket);
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
    const x=u-1.302-j*.055,y=1.211+i*.064;
    rod(f.at(x,y,.148),f.at(x,y,.169),.015,enamel,7);
  }
  for(const z of [1.171,1.315])f.panel(u-1.834,u-1.585,z,z+.093,.014,paper);
  emitter(v(1268.522,41.029,3.143),5.536,11,0xffdfb5);
  const west=segment([1264.617,37.881],[1264.617,43.592]);
  west.panel(0,west.width,floor,3.659,-.043,glass);
  for(const u of [0,1.433,2.876,4.307,5.726])west.ledge(u-.059,u+.057,floor,3.692,-.092,.053,enamel);
  for(const h of [.197,3.507])west.ledge(0,west.width,h,h+.134,-.121,.206,stone);
  for(const x of [1264.667,1274.745])B(x-.127,37.681,.159,x+.129,38.245,4.263,granite);
  // Black canopy narrows into the west pier. Short recessed strip lights.
  B(1266.413,33.763,3.15,1274.818,37.948,3.979,canopy);
  B(1266.331,33.706,3.948,1274.899,37.981,4.052,rail);
  B(1266.458,33.821,4.024,1274.785,37.918,4.096,dark);
  for(const x of [1267.163,1269.511,1271.831,1274.071]){
    B(x-.119,34.461,3.112,x+.124,37.431,3.158,gasket);
    for(const y of [34.722,35.758,37.091])pole(x,y,3.073,3.128,.109,light,9);
  }
  digits(f,u-.149,3.297,.536,4.173,.586,paper);
  digits(segment([1266.413,33.763],[1266.413,37.948]),2.159,3.324,.521,.071,.566,paper);
  emitter(v(1270.706,35.376,2.996),4.362,10,0xffdbad);
}
function pillar(x,y){
  B(x-.522,y-.438,.079,x+.517,y+.435,.425,stone);
  B(x-.479,y-.401,.389,x+.484,y+.411,4.311,rose);
  B(x-.509,y-.413,3.817,x+.519,y+.426,4.259,returnBrick);
  for(let i=0;i<9;i++){
    const h=.673+i*.326;
    B(x-.49,y-.406,h,x+.496,y+.418,h+.019,rowlock);
  }
}
function bins(f){
  const w=f.width;
  f.ledge(0,w,.123,4.317,-.419,.016,returnBrick);
  for(const [a,b] of [[.476,3.473],[4.388,7.371]]){
    f.ledge(a,b,.151,3.419,.013,.056,gasket);
    for(let j=0;j<15;j++){
      const z=.172+.201*j;
      f.ledge(a+.083,b-.087,z,z+.197,.053,.092,enamel);
      f.ledge(a+.079,b-.078,z+.176,z+.196,.079,.136,line);
    }
    for(const x of [a+.036,b-.034])f.ledge(x-.054,x+.052,.171,3.583,.036,.193,line);
    f.ledge(a-.141,b+.117,3.234,3.609,.071,.427,rail);
    f.ledge(a+.715,b-.681,3.627,3.712,.026,.174,light);
  }
}

function north(){
  const f=segment([1264.552,61.419],[1294.693,61.419]);
  bins(segment([1269.659,66.291],[1281.153,66.291]));
  for(const x of [1269.659,1281.153])B(x-.113,61.396,.142,x+.117,66.294,4.331,rose);
  for(const [a,b,count] of [[0,5.113,2],[16.6,30.148,4]]){
    f.ledge(a,b,.124,.644,-.236,.098,granite);
    f.ledge(a,b,3.298,4.342,-.319,.033,rose);
    f.panel(a,b,.613,3.31,-.217,glass);
    f.panel(a,b,.611,3.312,-1.718,blind);
    for(let j=0;j<=count;j++){
      const x=a+(b-a)*j/count;
      f.ledge(x-.104,x+.103,.372,3.427,-.241,.071,rail);
      if(j===0||j===count||j===2)f.ledge(x-.169,x+.171,.169,4.264,-.117,.117,rose);
    }
    for(let j=0;j<6;j++)f.ledge(a+.184,b-.182,.714+j*.43,.732+j*.43,-.241,-.159,line);
  }
  for(const x of [1264.627,1294.542]){
    const west=x<1270;
    const start=west?43.581:44.473;
    const p=segment([x,west?start:61.491],[x,west?61.491:start]);
    p.panel(0,p.width,.121,4.313,0,rose);
    for(const h of [.482,3.952])p.ledge(.04,p.width-.043,h,h+.284,-.056,.115,rowlock);
    p.ledge(3.472,4.692,.178,2.611,.006,.046,gasket);
    p.ledge(3.558,4.601,.221,2.529,.036,.065,line);
    p.ledge(3.712,4.466,1.407,2.362,.053,.081,blind);
    for(const j of [8.382,11.659]){
      p.ledge(j,j+2.773,.811,3.221,-.059,.108,gasket);
      for(let k=0;k<16;k++){
        const h=.896+.139*k;
        p.ledge(j+.077,j+2.688,h,h+.055,.063,.151,line);
      }
    }
  }
}
export const columns=[[1257.639,38.249],[1257.639,45.686],[1257.641,53.15],[1257.621,60.249],
  [1263.934,39.246],[1263.939,45.702],[1263.937,53.199],[1263.936,60.278]];
export function lobby(){
  front();
  north();
  for(const [x,y] of columns)pillar(x,y);
  for(const y of [38.107,45.685,53.189,60.249]){
    B(1256.833,y-.247,3.895,1264.746,y+.271,4.318,returnBrick);
    for(const x of [1259.72,1261.86]){
      B(x-.273,y-.129,3.824,x+.27,y+.135,3.936,rail);
      B(x-.241,y-.106,3.805,x+.233,y+.114,3.834,light);
    }
  }
}
