import {westApproaches} from '../../spadina/west-approaches.js';
import {bellevue} from './bellevue.js';
import {augustaGround} from "./augusta-ground.js";
import {augustaCorners} from "./augusta-corners.js";
import {nassauEnd} from './nassau-end.js';
// End views of the cross streets. Ground windows follow the individual
// surveyed front breaks. Shop uses, paint and partitioning are inferred.
import {marketEdges,faces,edgeDoor,shopDisplay} from './market-ends-plan.js';
import {service,vida,parcels} from './baldwin-west-cases.js';
import {B,group,v,glass,under,side,quad,pipe,rod,roofPlate,perimeter,panel,ledge,door,display,
  line,sash,wall,paint,cream,ash,iron,limestone,tar,lead,zinc,maple,brass,
  glow} from './market-joinery.js';

const row={
  // Skin, trim, top of ground floor, upper-light stations.
  140517:[wall.brown,paint.bottle,3.435,{5:[[0,2.348,'a'],[2.348,4.047,'w'],[4.047,8.526,'t'],
    [8.526,11.5,'w'],[11.5,13.922,'a'],[13.922,16.946,'t'],[16.946,18.733,'w'],
    [18.733,21.57,'w'],[21.57,24.035,'w'],[24.035,28.441,'t'],[28.441,30.684,'a'],[30.684,0,'a']]}],
  140608:[wall.cream,paint.wine,3.702,{26:[[0,1.878,'a'],[1.878,0,'t']],29:[[0,3.188,'w'],[3.188,0,'w']]}],
  140280:[wall.ox,cream,3.184,{2:'a',4:'tt',6:'w'}],
  140301:[wall.rose,paint.spruce,3.092,{0:'w',4:'aa',6:'w'}],
  140278:[wall.honey,iron,3.262,{0:'tt',10:'a',12:'o'}],
  140126:[wall.brick,paint.ivory,3.493,{13:'twwt',15:'wa',17:'w',19:'ta',21:'w',23:'ww'}],
  140127:[wall.sand,paint.indigo,3.106,{3:'ta',5:'w',7:'www',10:'o',12:'aw',14:'wtt',16:'ww'}],
  140468:[wall.rust,cream,3.375,{52:'aw',54:'twwa',55:'ata',57:'wwtt',59:'w',61:'awwa'}],
};
function streetFace(id,i,w,h){
  const [m,frame,top,upper]=row[id], openings=faces[id][i];
  if(!openings){
    panel(0,w,0,-.04,h,m);
    if(w>2.15)ledge(0,w,.069,h-.154,.172,lead);
    if(id===140517&&[0,2,3,4,21].includes(i))laneWall(i,w,h);
    else if(w>4.1){
      B(.018,-.019,.046,w-.018,.023,.378,limestone);
      pipe(.233,-.027,.158,h,.046,zinc,6);
    }
    return;
  }
  const cafe=id===140517||id===140608;
  const floor=cafe?top-.603:top;
  for(const [l,b,k] of openings){
    const r=b||w;
    const finish=id===140517?(l>28?paint.wine:l>24?paint.ink:l>14?paint.spruce:l>8?paint.sky:frame):frame;
    if(edgeDoor(k)){
      door({a:l,b:r,d:.082,no:String(k)},cafe?floor:2.562,finish,!cafe);
      if(!cafe){
        panel(l,r,0,2.556,top,m);
        B(l-.085,-.187,2.636,r+.091,.026,2.763,limestone);
        B(l-.132,-.211,2.761,r+.123,.029,2.806,lead);
        if(r-l>1.428){
          B(l+.089,-.484,2.577,r-.069,.039,2.632,finish);
          for(const x of [l+.121,r-.117])rod(v(x,-.427,2.626),v(x,-.016,2.977),.015,iron,6);
        }
      }
    }else if(shopDisplay(k)){
      display(l,r,k==='booth'?.216:k==='dress'?.294:.461,floor,finish,k,k==='cheese'||k==='jars'?2:3,2.961);
      if(k==='cuts'||k==='bread'){
        B(l+.107,1.849,.465,r-.113,2.667,1.292,maple);
        B(l+.086,1.792,1.291,r-.099,2.69,1.361,limestone);
        for(const x of [l+.666,r-.707]){
          pipe(x,1.68,2.231,floor,.019,brass,6);
          rod(v(x,1.684,2.346),v(x,1.684,2.137),.073,finish,9,.213);
          pipe(x,1.684,2.121,2.154,.172,glow,9);
        }
      }
    }else sash(l,r,0,floor,m,k,finish,limestone,true);
    if(cafe){
      B(l,-.108,floor-.002,r,.027,top,finish);
      if(edgeDoor(k))line(String(k),(l+r)*.5,-.119,top-.262,.731,.199,cream,2);
      if(k==='bread'||k==='cuts'||k==='jars'){
        const out=k==='jars'?-.527:-.756;
        quad(v(l,out,top-.393),v(r,out,top-.393),v(r,-.109,top-.034),v(l,-.109,top-.034),finish);
        B(l,out-.014,top-.47,r,out+.032,top-.381,finish);
        for(const x of [l+.113,r-.112])rod(v(x,-.066,top-.494),v(x,out,top-.424),.016,iron,5);
      }
    }
  }
  const band=upper[i];
  if(Array.isArray(band)){
    for(const [l,r,kind] of band)sash(l,r||w,top,h,m,kind,frame,limestone);
  }else for(let j=0;j<band.length;j++)sash(j*w/band.length,(j+1)*w/band.length,top,h,m,band[j],frame,limestone);
  ledge(0,w,.088,top-.047,.123,cream);
  ledge(0,w,.15,h-.143,.188,lead);
  ledge(0,w,.079,h-.286,.086,frame);
}
// The west wall of No. 198 overlooks Littlehayes Lane, unlike the
// adjoining party wall at No. 193½. Retain the original windowless
// masonry. Downpipes, intake grilles and enclosure are interpretations.
function laneWall(i,w,h){
  const metal=i===21?zinc:lead;
  const end=i===21?w-.684:w-.451;
  B(.041,-.042,.123,w-.042,.013,.294,limestone);
  B(.016,-.081,h-.226,w-.016,.018,h-.123,metal);
  if(w<3)return;
  for(const z of [1.085,2.797,h-.465])B(end-.087,-.156,z,end+.092,.017,z+.048,lead);
  pipe(end,-.094,.414,h-.117,.062,metal,7);
  rod(v(end,-.094,.461),v(end,-.288,.206),.063,metal,7);
  B(end-.107,-.397,.108,end+.105,-.156,.174,limestone);
  if(i===21){
    for(const u of [1.431,5.434,8.518]){
      B(u-.412,-.107,2.188,u+.427,.022,2.904,lead);
      B(u-.352,-.126,2.232,u+.369,-.06,2.851,iron);
      for(let j=0;j<7;j++)B(u-.326,-.156,2.261+.082*j,u+.352,-.099,2.294+.082*j,zinc);
      B(u-.468,-.29,2.881,u+.473,.027,2.951,metal);
    }
  }else if(i===2){
    B(.711,-.242,.602,1.838,.013,1.948,zinc);
    for(let j=0;j<3;j++){
      const u=.913+j*.352;
      B(u-.148,-.27,.654,u+.151,-.224,1.896,lead);
      B(u-.091,-.29,1.57,u+.077,-.262,1.683,cream);
      pipe(u,-.113,.126,.638,.022,iron,6);
      pipe(u,-.132,1.926,3.39,.024,zinc,7);
    }
    B(.787,-.151,3.377,1.768,.017,3.438,iron);
  }
}
// City centreline 20079243. Only the segment along OID 140517 is drawn.
// The sidewalk remains continuous at the apron. This back lane is beyond
// the walk boundary, with no new navigation, signage or building lots.
function littlehayes(){
  const start=-705.712,end=-679.082;
  const at=(y,offset,z)=>v(-70.168+(y+711.2237)*.1588/46.6556+offset,y,z);
  const strip=(a,b,l,r,z,m)=>quad(at(a,l,z),at(a,r,z),at(b,r,z),at(b,l,z),m);
  strip(start,end,-1.95,1.91,.129,ash);
  strip(start,end,1.91,2.382,.133,limestone);
  for(const u of [-1.894,1.775])strip(start,end,u,u+.104,.136,zinc);
  strip(start,end,-.068,.063,.13,lead);
  for(let y=start+.763;y<end-.162;y+=1.991)
    strip(y,y+.021,-1.925,2.285,.139,lead);
  for(const y of [-704.21,-690.244]){
    strip(y,y+.631,-.27,.268,.141,iron);
    for(let j=0;j<7;j++)strip(y+.043+j*.082,y+.074+j*.082,-.231,.236,.146,zinc);
  }
}
function westEndRoad(x,end,y,rad,walk,tangent){
  const k=(u,v)=>y+(u-end)*tangent+v;
  const patch=(a,b,s,t,z,m)=>quad(v(a,k(a,s),z),v(b,k(b,s),z),v(b,k(b,t),z),v(a,k(a,t),z),m);
  patch(x,end,-rad,rad,.002,tar);
  for(const sign of [-1,1]){
    const l=sign===1?rad:-rad-walk;
    patch(x,end,l,l+walk,.132,ash);
    for(let u=x;u<end;u+=1.453){
      const r=Math.min(u+1.443,end);
      patch(u,r,l+.021,l+walk-.023,.143,limestone);
    }
    patch(x,end,sign*rad-.055,sign*rad+.055,.144,cream);
  }
}
// At the end of Baldwin a short T joins Augusta on centrelines
// 10948089 / 1144726 / 14674093. Match the original crown exactly
// before turning the footways. No street graph or traffic extension.
function baldwinCorner(){
  const x=-112.4238,y=-710.3953,join=-105.8,west=x-4.551,east=x+4.551;
  const h=y-(join-x)*.019605;
  const run=(a,b,dy,z)=>v(a,b+dy,z);
  const strip=(a,b,z,m)=>quad(run(east,y,a,z),run(join,h,a,z),run(join,h,b,z),run(east,y,b,z),m);
  strip(-3.09,3.09,.002,tar);
  for(const s of [-1,1]){
    const b=s<0?-5.521:3.09;
    strip(b,b+2.431,.132,ash);
    strip(b+.028,b+2.403,.143,limestone);
    strip(s*3.09-.056,s*3.09+.056,.144,cream);
  }
  const stations=[-67.617,-58.419,-50.328,-43.716,-33.2275,-24.261,-17.591,-7.856,-5.521,-3.09,3.09,5.521,9.87,18.45];
  const at=(d,q,z)=>v((d< -33.2275?-111.9439+(d+33.2275)*.002165:
    x+(Math.abs(d)<=5.521?0:d*(d<0?-.014443:-.003308)))+q,y+d,z);
  for(let i=1;i<stations.length;i++){
    const u=stations[i-1],t=stations[i];
    const lane=(p,q,z,m)=>quad(at(u,p,z),at(u,q,z),at(t,q,z),at(t,p,z),m);
    lane(-4.551,4.551,.003,tar);
    lane(u>=-58.419&&u< -33.2275?-5.641:-6.912,-4.551,.14,limestone);
    lane(-4.702,-4.519,.146,cream);
    if(t<=-5.521||u>=5.521)lane(4.551,6.936,.141,limestone);
    if(t<=-3.09||u>=3.09)lane(4.546,4.692,.147,cream);
    if(t<-5.5||u>5.5)for(let j=0;j<4;j++){
      const d=u+(t-u)*(j+.25)/4;
      for(const s of [-1,1]){
        const a=s<0?(u>=-58.419&&u< -33.2275?-5.59:-6.855):4.737;
        quad(at(d,a,.144),at(d,a+2.069,.144),at(d+.019,a+2.069,.144),at(d+.019,a,.144),lead);
      }
    }
  }
  for(const d of [-6.539,7.523]){
    const q=d<0?-1:1;
    pipe(west-.567,y+d,.137,8.161,.109,lead,9);
    pipe(east+.743,y+d,.137,8.136,.098,zinc,8);
    rod(v(west-.567,y+d,6.329),v(east+.743,y+d,6.677),.011,iron,5);
    rod(v(east+.743,y+d,7.485),v(east-1.204,y+d+q*.185,7.827),.048,zinc,7);
    B(east-1.568,y+d+q*.185-.132,7.744,east-.99,y+d+q*.185+.147,7.922,lead);
    B(east-1.543,y+d+q*.185-.118,7.712,east-1.022,y+d+q*.185+.104,7.754,glow);
  }
  for(const y0 of [-722.124,-700.237]){
    B(-116.713,y0,.003,-116.26,y0+.611,.011,iron);
    for(let i=0;i<6;i++)under(-116.682,-116.297,y0+.043+i*.088,y0+.068+i*.088,.013,zinc);
  }
}
export function marketEnds(only){
  augustaCorners(only);
  bellevue(only);
  nassauEnd(only);
  for(const [id,h,name,outline] of marketEdges){
    if(only&&id!==only)continue;
    group('市场邻里 · '+name+' / '+id);
    roofPlate(outline,h,tar);
    perimeter(outline,(w,i)=>streetFace(id,i,w,h));
    const [l,t,r,b]=[Math.min(...outline.map(q=>q[0])),Math.max(...outline.map(q=>q[1])),
      Math.max(...outline.map(q=>q[0])),Math.min(...outline.map(q=>q[1]))];
    // Foundation to a continuous verge, including beyond the edge of the
    // walkable map. Each end has a separate approach and road clearing.
    B(l,b,-.155,r,t,.086,ash);
  }
  if(only)return;
  baldwinCoveredFront();
  group('市场西缘 · Baldwin, Nassau and Oxford');
  littlehayes();
  baldwinCorner();
  augustaGround(westEndRoad);
  westEndRoad(...westApproaches[0].geometry);
  // Continue past the last covered door to the near edge of Augusta.
  // Centreline 10495017 → 10948089 at Littlehayes Lane. The approach
  // keeps its existing cross section. No change to the walkable area.
  westEndRoad(-70.168,-68.03,-711.1944662,3.09,2.431,.013673);
  westEndRoad(-105.8,-70.168,-711.2237,3.09,2.431,-.019605);
  westEndRoad(...westApproaches[1].geometry);
  // Continue around the original end station to the eastern approach
  // of Augusta. Centreline 14021242 and the 2025 orthophoto. The
  // crossfall and metred paver joints are inferred. No new walk routes.
  westEndRoad(-106.83,-69.19,-626.6965737,3.62,2.62,.015116);
  for(const [a,b,y,t,m]of [
    [-106.83,-69.19,-621.023,-596.415,ash],
    [-106.83,-51.245,-661.184,-632.894,ash],
    [-77.763,-66.299,-664.117,-653.253,tar],
    [-65.411,-53.445,-663.678,-654.868,tar],
    [-65.837,-53.096,-644.179,-633.236,paint.green],
    [-77.933,-66.871,-639.759,-633.451,paint.bottle],
    [-74.103,-72.844,-639.923,-633.127,limestone],
    [-72.531,-71.348,-639.918,-633.054,limestone],
    [-60.736,-57.971,-643.794,-632.919,limestone],
    [-79.233,-78.406,-620.889,-596.867,tar],
    [-78.267,-76.984,-620.788,-617.434,limestone],
    [-91.754,-79.827,-620.812,-617.443,limestone],
    [-67.199,-65.179,-662.877,-633.214,lead]
  ])under(a,b,y,t,m===limestone?.142:m===paint.green||m===paint.bottle?.134:m===lead?.129:m===tar?.122:.113,m);
  for(const [x,a,b]of [[-58.386,-643.053,-632.942],[-60.055,-643.146,-632.942],[-73.472,-639.521,-633.131],[-71.953,-639.485,-633.084]]){
    for(let j=0;j<7;j++){
      const v=a+j*(b-a)/7;
      B(x-.568,v,.137,x+.568,v+(b-a)/7-.024,.146,limestone);
    }
  }
  for(const [x,y]of [[-55.332,-637.321],[-62.425,-638.426],[-75.763,-636.38],[-75.817,-619.791],[-73.418,-619.876]]){
    const radius=y> -625?.517:.849;
    B(x-radius,y-.491,.114,x+radius,y+.477,.223,wall.brown);
    for(let j=-2;j<=2;j++){
      const u=x+.329*j*radius;
      rod(v(u,y,.202),v(u+.037,y+.054,.721-(j*j)*.041),radius*.254,paint.green,8,radius*.204);
    }
  }
  // The open drive west of 57 goes into the rear court, not the street.
  for(const y of [-652.836,-637.921]){
    B(-66.219,y,.123,-65.828,y+.469,.151,iron);
    for(let j=0;j<6;j++)B(-66.197,y+.033+.067*j,.146,-65.865,y+.057+.067*j,.161,zinc);
  }
  westEndRoad(...westApproaches[2].geometry);
  for(const [a,b,y,t] of [[-68,-34.267,-705.986,-702.834],[-55.17,-43.554,-718.13,-717.124],
    [-69.19,-26.563,-620.374,-615.186],[-51.245,-28.709,-642.114,-633.49],
    [-78.594,-39.212,-520.138,-514.913],[-59.293,-13.97,-540.613,-532.177]]){
    const baldwin=y< -675;
    B(a,y,-.135,b,t,.137,baldwin?limestone:paint.gray);
    if(!baldwin){
      const north=t> -532&&t< -512||t> -622&&t< -613;
      const u=north?y+.338:t-.854;
      // Leave every garden path open. Clusters are set beside the
      // individual doors and displaced from the tree pits.
      const starts=y===-620.374?[-68.41,-62.31,-56.6,-50.08,-43.21,-36.991,-29.94]:
        y===-642.114?[-50.918,-46.533,-42.309,-36.83,-32.963]:
        y===-520.138?[-77.718,-72.4,-67.939,-62.479,-54.985,-51.377,-46.877]:
        [-57.372,-53.171,-49.112,-43.994,-40.991,-36.899,-31.511,-25.132,-21.143,-16.526];
      for(const x of starts){
        B(x,u,.135,x+1.923,u+.483,.169,wall.brown);
        for(let j=0;j<6;j++){
          const X=x+.198+j*.303,Y=u+.243;
          rod(v(X,Y,.161),v(X+.029,Y,.327+.039*(j%3)),.151,j%2?paint.bottle:paint.green,6,.104);
        }
      }
    }
  }
}

