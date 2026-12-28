// Northeast plaza. The 2015 and spring 2024 leaf-off photographs show
// the oval at (1308.55,-38.44), hidden under a tree in the 2025 summer
// mosaic. Two pools step down through a narrow chute of upturned cobbles.
// Profile drawn from the Ontario collection AC619768 and TCLF views 1,4,8,9.
import { M,B,v,rod,quad,plate,faces,group,emitter } from '../../park-east/common.js';
import { patchMesh } from '../../../core/shapes.js';
import { block } from '../../../../../engine/geometry/context.js';
import { hedge } from '../../design.js';
const ash=new M(0x969590,.0216),steel=new M(0x706d64,.0216),
  tile=new M(0xc0baac,.0216),dark=new M(0x575951,.0216),
  bed=new M(0x4d5148,.0216),
  pool=new M(0x748880,-11.5),film=new M(0xb7d1cd,-8.36),
  // The animated jet shader reads the nozzle plane from its finish.
  stream=new M(0xc3d1ce,-8.6631),
  copper=new M(0x3e4c49,.52),edge=new M(0x526763,.46),fold=new M(0x313d39,.53),
  jet=new M(0xc0e0df,1.12),leaf=new M(0x475633,.0217);
const tau=Math.PI*2,x0=1308.566,y0=-38.434,z=.431;
function ring(i,d,h,u=0){
  const a=i*tau;
  return v(x0+d*Math.cos(a)-u*Math.sin(a),y0+d*Math.sin(a)+u*Math.cos(a),z+h);
}
// Three different swept sections, the higher lobes lean back toward
// the centre. Castings and tooth spacing follow the side silhouette.
function form(a,sections,m){
  patchMesh(14,sections.length-1,m,(u,t)=>{
    const [d,h,b,r,w]=sections[Math.round(t*(sections.length-1))];
    return ring(a,d+Math.cos(tau*u)*r,h,b+Math.sin(tau*u)*w);
  },true);
}
function bronze(){
  rod(ring(0,0,-.158),ring(0,0,.033),2.147,copper,42);
  rod(ring(0,0,.031),ring(0,0,.091),1.791,fold,42);
  // Folded fins continue around the circular dish.
  for(let i=0;i<56;i++){
    const a=i/56,b=(i+1)/56;
    const section=[ring(a,1.561,.061),ring(b,1.899,.107),ring(b+.003,2.348,.449),ring(a+.004,2.107,.364)];
    quad(...section,copper);
    const back=section.map(q=>v(q.x-.017,q.y+.016,q.z-.04));
    quad(...back.slice().reverse(),fold);
    for(let j=1;j<4;j++)quad(section[j-1],back[j-1],back[j],section[j],edge);
  }
  form(.134,[[.416,.033,.128,.527,.301],[.741,.257,.122,.478,.354],[.798,.733,.076,.318,.219],
    [.812,1.144,.081,.284,.213],[.832,1.343,.098,.372,.343],[.796,1.624,.094,.279,.357],
    [.746,1.914,.041,.172,.218],[.672,2.141,-.037,.144,.157],[.559,2.287,-.083,.157,.142],
    [.501,2.457,-.097,.137,.127],[.498,2.514,-.089,.021,.027]],copper);
  form(.448,[[.277,.036,-.087,.397,.188],[.598,.213,-.018,.286,.24],[.697,.508,.012,.219,.225],
    [.757,.821,.099,.219,.275],[.713,1.101,.091,.324,.314],[.643,1.342,.037,.263,.293],
    [.541,1.451,-.046,.158,.192],[.498,1.681,-.091,.162,.149],[.482,1.869,-.128,.149,.157],
    [.444,1.962,-.134,.125,.097],[.396,2.049,-.131,.017,.019]],fold);
  form(.79,[[.673,.043,.022,.438,.416],[.914,.491,.037,.261,.179],[.932,.974,.051,.325,.281],
    [.962,1.243,.082,.381,.333],[.94,1.586,.098,.312,.283],[.74,1.911,.082,.236,.219],
    [.635,2.105,.026,.158,.157],[.623,2.278,-.026,.134,.119],[.581,2.379,-.074,.024,.022]],copper);
  form(.195,[[1.611,.753,-.106,.093,.028],[1.492,.882,-.149,.234,.077],[1.143,.979,-.153,.606,.112],
    [.972,1.089,-.098,.634,.153],[.896,1.187,-.076,.471,.076],[.784,1.282,-.062,.192,.067]],edge);
}
function waterwork(){
  // The three jets reach higher than the bronze. Shorter spouts
  // fan out over the teeth of the rim, landing outside the ring.
  for(const a of [.061,.358,.725]){
    const q=ring(a,.243,.013);
    rod(q,ring(a,.243,.192),.077,edge,7);
    rod(ring(a,.242,.19),ring(a,.281,3.487),.051,stream,6,.102);
    for(const d of [-.087,-.043,.029,.096]){
      const at=(t,u)=>ring(a+d,.274+.853*t*t,(3.462+d*4.2)*(1-(2*t-1)**2)+.103*(1-t),d+u);
      for(let j=0;j<12;j++){
        const u=j/12,w=(j+1)/12,r=.031+.063*u,R=.031+.063*w;
        quad(at(u,-r),at(u,r),at(w,R),at(w,-R),stream);
        if(d<0)rod(at(u,-r),at(w,-R),.018,stream,4,.016);
      }
    }
    emitter(ring(a,1.583,.209),4.441,18,0xd6f1fc);
    rod(ring(a,1.589,.051),ring(a,1.589,.097),.102,jet,9);
  }
  for(let i=0;i<21;i++){
    const a=i/21;
    const at=(u,t)=>ring(a,1.084+1.46*t,.998*(1-(1.917*t-.901)**2),u+.116*t);
    for(let k=0;k<7;k++){
      const b=k/7,c=(k+1)/7;
      quad(at(-.087,b),at(.087,b),at(.079,c),at(-.078,c),stream);
      rod(at(-.037,b),at(-.037,c),.014,stream,4,.012);
      if(k===5||k===6)rod(at(.028,b),at(.033,c),.009,stream,3);
    }
    for(const [r,h,t] of [[2.343,.012,-.034],[2.536,.027,.014],[2.687,.017,.097]]){
      quad(ring(a,r-.114,h,t-.076),ring(a,r+.134,h+.006,t-.06),
        ring(a,r+.094,h-.006,t+.077),ring(a,r-.097,h+.009,t+.083),stream);
    }
  }
}
const p=[[1302.36,-43.095],[1302.36,-36.024]];
for(let i=1;i<9;i++)p.push([1306.12-3.76*Math.cos(Math.PI*i/16),-36.024+3.76*Math.sin(Math.PI*i/16)]);
p.push([1315.82,-32.264],[1315.82,-39.733],[1311.89,-39.733],[1311.89,-44.585],
  [1309.844,-44.585],[1309.844,-43.095]);
