import { apron } from '../spadina-north/ground.js';
// 475 Macpherson and the courts south of Bridgman. Locations from Toronto
// 2025 orthophoto and the City's Green Line report, pp.19–20, 31. The
// proposed park east of the bridge was still deferred in September 2026.
// Use the photographed parking, service materials and live pylon sites.
import { B,M,X,Y,Z,v,rod,quad,tri,span,line,pipe,roofPlate,group,paint,
  panel,concrete,cream,satin,brass,ink,iron,oak,ash,zinc,lead,stone,glow,
  tube,under,side } from '../spadina-link/detail.js';
import { vehicle } from '../spadina-north/parking.js';
import { border,shrub,species } from '../spadina-north/gardens-detail.js';
import { block } from '../../../engine/geometry/context.js';
const bitumen=new M(0x797572,.0213), gravel=new M(0x968f83,.0214),
  pale=new M(0xb8aea2,.0216),metal=new M(0x696c68,.451),weather=new M(0x787777,.456),
  ballast=new M(0x999287,.0213), soil=new M(0x675845,.0217),grass=new M(0x707b42,.0217),
  fence=new M(0x6b6252,.0218),ribbon=new M(0xc2b7a0,.25),kerb=new M(0xbeb8ae,.0216);
const pair=[-1,1];
// Split the long decks below the triangle and cell span limits.
function pad(x,y,X,Y,z,m){
  for(let u=x;u<X-.003;u+=19.612)for(let t=y;t<Y-.003;t+=19.612)
    apron(u,Math.min(X,u+19.612),t,Math.min(Y,t+19.612),z,m);
}
function boundary(a,b,height=.956){
  // Only straight surveyed fences are solid, leaving the drives open.
  const vertical=Math.abs(a[0]-b[0])<.1;
  if(vertical||Math.abs(a[1]-b[1])<.09)block(a[0],a[1],b[0],b[1]);
  span(a,b,w=>{
    const n=Math.ceil(w/3.122);
    for(let j=0;j<=n;j++){
      const p=j*w/n;
      B(p-.036,-.039,.128,p+.036,.039,height+.062,metal);
    }
    for(const z of [.396,height]){
      for(let x=0;x<w-.003;x+=17.19)B(x,-.017,z,Math.min(x+17.19,w),.023,z+.031,zinc);
    }
    if(height<1.31)return;
    for(let j=0;j<w-.491;j+=.854){
      const dx=Math.min(w-j,.837);
      tube(v(j,0,.284),v(j+dx,0,height),.008,weather,3);
      tube(v(j,0,height),v(j+dx,0,.284),.008,weather,3);
    }
  });
}
function parkingLight(x,y,z=6.177){
  B(x-.252,y-.245,.118,x+.252,y+.248,.417,concrete);
  rod(v(x,y,.371),v(x,y,z),.103,lead,8,.071);
  B(x-.684,y-.061,z-.181,x+.684,y+.063,z-.097,ink);
  for(const s of pair){
    const u=x+s*.667;
    B(u-.116,y-.346,z-.143,u+.117,y+.212,z+.032,weather);
    B(u-.104,y-.296,z-.167,u+.101,y+.111,z-.141,glow);
  }
  block(x-.152,y-.158,x+.151,y+.161);
}
// Weight-bearing angles widen towards the feet; the arms and insulators
// match the sag endpoints. Height/steel sizes are estimated from the
// orthophoto and the street-level clearance, not surveyed vertically.
const towers=[[-154.256,1669.921],[-1.764,1670.388],[150.658,1669.757],[296.931,1669.403]];
const bars=[[10.895,4.993],[14.242,4.631],[17.669,4.216]];
function pylon(i){
  const [x,y]=towers[i],stages=[[.436,2.827],[3.154,2.189],[6.332,1.586],[9.327,1.149],
    [11.234,.828],[14.223,.762],[17.73,.588],[19.606,.345]];
  const corner=(s,t,[h,b])=>v(x+s*b,y+t*b,h);
  for(const s of pair)for(const t of pair){
    const a=corner(s,t,stages[0]);
    B(a.x-.315,a.y-.307,.119,a.x+.312,a.y+.305,.572,concrete);
    B(a.x-.227,a.y-.234,.567,a.x+.227,a.y+.235,.636,metal);
    for(let j=1;j<stages.length;j++){
      const p=stages[j-1],q=stages[j],v0=corner(s,t,p),v1=corner(s,t,q);
      tube(v0,v1,.074,metal,4);
      tube(v0,corner(-s,t,q),.033,zinc,4);
      tube(v0,corner(s,-t,q),.034,zinc,4);
      if(s===1)tube(v1,corner(-s,t,q),.042,weather,4);
      if(t===1)tube(v1,corner(s,-t,q),.042,weather,4);
    }
  }
  for(const [h,b]of bars)for(const t of pair){
    const tip=v(x,y+t*b,h);
    for(const side of pair){
      const base=v(x+.73*side,y+.53*t,h);
      tube(base,tip,.063,metal,4);
      tube(base.sub(Z.scale(1.617)),tip,.061,zinc,4);
      tube(base.add(Z.scale(.792)),tip,.037,zinc,4);
    }
    const tipY=y+t*b;
    pipe(x,tipY,h-.809,h+.017,.042,lead,6);
    for(let k=1;k<=5;k++)pipe(x,tipY,h-.143*k,h-.143*k+.066,.101,iron,7);
    if(i===0)continue;
    const [xx,yy]=towers[i-1];
    const at=f=>v(x+(xx-x)*f,tipY+(yy-y)*f,h-.78-4*1.589*f*(1-f));
    for(let j=0;j<12;j++)tube(at(j/12),at((j+1)/12),.019,lead,4);
  }
  // Retain the fenced enclosure at Spadina. Elsewhere the legs sit on
  // small paved or planted islands in the parking surface.
  if(i!==2){
    const r=i===1?3.366:4.377;
    block(x-r,y-r,x+r,y+r);
    B(x-r,y-r,.12,x+r,y+r,.257,i===1?concrete:grass);
    for(const s of pair){
      B(x-r,y+s*r-.071,.16,x+r,y+s*r+.073,.343,kerb);
      B(x+s*r-.076,y-r,.16,x+s*r+.073,y+r,.337,kerb);
      for(const t of pair)pipe(x+s*(r-.308),y+t*(r-.28),.198,.861,.058,paint.yellow);
    }
  }
}
// Lot A runs under the transmission lines, staggered at the opening in
// the tree line opposite the first row of stone houses. The spaces here
// look worn in 2025; leave the central apron and the busier approaches
// clear of cars.
function macLot(){
  group('麦克弗森大道停车场 · George Brown / Macpherson lot');
  pad(-66.51,1659.156,110.471,1681.421,.153,gravel);
  pad(-66.51,1681.417,8.72,1683.127,.153,gravel);
  roofPlate([[7.784,1681.424],[20.166,1681.414],[16.848,1685.21],
    [16.823,1688.199],[10.371,1688.157],[10.392,1685.065]],.156,concrete);
  for(const y of [1664.615,1675.827]){
    pad(-65.443,y,-6.436,y+.091,.157,ribbon);
    pad(2.618,y,109.37,y+.093,.157,ribbon);
  }
  for(const [l,n]of[[-65.399,20],[2.837,36]])for(let j=0;j<=n;j++){
    const x=l+2.938*j;
    for(const y of [1659.288,1675.826]){
      if(y>1670&&x>7.39&&x<20.4)continue;
      under(x,x+.065,y,y+5.302,.158,ribbon);
    }
  }
  parkingLight(-19.164,1669.431);
  parkingLight(18.873,1669.712);parkingLight(61.275,1669.119);
  for(const [a,b,y]of[[-65.244,7.892,1683.918],[20.145,108.78,1682.253]]){
    boundary([a,y],[b,y],.821);
    for(let x=a;x<b-.031;x+=12.94)B(x,y-.15,.105,Math.min(x+12.94,b),y+.147,.275,kerb);
  }
  boundary([-66.619,1659.139],[-66.619,1683.938],1.31);
  boundary([110.551,1658.761],[110.551,1681.242],1.317);
  // Capture-day vehicle colours and occupancy are approximate.
  vehicle(-64.011,1678.509,1,0x383c40);
  vehicle(-61.076,1661.998,3,0xd5d5d1);
  vehicle(27.831,1661.922,3,0x494f58);
  pylon(1);pylon(2);pylon(3);
  // Southern maintenance strip beyond the Madison apartment. The east
  // fence marks the edge of the utility parcel, not a new public road.
  pad(248.551,1659.123,324.844,1679.328,.156,gravel);
  pad(248.382,1659.096,248.555,1679.478,.142,gravel);
  pad(324.819,1658.039,368,1684.98,.149,ballast);
  for(const [u,y,w]of[[246.532,1667.67,6.176],[257.49,1668.318,5.667],[265.621,1668.607,3.52]]){
    B(u,y,.146,u+w,y+2.639,.347,lead);
    for(const t of [y,y+2.467])B(u,t,.319,u+w,t+.166,1.187,weather);
    for(const x of [u,u+w-.163])B(x,y,.316,x+.163,y+2.637,1.139,metal);
    B(u+.351,y+.263,.321,u+w-.176,y+2.263,.697,concrete);
    block(u,y,u+w,y+2.639);
  }
  vehicle(305.296,1669.468,1,0x363d45);
  vehicle(316.322,1666.028,1,0x303334);
  vehicle(320.032,1665.059,1,0x882930);
  boundary([325.348,1658.692],[325.348,1681.403],1.956);
}
function westCourt(){
  group('布里奇曼大道电力走廊 · Bridgman parking and hydro corridor');
  pad(-204.011,1659.407,-137.148,1679.326,.154,ballast);
  pad(-136.968,1659.438,-67.871,1679.377,.154,gravel);
  // Paved throat wrapping from the Kendal bend around 140 Kendal's
  // southeast corner. Stop short of its steps and the outer curb.
  pad(-76.146,1679.355,-66.591,1689.382,.155,gravel);
  pad(-137.451,1661.36,-130.956,1682.099,.151,ballast);
  for(const [a,b,y]of[[-129.134,-76.249,1674.386],[-119.135,-76.24,1659.651],
    [-202.881,-161.028,1660.169],[-202.926,-162.327,1674.076]]){
    const n=Math.floor((b-a)/2.72);
    for(let i=0;i<=n;i++)under(a+(b-a)*i/n,a+(b-a)*i/n+.082,y,y+5.31,.164,pale);
  }
  // Long low site trailer behind the removable storage cage at 140.
  B(-132.21,1660.173,.131,-119.731,1662.676,2.792,lightShell);
  B(-132.297,1660.134,2.767,-119.627,1662.751,2.869,lead);
  for(const x of [-130.883,-125.209,-121.726]){
    B(x-.059,1662.649,.178,x+1.029,1662.772,2.44,metal);
    B(x+.792,1662.741,1.039,x+.857,1662.838,1.177,brass);
  }
  block(-132.216,1660.171,-119.728,1662.674);
  boundary([-136.753,1658.976],[-136.753,1681.909],1.631);
  for(const [x,y]of[[-132.19,1665.974],[-132.197,1667.928],[-132.17,1669.321]]){
    B(x,y,.128,x+1.741,y+1.136,1.462,paint.bottle);
    B(x-.039,y-.014,1.409,x+1.812,y+1.197,1.532,lead);
    block(x,y,x+1.741,y+1.182);
  }
  pylon(0);
}
const lightShell=new M(0xc7c1b2,.38);
// The lane runs from Macpherson behind the townhouses to the north
// garage doors and turns outward to meet Walmer south of 537 Davenport.
function gardens(){
  group('沃尔默路宅后巷 · Walmer lane and terrace gardens');
  pad(-21.83,1698.55,-15.038,1824.791,.152,gravel);
  pad(-15.121,1736.659,-9.237,1824.356,.151,gravel);
  pad(-21.267,1822.537,22.929,1833.129,.155,gravel);
  pad(-21.184,1832.998,18.312,1837.432,.147,pale);
  for(let y=1701.74;y<1820;y+=4.682)under(-21.787,-15.629,y,y+.027,.158,bitumen);
  for(const [x,y]of[[-18.021,1702.779],[-18.012,1765.539],[-16.192,1824.401]]){
    pipe(x,y,.152,.167,.351,iron,14);pipe(x,y,.166,.179,.304,metal,14);
  }
  pad(-21.711,1698.031,-15.023,1701.466,.162,concrete);
  for(let y=1823.481;y<1828.317;y+=1.671)apron(-9.773,22.019,y,y+.021,.158,bitumen);
  // Garden partitions line up with the seven measured party walls.
  for(const y of [1704.289,1709.127,1713.836,1718.467,1723.131,1727.771,1732.308,1737.413]){
    B(-8.121,y-.042,.125,-2.209,y+.036,1.51,fence);
    B(-8.188,y-.063,1.502,-2.158,y+.071,1.587,oak);
    for(let x=-7.921;x< -2.119;x+=1.897)B(x-.061,y-.062,.135,x+.059,y+.061,1.657,oak);
    block(-8.113,y-.039,-2.232,y+.041);
  }
  for(const [a,b]of[[1704.347,1709.071],[1709.197,1713.676],[1713.914,1718.388],[1718.553,1722.996],
    [1723.224,1727.674],[1727.832,1732.243],[1732.396,1737.303]]){
    under(-8.117,-6.561,a,b,.157,pale);
    under(-6.556,-2.048,a,b,.167,timber);
    for(let j=0;j<15;j++)under(-6.551,-2.169,a+j*(b-a)/15,a+j*(b-a)/15+.024,.169,fence);
    B(-7.446,a+.178,.147,-3.41,a+.684,.381,fence);
    B(-7.409,a+.194,.371,-3.483,a+.651,.428,soil);
    border([-7.314,a+.436],[-3.574,a+.429],species.Hosta,.677,.56,.522,.42);
  }
  for(const [a,b]of[[1713.171,1713.388],[1720.587,1722.83],[1730.631,1732.44],[1736.518,1737.58]]){
    pad(-15.381,a,-8.11,b,.153,pale);
    B(-8.211,a,.129,-8.106,b,1.47,oak);block(-8.202,a,-8.103,b);
  }
  for(const [x,y]of[[-11.327,1740.256],[-11.19,1796.744],[-10.582,1811.467]]){
    B(x-1.401,y-.511,.117,x+1.434,y+.482,.27,kerb);
    B(x-1.298,y-.406,.225,x+1.343,y+.393,.286,soil);
    border([x-1.16,y],[x+1.21,y],species.Box,.738,.583,.787,.264);
    block(x-1.314,y-.477,x+1.386,y+.401);
  }
  // 155 Kendal: the existing striping has four facing rows. A few
  // unloaded, shared parked meshes are enough to show the orientation.
  for(const [x,y,t,m]of[[-56.851,1740.418,0,0xd2d1c4],[-56.829,1751.918,0,0x373c40],
    [-44.804,1757.662,2,0x434954],[-35.889,1749.064,0,0x823835],[-25.411,1740.412,2,0xa8aaac],
    [-25.388,1757.682,2,0x344454]])vehicle(x,y,t,m);
  pad(-22.483,1734.193,-20.705,1762.911,.165,gravel);
  // Paved, angled entry at the north corner of 248 facing three
  // black garage shutters, with a narrower opening into the lane.
  pad(-9.371,1818.117,-6.984,1822.631,.157,gravel);
  pad(-7.691,1821.425,-1.603,1822.709,.163,pale);
  apron(16.317,22.949,1822.544,1829.941,.161,concrete);
  // The north entrance view of 246/248 shows two mature trees with low
  // flower rings separated by the paired walk. Joint the wrapping corner.
  for(const [x,y]of[[20.755,1813.773],[19.834,1820.874]]){
    pipe(x,y,.121,.214,.868,soil,14);
    const clusters=[[.714,.06],[.568,.386],[.112,.731],[-.442,.44],[-.654,-.15],[-.128,-.662],[.522,-.509]];
    for(const [dx,dy]of clusters){
      pipe(x+dx,y+dy,.201,.337,.121,grass,7);
      for(const [a,b,f] of [[.042,.033,paint.rose],[-.068,.024,cream],[.009,-.077,paint.rose]])
        pipe(x+dx+a,y+dy+b,.306,.368,.046,f,5);
    }
  }
  apron(16.178,21.997,1822.371,1825.941,.165,pale);
  for(const x of [16.512,17.965,19.509,21.122])apron(x,x+.023,1822.431,1825.896,.169,bitumen);
  apron(16.168,21.973,1824.155,1824.183,.169,bitumen);
  boundary([16.763,1831.718],[21.396,1831.718],.747);
  // Low masonry garden incl. tree grilles on the Macpherson side.
  for(const [l,r]of[[-14.927,-8.967],[-8.041,-1.032],[.128,10.624]]){
    B(l,1699.204,.102,r,1699.427,.371,kerb);
    B(l,1699.423,.118,r,1700.454,.202,soil);
    border([l+.097,1699.919],[r-.119,1699.918],species.Box,.636,.712,.681,.194);
    block(l,1699.228,r,1700.138);
  }
  boundary([11.754,1700.281],[15.638,1700.281],.861);
  boundary([18.364,1701.017],[18.364,1704.37],.763);
  under(11.207,16.514,1698.727,1700.173,.157,concrete);
  under(17.531,21.995,1700.877,1704.489,.159,concrete);
  for(const x of [12.201,13.724,15.477])under(x,x+.022,1698.831,1700.172,.161,ash);
  // West-facing gardens observed along 500 Macpherson's return.
  B(-33.581,1700.597,.121,-22.189,1701.439,.462,soil);
  border([-33.426,1700.916],[-22.331,1701.081],species.Box,.671,.79,.63,.419);
  block(-33.389,1700.627,-22.342,1701.362);
  boundary([-22.063,1701.732],[-22.063,1721.866],1.113);
  boundary([-32.553,1720.944],[-22.069,1720.944],1.036);
}
const timber=new M(0x8c7051,.0218);
export function macphersonWest(){
  gardens();
  macLot();
  westCourt();
}
