// ACO TOBuilt 3017. The alternating holes and two dark grooves in
// each bargeboard repeat along the rake, interrupted by a timber tie.
import { gableFace,hipSkin } from './pitched-skin.js';
import { B,M,v,span,panel,quad,tri,rod,Z,glazing,oak,cream,brass,zinc,ash } from '../../axis-north/fabric.js';
import { faceBrick,roofSlate } from '../../../../../engine/materials/masonry.js';
import { mounted } from './grenville-letters.js';
export const terra=new M(0x9d513c,faceBrick),red=new M(0xba5d40,faceBrick),pale=new M(0xe0dbcb,.0216);
export const black=new M(0x252428,.43),white=new M(0xd7d8cc,.429),slate=new M(0x474a4e,roofSlate);
export const stone=new M(0xad9982,.0216),bronze=new M(0x58453d,.444),coal=new M(0x40373b,.42);
export const navy=new M(0x274255,.41),green=new M(0x214943,.436),steel=new M(0x6e6a69,.45);
export const leaf=new M(0x30492d,.408),light=new M(0xffdda8,1.38),glass=glazing(-7);
const grey=new M(0x767a7d,faceBrick),milk=new M(0xcac9be,faceBrick),blue=new M(0x677c88,faceBrick);
const lintel=new M(0xc07b5a,.0215),fir=new M(0x465837,.413),tint=new M(0xb6c5bf,-8);
const brown=new M(0x786257,.37928),warm=new M(0x9d836f,.37939),cool=new M(0x535659,.37925);
const finishes=[
  [red,white,black,navy],[terra,white,black,navy],[blue,white,white,navy],[grey,pale,white,coal],
  [milk,pale,white,green],[terra,pale,black,green],[red,coal,white,green],[terra,green,black,black],
  [terra,bronze,bronze,navy],[red,bronze,bronze,black],
];
export const paint=i=>finishes[i];
// The front of Oak and Elm shows ten bores per rake. The drilled faces
// meet at a mitred ridge. The top return and the underside have opposite
// normals, regardless of the sign of the horizontal slope.
function rake(x,side,m,grooves){
  const slope=2.624,len=Math.hypot(1.794,slope),dx=1.794*side/len,dz=-slope/len;
  const p=(d,u,y=-.413)=>v(x+dx*d+dz*u,y,9.056+dz*d-dx*u);
  const apex=(u,y=-.413)=>p(-dz*u/dx,u,y);
  const a=.147,b=.124,top=.201,end=top+20*a;
  const outline=[[a,0],[a,.073],[a,b],[0,b],[-a,b],[-a,.073],
    [-a,0],[-a,-.073],[-a,-b],[0,-b],[a,-b],[a,-.073]];
  for(let i=0;i<10;i++){
    const centre=top+a*(2*i+1);
    const ring=outline.map(([d,u])=>{
      const t=.068/Math.hypot(d,u);
      return [p(centre+d,u),p(centre+d*t,u*t),p(centre+d*t,u*t,-.314)];
    });
    for(let j=0;j<12;j++){
      const [outer,hole,back]=ring[j],[q,r,s]=ring[(j+1)%12];
      quad(hole,r,q,outer,m);
      quad(r,hole,back,s,m);
    }
    if(grooves&&i<9)for(const d of [.123,.159])quad(p(centre+d,-.087,-.422),p(centre+d,.087,-.422),
      p(centre+d+.011,.087,-.422),p(centre+d+.011,-.087,-.422),coal);
  }
  quad(apex(-b),apex(b),p(top,b),p(top,-b),m);
  quad(p(end,-b),p(end,b),p(len,b),p(len,-b),m);
  quad(p(len,-b),p(len,b),p(len,b,-.294),p(len,-b,-.294),m);
  for(const u of [-b,b]){
    gableFace(-u,apex(u),p(len,u),p(len,u,-.294),apex(u,-.294),m);
    rod(apex(u,-.422),p(len,u,-.422),.017,m,5);
  }
  quad(apex(-b,-.297),p(len,-b,-.297),p(len,b,-.297),apex(b,-.297),coal);
}
const mortar=new M(0xbfb3a4,.0217),lime=new M(0xe4e0d7,.0215);
function ventilator(x,i,trim,brick){
  const painted=i>=2&&i<=4,edge=i<2?stone:i===5?black:trim;
  const at=(r,t,y)=>v(x+r*Math.cos(t),y,7.639+r*Math.sin(t));
  // Short radial brick courses under the grille. The side pendants of
  // the painted cottages stand proud of their unpainted equivalents.
  for(let j=0;j<13;j++){
    const a=Math.PI*(.939+j*.086),b=a+.242;
    quad(at(.233,a,-.097),at(.343,a,-.097),at(.343,b,-.097),at(.233,b,-.097),
      painted?brick:j%3?red:lintel);
  }
  for(const s of [-1,1]){
    const u=x+s*.447,face=painted?trim:brick;
    B(u-.108,-.145,7.454,u+.108,-.071,7.766,face);
    B(u-.123,-.177,7.731,u+.123,-.083,7.799,face);
    tri(v(u-.056,-.146,7.455),v(u,-.146,7.386),v(u+.056,-.146,7.455),face);
    if(!painted)for(const z of [7.531,7.606,7.682])
      B(u-.107,-.15,z,u+.107,-.143,z+.008,i===0?stone:mortar);
  }
  rod(v(x,-.064,7.639),v(x,-.142,7.639),.255,edge,24);
  rod(v(x,-.144,7.639),v(x,-.164,7.639),.211,black,24);
  for(let j=-5;j<=5;j++){
    const d=Math.sqrt(.206**2-(j*.037)**2);
    B(x-d,-.183,7.632+j*.037,x+d,-.137,7.648+j*.037,painted?trim:steel);
  }
  B(x-.694,-.344,7.922,x+.697,-.211,8.009,trim);
  B(x-.041,-.308,7.889,x+.046,-.16,8.942,trim);
  if(painted)return;
  B(x-.052,-.36,7.842,x+.053,-.242,7.931,trim);
  // Turned timber drop directly in front of the round opening.
  const profile=[[7.849,.04],[7.811,.026],[7.781,.053],[7.749,.061],
    [7.74,.054],[7.73,.059],[7.72,.053],[7.702,.055],[7.662,.029],[7.653,.012]];
  for(let k=1;k<profile.length;k++){
    const [a,r]=profile[k-1],[b,t]=profile[k];
    rod(v(x,-.303,a),v(x,-.303,b),r,trim,8,t);
  }
}
function nameStone(x,name){
  // Recess each corner of the cast plaque. The lettering stands clear
  // of the front plane and the short returns meet the actual brickwork.
  const points=[];
  for(let k=0;k<4;k++){
    const signX=k===0||k===3?1:-1,signZ=k<2?1:-1;
    for(let j=0;j<=4;j++){
      const a=(k+3)*Math.PI/2-j*Math.PI/8;
      points.push([x+.354*signX+.048*Math.cos(a),7.075+.176*signZ+.048*Math.sin(a)]);
    }
  }
  const face=([u,z],d=-.122)=>v(u,d,z);
  for(let k=0;k<points.length;k++){
    const a=points[k],b=points[(k+1)%points.length];
    tri(v(x,-.122,7.075),face(a),face(b),lime);
    quad(face(b),face(a),face(a,-.061),face(b,-.061),lime);
  }
  mounted(name,x,-.139,7.093,.424,.099,coal,.128,.511,.022);
  mounted('COTTAGE',x,-.139,6.954,.569,.103,coal,.139,.414,.021);
}
export function gable({i,name,bay:x}){
  const [brick,trim]=paint(i),rid=v(x,-.331,9.087),back=v(x,4.918,9.087);
  tri(v(x-1.636,-.065,6.674),v(x+1.636,-.065,6.674),v(x,-.065,9.053),brick);
  for(const s of [-1,1]){
    const edge=v(x+s*1.822,-.354,6.523),tail=v(edge.x,3.792,6.531);
    if(s===1)quad(rid,edge,tail,back,slate);
    else quad(edge,rid,back,tail,slate);
    // Under the deep verge the back of the drilled board stops well
    // short of the brick. Line the overhang down to the gable wall.
    const underRidge=rid.sub(Z.scale(.128)),underEdge=edge.sub(Z.scale(.128));
    const wallRidge=v(x,.041,underRidge.z),wallEdge=v(edge.x,.041,underEdge.z);
    const soffit=s===1?[underRidge,wallRidge,wallEdge,underEdge]:[underEdge,wallEdge,wallRidge,underRidge];
    quad(...soffit,coal);
    if(s===1)quad(rid,underRidge,underEdge,edge,trim);
    else quad(edge,underEdge,underRidge,rid,trim);
    hipSkin(v(x,5.407,7.29),back,tail,slate);
    rod(edge,rid,.047,coal,8);
    rake(x,s,trim,i!==2&&i!==3&&i!==4);
    B(x+s*1.592-.078,-.269,6.277,x+s*1.592+.077,.092,6.819,trim);
  }
  rod(rid,back,.041,bronze,8);
  ventilator(x,i,trim,brick);
  nameStone(x,name);
}
function reveal(l,r,y,z,h,i,upper){
  const d=y+1.954,x=(l+r)/2;
  for(const u of [l,r])B(u-.026,y+.049,z,u+.027,d+.017,h,stone);
  B(l,y+.039,z-.052,r,d+.009,z+.033,stone);
  B(l,y+.033,h-.037,r,d+.024,h+.036,cream);
  panel(l,r,d,z,h,upper?cool:i===6?warm:brown);
  B(x-.197,d-.597,h-.074,x+.189,d-.321,h-.036,i%3===0?light:cream);
  if(i===0&&!upper){
    // Mirrors, styling chair and product shelf at the hair studio.
    B(l+.081,d-.098,z+.411,r-.081,d-.027,h-.096,steel);
    B(l+.111,d-.133,z+.459,r-.122,d-.076,h-.157,tint);
    rod(v(x,y+.951,z+.067),v(x,y+.951,z+.439),.061,zinc,7);
    B(x-.263,y+.734,z+.429,x+.259,y+1.213,z+.546,black);
    B(x-.237,y+1.121,z+.516,x+.24,y+1.242,z+.873,black);
    for(let k=0;k<4;k++)rod(v(l+.127+k*.111,y+.491,z+.05),v(l+.127+k*.111,y+.491,z+.218),.042,k%2?green:bronze,6);
  }else if(i===6&&!upper){
    for(const u of [l+.121,r-.144]){
      B(u-.046,y+.626,z+.049,u+.047,d-.09,z+.401,oak);
      for(let k=0;k<6;k++)B(u-.064,y+.39+k*.248,z+.055,u+.065,y+.443+k*.248,h-.084,white);
    }
    B(l+.079,y+.789,z+.395,r-.074,d-.281,z+.474,oak);
    rod(v(x,d-.871,z+.484),v(x,d-.871,z+.519),.137,pale,11);
    for(const u of [x-.198,x+.189])rod(v(u,d-.78,z+.495),v(u,d-.78,z+.662),.041,tint,8);
    rod(v(x,d-.868,h-.048),v(x,d-.868,h-.423),.013,brass,6);
    rod(v(x,d-.868,h-.397),v(x,d-.868,h-.541),.113,light,9,.165);
  }else if(i===7&&!upper){
    B(l+.086,d-.413,z+.061,r-.064,d-.176,z+1.03,oak);
    for(let k=0;k<7;k++)B(l+.149+k*.068,d-.464,z+.966,l+.198+k*.068,d-.292,z+1.267,k%3?navy:green);
  }else{
    B(l+.083,y+.923,z+.045,r-.087,d-.263,z+.571,oak);
    for(const u of [l+.104,r-.112])B(u-.053,y+.43,z+.032,u+.061,y+.534,h-.051,pale);
    if(i%2===0)for(let k=0;k<6;k++)B(l+.048,y+.408,h-.162-k*.086,r-.052,y+.513,h-.136-k*.086,frame);
    if(i%2===1)rod(v(x,y+1.244,z+.573),v(x,y+1.244,z+.889),.142,stone,7,.079);
  }
}
const frame=new M(0xabaa98,.443);
export function opening(x,w,y,z,h,entry,upper=false){
  const {i}=entry,[brick,trim,metal]=paint(i),l=x-w/2,r=x+w/2;
  reveal(l,r,y,z,h,i,upper);
  panel(l,r,y+.129,z,h,glass);
  for(const u of [l,r])B(u-.037,y+.053,z,u+.042,y+.188,h,metal);
  const bottom=z+.043,top=h-.039;
  for(const t of [bottom,top,...(i===0||i===8?[]:[(z+h)*.5])])
    B(l,y+.041,t-.034,r,y+.162,t+.037,metal);
  if(i===2||i===3||i===5){
    for(const x of [l+w/3,r-w/3])B(x-.011,y+.071,z,x+.012,y+.139,h,metal);
    for(let u=1;u<4;u++)B(l,y+.069,z+u*(h-z)/4-.013,r,y+.138,z+u*(h-z)/4+.015,metal);
  }
  B(l-.106,y-.099,z-.103,r+.112,y+.227,z+.014,metal===white?white:stone);
  if(i===6)for(const u of [l,r])B(u-.043,y-.048,z,u+.054,y+.085,h,white);
  // The masonry over the main upper window has narrow, alternating
  // headers with staggered joints. Other openings have flatter heads.
  const main=upper&&Math.abs(x-entry.bay)<.01;
  const n=main?13:9,span=w+(main?.033:.104);
  const painted=i>=2&&i<=4;
  const dy=y-.021,base=h+.018,head=h+(main?.288:.193);
  const edge=(j,t,gap=0)=>v(x+(span*(j/n-.5)+gap)*(1+t*.141),dy,base+t*(head-base));
  if(main){
    quad(v(x-span*.5,dy+.003,base),v(x+span*.5,dy+.003,base),
      v(x+span*.572,dy+.003,head),v(x-span*.572,dy+.003,head),painted?brick:mortar);
  }
  for(let j=0;j<n;j++){
    const skin=painted?brick:j%3===0?lintel:brick;
    const course=(a,b,m)=>quad(edge(j,a,.005),edge(j+1,a,-.005),edge(j+1,b,-.005),edge(j,b,.005),m);
    if(main&&j%2){
      course(0,.428,skin);course(.458,1,painted?brick:j%3?red:lintel);
    }else course(0,1,skin);
  }
}
export function creeper(x,y,z,high,seed){
  const d=Math.ceil(high/.219);
  for(let i=0;i<d;i++){
    const a=x+.136*Math.sin(seed+i*.56);
    if(i>0)rod(v(a,y-.023,z+i*.212),v(x+.136*Math.sin(seed+(i-1)*.56),y-.023,z+(i-1)*.212),.017,bronze,5);
    for(const s of [-1,1]){
      const p=v(a,y-.023,z+i*.212),q=v(a+s*.231,y-.062,z+i*.212+.131);
      rod(p,q,.017,bronze,4);
      for(let j=0;j<4;j++){
        const base=v(q.x-s*.079*j,y-.083-.017*j,q.z-.068*j+.072*Math.sin(j+seed+i));
        const tip=base.add(v(s*.127,-.036,-.207));
        quad(base,base.add(v(s*.141,-.078,-.071)),tip,base.add(v(-s*.093,-.034,-.137)),(i+j)%2?leaf:fir);
      }
    }
  }
}