function rim(f,arc=false){
  f.ledge(-.036,f.width+.036,.157,.303,-.026,.148,steel);
  f.ledge(-.045,f.width+.045,.29,.484,-.054,.299,ash);
  const n=arc?1:Math.ceil(f.width/1.66);
  for(let i=0;i<n;i++){
    const a=f.width*i/n,b=f.width*(i+1)/n;
    f.ledge(a+.006,b-.006,.463,.563,-.093,.326,tile);
    f.panel(a+.009,b+.008,.284,.301,.303,dark);
  }
}
function basins(){
  plate(p,z-.076,bed);
  plate(p,z,pool);
  faces(p,(f,i)=>{if(i<=10)rim(f,i>0&&i<9);});
  for(const [x,y,u,t] of [[1302.024,-43.24,1309.622,-41.88],[1302.023,-41.949,1304.406,-33.367],
    [1303.977,-33.873,1316.084,-32.045],[1304.339,-41.996,1316.02,-33.732],
    [1309.671,-50.663,1311.909,-41.724],[1302.916,-54.772,1314.888,-50.632]])block(x,y,u,t);
  // Lower basin and five shallow rows of rough-set cobbles.
  const rect=[[1302.723,-54.53],[1302.723,-49.173],[1309.844,-49.173],[1309.844,-46.331],
    [1311.89,-46.331],[1311.89,-49.173],[1314.933,-49.173],[1314.933,-54.53]];
  plate(rect,.205,bed);
  plate(rect,.289,pool);
  for(let i=0;i<16;i++){
    const a=-54.52+i*.329;
    for(let k=0;k<9;k++){
      const x=1302.754+k*1.351;
      B(x,a,.204,x+1.319,a+.321,.214,ash);
    }
  }
  for(let j=0;j<5;j++)for(let k=0;k<7;k++){
    const a=1309.917+k*.272+(j%2)*.063,b=-46.253+j*.326,h=.319+j*.028;
    B(a,b,.19,a+.184,b+.209,h,k%2?dark:steel);
    B(a+.023,b+.02,h-.003,a+.16,b+.187,h+.034,ash);
    const at=(x,y)=>v(x,y,.296+.141*(y+46.331)/1.746);
    quad(at(a+.194,b),at(a+.253,b),at(a+.246,b+.326),at(a+.211,b+.326),film);
  }
  quad(v(1309.844,-46.332,.29),v(1311.89,-46.332,.29),v(1311.89,-44.584,z),v(1309.844,-44.584,z),pool);
  B(1302.317,-54.874,.153,1315.276,-54.503,.359,tile);
  B(1302.31,-54.781,.141,1302.728,-48.951,.357,tile);
  B(1314.9,-54.822,.168,1315.248,-48.968,.367,ash);
  // Flush granite crossing over the south lip.
  for(let k=0;k<9;k++)B(1302.484+k*1.361,-56.217,.129,1303.832+k*1.361,-54.879,.218,k<2?ash:tile);
}
export function fountain(){
  group('赫斯特楼东院和三美神喷泉 · Hearst court and Three Graces fountain');
  basins();
  bronze();
  waterwork();
  for(const [x,y,u,t] of [[1302.735,-48.923,1309.516,-43.374],[1312.198,-48.877,1316.182,-40.056]]){
    B(x,y,.531,u,t,.632,leaf);
    for(const i of [.91,(u-x)/2,u-x-.823])hedge(v(x+i,y+.504,.571),v(x+i,t-.41,.571),1.135,.43,0x57723d,11);
  }
}
