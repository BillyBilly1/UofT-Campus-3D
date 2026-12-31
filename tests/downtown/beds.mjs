// Both directions at the retired survey limits, using the baked campus
// obstacles and its ordinary elevation history. The scene draws the same
// transition independently. Static checks do not claim play-through QA.
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {blocked} from '../../src/simulation/campus/scene.js';
import {surface} from '../../src/simulation/campus/grade.js';
import {Controller} from '../../src/simulation/controller.js';
import {list,cityBase} from '../../src/simulation/campus/locations.js';
import {streetBlocked} from '../../src/simulation/campus/downtown/street-objects.js';
import {queenWorks} from '../../src/simulation/campus/queen-works.js';
const site=queenWorks.find(k=>k.s<0);
function fenceY(x){
 return site.walls.map(({centre:[a,b],dir:[u,v]})=>b+(x-a)*v/u);
}
import {loftPoint,toLoft} from '../../src/world/campus/downtown/west/john-loft-plan.js';
import {centreline,deck} from '../../src/world/campus/downtown/east/bridge-plan.js';
import {bankXY,retailDoors} from '../../src/world/chinatown/downtown/bank-plan.js';
import {east,north} from '../../src/simulation/spadina-origin.js';
const unpack=key=>gunzipSync(Buffer.from(readFileSync(new URL('../../data/Campus/'+key+'.js',import.meta.url),'ascii').split('"')[1],'base64'));
const w=new Controller('Campus'),sites=unpack('sites');
w.colliders(new Float32Array(sites.buffer,sites.byteOffset+4,sites.readInt32LE()*4));
for(const key of ['paths','guide'])w.install(unpack(key),+(key==='paths'));
let failed=[],tests=0;
function check(ok,msg){if(!ok)failed.push(msg);tests++}
function open(x,y,z){return !blocked(x,y,w.sim.boxes,z)}
for(const [i,s] of list.entries())if(i>=cityBase){
  const {x,y,floor}=s.pose;
  check(open(x,y,floor)&&w.jump(i)&&Math.hypot(x-w.player.p.x,y-w.player.p.y)<.26,'M'+(i+1));
}
function traverse(label,a,b,low=.11,high=low,max=.19){
  const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.072);
  for(const forward of [true,false]){
    let z=forward?low:high;
    for(let i=0;i<=n;i++){
      const t=forward?i/n:1-i/n;
      const x=a[0]+t*(b[0]-a[0]),y=a[1]+t*(b[1]-a[1]),h=surface(x,y,z);
      if(!(open(x,y,z)&&Number.isFinite(h)&&Math.abs(h-z)<max)){
        failed.push([label,forward,+x.toFixed(3),+y.toFixed(3),z,h,open(x,y,z)]);
        break;
      }
      z=h;tests++;
    }
  }
}
traverse('Soho north apron',[404.912,-1436.128],[421.871,-1436.128],.15,.216,.062);
traverse('501 Queen rails',[408.562,-1449.353],[425.577,-1449.353],.009,.105,.045);
traverse('43561 east Beverley slope',[465,-909.76],[493,-909.76],.116,.01,.005);
// The two independent stair routes share this short uncovered approach.
// It belongs to the public sidewalk outside the 20 Queen parcel.
for(let i=0;i<=6;i++){
  const x=1479.78862+i*.03589,y=-1430.55218+i*.03751;
  check(open(x,y,.139)&&Math.abs(surface(x,y,.139)-.139)<.002,['20 Queen public corner',x,y]);
}
traverse('30142910',[199.467,-980.508],[199.15,-993.813],.136,.142);
traverse('14674626',[355.887,-977.756],[355.587,-995.543],.137,.136);
traverse('14066267',[1503.518,-853.14],[1503.469,-865.933],.129,.162);
for(const [u,w,d,z,name] of retailDoors){
 const at=t=>{const [x,y]=bankXY(u,t);return [x+east,y+north]};
 traverse('475–485 '+name+' '+u,at(-1.883),at(d-.366),.145,z,.146);
}
for(const offset of [-1.21,0,1.21]){
 const a=-1453.101,b=-1424.61;
 traverse('Rudy Adlaf '+offset,[centreline(a)+offset,a],[centreline(b)+offset,b],deck(a),deck(b),.022);
}
// Sample the surveyed slope, not a horizontal strip through a tilted site.
for(let x=1516.77;x<1522.58;x+=.136){
 const [south,north]=fenceY(x);
 for(const y of [south+.03,(south+north)/2,north-.03])
  check(!open(x,y,.065),['Queen construction zone',x,y]);
 for(const y of [south-.82,north+.82])
  check(open(x,y,.065),['Queen outside hoarding',x,y]);
}
for(const y of [-1446.54,-1443.39,-1439.63]){
 check(!open(centreline(y),y,.065),'Queen hoarding must still block street level');
 check(!open(centreline(y)+2.02,y,deck(y)),'Adlaf east side');
 check(!open(centreline(y)-2.02,y,deck(y)),'Adlaf west side');
}
traverse('Trinity east',[1565.25,-1169.303],[1575.54,-1169.303],.251,.19,.079);
traverse('Trinity east curb',[1575.54,-1169.303],[1576.37,-1169.303],.19,.065,.129);
traverse('James east',[1567.2,-1302.679],[1575.83,-1302.679],.215,.19,.079);
traverse('Elizabeth at College',[1206,-457.19],[1206,-378.43],.105,.184,.052);
for(const [tag,x,y,b] of [['McCaul west',684.19,-409.31,-391.94],
 ['McCaul east',700.86,-409.14,-391.79],['University west',926.48,-409.331,-389.41],
 ['University island',946.44,-411.43,-384.19],['University east',969.31,-408.71,-388.76],
 ['Elizabeth west',1197.57,-406.21,-387.31],['Elizabeth east',1213.36,-406.04,-387.41],
 ['Bay west',1321.17,-407.81,-391.31],['Bay east',1348.56,-409.17,-393.01]])
 traverse('College '+tag,[x,y],[x,b],.181,.18,.074);
