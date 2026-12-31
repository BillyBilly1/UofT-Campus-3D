// Queen and Beverley. 2021 stepped footprint 423886, LiDAR MP127,
// 2025 orthophoto and May 2026 street footage. The gabled crosswing,
// lowered apron and small northwest roof have distinct eave lines.
import {M,B,X,Y,Z,v,div,quad,tri,rod,tube,rodZ,place,span,group,beam,rim,slab,
  frame,flasher,rainpipe,airUnit,iron,ash,zinc,lead,snow,alloy,cream,walnut,onyx} from './craft.js';
import {pitch,sash,utility,sideGlazing,whiteMetal,linen,tin,coke,
  narrowAlley,smoked,ink,greenGlass,paleLight} from './queen-joinery.js';
import {storeOrigin,storeAxis,party,eastWall,sideA,sideB} from './queen-272-plan.js';
import {counterfront} from './queen-272-shop.js';

const masonry=new M(0x403d40,.0215),render=new M(0x3f3b3e,.0214),
  graphite=new M(0x393941,.0218),fascia=new M(0x36373e,.417),
  border=new M(0x605a5f,.41), dark=new M(0x24232c,.33),
  umber=new M(0x814734,.0215), slate=new M(0x414448,.0213),
  weathered=new M(0x535258,.0213), membrane=new M(0xb5b1aa,.0213),
  soft=new M(0x99928a,.0213),plaster=new M(0xc8c3b4,.0214),
  view=new M(0x98aebd,-7.47), blind=new M(0x968e81,.0218),
  north=new M(0x735345,.0215);
