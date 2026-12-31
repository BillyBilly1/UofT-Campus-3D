import { slope, turn } from '../../../simulation/campus/walmer-profile.js';
import { eastRows,hillsideTrail } from '../../../simulation/campus/walmer-grade.js';
// Davenport to Casa Loma, west of the Baldwin Steps. The divided
// carriageway, footpath, retaining wall and canopy follow the 2025
// orthophoto, OSM 42705260/1423867735/198471680 and the CLRA street
// photos (Nov. 2022, 10–11). The rise after the walking limit is inferred.
import { B,v,M,X,Y,Z,face,tri,panel,quad,rod,pipe,line,ellipse,plate,span,place,group,
  wall,cream,lead,iron,zinc,ink,brass,stone,lamp,paint,band,chalk,concrete,sill,gravel,soil,
  shrub,species,border,block,turf,tar,porcelain,mahogany,honey,soot,bedrock,slate,seam,pier,flax } from './park-detail.js';
import { Tree } from '../landscape/grove.js';
import { Norway, Sugar, Linden, Plane, Elm, Oak, Birch, Fir, Chestnut } from '../landscape/tree-sites.js';
const road=new M(0x565556,.0213), verge=new M(0x7d8252,.0217), bank=new M(0x687540,.0217),
  bankHi=new M(0x546439,.0217), stripes=new M(0xe1d9c1,.263);
// The west bank is much steeper than the road. Its easternmost vertices
// must be part of the shoulder. A second strip at the road grade here
// used to open a triangular view of the sky beneath the whole hillside.
const lots=[[-224,1929.45],[-181,1919.23],[-149,1911.87],[-123,1906.882],[-95,1900.73],[-80,1897.821]];
const hillside=([x,y])=>[[y,x,.115],[y+7.131,x,2.723],[y+25.739,x,10.191],[1974,x,18.909],[2000,x,21.613]];
const west=[[1895,-80,.115],...hillside(lots.at(-1))];
function along(rows,y){
  let i=1;
  while(i<rows.length-1&&y>rows[i][0])i++;
  const [s,x,z]=rows[i-1],[t,u,h]=rows[i],k=(y-s)/(t-s);
  return v(x+(u-x)*k,y,z+(h-z)*k);
}
const stations=[...new Set([...slope,...eastRows,...west].map(p=>p[0]).filter(y=>y>=1895))].sort((a,b)=>a-b);
const kerb=v(6.66,0,.141),outer=v(8.495,0,.141),centre=v(.66,0,.174);
const at=(p,s)=>v(s*p.x,0,p.z);
const roadRows=stations.map(y=>{
  const p=along(slope,y);
  return {left:p.add(at(outer,-1)),centre:p,right:along(eastRows,y),upper:along(west,y)};
});
function curbFace(a,b,h,m){
  const drop=Z.scale(h);
  quad(a.sub(drop),b.sub(drop),b,a,m);
}
function lane(a,b){
  const p=a.centre,q=b.centre;
  for(const s of [-1,1]){
    const k=p.add(at(kerb,s)),l=q.add(at(kerb,s));
    const A=p.add(at(centre,s)),C=q.add(at(centre,s));
    const outside=s<0?a.left:a.right,end=s<0?b.left:b.right;
    const ground=Z.scale(.141),foot=Z.scale(.174);
    if(s<0){
      quad(outside,k,l,end,concrete);
      curbFace(k,l,.149,stone);
      quad(k.sub(ground),A.sub(foot),C.sub(foot),l.sub(ground),road);
      curbFace(C,A,.183,stone);
    }else{
      quad(k,outside,end,l,concrete);
      curbFace(l,k,.149,stone);
      quad(A.sub(foot),k.sub(ground),l.sub(ground),C.sub(foot),road);
      curbFace(A,C,.183,stone);
    }
  }
  quad(p.add(at(centre,-1)),p.add(centre),q.add(centre),q.add(at(centre,-1)),pier);
}
// The broken lane lines and short joints in the concrete median are
// measured longitudinally along the slope, independent of its stations.
function stripe(y,t,l,r,z,m){
  const row=p=>along(slope,p);
  let low=y;
  for(const high of [...stations.filter(v=>v>y&&v<t),t]){
    const p=row(low),q=row(high);
    quad(p.add(v(l,0,z)),p.add(v(r,0,z)),q.add(v(r,0,z)),q.add(v(l,0,z)),m);
    low=high;
  }
}
function plateau(){
  for(let i=1;i<roadRows.length;i++)lane(roadRows[i-1],roadRows[i]);
  for(let y=1895.14;y<2000;y+=2.19)stripe(y,Math.min(2000,y+.02),-.641,.642,.177,lead);
  for(let y=1897.271;y<1998;y+=8.762)for(const x of [-3.713,3.61])
    stripe(y,Math.min(2000,y+3.37),x-.049,x+.049,.009,stripes);
  B(-69.587,1873.331,.006,-68.337,1895.101,.177,concrete);
  for(let y=1874.15;y<1895;y+=2.06)B(-69.581,y,.171,-68.352,y+.017,.182,lead);
  B(-69.633,1873.241,.111,-68.291,1873.43,.239,pier);
  pipe(-68.943,1873.337,.166,2.488,.033,lead,6);
  // The black and yellow object marker in the 2022 Walmer photograph.
  B(-69.186,1873.308,.503,-68.711,1873.376,1.622,paint.yellow);
  for(let z=.53;z<1.346;z+=.288){
    const p=v(-69.182,1873.382,z),q=v(-68.716,1873.382,z+.219);
    quad(q,p,p.add(Z.scale(.106)),q.add(Z.scale(.106)),ink);
    const a=v(-69.182,1873.304,z),b=v(-68.716,1873.304,z+.219);
    quad(a,b,b.add(Z.scale(.104)),a.add(Z.scale(.104)),ink);
  }
  block(-69.604,1873.287,-68.301,1895.09);
}
function bankLine([y,x,z,c,h,f,t,x1,high]){
  return [v(x,y,z),v(c,y,h),v(f,y,t),v(x1,y,(t+high)*.5),v(-12,y,high)];
}
const crest=turn.map(([x,y,z,r,w,med],i)=>{
  const cross=(u,h)=>v(x+Math.cos(r)*u,y-Math.sin(r)*u,z+h);
  const west=cross(-w,.141),east=cross(w,.141);
  const l=i?cross(-w-1.831,.141):roadRows.at(-1).left;
  const b=i?cross(w+1.741,.141):roadRows.at(-1).right;
  return {cross,w,med,l,b,west,east};
});
const farBank=[[ -80,2000,21.613],[-81.44,2006.943,22.16],[-82.38,2014.05,22.61],
  [-81.251,2021.035,23.084],[-77.319,2029.21,23.283],[-70.784,2036.32,23.588],
  [-57.832,2040.282,23.664],[-40.851,2043.332,23.687],[-24.108,2044.326,23.785],
  [-8.976,2045.178,23.832]].map(p=>v(...p));