// The 2025 orthophoto shows a covered frontage in the gap between
// 140608 and 140597. Address points identify the order only. No civic
// height is available for this strip, so keep it below the adjoining eaves.
function baldwinCoveredFront(){
  group('市场西缘 · 191A, 193, 193½ Baldwin St');
  const r=[[-54.512,-717.306],[-68.15,-716.936],[-68.38,-730.432],
    [-67.496,-730.451],[-67.627,-739.668],[-55.193,-739.921],[-55.107,-730.713],[-54.972,-730.712]];
  const h=4.371;
  roofPlate(r,h,tar);
  B(-68.388,-739.97,-.115,-54.388,-716.609,.129,ash);
  B(-68.151,-717.64,.113,-54.444,-716.412,.14,limestone);
  perimeter(r,(w,i)=>{
    if(i){
      panel(0,w,0,-.01,h,i===1?wall.brown:wall.grey);
      if(w>1.1)ledge(0,w,.047,h-.09,.124,lead);
      return;
    }
    const bays=[[0,3.317,paint.bottle,.201,1.483,.794,service],
      [3.317,9.838,paint.wine,8.261,9.682,.432,vida],
      [9.838,w,iron,10.016,11.214,.631,parcels]];
    for(const [l,b,m,a,c,z,stock] of bays){
      const u=a-l>2?l+.104:c,t=a-l>2?a:b-.123;
      door({a,b:c,d:.194,no:'courtyard'},2.857,m);
      B(l,0,.118,Math.min(a,u),.186,2.866,wall.rust);
      B(Math.max(c,t),0,.108,b,.186,2.866,wall.rust);
      panel(u,t,2.91,z,2.889,wall.cream);
      side(u,0,2.91,z,2.889,limestone);
      side(t,0,2.91,z,2.889,limestone,true);
      under(u,t,0,2.91,z,ash);
      under(u,t,0,2.91,2.889,cream,true);
      B(u,0,.11,t,.173,z,m);
      panel(u,t,.084,z,2.859,glass);
      const n=Math.ceil((t-u)/1.445);
      for(let j=0;j<=n;j++){
        const x=u+(t-u)*j/n;
        B(x-.027,-.022,z,x+.027,.137,2.876,m);
      }
      B(u,-.066,z-.062,t,.175,z+.019,cream);
      B(u,-.027,2.327,t,.117,2.397,m);
      stock(u,t,z);
      B(u+.083,.914,2.791,t-.096,1.013,2.89,glow);
      B(l,0,2.854,b,.211,h,wall.brown);
      B(l,-.135,2.851,b,.036,3.534,m);
      if(l===3.317){
        B(l,-.826,2.746,b,.096,2.856,lead);
        for(const k of [l+.312,b-.278])rod(v(k,-.072,3.312),v(k,-.777,2.818),.021,iron,7);
      }
    }
    ledge(0,w,.142,h-.124,.16,zinc);
    pipe(w-.123,-.056,.172,h,.048,lead,6);
  });
  B(-64.092,-727.451,h,-61.063,-725.691,4.935,zinc);
  for(const x of [-58.733,-57.918])pipe(x,-721.91,h,4.784,.193,lead,8);
}
