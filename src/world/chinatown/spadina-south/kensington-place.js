// 2025 Toronto Kensington Market HCD, vol. 2 pp. 98, 125–126. Keep
// paired entries along the narrow row, the separate end gable and
// projecting bays, with a shared roof over 5–7 and a shorter one on 8.
// Heights below eaves, rear joinery, interiors and fences are inferred.
import {group,block} from '../../../engine/geometry/context.js';
import {east,north} from '../../../simulation/spadina-origin.js';
import {v,B,quad,section,panel,roofPanel,iron,tin,cream,slate,zinc,glass,daylight,pole,rod,oak} from './kit.js';
import {chamber,paint,brass} from './joinery.js';
import {warm,green,clay,stucco,night} from './market-row-detail.js';
import {trunkBounds} from './court-trees.js';
import {fitzroy,terrace,placeTrees} from './kensington-place-plan.js';
const roof=paint(0x58504d,.141),brick=paint(0x994630,.0215),pine=paint(0x5d6e4b,.0218),
  lime=paint(0xb1bb65,.0218),blue=paint(0x556985,.23),bone=paint(0xe2d9c1,.0218),
  sand=paint(0xb7a991,.0214),earth=paint(0x634431,.0217),scarlet=paint(0xb8473d,.0218),
  aqua=paint(0x5b908d,.0218),charcoal=paint(0x373531,.0218),sod=paint(0x627345,.0217);
const point=(x,y,z=0)=>v(x-east,y-north,z);
const patch=(x,y,r,t,h,m)=>roofPanel(x-east,r-east,y-north,t-north,h,m);
const sill=(x,y,z,r,t,h,m)=>B(x-east,y-north,z,r-east,t-north,h,m);

