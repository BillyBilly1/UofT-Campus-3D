// Play through actual Campus collision/guide packets rather than substituting
// test colliders. Include the return down every accessible flight.
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {Controller} from '../src/simulation/controller.js';
import {blocked} from '../src/simulation/campus/scene.js';
import {surface} from '../src/simulation/campus/grade.js';
import {mac,bailey,harris,courtFaces,goldEntries} from '../src/simulation/campus/quad-core.js';
import {westPorches} from '../src/simulation/campus/quad-west.js';
import {checkWestEntries} from './quad-west-entries.mjs';
import {parkStairs} from '../src/simulation/campus/quad-park.js';
import {walk90,servicePoint} from '../src/simulation/campus/quad-planetarium.js';
import {transitXY} from '../src/simulation/campus/quad-transit.js';
import {residenceDoors} from '../src/simulation/campus/quad-residence.js';
import {rinkGate as rink,tier,aisle,rows} from '../src/simulation/campus/grandstand.js';
const decode=key=>gunzipSync(Buffer.from(readFileSync('data/Campus/'+key+'.js','ascii').split('"')[1],'base64'));
const s=decode('sites'),w=new Controller('Campus');
w.colliders(new Float32Array(s.buffer,s.byteOffset+4,s.readInt32LE()*4));
for(const k of ['paths','guide'])w.install(decode(k),+(k==='paths'));
const fail=[];
function check(tag,points,top,guard) {
  if(!new RegExp(process.env.ENTRY||'.').test(tag))return;
  const [x,y]=points[0];
  try{
    assert(w.land({x,y,yaw:0,pitch:0},1.655),'landing rejected');
    let state=w.step(),min=Infinity,max=-Infinity,change=0;
    const start=Math.hypot(x-state[0],y-state[1]);
    assert(start<.49,'offset '+start.toFixed(3));
    for(const [a,b] of [...points.slice(1),...points.slice(0,-1).reverse()]) {
      const limit=50+Math.ceil(Math.hypot(a-state[0],b-state[1])/.057);
      for(let j=0;j<limit;j++){
        const [u,v,z,yaw]=state,d=Math.hypot(a-u,b-v);
        if(d<.057)break;
        w.look(Math.atan2(b-v,a-u)*180/Math.PI-yaw,0);
        state=w.step(Math.min(.046,d/1.68),1);
        change=Math.max(change,Math.abs(z-state[2]));
        const g=surface(state[0],state[1],z-1.655);
        max=Math.max(max,g);min=Math.min(min,g);
        if(j===limit-1)throw Error('stopped at '+[u,v].map(k=>k.toFixed(3))+' walking toward '+[a,b]);
      }
    }
    if(top!==null)assert(Math.abs(max-top)<.038,'highest tread '+max+' expected '+top);
    assert(change<.19,'discontinuous climb '+change);
    if(guard)assert(blocked(guard[0],guard[1],w.sim.boxes,top),'door can be crossed');
    console.log(tag,'surface',min.toFixed(3),max.toFixed(3),'max vertical tick',change.toFixed(3),'start offset',start.toFixed(3));
  }catch(e){fail.push([tag,e.message]);}
}
for(const [name,h] of [['119L',mac],['119R',mac],['121',bailey],['123',harris]]) {
  const y=h.centre+(name==='119L'?.61:name==='119R'?-.61:0);
  check('St George '+name,[[474.671,y],[h.start+.09,y],[h.back-.321,y]],h.grade+h.count*h.step,[h.back-.095,y]);
}
for(const [name,h] of Object.entries(westPorches)){
  const pos=(u,v)=>[h.x+u*h.c-v*h.s,h.y+u*h.s+v*h.c];
  for(const [s,c,w,r] of h.flights) {
    const p=h.count*r;
    const t=s<0?h.a:h.b;
    const path=s===0?[pos(c,h.front-p-.32),pos(c,h.front+.379),pos(c,h.rear-.324)]:
      [pos(t+s*(p+.26),c),pos(t-s*.451,c),pos((h.a+h.b)/2,c)];
    check('Huron '+name+' '+s,path,h.top,pos(s?(h.a+h.b)/2:c,h.rear-.085));
  }
}
for(const [name,h] of Object.entries(parkStairs)){
  const pos=d=>[h.x+d*h.nx,h.y+d*h.ny];
  // Public steps carry through to the next forecourt. A stair ending at
  // a closed door must instead stop on the last part of its landing.
  const target=h.pass?-.413:Math.min(.32,h.depth-.054);
  const guard=h.pass?[h.x+h.ny*h.half+h.nx*h.depth,h.y-h.nx*h.half+h.ny*h.depth]:pos(.069);
  check('Park '+name,[pos(h.depth+h.tread*h.count+.31),pos(h.depth-.071),pos(target)],h.base+h.rise*h.count,guard);
}
check('St George passage 117/121',[[474.43,510.61],[485.75,510.61],[493.072,510.61],[502.12,510.61],[509.679,510.61]],null);
check('St George passage 121/123',[[474.43,536.57],[482.52,536.57],[495.08,536.57],[507.471,536.57]],null);
for(const [i,f] of courtFaces.entries())for(const [j,u] of (f.doors||[f.w/2]).entries()){
  const pos=d=>[f.a[0]+u*f.c-d*f.s,f.a[1]+u*f.s+d*f.c];
  check('Bronfman '+i+'/'+j,[pos(1.731),pos(.955),pos(.097)],f.doors?.471:.481,pos(-.1));
}
check('Bronfman cross-court',[[495.834,536.811],[506.74,536.811],[518.531,536.811],[518.531,545.711],[510.45,545.711]],null);
check('Woodsworth west walk',[[473.37,464.803],[473.37,481.03],[473.37,496.336]],null,[475.21,483.725]);
check('Woodsworth service lane',[[476.531,471.686],[492.961,471.686],[508.46,471.686],[523.177,471.686],[534.39,471.686],[534.39,490.549],[534.39,508.112],[534.39,526.53],[534.39,541.648],[534.39,560.757],[521.178,560.757],[505.167,560.757],[490.355,560.757],[475.296,560.757]],null,[518.033,474.322]);
for(const [j,h] of goldEntries.entries()){
  const at=(d,y=h.y)=>[h.x+h.n*d,y];
  if(h.closed){
    assert(blocked(h.x+h.depth+.744,h.y,w.sim.boxes,.18),'Academic Wood Tower hoarding');
    continue;
  }
  check('Goldring lobby '+j,[at(h.depth+1.133),at(h.depth-.108),at(.34)],.18,at(.074));
  if(h.z1<2)assert(blocked(...at(h.depth-.527,h.hi-.426),w.sim.boxes,.18),'Inclined wall headroom');
}
check('Goldring service road',[[534.651,493.819],[534.652,512.441],[534.662,542.512],[534.805,561.328],[534.83,578.144]],null,[536.39,528.72]);
check('Goldring sidewalk',[[579.846,491.287],[579.936,512.336],[579.909,543.36],[580.21,565.45],[580.355,582.454]],null,[572.735,573.71]);
check('Devonshire Turner gate',[[584.445,484.56],[579.552,484.56],[574.496,484.56]],.18,[574.054,484.56]);
check('Devonshire pedestrian detour',[[578.71,478.516],[578.71,508.863],[578.71,543.284],[578.71,580.338]],null,[577.057,493.855]);
check('Munk School / 315 Bloor',[[556.737,616.306],[556.727,608.499],[556.699,603.872]],1.578,[556.714,603.583]);
assert(blocked(558.408,606.45,w.sim.boxes,.53),'Munk handrail');
assert(blocked(553.043,611.734,w.sim.boxes,.184),'Munk north fence');
for(const x of [554.802,558.527])assert(blocked(x,610.875,w.sim.boxes,.184),'Munk inward iron gate');
for(const x of [555.263,558.119])check('Munk lateral approach '+x,[[x,615.104],[x,610.875],[x,608.169],[x,606.449]],.642);
for(const [name,d] of Object.entries(residenceDoors)){
  const at=depth=>[d.x-depth*d.s,d.y+depth*d.c];
  const initial=name==='commerce'?[[478.961,567.296],[478.961,571.241]]:[at(name==='cafe'?1.857:name==='hallCourt'?2.479:3.435)];
  check('Residence '+name,[...initial,at(.32),at(-d.depth+.303)],d.z,at(-d.depth+.084));
}
check('Residence Rotman ramp',[[473.942,580.714],[476.059,580.714],[476.059,571.268],[481.113,571.268]],.622,[481.43,571.236]);
check('Residence west walk',[[473.322,563.977],[473.322,583.361],[473.322,609.311],[473.322,614.282]],null,[470.63,601.163]);
check('Residence inner court',[[497.204,562.621],[497.204,566.738],[496.132,566.738],[496.132,578.531],[496.132,584.673],[499.411,584.673]],null,[494.82,572.13]);
check('Transit House', [transitXY(8.393,.807),transitXY(6.423,.807),transitXY(5.841,.807)],.331,transitXY(5.613,.807));
check('Transit House from lane', [[534.11,560.81],[534.281,584.28],transitXY(6.922,-.924),transitXY(6.922,.807),transitXY(5.841,.807)],.331,transitXY(5.541,.807));
assert(blocked(...transitXY(7.791,-.192),w.sim.boxes,.181),'Transit canopy post');
assert(blocked(924.381,451.672,w.sim.boxes,-3.64),'Museum hall must end below the fence');
assert(!blocked(924.381,451.672,w.sim.boxes,.185),'Museum detour must remain clear at street level');
check('Falconer stair',[[918.146,415.438],[909.242,415.449],[906.37,415.412],[904.594,415.419]],1.233,[904.231,415.43]);
check('Falconer rail',[[910.551,415.729],[906.108,415.729],[904.628,415.714]],1.233,[905.975,416.232]);
check('Falconer west service',[[871.353,402.567],[874.919,402.572],[875.95,402.556]],null,[876.287,402.54]);
check('Falconer rail from south',[[917.234,403.194],[917.229,415.386],[915.252,415.411]],null,[916.506,412.912]);
check('Museum fenced diversion',walk90,null,[922.144,439.278]);
check('Museum TTC work edge',[[923.617,439.274],[924.465,439.274]],.185,[924.988,439.274]);
check('Museum service gate',[[923.67,454.476],[920.94,454.476],[918.316,454.476]],null,[917.736,454.476]);
check('Museum ROM guardrail',[[920.011,458.43],servicePoint(4,1.94),servicePoint(-.71,1.983),servicePoint(-10.69,1.96)],null,servicePoint(.414,3.127));
check('Museum ROM south stair',[servicePoint(3.141,.161),servicePoint(-.822,.083),servicePoint(-4.063,-.476),servicePoint(-9.771,-.482),servicePoint(-9.771,1.954)],null,servicePoint(-2.435,1.051));
check('Museum ROM recycling',[[917.423,459.019],servicePoint(1.172,2.093),servicePoint(-6.228,2.2)],null,[912.611,459.632]);
check('Museum ROM lower court',[servicePoint(2.748,.407),servicePoint(-11.376,.448)],null,servicePoint(-11.987,.17));
assert(Math.abs(surface(...servicePoint(-9,.45))+1.057)<.004,'ROM floor does not reach the lower court');
check('Museum approach to west stair',[[923.71,467.538],[927.74,467.538],[927.74,465.784]],null);
for(let j=-1;j<=1;j++){
  const y=rink.y+j*2.036;
  check('Varsity double doors '+j,[[702.55,499.73],[702.55,y],[rink.x-.317,y]],.168,[rink.x-.031,y]);
}
for(const x of [705.569,706.619])
  check('Varsity ticket booth '+x,[[x,611.13],[x,609.035]],null,[x,608.337]);
