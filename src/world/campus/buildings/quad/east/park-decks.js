// Horizontal sections of 11 Wellesley. The City's nine unique T139454–62
// polygons describe the exposed crescents, including three slivers at the
// balcony returns. These splines join tangent points on those crescents.
// They describe the outer edge of the concrete, not the apartment walls.
import { B,M,X,Y,Z,v,panel,face,quad,plate,ash,iron,lead,zinc,cream } from '../../axis-north/fabric.js';
import { spandrel,vision } from '../../../../../engine/materials/solar-control.js';
import { elevations } from './assembly.js';
export const frit=new M(0xe3e7e7,spandrel),tint=new M(0x9faeb2,vision);
export const wire=new M(0xafb8b8,.478),porcelain=new M(0xe3e3d9,.412);
export const lap=new M(0x646566,.44),slab=new M(0xc1beb6,.0214);
export const ceiling=new M(0x969794,.0214),creamCoat=new M(0xcac8be,.413);
const upperSilk=new M(0xd6d9d9,-8),screenBack=new M(0xc9ccca,.385);

// Two coordinates continue a straight section. Six coordinates locate
// the two handles and end of a cubic arc. No perturbation with height.
export function profile(knots,step=1.187){
  const p=[knots[0]];
  for(const k of knots.slice(1)){
    if(k.length===2){p.push(k);continue;}
    const [x,y]=p.at(-1),[a,b,c,d,r,s]=k;
    const n=Math.max(3,Math.ceil((Math.hypot(x-a,y-b)+Math.hypot(a-c,b-d)+Math.hypot(c-r,d-s))/step));
    for(let i=1;i<=n;i++){
      const t=i/n,u=1-t;
      p.push([u*u*u*x+3*u*t*(u*a+t*c)+t*t*t*r,u*u*u*y+3*u*t*(u*b+t*d)+t*t*t*s]);
    }
  }
  if(Math.hypot(p.at(-1)[0]-p[0][0],p.at(-1)[1]-p[0][1])<.007)p.pop();
  return p;
}
export const podium=profile([
  [1498.59,-1.56],[1486.97,-3.18],[1471.06,-5.05],
  [1466.96,-5.739,1464.136,-8.938,1464.37,-13.52],
  [1466.37,-42.12],[1464.91,-54.96],
  [1464.438,-59.29,1467.75,-62.402,1471.9,-62.28],
  [1479.23,-62.03],[1495.99,-67.09],[1496.833,-67.34,1497.89,-67.409,1498.53,-67.41],
  [1503.964,-67.434,1508.343,-63.157,1508.35,-57.87],
  [1508.02,-42.26],[1507.71,-10.06],
  [1507.72,-4.513,1503.568,-.991,1498.59,-1.56],
],1.517);
export const retreat1=profile([
  [1493.09,-6.47],[1473.04,-8.45],
  [1469.69,-8.949,1467.043,-12.66,1467.54,-16.21],[1470.51,-39.92],[1467.89,-54.52],
  [1467.501,-57.208,1469.833,-59.534,1472.53,-58.99],[1480.46,-57.55],[1497.66,-61.59],
  [1502.378,-62.47,1506.711,-58.621,1506.19,-52.76],[1505.31,-25.481],[1505.34,-10.836],
  [1505.4,-7.171,1502.201,-4.358,1498.41,-5.21],
]);
export const retreat2=profile([
  [1494.68,-8.19],[1476.22,-9.41],
  [1472.63,-9.851,1469.754,-13.119,1470.06,-17.03],[1472.65,-37.82],[1470.24,-51.06],
  [1469.913,-53.701,1472.002,-55.924,1474.76,-55.52],[1481.95,-54.28],[1498.65,-56.53],
  [1503.191,-57.247,1507.223,-53.602,1506.92,-49.05],[1505.17,-24.27],[1505.78,-11.41],
  [1505.821,-8.188,1502.024,-5.771,1498.43,-6.95],
]);
export const retreat3=profile([
  [1494.95,-9.58],[1476.084,-10.873],
  [1472.902,-11.339,1470.96,-14.096,1471.384,-17.82],[1473.87,-38.04],[1471.44,-51.39],
  [1471.224,-53.252,1472.816,-54.953,1475.05,-54.46],[1481.93,-53.26],[1498.45,-55.5],
  [1502.527,-56.216,1506.021,-53.211,1505.78,-49.96],[1504.06,-25.91],[1504.65,-12.879],
  [1504.97,-9.941,1502.098,-7.161,1499.55,-8.06],
]);
export const retreat4=profile([
  [1493.85,-10.98],[1478.43,-11.26],
  [1475.388,-11.893,1473.248,-14.266,1473.43,-17.02],[1475.81,-37.06],[1473.59,-48.65],
  [1473.382,-50.953,1475.044,-52.555,1477.2,-52.04],[1483.05,-50.48],[1499.41,-52.4],
  [1503.494,-52.882,1506.046,-49.171,1505.57,-46.03],[1502.79,-21.32],[1505.11,-14.53],
  [1506.213,-10.71,1502.689,-7.042,1498.95,-8.54],
]);
export const crownPlate=profile([
  [1493.85,-10.98],[1479.2,-11.19],
  [1476.156,-11.237,1473.739,-13.757,1474.11,-17.04],[1476.39,-35.38],[1474.2,-43.99],
  [1473.171,-47.798,1477.378,-50.975,1480.9,-49.23],[1486.19,-46.7],[1500.47,-46.89],
  [1503.567,-46.938,1506.186,-44.164,1505.7,-41.01],[1502.79,-21.32],[1505.11,-14.53],
  [1506.283,-10.44,1502.376,-6.873,1498.95,-8.54],
],1.295);
// Between the two diagonal folds visible in the south photograph the
// long corner swaps sides. The fourth retreat stays under the first fold.
export const opposing=crownPlate.map(([x,y])=>[2979.83-x,y]).reverse();
export const retreats=[podium,retreat1,retreat2,retreat3,retreat4];
export const landings=[18.1,21.6,25.1,28.35,31.6,34.67];

