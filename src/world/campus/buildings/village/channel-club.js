// College Street United / Channel Club, northwest corner at Bathurst.
// PolygonZ 106628 is the outer trace of 106621/624/626/627. Roof 106623
// is the only fragment that had made it into context.txt. Walk around
// the external perimeter once; the 0.9 m upstand follows the inner arc.
import { M, B, plate, faces, rectangle, zinc, metal, rod, reveal, door, letters, ash, cream, quad, tri, v } from '../park-east/common.js';
import {vent,condenser} from '../survey/lab-fittings.js';
import {lights,clay,brick,ox,sand,iron,drip,stack} from './harbord-sash.js';
const umber=new M(0x855749,.0215), stone=new M(0xb5a595,.0216),gravel=new M(0x897f7a,.16);
const arc=[[-507.4,-340],[-508.3,-340],[-509.3,-340.2],[-510.2,-340.4],[-511,-340.8],[-511.9,-341.2],[-512.7,-341.7],[-513.4,-342.3],[-514,-343],[-514.6,-343.7],[-515.1,-344.5],[-515.5,-345.4],[-515.8,-346.3],[-516.1,-347.2],[-516.2,-348.1],[-516.3,-349]];
const sides=[[-544,-334.6],[-534.6,-334.7],[-534.6,-335.2],[-532.4,-335.2],[-527.8,-328.2],[-525.5,-328.1],[-525.5,-320],[-526.2,-320],[-526.2,-307.8],[-505.2,-308.1],[-505.1,-320.2],[-504.9,-335.8],[-504.8,-339.8],[-503.4,-339.9],[-503.4,-343.4],[-507.4,-343.3],...arc,[-518.1,-349],[-518.1,-352.5],[-520.2,-352.5],[-520.2,-355.4],[-540.2,-355.8],[-540.2,-354.8],[-543.8,-355],[-543.8,-346.7],[-543.9,-336.7]];
const tower=[[-518.1,-349],[-513.1,-349],[-513.1,-353.9],[-518.1,-353.8]];
function belfry(f,i){
  if(i===3)return;
  const w=f.width,c=w/2;
  f.panel(0,w,0,16.9,0,clay);
  for(const x of [.268,w-.268]){
    f.ledge(x-.241,x+.241,.074,16.852,-.029,.276,brick);
    for(const t of [1.343,5.736,10.37,14.841,16.78])f.ledge(x-.277,x+.277,t,t+.164,-.099,.316,stone);
  }
  for(const t of [.225,5.736,10.358,15.603,16.574])f.ledge(0,w,t,t+.197,-.188,.214,stone);
  if(i===0)return;
  for(const [foot,head,count] of [[1.02,4.586,2],[6.317,9.044,2],[11.345,14.284,3]]){
    for(let j=0;j<count;j++){
      const x=c+(j-(count-1)/2)*1.051,r=.367;
      f.panel(x-r,x+r,foot,head,.023,iron);
      for(let t=foot+.077;t<head;t+=.193)f.panel(x-r,x+r,t,t+.041,.061,umber);
      tri(f.at(x+r,head,.025),f.at(x-r,head,.025),f.at(x,head+.621,.025),iron);
      for(const d of [-1,1]){
        const a=f.at(x+d*r,head,.095);
        rod(a,f.at(x,head+.636,.095),.071,stone,6);
        rod(a,f.at(x+d*r,foot,.095),.057,stone,6);
      }
    }
  }
}
function masonry(f,i){
  const w=f.width,curved=i>=16&&i<=30,end=i>=7&&i<=9,front=i===34||i===10||i===11;
  const h=end?17.5:19.7;
  if(i===31||i===32)return;
  const count=([3,0,0,2,0,2,0,4,6,4,5,1,0,1,1,1])[i]??(curved?1:i===34?6:i===37?2:i===38?3:0);
  if(!count){
    f.panel(0,w,0,h,0,umber);drip(f,h);return;
  }
  const span=w/count;
  for(let k=0;k<count;k++){
    const a=k*span,b=a+span, edge=curved?.042:front?.258:.474;
    if(i===34&&k===2){
      door(f,(a+b)/2,0,3.144,span/2,iron);
      letters(f,'456',(a+b)/2,2.89,.774,.209,.071,cream);
    }else lights(f,a,b,0,3.144,front?stone:umber,[[a+edge,b-edge,curved?1:3]],curved||front?.354:1.098,2.786,iron,1.811,.787);
    const floors=end?6:7,pitch=(h-3.144)/floors;
    for(let j=0;j<floors;j++){
      const t=3.144+j*pitch;
      lights(f,a,b,t,t+pitch,umber,[[a+edge,b-edge,curved?1:3]],t+.49,t+pitch-.316,iron,1.45,.328);
    }
    if(!curved)f.ledge(a,a+.137,.429,h-.121,-.054,.113,umber);
  }
  for(const t of [3.058,h-.418])f.ledge(0,w,t,t+.119,-.01,.126,stone);
  drip(f,h);
}
export function channelTop(f,i,z,h){
  const w=f.width;
  f.panel(0,w,19.7,h,0,stone);
  if([0,1,2,3,11].includes(i)){
    vent(f,.618,w-.625,22.541,25.594);
    f.ledge(0,w,21.843,22.094,-.053,.197,umber);
    stack(f,.282,20.281,h);
  }
  drip(f,h);
}
export function channelRoof(h){
  faces(sides,masonry);
  // The tower occupies the notch along College. Avoid a buried duplicate
  // under the narrower north end. One transition wall closes its step.
  const upper=[...sides.slice(0,7),...sides.slice(10)];
  plate(upper,19.7,gravel);plate([sides[6],...sides.slice(7,11)],17.5,gravel);
  faces(tower,belfry);plate(tower,16.9,gravel);
  const outer=[[-520.2,-352.5],[-520.6,-349.6],[-520.1,-346.1],[-519.3,-344],[-517.5,-341],[-515.9,-339.3],[-513,-337.4],[-510.8,-336.6],[-507.4,-336.1],[-504.9,-335.8]];
  const parapet=[...outer,...sides.slice(12,34)];
  plate(parapet,20.02,stone);
  faces(parapet,f=>f.panel(0,f.width,19.7,20.02,0,stone));
  B(-525.513,-320.24,17.476,-505.116,-320,19.702,umber);
  B(-543.611,-336.543,19.7,-534.817,-335.189,20.622,ash);
  // Infill at the north face and above the lancets.
  B(-518.1,-349.083,16.873,-516.301,-349,19.702,umber);
  B(-518.163,-352.454,16.898,-518.1,-349,19.699,umber);
  const finial=v(-513.341,-353.629,20.33);
  for(let j=0;j<4;j++){
    const a=j*Math.PI*.5,b=a+Math.PI*.5;
    tri(v(finial.x+.39*Math.cos(a),finial.y+.39*Math.sin(a),16.812),v(finial.x+.39*Math.cos(b),finial.y+.39*Math.sin(b),16.812),finial,stone);
  }
  condenser(-542.635,-342.742,h,1,2);condenser(-535.813,-341.377,h,2,1);
}
