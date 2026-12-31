// OSM 13866953, 22738868, 4301746/7, 27616731 and 4301738. The east
// Sussex loading apron and the intervening car parks are not crossroads.
import {B,v,X,Y,place,quad,rod,ash,zinc,lead,cream,iron} from '../charles/parts.js';
import {mat,title,white,ink,lit,roundel} from '../bloor-annex/counter.js';
import {southParked} from '../assets.js';
import {policeCourts} from './police-courts.js';
import {cutSlab} from '../../streets/survey-cuts.js';
import {block} from '../../../../engine/geometry/context.js';
const green=mat(0x157244,.35),yellow=mat(0xe1ad3a,.39),worn=mat(0xddd2a3,.0219),apron=mat(0x676464,.0213),paving=mat(0x5d5c5b,.0213);
const cars=[0x2b3942,0xdcd8ce,0xadafae,0x343336,0x535656,0x363333,0x6a2924];
function charger(u,t,z=.154){
  B(u-.26,t-.214,z,u+.231,t+.215,1.182,iron);
  B(u-.221,t-.26,1.163,u+.195,t+.255,1.733,green);
  B(u-.174,t-.274,1.315,u+.154,t+.275,1.558,ink);
  for(let j=0;j<7;j++){
    const p=k=>v(u+.204+.178*Math.sin(k*.62),t-.172,1.201-.782*Math.sin(k*.521));
    rod(p(j),p(j+1),.029,lead,5);
  }
}
function row(x,y,n,s,gaps,pitch=2.57,ev=0){
  for(let i=0;i<=n;i++){
    const a=x+i*pitch;
    B(a-.043,y-2.547,.156,a+.043,y+2.549,.168,worn);
    if(i===n)break;
    const u=a+pitch*.5,t=y+2.28*s;
    if(i<ev){
      B(a+.049,y-2.532,.15,a+pitch-.051,y+2.54,.161,green);
      charger(u,t);
    }
    B(a+.475,t-.078,.17,a+pitch-.467,t+.077,.273,ash);
    if(gaps.includes(i))continue;
    const cx=u+.062*Math.cos(a),cy=y-.121*s;
    southParked(v(cx,cy,.163),s*(i%5?1:-1)*Math.PI*.5+.017*Math.cos(y+i),cars[(i*3+Math.floor(y))%7]);
    block(cx-.995,cy-2.24,cx+.995,cy+2.24);
  }
}
function stand(x,y,sign){
  B(x-.314,y-.284,.149,x+.303,y+.277,1.709,lead);
  B(x-.329,y-.301,1.633,x+.332,y+.303,1.872,green);
  B(x-.219,y-.29,1.011,x+.224,y+.291,1.451,ink);
  B(x-.147,y-.307,1.122,x+.148,y+.308,1.353,lit);
  B(x-.125,y-.331,.752,x+.157,y+.322,.817,zinc);
  if(sign)for(const dir of [1,-1])place(v(x+.672,y),X.scale(dir),()=>{
    rod(v(0,0,.151),v(0,0,3.79),.057,lead,8);
    B(-.56,-.089,2.038,.56,.056,3.663,white);
    roundel(0,-.107,3.022,.491,green,22);
    title('P',0,-.123,3.009,.422,.679,white);
    title('51',0,-.117,2.317,.399,.243,ink);
  });
}
function fence(x,y,n,d){
  place(v(x,y),d,()=>{
    for(let i=0;i<=n;i++){
      const a=i*2.17;
      B(a-.047,-.047,.122,a+.047,.047,1.854,lead);
      if(i===n)break;
      for(const z of [.334,1.724])B(a,-.047,z,a+2.17,.037,z+.056,zinc);
      for(let t=0;t<9;t++)for(const s of [-1,1]){
        const u=a+t*.241;
        quad(v(u,-.012,s>0?.332:1.732),v(u+.015,-.012,s>0?.332:1.732),v(u+.241,-.012,s>0?1.732:.332),v(u+.226,-.012,s>0?1.732:.332),lead);
      }
    }
  });
}
function mast(x,y,z=.15){
  rod(v(x,y,z),v(x,y,.85),.276,ash,10);
  rod(v(x,y,.812),v(x,y,6.421),.087,iron,8,.065);
  B(x-.71,y-.181,6.374,x+.697,y+.173,6.551,iron);
  B(x-.633,y-.138,6.348,x+.623,y+.141,6.38,lit);
}
export function croft(){
  // 144 stalls (TPA 51), four transverse rows. Car colours and the empty
  // spaces are illustrative. Preserve the actual break in Croft Street.
  // TPA 51, 2025 Toronto orthophoto. Two rows of frontage trees
  // flank the parking aisles. The next clear lane starts at y=578.395.
  // Stop at the actual edges of Lippincott and Borden's public walks.
  const bed=mat(0x73844d,.0217);
  B(-385.04,553.512,.064,-288.51,588.14,.15,apron);
  for(const [l,r,east] of [[-387.47,-385.04,false],[-288.51,-286.05,true]]){
    const plot=(b,t,planted)=>{
      if(!planted)return B(l,b,.064,r,t,.15,apron);
      B(l+.117,b+.117,.064,r-.117,t-.117,.155,bed);
      B(l,b,.064,r,b+.117,.193,ash);
      B(l,t-.117,.064,r,t,.193,ash);
      for(const x of [l,r-.117])B(x,b+.117,.064,x+.117,t-.117,.193,ash);
    };
    plot(553.512,559.19,east);
    plot(559.19,563.14,false);
    plot(563.14,577.98,true);
    plot(577.98,588.14,false);
  }
  B(-387.47,578.395,.124,-286.05,582.27,.155,paving);
  B(-387.47,559.62,.124,-286.05,562.86,.154,paving);
  // The lane stops at the apron. Leave the stall aligned with its mouth
  // free so walkers can continue to the crossing aisle between rows.
  row(-384.83,585.178,36,1,[1,8,14,18,26,27,31,35],2.623);
  row(-384.71,556.458,36,-1,[0,1,3,4,7,13,16,22,25,29,32,33],2.622,4);
  row(-381.46,572.961,36,-1,[0,3,6,8,13,17,19,20,23,31,34],2.456);
  row(-381.46,567.544,36,1,[2,5,7,8,11,17,20,26,27,31,33],2.456);
  for(const [x,y]of [[-386.34,584.88],[-289.431,556.241]])stand(x,y,true);
  for(const x of [-371.6,-341.972,-309.904])mast(x,570.261);
  fence(-387.05,553.536,22,X);
  fence(-331.74,552.69,20,X);
  B(-339.85,545.641,.061,-333.229,553.48,.153,paving);
  B(-338.694,480.21,.067,-334.919,549.237,.152,paving);
  B(-335.374,547.122,.069,-285.59,550.916,.149,paving);
  for(const x of [-386.558,-383.828,-381.098,-378.368,-375.638,-372.908,-370.178]){
    rod(v(x,583.169,.151),v(x,583.169,1.211),.045,ink,7);
    rod(v(x+.773,583.169,.151),v(x+.773,583.169,1.211),.045,ink,7);
    rod(v(x,583.169,1.211),v(x+.773,583.169,1.211),.044,ink,7);
  }
  for(const x of [-340.176,-334.528]){
    B(x-.204,549.803,.137,x+.204,550.179,2.587,wood);
    B(x-.406,549.614,2.09,x+.406,550.237,2.62,ash);
  }
}
const wood=mat(0x766253,.0218);
export function sussex(){
  B(3.53,551.497,.071,63.212,579.54,.155,paving);
  B(42.42,579.421,.067,63.208,591.867,.151,apron);
  B(50.199,591.771,.064,63.155,597.61,.15,apron);
  row(5.423,554.582,20,-1,[3,5,7,8,11,13,15,17]);
  row(7.968,563.451,11,1,[0,1,4,7]);
  row(5.212,569.003,12,-1,[2,3,7,8,10]);
  row(12.188,576.704,7,1,[0,1,2,3,4]);
  fence(8.22,551.354,23,X);
  mast(40.73,563.72);
  for(let j=0;j<9;j++){
    const y=569.28+j*2.592;
    B(54.92,y,.151,60.21,y+.079,.165,worn);
    if(j===8||j===2||j===4||j===5)continue;
    southParked(v(57.58,y+1.25,.161),j%2?Math.PI:0,cars[j%7]);
    block(55.33,y+.36,59.81,y+2.17);
  }
  for(const x of [28.389,32.87,37.332]){
    B(x-1.813,580.08,.108,x+1.803,580.869,3.419,lead);
    for(let j=0;j<17;j++)B(x-1.695,579.993,.269+j*.174,x+1.71,580.117,.432+j*.174,zinc);
    for(const s of [-1,1]){
      B(x+s*1.728-.16,579.52,.162,x+s*1.728+.16,580.318,3.41,ink);
      rod(v(x+s*1.722,578.789,.151),v(x+s*1.722,578.789,1.338),.113,yellow,7);
    }
    B(x-2.101,578.092,3.477,x+2.154,580.79,3.648,iron);
    B(x-.637,578.437,3.435,x+.612,578.672,3.479,lit);
  }
}
export function loretto(){
  B(-443.017,507.316,.051,-434.409,563.871,.14,apron);
  fence(-434.82,514.473,20,Y);
  for(const y of [515.46,537.362,552.03]){
    B(-439.162,y,.146,-437.732,y+2.013,1.412,green);
    B(-439.277,y-.076,1.398,-437.62,y+2.093,1.559,lead);
    for(const t of [y+.13,y+1.893])B(-439.202,t,.17,-437.614,t+.073,1.308,iron);
    B(-439.269,y+.467,.619,-439.151,y+1.592,1.127,white);
  }
  for(const y of [492.21,530.82,577.672])mast(-441.179,y);
  // Lennox is shared by the Bathurst roadbed and the surveyed section
  // from Lippincott to Borden. Keep the private access inside its lot.
}