// Store the exactly triangulated banks once. Tree bases on either
// side use these faces, including the steep ground above 574 Davenport.
const faces=[];
function land(a,b,c,d,m){
  faces.push([a,b,c,m]);
  if(d)faces.push([a,c,d,m]);
}
function mount(){
  for(let i=1;i<eastRows.length;i++){
    const a=bankLine(eastRows[i-1]),b=bankLine(eastRows[i]);
    for(let j=1;j<a.length;j++)land(a[j-1],a[j],b[j],b[j-1],j===1?verge:j===2?bank:bankHi);
  }
  const section=lot=>hillside(lot).map(([y,x,z])=>v(x,y,z));
  for(let i=1;i<lots.length;i++){
    const a=section(lots[i-1]),b=section(lots[i]);
    for(let k=1;k<a.length;k++)land(a[k-1],b[k-1],b[k],a[k],k<2?bank:bankHi);
    // Finish the soil down to the private gardens behind the houses.
    land(v(a[0].x,a[0].y-.63,-.019),v(b[0].x,b[0].y-.63,-.019),b[0],a[0],bank);
  }
  for(let i=1;i<roadRows.length;i++){
    const a=roadRows[i-1],b=roadRows[i];
    land(a.upper,a.left,b.left,b.upper,bank);
  }
  for(let i=1;i<crest.length;i++)land(farBank[i-1],crest[i-1].l,crest[i].l,farBank[i],bank);
  const top=bankLine(eastRows.at(-1));
  const lot=[...top,...crest.map(c=>c.b).reverse().slice(0,-1)];
  const centre=v(-41.271,2010.265,22.458);
  for(let i=0;i<lot.length;i++)land(centre,lot[i],lot[(i+1)%lot.length],null,verge);
  // The upper lawn steps west towards the private approach.
  const apron=[v(-95,2000,21.613),v(-95,2008.671,22.62),
    v(-96,2019.321,23.129),v(-95,2030.121,23.298),v(-95,2039.217,23.513)];
  for(let i=1;i<apron.length;i++)land(apron[i-1],farBank[i-1],farBank[i],apron[i],bankHi);
  land(apron.at(-1),farBank[4],farBank[5],null,bankHi);
}
mount();
function lawn(x,y){
  for(const [a,b,c]of faces){
    const u=b.x-a.x,t=b.y-a.y,m=c.x-a.x,n=c.y-a.y,d=u*n-t*m;
    if(d<=.000001)continue;
    const q=((x-a.x)*n-(y-a.y)*m)/d,r=((y-a.y)*u-(x-a.x)*t)/d;
    if(q>=-.00001&&r>=-.00001&&q+r<1.00001)return a.z+q*(b.z-a.z)+r*(c.z-a.z);
  }
  throw Error('Tree off the Walmer slope: '+x+', '+y);
}
function terrace(){
  for(let i=1;i<crest.length;i++){
    const a=crest[i-1],b=crest[i];
    const band=(l,r,m)=>quad(l(a),r(a),r(b),l(b),m);
    const line=x=>p=>p.cross(x,.009);
    // End the narrow separator just before the short two-lane curve.
    if(a.med){
      const left=a.cross(-a.med,.174),right=a.cross(a.med,.174),
        nextL=b.cross(-b.med,.174),nextR=b.cross(b.med,.174);
      if(b.med)quad(left,right,nextR,nextL,pier);
      else tri(left,right,nextR,pier);
      curbFace(nextL,left,.18,stone);curbFace(right,nextR,.18,stone);
    }else band(line(-.066),line(.066),paint.yellow);
    for(const s of [-1,1]){
      const l=p=>p.cross(s*p.med,0),r=p=>p.cross(s*p.w,0);
      if(s<0)band(r,l,road);else band(l,r,road);
    }
    band(p=>p.l,p=>p.west,concrete);band(p=>p.east,p=>p.b,concrete);
    curbFace(a.west,b.west,.15,stone);curbFace(b.east,a.east,.15,stone);
  }
}
const timber=new M(0x73583f,.0218),wire=new M(0x493c33,.377);
// The eastern pole line is visible on both the historical and recent
// photographs. Lamps point across the carriageway; drops and sag are
// estimates from the survey photographs.
function utility(){
  const poles=[[-59.401,1906.744],[-58.849,1941.007],[-58.036,1973.83],[-57.517,2006.912]].map(
    ([x,y])=>v(x,y,lawn(x,y)));
  for(let i=0;i<poles.length;i++){
    const p=poles[i],base=p.z;
    pipe(p.x,p.y,base-.107,base+10.949,.138,timber,7);
    B(p.x-1.337,p.y-.055,base+10.379,p.x+1.341,p.y+.064,base+10.486,timber);
    for(const s of [-1,1])rod(p.add(v(0,0,9.722)),p.add(v(s*.93,0,10.444)),.029,zinc,4);
    const rim=p.add(v(-3.671,.042,8.79));
    rod(p.add(v(0,0,8.136)),rim,.042,zinc,5);
    rod(p.add(v(0,0,7.421)),p.add(v(-2.156,.024,8.527)),.034,zinc,4);
    B(rim.x-.572,rim.y-.127,rim.z-.08,rim.x+.113,rim.y+.142,rim.z+.049,zinc);
    B(rim.x-.531,rim.y-.103,rim.z-.118,rim.x+.086,rim.y+.114,rim.z-.075,lamp);
    for(const dx of [-1.138,.379,1.141]){
      pipe(p.x+dx,p.y,base+10.469,base+10.671,.06,porcelain,5);
      if(!i)continue;
      const prev=poles[i-1];
      const point=t=>prev.add(p.sub(prev).scale(t)).add(v(dx,0,10.654-2.758*t*(1-t)));
      for(let j=0;j<5;j++)rod(point(j/5),point((j+1)/5),.019,wire,3);
    }
  }
}
function bankSections(){
  for(const [a,b,c,m]of faces)tri(a,b,c,m);
  for(let i=1;i<eastRows.length;i++){
    const a=bankLine(eastRows[i-1]),b=bankLine(eastRows[i]);
    if(i<3)continue;
    const p=a[1],q=b[1],n=Math.ceil(q.sub(p).len()/2.42);
    for(let k=0;k<n;k++){
      const A=p.add(q.sub(p).scale(k/n)),C=p.add(q.sub(p).scale((k+1)/n));
      if(A.y<1892.235&&C.y>1890.195)continue;
      const u=C.sub(A).unit(),v1=v(u.y,-u.x),d=v1.scale(.16),z=Z.scale(1.16);
      quad(C.sub(d),A.sub(d),A.sub(d).add(z),C.sub(d).add(z),bedrock);
      quad(A.add(d),C.add(d),C.add(d).add(z),A.add(d).add(z),bedrock);
      quad(A.sub(d).add(z),A.add(d).add(z),C.add(d).add(z),C.sub(d).add(z),stone);
      rod(A.add(z),C.add(z),.163,sill,5);
      if(A.y<1895)block(Math.min(A.x,C.x)-.14,A.y,Math.max(A.x,C.x)+.14,C.y);
      if(k===0||i<7){
        B(A.x-.263,A.y-.257,A.z-.21,A.x+.263,A.y+.254,A.z+1.439,sandstone);
        B(A.x-.309,A.y-.307,A.z+1.395,A.x+.311,A.y+.303,A.z+1.553,stone);
        if(A.y<1895)block(A.x-.263,A.y-.257,A.x+.263,A.y+.254);
      }
    }
  }
  terrace();
  utility();
}
const sandstone=new M(0x9e8d6e,.0215);
function signal(x,y,dx,dy){
  const root=v(x,y,0),axis=v(dx,dy);
  pipe(x,y,.114,5.937,.085,zinc,8);
  pipe(x,y,.143,.504,.167,iron,8);
  block(x-.147,y-.147,x+.147,y+.147);
  place(root,axis,()=>{
    rod(v(0,0,5.735),v(3.341,0,5.641),.056,zinc,6);
    rod(v(0,0,4.938),v(2.371,0,5.675),.033,lead,6);
    for(const [a,b]of[[.326,3.033],[3.083,4.669]]){
      B(a-.189,-.189,b,a+.192,.061,b+.952,ink);
      B(a-.227,.016,b-.024,a+.223,.098,b+.993,paint.mango);
      for(const [h,c]of[[.185,paint.bottle],[.484,wall.brown],[.781,paint.red]]){
        ellipse(a,-.194,b+h,.213,.211,c,11);
        B(a-.109,-.294,b+h+.092,a+.108,-.171,b+h+.114,ink);
      }
      if(a<1)B(-.042,-.043,b+.394,.296,.033,b+.492,iron);
    }
  });
}
function intersection(){
  for(const [a,b]of [[[-78.448,1856.205],[-80.94,1869.928]],[[-58.686,1854.332],[-59.246,1868.145]],
    [[-74.936,1853.762],[-61.542,1853.571]],[[-76.41,1871.458],[-61.293,1870.761]]]){
    span(a,b,w=>{
      const n=Math.floor(w/.737);
      for(let j=0;j<n;j++)B(w*j/n,-1.006,.005,w*j/n+.334,1.006,.014,stripes);
    });
  }
  signal(-77.62,1856.903,1,0);
  signal(-57.29,1868.443,-1,0);
  signal(-77.844,1871.567,0,-1);
  signal(-57.83,1854.446,0,1);
  // Northbound footpath branches (198471680). The main straight and
  // its stone-edged planted shoulder stop short of the ramp crown.
  for(const points of hillsideTrail){
    const [a,b,c,d]=points.map(p=>v(...p));
    quad(a,b,c,d,gravel);
  }
}
export function walmerHill(){
  group('达文波特路 · Walmer Hill junction');
  intersection();plateau();
  group('城堡山坡 · Casa Loma west bank');
  bankSections();
}
export function bankTrees(grove){
  // Traced canopy groups flanking the divided road. Crown radii and
  // species are estimates. Keep the inside of the turn open to traffic.
  for(const [x,y,k,f]of[
    [-84.41,1903.51,Plane,1.173],[-83.073,1917.714,Sugar,1.143],
    [-88.38,1920.572,Oak,1.22],[-83.332,1936.139,Oak,1.316],
    [-97.623,1941.572,Norway,1.154],[-84.644,1949.917,Elm,1.223],
    [-93.624,1952.752,Linden,1.08],[-80.418,1961.21,Sugar,1.191],
    [-89.722,1966.16,Plane,1.284],[-84.714,1976.761,Elm,1.272],
    [-78.753,1986.03,Oak,1.319],[-91.681,1991.718,Norway,1.228],
    [-81.981,1999.178,Elm,1.158],[-84.542,2012.58,Linden,1.11],
    [-77.124,2018.057,Oak,1.251],[-73.214,2026.771,Sugar,1.047],
    [-65.115,2031.127,Plane,1.124],[-58.491,2037.749,Sugar,1.137],
    [-46.901,2038.192,Linden,1.067],[-31.79,2041.82,Oak,1.021],
    [-42.831,1914.441,Oak,1.132],[-51.783,1926.531,Plane,1.278],
    [-46.533,1933.221,Elm,1.257],[-55.082,1948.72,Sugar,.664],
    [-52.784,2013.128,Linden,.952],[-41.08,2021.647,Elm,.773],
    [-23.279,2022.179,Norway,.867],
  ])grove.placements.push(new Tree(k,v(x,y,lawn(x,y)-.068),x*.089,f*.962,f,35));
  for(const [x,y,z,k,f]of [
    [-47.763,1877.136,.128,Elm,1.219],[-38.337,1873.251,.11,Oak,1.188],
    [-32.486,1878.593,.143,Sugar,1.104],[-25.536,1874.35,.109,Norway,.956],
    [-18.546,1876.712,.132,Elm,1.176],[-10.283,1875.216,.091,Linden,.932],
    [-50.335,1881.338,0.403,Plane,1.013],[-42.266,1885.928,1.34,Norway,1.237],
    [-34.893,1885.92,1.547,Chestnut,1.136],[-23.762,1884.981,1.606,Elm,1.039],
    [-51.889,1898.962,2.602,Norway,1.261],[-41.385,1895.71,3.86,Oak,1.293],
    [-28.369,1902.78,9.108,Sugar,1.031],[-17.979,1896.937,6.661,Birch,.943],
    [-48.285,1907.791,6.597,Elm,.976],[-54.613,1916.289,4.482,Sugar,1.084],
    [-28.544,1917.816,16.251,Oak,1.177],[-42.846,1921.212,14.759,Elm,1.064],
    [-38.135,1932.063,17.911,Fir,1.132],[-50.392,1938.615,12.493,Oak,1.21],
    [-52.217,1948.192,13.975,Linden,1.293],[-39.14,1959.623,20.871,Elm,1.087],
    [-83.944,1881.569,.145,Chestnut,.871],[-104.777,1878.712,.145,Elm,.848],
    [-124.942,1882.244,.144,Plane,1.063],[-129.076,1885.05,.143,Sugar,.983],
    [-147.152,1887.962,.132,Elm,.963],[-83,1894.3,.146,Sugar,1.116],
    [-91.27,1902.692,1.097,Oak,1.231],[-101.847,1906.864,1.79,Sugar,1.16],
    [-111.047,1908.847,1.794,Plane,1.217],[-128.643,1914.283,2.426,Oak,1.128],
    [-140.35,1913.71,1.443,Linden,1.16],[-154.399,1919.544,2.467,Elm,1.221],
    [-165.61,1926.377,4.15,Sugar,1.279],[-174.451,1924.762,2.689,Plane,1.021],
    [-108.91,1918.222,5.655,Chestnut,1.214],[-92.323,1921.017,8.193,Elm,1.203],
    [-81.62,1910.61,4.868,Fir,1.069],[-82.283,1927.26,10.754,Elm,1.231],
    [-109.88,1941.563,12.36,Oak,1.33],[-89.187,1946.573,13.849,Norway,1.195],
    [-133.584,1937.448,10.78,Sugar,1.211],[-158.332,1935.138,8.338,Plane,1.26],
    [-121.371,1853.594,.14,Elm,.965],[-112.613,1858.473,.142,Norway,1.015],
  ])grove.placements.push(new Tree(k,v(x,y,z-.063),x*.091,f*.965,f,35));
}
