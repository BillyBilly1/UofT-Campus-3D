// Woodsworth. The light Roman brick base floats above a recessed,
// transparent ground floor. The three window tiers share continuous
// openings. The St George dimensions are rectified from gh3's corner
// photograph with the two returns checked against T138508 and film 163.
import { M, B, v, quad, faces, segment, plate, group, rod } from '../../park-east/common.js';
import { iron, lead, zinc, sides, runs, cutWall } from './joinery.js';
import { awning, studentRoom, condensers } from './residence-tower.js';
import { fit } from './fittings.js';

const brick=new M(0xd7c5ae,.0231), tan=new M(0xc3b3a1,.0231),
  glazed=new M(0xaca394,.31), bronze=new M(0x585358,.39),
  bronzeDark=new M(0x38383d,.38), metal=new M(0x909498,.48),
  reveal=new M(0xad9c84,.0231), caulk=new M(0x938573,.22),
  coping=new M(0xd2cabf,.32), shelf=new M(0xb48f64,.0218),
  anodized=new M(0xb6b9b7,.42), white=new M(0xe7e5da,.29),
  teal=new M(0xa4bfc5,-7.58), light=new M(0xd7e1de,-7),
  frit=new M(0xc5d5d5,-7.62), back=new M(0x716a63,.32),
  membrane=new M(0xc4bdb2,.0213), seam=new M(0xa79f93,.0213),
  darkGlass=new M(0x212934,-7.47), led=new M(0xffebc7,1.3),
  duct=new M(0xc1c4c1,.42), gravel=new M(0x978f85,.0213);
export const podium=[
  [477.5,572.71],[477.48,610.44],[531.6,610.47],[531.61,593.24],
  [529.93,593.23],[529.94,584.21],[531.41,584.21],[531.42,564.33],
  [517.01,564.32],[516.99,596.16],[500.04,596.15],[500.04,586.48],
  [491.64,586.48],[491.65,564.32],[480.74,564.32],[480.74,572.71],
];
// Pairs are actual clear widths along the corresponding face. A final
// bit field marks the individual outward-tilted lights, bottom up.
const west=[
  [3.183,5.026,2],[5.509,6.82],[7.991,10.831,2],[11.604,12.152],[13.018,13.66],
  [14.506,15.857,4],[17.682,19.163,4],[20.131,21.084,2],[21.743,22.301],
  [23.13,24.037],[24.752,25.284],[26.418,27.7,1],[29.12,30.02],
  [31.065,31.62],[33.48,36.807,5],
];
// The curtain wall at 321 is a separate shop fit-out. The same brick
// courses continue over its canopy and the residential vestibule.
const bloor=[
  [1.103,4.324,4],[5.441,6.186],[6.814,7.991,2],[9.264,10.628],
  [11.361,12.174],[13.502,15.056,1],[16.232,17.598],[19.072,19.898],
  [20.77,22.231,4],[22.943,23.591],[24.477,27.831,2],[29.042,30.302],
  [31.136,32.685],[33.921,35.304,5],[36.019,36.768],[37.939,39.126],
  [40.496,41.74,2],[42.732,43.409],[44.117,46.993],[48.238,49.139],
  [50.075,51.449,1],[52.418,53.007],
];
const courtyardEast=[
  [1.139,1.83],[2.615,5.571,2],[6.684,7.936],[8.681,9.286],
  [10.158,11.534,4],[12.731,13.624],[14.719,15.652,4],[16.851,18.379],
  [19.045,19.716],[20.384,21.541],[22.421,23.057],[24.338,27.694,5],
  [28.361,29.068],[29.861,30.826],
];
const courtyardWest=[[1.154,2.456],[3.816,4.443],[5.184,8.363,5],[9.573,10.651],
  [11.44,12.778],[13.905,14.538],[15.606,17.22,2],[18.271,19.074],[19.799,21.014]];
const eastBloor=[[1.163,3.919,2],[5.24,5.937],[7.033,8.598],[9.331,10.027],
  [11.246,12.424,1],[13.119,13.889],[14.878,16.212]];