// OSM 25544056. Two parking courts on opposite sides of the lane.
export function markham(){
  // The north return through London now reaches the end of the city
  // cut. Continue the same backing on the adjoining private parcels,
  // cut by the survey, and keep the narrow planted frontages.
  const ground=mat(0x8a8378,.0214),greenery=mat(0x74834d,.0217);
  for(let a=-711;a< -510;a+=22)for(let b=757;b<813;b+=24)
    cutSlab(a,b,-.087,Math.min(a+22,-510),Math.min(b+24,813),.053,ground);
  // City 2025 orthophoto. Private yards south of Eleanor Ross Lane,
  // both Markham verges and the rear gardens before London Street.
  for(const [l,b,r,t] of [
    [-653.65,662.82,-644.87,677.05],[-605.81,665.63,-603.72,676.2],
    [-547.89,680.34,-545.35,690],[-603.91,756.88,-602.44,783],
    [-590.35,722,-588.68,752],[-590.47,760,-587.54,787],
    [-587.54,763.81,-574.6,765.83],[-587.54,776.84,-575,779.13],
    [-661.39,700.05,-657.06,705.6],
  ])cutSlab(l,b,.053,r,t,.151,greenery);
  policeCourts({mast,fence,charger,cars,apron,greenery});
  B(-590.656,680.31,.076,-547.92,701.524,.145,paving);
  quad(v(-595.14,698.181,.133),v(-590.656,698.181,.145),
       v(-590.656,700.516,.145),v(-595.14,700.516,.133),ash);
  B(-586.721,683.612,.139,-582.174,698.259,.157,ash);
  B(-586.988,703.757,.072,-577.801,718.279,.146,mat(0x7d874a,.0214));
  B(-591.512,711.322,.136,-577.317,712.782,.157,ash);
  for(const y of [685.19,691.448,697.214]){
    rod(v(-584.47,y,.154),v(-584.47,y,.279),.163,zinc,7);
    rod(v(-584.47,y,.272),v(-584.47,y,1.012),.081,iron,6);
    rod(v(-584.47,y,.876),v(-584.47,y,.922),.084,yellow,6);
  }
}
// Natural grass, OSM 992480166. Pitch markings are inferred. We keep
// both end lines, the shallow goals, gates and perimeter netting.
export function field(){
  const grass=mat(0x778653,.0214),stripe=mat(0x74824e,.0214),line=mat(0xced0ac,.0212);
  const cx=36.024,cy=501.164,z=.166;
  B(3.588,448.74,.076,63.676,551.421,.15,grass);
  B(2.64,454.124,.054,7.131,549.871,.158,paving);
  // One surface through the mews. The Bloor approach begins at 502.82.
  quad(v(64.627,449.771,.156),v(68.251,449.771,.156),
       v(67.01,502.82,.133),v(63.37,502.82,.133),apron);
  B(6.45,548.43,.144,61.52,550.765,.163,grass);
  for(let i=0;i<9;i++)B(9.72,453.47+i*10.49,.142,62.68,458.717+i*10.49,.159,stripe);
  function mark(x,y,r,t){
    B(x,y,.161,r,t,.171,line);
  }
  function lineArc(x,y,r,count,start,end){
    const p=(i,k)=>v(x+k*Math.cos(start+(end-start)*i/count),y+k*Math.sin(start+(end-start)*i/count),z+.005);
    for(let i=0;i<count;i++)quad(p(i,r),p(i,r+.101),p(i+1,r+.101),p(i+1,r),line);
  }
  mark(cx-24.58,cy-.047,cx+24.58,cy+.047);
  lineArc(cx,cy,8.91,48,0,2*Math.PI);
  B(cx-.111,cy-.111,.157,cx+.111,cy+.111,.174,line);
  for(const s of [-1,1]){
    const end=cy+45.895*s,back=end+s*1.826;
    mark(cx-24.58,end-.055,cx+24.58,end+.055);
    mark(cx+24.58*s-.049,cy-45.895,cx+24.58*s+.049,cy+45.895);
    for(const [r,d] of [[17.17,15.432],[8.92,5.475]]){
      const target=end-d*s;
      mark(cx-r,target-.054,cx+r,target+.046);
      for(const a of [cx-r,cx+r])mark(a-.054,Math.min(end,target),a+.054,Math.max(end,target));
    }
    const pen=end-10.961*s;
    mark(cx-.094,pen-.094,cx+.094,pen+.094);
    lineArc(cx,pen,8.886,20,-s*Math.PI/2-.997,-s*Math.PI/2+.997);
    for(const x of [cx-3.66,cx+3.66]){
      rod(v(x,end,.153),v(x,end,2.611),.059,white,9);
      rod(v(x,back,.195),v(x,end,2.602),.043,zinc,7);
      rod(v(x,back,.193),v(x,end,.193),.041,zinc,7);
      for(let k=1;k<16;k++)rod(v(x,back,.182),v(x,end,.168+.152*k),.008,worn,3);
      block(x-.079,Math.min(end,back),x+.079,Math.max(end,back));
    }
    rod(v(cx-3.66,end,2.61),v(cx+3.66,end,2.61),.059,white,9);
    for(let i=0;i<=40;i++){
      const x=cx-3.664+i*.1832;
      rod(v(x,end,2.605),v(x,back,.19),.007,worn,3);
    }
    for(let k=0;k<17;k++){
      const a=end+s*1.827*k/16,h=2.601-k*.151;
      rod(v(cx-3.664,a,h),v(cx+3.664,a,h),.007,worn,3);
    }
  }
  fence(9.861,450.759,45,Y);fence(62.06,451.472,46,Y);fence(9.902,450.713,24,X);
  block(9.75,450.666,9.964,548.42);block(61.953,451.42,62.193,551.286);
  block(9.965,450.602,62.124,450.832);block(8.178,551.306,58.181,551.527);
}

