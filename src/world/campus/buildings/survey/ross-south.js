// Ross Street south of Gage. Municipal survey curves and setbacks,
// address points © OpenStreetMap contributors, 2024/2025 orthophotos.
// Local +x follows the elevation to the viewer's right. The tables give
// actual wall indices and window axes, including the rear yard wings.
import {M,group} from '../../../../engine/geometry/context.js';
import {V} from '../../../../engine/geometry/math.js';
import {B,quad,rod,pole} from '../../core/geometry.js';
import {place} from '../design.js';
import {wall,cut,entry,guard,sign,intake,downlight} from '../robarts/huron-detail.js';
import {cityscapeRoof} from '../context.js';
import {ross32} from '../../../../simulation/campus/ross-south.js';
const v=(x,y,z=0)=>new V(x,y,z);
const clay=new M(0x965341,.0215), plum=new M(0x874535,.0215), biscuit=new M(0xa17a52,.0215);
const soot=new M(0x4a4341,.0215), concrete=new M(0x978b76,.0214), cream=new M(0xd2ba99,.0212);
const ecru=new M(0xe3dcca,.0218),sage=new M(0x789084,.0218), mint=new M(0x277a63,.327);
const lead=new M(0x43474a,.0218),cedar=new M(0x926243,.0218),mahogany=new M(0x57342a,.0218);
const black=new M(0x262625,.313), silver=new M(0x989d9c,.338),glass=new M(0x6e8492,-7);
const tar=new M(0x625d59,.245),pearl=new M(0xd6d2c6,.233),grey=new M(0x99938e,.285);
const warm=new M(0x78534a,.265),coal=new M(0x49454a,.227), green=new M(0x4a5950,.246);
const lots=new Map([
  [140957,{z:8.81,ring:[[383.82,-455.33],[383.82,-454.92],[388.5,-454.92],[388.5,-458.12],[386.91,-458.12],[386.91,-463.8],[388.36,-463.8],[388.36,-468.17],[387.06,-468.17],[387.06,-472.01],[382.85,-472.01],[382.85,-471.42],[376.12,-471.53],[376,-470.7],[370.7,-470.7],[370.7,-461.82],[376.3,-461.82],[376.33,-459.82],[370.61,-459.78],[370.61,-455.33],[376.16,-455.49]]}],
  [141000,{z:6.93,ring:[[369.07,-474.59],[377.26,-474.56],[377.25,-473.35],[386.09,-473.31],[386.1,-476.24],[387.88,-476.24],[387.91,-481.41],[386.36,-481.42],[386.37,-484.99],[377.51,-485.02],[377.5,-483.44],[365.95,-483.49],[365.94,-474.7]]}],
  [140989,{z:7.77,ring:[[377.52,-486.97],[377.51,-485.27],[386.35,-485.24],[386.32,-485.71],[388.15,-485.7],[388.13,-491.81],[386.5,-491.81],[386.5,-492.89],[387.94,-492.88],[387.96,-497.07],[377.46,-497.27],[377.46,-495.77],[366.45,-495.85],[366.43,-492.4],[369.49,-492.38],[369.48,-491.4],[365.32,-491.42],[365.31,-487.02]]}],
  [141176,{z:7.22,ring:[[366.84,-500.75],[371.88,-500.77],[371.88,-500.52],[376.48,-500.54],[376.48,-498.67],[385.91,-498.71],[385.91,-498.22],[387.47,-498.23],[387.47,-498.63],[389.36,-498.57],[389.31,-509.76],[389,-509.76],[388.98,-515.21],[386.53,-515.24],[386.53,-515.68],[376.61,-515.64],[376.62,-514.07],[371.99,-514.05],[371.99,-512.69],[368.38,-512.67],[368.39,-509.51],[372.17,-509.52],[372.17,-509.77],[376.6,-509.79],[377.29,-509.74],[377.29,-509.46],[376.44,-509.46],[376.44,-508.56],[368.47,-508.62],[368.49,-504.66],[366.83,-504.66]]}],
  [141181,{z:7.32,ring:[[411.36,-473.77],[421.55,-473.8],[421.55,-474.25],[422.13,-473.94],[423.84,-473.94],[424.75,-474.5],[429.71,-474.51],[429.71,-474.73],[432.84,-474.74],[432.82,-479.97],[429.79,-479.96],[429.72,-484.71],[424.17,-484.7],[423.35,-485.06],[421.83,-485.05],[421.27,-484.74],[421.21,-485.3],[411.16,-485.27],[411.17,-480.68],[412.56,-480.68],[412.56,-478.46],[411.34,-478.45]]}],
  [141183,{z:9.09,ring:[[429.78,-502.71],[422.78,-502.63],[422.77,-503.18],[412.07,-503.06],[412.07,-502.82],[408.77,-502.79],[408.83,-497.23],[411.17,-497.25],[411.19,-495],[409.84,-494.98],[409.9,-489.82],[411.01,-489.84],[411.04,-487.06],[422.97,-487.19],[422.95,-488.6],[427.63,-488.65],[427.53,-497.57],[436.34,-497.67],[436.31,-500.99],[435.58,-500.98],[435.56,-502.2],[429.79,-502.13]]}],
  [141009,{z:9.76,ring:[[411.64,-506.69],[411.71,-503.78],[425.35,-504.1],[425.34,-504.51],[437.09,-504.79],[436.99,-508.86],[435.17,-508.81],[435.11,-511.16],[425.05,-510.92],[425.01,-512.55],[424.09,-512.53],[423.26,-513.48],[421.08,-513.46],[419.82,-512.31],[419.53,-513.5],[411.62,-513.39],[411.64,-512],[410.33,-511.92],[410.59,-506.74]]}],
  [141188,{z:7.66,ring:[[437.58,-467.02],[439.27,-467.04],[439.36,-467.53],[450.03,-467.98],[450.04,-467.19],[452.92,-467.23],[452.72,-472.7],[442.35,-472.55],[442.34,-473.51],[437.46,-473.44]]}],
  [141189,{z:2.43,ring:[[435.4,-466.99],[437.58,-467.02],[437.46,-473.44],[435.31,-473.41]]}],
  [141186,{z:5.22,ring:[[442.8,-473.15],[447.46,-473.27],[447.29,-479.62],[442.63,-479.5]]}],
  [141190,{z:1.54,ring:[[452.92,-467.23],[455.43,-467.26],[455.35,-472.74],[452.72,-472.7]]}],
]);
export const rossSouthLots=new Set(lots.keys());
export function rossSouthRoof(a,b,c,z) {
  if(a.x<364||a.x>456||a.y> -454||a.y< -516)return false;
  for(const plan of lots.values()) {
    if(Math.abs(z-plan.z)>.003)continue;
    const x=plan.ring.map(p=>p[0]),y=plan.ring.map(p=>p[1]);
    if([a,b,c].every(p=>p.x>=Math.min(...x)-.03&&p.x<=Math.max(...x)+.03&&p.y>=Math.min(...y)-.03&&p.y<=Math.max(...y)+.03))return true;
  }
  return false;
}
function outline(id,level,finish,draw) {
  const {ring}=lots.get(id);
  for(const [i,[x,y]] of ring.entries()) {
    const [u,t]=ring[(i+1)%ring.length],d=v(x-u,y-t);
    place(v((x+u)/2,(y+t)/2),d.unit(),()=>draw(i,d.len()/2));
  }
  cityscapeRoof(ring.map(([x,y])=>v(x,y)),level,finish);
}
function frame(q,paint,rim) {
  const {x,r,low,z,rise}=q;
  const a=x-r,b=x+r;
  for(const s of [-1,1]) {
    B(x+s*r,-.079,low,x+s*(r+.094),.024,z+.018,paint);
    B(x+s*(r+.032),-.099,low,x+s*(r+.05),-.024,z,rim);
  }
  B(a-.183,-.166,low-.132,b+.183,.036,low-.055,rim);
  if(!rise) {
    B(a-.094,-.083,z,b+.094,.032,z+.118,paint);
    B(a-.134,-.134,z+.104,b+.134,.031,z+.177,rim);
  }
}
function windowBay(x,r,lo,hi,paint,options={}) {
  const q=cut(x,r*2,lo,hi,{trim:paint,split:lo+(hi-lo)*.61,depth:.157,
    count:r>.625?2:1,fine:true,room:1.314,sill:cream,arch:cream,...options});
  frame(q,paint,options.rim??cream);
  return q;
}
function stoop(x,f,paint,timber,w) {
  const {run,rise,steps,land,z}=f,top=z+rise*steps;
  for(let j=0;j<steps;j++) {
    const d=-land-run*(steps-j),h=z+(j+1)*rise;
    B(x-w,d,-.113,x+w,j===steps-1?.199:d+run,h,timber?cedar:concrete);
    B(x-w-.023,d-.032,h-.052,x+w+.023,d+.111,h+.003,timber?mahogany:cream);
  }
  for(const s of [-1,1]) {
    const u=x+s*(w-.086),p=j=>v(u,-land-run*(steps-j-.5),z+(j+1)*rise+.871);
    for(let j=0;j<steps;j++)pole(u,p(j).y,p(j).z-.871,p(j).z,j===0?.041:.018,paint,6);
    rod(p(0),p(steps-1),.032,paint,7);
    rod(p(steps-1),v(u,-.113,top+.871),.032,paint,7);
    for(let k=-land;k<-.107;k+=.147)pole(u,k,top,top+.871,.018,paint,5);
  }
  return top;
}
function canopy(x,z,w,d,pitch,paint,roof) {
  B(x-w,-d,z-.132,x+w,.034,z,paint);
  for(const s of [-1,1]) {
    const a=v(x,-d,z+pitch),b=v(x+s*w,-d,z),dy=v(0,d+.11);
    quad(a,b,v(x,-d,z),v(x,-d,z),paint);
    quad(a,b,b.add(dy),a.add(dy),roof);
    rod(a,b,.058,roof,6);
    rod(b,b.add(dy),.049,paint,6);
  }
}
function doorSet(x,number,trim,w=.591,extra={}) {
  const f=number===32?ross32:{z:.134,run:.26,rise:.155,steps:extra.steps??4,land:extra.land??.726};
  const top=stoop(x,f,extra.rail??black,extra.wood,w+.237);
  const q=entry(x,w*2,top,top+2.491,{trim,wood:true,depth:.154,room:2.124,split:top+2.103,count:1});
  frame(q,extra.frame??ecru,cream);
  B(x-.279,-.201,top+2.078,x+.28,.18,top+2.264,trim);
  sign(String(number),x,-.218,top+2.091,.337,.148,ecru);
  return q;
}
function section(b,z,paint,holes,cap,seed) {
  const lower=holes.filter(q=>q.low>1&&q.low<1.65&&q.r>.438&&!q.door);
  for(const q of lower) {
    const w=Math.min(.873,1.24*q.r);
    holes.push(cut(q.x,w,.212,.791,{count:2,trim:cap,room:.698,depth:.122}));
    B(q.x-w*.5-.074,-.081,.789,q.x+w*.5+.074,.017,.896,concrete);
  }
  wall(-b,b,-.166,z,paint,holes,seed);
  B(-b,-.064,.062,b,.039,.153,concrete);
  B(-b,-.087,z-.238,b,.153,z-.097,cap);
  B(-b-.041,-.161,z-.109,b+.041,.226,z+.013,cap);
  if(b>1.013&&holes.length) {
    const u=-b+.072;
    pole(u,-.119,.383,z-.165,.046,cap,7);
    rod(v(u,-.119,.393),v(u,-.268,.169),.047,cap,7);
    for(const k of [.648,2.593,4.552])B(u-.067,-.183,k,u+.067,.015,k+.039,silver);
  }
}
function ridge(x0,x1,y0,y1,z,h,m,hip=0) {
  // A street gable or clipped hip. Leave a seam between neighbouring
  // owners. The shared party wall stops where the roof faces meet.
  const centre=(y0+y1)/2,d=Math.sign(x1-x0);
  const peak=v(x0+hip*d,centre,h),rear=v(x1,centre,h);
  const f=v(x0,y0,z),b=v(x0,y1,z);
  quad(f,b,peak,peak,hip?m:clay);
  quad(v(x1,y1,z),v(x1,y0,z),rear,rear,soot);
  for(const y of [y0,y1]) {
    const p=v(x0,y,z),q=v(x1,y,z);
    quad(p,q,rear,peak,m);
    for(let j=1;j<16;j++) {
      const k=j/16;
      rod(p.scale(1-k).add(peak.scale(k)),q.scale(1-k).add(rear.scale(k)),.011,lead,4);
    }
    rod(p,peak,.086,hip?m:ecru,6);
    rod(p,q,.061,lead,5);
  }
  rod(peak,rear,.072,m,6);
}
function skylight(x,y,z,w,t) {
  B(x-w,y-t,z,x+w,y+t,z+.241,lead);
  B(x-w+.047,y-t+.047,z+.235,x+w-.047,y+t-.047,z+.287,glass);
  for(const s of [-1,1]) {
    B(x+s*w-.036,y-t,z+.216,x+s*w+.036,y+t,z+.329,silver);
    B(x-w,y+s*t-.036,z+.216,x+w,y+s*t+.036,z+.329,silver);
  }
}
function stack(x,y,z,h,paint=clay) {
  B(x-.259,y-.321,z,x+.265,y+.321,h,paint);
  B(x-.335,y-.411,h-.186,x+.333,y+.423,h-.041,cream);
  for(const d of [-.157,.157])pole(x,y+d,h-.023,h+.174,.117,lead,8);
}
function yardWindows(pattern,trim,high) {
  const holes=[];
  for(const x of pattern) {
    holes.push(windowBay(x,.449,1.262,2.943,trim));
    if(high>5.561)holes.push(windowBay(x,.433,4.034,5.542,trim));
  }
  return holes;
}
function lantern(x,w,z,h,c) {
  B(x-w,-.485,z-.193,x+w,.026,z,c);
  B(x-w,-.491,h,x+w,.069,h+.152,c);
  for(const s of [-1,1]) {
    const u=x+w*s;
    B(u-.048,-.511,z,u+.048,.067,h,c);
    B(u-.031,-.492,z-.322,u+.034,-.014,z,c);
  }
  B(x-w,-.541,z-.084,x+w,-.397,z+.02,ecru);
}
// 32, 30, 28. Brick triplet with a steep shingled apron, individual
// projecting dormers and the green lattice porch retained at no. 32.
function northTriplet() {
  group('28–32 Ross / stepped dormers and green lattice porch');
  const top=6.487;
  const rear={11:[-1.237,1.268],13:[0],14:[-2.923,.183,2.881],15:[-1.045,1.148],
    17:[-.712],18:[-.858,.931],19:[.722],20:[-2.243,1.91]};
  outline(140957,top,tar,(i,b)=>{
    const hi=i===2||i===4||i===6||i===8,trim=i===2?ecru:mint;
    const holes=yardWindows(rear[i]??[],ecru,top);
    if(i===2) {
      const x=.485;
      holes.push(doorSet(x,32,black,.527,{rail:mint}),windowBay(-.889,.501,1.469,3.012,ecru,{rise:.274,arch:clay}));
      const upper=windowBay(-.574,.823,4.178,5.887,ecru,{depth:.009,count:3});
      holes.push(upper);
      lantern(-.574,.926,4.169,5.897,mint);
      for(const u of [-1.411,-.861,-.291,.265])B(u-.031,-.489,4.16,u+.031,.033,5.933,ecru);
      B(-1.417,-.476,4.183,.261,-.471,5.897,glass);
      for(const s of [-1,1]) {
        const u=x+s*.788;
        B(u-.118,-1.144,.144,u+.118,-.829,1.542,clay);
        B(u-.143,-1.184,1.541,u+.143,-.816,1.64,mint);
        B(u-.078,-1.102,1.621,u+.078,-.874,3.836,ecru);
        for(const z of [1.701,3.659])B(u-.121,-1.13,z,u+.121,-.833,z+.13,ecru);
      }
      canopy(x,3.951,1.221,1.516,.596,ecru,mint);
      for(let j=-8;j<=8;j++) {
        const u=x+.086*j;
        B(u-.013,-1.498,3.573+.023*(8-Math.abs(j)),u+.013,-1.448,3.888,ecru);
        B(u-.017,-1.532,4.032,u+.017,-1.509,4.436-.046*Math.abs(j),mint);
      }
      B(x-.746,-1.495,3.561,x+.746,-1.414,3.602,ecru);
      downlight(x,-.804,3.797);
    }
    if(i===4) {
      holes.push(doorSet(-.788,30,lead,.57,{rail:mint}),windowBay(1.415,.555,1.437,3.062,mint,{rise:.233,arch:clay}));
      for(const u of [-.756,1.414])holes.push(windowBay(u,.545,4.213,5.87,ecru));
      canopy(-.788,3.567,1.231,1.145,.474,cream,mint);
    }
    if(i===6||i===8) {
      const x=i===6?.17:.199;
      if(i===8)holes.push(doorSet(x,28,mahogany,.522,{steps:5}));
      else holes.push(windowBay(x,.991,1.394,3.02,ecru,{rise:.237,count:3}));
      holes.push(windowBay(x,i===6?.99:.558,4.158,5.862,ecru));
      if(i===8)canopy(x,3.746,1.173,1.17,.411,ecru,coal);
    }
    section(b,top,i===4?plum:clay,holes,hi?mint:ecru,2800+i);
  });
  // Shallow fall on three paired back decks, with a different roof on
  // each unit and a steep front return around the green dormers.
  for(const [x0,x1,y,t,m] of [[376.332,388.48,-460.731,-455.296,grey],
    [376.304,386.896,-465.682,-460.729,coal],[376.313,387.051,-471.41,-465.683,tar]]) {
    const inset=x1-2.178;
    B(x0,y,top,inset,t,8.713,m);
    B(x0-.064,y,8.68,inset,t,8.801,m);
    quad(v(x1,y,top),v(x1,t,top),v(inset,t,8.765),v(inset,y,8.765),lead);
    for(const a of [y,t])quad(v(x1,a,top),v(inset,a,8.755),v(inset,a,top),v(inset,a,top),clay);
    const mid=(y+t)/2;
    place(v(x1-.314,mid),v(0,1),()=>{
      B(-1.047,.874,top,1.047,1.841,8.652,lead);
      for(const s of [-1,1])B(s*.798,.013,top,s*1.047,.888,8.652,lead);
      B(-.836,.011,top,.838,.901,6.802,lead);
      B(-.836,.011,8.288,.838,.901,8.652,lead);
      B(-1.138,-.202,8.562,1.141,2.002,8.811,mint);
      B(-.791,-.079,6.798,.789,.015,8.293,glass);
      for(const x of [-.796,0,.796])B(x-.039,-.111,6.747,x+.039,.063,8.369,ecru);
      for(const z of [6.754,7.839,8.316])B(-.842,-.116,z,.843,.072,z+.074,ecru);
      for(const s of [-1,1])for(let j=0;j<7;j++)B(.833*s,-.099,6.779+j*.237,1.039*s,.082,6.986+j*.237,lead);
    });
  }
  skylight(381.46,-461.91,8.777,.597,.742);
  skylight(373.72,-457.746,top,.581,.786);
  stack(384.476,-460.876,top,9.518);
}
// 24/26. The paired centre projection breaks the 1.8 m setbacks on
// either side. The rear flat deck ends in a small clipped west return.
function centrePair() {
  group('24 and 26 Ross / twin centre bays and split ridge');
  const z=5.817,side={0:[-2.081,1.169],2:[-2.522,1.471],8:[-2.481,.817,2.94],10:[-3.975,-.862,2.214],11:[-3.069,-1.139,1.157,3.036]};
  outline(141000,z,tar,(i,b)=>{
    const holes=yardWindows(side[i]??[],i===2?ecru:lead,z);
    if(i===3||i===7) {
      const x=i===3?-.305:.467;
      holes.push(doorSet(x,i===3?26:24,i===3?mahogany:green,.545,{wood:true,steps:i===3?4:5}),
        windowBay(x,.468,3.905,5.392,i===3?ecru:lead));
      canopy(x,3.583,1.079,1.692,.288,ecru,i===3?grey:green);
      for(const s of [-1,1])B(x+s*.884,-1.471,.15,x+s*.967,-1.379,3.529,ecru);
    } else if(i===5)for(const s of [-1,1]) {
      const x=1.252*s,c=s>0?ecru:lead;
      holes.push(windowBay(x,.912,1.018,2.749,c,{count:3,grid:s>0?4:0}),windowBay(x,.842,3.672,5.331,c));
      B(x-1.005,-.124,3.062,x+1.005,.074,3.268,s>0?cream:lead);
      for(let j=-2;j<=2;j++)B(x+j*.373-.068,-.14,3.166,x+j*.373+.068,-.092,3.37,c);
    }
    section(b,z,i===3||i===2?biscuit:clay,holes,i===7?lead:ecru,2400+i);
  });
  ridge(386.12,377.259,-479.085,-473.373,z,6.934,grey,.608);
  ridge(386.341,377.477,-484.939,-479.105,z,7.398,green,1.458);
  ridge(387.972,382.345,-481.455,-478.935,z,7.201,green);
  ridge(387.943,382.011,-478.932,-476.174,z,7.018,grey);
  B(366.055,-483.427,z,377.479,-474.754,z+.204,lead);
  for(let x=367.071;x<377.446;x+=1.103)B(x,-483.424,z+.199,x+.031,-474.852,z+.231,tar);
  stack(383.667,-484.247,z,7.728,plum);
}
function terraceRail(a,y,b,t,z,paint) {
  B(a,y,z-.05,b,t,z+.127,cedar);
  for(let x=a+.052;x<b;x+=.182)B(x-.013,y,z+.124,x+.008,t,z+.142,mahogany);
  for(const p of [y,t])place(v((a+b)/2,p),v(1,0),()=>guard((a-b)/2,(b-a)/2,0,z+.137,.924,paint));
  for(const p of [a,b])place(v(p,(y+t)/2),v(0,1),()=>guard((y-t)/2,(t-y)/2,0,z+.137,.924,paint));
}
// 20/22. A deeper northern bay and the two open rear decks are each
// visible in the leaf-off survey. The east roof pitches face Ross.
function deckPair() {
  group('20 and 22 Ross / offset peaks and garden decks');
  const z=6.023,side={1:[-2.496,.734,2.987],9:[-3.529,-.642,3.127],11:[-4.411,-1.543,1.351,4.217],12:[.332],16:[-.91,.935],17:[-4.05,-.862,1.632,4.984]};
  outline(140989,z,tar,(i,b)=>{
    const holes=yardWindows(side[i]??[],ecru,z);
    if(i===4||i===8) {
      const north=i===4,x=north?-1.984:1.182,other=north?.777:-.787;
      const c=north?lead:ecru;
      holes.push(doorSet(x,north?22:20,mahogany,.488,{wood:north,steps:north?3:4}),
        windowBay(other,north?.948:.728,1.286,2.897,c,{rise:.18,count:2,grid:north?0:4}),
        windowBay(x,.435,3.952,5.564,c),windowBay(other,north?.889:.682,3.943,5.561,c));
      canopy(x,3.478,.978,.956,.36,c,coal);
      for(const p of [x-.756,x+.767])B(p-.041,-.779,.436,p+.047,-.704,3.374,c);
      for(let j=0;j<6;j++)B(other-.908,-.101,3.055+j*.083,other+.907,.04,3.123+j*.083,north?lead:cedar);
    }
    section(b,z,i===8||i===9?clay:plum,holes,i===4?lead:ecru,2200+i);
  });
  ridge(388.209,381.006,-491.844,-485.716,z,7.774,coal,1.22);
  ridge(388.004,381.973,-497.031,-492.915,z,7.734,green);
  B(377.566,-497.113,z,382.167,-485.424,z+.249,tar);
  terraceRail(369.845,-491.232,377.339,-487.172,z,black);
  terraceRail(370.21,-495.61,377.195,-492.513,z,cedar);
  skylight(379.639,-487.981,z+.249,.491,.654);
  for(let j=0;j<4;j++)pole(378.21+j*.701,-490.801,z+.217,z+.69,.124,silver,8);
  for(const [x,y] of [[372.245,-494.217],[374.465,-489.492]]) {
    for(const s of [-1,1])B(x+s*.543,y-.458,z+.119,x+s*.596,y+.392,z+.831,black);
    B(x-.718,y-.493,z+.787,x+.718,y+.462,z+.886,ecru);
  }
}
// Three houses sharing an irregular survey ring. Keep the party lines
// visible across the pitched front and the successively shorter yards.
function southTriplet() {
  group('14 to 18 Ross / three front gables and rear terraces');
  const z=5.993,side={0:[-1.131,.898],2:[-.516],4:[-2.931,.347,3.078],14:[-3.238,.294,2.81],
    16:[-.409],18:[0],19:[.163],27:[-2.101,.737,2.917],28:[-.251],30:[0]};
  outline(141176,z,tar,(i,b)=>{
    const holes=yardWindows(side[i]??[],lead,z);
    const fronts=i===9?[[18,4.43,1.717,ecru],[16,-4.353,-1.528,lead]]:i===11?[[14,-1.657,.825,cream]]:[];
    for(const [n,x,u,c] of fronts) {
      const timber=n===14;
      holes.push(doorSet(x,n,timber?mahogany:black,.549,{steps:n===18?3:5,wood:timber,frame:c}),
        windowBay(u,.912,1.201,2.836,c,{grid:n===16?0:5,count:3}),
        windowBay(u,.87,3.974,5.491,c,{count:2}),windowBay(x,.482,3.978,5.49,c));
      if(n===16) {
        B(x-1.084,-1.041,3.421,x+1.094,.149,3.539,lead);
        for(const s of [-1,1])rod(v(x+s*.916,-1.002,3.51),v(x+s*.916,0,3.932),.032,black);
      } else canopy(x,3.46,1.026,1.216,.372,c,timber?green:grey);
      if(n===14)for(const s of [-1,1])B(x+s*.76,-1.102,.812,x+s*.844,-1.028,3.472,cedar);
      if(n!==16)for(const s of [-1,1])B(u+s*.656,-.164,3.448,u+s*.761,.052,3.804,cream);
    }
    section(b,z,i===9?plum:clay,holes,i===11?cream:lead,1400+i);
    if(i===9) {
      B(-.106,-.154,.097,.112,.077,z+.027,soot);
      for(let j=0;j<14;j++)B(-.184,-.161,.372+j*.386,.183,.051,.554+j*.386,cream);
    }
  });
  ridge(389.419,383.14,-504.123,-498.591,z,7.218,grey);
  ridge(389.384,383.161,-509.721,-504.138,z,7.411,coal,1.102);
  ridge(389.083,383.174,-515.239,-509.762,z,7.218,lead);
  B(376.614,-515.502,z,383.286,-498.823,z+.281,tar);
  B(377.308,-509.691,z+.274,383.311,-504.389,z+.352,grey);
  terraceRail(372.226,-513.867,376.415,-510.041,z,silver);
  terraceRail(372.057,-504.514,376.307,-500.763,z,cedar);
  skylight(379.191,-502.178,z+.223,.556,.556);
  stack(380.415,-511.934,z,7.544,clay);
}