const eastSouth=[[1.371,2.437],[3.282,4.736,4],[5.791,6.485],[7.791,10.987,3],
  [12.573,13.712],[14.928,15.566],[16.619,17.787,1]];
const elevations=[
  west,bloor,eastBloor,null,[[1.276,2.724],[3.62,5.186],[6.712,7.459]],null,eastSouth,
  [[1.126,3.951],[5.278,6.074],[7.096,8.176,1],[9.188,10.512],[11.608,13.012]],
  courtyardEast,[[.991,2.247],[3.241,4.317],[5.43,6.054],[7.15,10.223,1],[11.521,12.698],[13.431,14.127],[14.957,16.078]],
  null,null,courtyardWest,[[1.33,2.187],[3.257,4.521,4],[5.231,6.42],[7.682,9.684,2]],
  [[.639,1.883],[2.669,3.936],[5.211,6.753]],null,
];
const shadows=[[.15,.654,.285],[.791,.321,.857],[.273,.958,.047],[.474,.227,.59],[.041,.47,.157],[.339,.338,.326]];
function cabinet(fine){
  B(-.29,.407,.021,.287,.761,.331,shelf);
  B(-.308,.396,.31,.303,.79,.364,white);
  if(!fine)return;
  for(const x of [-.158,-.093,-.012,.064]){
    B(x,.496,.362,x+.055,.675,x<0?.723:.658,x===-.012?metal:bronzeDark);
  }
  rod(v(.211,.571,.369),v(.211,.571,.609),.048,white,7);
  for(const z of [.117,.194,.266])B(-.277,.393,z,.275,.421,z+.013,bronze);
}
function shaft(f,a,b,vent,j){
  const w=b-a,top=12.487,bottom=4.934;
  // The masonry reveal has a dark steel liner and a separate projecting
  // sill. Thin returns here leave an actual gap in the masonry.
  for(const x of [a,b]){
    f.ledge(x-.023,x+.019,bottom-.043,top+.037,-.291,.017,reveal);
    f.ledge(x-.042,x+.039,bottom,top,-.31,-.187,bronzeDark);
    for(const h of [5.157,7.458,7.704,9.988,10.246,12.255])
      f.ledge(x-.02,x+.019,h,h+.011,-.254,.019,caulk);
  }
  f.ledge(a-.049,b+.052,bottom-.083,bottom+.023,-.539,.043,bronze);
  f.ledge(a-.033,b+.041,top-.021,top+.043,-.293,.021,reveal);
  const plain=w<.789,wide=w>2.593;
  const split=plain?0:wide?.242:.471;
  for(let n=0;n<3;n++){
    const z=bottom+n*(top-bottom)/3,h=bottom+(n+1)*(top-bottom)/3;
    const slider=a+w*(1-split),ajar=(vent||0)&(1<<n);
    const drop=shadows[j%shadows.length][n],on=drop>.6?0:n===1&&j%3!==1?2:ajar?1:0;
    studentRoom(f,a,b,z-.013,h+.016,on,drop,-.308,wide);
    if(!wide)fit(cabinet,f.at((a+b)*.5,z+.022,-.298),Math.atan2(-f.u.y,-f.u.x),Math.min(1,w/.676),1,37);
    f.ledge(a,b,z,z+.168,-.308,-.203,metal);
    f.panel(a,b,z+.029,z+.164,-.196,frit);
    f.ledge(a,b,z+.158,z+.207,-.301,-.174,bronze);
    f.ledge(a,b,h-.081,h,-.37,-.176,bronze);
    if(split){
      f.ledge(slider-.028,slider+.029,z+.181,h-.04,-.303,-.176,bronze);
      f.panel(a+.024,slider,z+.179,h-.047,-.242,light);
      if(wide){
        f.ledge(a+w*.368-.024,a+w*.368+.024,z+.187,h-.045,-.306,-.185,metal);
        f.ledge(a,slider,z+.672,z+.722,-.329,-.19,metal);
      }
      if(ajar)awning(f,slider+.033,b-.037,z+.238,h-.097,-.22,.218,teal);
      else f.panel(slider+.008,b-.022,z+.179,h-.051,-.24,light);
    }else f.panel(a+.028,b-.025,z+.18,h-.049,-.243,teal);
    if(!plain){
      f.ledge(slider+.036,b-.036,z+.204,z+.271,-.383,-.166,bronzeDark);
      f.ledge(b-.128,b-.081,z+.321,z+.532,-.286,-.202,metal);
    }
  }
}
function brickLeaf(f,slots,i){
  const w=f.width,holes=slots.map(([a,b])=>[a,b,4.932,12.495]);
  cutWall(f,-.017,w+.017,3.916,12.917,holes,i===4?tan:brick);
  // Vertical clay masonry movement joints on the structural axes. The
  // horizontal relief at each floor breaks at the continuous window jambs.
  for(const h of [4.014,4.608,7.27,9.927,12.591]){
    runs(0,w,h,h+.028,holes,(a,b)=>{
      f.ledge(a,b,h,h+.021,-.005,.006,caulk);
      f.ledge(a,b,h+.024,h+.038,-.007,.013,coping);
    });
  }
  let last=0;
  for(let j=0;j<slots.length;j++){
    const [a,b,open]=slots[j];
    if(a-last>1.099&&a>1.2){
      const mid=(last+a)/2;
      f.panel(mid-.008,mid+.008,3.949,12.882,.007,caulk);
    }
    shaft(f,a,b,open,j);
    last=b;
  }
  f.ledge(-.023,w+.021,3.874,3.939,-.779,.018,glazed);
  f.ledge(-.022,w+.023,3.821,3.88,-.354,-.027,bronzeDark);
  f.ledge(-.031,w+.027,12.843,12.942,-.293,.063,coping);
  f.ledge(-.032,w+.023,12.913,12.959,-.352,.071,metal);
}
function stairGlass(f,i){
  const w=f.width,n=i===15?2:Math.max(1,Math.round(w/1.37));
  const lower=i===10||i===11;
  f.panel(0,w,3.906,12.92,-1.184,back);
  for(let j=0;j<3;j++){
    const z=3.922+j*3.0;
    f.ledge(-.012,w+.018,z,z+.289,-1.21,-.103,metal);
    f.panel(0,w,z+.291,z+2.961,-.092,lower?teal:darkGlass);
    f.ledge(0,w,z+2.926,z+3.036,-.234,-.023,lead);
    f.ledge(0,w,z+.981,z+1.024,-.212,-.033,anodized);
    if(w>2.998){
      f.ledge(.154,w-.162,z+2.554,z+2.631,-1.107,-.929,j===1?led:white);
      for(let k=0;k<9;k++){
        const x=w*k/9;
        f.ledge(x,x+w/9+.002,z+.119+j*.002+k*.152,z+.186+k*.152,-1.201,-.476,glazed);
      }
    }
  }
  for(let j=0;j<=n;j++)f.ledge(w*j/n-.027,w*j/n+.029,3.907,12.883,-.231,-.033,bronze);
  f.ledge(-.032,w+.029,12.853,12.947,-.348,.024,coping);
}
function roofPan(x,y,u,t){
  B(x,y,12.727,u,t,12.811,gravel);
  for(const p of [x,u]){
    B(p-.101,y-.059,12.748,p+.093,t+.063,13.579,tan);
    B(p-.121,y-.091,13.57,p+.112,t+.101,13.649,metal);
  }
  for(const p of [y,t]){
    B(x,p-.081,12.746,u,p+.091,13.582,tan);
    B(x-.118,p-.107,13.567,u+.126,p+.104,13.651,metal);
  }
}
function riser(x,y,z,sx,sy,length){
  const l=Math.hypot(sx,sy),ux=sx/l,uy=sy/l;
  const f=segment([x,y],[x+ux*length,y+uy*length]);
  for(let j=0;j<length;j+=1.42){
    const b=Math.min(length,j+1.417);
    f.ledge(j,b,z,z+.577,-.381,.381,duct);
    f.ledge(j,j+.065,z-.023,z+.61,-.397,.399,metal);
    f.ledge(j+.182,j+.231,12.798,z+.15,-.308,.309,lead);
  }
  f.ledge(0,length,z+.549,z+.599,-.386,.386,white);
}
function roof(){
  plate(podium,12.761,membrane);
  for(const [x,y,w,h] of [[477.745,573.136,.875,36.992],[480.981,564.559,10.349,19.646],
    [501.913,596.568,14.805,13.489],[517.304,564.673,11.728,45.512],[492.06,608.371,9.4,1.802]]){
    for(let i=1;i<w/1.31;i++)B(x+i*1.31,y,12.757,x+i*1.31+.021,y+h,12.776,seam);
    for(let j=1;j<h/2.768;j++)B(x,y+j*2.768,12.758,x+w,y+j*2.768+.024,12.773,seam);
  }
  roofPan(481.411,567.013,489.179,581.343);
  roofPan(518.321,583.421,529.51,608.671);
  roofPan(518.316,568.613,528.673,579.553);
  condensers(485.389,571.884,12.817,2,2,1.066);
  condensers(526.278,600.164,12.816,2,2,.986);
  condensers(526.512,595.753,12.814,2,2,.947);
  condensers(519.442,585.214,12.817,3,1,.953);
  condensers(521.861,572.168,12.813,3,2,1.012);
  riser(482.311,570.282,13.394,0,1,8.133);
  riser(482.284,578.431,13.395,1,0,5.731);
  riser(519.799,588.859,13.388,0,1,16.642);
  riser(519.71,605.614,13.395,1,0,6.911);
  riser(520.274,577.721,13.218,1,0,5.95);
  riser(520.193,572.108,13.223,0,1,5.594);
  // Long glazed roof light and concrete curb on the east mechanical deck.
  B(522.929,598.753,12.797,525.091,605.482,13.349,lead);
  B(523.048,598.84,13.346,524.982,605.393,13.402,bronze);
  for(let j=0;j<6;j++){
    const y=598.881+j*1.079;
    B(523.116,y,13.389,524.913,y+1.047,13.451,anodized);
    B(523.121,y+.019,13.445,524.91,y+1.032,13.466,teal);
    B(523.992,y,13.439,524.034,y+1.05,13.487,edgeMetal);
  }
  for(const [x,y] of [[484.24,569.452],[484.829,577.191],[487.5,579.814],[524.298,593.219],[522.365,603.585],
    [522.32,600.581],[521.879,598.836],[524.321,587.885],[527.373,591.579],[526.976,605.947],[524.111,569.361]]){
    B(x-.346,y-.368,12.742,x+.354,y+.379,13.067,glazed);
    rod(v(x,y,13.059),v(x,y,13.654),.156,metal,9);
    rod(v(x,y,13.649),v(x,y,13.691),.208,bronzeDark,9);
    rod(v(x,y,13.682),v(x,y,13.763),.248,duct,9,.168);
  }
}
const edgeMetal=new M(0x677679,.48);
export function collegePodium(){
  group('伍兹沃思窄窗与砖墙 · Woodsworth Residence St George and Bloor window recesses');
  plate(podium,3.942,white,true);
  plate(podium,3.977,glazed);
  faces(podium,(f,i)=>{
    if(i===7||i===10)group(i===7?'伍兹沃思内院两翼 · Woodsworth Residence inward-facing wings':'伍兹沃思后巷楼梯间 · Woodsworth Residence stair and south wing');
    if(elevations[i])brickLeaf(f,elevations[i],i);
    else stairGlass(f,i);
  });
  group('伍兹沃思裙楼屋顶 · Woodsworth Residence wing roofs and light wells');
  roof();
}
