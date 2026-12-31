// The building is 0.171° off the local east axis. Preserve the additional
// 0.38° on Bay and the skew on the service drive independently.
import {basis,frame,M,v,plate,sides} from '../geometry.js';
import {schoolXY} from './rogers-plan.js';
export const pt=(x,y,z)=>v(...schoolXY(x,y),z);
export const line=(a,b)=>frame(schoolXY(...a),schoolXY(...b));
const body=basis(...schoolXY(0,0),.9999955537,.002982);
export const box=(x,y,z,X,Y,Z,m)=>body.box(x,-Y,z,X,-y,Z,m);
export const paving=(x,y,X,Y,z,m)=>body.cap(x,X,-Y,-y,z,m);
export const footprint=p=>p.map(q=>schoolXY(...q));
export function slab(p,z,t,m,top=m){
 const rings=[footprint(p)];
 sides([rings[0].slice().reverse()],z,t,m);
 plate(rings,t,top);
 plate(rings,z,m,true);
}
export const curtainBlack=new M(0x20272e,.368),recess=new M(0x322f32,.311),
  limestone=new M(0xd6caac,.0212),fin=new M(0x8d8b85,.435),
  parapet=new M(0xd4d1ca,.493),soffit=new M(0xb5aea5,.0214),
  acid=new M(0x729096,-7.64),opal=new M(0x96aaaa,-7.59),
  concrete=new M(0xb0a99c,.0212),slate=new M(0x545152,.327),
  ceiling=new M(0xddd6c6,.242),sand=new M(0xb5a083,.0212),
  grey=new M(0x8d8a85,.0216),brushed=new M(0xbbbdba,.5);
export const g7=17.046,g8=21.617,g9=26.211,roof=31.068;

