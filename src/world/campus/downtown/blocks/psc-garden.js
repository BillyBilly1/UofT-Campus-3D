// 175 Elizabeth. 2023 CanElevation 2499 support planes 1, 2, 4–12 and 14.
// The southern pergola and upper beds are shown after fit-out on Toronto's
// 2025 orthophoto (tile 4-2). Measured datum is 95.6999 m, not street Z.
import { M,v,frame,plate,sides,B,rod,pole,two,steel,ink,zinc,white } from '../geometry.js';
import { clear,door,ivory,satin,ceramic,louvre,light } from './parts.js';

const earth=new M(0x727b55,.0217),yellow=new M(0xe5bd57,.357),soft=new M(0xe2e5e1,.388),
 soil=new M(0x604a40,.0217),leaf=new M(0x657647,.114),gravel=new M(0x9e9c8d,.0214),
 shade=new M(0x49555e,.432),pavers=new M(0xb8b4ab,.0214),wood=new M(0x90674e,.223),
 arboretum=[0x576846,0x7a854c,0x697349,0x867247].map(c=>new M(c,.023));
const lower=89.764,mid=94.645;
export const topStorey=lower;
const ring=(l,b,r,t)=>[[l,b],[r,b],[r,t],[l,t]];
function upstand(path,z,h,d,m){
  for(let j=0;j<path.length;j++){
    const f=frame(path[j],path[(j+1)%path.length]);
    f.box(-.041,-d,z-.022,f.width+.041,d,h,m);
    f.box(-.075,-d-.033,h-.026,f.width+.076,d+.033,h+.065,satin);
  }
}
function bed(g,z){
  plate([g],z+.024,earth);
  // Expansion strip around each bed. Vents align to photographed whites.
  for(let i=0;i<g.length;i++){
    const f=frame(g[i],g[(i+1)%g.length]);
    f.box(-.034,-.054,z-.03,f.width+.044,.069,z+.096,soft);
  }
}
function vent(x,y,z){
  B(x-.212,y-.222,z+.002,x+.211,y+.224,z+.109,gravel);
  pole(x,y,z+.091,z+.252,.106,zinc,10);
  pole(x,y,z+.249,z+.287,.147,soft,12);
}
function block(contour,z,t,colour=soft) {
  sides([contour],z,t,colour);
  plate([contour],t,ivory);
  upstand(contour,t,t+.231,.113,soft);
}
function pots(x,y,w,d,z,ny){
  B(x,y,z-.055,x+w,y+d,z+.439,soft);
  B(x+.082,y+.078,z+.431,x+w-.091,y+d-.073,z+.479,soil);
  const n=Math.max(1,Math.floor((w-.102)/.351)),m=Math.max(1,Math.floor((d-.105)/.382));
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const a=x+(i+.5)*w/n,b=y+(j+.5)*d/m;
    const t=(i*7+j*11+ny)%13;
    for(let k=0;k<3;k++){
      const angle=t*3.573+k*2.094;
      const p=v(a,b,z+.477),q=v(a+.156*Math.cos(angle),b+.168*Math.sin(angle),z+.565+.012*t);
      rod(p,q,.073,arboretum[(t+k)%4],5,.111);
    }
  }
}
function bench(x,y,z,w=1.882){
  for(const q of [x+.237,x+w-.237]){
    B(q-.044,y,z-.026,q+.044,y+.559,z+.419,zinc);
    B(q-.138,y+.083,z-.023,q+.122,y+.466,z+.051,shade);
    rod(v(q,y+.106,z+.359),v(q,y+.106,z+.598),.024,steel);
    rod(v(q,y+.106,z+.598),v(q,y+.411,z+.598),.024,steel);
  }
  for(let i=0;i<5;i++)B(x,y+.036+i*.097,z+.398,x+w,y+.11+i*.097,z+.459,wood);
}
function lounge(){
  // Folded canopy along the edge of the higher green roof. The aerial
  // shows 37 narrow bands, one deep planter and a pale access enclosure.
  const low=lower+.047;
  for(let i=0;i<16;i++){
    const y=-794.922+i*1.294;
    for(let j=0;j<9;j++){
      const x=1230.991+2.417*j;
      if(y< -791.99&&j>3||j>7&&y< -788.52)continue;
      B(x,y,lower-.022,x+2.398,y+1.276,low,(i+j)%2?pavers:soft);
    }
  }
  for(let i=0;i<=36;i++){
    const x=1229.227+.755*i;
    const y=-775.569-.135*i;
    B(x,y,93.479,x+.136,-773.246,93.733,soft);
    B(x+.027,y+.049,93.418,x+.113,-773.453,93.483,yellow);
    if(!(i%6)){
      B(x-.047,y+.076,lower-.009,x+.188,y+.327,93.551,soft);
      B(x-.103,y-.013,low-.031,x+.218,y+.414,low+.109,zinc);
    }
  }
  rod(v(1229.151,-775.518,93.557),v(1256.557,-780.411,93.557),.107,ivory,8);
  B(1229.013,-773.641,93.321,1256.669,-773.331,93.654,ivory);
  const west=frame([1228.09,-794.665],[1228.665,-774.321]);
  for(let i=0;i<5;i++){
    const l=i*3.799;
    west.box(l,-.044,lower,l+.109,.258,93.299,ivory);
    west.wall(l+.1,l+3.822,.054,lower+.589,93.17,clear);
    west.box(l,-.023,93.134,l+3.827,.127,93.214,ivory);
    west.box(l,.007,lower+.488,l+3.812,.157,lower+.591,steel);
  }
  for(let j=0;j<2;j++)for(let i=0;i<5-j;i++){
    const x=1235.111+6.41*j+1.987*i,y=-794.61+j*2.101;
    pots(x,y,1.914,1.034,lower,i+j);
  }
  for(const [x,y,w] of [[1231.43,-787.731,2.681],[1231.46,-782.994,2.33],[1231.532,-778.351,4.81],
    [1244.11,-784.016,2.93],[1248.273,-786.776,2.81],[1235.298,-790.756,2.178]])bench(x,y,low,w);
  for(const [x,y] of [[1234.782,-782.129],[1239.998,-782.815],[1235.933,-786.717],[1240.463,-787.295]]){
    pole(x,y,low,low+.737,.068,zinc,10);
    pole(x,y,low+.72,low+.814,.686,ivory,24);
    pole(x,y,low+.814,low+.837,.639,pavers,24);
    for(let k=0;k<4;k++){
      const a=k*Math.PI/2+.251,u=x+1.019*Math.cos(a),d=y+1.019*Math.sin(a);
      pole(u,d,low,low+.416,.134,zinc,10);
      pole(u,d,low+.406,low+.468,.237,wood,14);
    }
  }
  pots(1240.834,-781.687,4.354,3.989,low,11);
  pots(1228.967,-793.936,1.324,8.233,lower,3);
  pots(1228.861,-785.511,1.293,7.901,lower,4);
  const hut=ring(1252.482,-789.091,1256.771,-781.283);
  block(hut,lower,93.433,ceramic);
  const porch=frame(hut[3],hut[0]);
  door(porch,1.778,3.971,-.083,lower+.029,2.674,steel,'push');
  porch.box(1.402,-.589,lower+2.672,4.319,.075,lower+2.819,satin);
  light(porch,1.917,3.761,-.36,lower+2.648);
  louvre(porch,4.513,6.888,-.148,lower+.374,lower+2.86,.104,steel);
  for(const x of [1253.221,1254.55])vent(x,-789.991,lower);
}
function penthouse(){
  const high=[[1227.672,-769.894],[1230.434,-769.876],[1230.428,-773.568],[1256.982,-773.488],
    [1256.421,-725.181],[1230.759,-725.265],[1230.863,-745.133],[1227.661,-762.231]];
  block(high,lower+.002,mid,shade);
  // Glazed exchange across the patio. No glass over the active doors.
  const f=frame(high[2],high[3]);
  const width=f.width;
  for(let i=0;i<17;i++){
    const u=width*i/17,r=width*(i+1)/17;
    if(i===2||i===13)door(f,u+.012,r-.031,-.1,lower+.047,2.92,steel,'push');
    else f.wall(u,r,-.078,lower+.14,mid-.367,clear);
    f.box(u-.035,-.13,lower,u+.041,.044,mid-.184,ivory);
    f.box(u,-.137,lower+2.973,r,.019,lower+3.041,ivory);
  }
  bed([[1228.643,-769.121],[1231.364,-769.104],[1231.381,-772.693],[1256.107,-772.553],
    [1256.033,-759.068],[1245.447,-759.128],[1245.436,-758.628],[1229.118,-758.663]],mid);
  for(const [x,y] of [[1230.27,-768.246],[1247.323,-770.422],[1240.94,-763.508],[1253.511,-761.359]])vent(x,y,mid);
  // Terraces separated in the LiDAR: 96.4–97.1 centre, raised maintenance
  // strip and the taller eastern machine-room step. White margins are clear.
  block(ring(1231.27,-758.088,1246.446,-743.117),mid,96.863,ceramic);
  bed(ring(1232.081,-754.514,1245.55,-744.283),96.863);
  for(const y of [-757.425,-756.427]){
    B(1231.729,y,96.843,1245.802,y+.724,97.091,shade);
    for(let j=0;j<24;j++)B(1231.789+j*.581,y-.016,97.09,1231.831+j*.581,y+.743,97.156,zinc);
  }
  for(const x of [1233.55,1241.838])vent(x,-749.817,96.863);
  block(ring(1233.738,-743.168,1246.492,-740.316),mid,97.858);
  for(const x of [1234.257,1241.541]){
    B(x,-742.837,97.844,x+4.331,-740.724,98.064,shade);
    for(let a=0;a<12;a++)B(x+.088+a*.367,-742.883,98.046,x+.113+a*.367,-740.696,98.101,zinc);
  }
  block(ring(1246.799,-757.927,1256.547,-743.367),mid,98.679,ceramic);
  bed(ring(1247.719,-757.144,1255.765,-744.293),98.679);
  vent(1251.587,-752.49,98.679);
  block([[1246.721,-743.437],[1256.517,-743.413],[1256.43,-725.446],[1243.911,-725.493],
    [1243.942,-740.311],[1246.634,-740.294]],mid,101.417,ceramic);
  bed([[1247.736,-742.615],[1255.812,-742.576],[1255.709,-726.318],[1244.778,-726.376],[1244.836,-739.201],[1247.641,-739.21]],101.417);
  for(const [x,y] of [[1249.164,-737.142],[1245.968,-728.014],[1254.34,-728.402],[1253.85,-741.521]])vent(x,y,101.417);
  B(1253.671,-737.812,101.417,1256.219,-730.14,102.497,satin);
  B(1253.571,-737.903,102.49,1256.293,-730.051,102.572,white);
  louvre(frame([1253.677,-730.205],[1253.677,-737.77]),.161,7.281,-.083,101.567,102.305,.137,steel);
  // Northwest white service zone on the 94.6 m support plane.
  B(1231.393,-739.391,94.609,1243.279,-726.279,94.701,pavers);
  for(let j=0;j<9;j++)B(1231.47+j*1.347,-739.383,94.699,1231.502+j*1.347,-726.294,94.723,ivory);
  for(const x of [1231.838,1242.334])for(let j=0;j<4;j++){
    const y=-738.567+3.021*j;
    B(x,y,94.703,x+.64,y+2.809,95.843,ceramic);
    B(x-.029,y-.046,95.822,x+.67,y+2.854,95.932,satin);
  }
  for(const x of [1234.72,1240.911])vent(x,-737.462,94.719);
}
export function terrace(plan){
  plate([plan],lower,gravel);
  upstand(plan,lower,lower+.953,.16,soft);
  lounge();
  penthouse();
}