check('Varsity ticket return',[[709.911,611.81],[709.911,606.191],[709.466,606.191]],null,[708.839,606.191]);
check('Varsity gate west leaf',[[696.281,608.129],[696.281,598.167]],null,[695.103,601.91]);
check('Varsity arrival from Bloor',[[699.08,613.217],[699.08,598.16],[702.55,598.16],[702.55,rink.y],[rink.x-.317,rink.y]],null);
check('Varsity from north',[[702.55,598.16],[702.55,531.125],[702.55,rink.y],[rink.x-.321,rink.y]],.168);
check('Varsity service door',[[724.3,431],[723.89,444.91]],null,[723.89,445.91]);
for(const x of [728.137,732.233])
  check('Varsity overhead '+x,[[x,442.17],[x,444.88]],null,[x,445.94]);
assert(blocked(rink.x-.2,rink.y+3.32,w.sim.boxes,.168),'turnback pier at the rink');
assert(!blocked(708.946,aisle(3),w.sim.boxes,tier(rows)),'rink entrance intrudes into the upper aisle');
// The pavilion is a continuous covered passage, closed along the track
// apart from the recessed entrance to the glass vestibule.
const pv=(u,d)=>[678.29+(15.8*d-25.05*u)/Math.hypot(25.05,15.8),
  448.86-(15.8*u+25.05*d)/Math.hypot(25.05,15.8)];