// 23 and 25 share the recessed step between the two front bays.
// Their colours, roof edges and fenestration are deliberately asymmetric.
function eastPair() {
  group('23 and 25 Ross / recessed twin doors and contrasting bays');
  const z=6.191,side={0:[-3.429,-.784,2.674],3:[0],5:[-1.052,1.261],8:[-1.188,1.245],10:[-.769,.871],11:[-.623,1.549],13:[0],16:[-3.381,-.314,3.157]};
  outline(141181,z,tar,(i,b)=>{
    const light=i===21||i===0,c=light?ecru:lead;
    const holes=yardWindows(side[i]??[],c,z);
    if(i===21||i===17) {
      const x=light?-.464:.48,u=light?1.586:-1.537;
      holes.push(windowBay(x,1.024,1.051,2.936,c,{count:3,grid:light?0:4}),windowBay(x,.992,3.816,5.592,c,{count:3}),
        windowBay(u,.422,3.947,5.541,c),doorSet(u,light?25:23,black,.484,{steps:5,frame:c,rail:black}));
      for(const h of [1.009,3.728,5.754]) {
        B(x-1.287,-.223,h-.142,x+1.293,.041,h,light?cream:concrete);
        for(const s of [-1,1])B(x+.945*s,-.151,h-.247,x+1.069*s,.024,h-.14,cream);
      }
      for(const s of [-1,1])for(let k=0;k<4;k++)B(x+1.182*s,-.138,3.029+k*.132,x+1.291*s,.029,3.149+k*.132,cream);
    }
    if(i===19) {
      holes.push(windowBay(0,.413,3.674,5.302,lead));
      B(-b,-2.396,3.506,b,.117,3.744,lead);
      B(-b,-2.441,3.629,b,-2.324,3.757,cream);
      downlight(0,-1.232,3.499);
    }
    section(b,z,i===17?plum:clay,holes,c,2325+i);
  });
  ridge(411.221,421.549,-479.661,-473.761,z,7.341,green,1.601);
  ridge(411.107,421.237,-485.305,-479.686,z,7.629,grey,.832);
  attic(411.291,-475.693,1.693,z,8.284,4.611,clay,green,ecru);
  attic(411.073,-483.388,1.762,z,8.147,5.142,plum,coal,lead);
  ridge(421.316,432.797,-479.935,-474.626,z,7.258,green,.452);
  ridge(421.245,429.749,-484.672,-479.949,z,7.309,grey);
  stack(416.516,-474.567,z,7.78,clay);
  stack(425.268,-482.311,z,7.892,soot);
  skylight(413.674,-480.691,7.096,.298,.486);
}
function brickGable(x,y,w,z,h,c) {
  // West elevation. The attic has its own real void, with the triangular
  // verge above it continued into the two sloping shingle planes.
  place(v(x,y),v(0,-1),()=>{
    const r=.693;
    const cap=h-(h-z)*r/w;
    for(const s of [-1,1]) {
      quad(v(s*w,0,z),v(s*r,0,z),v(s*r,0,cap),v(s*r,0,cap),clay);
      rod(v(s*w,-.096,z),v(0,-.096,h),.073,c,6);
    }
    quad(v(-r,0,cap),v(r,0,cap),v(0,0,h),v(0,0,h),clay);
    wall(-r,r,z,cap,clay,[windowBay(0,.421,z+.27,cap-.216,c)],1719);
  });
}
function attic(x,y,w,z,h,t,r,m,c) {
  brickGable(x,y,w,z,h,c);
  for(const s of [-1,1]) {
    const a=v(x,y+s*w,z),b=v(x+t,y+s*w,z),p=v(x,y,h),q=v(x+t,y,h);
    quad(a,b,q,p,m);
    rod(a,b,.062,c,6);
    for(let j=1;j<11;j++) {
      const k=j/11;
      rod(a.scale(1-k).add(p.scale(k)),b.scale(1-k).add(q.scale(k)),.015,lead,4);
    }
  }
  rod(v(x-.035,y,h),v(x+t,y,h),.074,m,6);
  quad(v(x+t,y-w,z),v(x+t,y+w,z),v(x+t,y,h),v(x+t,y,h),r);
}
// 17–21 Ross. Mixed projecting and inset doors on the irregular west
// face. The southern unit has a long flat rear wing and the deepest porch.
function eastTerrace() {
  group('17 to 21 Ross / terraced gables and side entry');
  const z=6.493,side={0:[-2.14,.127,2.401],2:[-3.89,-1.321,1.565,3.771],4:[.479],6:[0],12:[-3.512,.113,3.009],
    14:[-.911,1.256],15:[-2.991,.004,2.851],16:[-3.119,.551,2.873],17:[0],20:[-1.233,1.451]};
  outline(141183,z,tar,(i,b)=>{
    const holes=yardWindows(side[i]??[],ecru,z);
    if(i===11||i===7) {
      const north=i===11;
      holes.push(doorSet(north?.342:-.061,north?21:19,north?mahogany:lead,.494,{steps:north?5:4,wood:north}),
        windowBay(0,.452,4.195,5.839,ecru));
      canopy(north?.34:0,3.647,1.041,1.143,.355,ecru,warm);
    }
    if(i===9) {
      holes.push(windowBay(-.047,1.148,1.268,3.096,cream,{rise:.232,grid:4,count:3}),
        windowBay(-.047,1.021,4.042,5.754,ecru,{count:3}));
      for(const s of [-1,1])B(1.316*s,-.156,.863,1.573*s,.037,6.435,biscuit);
    }
    if(i===5) {
      holes.push(doorSet(-1.822,17,black,.537,{rail:lead,steps:5}),windowBay(-1.758,.466,4.077,5.729,ecru),
        windowBay(.821,1.061,1.311,3.149,ecru,{rise:.188,count:3}),windowBay(.821,.962,3.981,5.789,ecru));
      B(-2.657,-1.173,3.482,-.962,.012,3.626,lead);
      for(const u of [-2.538,-1.057])B(u,-1.08,.218,u+.092,-.981,3.518,lead);
      downlight(-1.803,-.696,3.479);
    }
    section(b,z,i===5?plum:i===11?biscuit:clay,holes,ecru,1719+i);
  });
  B(412.209,-502.914,z,421.913,-487.203,7.179,warm);
  ridge(412.136,422.764,-497.687,-487.235,7.126,9.09,warm,2.064);
  attic(411.012,-488.831,1.79,z,8.712,4.316,clay,warm,cream);
  attic(409.817,-492.517,2.334,z,8.911,6.622,clay,warm,ecru);
  attic(408.738,-500.137,2.734,z,9.007,7.913,plum,warm,ecru);
  ridge(422.837,427.585,-497.57,-488.642,z,7.913,warm,.559);
  B(423.11,-502.539,z,429.727,-497.521,z+.233,coal);
  B(429.73,-502.044,z,435.398,-497.712,z+.046,coal);
  stack(416.825,-494.428,7.914,9.624,lead);
  skylight(420.452,-499.752,7.182,.581,.311);
}
function singleVilla() {
  group('15 Ross / front gable and flat projecting staircase');
  const z=6.827,side={1:[-5.222,-2.947,.643,4.872],3:[-3.729,-.778,2.175,4.727],4:[-.888,1.067],
    6:[0],7:[-3.39,-.521,2.879],9:[0],11:[.097],12:[0],14:[-2.287,.165,2.792]};
  outline(141009,z,coal,(i,b)=>{
    const holes=yardWindows(side[i]??[],ecru,z);
    if(i===0) {
      holes.push(doorSet(.027,15,mahogany,.587,{rail:lead,wood:true,steps:6}),windowBay(.072,.488,4.259,5.979,cream));
      canopy(0,3.826,1.311,1.541,.466,ecru,lead);
      for(const s of [-1,1]) {
        B(s*1.029,-1.431,.224,s*1.151,-1.294,3.748,ecru);
        rod(v(s*1.062,-1.391,3.111),v(s*.462,-1.391,3.714),.041,ecru,6);
      }
    }
    if(i===17) {
      for(const u of [-1.298,1.246]) {
        holes.push(windowBay(u,.702,1.537,3.349,ecru,{count:2,rise:.246,grid:4}),
          windowBay(u,.667,4.314,6.157,ecru,{count:2}));
      }
      for(let j=0;j<22;j++)B(-b+j*.234,-.102,3.918,-b+j*.234+.129,.052,4.067,cream);
    }
    section(b,z,clay,holes,ecru,1500+i);
  });
  attic(410.483,-509.364,2.671,z,9.76,8.024,plum,lead,ecru);
  ridge(411.631,424.279,-512.38,-504.066,z,8.566,green,2.174);
  B(419.856,-512.344,z,424.863,-504.263,9.404,soot);
  B(419.812,-512.421,9.327,424.974,-504.219,9.519,pearl);
  B(420.067,-512.182,9.489,424.703,-504.513,9.582,tar);
  B(425.331,-510.874,z,435.058,-504.831,z+.194,coal);
  skylight(431.617,-507.313,z+.176,.641,.909);
  stack(417.31,-510.381,z,9.163);
}
export function collegeReturn() {
  group('215 College / south service wing, two flights and lane shed');
  // Only edge 2 shares the rear wall of 215 College. Edges 0 and 4
  // face the gardens beyond each end of the main wing. The two low
  // stair flights stop beside those returns, not in front of them.
  outline(141188,7.493,pearl,(i,b)=>{
    if(i===2)return;
    const holes=[];
    if(i===6) {
      holes.push(entry(-3.229,1.515,.146,2.648,{trim:silver,count:2}));
      for(const x of [-.682,1.483,3.648])holes.push(windowBay(x,.673,1.106,2.673,silver));
      for(const x of [-3.221,-.681,1.482,3.648])holes.push(windowBay(x,.681,4.481,6.106,silver));
      B(-4.381,-.963,2.729,-2.015,.087,2.883,concrete);
    } else if(i===8) {
      intake(-.938,0,1.027,1.847,1.61,silver);
      intake(.92,0,4.521,1.434,1.167,silver);
    }
    if(i===5||i===9)holes.push(entry(1.053,1.235,i===5?1.54:2.43,i===5?3.945:4.812,{trim:lead}));
    section(b,7.62,biscuit,holes,pearl,215+i);
    B(-b,-.094,7.523,b,.308,7.701,silver);
  });
  for(const [x,w,t,n,z] of [[436.481,2.182,-473.431,14,2.43],[454.102,2.421,-472.723,9,1.54]]) {
    const p=i=>v(x,t+i*.3,.11+(i+1)*(z-.11)/n);
    B(x-w/2,t+.296*n,-.04,x+w/2,-467.146,z,concrete);
    for(let j=0;j<n;j++) {
      const a=p(j);
      B(x-w/2,a.y,-.045,x+w/2,a.y+.302,a.z,concrete);
      B(x-w/2,a.y-.016,a.z-.061,x+w/2,a.y+.104,a.z+.004,silver);
      if(j%3===0)for(const s of [-1,1])pole(x+s*(w/2-.076),a.y,a.z,a.z+.947,.03,black,7);
    }
    for(const s of [-1,1]) {
      const d=v(s*(w/2-.076),0,.947);
      rod(p(0).add(d),p(n-1).add(d),.037,black,7);
      rod(p(n-1).add(d),v(x+d.x,-467.163,z+.947),.037,black,7);
    }
  }
  B(439.636,-472.993,7.492,442.241,-468.098,7.759,grey);
  B(441.62,-471.381,7.67,442.642,-469.87,8.061,silver);
  outline(141186,5.219,tar,(i,b)=>{
    const holes=i===2?[entry(.559,1.742,.154,2.836,{trim:lead,count:2,depth:.068})]:[];
    if(i===3)intake(-1.414,0,3.569,1.526,.768,lead);
    section(b,5.173,concrete,holes,silver,186+i);
  });
  B(442.702,-479.461,5.212,447.281,-473.332,5.246,coal);
}
export function rossSouth() {
  northTriplet();
  centrePair();
  deckPair();
  southTriplet();
  eastPair();
  eastTerrace();
  singleVilla();
  collegeReturn();
}
