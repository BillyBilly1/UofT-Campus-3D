// Lower service court links the garage to the east building's
// loading bays. T139519 did not distinguish these two roofs. LiDAR
// and winter orthophotography locate the retaining wall, skylights
// and raised court below the T139518 parapet.
import { B,M,v,X,Y,Z,quad,plate,panel,rod,span,group,rect,perimeter,grille,
  zinc,ash,lead,iron,cream,emitter } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation,elevations,coping,cooler,exhaust,housing } from './assembly.js';
import { conduit,duct,services,rainPipe,steelDoor } from './st-luke-craft.js';
import { courtWall } from './drew-site.js';
import { screen,slot,poured,cap,zebra,pitch,bevel,stone,shutter,casting,granite,safety,warm } from './drew-concrete.js';
const roof=new M(0x78736b,.0219),tar=new M(0x565658,.0219),lamp=new M(0xfdf4ce,1.409);
const paver=new M(0xa39e91,.0214),grass=new M(0x68704b,.413),leaf=new M(0x566238,.422);
const stem=new M(0x706149,.0218),door=new M(0x686e70,.443),flash=new M(0xa5a298,.47);
const rust=new M(0x825e44,.428),vent=new M(0x454442,.41),alum=new M(0xb7b8b5,.447);
const height=4.447;
function groundGate(a,b){
  const h=3.315;
  B(a,-.079,.187,b,.171,h+.166,shutter);
  const c=(a+b)/2;
  for(let j=0;j<14;j++){
    const z=.207+j*.214;
    B(a+.195,-.105,z,b-.176,-.059,z+.203,door);
    B(a+.203,-.109,z+.172,b-.168,-.081,z+.212,cap);
  }
  for(const x of [a+.147,b-.157]){
    B(x-.126,-.247,.189,x+.121,.011,h,bevel);
    B(x-.103,-.279,.2,x+.119,-.117,.864,pitch);
    B(x-.101,-.281,.569,x+.111,-.159,.663,safety);
  }
  B(a-.059,-.281,h-.105,b+.064,.033,h+.213,bevel);
  B(c-.416,-.325,h-.038,c+.446,-.216,h+.152,shutter);
  B(c-.369,-.337,h+.013,c+.398,-.26,h+.112,lamp);
  for(const x of [c-.518,c+.427]){
    B(x-.133,-.145,.998,x+.14,-.054,1.242,pitch);
    B(x-.111,-.166,1.034,x+.131,-.135,1.111,cap);
  }
}
function backOfTower(){
  elevations(courtWall,(w,i,fit)=>{
    if(i===16||i===17||i===15){
      poured(fit,0,w,.107,.98);
      slot(fit,0,w,.019,.968,1.815);
      poured(fit,0,w,1.844,3.106);
      slot(fit,0,w,.009,3.117,3.856);
      poured(fit,0,w,3.856,height+.112);
      B(.01,.571,.143,w,.776,height,shutter);
      if(i===17){
        groundGate(7.843,12.453);
        B(13.198,-.016,.08,15.192,.087,3.772,casting);
        steelDoor(14.076,1.053,2.612,.237,door,true);
        services(13.205,1.714);
        rainPipe(4.516,.136,4.532);
        B(1.301,-.281,2.047,1.758,.032,2.672,cap);
        B(1.261,-.349,2.612,1.817,-.117,2.771,shutter);
      }
      if(i===16){
        for(const x of [1.41,7.652,17.514,24.237]){
          B(x-.117,-.036,.194,x+.156,.414,height,granite);
          B(x-.217,-.179,.853,x+.175,.112,.929,cap);
        }
        B(4.214,-.061,.094,6.662,.237,3.861,granite);
        steelDoor(5.504,1.123,2.664,.23,door);
        services(4.623,1.531);
        B(13.241,-.11,.121,16.772,.107,3.884,casting);
        grille(13.433,16.521,-.176,1.367,2.981,shutter);
        rainPipe(19.119,.115,4.355);
        label('SERVICE',5.586,-.131,3.256,1.257,.166,zebra);
      }
      if(i===15)groundGate(.639,4.642);
    }else if(i===5){
      B(-.033,.001,.081,w+.044,.349,height,granite);
      steelDoor(1.121,1.089,2.487,.199,shutter,true);
      groundGate(2.163,6.539);
      grille(7.196,8.674,-.109,.821,3.287,iron);
      B(2.068,-.85,3.683,6.613,.081,3.873,bevel);
      B(2.151,-.842,3.644,6.522,-.713,3.698,warm);
      rainPipe(6.867,.291,4.471);
      emitter(v(4.741,-.295,3.531),5.682,23,0xffd7aa,2);
    }else{
      B(-.019,.016,.069,w+.019,.229,height+.025,granite);
      if(w>2.59){
        panel(0,w,.011,.378,.432,bevel);
        panel(0,w,.011,2.019,2.051,bevel);
      }
    }
  });
  coping(courtWall,height,granite,roof,.182);
  B(1414.671,-278.681,height,1419.842,-265.107,height+.023,tar);
  // The continuous silver upstand hides a shallow service roof step.
  B(1419.537,-278.963,height,1419.819,-265.636,height+.633,casting);
  B(1419.512,-279.027,height+.621,1419.875,-265.582,height+.701,cap);
  B(1421.919,-270.746,height,1462.371,-268.292,height+.074,tar);
  for(const x of [1423.117,1426.166,1431.472,1436.844,1444.456]){
    B(x-.662,-267.616,height,x+.632,-265.953,height+.173,bevel);
    B(x-.508,-267.493,height+.102,x+.488,-266.127,height+.292,cap);
    B(x-.414,-267.414,height+.288,x+.395,-266.223,height+.317,shutter);
    B(x-.337,-267.332,height+.316,x+.329,-266.319,height+.321,door);
  }
  housing(rect(1427.176,-267.153,1430.061,-264.156),height,6.752,stone,[1,3]);
  cooler(1421.072,-267.905,height,1.453,3.038,1.081,2);
  exhaust(1422.311,-264.419,height,.441,1.272);
  duct([[1422.438,-267.291],[1425.177,-267.291],[1425.177,-265.489],[1427.558,-265.489]],4.628,.458,.327);
  for(const y of [-265.033,-265.47])conduit(1419.741,y,1427.521,y,4.985,.097);
  // Access stair up from the service landing to the east plant.
  for(let j=0;j<9;j++){
    const x=1447.269+j*.313;
    B(x,-266.971,height+.038,x+.318,-265.009,height+.151*(j+1),bevel);
    B(x-.013,-266.992,height+.131+j*.151,x+.313,-264.987,height+.172+j*.151,stone);
  }
  for(const y of [-267.084,-264.913]){
    rod(v(1447.121,y,5.554),v(1450.178,y,6.873),.028,shutter,7);
    for(const j of [0,3,6,8]){
      const x=1447.546+j*.316;
      rod(v(x,y,height+.121*(j+1)),v(x,y,5.648+j*.145),.027,shutter,7);
    }
  }
  B(1450.021,-267.044,height,1451.338,-264.983,5.867,stone);
  for(const x of [1441.158,1444.016,1446.837]){
    B(x-1.327,-259.913,height+.001,x+1.266,-258.731,height+.144,bevel);
    for(let j=0;j<11;j++)B(x-1.216+j*.221,-259.821,height+.128,x-1.064+j*.221,-258.802,height+.207,vent);
  }
  housing(rect(1450.358,-258.685,1453.752,-254.596),height,6.398,stone,[0,1]);
  B(1451.287,-258.06,6.392,1453.194,-255.112,6.588,flash);
  B(1458.201,-266.755,height+.042,1461.983,-259.783,height+.123,paver);
  for(let j=0;j<7;j++){
    const x=1440.82+j*2.596;
    B(x,-267.822,4.472,x+.027,-260.611,4.485,bevel);
  }
}
function plantedEdge(){
  B(1430.801,-265.387,height,1440.249,-264.568,4.922,stone);
  B(1430.879,-265.309,4.912,1440.143,-264.619,4.984,tar);
  for(let j=0;j<17;j++){
    const x=1431.124+.539*j;
    rod(v(x,-264.915,4.968),v(x,-264.879,5.128),.252,grass,7,.373);
    rod(v(x,-264.885,5.117),v(x,-264.879,5.385),.359,leaf,7,.165);
  }
  const x=1432.086,y=-264.988;
  rod(v(x,y,4.949),v(x,y,6.242),.088,stem,8,.061);
  for(const [u,t,z,d]of [[-.669,-.117,6.359,.673],[.712,.259,6.19,.51],[.093,.532,6.701,.519],
    [.543,-.572,6.657,.697],[-.218,-.586,6.117,.591],[-.124,.038,7.043,.593]]){
    rod(v(x,y,5.668),v(x+u,y+t,z),.051,stem,6,.02);
    rod(v(x+u,y+t,z-.225),v(x+u,y+t,z+.231),d*.591,leaf,7,d);
    rod(v(x+u,y+t,z+.225),v(x+u,y+t,z+.711),d,grass,7,d*.44);
  }
}
function westApron(){
  B(1402.769,-279.753,.085,1413.923,-258.562,.169,tar);
  B(1413.839,-264.168,.094,1440.224,-258.428,.184,laneSurface);
  B(1403.755,-257.998,.136,1407.202,-222.028,.186,decking);
  B(1404.866,-224.263,.108,1407.247,-219.393,.184,paver);
  B(1407.148,-221.899,.087,1449.655,-217.889,.183,decking);
  for(let j=0;j<23;j++){
    const x=1407.179+j*1.855;
    B(x,-221.81,.179,x+.015,-217.933,.187,bevel);
  }
  for(const y of [-233.461,-238.761,-242.817,-248.972,-256.92]){
    B(1403.917,y-.019,.181,1406.342,y+.018,.189,bevel);
  }
  for(const y of [-238.329,-243.536]){
    B(1404.118,y-.169,.187,1405.153,y+.159,.197,zebra);
    B(1404.117,y-.145,.186,1404.308,y+.119,.198,stone);
  }
  B(1407.531,-261.891,.166,1417.534,-261.798,.178,zebra);
  for(const y of [-267.184,-272.668,-278.221]){
    B(1404.193,y-.052,.166,1407.025,y+.054,.178,stone);
  }
  B(1404.216,-278.272,.167,1404.32,-267.232,.181,stone);
  // Drain covers along the garage exit stay flush with the driveway.
  for(const x of [1411.134,1414.675,1419.441]){
    B(x-.739,-259.286,.162,x+.812,-259.012,.187,pitch);
    for(let j=0;j<14;j++)B(x-.704+j*.106,-259.262,.182,x-.664+j*.106,-259.027,.192,cap);
  }
}
const laneSurface=new M(0x72716c,.0214),decking=new M(0xa5a39a,.0214);
export function drewCourt(){
  group('格罗夫纳街南车道与设备平台 · Grosvenor south driveway and service deck');
  backOfTower();
  plantedEdge();
  westApron();
}