check('Pavilion from Devonshire',[[591.26,430.66],[594.313,430.66],[594.313,436.002],[598.412,436.002]],null);
check('Pavilion passage',[[593.166,430.774],[653.155,430.774]],null);
check('Pavilion rail',[[623.9,430.774],[623.9,432.639]],null,[623.9,433.174]);
check('Pavilion signed front',[[598.899,430.212],[598.899,437.406]],null,[598.899,437.912]);
check('Pavilion bench',[[603.245,431.258],[603.245,429.684]],null,[603.245,428.993]);
check('Pavilion east wicket',[[619.844,436.926],[612.613,436.926]],null,[612.032,436.926]);
check('Pavilion glazed entry',[pv(1.952,-4.33),pv(1.952,1.991)],null,pv(1.952,2.47));
check('Pavilion folding doors',[[696.089,449.296],[696.089,443.168]],null,[696.089,442.463]);
check('Pavilion change rooms',[[704.474,448.77],[704.474,443.225]],null,[704.474,442.603]);
check('Pavilion team door',[[691.61,450.458],[691.61,444.356]],null,[691.61,443.695]);
check('Pavilion service lane',[[592.688,425.051],[712.314,425.051],[718.249,429.362],[724.3,431]],null);
check('Pavilion goods entrance',[[665.153,425.256],[665.153,427.592]],null,[665.153,428.193]);
check('Pavilion utility access',[[678.939,425.526],[678.939,426.924]],null,[678.939,427.438]);
check('Pavilion east service',[[717.24,442.769],[710.604,442.769]],null,[709.978,442.769]);
check('Pavilion east ventilation',[[715.572,432.552],[710.809,432.552]],null,[710.101,432.552]);
// The low arch onto Castle Memorial faces the court. Its north side has
// masonry below a row of three lights. The actual through lane is west
// of TELUS, directly underneath the rehearsal hall.
check('RCM glass entrance',[[734.27,603.86],[728.228,603.86]],null,[727.86,603.86]);
check('RCM etched sidelight',[[730.82,605.976],[728.224,605.976]],null,[727.845,605.976]);
check('RCM covered lane',[[713.74,613.728],[713.74,591.711],[713.74,549.031]],null,[717.026,600.167]);
check('RCM Castle door',[[761.79,604.887],[764.503,604.887],[766.802,604.887]],1.266,[767.141,604.887]);
check('RCM link return',[[768.36,615.05],[768.36,612.39],[769.556,611.087],[769.556,607.422]],null,[769.6,606.994]);
check('RCM ravine landing',[[776.307,578.885],[773.668,578.885],[768.262,578.885]],1.217,[767.753,578.885]);
check('RCM south balcony',[[787.19,541.659],[772.307,541.659]],null,[774,543.609]);
check('Dining south',[[697.47,305.91],[694.323,305.91],[692.263,305.91]],.868,[691.517,305.91]);
check('Dining north',[[697.47,331.82],[694.323,331.82],[693.232,331.82]],.868,[692.37,331.82]);
check('Dining through',[[697.47,305.91],[693.239,305.91],[693.239,331.82],[697.47,331.82]],.868,[693.991,317.53]);
check('Innis arch',[[470.27,434.08],[478.19,434.01]],null,[480,434.2]);
check('Innis quad',[[508.41,434.347],[502.58,434.347],[494.43,434.347]],null,[497.897,428.652]);
check('Innis court tables',[[500.1,433.812],[495.113,433.812],[495.113,438.076]],null,[500.194,431.622]);
check('Union white doors',[[499.68,121.871],[499.68,127.227],[499.68,132.132]],null,[499.68,132.94]);
check('Union display cases',[[503.804,121.854],[503.805,125.331]],null,[503.805,126.121]);
check('Union north return',[[502.467,148.317],[502.467,145.129]],null,[502.467,144.295]);
// The south planting beds and tree trunks leave one clear approach to
// the sixth arch. The fourth bay can be viewed from the path.
check('Union arched window',[[523.59,121.831],[523.59,125.351]],null,[523.59,126.318]);
check('Union south path',[[517.883,121.831],[517.883,124.172]],null,[517.883,126.318]);
check('Massey main passage',[[582.6,271.06],[571.13,271.06],[562.03,271.06],[548.6,271.06]],null,[557.54,275.823]);
check('Massey garden east',[[562.03,271.06],[562.03,290.13],[560.61,295.83],[559.44,300.1],[559.44,303.4],[560.61,316.82]],null,[566.427,291.852]);
check('Massey garden west',[[555.46,282.41],[555.46,295.72],[553.85,299.43],[554.37,310.09]],null,[549.91,304.618]);
if (new RegExp(process.env.ENTRY || '.').test('Massey garden trunks')) {
  const trunks = [[552.08,289.141],[566.427,291.852],[557.47,297.84],[549.91,304.618],
                  [566.314,306.33],[556.38,313.901],[564.166,318.34],[549.721,319.07]];
  for (const [x,y] of trunks) {
    assert(blocked(x,y,w.sim.boxes,.144), 'Massey trunk missing at ' + [x,y]);
    assert(w.sim.boxes.some(b => b.left<=x && b.right>=x && b.bottom<=y && b.top>=y &&
       b.right-b.left<.43 && b.top-b.bottom<.43), 'No trunk-sized obstacle at ' + [x,y]);
  }
  console.log('Massey garden trunks',trunks.length);
}
checkWestEntries(check);
if(fail.length){console.error(fail);process.exitCode=1;}
