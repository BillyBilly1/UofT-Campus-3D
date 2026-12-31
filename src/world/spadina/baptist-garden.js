// The Huron Street gate is aligned with the short west face of OID
// 140925. The address point is on the land, not at the threshold.
import {M,block} from '../../engine/geometry/context.js';
import {section,B,rod,v,roofPanel,panel,letters,iron,cream,cast,slate,tin} from '../chinatown/spadina-south/kit.js';
import {shrubLine} from '../chinatown/spadina-south/border-leaves.js';
const black=new M(0x25272b,.31),loam=new M(0x594735,.0217),
  white=new M(0xf2ebdc,.21),turf=new M(0x697647,.0217);
export const churchTrees=[
  [315.852,-841.748,.787,.863],[323.625,-842.358,.856,.88],
  [330.099,-843.541,.726,.764],[315.681,-827.429,.612,.755]
];
function rail(x,y,u,t,skip=false){
  block(Math.min(x,u)-.046,Math.min(y,t)-.046,Math.max(x,u)+.046,Math.max(y,t)+.046);
  section(v(x,y),v(u,t),w=>{
    const n=Math.round(w/2.346);
    for(let i=skip?1:0;i<=n;i++){
      const p=w*i/n;
      B(p-.04,-.04,.121,p+.04,.04,1.339,black);
      B(p-.052,-.052,1.318,p+.052,.052,1.365,iron);
    }
    for(const h of [.329,1.121])B(0,-.027,h,w,.03,h+.046,iron);
    for(let j=0;j<n;j++){
      const count=Math.ceil(w/n/.146);
      for(let i=1;i<count;i++){
        const p=w*(j+i/count)/n;
        B(p-.012,-.014,.268,p+.012,.014,1.293,black);
        rod(v(p,0,1.289),v(p,0,1.378),.034,iron,4,.002);
      }
    }
  });
}
export function baptistGarden(){
  const y=-832.68-3.82*.481;
  roofPanel(313.124,334.211,-846.758,-835.809,.144,turf);
  roofPanel(313.124,317.987,-835.809,-810.93,.144,turf);
  roofPanel(317.987,322.076,-832.568,-823.635,.144,turf);
  B(312.971,y-1.111,.103,318.058,y+1.111,.147,slate);
  for(let j=0;j<4;j++){
    const x=312.979+j*1.263;
    roofPanel(x,x+1.244,y-1.099,y+1.103,.152,cast);
  }
  rail(313.641,-845.58,334.005,-845.58);
  rail(313.641,-845.58,313.641,y-1.234,true);
  rail(313.641,y+1.234,313.641,-811.462);
  for(const [x,t] of churchTrees){
    B(x-.472,t-.471,.117,x+.47,t+.463,.148,loam);
    block(x-.14,t-.14,x+.14,t+.14);
  }
  for(const [l,r,b,d] of [[317.41,319.927,-837.638,.415],[322.581,324.644,-837.11,.73],[327.964,332.49,-836.927,.517],
    [314.844,316.932,-839.233,.427],[318.156,320.531,-824.451,.421],[319.786,321.109,-831.949,.562]]){
    roofPanel(l-.085,r+.085,b-.298,b+.3,.15,loam);
    shrubLine(l,r,b,.15,d,true);
  }
  // Two upright posts support the west-facing sign in the verge. Leave
  // the path and the public pavement free. Omit events and contact details.
  const x=315.034,t=-837.642;
  section(v(x,t+1.069),v(x,t-1.069),()=>{
    for(const u of [.196,1.942])B(u-.043,-.041,.134,u+.043,.041,1.741,tin);
    B(0,-.086,.901,2.138,.081,2.113,white);
    panel(.071,2.072,-.092,.951,1.364,black);
    letters('101 HURON STREET',1.069,-.097,1.932,1.538,.117,iron,1,.006);
    letters('FIRST BAPTIST CHURCH',1.069,-.097,1.672,1.967,.14,iron,3,.006);
    letters('TORONTO',1.069,-.097,1.479,.887,.092,iron,1,.006);
    for(const u of [0,2.138])rod(v(u,0,2.104),v(1.069,0,2.362),.041,cream,6);
  });
  block(x-.091,t-1.069,x+.095,t+1.069);
}