// 2024 8 cm orthophoto. The narrow slot between 378 and 380 opens
// onto a shared parking apron and a stand of trees, not a blind street.
export function walmerApron(){
  B(-85.39,662.493,.095,-47.115,671.323,.154,apron);
  B(-82.823,640.308,.084,-80.241,662.581,.148,paving);
  B(-79.682,671.191,.107,-65.349,686.205,.151,apron);
  B(-82.818,657.31,.105,-80.247,662.09,.152,apron);
  for(const x of [-82.703,-80.385]){
    B(x-.097,643.783,.146,x+.092,660.443,.183,ash);
    for(const y of [649.549,654.013,658.741]){
      B(x-.096,y,.176,x+.089,y+.343,.187,lead);
      for(let j=0;j<6;j++)B(x-.083,y+.053*j,.185,x+.08,y+.012+.053*j,.194,iron);
    }
  }
  row(-76.712,665.041,9,-1,[0,5,8],2.554);
  // Maintain a pedestrian link to both the east driveway and north yard.
  fence(-85.183,669.549,4,X);
  block(-85.23,669.501,-76.448,669.606);
  B(-86.028,669.673,.097,-79.798,684.001,.169,mat(0x6b754e,.0212));
  for(const x of [-84.227,-78.17]){
    B(x-.559,667.913,.159,x+.562,668.913,1.233,green);
    B(x-.618,667.846,1.214,x+.627,668.966,1.381,ink);
    B(x-.272,667.896,.714,x+.267,667.921,.917,white);
    for(const y of [667.93,668.811])rod(v(x-.443,y,.248),v(x+.412,y,.248),.133,lead,8);
    block(x-.599,667.88,x+.599,668.954);
  }
}
