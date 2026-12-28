// Public court east of Hearst. The north and southern edge beds, the
// long eastern planter and the paths between them follow the 2025 aerial.
// Spring 2024 exposes paving under the older trees and the docking row.
import { M,B,v,Z,rod,group,segment,quad,letters,light,zinc,metal,aluminium } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { dockLine } from '../../../streets/share.js';
import { fit } from './manufactured.js';
import { fountain } from './hearst-fountain.js';
import { hedge } from '../../design.js';
import { pale,satin,joint,deep,flank,nickel } from './mac-stone.js';

const paver=new M(0xbdb7ad,.0216),border=new M(0x9b9489,.0216),
  granite=new M(0x716b64,.0216),lawn=new M(0x75844f,.0217),soil=new M(0x554c39,.0217),
  cedar=new M(0xa57b51,.0218),black=new M(0x343634,.42),green=new M(0x498542,.36),
  blue=new M(0x2f4147,.33),veneer=new M(0xe4e2dd,.36),screen=new M(0x8ea398,1.04);
export const mapleBeds=[
  [1322.12,-6.849,.927],[1323.816,-8.268,.613],[1317.16,-8.847,.588],
  [1314.384,-41.614,1.249],[1306.743,-44.973,.931],
  [1321.048,-40.147,.778],[1318.991,-49.993,.864],[1321.341,-53.799,.763],
  [1309.219,-62.337,1.123],[1320.216,-64.871,.751],[1313.147,-72.713,.959],
];
const smallBeds=[-22.181,-27.642,-32.847,-38.087,-43.116,-48.447,-55.676,-61.327,-67.445,-72.687];
export const eastTreeRow=smallBeds.map((y,i)=>[1326.616+(i<5?-.194:.167),y,.383]);
function bed(x,y,u,t,h=.61,r=.312,m=soil){
  B(x,y,.132,u,t,h-.097,border);
  B(x-.022,y-.024,h-.131,u+.022,t+.021,h,pale);
  B(x+r,y+r,h-.007,u-r,t-r,h+.021,m);
  for(const v of [y,t])for(let i=x+1.326;i<u-.17;i+=1.326)
    B(i-.007,v-.029,.186,i+.009,v+.028,h+.002,joint);
  for(const v of [x,u])for(let j=y+1.326;j<t-.17;j+=1.326)
    B(v-.029,j-.007,.187,v+.028,j+.009,h+.002,joint);
  block(x+.037,y+.028,u-.031,t-.035);
}
function seat(fine){
  for(const x of [-1.038,1.038]){
    B(x-.041,-.261,.007,x+.043,.23,.404,metal);
    B(x-.058,-.257,.372,x+.052,.269,.453,zinc);
    B(x-.042,.179,.422,x+.043,.228,.938,metal);
  }
  if(fine){
    for(let i=0;i<5;i++)B(-1.271,-.231+i*.102,.408,1.273,-.134+i*.102,.462,cedar);
    for(let j=0;j<3;j++)B(-1.266,.132+j*.009,.578+j*.121,1.271,.191+j*.009,.688+j*.121,cedar);
    for(const x of [-1.042,0,1.041]) {
      rod(v(x,-.196,.415),v(x,-.196,.679),.022,metal,7);
      rod(v(x,-.196,.676),v(x,.158,.672),.023,metal,7);
    }
  }else{
    B(-1.269,-.23,.411,1.27,.258,.461,cedar);
    B(-1.266,.134,.579,1.269,.206,.929,cedar);
  }
}
const seating=[[1305.578,-24.096,0],[1318.118,-27.242,0],[1314.017,-31.067,0],
  [1319.725,-37.188,3],[1317.68,-55.876,3],[1311.456,-68.771,2],[1325.062,-41.218,1],[1325.23,-57.823,1]];
