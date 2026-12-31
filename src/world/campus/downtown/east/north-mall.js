// Public areas behind the 1 Dundas entrance and the Yonge cross-aisle.
// The Dundas foyer has a lower datum than Nike at Trinity Square. The
// grade correction is continuous along the long inside passage.
import {
 M,v,B,group,bay,slab,strip,plate,curtain,sides,quad,white,nickel,aluminium,brass,led,
}from './construction.js';
import {supply,riseOnMall}from './north-plan.js';
import {northStairs}from './north-stairs.js';
import {northStation}from './north-station.js';
const beige=new M(0xd3c6af,.0214),pearl=new M(0xd9d2c4,.0216),
 pale=new M(0xe7ded1,.0214),cold=new M(0xe1ded6,.0215),wall=new M(0xbba694,.0216),
 road=new M(0x928b81,.0215),metal=new M(0xa9a597,.494),whitewash=new M(0xeae2d1,.022),
 sky=new M(0x605650,.371),rib=new M(0x52504c,.471),tint=new M(0x889a99,-7.35);
const tone=(x,y)=>x<1504.85?road:x<1527.994?beige:x>1549.145?pale:pearl;
function northGround(){
  group('Eaton Centre • divided service floor, Simons gallery and east bank');
  const pt=(x,y,z=false)=>v(x,y,riseOnMall(x,y)+(z?-.404:0));
  function line(l,r,b,t,c){
    quad(pt(l,b),pt(r,b),pt(r,t),pt(l,t),c);
    quad(pt(l,t,true),pt(r,t,true),pt(r,b,true),pt(l,b,true),cold);
  }
  line(1464,1469.63,-1105.14,-1082.49,road);
  line(1469.63,1504.85,-1105.14,-1043.106,road);
  const xs=[1504.85,1528.413,1549.145,1551.526,1552.09,1566.17,1568.27];
  // Tessellate the transition over 55.213 m at the actual seam lines.
  // Horizontal cuts let the floor rise without moving any storefront.
  for(let i=1;i<xs.length;i++){
    const l=xs[i-1],r=xs[i];
    for(let j=0;j<12;j++){
      const t=-1043.106-55.213*j/12;
      line(l,r,t-55.213/12,t,tone(l,t));
    }
    line(l,r,-1163.52,-1098.319,tone(l,-1145.432));
  }
}
function closures(){
  for(let i=1;i<supply.length;i++)curtain(supply[i-1],supply[i],.176,4.514,wall);
}
export function northMall(){
 northGround();
 northStairs();
 northStation();
 closures();
}