const implant=new M(0x656965,.429);
function fixing(fine){
  // Two brackets and four clamps per guard panel. Width is one metre.
  panel(-.009,.009,-.013,0,1.123,wire);
  if(!fine)return;
  for(const s of [-1,1])face(v(s*.009,-.013,-.071),Y.scale(.051),Z.scale(1.184),wire);
  for(const x of [.083,.917]){
    panel(x-.022,x+.022,-.024,-.112,.072,implant);
    face(v(x-.022,-.024,.072),X.scale(.044),Y.scale(.067),implant);
    panel(x-.011,x+.012,-.031,.991,1.078,wire);
    for(const z of [-.084,.028,1.031])panel(x-.009,x+.009,-.036,z,z+.017,porcelain);
  }
}
// Glazed guard with a light ceramic field on the main balconies, clear at
// the crown and public deck. Both faces must work as seen from a terrace.
export function deck(p,z,{depth=.207,rail=true,privateDeck=false,top=slab,underside=ceiling}={}){
  plate(p,z,top);
  plate(p,z-depth,underside,true);
  elevations(p,(w,i,fit)=>{
    panel(0,w,0,z-depth,z,creamCoat);
    if(!rail)return;
    panel(0,w,-.009,z-.067,z+1.104,privateDeck?frit:upperSilk);
    if(privateDeck)panel(0,w,.031,z+.009,z+.798,screenBack);
    panel(0,w,-.016,z+1.064,z+1.117,wire);
    face(v(0,-.016,z+1.117),X.scale(w),Y.scale(.061),wire);
    const n=Math.max(1,Math.round(w/1.373));
    for(let k=0;k<n;k++)fit(fixing,w*k/n,0,z,w/n,1,27);
  });
}
