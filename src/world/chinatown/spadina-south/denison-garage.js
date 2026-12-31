// Kensington Automotive at 626 advertises mechanical repair, tyres and
// storage. The adjacent 622 has a repair history but no confirmed current
// tenant. Preserve its open floor with fixed bench and empty utilities.
// Interior fittings are interpretations. No changes to the openings.
import {v,B,panel,quad,pole,rod,cream,zinc,iron,slate,oak,daylight,red} from './kit.js';

function tyre(x,y,z,r,hub){
  const rim=.56*r;
  const section=[[rim,-.084],[r-.042,-.109],[r,-.073],[r,.077],[r-.042,.107],[rim,.084]];
  const at=(i,[d,b])=>v(x+d*Math.cos(i*Math.PI/8),y+b,z+r+d*Math.sin(i*Math.PI/8));
  for(let j=0;j<section.length;j++){
    const a=section[j],b=section[(j+1)%section.length];
    for(let i=0;i<16;i++)quad(at(i,a),at(i,b),at(i+1,b),at(i+1,a),j===2?slate:iron);
  }
  if(!hub)return;
  rod(v(x,y-.074,z+r),v(x,y+.057,z+r),.052,zinc,9);
  for(let j=0;j<5;j++){
    const t=j*Math.PI*.4;
    rod(v(x,y-.047,z+r),v(x+rim*Math.cos(t),y-.021,z+r+rim*Math.sin(t)),.024,zinc,5);
  }
}
export function garage(l,r,stock){
  if(stock){
    // Two-tier rack and shorter service desk, with clearance in between.
    for(const x of [l+.153,l+1.767])B(x-.038,.468,.597,x+.038,1.066,2.462,red);
    for(const z of [.756,1.624,2.451]){
      B(l+.093,.421,z-.074,l+1.832,1.078,z,zinc);
      B(l+.091,.411,z-.067,l+1.839,.439,z-.014,red);
    }
    tyre(l+.604,.645,.756,.369,true);
    tyre(l+1.371,.729,.756,.348,false);
    tyre(l+.552,.786,1.624,.323,false);
    tyre(l+1.294,.682,1.624,.369,true);
    B(r-1.329,.954,.597,r-.189,1.642,1.128,slate);
    B(r-1.385,.886,1.112,r-.134,1.713,1.196,oak);
    const c=r-.758;
    B(c-.113,1.17,1.196,c+.117,1.367,1.23,iron);
    B(c-.027,1.261,1.223,c+.029,1.316,1.438,zinc);
    B(c-.267,1.192,1.321,c+.267,1.284,1.663,iron);
    panel(c-.036,c+.041,1.189,1.465,1.509,zinc);
    B(l+.274,2.921,1.206,r-.244,3.327,2.236,slate);
    for(let j=0;j<4;j++){
      const a=l+.316+(r-l-.564)*j/4;
      B(a,2.854,1.234,a+.641,2.922,2.205,red);
      B(a+.468,2.804,1.313,a+.566,2.869,1.349,zinc);
    }
    return;
  }
  // Workbench, shallow open racks and roller shutter. Keep a usable
  // visual aisle through to the rear instead of a full-width counter.
  const a=l+.363,b=l+3.418;
  for(const x of [a+.071,b-.071])for(const y of [.742,1.328])
    B(x-.041,y-.039,.597,x+.041,y+.047,1.252,iron);
  B(a,.639,1.219,b,1.416,1.288,oak);
  B(a+.119,.737,.741,a+1.264,1.351,1.216,slate);
  for(let i=0;i<3;i++){
    const z=.796+.144*i;
    B(a+.128,.697,z,a+1.249,.742,z+.119,red);
    B(a+.329,.675,z+.068,a+1.053,.702,z+.094,zinc);
  }
  for(const x of [a+.034,l+2.517,b-.051])pole(x,1.366,1.248,2.393,.019,iron,6);
  B(a,1.326,1.331,b,1.394,2.279,zinc);
  for(const h of [1.618,2.137]){
    B(a+.021,1.092,h,b-.021,1.332,h+.049,slate);
    for(let i=0;i<7;i++)B(a+.167+i*.431,1.174,h-.081,a+.197+i*.431,1.331,h,iron);
  }
  for(const [i,x] of [l+3.866,r-3.294,r-.357].entries()){
    B(x-.082,2.743,.597,x+.082,3.32,2.884,slate);
    if(i===2)continue;
    const end=i?r-.432:r-3.368;
    B(x+.068,2.734,2.472,end,3.321,2.887,zinc);
    B(x+.126,2.712,2.519,end-.064,2.771,2.551,daylight);
    if(!i)for(const h of [.913,1.497,2.058])B(x+.057,2.558,h,end,3.274,h+.069,iron);
    else for(let j=0;j<13;j++)B(x+.072,3.078,.602+.144*j,end,3.146,.739+.144*j,cream);
  }
}