traverse('491 stair',[east+42.275,north-15.51],[east+42.275,north-18.93],.145,1.708,.169);
traverse('421 upper stair',[east+217.392,north-14.131],[east+217.392,north-19.712],.145,.915,.169);
traverse('421 exterior ramp',[east+208.85,north-16.729],[east+217.247,north-16.729],.145,.915,.028);
traverse('421 lower stair',[east+206.55,north-18.51],[east+212.497,north-18.51],.145,-1.675,.164);
// A centre handrail divides the broad flight into two separate routes.
for (const y of [-465.341,-462.645])
  traverse('700 main stair '+y,[906.828,y],[895.432,y],-1.377,1.923,.175);
check(!open(904.795,-464.123,-.873),'700 missing centre rail');
for(const x of [1205.18,1210.44]){
  check(!open(x,-1468.6014,.233),'123 Queen glazed door '+x);
  check(open(x,-1468.13,.233),'123 Queen hotel arrival '+x);
}
for(const y of [-459.996,-460.289,-459.716])
  traverse('700 connector '+y,[903.816,y],[919.514,y],-2.287,-1.377,.064);
traverse('700 connector turn',[903.839,-458.342],[903.839,-460.239],-2.287,-2.287,.043);
traverse('700 north',[885.06,-431.004],[885.06,-420.071],-2.287,1.923,.181);
traverse('700 college west',[877.387,-411.588],[877.387,-420.351],.202,1.923,.18);
traverse('700 college east',[923.76,-420.39],[917.684,-420.39],.202,1.923,.179);
// Independently observed points at the tips of the three short returns.
// These lie beyond the first or last tread, inside the swept handrail.
for(const [x,y,z] of [[911.201,-415.231,.202],[878.727,-411.591,.182],[919.9474,-421.418,1.923]]){
 check(!open(x,y,z),'rail end '+[x,y,z]);
}
traverse('700 high street',[917.684,-420.39],[889.37,-420.39],1.923,1.923,.037);
for(const x of [886.61,902.48,917.813,920.73,922.31])
  check(!open(x,-419.171,1.923)&&!open(x,-418.915,.202),'SW low canopy '+x);
check(!open(922.017,-425.63,.202),'700 below fascia');
for(const [x,y] of [[921.301,-410.535],[929.279,-418.331],[928.936,-413.141],[929.51,-417]])
  check(!open(x,y,.187),'SW equipment '+x);
traverse('avenue clear between station and mail',[926.361,-420.86],[926.21,-410.508],.187,.19,.163);
check(!open(886.517,-468.526,1.923)&&!open(886.345,-461.646,1.923),'700 drum planters');
for(const x of [912.283,915.109])
 traverse('Queen’s Park SW entry '+x,[x,-409.76],[x,-417.63],.184,.202,.131);
for(const y of [-417.761,-416.599,-415.616])
 traverse('Queen’s Park east descent '+y,[914.167,y],[922.721,y],.202,-3.392,.173);
for(const y of [-417.624,-415.86])
 traverse('Hydro west descent '+y,[913.44,y],[887.24,y],.202,-1.436,.171);
