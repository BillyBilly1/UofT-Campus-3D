// 138557–62. McMaster Hall, Castle Memorial, the TELUS gatehouse,
// the stone auditorium and the stepped ravine gallery use separate datums.
import { modernHall } from './conservatory-koerner.js';
import { recitalHall } from './conservatory-mazzoleni.js';
import { portal } from './conservatory-carving.js';
import { mansard } from './conservatory-mansard.js';
import { studyBay, beam, red as brick, terra as red, accent, field, bevel as stone,
  base, foundation, grey, quarry, iron, cap, white, eave } from './conservatory-fabric.js';
import { conservatory as flight, threshold } from '../../../../simulation/campus/bloor.js';
import { B,M,X,Y,Z,v,place,face,quad,tri,rod,group,panel,span,arch,lip,zinc,oak,brass,
  cream,basalt,lead,glazing,emitter,inscription,door,pair,steps,pavement } from './detail.js';

function arcDoor() {
  const h = threshold(flight);
  steps(flight);
  portal();
  for (const s of pair) {
    const x = s * 1.77;
    B(s*2.166-.569,.096,.093,s*2.166+.569,2.546,h,foundation);
    B(s*2.193-.583,.133,h,s*2.193+.583,.673,5.531,brick);
    B(x - 0.98, -0.084, 0.1, x + 0.98, 0.34, h, basalt);
    for (const off of [0, 0.44]) {
      const p = v(s * (1.84 + off), -0.09, h);
      rod(p, v(p.x, p.y, 3.97), 0.18, red, 12, 0.158);
      for (const z of [h, 3.69]) B(p.x - 0.22, -0.351, z, p.x + 0.22, 0.23, z + 0.28, stone);
    }
    B(s*2.72-.255,-.226,.125,s*2.72+.253,.396,6.726,brick);
    place(v(2.791*s,s>0?.307:2.417),Y.scale(s),sideArch);
    B(s*2.682-.311,2.299,.024,s*2.682+.317,2.653,6.784,brick);
    B(s*2.573-.38,.33,.096,s*2.573+.379,2.512,2.492,base);
    B(s*2.684-.349,.292,2.451,s*2.684+.339,2.504,2.631,stone);
  }
  for (let i = 0; i < 24; i++) {
    const at = (j, y) => v(1.61 * Math.cos((j * Math.PI) / 24), y, 3.97 + 1.61 * Math.sin((j * Math.PI) / 24));
    const p = at(i, 0),
      q = at(i + 1, 0);
    quad(q, p, v(p.x, 0, 6.84), v(q.x, 0, 6.84), brick);
    quad(p, q, at(i + 1, 1.18), at(i, 1.18), basalt);
    tri(v(0, 1.18, 3.97), at(i, 1.18), at(i + 1, 1.18), glazing());
  }
  for (let i = 0; i < 3; i++) arch(0, 0, 3.97, 1.61 + 0.174 * i, 0.177, 0.253 - i * 0.071, i === 1 ? brick : red, 25);
  for (const s of pair) panel(Math.min(s * 1.61, s * 2.78), Math.max(s * 1.61, s * 2.78), 0, h, 6.84, brick);
  // Stained fanlight above two timber doors.
  stairHall(h);
  B(-1.613,1.126,3.962,1.613,1.413,4.075,oak);
  B(-1.648,1.192,h-.058,1.648,1.341,2.328,oak);
  door(0, 1.15, h, 3.22, 3.97 - h, oak);
  for (const s of pair) {
    B(s * 0.78 - 0.76, 1.102, h, s * 0.78 + 0.76, 1.18, h + 1.12, oak);
    arch(s * 0.69, 1.15, 4.078, 0.57, 0.052, 0.077, brass);
  }
  B(-1.7, 0.97, 3.79, 1.7, 1.18, 4.05, cream);
  inscription('IHNATOWYCZ HALL', -1.29, 0.95, 3.84, 2.58, 0.144, lead);
  // Stepped cheeks, not a gap in the sides of the landing.
  for(const side of pair){
    const x=side*2.439,y=-flight.landing-flight.n*flight.run;
    B(x-.224,-1.361,.035,x+.234,-.163,h+.089,base);
    B(x-.245,-1.381,h+.068,x+.252,-.144,h+.169,stone);
    for(const u of [-.203,.209]){
      const a=v(x+u,y,.174),b=v(x+u,-1.311,.176),c=v(x+u,-1.311,h+.099),d=v(x+u,y,.443);
      if(u>0)quad(a,b,c,d,foundation);else quad(a,d,c,b,base);
    }
    beam(v(x,y,.457),v(x,-1.344,h+.107),.116,.483,stone);
    B(x-.207,y,.154,x+.21,y+.168,.443,foundation);
    B(x-.214,-1.293,.147,x+.219,-.222,h+.112,foundation);
  }
  lip(-3.03, 3.03, 0, 6.86, 0.42, brick);
  for (let j = -10; j <= 10; j++) B(j * 0.27 - 0.086, -0.283, 6.25, j * 0.27 + 0.086, 0.02, 6.68, red);
  emitter(v(0, 0.36, 3.57), 4.3, 6, 0xffc37c, 2);
}