function sash(l,r,z,t,b,h,m,c,n,fit){
  panel(l,r,0,z,b,m);panel(l,r,0,h,t,m);
  chamber(l,r,b,h,0,1.63,oak,fit===1?sand:night,stucco,bone);
  panel(l,r,.132,b,h,glass);
  for(let i=0;i<=n;i++){
    const x=l+.03+(r-l-.06)*i/n;
    B(x-.031,.038,b,x+.031,.178,h,c);
  }
  for(const a of [b+.038,b+(h-b)*(fit===1?.634:.468),h-.046])
    B(l,.034,a-.032,r,.181,a+.034,c);
  B(l-.063,-.104,b-.092,r+.063,.087,b,tin);
  if(fit===1){
    for(const x of [l+.004,r-.178])B(x,.288,b+.01,x+.172,.35,h,bone);
    B(l+.079,.598,h-.032,r-.112,.938,h+.01,daylight);
  }else if(fit===2){
    for(let i=0;i<4;i++)B(l+.014,.252,h-.094-i*.103,r-.014,.27,h-.014-i*.103,cream);
    B(l+.068,.582,b,r-.111,.974,b+.138,oak);
  }else{
    B(l+.024,.669,h-.083,l+.382,.981,h+.011,daylight);
    B(r-.273,.49,b,r-.072,.903,h-.139,oak);
    for(const t of [.256,.594,.991])B(r-.458,.463,b+t,r-.221,.88,b+t+.049,oak);
  }
}
function leaf(l,r,h,m,c,b=.288){
  panel(l,r,0,0,b,m);panel(l,r,0,2.641,h,m);
  chamber(l,r,b,2.641,0,2.149,slate,night,stucco,cream);
  panel(l,r,.162,b,2.641,glass);
  B(l,.063,b,r,.173,b+.934,c);
  for(const x of [l,r-.081])B(x,.032,b,x+.081,.181,2.647,c);
  for(const z of [b+.902,2.259,2.567])B(l,.017,z,r,.188,z+.077,c);
  B(l+.123,.021,b+.117,r-.121,.064,b+.762,c===cream?bone:charcoal);
  pole(r-.124,-.047,b+.861,b+1.104,.023,brass,6);
  for(const z of [b+.896,b+1.076])rod(v(r-.124,-.055,z),v(r-.124,.106,z),.016,brass,5);
  B(l+.033,1.736,b,r-.237,1.873,2.408,oak);
  B(l+.129,1.098,2.593,r-.169,1.39,2.654,daylight);
}
function awning(l,r,d,h,skin,c){
  const a=v(l,-d,h),b=v(r,-d,h),u=v(l,.037,h+.317),t=v(r,.037,h+.317);
  quad(a,b,t,u,skin);quad(u,t,b,a,slate);
  B(l,-d-.017,h-.113,r,-d+.072,h+.019,c);
  for(const x of [l+.101,r-.113]){
    B(x-.047,-d+.014,.112,x+.046,-d+.103,h-.025,c);
    rod(v(x,-d+.039,h-.474),v(x,-d+.493,h+.18),.036,c,5);
  }
}
const skins=[brick,scarlet,lime,bone,sand,stucco,cream,brick,clay,warm,aqua,brick,scarlet,sand];
const rails=[iron,cream,green,iron,blue,bone,cream,charcoal,iron,green,tin,scarlet,iron,cream];
function paired(l,r,i){
  const m=skins[i],c=rails[i],j=i%2;
  const dl=j?l+.18:r-1.203,dr=dl+1.014,centre=(l+r)*.5;
  const wl=j?dr+.271:l+.319,wr=j?r-.276:dl-.294;
  const bay=(a,b)=>{
    panel(a,wl,0,0,3.108,m);sash(wl,wr,0,3.108,.919,2.438,m,c,i===4||i===8?2:1,i%3);
    panel(wr,b,0,0,3.108,m);
  };
  if(j){panel(l,dl,0,0,3.108,m);bay(dr,r);}
  else {bay(l,dl);panel(dr,r,0,0,3.108,m);}
  leaf(dl,dr,3.108,m,c);
  panel(l,centre-.566,0,3.108,5.932,m);
  sash(centre-.566,centre+.566,3.108,5.932,3.709,5.384,m,i===0?cream:c,1,(i+1)%3);
  panel(centre+.566,r,0,3.108,5.932,m);
  const d=[1.42,1.43,1.58,1.83,1.747,1.529,1.481,1.245,1.377,1.398,1.64,1.677,1.789,1.358][i];
  B(l+.015,-d-.061,.048,r-.018,.038,.288,i===1?brick:sand);
  B(dl-.099,-d-.297,.037,dr+.086,-d-.057,.168,slate);
  awning(l+.007,r-.01,d,2.703,i<4?slate:i===4?blue:i===9||i===11?scarlet:zinc,c);
  if([1,2,3,5,7,8,11].includes(i)){
    const a=wl-.127,b=wr+.126;
    for(const z of [.324,1.093])B(a,-d+.071,z,b,-d+.142,z+.061,i===5?aqua:c);
    for(let x=a+.073;x<b-.024;x+=.157)B(x,-d+.089,.33,x+.027,-d+.12,1.134,c);
  }
  if([0,4,6,7,10,12].includes(i)){
    const x=wl+.107;
    for(const u of [x+.039,x+.839])B(u,-.909,.287,u+.042,-.569,.651,iron);
    B(x,-.939,.618,x+.947,-.553,.704,oak);
    B(x,-.602,.7,x+.947,-.541,.963,c);
  }
}
function pitched(x1,x2,y1,y2,z,h,m,mat){
  const along=x2-x1>y2-y1;
  const p=(u,t,a)=>along?point(x1+(x2-x1)*u,y1+(y2-y1)*t,a):point(x2-(x2-x1)*t,y1+(y2-y1)*u,a);
  const a=p(0,0,z),b=p(1,0,z),c=p(0,1,z),d=p(1,1,z),u=p(0,.5,h),t=p(1,.5,h);
  quad(a,b,t,u,mat);quad(u,t,d,c,mat);
  quad(a,u,c,c,m);quad(b,d,t,t,m);
  rod(u,t,.078,mat,6);
}
function back(w,m,h,i){
  if(w<3.3){panel(0,w,0,0,h,m);return;}
  const n=Math.ceil(w/4.9);
  for(let j=0;j<n;j++){
    const a=w*j/n,b=w*(j+1)/n,x=(a+b)*.5;
    panel(a,x-.532,0,0,h,m);panel(x+.532,b,0,0,h,m);
    if(j===1||i===7)leaf(x-.532,x+.532,2.988,m,green,.174);
    else sash(x-.532,x+.532,0,2.988,.946,2.419,m,tin,2,j%3);
    sash(x-.532,x+.532,2.988,h,3.569,Math.min(h-.262,4.859),m,cream,1,(j+i)%3);
  }
}
function row(){
  // End bays span the measured narrow steps at the porch wall.
  const cuts=[-839.486,-835.741,-832.02,-828.183,-824.496,-820.919,-817.296,-813.628,
    -809.864,-806.297,-802.428,-798.811,-795.321,-791.722,-787.93];
  const front=[15,15,19,19,19,21,23,23,23,1,3,3,3,5].map(i=>terrace[i][0]);
  // Extend the short survey returns under the common eaves to avoid
  // projecting a door halfway across the side of a neighbouring stair.
  for(let i=0;i<14;i++){
    section(point(front[i],cuts[i]),point(front[i],cuts[i+1]),w=>paired(0,w,i));
    if(i && front[i]!==front[i-1])section(point(front[i-1],cuts[i]),point(front[i],cuts[i]),w=>panel(0,w,0,0,5.932,clay));
  }
  // Flashing under the long eave follows the various setback lines.
  for(let i=0;i<14;i++)roofPanel(front[i]-.012-east,-50.359-east,cuts[i+1]-north,cuts[i]-north,5.932,slate);
  const rear=terrace.slice(6,16);
  rear[0]=[front[13],cuts[14]];
  rear[rear.length-1]=[front[0],cuts[0]];
  for(let i=1;i<rear.length;i++)section(point(...rear[i-1]),point(...rear[i]),w=>back(w,i===8?brick:clay,5.932,i+4));
  // Shared ridge. The western sheds under the trees step out at 22.
  pitched(-63.04,-50.359,-839.487,-787.917,5.932,7.41,clay,roof);
  sill(-65.124,-802.314,5.914,-62.879,-799.418,6.006,zinc);
}
// First-floor bay in the local wall frame. The centre sash and both
// cut-back cheeks are glazed separately under the canted metal cap.
function canted(l,r,d,m,c,z){
  const pts=[[l,0],[l+.437,-d],[r-.437,-d],[r,0]];
  for(let i=1;i<4;i++){
    const a=pts[i-1],b=pts[i],front=i===2;
    section(v(...a),v(...b),w=>{
      panel(0,.095,0,0,z,m);panel(w-.095,w,0,0,z,m);
      const j=front?.934:1.008;
      panel(.095,w-.095,0,0,j,m);panel(.095,w-.095,0,2.614,z,m);
      panel(.095,w-.095,.027,j,2.614,glass);
      for(const x of [.079,w-.128])B(x,-.056,j,x+.051,.107,2.622,c);
      for(const u of [j,2.215,2.586])B(.045,-.066,u-.023,w-.045,.09,u+.032,c);
      if(front){
        const n=w>1.83?3:2;
        for(let k=1;k<n;k++)B(w*k/n-.028,-.055,j,w*k/n+.028,.067,2.619,c);
      }
      B(-.019,-.072,z-.066,w+.017,.114,z+.046,c);
    });
  }
  chamber(l,r,.902,z,0,1.449,oak,night,sand,bone);
  for(const x of [l+.083,r-.336])B(x,.376,.906,x+.251,.476,z,cream);
  B(l+.295,.601,.893,r-.206,1.284,1.248,oak);
  B(l+.333,.652,1.222,r-.294,1.34,1.316,green);
  B(l+.511,.91,z-.063,r-.592,1.293,z+.011,daylight);
  const cap=pts.map(p=>v(...p,z+.022));
  quad(...cap,slate);
  const floor=pts.map(p=>v(...p,.914));
  quad(...floor,oak);quad(...pts.map(p=>v(...p,z-.032)).reverse(),bone);
}
function fitzHome(a,b,i) {
  const m=[sand,bone,stucco,cream][i],c=[green,blue,cream,iron][i];
  const end=i===3, left=i===1, mid=(a+b)/2;
  const d=left?a+.247:b-1.428,l=left?d+1.336:a+.241,r=left?b-.218:d-.274;
  const threshold=end?.675:.347;
  if(left){panel(a,d,0,0,3.046,m);panel(d+1.133,l,0,0,3.046,m);panel(r,b,0,0,3.046,m);}
  else {panel(a,l,0,0,3.046,m);panel(r,d,0,0,3.046,m);panel(d+1.133,b,0,0,3.046,m);}
  leaf(d,d+1.133,3.046,m,c,threshold);
  canted(l,r,end?.628:i===1?.721:.567,m,c,2.848);
  panel(l,r,0,2.846,3.046,m);
  const count=end?3:1;
  for(let k=0;k<count;k++)B(d-.112,-.328*(count-k),.109,d+1.231,-.328*(count-1-k)+.011,.121+(threshold-.121)*(k+1)/count,slate);
  if(end){
    for(const x of [d-.058,d+1.212]){
      for(const [y,z]of [[-.931,.239],[-.197,.59]])pole(x,y,z,z+.843,.024,iron,6);
      rod(v(x,-1.001,1.061),v(x,-.148,1.484),.035,iron,6);
    }
  }
  for(const x of [a,mid]){
    const u=x+(b-a)*.25;
    panel(x,u-.497,0,3.046,5.385,m);
    sash(u-.497,u+.497,3.046,5.385,3.626,4.989,m,c,1,end?1:i%3);
    panel(u+.497,x+(b-a)*.5,0,3.046,5.385,m);
    if(end)for(const p of [u-.871,u+.522]){
      B(p,-.061,3.507,p+.33,.014,5.074,iron);
      for(let k=0;k<10;k++)B(p+.025,-.093,3.573+.139*k,p+.302,-.059,3.599+.139*k,slate);
    }
  }
}
function gableEnd(){
  // 2 Kensington Place. First-floor angled bay measured separately
  // from the main timber wall. Two unequal openings below the peak.
  section(point(...fitzroy[20]),point(-52.294,-840.119),w=>{
    const m=paint(0xab9979,.0218),l=.309,r=3.842;
    panel(0,l,0,0,2.981,m);
    canted(l,r,1.309,m,charcoal,2.842);
    panel(l,r,0,2.841,2.981,m);
    panel(r,4.646,0,0,2.981,m);leaf(4.646,5.834,2.981,m,iron,.312);
    panel(5.834,w,0,0,2.981,m);
    panel(0,2.332,0,2.981,4.881,m);
    sash(2.332,3.281,2.981,4.881,3.098,4.651,m,brick,1,2);
    panel(3.281,3.844,0,2.981,4.881,m);
    sash(3.844,4.443,2.981,4.881,3.582,4.351,m,cream,1,0);
    panel(4.443,w,0,2.981,4.881,m);
    for(const [a,b]of [[.058,2.279],[4.517,w-.046]])for(let i=0;i<13;i++)
      B(a,-.02,3.027+i*.139,b,.013,3.041+i*.139,sand);
    awning(.074,w-.039,1.994,2.639,roof,green);
    B(4.452,-1.042,.056,6.006,.011,.318,oak);
    B(.482,-1.881,.115,1.132,-1.427,.928,green);
    B(.411,-1.922,.865,1.176,-1.396,.988,charcoal);
    B(5.989,-1.673,.113,6.422,-.737,.691,oak);
  });
}
function fitzroyLane(cap){
  const local=fitzroy.map(([x,y])=>[x-east,y-north]);
  cap(local.filter((_,i)=>i<21||i>23),4.881,roof);
  const base=point(...fitzroy[3]),end=point(...fitzroy[4]);
  section(base,end,w=>{
    const cuts=[0,4.729,9.739,14.874,w];
    for(let i=0;i<4;i++)fitzHome(cuts[i],cuts[i+1],i);
    B(0,-.138,5.267,w,.049,5.391,slate);
  });
  for(let i=0;i<fitzroy.length;i++){
    if(i===3||i>=20&&i<=23)continue;
    const a=v(...local[i]),b=v(...local[(i+1)%local.length]);
    section(a,b,w=>{
      if(i===1){
        panel(0,1.187,0,0,2.982,clay);leaf(1.187,2.239,2.982,clay,iron,.181);
        panel(2.239,3.739,0,0,2.982,clay);sash(3.739,6.412,0,2.982,.993,2.451,clay,cream,3,1);
        panel(6.412,w,0,0,2.982,clay);panel(0,w,0,2.982,4.881,clay);
        return;
      }
      if(i===4||i===2)panel(0,w,0,4.881,5.385,clay);
      if(w<4.332||i===17||i===26)panel(0,w,0,0,4.881,clay);
      else back(w,clay,4.881,i);
    });
  }
  gableEnd();
  // Independent gables above the surveyed footprint. 8 is set off
  // from the first three houses by the change in roof pitch and colour.
  // Back of the pitched roof meets the lower returns. Seal the two
  // independent knee walls beneath their respective eaves.
  sill(-65.117,-855.502,4.864,-50.196,-855.414,5.399,warm);
  sill(-50.249,-857.565,4.847,-45.016,-857.423,5.397,sand);
  sill(-50.264,-862.619,4.878,-50.14,-855.431,5.39,clay);
  sill(-65.099,-860.435,4.872,-65.012,-855.421,5.394,clay);
  pitched(-65.101,-50.222,-862.754,-855.427,5.385,6.71,clay,roof);
  pitched(-50.226,-45.002,-862.622,-857.419,5.385,6.287,sand,slate);
  pitched(-65.898,-52.226,-846.989,-840.146,4.881,6.786,sand,roof);
}
function yards(){
  // Rear courts stop at the edge of the existing Wales paving.
  patch(-74.973,-862.957,-43.982,-787.855,.093,sand);
  patch(-74.973,-834.962,-62.812,-787.861,.102,earth);
  patch(-74.973,-825.591,-63.771,-816.388,.109,sod);
  patch(-74.973,-813.337,-65.884,-804.067,.111,sod);
  patch(-74.973,-808.62,-65.987,-807.427,.115,sand);
  for(const [y,a,b,h,m] of [
    [-795.813,-74.933,-62.748,1.706,oak],[-799.377,-74.926,-65.056,1.485,pine],
    [-803.523,-74.926,-62.887,1.626,green],[-810.855,-74.926,-62.767,1.498,pine],
    [-814.813,-74.926,-62.88,1.803,oak],[-822.464,-74.926,-62.923,1.64,pine],
    [-826.61,-74.926,-62.842,1.721,charcoal],[-830.054,-74.926,-62.851,1.533,oak]]){
    const boards=Math.ceil((b-a)/2.1);
    for(let k=0;k<=boards;k++){
      const x=a+(b-a)*k/boards;
      sill(x-.043,y-.054,.074,x+.044,y+.054,h+.11,charcoal);
    }
    sill(a,y-.029,.122,b,y+.027,h,m);
    for(let z=.173;z<h;z+=.165)sill(a,y-.039,z,b,y+.037,z+.027,charcoal);
  }
  // Service lanes 20038386 / 20038377 (Kensington Place),
  // 20038382 (link to Kensington Avenue) and 20033328 (Fitzroy).
  const asphalt=paint(0x726a60,.0213);
  patch(-49.659,-847.605,-42.86,-787.87,.104,asphalt);
  patch(-42.86,-808.417,-15.041,-806.236,.104,asphalt);
  patch(-65.901,-866.563,-15.032,-863.101,.097,asphalt);
  patch(-43.995,-847.628,-33.201,-841.492,.091,sod);
  patch(-74.973,-802.292,-65.273,-787.865,.107,slate);
  // The north yard is separated from the alley by a timber screen.
  sill(-74.962,-834.866,.064,-74.901,-804.693,1.498,oak);
  for(const y of [-834.773,-830.054,-826.61,-822.464,-818.604,-814.813,-810.855,-807.362,-804.803])
    sill(-75.008,y-.075,.055,-74.821,y+.075,1.591,pine);
  for(const [x,y,h,f,k] of placeTrees){
    const s=f*.54;
    patch(x-s,y-s,x+s,y+s,h,earth);
    const left=x-east,base=y-north;
    for(const bb of trunkBounds([left,base,h,f,k]))block(...bb);
  }
}
export function kensingtonPlace(cap){
  group('肯辛顿巷与菲茨罗伊台后院 · Kensington Place and Fitzroy Terrace lanes');
  yards();
  group('肯辛顿巷联排住宅 · 4–30 Kensington Place / 140125');
  row();
  group('菲茨罗伊台与肯辛顿巷转角 · 4–8 Fitzroy Terrace and 2 Kensington Place / 140614');
  fitzroyLane(cap);
}
