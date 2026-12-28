// 90 Queen's Park, protection deck beside the south return. The March
// walkway, April shoring and May eastern landing share the same opening.
// Keep all standards either behind the hoarding or outside the clear path.
import { M, v, X, B, rod, quad, segment, letters, place, emitter } from '../../park-east/common.js';
import { iron, zinc, lead } from './joinery.js';
import { black, nickel, silver, ivory, boxSection } from './sport.js';
import { fit } from './fittings.js';
const cement=new M(0x91887e,.023),plate=new M(0x767068,.0214),chalk=new M(0xc7b595,.023),
  timber=new M(0xba915f,.0218),ply=new M(0xd3ac73,.0218),grain=new M(0xac8057,.0218),
  tape=new M(0x817048,.17),channel=new M(0x3d4141,.32),wire=new M(0x56585a,.47),
  membrane=new M(0xd7d1c6,.19),lamp=new M(0xffefd6,1.34),gray=new M(0x595b61,.39);
const pi=Math.PI;
function trash(fine){
  rod(v(0,0,0),v(0,0,.073),.328,lead,20);
  rod(v(0,0,.044),v(0,0,.724),.286,black,20,.342);
  rod(v(0,0,.702),v(0,0,.817),.383,black,18);
  rod(v(0,0,.845),v(0,0,.874),.188,gray,20,.284);
  rod(v(0,0,.994),v(0,0,1.039),.392,lead,20,.337);
  rod(v(0,0,1.038),v(0,0,1.071),.371,nickel,20,.204);
  rod(v(0,0,1.067),v(0,0,1.093),.24,gray,20);
  for(let j=0;j<(fine?48:12);j++){
    const a=j*2*pi/(fine?48:12),p=(r,z)=>v(Math.cos(a)*r,Math.sin(a)*r,z);
    if(fine)boxSection(p(.318,.065),p(.372,.709),.034,.022,channel);
    boxSection(p(.372,.811),p(.459,.974),.019,.024,fine&&j%3===1?iron:lead);
  }
  for(const y of [-.209,.209])B(-.026,y-.022,.817,.026,y+.022,1.025,iron);
  if(!fine)return;
  for(let k=0;k<5;k++){
    const d=k*2*pi/5;
    place(v(.365*Math.cos(d),.365*Math.sin(d)),v(-Math.sin(d),Math.cos(d)),()=>{
      const f=segment([.23,0],[-.23,0]);
      letters(f,'RECYCLE',.233,.747,.264,.041,.024,ivory);
      for(let i=0;i<3;i++){
        const p=(q)=>f.at(.044+.024*Math.cos(q),.767+.02*Math.sin(q),.017);
        rod(p(i*2*pi/3),p((i+.76)*2*pi/3),.006,ivory,5);
      }
    });
  }
}
function deckBay(fine){
  for(const y of [.036,4.003]){
    B(-.096,y-.137,0,.119,y+.145,.068,wire);
    rod(v(0,y,.011),v(0,y,5.052),.051,nickel,7);
    for(const z of [3.219,3.834,4.398,5.026])rod(v(0,y,z),v(2.178,y,z),.043,lead,7);
    for(let j=0;j<4;j++){
      const x=j*.5445;
      rod(v(x,y,j%2?3.218:3.836),v(x+.5445,y,j%2?3.836:3.218),.037,zinc,6);
    }
    if(!fine)continue;
    for(const z of [.087,3.252,3.797,4.398,5.024]){
      B(-.078,y-.081,z-.046,.083,y+.078,z+.048,zinc);
      rod(v(.033,y-.126,z),v(.033,y+.123,z),.027,silver,6);
    }
    for(let j=0;j<2;j++)rod(v(j*1.089,y,.191),v((2-j)*1.089,y,3.207),.026,iron,6);
  }
  for(const x of [.019,1.091]){
    B(x-.058,-.019,3.818,x+.059,4.104,3.991,wire);
    if(fine)B(x-.087,-.024,3.823,x+.083,4.117,3.862,zinc);
  }
  B(.004,-.086,3.984,2.181,4.128,4.048,ply);
  B(-.002,-.086,4.042,2.176,4.132,4.088,membrane);
  if(fine){
    for(let k=0;k<5;k++){
      const y=.061+k*.849;
      B(.018,y,4.087,2.179,y+.013,4.092,tape);
    }
    for(let k=0;k<8;k++){
      const x=k*.271;
      B(x,.037,3.962,x+.259,4.096,3.988,timber);
    }
  }
}
function planks(x,y,l,n){
  for(let j=0;j<n;j++){
    for(let k=0;k<6;k++){
      const z=4.277+j*.082,d=y+k*.172;
      B(x,d,z,x+l,d+.161,z+.079,k===4?timber:ply);
      if(k===0||k===5)B(x-.008,d+.013,z+.034,x+.002,d+.149,z+.053,grain);
    }
  }
  for(const a of [x+.189,x+l-.221]){
    B(a-.039,y-.011,4.209,a+.117,y+1.038,4.283,grain);
    for(const d of [y-.012,y+1.023])B(a,d,4.21,a+.034,d+.011,4.278+.082*n,tape);
    B(a,y-.008,4.277+.082*n,a+.034,y+1.031,4.294+.082*n,tape);
  }
}
function fittings(){
  // Couplers, trussed standards and storage stacks, traced from above.
  for(const [x,y,L,h] of [[907.534,455.689,3.714,5],[904.523,459.654,4.053,7],
    [898.247,456.011,3.772,4],[899.17,458.518,2.158,4]])planks(x,y,L,h);
  for(const [x,y] of [[902.649,458.077],[908.73,459.702]]){
    for(let j=0;j<6;j++){
      const z=4.278+j*.122;
      for(const a of [y,y+1.035])rod(v(x,a,z),v(x+2.626,a,z),.038,nickel,6);
      for(let i=0;i<4;i++){
        const u=x+.093+i*.807;
        rod(v(u,y-.051,z),v(u,y+1.086,z),.034,zinc,6);
        rod(v(u,y+.049,z-.014),v(u,y+.114,z-.014),.061,silver,7);
      }
      rod(v(x+.041,y,z+.024),v(x+2.514,y+1.026,z+.024),.026,lead,6);
    }
  }
  for(const a of [896.705,897.932]){
    B(a-.066,455.703,4.192,a+.076,460.849,4.261,lead);
    for(let i=0;i<23;i++){
      const y=455.914+i*.17;
      rod(v(a-.152,y,4.314),v(a+.788,y,4.315),.066,zinc,8);
    }
  }
  // The west run passes under the severed connection and is lower than
  // the old bridge. Its slung lights leave the lane open from the west.
  const x0=867.971,dx=(896.318-x0)/13;
  for(let i=0;i<13;i++){
    const x=x0+i*dx;
    fit(deckBay,v(x,456.764,.162),0,dx/2.178,1,46);
    if(i%3===1){
      for(const y of [458.021,459.461])B(x+.628,y,3.628,x+.663,y+.038,4.153,wire);
      B(x+.581,457.905,3.52,x+.719,459.546,3.666,nickel);
      B(x+.6,457.932,3.454,x+.698,459.514,3.524,lamp);
      emitter(v(x+.659,458.778,3.373),5.781,21,0xffefd8);
    }
  }
  for(const y of [456.792,460.793])rod(v(896.266,y,.17),v(896.266,y,5.164),.05,lead,7);
}
export function coveredWalk(){
  fittings();
  // A plywood portal wraps the scaffold tower on the south side.
  for(const [y,t,z,h] of [[455.174,455.804,2.578,4.161],[455.383,455.82,.192,2.591]]){
    B(909.75,y,z,910.564,t,h,grain);
    B(910.517,y+.013,z+.018,910.611,t-.008,h-.011,ply);
    for(let k=0;k<3;k++)for(let j=0;j<5;j++){
      const a=y+.065+k*(t-y-.131)/2,u=z+.117+j*(h-z-.213)/4;
      rod(v(910.609,a,u),v(910.621,a,u),.009,lead,5);
    }
    for(const x of [909.815,910.278])B(x,t-.015,z+.01,x+.042,t+.031,h,grain);
  }
  // Front of the east hoist tower is open above the lower shutter.
  for(let j=0;j<2;j++){
    const x=910.819+j*.963;
    for(const y of [459.994,461.221])rod(v(x,y,2.06),v(x,y,5.115),.047,silver,7);
    for(const z of [2.257,3.166,4.216])rod(v(x,459.984,z),v(x,461.241,z),.031,zinc,6);
    rod(v(x,460.022,2.25),v(x,461.181,4.191),.036,lead,6);
    rod(v(x,461.181,2.25),v(x,460.022,4.191),.036,lead,6);
  }
  fit(trash,v(912.611,459.623,.202),.094,1,1,30);
  fit(trash,v(912.579,460.579,.202),.317,.967,.981,30);
}
