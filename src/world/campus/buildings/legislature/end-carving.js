// Repeated carved stone members. The halves of each knot overlap at a
// different depth. Only the common castings are instanced. The arches,
// divided glazing, wall returns and block layout belong to each pavilion.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B,rod,quad } from '../../core/geometry.js';
import { origin,angle } from '../../../../simulation/campus/legislature.js';
import { fit } from '../quad/park/manufactured.js';
import { sides,trim,cut,shadow,brown } from './stone.js';
const sun=new M(0xc8987e,.0212),dark=new M(0x774d41,.0212);
function capital(fine){
  B(-.178,-.124,-.272,.178,.174,.059,trim);
  B(-.214,-.157,.016,.216,.203,.097,cut);
  if(!fine)return;
  const p=(x,y,z)=>new V(x,y,z);
  B(-.188,-.128,-.257,.188,.178,-.221,dark);
  for(let k=-2;k<=2;k++){
    const x=k*.066;
    const root=p(x*.691,-.151,-.218),tip=p(x,-.177,-.008),r=p(x,-.198,-.127);
    const a=p(x-.043,-.155,-.112),b=p(x+.042,-.162,-.107);
    quad(root,b,tip,r,trim);quad(root,r,tip,a,sun);
    rod(p(x*.68,-.16,-.174),tip,.011,sun,5,.017);
  }
  for(const s of sides){
    const point=(u)=>{
      const a=u*6.155,r=.063-.051*u;
      return p(s*(.144+r*Math.sin(a)),-.182,-.043+r*Math.cos(a));
    };
    for(let i=0;i<11;i++)rod(point(i/11),point((i+1)/11),.013,brown,4);
  }
}
function braid(fine){
  B(-.412,-.023,-.283,.412,.059,.282,brown);
  if(!fine){
    for(const s of sides)rod(new V(-.41,-.049,.207*s),new V(.409,-.05,-.207*s),.063,trim,4);
    return;
  }
  const p=(t,d)=>{
    const a=(t+.5)*Math.PI;
    return new V(t*.842,-.069-.025*d*Math.sin(a*2),d*.206*Math.cos(a));
  };
  for(const s of sides){
    for(let i=0;i<14;i++){
      const j=i/14-.5,k=(i+1)/14-.5;
      rod(p(j,s),p(k,s),.049,cut,6);
      rod(p(j,s).add(new V(0,-.052,0)),p(k,s).add(new V(0,-.052,0)),.013,sun,4);
    }
    for(const x of [-.307,.307]){
      const root=new V(x,-.104,s*.057);
      for(const j of sides)rod(root,new V(x+j*.083,-.127,s*.163),.012,sun,4,.036);
    }
    rod(new V(0,-.107,.068*s),new V(.058,-.141,.127*s),.023,trim,4,.041);
  }
}
function frond(fine){
  B(-.21,-.031,-.301,.21,.082,.304,dark);
  if(!fine){
    B(-.148,-.081,-.143,.141,.019,.137,trim);
    return;
  }
  for(const s of sides){
    for(const sign of sides){
      const p=t=>new V(s*(.099+.087*Math.sin(4.71*t)),-.078-.026*t,sign*(.114-.104*Math.cos(t*4.71)));
      for(let j=0;j<8;j++)rod(p(j/8),p((j+1)/8),.018,trim,4);
      for(const j of [-1,0,1]){
        const t=new V(s*.083,-.058,sign*.227);
        rod(t,t.add(new V(.078*j,-.044,.061*sign)),.023,cut,4,.012);
      }
    }
  }
  const point=t=>new V(.081*Math.cos(2*t*Math.PI),-.095,.081*Math.sin(2*t*Math.PI));
  for(let i=0;i<12;i++)rod(point(i/12),point((i+1)/12),.019,sun,5);
}
export const westCentre=-52.242;
export function legislatureOrders(){
  const c=Math.cos(angle),s=Math.sin(angle);
  const at=(u,v,z)=>new V(origin[0]+c*u-s*v,origin[1]+s*u+c*v,z);
  for(const i of [-4,-3,-2,-1,0,1,2,3,4]){
    fit(braid,at(westCentre+i*.846,6.674,22.479),angle,1,1,68);
  }
  for(const sign of sides){
    for(let j=-2;j<=2;j++){
      fit(frond,at(westCentre+sign*1.892+j*.421,6.624,13.148),angle,1,1.128,47);
    }
    for(const z of [16.653,21.732,25.463]){
      if(z===25.463){
        for(const k of [.819,2.467,3.967])for(const d of [-.123,.119]){
          fit(capital,at(westCentre+sign*k+d,6.627,z),angle,.761,.846,74);
        }
      }else if(z===21.732){
        for(const u of [1.899,3.793])for(const d of [-.163,.161]){
          fit(capital,at(westCentre+sign*u+d,6.617,z),angle,.955,1.082,66);
        }
        fit(capital,at(westCentre+sign*.158,6.612,z),angle,1,1.149,67);
      }else{
        for(const t of [.156,1.899,3.603])fit(capital,at(westCentre+sign*t,6.593,z),angle,1.007,1.153,66);
      }
    }
  }
  for(const x of [-40.32,-34.279,-28.184,-21.918])for(const j of [-1,0,1]){
    fit(capital,at(x+j*.182,20.854,19.549),angle,.561,.938,61);
  }
}