const [se,elbow,edge,ne,notch,nw]=eastWall;
function upper(){
  B(.024,.163,3.769,12.913,5.826,4.058,plaster);
  B(.172,.224,5.783,12.754,4.339,5.966,linen);
  B(.021,4.277,3.866,12.827,5.496,5.935,smoked);
  B(6.264,.162,3.86,6.458,4.335,5.928,plaster);
  // Four hung windows. The narrow central light divider has survived
  // the change of store. The stone stools are independent of the sash.
  let end=0;
  for(let [i,[x,w]]of [[2.204,1.062],[4.999,1.125],[7.447,1.094],[10.572,1.133]].entries()){
    const a=x-w*.5,b=x+w*.5;
    B(end,0,3.888,a,.424,6.019,render);
    B(a,0,3.888,b,.453,4.329,render);
    B(a,0,5.859,b,.439,6.055,render);
    frame(a-.053,b+.053,-.043,4.303,5.945,.066,.124,graphite);
    B(a-.113,-.171,4.246,b+.117,.117,4.328,border);
    B(a-.133,-.178,4.309,b+.129,.197,4.347,fascia);
    B(a-.097,-.088,5.871,b+.105,.173,5.953,graphite);
    sash(x,4.341,5.872,w,graphite,2,.492,view,.041,i===2?smoked:plaster);
    const shade=[4.507,4.824,5.297,4.641][i];
    B(a+.065,.329,shade,b-.072,.389,5.801,blind);
    B(a+.063,.319,shade-.022,b-.069,.369,shade+.029,ash);
    rodZ(x,2.08,5.527,5.87,.009,lead,6);
    rodZ(x,2.08,5.436,5.555,.161,paleLight,10,.102);
    end=b;
  }
  B(end,0,3.899,13.018,.41,6.048,render);
  for(let [z,h,d,m]of [[3.712,3.829,.137,fascia],[3.824,3.932,.213,graphite],
    [3.927,4.057,.241,border],[4.052,4.096,.263,fascia],[5.838,5.936,.107,graphite],
    [5.917,5.992,.169,dark],[5.982,6.046,.234,fascia]])
    B(-.006,-d,z,13.041,.221,h,m);
  rainpipe(6.477,-.064,4.047,5.981,.041,graphite,fascia);
  B(6.384,-.159,5.775,6.551,.083,5.942,graphite);
}
// The peak occurs at y=3.55 and the rear roof stops at the raised
// membrane about 9.5 m from 276. Do not send the slope through the flat.
function queenRoof(){
  const h=7.631, ridgeY=3.551;
  const f=(x,y)=>v(x,y,6.0714-.003*x+.4456*y);
  const r=(x,y)=>v(x,y,9.4852-.0049*x-.5059*y);
  const west=f(-.035,-.193),east=f(13.104,-.193),u=f(13.048,ridgeY),l=f(-.035,ridgeY);
  quad(west,east,u,l,slate);
  const a=r(9.575,ridgeY),b=r(13.048,ridgeY),c=r(13.011,7.167),d=r(9.516,7.167);
  quad(a,b,c,d,slate);
  beam(west,east,.081,.134,fascia,Z);
  beam(l,u,.112,.173,weathered,Z);
  beam(east,u,.093,.114,fascia,X);
  beam(b,c,.094,.141,fascia,X);
  beam(c,d,.079,.133,fascia,Z);
  for(let i=1;i<=18;i++){
    const y=div(i,19,-.193,ridgeY);
    beam(f(-.014,y),f(13.083-.0146*y,y),.017,.032,i%3?slate:weathered,Z);
    beam(r(9.548,7.104-y),r(12.943,7.104-y),.017,.028,weathered,Z);
  }
  // Solid end gables and the sloped-to-flat step keep the attic closed.
  const g=[v(13.018,0,6.049),v(12.966,ridgeY,h+.021),v(12.915,7.016,5.902)];
  for(let i=0;i<2;i++){
    const p=g[i],q=g[i+1];
    beam(p,q,.178,.277,fascia,X);
    beam(p.sub(Z.scale(.11)),q.sub(Z.scale(.11)),.185,.074,graphite,X);
  }
  tri(g[0],g[2],g[1],render);
  quad(v(13.018,0,5.695),v(12.915,7.016,5.695),g[2],g[0],render);
  tri(v(-.009,0,5.772),v(-.027,ridgeY,7.657),v(-.035,ridgeY,5.772),render);
  B(.045,.234,5.722,12.784,6.887,5.938,render);
  B(5.616,2.991,7.023,6.581,4.329,8.037,umber);
  for(let z of [7.829,7.992])B(5.577,2.952,z,6.632,4.368,z+.067,umber);
  B(5.553,2.943,8.033,6.658,4.383,8.147,plaster);
  B(5.622,3.029,8.141,6.583,4.304,8.179,ash);
  for(let y of [3.354,3.93]){
    rodZ(6.071,y,8.123,8.246,.138,umber,9);
    rodZ(6.071,y,8.244,8.264,.106,onyx,9);
  }
}
const foot=4.098,top=7.516;
function apron(){
  const toe=y=>sideA[0]+(sideB[0]-sideA[0])*(y-sideA[1])/(sideB[1]-sideA[1]);
  const edgeAt=(y,t)=>v(toe(y)-2.268*t,y,foot+(top-foot)*t);
  const y0=7.003,y1=36.49,sy=16.947,py=20.488,ny=24.078,ratio=.672;
  const a=edgeAt(sy,0),b=edgeAt(py,ratio),c=edgeAt(ny,0),d=edgeAt(py,0).add(Z.scale(b.z-foot));
  // Two sloped valleys open into a transverse pediment, rather than a
  // roof shape occupying the whole vertical facade behind the ridge.
  const plane=(y,z,t,u)=>quad(edgeAt(y,t),edgeAt(z,t),edgeAt(z,u),edgeAt(y,u),slate);
  plane(y0,sy,0,1);plane(ny,y1,0,1);plane(sy,ny,ratio,1);
  tri(a,b,edgeAt(sy,ratio),slate);
  tri(b,c,edgeAt(ny,ratio),slate);
  tri(a,d,b,weathered);tri(d,c,b,weathered);tri(a,c,d,render);
  for(let [p,q]of [[a,d],[d,c],[b,d],[b,c],[b,a]])beam(p,q,.115,.114,fascia,Z);
  for(let j=1;j<18;j++){
    const t=j/18;
    if(t>=ratio)beam(edgeAt(y0,t),edgeAt(y1,t),.011,.026,weathered,Z);
    else{
      const yl=div(t,ratio,sy,py),yr=div(t,ratio,ny,py);
      beam(edgeAt(y0,t),edgeAt(yl,t),.012,.025,weathered,Z);
      beam(edgeAt(yr,t),edgeAt(y1,t),.012,.025,weathered,Z);
      beam(edgeAt(yl,t),edgeAt(yl,0).add(Z.scale((top-foot)*t)),.012,.025,slate,Z);
      beam(edgeAt(yr,t),edgeAt(yr,0).add(Z.scale((top-foot)*t)),.012,.025,slate,Z);
    }
  }
  for(let [y,t]of [[y0,sy],[ny,y1]]){
    beam(edgeAt(y,0).add(X.scale(.163)),edgeAt(t,0).add(X.scale(.163)),.106,.498,fascia,Z);
    beam(edgeAt(y,0).add(X.scale(.392)),edgeAt(t,0).add(X.scale(.392)),.119,.103,border,Z);
  }
  beam(edgeAt(sy,0),edgeAt(ny,0),.171,.264,graphite,Z);
  beam(edgeAt(y0,1),edgeAt(y1,1),.105,.218,soft,Z);
  // End conditions abut the Queen return and the lane wall.
  for(let y of [y0,y1]){
    const l=edgeAt(y,0),p=edgeAt(y,1),q=v(p.x,y,foot);
    if(y===y0)tri(l,p,q,masonry);else tri(l,q,p,north);
    beam(l,p,.101,.161,fascia,Z);
  }
  const m=edgeAt(y0,1),f=edgeAt(y1,1);
  const ask=[[m.x,m.y],[f.x,f.y]];
  return ask;
}
function membranePlant(){
  const hxy=(x,y)=>7.3294+.003018*(x-4.812)+.00374*(y-20.072);
  const main=[4.812,20.072,7.3294,.003018,.00374];
  const [[u,g],[t,b]]=apron();
  const w=[-.037,3.511],p=[9.589,3.511],k=[u,g],l=[t,b],q=[2.703,36.522],e=[2.703,30.926],s=[-.496,30.926];
  // Split the membrane around the low northwest bay.
  const join=[u+(t-u)*(e[1]-g)/(b-g),e[1]];
  pitch([w,p,k,join,s],main,5.657,render,membrane,null);
  pitch([e,join,l,q],main,5.679,render,membrane,null);
  // Clip the non-convex corner explicitly. Its southern edge shares an
  // eave with the single return at the change of parapet direction.
  pitch([s,e,q,nw],[1.315,34.052,6.489,.03081,-.001288],6.329,north,soft,null);
  for(const [a,b]of [[p,k],[k,l],[l,q],[q,e],[e,s],[s,w]]){
    const h=Math.max(hxy(...a),hxy(...b));
    span(a,b,d=>{
      B(0,-.036,h-.132,d,.199,h+.153,plaster);
      B(-.031,-.072,h+.123,d+.045,.233,h+.187,whiteMetal);
      for(let x=.48;x<d;x+=2.087)B(x,-.086,h+.109,x+.021,.251,h+.197,tin);
    });
  }
  for(const [a,b]of [[q,nw],[nw,s]])span(a,b,w=>{
    B(0,-.027,6.264,w,.227,6.672,plaster);
    B(0,-.072,6.625,w,.249,6.716,whiteMetal);
  });
  for(const [x,y,r,d,h]of [[2.03,26.12,3.21,28.71,8.57],[5.66,27.1,6.82,29.76,8.75],
      [6.06,30.92,7.21,33.61,8.77],[1.444,31.7,2.592,33.89,7.82]]){
    const seat=hxy(x,y)-(y>31&&x<2.703?.856:.047);
    B(x-.231,y-.132,seat,r+.217,d+.161,seat+.146,whiteMetal);
    place(v(r,y),Y,()=>airUnit(0,0,seat+.135,d-y,r-x,h-seat-.186,1,snow));
    for(let u of [r+.045,r+.146])rodZ(u,d-.19,seat+.037,h-.23,.028,lead,6);
  }
  for(let [x,y,r,d,h]of [[3.50,20.89,4.33,21.88,8.12],[3.60,19.03,4.41,19.83,7.95],
    [.14,29.76,.85,31.15,7.57],[7.03,24.39,7.55,25.14,8.05],[5.18,24.44,5.61,25.13,8.11]]){
    B(x,y,hxy(x,y)-.062,r,d,h-.059,tin);
    B(x-.036,y-.038,h-.068,r+.03,d+.033,h,whiteMetal);
  }
  for(let x of [3.477,5.402,7.249])flasher(x,24.578,hxy(x,24.578)-.033,8.024,.184,whiteMetal);
  B(2.855,22.398,7.287,7.936,22.849,7.471,soft);
  B(3.738,19.806,7.37,4.113,20.958,7.594,whiteMetal);
  B(4.058,20.151,7.367,5.704,20.372,7.518,tin);
  for(let x of [6.131,6.659])B(x,18.445,7.284,x+.075,22.498,7.44,tin);
  for(let [x,y]of [[.95,13.379],[8.766,15.152],[8.943,25.666],[3.489,29.805],[1.557,31.326]])
    flasher(x,y,hxy(x,y)-.049,7.702,.066,tin);
}
function sideWalls(){
  // No current reverse street footage. These service openings and the
  // finish remain provisional. The shear, eave and party lines are measured.
  span(se,elbow,w=>{
    B(0,.007,.116,w,.214,5.955,render);
    for(let [z,t,h,m]of [[.191,.366,.078,dark],[3.698,3.831,.109,graphite],[3.825,4.061,.157,fascia]]){
      B(.014,-h,z,w,.086,t,m);
    }
    for(let x of [.521,3.804,6.499]){
      B(x-.125,-.048,.342,x+.127,.059,3.724,graphite);
      B(x-.183,-.101,3.49,x+.183,.099,3.701,fascia);
    }
    for(let [a,b]of [[.783,3.539],[4.075,6.251]]){
      frame(a,b,-.069,.747,3.322,.052,.104,graphite);
      B(a+.057,-.014,.815,b-.055,.023,3.256,masonry);
    }
    rainpipe(w-.237,-.093,.34,5.879,.051,fascia,iron);
    // Goose-neck light visible at the top-left of frame 184 / 144.5.
    for(let z of [4.571,5.113])B(.263,-.132,z-.082,.47,.111,z+.081,fascia);
    tube([v(.369,-.064,4.568),v(.372,-.296,4.635),v(.363,-.521,4.662),
      v(.36,-.704,4.625),v(.362,-.834,4.557),v(.361,-.962,4.462)],.029,border,7);
    const p=v(.361,-.962,4.46),q=v(.358,-1.039,4.337);
    rod(p,q,.063,fascia,11,.135);
    rod(q,v(.357,-1.047,4.322),.116,paleLight,12);
    B(.199,-.052,4.208,.237,.066,5.802,dark);
    rod(v(.218,-.068,5.113),v(.346,-.164,4.593),.012,lead,5);
  });
  B(11.286,6.834,.106,12.892,7.004,5.923,masonry);
  span(elbow,sideA,w=>{
    B(0,0,.113,w,.253,5.908,masonry);B(0,-.104,5.833,w,.28,5.976,fascia);
  });
  span(sideA,sideB,w=>{
    const c=20.488-sideA[1];
    for(let [a,b]of [[0,c-1.072],[c+1.072,w]])B(a,0,.089,b,.241,4.114,masonry);
    B(c-1.072,0,2.647,c+1.072,.241,4.119,render);
    frame(c-1.072,c+1.072,.067,.154,2.647,.083,.147,iron);
    for(let j=0;j<2;j++){
      let x=c-1.001+j;
      B(x,.135,.231,x+.996,.281,2.568,graphite);
      frame(x+.085,x+.897,.117,.534,2.33,.046,.094,border);
      B(x+(j?.114:.783),.063,1.102,x+(j?.174:.843),.159,1.341,alloy);
    }
    B(c-.399,-.119,2.773,c+.412,.121,2.882,fascia);
    B(c-.366,-.097,2.754,c+.379,.043,2.787,paleLight);
    for(let [a,b]of [[.006,c-1.114],[c+1.113,w]]){
      B(a,-.041,.087,b,.106,.537,ash);
      B(a,-.076,.517,b,.078,.582,lead);
      B(a,-.054,3.841,b,.128,3.946,graphite);
      B(a-.031,-.089,3.929,b+.031,.21,4.057,dark);
    }
    for(let x of [.307,3.782,7.124,10.018,11.921,15.067,17.066,20.714,24.332,28.77]){
      B(x-.118,-.081,.296,x+.093,.091,3.923,render);
      B(x-.156,-.115,3.611,x+.145,.097,3.864,graphite);
    }
    for(let x of [1.414,8.806,18.01,26.935]){
      frame(x-.527,x+.539,-.071,2.823,3.399,.067,.101,graphite);
      B(x-.476,-.018,2.858,x+.493,.084,3.351,dark);
      for(let i=0;i<7;i++)B(x-.457,-.052,2.906+i*.059,x+.481,.017,2.932+i*.059,tin);
    }
    for(let x of [.631,10.318,16.823,29.021])rainpipe(x,-.127,.536,4.016,.053,fascia,border);
  });
  span(sideB,nw,w=>{
    narrowAlley(w,2.987,north,[[2.141,.607,.192,2.567]],2.141);
    B(0,.007,2.983,w,.291,4.121,north);
    B(2.258,.001,4.084,w-3.286,.287,7.331,north);
    B(w-3.302,.004,4.081,w,.283,6.426,north);
    B(.112,-.086,.123,1.51,.158,.393,ash);
    B(2.766,-.086,.127,w-.208,.158,.395,ash);
    for(let x of [3.096,8.299,w-.341])rainpipe(x,-.087,.382,x>w-3.1?6.398:7.348,.051,zinc);
    for(let [x,r]of [[4.586,1.032],[7.119,.888],[9.392,.582]]){
      frame(x-r,x+r,-.071,3.662,4.663,.062,.132,iron);
      B(x-r+.055,-.031,3.719,x+r-.061,.089,4.592,dark);
      for(let j=0;j<11;j++)B(x-r+.083,-.081,3.75+j*.072,x+r-.092,.056,3.784+j*.072,border);
    }
    utility(3.833,-.123,.663);
  });
  span(nw,party,w=>B(0,.017,.138,w,.333,6.401,north));
  span(party,[0,0],w=>B(0,.016,.139,w,.176,5.911,render));
  B(.076,6.813,.147,10.967,35.956,3.858,smoked);
}
export function queen272(){
  group('Queen West / LCBO 272 and 274 recessed displays and paired blades');
  place(v(...storeOrigin),v(...storeAxis),counterfront);
  group('Queen West / 272–274 cross gable, tall east apron and service lane');
  place(v(...storeOrigin),v(...storeAxis),()=>{upper();queenRoof();sideWalls();membranePlant();});
}