function sideArch(){
  // Open lateral lunettes and turned imposts behind the outer columns.
  const centre=1.048, r=.569, z=3.927;
  B(0,-.022,2.578,.479,.563,6.876,brick);
  B(1.617,-.022,2.578,2.156,.558,6.876,brick);
  B(.439,-.018,4.591,1.656,.492,6.924,brick);
  for(let i=0;i<16;i++){
    const p=(k,d)=>v(centre+r*Math.cos(k*Math.PI/16),d,z+r*Math.sin(k*Math.PI/16));
    const a=p(i,0),b=p(i+1,0);
    quad(b,a,v(a.x,0,4.631),v(b.x,0,4.631),brick);
    quad(a,b,p(i+1,.487),p(i,.487),accent);
    quad(p(i,.481),p(i+1,.481),v(b.x,.481,4.631),v(a.x,.481,4.631),brick);
  }
  arch(centre,-.027,z,r,.154,.136,red,15);
  arch(centre,-.021,z,r+.169,.143,.083,brick,17);
  for(const x of [.247,1.877]){
    B(x-.283,-.198,3.746,x+.274,.557,3.906,cap);
    B(x-.299,-.238,3.899,x+.293,.59,3.992,stone);
    B(x-.254,-.119,4.16,x+.257,.139,5.766,red);
  }
  for(const h of [5.916,6.155,6.584])B(-.096,-.196,h,2.22,.231,h+.084,red);
  for(let j=0;j<8;j++)B(.011+.274*j,-.196,6.212,.183+.274*j,.012,6.615,accent);
}
function stairHall(h) {
  // Exposed oak floor, tile border and the first turn of the enclosed
  // stair as seen behind the half-round fanlight on Bloor.
  const wall=new M(0xc4ae90,.25),wainscot=new M(0xaa7358,.0212),mat=new M(0x806b60,.251);
  B(-2.728,1.149,h-.18,2.746,10.041,h-.001,oak);
  B(-1.346,1.158,h-.004,1.326,3.553,h+.016,mat);
  B(-2.771,1.157,6.599,2.749,10.074,6.799,wall);
  B(-2.73,9.977,h,2.719,10.139,6.681,wall);
  for(const s of pair){
    B(1.579*s,1.188,h,1.773*s,3.477,5.867,wainscot);
    B(1.577*s,1.24,3.918,1.784*s,3.463,5.99,wall);
    for(const z of [1.512,2.852,3.106,3.824])B(1.558*s,1.124,z,1.739*s,3.56,z+.046,iron);
    B(s*2.57,3.48,h,s*2.753,10.157,6.638,wall);
    B(1.57*s,3.481,h,2.679*s,3.567,6.6,wall);
    B(2.468*s,3.577,h,2.712*s,9.939,h+.247,oak);
    for(const t of [4.069,6.597]){
      B(2.539*s,t-.083,3.174,2.601*s,t+.087,3.497,iron);
      B(2.465*s,t-.051,3.263,2.529*s,t+.062,3.45,cream);
    }
    const railingX=1.58*s;
    rod(v(railingX,5.314,2.293),v(railingX,9.069,4.171),.061,oak,8);
    for(let k=0;k<12;k++){
      const a=5.359+k*.31;
      rod(v(railingX,a,h+.158*k),v(railingX,a,2.309+.158*k),.028,oak,7);
    }
  }
  for(let k=0;k<12;k++){
    const y=5.348+k*.311,z=h+.158*(k+1);
    B(-1.653,y,z-.203,1.649,y+.316,z,oak);
    B(-1.673,y-.019,z-.059,1.663,y+.099,z+.014,cap);
  }
  B(-2.593,9.048,2.959,2.59,9.988,h+1.901,oak);
  emitter(v(-1.72,4.453,4.07),5.47,16.72,0xffdfa5,3);
  emitter(v(1.582,7.977,5.708),5.074,18.47,0xffdaa5,3);
}
function oldHall(){
  place(v(0,-3.59),X,arcDoor);
  B(-2.876,-3.603,6.708,2.873,-.936,6.937,brick);
  B(-2.542,-3.539,6.922,2.557,-1.035,6.988,lead);
  B(-2.9,-1.188,6.739,2.9,-.971,7.305,brick);
  // Distinct north profiles. The west pavilion is brought 0.9 m nearer
  // the street than the central row. Cornice breaks match the oblique view.
  const north=[
    [-11.11,-8.866,0,1,'plain'],[-8.866,-5.382,-.313,2,'paired'],
    [-5.382,-2.9,0,1,'plain'],[-2.9,2.9,-1.188,3,'central'],
    [2.9,5.45,0,1,'plain'],[5.45,8.898,-.313,2,'paired'],
    [8.898,10.6,0,1,'plain'],[10.6,13.866,-.9,2,'end'],
    [13.866,17.508,-1.111,2,'paired'],[17.508,20.13,-.9,1,'plain']
  ];
  for(let i=0;i<north.length;i++){
    const [a,b,y,n,type]=north[i];
    studyBay(v(a,y),v(b,y),n,type);
    const prev=i?north[i-1][2]:0;
    if(prev!==y){
      const top=type==='central'||north[i-1][4]==='central'?20.741:
        type==='paired'||north[i-1][4]==='paired'?19.647:eave;
      B(a-.066,prev,.073,a+.069,y,2.537,foundation);
      B(a-.068,prev,2.524,a+.071,y,top,brick);
      for(const z of [7.12,11.656,15.929])B(a-.103,y-.052,z,a+.093,prev+.054,z+.163,stone);
    }
  }
  // Projecting east window and the eastern stair at the south return.
  for(const [a,b,n,g] of [
    [[-19.22,9.32],[-19.22,-1.38],4], [[-19.22,-1.38],[-17.31,-3.28],1],
    [[-17.31,-3.28],[-13.01,-3.28],2,'paired'],[[-13.01,-3.28],[-11.11,-1.38],1],
    [[-11.11,-1.38],[-11.11,0],1,'end'],[[-21.1,16.812],[-22.9,15.035],1],
    [[-22.9,15.035],[-22.9,10.94],2,'paired'],[[-22.9,10.94],[-21.1,9.32],1],
    [[-21.1,9.32],[-19.22,9.32],1,'end']
  ])studyBay(v(...a),v(...b),n,g);
  // South face preserved inside the tall, glazed galleria.
  studyBay(v(20.13,-.9),v(20.13,17.74),8);
  studyBay(v(20.13,17.74),v(10.6,17.74),4);
  studyBay(v(10.6,16.812),v(2.89,16.812),3);
  studyBay(v(2.89,17.302),v(-2.89,17.302),3,'central');
  studyBay(v(-2.89,16.812),v(-21.1,16.812),8);
  B(10.461,16.763,.061,10.722,17.794,eave,field);
  B(-2.892,16.974,.08,2.891,17.311,7.176,brick);
  for(const x of [-2.89,2.89])B(x-.094,16.733,.071,x+.085,17.345,20.746,brick);
  for(const [x,y] of [[-11.02,.013],[-2.996,0],[3.042,0],[10.371,-.024],[13.654,-.915],[19.972,-.931]]){
    const p=v(x,y-.203,.201);
    rod(p,v(p.x,p.y,15.837),.072,lead,9);
    for(const h of [1.87,4.991,8.811,12.318,14.577]){
      rod(v(p.x,p.y,h),v(p.x,p.y,h+.092),.097,zinc,9);
      B(x-.055,p.y,h,x+.053,y+.016,h+.081,lead);
    }
    rod(v(p.x,p.y,.316),v(p.x,p.y-.171,.133),.079,lead,8);
    beam(v(p.x,p.y,15.779),v(x,y-.351,16.352),.133,.141,lead);
  }
  // Deep reveals can be seen from the atrium. No exposed back faces
  // between the stone wall and the restored entrance.
  for(const z of [1.249,7.003,11.49,15.815]){
    if(z>2)B(-19.111,1.994,z-.17,19.846,16.473,z,oak);
    else B(-16.873,10.127,z-.156,19.782,16.528,z,oak);
  }
  mansard();
}
export function royalConservatory() {
  group('Royal Conservatory of Music · 皇家音乐学院 / Ihnatowycz spire, Mazzoleni and Koerner halls');
  place(v(flight.x,597.62),X.scale(-1),oldHall);
  recitalHall();
  modernHall();
  pavement(745.97,600.98,751.54,620.43);
}
