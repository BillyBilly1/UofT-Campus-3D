// Separated lobbies along Wellesley, the narrow public garage entrance
// and the covered drop-off behind the round lobby. Ground plan, CBRE p.4.
import { B,M,v,X,Y,Z,place,span,face,panel,quad,tri,rod,group,rect,plate,perimeter,door,glazing,
  ash,iron,zinc,oak,brass,stone,lead,cream,emitter,lamp,grille } from '../../axis-north/fabric.js';
import { honedMarble,stripStone } from '../../../../../engine/materials/masonry.js';
import { label } from '../../yonge-mid/finishes.js';
import { silver } from './assembly.js';
import { wire,lap,ceiling } from './park-decks.js';
import { officeDoor,parkingWalk,greenP,lobbyCentre,lobbyGate,lobbyGlazing,lobbyReturn,
 laneWalls,passengerDrop,loadingTurn,dropPosts,plazaBeds } from './park-site.js';
const cherry=new M(0x996239,.0218),oakPanel=new M(0xb98951,.0218),copper=new M(0x79563b,.398);
const paleMarble=new M(0xd2cfc1,honedMarble),travertine=new M(0xa38564,stripStone);
const pearly=new M(0xd7d7ce,.438),cover=new M(0xacacaa,.413),ringMetal=new M(0xa9acb3,.429);
const steel=new M(0x313839,.425),laneDoor=new M(0x47515c,.341),green=new M(0x186546,.373),chalk=new M(0xdedfd5,.392);
const warm=new M(0xffce8b,1.236),halo=new M(0xf1f6e8,1.572),red=new M(0xc13139,.334);
const corridor=new M(0x4e4136,.37943),glass=new M(0xb7c7c4,-8),flint=new M(0x5b5d5c,.434);
const cement=new M(0xb5aca1,.0214),grey=new M(0x696d71,.0214),mat=new M(0x494746,.0212);
const z=.283,h=5.543;
function curve(p,build){
  for(let i=0;i<p.length-1;i++)span(p[i],p[i+1],w=>build(w,i));
}
function chrome(x,y,r,t){
  rod(v(x,y,z),v(x,y,t),r,ringMetal,18);
  for(const b of [z+.174,2.917,t-.119])rod(v(x,y,b),v(x,y,b+.013),r+.009,steel,18);
  for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
    const u=x+(r+.002)*Math.cos(a),q=y+(r+.002)*Math.sin(a);
    rod(v(u,q,z),v(u,q,t),.006,lap,4);
  }
}
function pane(w,metal=steel){
  panel(0,w,.043,z+.095,h-.091,glass);
  B(-.024,-.027,z,w+.027,.098,z+.129,metal);
  for(const t of [z+.19,3.131,h-.134])B(-.009,-.037,t,w+.012,.119,t+.068,metal);
  B(-.04,-.041,z,.039,.132,h,metal);
}
function veneeredRoom(){
  // KPMB N165. Mirrored vertical reveals alternate with full-height
  // veneer and backlit fins. The curved wall opens into a second room.
  const [x,y]=lobbyCentre;
  const centre=v(x,y,z);
  const at=(t,r,a)=>v(x+Math.cos(t)*r,y+Math.sin(t)*r,a);
  const first=3.061,last=5.857;
  const p=[];
  for(let i=0;i<=15;i++)p.push(at(first+(last-first)*i/15,5.112,z));
  for(let i=0;i<15;i++){
    if(i===6||i===7||i>=11)continue;
    const a=p[i],b=p[i+1];
    span([b.x,b.y],[a.x,a.y],w=>{
      panel(0,w,.127,z,h,copper);
      B(.043,0,z+.08,w-.043,.149,h-.139,oakPanel);
      panel(.046,w-.041,-.003,3.131,3.142,cherry);
      B(-.021,.048,z+.181,.022,.112,h-.03,brass);
      panel(-.011,.012,.041,z+.183,h-.049,warm);
      B(0,-.019,z,w,.081,z+.131,copper);
      B(.015,-.156,h-.117,w-.018,.08,h-.076,warm);
    });
  }
  B(x-2.262,y-8.893,z,x+.782,y-8.729,h,copper);
  door(x-.891,y-8.656,z,1.824,2.534,brass);
  for(const u of [x-2.151,x+.354])B(u-.061,y-8.842,z,u+.061,y-4.842,h,copper);
  B(x-2.184,y-5.245,z+2.58,x+.407,y-4.907,h,cherry);
  B(x+2.379,y-7.738,z,x+2.471,y-4.621,h,cherry);
  B(x+2.431,y-7.913,z,x+5.981,y-7.733,h,copper);
  B(x+4.151,y-7.699,z,x+4.252,y-5.841,h,oakPanel);
  B(x+2.654,y-7.722,2.588,x+3.861,y-7.671,2.636,warm);
  B(x+1.587,y-4.869,z,x+3.534,y-4.716,h,oakPanel);
  B(x-1.104,y-6.852,2.887,x-.647,y-6.58,2.916,lamp);
  // Rounded floor inlay around the centre of reception.
  for(const r of [.371,.697,.962,1.183,1.41,1.639,1.943,2.284,2.77]){
    const node=i=>{
      const a=i*Math.PI/16;
      return v(x-.286+r*Math.cos(a),y+.447+r*Math.sin(a)*.78+.086*Math.cos(2*a),z+.009);
    };
    for(let i=0;i<32;i++)rod(node(i),node(i+1),.009,lap,4);
  }
  const desk=[[1489.727,-8.82],[1490.611,-9.214],[1491.297,-8.859],[1491.368,-8.071],
    [1490.612,-7.097],[1490.241,-6.106],[1489.889,-5.947],[1489.261,-6.503]];
  plate(desk,1.391,travertine);
  perimeter(desk,w=>{
    B(-.01,.025,z,w+.019,.144,.38,brass);
    B(-.008,.003,.379,w+.007,.166,1.358,travertine);
    B(-.021,-.028,1.348,w+.023,.185,1.397,oakPanel);
  });
  B(1489.761,-7.696,1.393,1490.262,-7.592,1.671,steel);
  for(const t of [.273,.902,1.516,2.032,2.713,3.281,4.464,5.593]){
    const q=at(t,3.178,h-.091);
    rod(q,q.add(Z.scale(.041)),.059,halo,8);
  }
  rod(v(x,y,h-.048),v(x,y,h+.008),4.711,pearly,32);
  const floorRing=[...lobbyGlazing.slice(1,-2),[x-5.174,y],...p.map(q=>[q.x,q.y]),[x+4.44,y-1.22]];
  plate(floorRing,z+.006,paleMarble);
  emitter(centre.add(Z.scale(3.921)),6.132,.839,0xffd499);
}
function resident(){
  curve(lobbyGlazing,w=>pane(w));
  veneeredRoom();
  span(...lobbyGate,w=>{
    B(-.015,.03,z,w+.043,3.827,z+.034,paleMarble);
    B(.297,-.578,z,w-.223,1.834,z+.031,mat);
    for(const a of [.147,1.332,3.539,w-.163])B(a-.052,-.041,z,a+.054,.132,h,brass);
    panel(.089,w-.109,.045,2.927,h,glass);
    panel(0,1.381,.056,z,2.948,glass);
    panel(3.545,w,.056,z,2.948,glass);
    B(0,-.048,2.874,w,.144,2.991,brass);
    for(const y of [.022,2.76])door(w*.5,y,z+.038,2.173,2.587,brass);
    for(const a of [.11,w-.164])face(v(a,.091,z),Y.scale(2.689),Z.scale(2.71),glass);
    B(0,-1.156,3.252,w+.03,.276,3.351,steel);
    label('11 WELLESLEY',w/2,-1.188,3.118,2.867,.158,halo);
  });
  curve(lobbyReturn,w=>{
    panel(0,w,0,z,h,ringMetal);
    panel(0,w,-.012,2.762,2.779,steel);
    panel(-.019,.017,-.012,z,h,lap);
  });
  // Raised face letters under the north soffit. Sign line follows the
  // angle of Wellesley and reads toward the street, not into the lobby.
  span([1502.145,-1.994],[1491.251,-3.216],w=>{
    B(.359,-.12,5.398,w-.316,.057,5.536,steel);
    label('11 WELLESLEY',w/2,-.158,4.771,w-.682,.628,halo);
    for(const a of [1.831,4.469,7.116,9.271])B(a-.021,-.041,5.201,a+.021,.067,5.548,wire);
  });
  // Elongated recessed light well over the drive.
  const oval=[1501.837,-12.279];
  const point=i=>v(oval[0]+3.363*Math.cos(i*Math.PI/14),oval[1]+1.281*Math.sin(i*Math.PI/14),5.402);
  for(let i=0;i<28;i++)rod(point(i),point(i+1),.054,halo,6);
  emitter(v(oval[0],oval[1],5.162),5.914,1.035,0xffe4ca);
  for(const [x,y,r]of dropPosts)chrome(x,y,r,h);
}
function offices(){
  span(...officeDoor,w=>{
    const middle=w/2;
    B(-.041,0,z,w+.049,5.157,z+.043,stone);
    B(-.021,.062,h-.169,w+.012,5.129,h,cherry);
    for(const s of [0,w]){
      B(s-.21,-.164,z,s+.191,4.717,h,copper);
      B(s-.174,-.191,z+.111,s+.154,-.129,h-.134,cherry);
      B(s-.207,-.231,z+.176,s-.167,-.151,h-.123,brass);
    }
    panel(.18,w-.183,4.817,z,h,corridor);
    B(.223,3.837,z+.036,w-.246,4.554,1.341,travertine);
    B(.214,3.717,1.338,w-.242,4.559,1.437,brass);
    panel(.096,w-.181,.074,2.913,h-.153,glass);
    for(const u of [.196,middle-.967,middle+.967,w-.193])B(u-.036,-.022,z,u+.031,.081,h,steel);
    for(const [a,b]of [[.173,middle-.921],[middle+.915,w-.176]])panel(a,b,.056,z+.06,2.91,glass);
    door(middle,.036,z+.046,1.836,2.569,steel);
    B(.048,-.092,2.824,w-.056,.149,3.016,steel);
    B(.038,-1.252,3.461,w-.012,.282,3.586,steel);
    B(.083,-1.204,3.428,w-.104,-1.081,3.503,wire);
    for(const u of [.691,w-.693])rod(v(u,-.072,4.395),v(u,-1.079,3.556),.018,zinc,5);
    B(w-1.141,-.132,.889,w-.311,-.013,2.756,wire);
    panel(w-1.105,w-.348,-.147,.964,2.379,pearly);
    label('15',w-.722,-.158,2.437,.39,.206,steel);
    label('WELLESLEY',middle,-.129,2.979,1.883,.158,pearly);
    label('LOCO SPACE',w-.719,-.172,2.167,.701,.073,steel);
    for(const k of [1.886,1.64,1.267,1.139])panel(w-1.036,w-.463,-.161,k,k+.013,lap);
    for(const x of [.436,w-.437])B(x-.064,.638,h-.267,x+.062,4.321,h-.207,halo);
    emitter(v(middle,.912,3.191),3.572,.68,0xffd8aa);
  });
}
function medallion(x,y,z,r){
  rod(v(x,y+.129,z),v(x,y-.073,z),r,iron,24);
  rod(v(x,y-.078,z),v(x,y-.097,z),r*.927,porcelainGlow,24);
  rod(v(x,y-.101,z),v(x,y-.122,z),r*.848,green,24);
  label('P',x,y-.143,z-r*.426,r*.891,r*1.008,halo);
  panel(x-.647*r,x+.641*r,y-.146,z-r*.559,z-r*.487,halo);
  for(const a of [-1,1])rod(v(x+a*r*.668,y-.118,z),v(x+a*r*.668,y-.147,z),r*.047,halo,6);
}
const porcelainGlow=new M(0xb9d0bc,1.279);
function parking(){
  // The circular volume contains a separate stair to the public lot.
  perimeter(greenP,(w,i)=>{
    if(i===0){
      B(0,3.36,z,w,3.422,h,flint);
      for(let s=0;s<8;s++){
        const q=.313+s*.337;
        B(.183,q,z,w-.169,q+.299,z+.074+.131*s,cement);
        B(.158,q,z+.062+.131*s,w-.119,q+.089,z+.089+.131*s,ringMetal);
      }
    B(.043,-.243,2.607,w-.031,.094,3.012,steel);
      label('PEDESTRIAN ENTRANCE',w*.531,-.258,2.847,w*.644,.095,halo);
      label('PUBLIC PARKING',w*.515,-.258,2.693,w*.633,.094,halo);
      B(.018,.021,3.012,w+.04,.098,h,ringMetal);
      door(w/2,.072,z,1.999,2.331,iron);
      for(const s of [-1,1]){
        const x=w*.5+s*1.022;
        panel(x-.265,x+.269,.182,z,2.629,glass);
        B(x-.053,-.038,z,x+.048,.076,2.609,iron);
      }
      medallion(w/2,-.139,4.12,.451);
      B(.416,1.017,3.187,w-.317,1.142,3.251,halo);
    } else {
      panel(0,w,.023,z,h,ringMetal);
      panel(-.012,.012,0,z,h,lap);
      for(const u of [z+.192,2.738,5.211])panel(0,w,-.006,u,u+.013,lap);
      if(i===15)medallion(w*.391,-.081,4.164,.407);
      if(i===7)for(let u=.141;u<w-.101;u+=.147)panel(u,u+.082,-.011,1.187,1.296,steel);
    }
  });
  const x=1507.955,y=-4.862;
  rod(v(x,y,.232),v(x,y,5.808),.064,steel,8);
  place(v(x,y),v(-.686,.727),()=>{
    medallion(0,0,5.187,.619);
    B(-.519,-.121,3.501,.526,.129,4.382,iron);
    label('SPACES',0,-.134,4.112,.774,.106,pearly);
    label('AVAILABLE',0,-.134,3.984,.794,.091,pearly);
    panel(-.398,.385,-.141,3.594,3.916,new M(0x183626,.426));
  });
}
function freight(){
  curve(loadingTurn,w=>{
    panel(0,w,0,z,h,cover);
    panel(-.013,.012,-.011,z,h,gunmetal);
    for(const t of [.471,2.741])panel(0,w,-.012,t,t+.014,lap);
  });
  curve(laneWalls,(w,i)=>{
    if(i===1||i===2||i===4){
      const bottom=i===4?4.73:3.764;
      B(0,.011,bottom,w,.368,h,ringMetal);
      B(.081,.373,z,w-.063,.462,bottom,laneDoor);
      B(.071,.134,z,w-.068,.406,z+.031,zinc);
      for(let t=.531;t<bottom;t+=.252)panel(.084,w-.09,.362,t,t+.024,iron);
      for(const x of [.223,w-.267]) {
        B(x-.109,-.106,z,x+.106,.482,bottom,gunmetal);
        rod(v(x,-.296,z),v(x,-.296,1.331),.091,iron,7);
        rod(v(x,-.296,.933),v(x,-.296,1.085),.093,new M(0xd9a02a,.376),7);
      }
      if(i===4){
        for(let u=1.046;u<w-1;u+=1.394) {
          B(u-.548,.296,1.803,u+.542,.447,2.23,lap);
          panel(u-.503,u+.501,.285,1.843,2.192,blue);
        }
        label('LOADING',w/2,-.022,4.882,2.241,.245,steel);
      }else{
        medallion(1.084,-.109,4.316,.336);
        label(i===1?'EXIT':'PARKING',w*.548,-.051,4.187,w*.403,.316,steel);
        if(i===1) {
          rod(v(w-1.162,-.081,4.268),v(w-1.162,-.172,4.268),.308,red,14);
          panel(w-1.39,w-.946,-.191,4.201,4.343,chalk);
        }
      }
      B(.337,.028,bottom-.151,w-.322,.198,bottom-.091,halo);
      return;
    }
    B(0,0,-.186,w,.231,h,cover);
    for(let x=.08;x<w;x+=1.433)panel(x-.009,x+.007,-.005,z,h,flint);
    for(const y of [z+.279,2.823])panel(0,w,-.011,y,y+.024,flint);
    if(i===0||i===5)grille(.481,w-.41,-.131,.773,2.646,steel);
    if(i===6) {
      B(.61,-.124,z,1.839,.084,2.586,gunmetal);
      panel(.691,1.809,-.135,z+.029,2.493,laneDoor);
      B(.863,-.188,1.178,1.277,-.133,1.261,wire);
    }
  });
}
const blue=new M(0x344650,.37911),gunmetal=new M(0x3c4145,.444);
function apron(){
  const outer=[[1460.36,-5.639],[1462.572,-38.751],[1463.563,-54.896],[1464.887,-60.721],
    [1469.187,-63.667],[1479.21,-63.334],[1494.675,-68.474],[1501.581,-68.297],
    [1507.968,-64.679],[1508.654,-58.528],[1508.121,-9.328],[1507.473,-2.644],[1504.568,.924],
    [1495.067,1.901],[1463.156,1.342]];
  plate(outer,z,cement);
  for(let u=1463.712;u<1505.183;u+=1.167)
    face(v(u,-6.248,z+.004),X.scale(.019),Y.scale(7.431),ash);
  for(const y of [-5.682,-4.53,-3.378,-2.226,-1.074,.078,1.23])
    face(v(1463.29,y,z+.005),X.scale(41.837),Y.scale(.018),ash);
  const plants=new M(0x404e2e,.0212),soil=new M(0x59483a,.0212);
  for(const [a,b,c,d]of plazaBeds){
    B(a,b,z,c,d,.641,grey);
    B(a-.041,b-.044,.612,c+.038,d+.047,.726,cement);
    B(a+.11,b+.103,.721,c-.103,d-.093,.734,soil);
    for(let x=a+.313;x<c-.214;x+=.486){
      const y=(b+d)*.5;
      rod(v(x,y,.724),v(x,y,.918),.171,plants,7,.227);
      rod(v(x,y,.903),v(x+.032,y,.987),.227,plants,7,.126);
    }
  }
  for(const x of [1499.614,1499.929,1500.249,1500.561]){
    rod(v(x,-4.827,z),v(x,-4.827,1.083),.043,wire,8);
    rod(v(x,-4.827,1.073),v(x,-4.588,1.073),.052,wire,8);
    rod(v(x,-4.623,1.075),v(x,-4.622,z),.044,wire,8);
  }
  for(let x=1497.224;x<1506.491;x+=.161)
    face(v(x,-16.089,5.539),Y.scale(8.814),X.scale(.029),lap);
}
export function parkLobby(){
  group('韦尔斯利西街十一号木饰接待厅与车廊 · Wellesley on the Park reception and covered drive');
  apron();
  resident();
  offices();
  group('圣卢克巷市营车库与装卸月台 · Green P 304 and St Luke Lane loading court');
  parking();
  freight();
}