export function courtSeats(){
  for(const [x,y,k] of seating)fit(seat,v(x,y,.19),k*Math.PI/2,1,1,47);
}
function paving(){
  B(1294.518,-79.347,.076,1329.476,-3.451,.183,paver);
  B(1329.447,-79.347,.101,1333.942,-3.461,.149,paver);
  for(let y=-78.916;y< -3.471;y+=1.431) {
    B(1295.113,y,.177,1329.466,y+.012,.187,border);
    B(1329.457,y,.144,1333.915,y+.017,.158,border);
  }
  for(let x=1295.922;x<1329.337;x+=1.697)B(x,-79.339,.174,x+.012,-3.477,.188,border);
  for(const x of [1297.682,1300.647,1328.371]){
    B(x,-78.908,.18,x+.134,-3.522,.19,granite);
    B(x+.056,-78.911,.186,x+.077,-3.52,.195,deep);
  }
  B(1305.276,-77.871,.179,1324.937,-76.381,.19,border);
  B(1327.938,-80.147,.075,1334.091,-76.379,.168,paver);
  for(let t=1299.418;t<1328.309;t+=1.248)B(t,-77.864,.185,t+.029,-76.377,.201,granite);
}
function planted(){
  bed(1295.237,-11.835,1298.177,-4.18,.521,.237);
  bed(1302.415,-12.337,1324.642,-4.588,.558,.307,lawn);
  bed(1302.617,-23.013,1307.101,-16.552,.563,.236);
  bed(1312.649,-24.703,1324.299,-21.304,.559,.27,lawn);
  bed(1320.632,-31.419,1324.298,-24.755,.548);
  bed(1320.666,-45.734,1324.339,-31.472,.57,.304,lawn);
  bed(1302.386,-49.183,1309.851,-43.082,.601,.301);
  bed(1311.876,-49.171,1316.501,-39.725,.604,.319);
  bed(1318.071,-55.343,1324.293,-47.782,.594,.322,lawn);
  bed(1303.656,-68.27,1314.139,-57.173,.536,.328);
  bed(1319.018,-68.392,1324.339,-61.811,.583);
  bed(1305.303,-76.26,1324.292,-69.491,.624,.367,lawn);
  for(const [x,y,u,t] of [
    [1296.697,-11.374,1296.697,-4.889],
    [1303.147,-11.586,1321.717,-11.586],[1303.437,-17.347,1303.437,-22.055],
    [1313.311,-22.124,1323.72,-22.124],[1323.022,-30.978,1323.007,-44.885],
    [1304.823,-58.301,1304.823,-67.665],
    [1305.989,-75.32,1323.218,-75.32],[1323.22,-69.994,1323.211,-74.167],
  ])hedge(v(x,y,.559),v(u,t,.568),1.042,.562,0x586d41,7);
  for(const [x,y] of [...mapleBeds,...eastTreeRow]){
    if(x>1325){
      B(x-.636,y-.648,.181,x+.63,y+.62,.222,metal);
      B(x-.457,y-.458,.212,x+.45,y+.459,.233,soil);
      for(let j=-4;j<5;j++)B(x-.611,y+j*.131,.221,x+.606,y+j*.131+.028,.241,nickel);
    }
    block(x-.111,y-.121,x+.109,y+.123);
  }
  for(const [x,y,k] of seating){
    const a=k%2?.27:1.251,b=k%2?1.246:.27;
    block(x-a,y-b,x+a,y+b);
  }
}
function docks(){
  // The standing rows on this side of Bay run toward Grosvenor. Only
  // parked bicycles are used, and the kiosk bears the local stop name.
  dockLine(1330.876,-35.766,v(0,-1,0),35,false);
  const f=segment([1330.721,-65.876],[1330.721,-64.781]);
  f.ledge(0,f.width,.144,.225,-.275,.23,metal);
  f.ledge(.042,1.036,.203,2.398,-.263,.116,black);
  f.ledge(.057,1.019,1.861,2.353,.083,.142,blue);
  f.ledge(.042,1.036,2.218,2.356,.089,.157,green);
  letters(f,'BIKE SHARE TORONTO',.534,2.245,.832,.059,.172,veneer);
  letters(f,'BAY ST',.726,2.079,.344,.079,.154,light);
  letters(f,'WELLESLEY ST W',.556,1.956,.696,.071,.158,light);
  f.ledge(.207,.886,1.108,1.768,.111,.173,nickel);
  f.ledge(.239,.851,1.136,1.746,.172,.193,blue);
  f.panel(.316,.775,1.251,1.623,.207,screen);
  for(let k=0;k<4;k++)f.panel(.289,.295+k*.072+.114,1.314+k*.063,1.336+k*.063,.216,black);
  for(const z of [.841,.996])f.ledge(.406,.607,z,z+.089,.114,.163,satin);
  rod(f.at(.517,2.391,-.05),f.at(.517,3.167,-.05),.054,metal,8);
  const q=(u,d)=>f.at(u,3.13+.36*d,d);
  quad(q(-.077,-.519),q(1.129,-.519),q(1.129,.401),q(-.077,.401),blue);
  for(const u of [-.077,.228,.533,.837,1.129])rod(q(u,-.519),q(u,.401),.013,satin,5);
  block(1330.54,-65.939,1331.09,-64.709);
}
export function hearstCourt(){
  group('赫斯特楼东院与湾街停车桩 · Hearst east court and Bay Street bicycle docks');
  paving();
  planted();
  docks();
  fountain();
}