check(!open(917.077,-417.046,-.282),'escalator division');
check(!open(913.872,-411.084,.202),'station pier');
// Service fronts on Harry Barberian Way. A hand must meet the latch
// before the door. Do not close the lane with a single bounding box.
for(const [id,x,y,s,z] of [['mart',1514.01,-843.087,.55,.139],
 ['336',1512.33,-845.793,1.32,.139],['334',1505.80,-858.937,.85,.116],
 ['escape',1505.90,-861.643,1.12,.116]]){
  check(!open(x-.244,y+.462,z),id+' steel leaf');
  check(!open(x-.306,y-.377,z),id+' latch');
  check(open(x-.495,y+.434,z),id+' jamb clearance');
  check(!open(x-.528,y-.377,z)&&open(x-.558,y-.377,z),id+' latch clearance');
  traverse('Harry service '+id,[x-.73,y-s],[x-.73,y+s],z,z,.024);
}
// M521. This frontage has three separate tangents. The double doors at
// the cross-aisle remain passable, the glass on their sides must not be.
for(const [a,b,c,d] of [[1575.6,-1403.01,1574.84,-1360.89],
                        [1574.84,-1360.89,1574.12,-1310.56],
                        [1574.12,-1310.56,1573.69,-1290.32]]){
  for(let y=b+.013;y<d;y+=.023){
    const x=a+(c-a)*(y-b)/(d-b);
    if(y>=-1307.6&&y<=-1293.2)continue;
    check(!open(x,y,.195)&&open(x+.68,y,.195),['M521 Yonge',x,y]);
  }
}
// #172 through #180 John. The four distinct recessed sill plates
// project 9 mm above the walk. Check the actual bounds of each plate
// independently, including the paving on both sides of each leading edge.
const johnSills=[[.674,2.909,.325,.862],[4.544,6.997,.101,.77],
                 [12.601,14.454,.073,.882],[26.327,28.959,.073,1.136]];
function checkJohn(x,y){
  const [u,d]=toLoft(x,y);
  const sill=johnSills.some(([l,r,a,b])=>u>=l&&u<=r&&d>=a&&d<=b);
  const expected=sill?.224:.215;
  check(Math.abs(surface(x,y,.215)-expected)<.001,['John arcade',x,y,expected]);
}
for(let y=-1371;y< -1337.22;y+=.043)
  for(let x=580.408;x<581.33;x+=.16)checkJohn(x,y);
for(const [l,r,a,b] of johnSills)
  for(const d of [a-.018,a+.016,b-.021])
    for(let u=l+.09;u<r-.09;u+=.059)checkJohn(...loftPoint(u,d));
for(const y of [-1097.56,-1099,-1101,-1103,-1105.95])
 traverse('525 Bay asphalt '+y,[1347,y],[1368,y],.105,.132,.061);
for(const x of [1388.37,1392.252,1398.76]){
 const z=surface(x,-1086,.132);
 check(z< -2.86&&open(x,-1086,z)&&!open(x,-1083.754,z)&&!open(x,-1088.222,z),
   ['525 Bay below-grade retaining walls',x,z]);
}
traverse('Walton south',[1535.96,-735],[1535.433,-716.236],.114,.108,.046);
traverse('Walton north',[1535.433,-716.236],[1534.95,-698],.108,.114,.046);
traverse('Harry through',[1504.03,-867.2],[1504.03,-840.6],.116,.116,.024);
check(!open(923.321,-416.601,-3.392),'subway threshold');
traverse('700 south stair',[918.766,-468.581],[923.876,-468.581],-1.377,.202,.174);
traverse('700 pharmacy',[917.418,-500.104],[923.972,-500.104],-1.377,.202,.175);
traverse('700 ramp',[923.047,-471.201],[923.047,-487.145],-1.377,.202,.077);
traverse('700 garden',[913.74,-445.683],[923.836,-445.683],-2.287,.202,.173);
for(const [x,y,z] of [[407.623,-1435.558],[410.865,-1436.009],[411.142,-1435.901]]){
 const h=surface(x,y,.19);
 check(h>.153&&h<.219&&open(x,y,h),['Soho landing',x,y,h]);
}
for(const [x,y] of [[1456.106,-903.502],[1479.658,-902.924],[1486.844,-902.988],[1493.838,-903.402],[1502.132,-902.945],[1509.915,-902.84]]){
 check(!open(x,y,.215),'Edward trunk '+x);
 check(!streetBlocked(x+.571,y,.215),'Edward flush grating '+x);
}
for(const x of [1453.18,1463.22,1473.26,1483.3])
 check(open(x,-900.641,.215),'Edward duplicate tree '+x);
check(streetBlocked(1215.433,-1135.159,.214),'Hagerman parking ring missing');
check(!streetBlocked(1215.433,-1135.159,2.2513),'Hagerman ring blocks upper landing');
console.log({tests,failed});
assert.deepEqual(failed,[]);
