import {bedfordRows,bedfordAt,bedfordWalk,bedfordDrive,bedfordLast,bedfordApron,lotSill} from '../../../simulation/campus/bedford-road.js';
import {courtDoors} from '../buildings/bloor/police-doors.js';
import { cutSlab, offLane } from './survey-cuts.js';
import { mask,outside } from './axis/joins.js';
import { station, atStation, throat, lip, bikeBand, turnHeight } from '../../../simulation/campus/bathurst-turn.js';
import { deckPaint } from './bloor-paint.js';
import { roadCuts } from '../../spadina/corridor-lots.js';
import { northRoads } from '../../../simulation/spadina.js';
import {aroundShaft} from '../buildings/bloor-annex/spadina-well.js';
import { brunswickPark } from '../buildings/bloor-annex/brunswick-park.js';
import { majorPark } from '../buildings/bloor-annex/major-park.js';
import { howlandPark } from '../buildings/bloor-annex/howland-park.js';
// The same curve drives tyres, road markings, storm inlets and the map.
// The ramp down from each raised bikeway ends before the intersecting lane.
import { axisAt, sightlineAxis, junctions, curbAt, bookshop, armX, walmer, southNormals, daltonDock } from '../../../simulation/campus/bloor-road.js';
import { crown } from '../../../simulation/campus/site-levels.js';
import { v, place, group, X, Y, B, rod, M, quad, zinc, charcoal, lead, inscription } from '../buildings/bloor/detail.js';
import { cycleStamp } from '../buildings/cycling.js';
import { Dice } from '../buildings/design.js';
import { southMast, southStrip } from './college.js';
import { pole } from '../core/geometry.js';

const asphalt = new M(0x565658,.0213), shoulder=new M(0x4d4d50,.0213), white=new M(0xdedacf,.118),
      grout=new M(0x777370,.0214), granite=new M(0xb9b5ab,.0214), green=new M(0x4e8b76,.0219),
      yellow=new M(0xe0b260,.13), iron=new M(0x414143,.358), rubber=new M(0x353639,.16);
const pair=[-1,1];
const bathurst=junctions.find(j=>j.south==='Bathurst St').x;
const railCentre=1.56,railGauge=.748,railHalf=.092;
const tracks=pair.flatMap(s=>pair.map(d=>{
  const x=bathurst+s*railCentre+d*railGauge,y=axisAt(x);
  const l=x-railHalf-.001,r=x+railHalf+.001;
  return mask([v(l,y-16),v(r,y-16),v(r,y+16),v(l,y+16)]);
}));
const westWell=bookshop.origin-bookshop.end, eastWell=bookshop.origin-bookshop.start;
const turns=[
  [-546,-507,1,'right'],[-480,-445,-1,'right'],[-59,-14,1,'left'],[81,110,1,'left'],
  [140,185,-1,'left'],[287,309,1,'left'],[328,345,-1,'left'],[429,448,1,'left'],
  [472,506,-1,'left'],[596,625,-1,'left'],[626,654,1,'left'],[878,924,1,'left'],
  [952,983,-1,'left'],[1288,1318,1,'left']
];
function stripe(a,b,l,r,z,t,m) {
  quad(v(a,axisAt(a)+l,z),v(b,axisAt(b)+l,z),v(b,axisAt(b)+r,t),v(a,axisAt(a)+r,t),m);
}
function tile(a,b,l,r,z,m) { stripe(Math.min(a,b),Math.max(a,b),Math.min(l,r),Math.max(l,r),z,z,m); }
function nearest(x,s) {
  let d=Infinity;
  for(const j of junctions) if((s<0?j.south:j.north)) d=Math.min(d,Math.abs((s>0&&j.north==="Walmer Rd"?walmer[1][0]:j.x)-x)-j.r);
  return d;
}
import { trackAt, bayAt } from '../../../simulation/campus/bloor-road.js';
// Use the actual offset of the Walmer mouth, not Robert's opposite centre.
const cycleHeight = (x,s) => .082 + Math.min(1,Math.max(0,(nearest(x,s)-1.5)/3.8)) * (x>1237?.021:.058);
// The returning walk owns the corner where it meets the main footway.
// Use the very same normals as the curb. Do not clip a rectangular notch
// across Walmer's bend or leave pavers protruding across its zebra.
function cornerCuts(){
  const cuts=[];
  // The station frontage and One Bedford meet on the surveyed nose.
  const bedEdge=x=>v(x,axisAt(x)+curbAt(x));
  for(const [l,r] of [[654.941,664.19],[664.19,673.2],[673.2,675.86]])
    cuts.push(mask([bedEdge(l),bedEdge(r),v(r,643.5),v(l,643.5)]));
  for(const {x,r,left,right,end,walk} of southNormals){
    const a=x-r-walk,b=x+r+walk;
    cuts.push(mask([v(left-walk,end),v(right+walk,end),
      v(b,axisAt(b)-curbAt(b)),v(a,axisAt(a)-curbAt(a))]));
  }
  // Flare to the measured Spadina tracks. The eastern lip moves
  // 3.11 m before it meets the Sussex-owned slab at 613.76.
  const a=116.10-2.78,b=132.62+2.78;
  cuts.push(mask([v(114.85,613.76),v(138.51,613.76),
    v(b,axisAt(b)-curbAt(b)),v(a,axisAt(a)-curbAt(a))]));
  const j=junctions.find(j=>j.north==='Walmer Rd');
  const c=j.r+2.08;
  for(let i=1;i<3;i++){
    const [x,y]=walmer[i],[u,t]=walmer[i+1];
    const row=q=>i===1?axisAt(q)+curbAt(q):y;
    cuts.push(mask([v(x-c,row(x-c)),v(x+c,row(x+c)),v(u+c,t),v(u-c,t)]));
  }
  return cuts;
}
const returns=cornerCuts();
function carriageway(l,r,ink) {
  const rng=new Dice(81161+Math.floor(l*31));
  const n=Math.ceil((r-l)/1.612);
  for(let i=0;i<n;i++) {
    const a=l+(r-l)*i/n, b=l+(r-l)*(i+1)/n,x=(a+b)*.5;
    const road=curbAt(x), track=trackAt(x), bay=bayAt(x);
    const junction=Math.min(nearest(x,-1),nearest(x,1));
    const crossing=junction<.05;
    for(const s of pair) {
      const dist=nearest(x,s);
      const d=station(x,s),pocket=d>=0&&d<lip;
      let walk=false;
      const points=(l,r,m)=>{
        const p=s>0?[l(a),l(b),r(b),r(a)]:[l(a),r(a),r(b),l(b)];
        if(walk&&returns.some(c=>c.left<b&&c.right>a))return outside(p,m,returns);
        if(!walk&&m!==green&&m!==white)ink.record(p);
        // A later crossing must respect this white bike-lane edge.
        if(m===white)ink.reserve(p);
        if(Math.abs(x-bathurst)<5&&(m===green||m===white))
          return outside(p,m,tracks);
        quad(...p,m);
      };
      const surface=(u,d,h=0)=>v(u,axisAt(u)+s*d,crown(d)+h);
      const through=dist<.05;
      points(u=>surface(u,0),u=>surface(u,through?curbAt(u):bayAt(u)),asphalt);
      if (junction>4.75) {
        // A panel midpoint outside the stop bar is insufficient. Clip
        // both ends of the centreline to the approach normal.
        const margin=u=>Math.max(0,4.83-Math.min(nearest(u,-1),nearest(u,1)));
        const left=a+margin(a),right=b-margin(b);
        if(right-left>.012)tile(left,right,s*.055,s*.151,crown(.1)+.004,yellow);
        const turn=turns.some(([lo,hi,dir,type])=>type==='left'&&lo<=x&&x<=hi&&s===-dir);
        if (junction>5.2 && (turn || x>490 && x<905) && i%3!==0) tile(a,b,s*3.08,s*3.184,crown(3.13)+.004,white);
      }
      if(through) {
        // The cycle crossing is paint on the road crown, not a flat deck.
        if(d>=-14.1&&d<0){
          // Riders cross from the split approach to the far kerb.
          const edge=(u,side,h,w=0)=>{
            const [q,b]=bikeBand(station(u,s));
            return surface(u,q+side*b+w,h);
          };
          points(u=>edge(u,-1,.004),u=>edge(u,1,.004),green);
          if(i%2)for(const hand of pair)
            points(u=>edge(u,hand,.009,-.066),u=>edge(u,hand,.009,.066),white);
          continue;
        }
        points(u=>surface(u,curbAt(u)-1.74,.004),u=>surface(u,curbAt(u)-.09,.004),green);
        if(i%2)for(const q of [1.78,.081])
          points(u=>surface(u,curbAt(u)-q-.074,.009),u=>surface(u,curbAt(u)-q+.074,.009),white);
        continue;
      }
      const z0=cycleHeight(a,s),z1=cycleHeight(b,s);
      const deck=(u,t,z)=>v(u,axisAt(u)+s*t,z);
      const section=(f,g,h,k,m)=>points(u=>deck(u,f(u),u===a?h:k),u=>deck(u,g(u),u===a?h:k),m);
      if(pocket){
        // The protected kerb descends before the crossover. No raised
        // island or flex post continues through a right-turn trajectory.
        const edge=(u,off)=>{
          const q=off(u);
          return deck(u,q,turnHeight(u,s,q));
        };
        if(d<throat)points(u=>surface(u,bayAt(u)),u=>surface(u,curbAt(u)),asphalt);
        else {
          const seam=u=>deck(u,trackAt(u),turnHeight(u,s,trackAt(u),true));
          points(u=>edge(u,bayAt),seam,granite);
          points(u=>edge(u,trackAt),u=>edge(u,curbAt),shoulder);
        }
        for(const off of [bayAt,curbAt]){
          if(off===bayAt&&d<throat)continue;
          const base=u=>off===bayAt?crown(off(u)):.178;
          const p=[deck(a,off(a),base(a)),deck(b,off(b),base(b)),edge(b,off),edge(a,off)];
          quad(...(s>0?p.reverse():p),grout);
        }
      }else{
        section(trackAt,curbAt,z0,z1,shoulder);
        section(bayAt,trackAt,z0+.003,z1+.003,dist>4?granite:shoulder);
        for(const off of [bayAt,curbAt]){
          const base=u=>off===bayAt?crown(off(u)):.178;
          const p=[deck(a,off(a),base(a)),deck(b,off(b),base(b)),deck(b,off(b),z1),deck(a,off(a),z0)];
          quad(...(s>0?p.reverse():p),grout);
        }
      }
      if(!pocket && dist>5 && i%10===3 && (x<97||x>673&&x<916||x>1238)){
        const y=axisAt(x)+s*(track-.18);
        B(x-.155,y-.089,z0,x+.155,y+.089,z0+.046,rubber);
        pole(x,y,z0+.03,z0+.794,.044,white,7);
        for(const k of [.49,.624])pole(x,y,z0+k,z0+k+.07,.046,new M(0xb6c0bc,.54),7);
      }
      if (!pocket && dist>5.5 && i%14===1) {
        const h=crown(bay-.215)+.007;
        tile(a,a+.7,s*(bay-.42),s*bay,h,iron);
        const l=s*bay-(s>0?.42:0),r=l+.42;
        ink.reserve([v(a,axisAt(a)+l),v(a+.7,axisAt(a+.7)+l),
          v(a+.7,axisAt(a+.7)+r),v(a,axisAt(a)+r)]);
        for(let k=0;k<9;k++)tile(a+.037+k*.074,a+.067+k*.074,s*(bay-.38),s*(bay-.023),h+.005,zinc);
      }
      walk=true;
      const well=s<0 && x>westWell && x<eastWell;
      const width=well ? axisAt(x)-bookshop.lip : x<116 ? 10.95 : x<490 ? (s<0?14.1:12.45) : x<1238 ? (s<0?10.57:12.25) : x<1450?16.4:17.58;
      const slabs=Math.ceil((width-road-.24)/(x>938?.95:1.63));
      points(u=>deck(u,curbAt(u),.17),u=>deck(u,width,.17),grout);
      const slope=t=>Math.min(.18,.103+Math.abs(t-2.42)*.031);
      const sa=nearest(a,s),sb=nearest(b,s);
      section(curbAt,u=>curbAt(u)+.248,slope(sa),slope(sb),granite);
      for(let k=0;k<slabs;k++){
        const slab=(u,i)=>curbAt(u)+.248+i*(width-curbAt(u)-.248)/slabs;
        const paint=new M(rng.tint(x>938&&x<1544?0x969291:0xb6afa6,.047),.0214);
        const edge=(u,i,d)=>{ const q=u===a?a+.006:b-.006; return deck(q,slab(q,i)+d,.178); };
        points(u=>edge(u,k,.005),u=>edge(u,k+1,-.005),paint);
      }
      if(i%17===(s>0?6:13) && !crossing && b-a>1.02) {
        // Real covers follow the local crossfall, including the bars.
        const l=Math.min(s*1.4,s*2.73),r=Math.max(s*1.4,s*2.73),q=s*2.26;
        stripe(a+.12,b-.09,l,r,crown(l)+.002,crown(r)+.002,new M(0x49494a,.0213));
        const center=v(x,axisAt(x)+q,crown(q)+.002);
        const grade=(axisAt(b)-axisAt(a))/(b-a);
        const normal=v(-.011*s*grade,.011*s,1).unit();
        const radius=.307,sides=18;
        ink.cover(center,radius,sides);
        rod(center,center.add(normal.scale(.004)),radius,iron,sides);
        for(let k=-3;k<=3;k++){
          const line=u=>v(u,axisAt(u)+q+.056*k,crown(q+.056*k)+.008);
          southStrip(line(x-.19),line(x+.19),.015,lead);
        }
      }
    }
  }
}

function dots(x,y,z,dir) {
  place(v(x,y,z),dir,()=>{
    B(-.78,-.305,-.005,.78,.305,.009,new M(0x78443a,.0219));
    const paint = new M(0xb47158,.0219);
    for(let i=-10;i<=10;i++)for(let j=-3;j<=3;j++) {
      const a=i*.072,b=j*.076;
      // Truncated rather than spherical. Separate top and return.
      quad(v(a-.014,b-.014,.015),v(a+.014,b-.014,.015),v(a+.014,b+.014,.015),v(a-.014,b+.014,.015),paint);
      quad(v(a-.018,b-.018,.008),v(a+.018,b-.018,.008),v(a+.014,b-.014,.015),v(a-.014,b-.014,.015),iron);
    }
  });
}
// One continuous deck from the signal to the north normal. The TTC
// outlet and station apron run down to the same edge as the through lane.
function bedfordStreet(){
  const first=bedfordRows[0][0];
  const stamps=[...bedfordRows.map(r=>r[0]),659.94,683.91,...bedfordApron,718.219];
  for(let y=643.19;y<bedfordLast;y+=1.76)stamps.push(y);
  const rows=stamps.sort((a,b)=>a-b);
  const pos=(x,y,z)=>v(x,y===first?axisAt(x)+curbAt(x):y,z);
  const tile=(a,b,c,d,m)=>quad(a,b,c,d,m);
  for(let i=1;i<rows.length;i++){
    const a=bedfordAt(rows[i-1]),b=bedfordAt(rows[i]),mid=(a[0]+b[0])/2;
    const point=(q,t,h=0)=>pos(q[1]+(q[2]-q[1])*t,q[0],q[3]+h);
    const band=(l,r,h,m)=>tile(point(a,l,h),point(a,r,h),point(b,r,h),point(b,l,h),m);
    // The through strip has a vertex at x=664.19 on the common normal.
    band(0,.5,0,asphalt);
    band(.5,1,0,asphalt);
    for(const side of pair){
      const col=side<0?1:2;
      const walk=(q,t,z)=>pos(q[col]+side*t,q[0],z);
      const outer=q=>{
        const taper=side<0?mid>733.18:mid>718.219;
        if(taper)return [q[col]+side*2.079, Math.min(.198,q[3]+.041)];
        return bedfordWalk(mid,side);
      };
      const rim=q=>pos(outer(q)[0],q[0],outer(q)[1]);
      const slab=(f,g,m)=>quad(...(side<0?[g(a),f(a),f(b),g(b)]:[f(a),g(a),g(b),f(b)]),m);
      const lip=q=>walk(q,0,q[3]);
      if(side<0&&bedfordDrive(mid)){
        slab(lip,rim,mid>710?asphalt:grout);
        continue;
      }
      if(side>0&&mid>bedfordApron[0]&&mid<bedfordApron.at(-1)){
        // The whole 12517 gate is open. Only the kerb wings return to
        // full height, from the top and underside of the lip separately.
        const edge=(q,d,k)=>walk(q,d,lotSill(q[0],d,k));
        const top=q=>edge(q,0,true),lipEnd=q=>edge(q,.18,true);
        const sill=q=>edge(q,.18,false),back=q=>edge(q,outer(q)[0]-q[col],false);
        if(mid<704.23||mid>715.85){
          slab(lip,top,grout);slab(top,lipEnd,granite);
          slab(lipEnd,sill,grout);slab(sill,back,grout);
        }else slab(lip,back,grout);
        continue;
      }
      const top=q=>walk(q,0,outer(q)[1]+.021);
      const kerb=q=>walk(q,.18,outer(q)[1]+.021);
      const sill=q=>walk(q,.18,outer(q)[1]);
      slab(lip,top,grout);slab(top,kerb,granite);slab(kerb,sill,grout);
      slab(sill,rim,grout);
      if(a[0]>=641.782&&b[0]-a[0]>.09){
        const cut=bedfordAt(a[0]+.016);
        const seam=(q,t)=>walk(q,t,outer(q)[1]+.004);
        const line=[seam(a,.18),seam(a,Math.abs(outer(a)[0]-a[col])),seam(cut,Math.abs(outer(cut)[0]-cut[col])),seam(cut,.18)];
        quad(...(side<0?line.reverse():line),granite);
      }
    }
  }
  const paint=(y,u,l,r,m)=>{
    const edge=(q,t)=>v(q[1]+(q[2]-q[1])*t,q[0],q[3]+.007);
    const cuts=[y,...rows.filter(t=>t>y+.00001&&t<u-.00001),u];
    for(let i=1;i<cuts.length;i++){
      const a=bedfordAt(cuts[i-1]),b=bedfordAt(cuts[i]);
      tile(edge(a,l),edge(a,r),edge(b,r),edge(b,l),m);
    }
  };
  for(let n=0;n<11;n++)paint(first+.5,first+3.56,(n+.24)/11,(n+.68)/11,white);
  paint(641.33,641.73,0,.489,white);
  paint(642.13,688.55,.495,.503,yellow);
  paint(688.55,709.43,.55,.558,yellow);
  for(let y=724.82;y<bedfordLast-2.15;y+=4.327)paint(y,y+2.15,.495,.505,yellow);
}

function intersection(j,ink) {
  const {x,y,r,lights,south,north,length}=j;
  if(x===937.64)return; // dedicated Queen's Park junction
  group('Bloor / '+(south||north)+(north && south && north!==south?' & '+north:''));
  // Keep each park in its actual intersection group. The measured
  // streets and the models use the same world coordinates.
  if(north==='Brunswick Ave')brunswickPark();
  if(north==='Howland Ave')howlandPark();
  if(south==='Major St')majorPark();
  const width=curbAt(x);
  for(const s of pair) {
    const street=s>0?north:south;
    if(!street)continue;
    const reach=x===1555.91?19:s<0?j.southLength:length;
    const bathurstSouth=x===-495.7&&s<0;
    const pavement=x===-495.7?2.95:r<2?.69:r>5?3.16:2.08;
    
    // The old roadways already have a survey on each campus approach.
    const repair=s>0 && [124.36,219.95,318.36,460.03,664.19,1237.07,1330.34].includes(x);
    // St Thomas already has a surveyed 9.14 m carriageway and zebra
    // crossing south of y=621.36. Join that edge instead of covering it.
    const stThomas = street==='St Thomas St';
    const spadinaSouth = s<0&&x===124.36;
    const old=x>100&&x<1400&&!repair, limit=spadinaSouth?y-613.76:stThomas?y-621.36:old?Math.min(18,reach):reach;
    
    const bend=s>0 && north==='Walmer Rd';
    const normal=s<0&&southNormals.find(m=>m.x===x);
    const dalton=street==='Dalton Rd';
    const {left,right,start,flat,stop,end}=daltonDock;
    const stand=dalton?[v(right,start,.133),v(right,end,.133),v(left,stop,.133),v(left,flat,.133)]:null;
    if(dalton){
      quad(...stand,new M(0x514f50,.0214));
      // Mitre the three painted edges of the Dalton dock at their
      // actual skew angles. Do not paint across the unmarked entrance.
      const line=[stand[0],stand[3],stand[2],stand[1]].map(p=>p.add(v(0,0,.005)));
      const normals=line.slice(1).map((p,i)=>v(line[i].y-p.y,p.x-line[i].x).unit());
      const offsets=line.map((_,i)=>{
        const a=normals[i-1]??normals[0],b=normals[i]??a;
        return a.add(b).scale(.0405/(1+a.x*b.x+a.y*b.y));
      });
      for(let i=1;i<line.length;i++){
        const a=line[i-1],b=line[i],u=offsets[i-1],t=offsets[i];
        quad(a.sub(u),b.sub(t),b.add(t),a.add(u),white);
      }
    }
    if(street==='Albany Ave'){
      // Between the actual face of the west wall and the normal footway.
      cutSlab(-402.71,641.21,.036,-398.47,658.44,.174,grout);
      for(let i=0;i<11;i++){
        const a=641.21+i*17.23/11;
        cutSlab(-402.71,a,.174,-398.47,a+17.23/11-.012,.181,new M(0xaca8a1,.0214));
      }
    }
    const recesses=[];
    const recess=(l,b,r,t)=>recesses.push(mask([v(l,b),v(r,b),v(r,t),v(l,t)]));
    if(s>0&&courtDoors[street])recess(...courtDoors[street]);
    if(street==='Markham St'&&s>0)recess(-595.14,698.181,-590.656,700.516);
    const strip=(a,b,c,d,h,m)=>{
      // The new curved west return owns this end of Bellair's sidewalk.
      if(street==='Bellair St'&&s>0&&a<0&&b<0){
        d=Math.min(d,717.94-y);
        if(d<=c)return;
      }
      if(x===1330.34&&s>0){
        const bay=t=>x-2.056*(t-width)/(reach-width);
        const l=Math.min(a,b),r=Math.max(a,b);
        offLane([v(bay(c)+l,y+c,h),v(bay(c)+r,y+c,h),v(bay(d)+r,y+d,h),v(bay(d)+l,y+d,h)],m);
        return;
      }
      if(!bend)return cutSlab(x+a,y+s*c,.036,x+b,y+s*d,h,m,recesses);
      const lo=Math.min(a,b),hi=Math.max(a,b);
      const breaks=[y+c,...walmer.map(p=>p[1]).filter(row=>row>y+c&&row<y+d),y+d];
      for(let k=1;k<breaks.length;k++){
        const u=breaks[k-1],t=breaks[k],f=armX(j,s,u),g=armX(j,s,t);
        const start=a=>v(a,Math.abs(u-walmer[1][1])<1e-6?axisAt(a)+curbAt(a):u,h);
        offLane([start(f+lo),start(f+hi),v(g+hi,t,h),v(g+lo,t,h)],m);
      }
    };
    // One shared edge for the through road and the side approach. The
    // section at the kerb follows Bloor's slope and local flare, reaching
    // the previous surveyed grade by the far edge of the first crosswalk.
    const level=street==='Loretto Lane'?.134:normal?normal.z:spadinaSouth?.164:stThomas?.109:old||repair?.186:.133;
    const approach=(a,b,c,d,h,m)=>{
      const pos=(u,t)=>{
        const f=Math.min(1,Math.max(0,(t-width)/(stThomas||spadinaSouth||normal?limit-width:4.28)));
        const mid=bend?armX(j,s,y+t):x===1330.34&&s>0?x-2.056*(t-width)/(reach-width):x;
        const at=spadinaSouth?x+u+f*(126.68-x+u*(9.05/r-1)):normal?normal.at(u,f):mid+u;
        if(t<width)return v(at,axisAt(at)+s*t*curbAt(at)/width,crown(t*curbAt(at)/width)+h);
        const edge=axisAt(at)+s*curbAt(at);
        return v(at,bend&&t>width+.00001?y+t:edge+(y+s*width-edge)*f+s*(t-width),crown(curbAt(at))*(1-f)+level*f+h);
      };
      const rows=[c,width,width+4.28,...(bend?walmer.map(p=>p[1]-y):[]),d]
        .filter(t=>t>=c&&t<=d).sort((a,b)=>a-b);
      for(let n=1;n<rows.length;n++){
        const l=rows[n-1],u=rows[n];
        if (u-l<.0001) continue;
        const pts=[pos(a,l),pos(b,l),pos(b,u),pos(a,u)];
        if(dalton&&m===asphalt)outside(pts,m,[mask(stand)]);
        else if(x===bathurst&&m===white)outside(s>0?pts:pts.reverse(),m,tracks);
        else quad(...(s>0?pts:pts.reverse()),m);
      }
    };
    // Split at every bend or width station along the joining kerb.
    const centre=bend?walmer[1][0]:x;
    const splits=[-r,r,...[102,125,1410,1440,...sightlineAxis.map(p=>p[0])]
      .map(p=>p-centre).filter(p=>p>-r&&p<r)].sort((a,b)=>a-b);
    const bedford=street==='Bedford Rd';
    if(bedford)bedfordStreet();
    else for(let n=1;n<splits.length;n++) approach(splits[n-1],splits[n],width,limit,0,asphalt);
    if(dalton)approach(-r+.08,r-.08,width+4.28,width+4.68,.006,white);
    if(r>2.3&&!stThomas&&!dalton&&!bedford) {
      for(let t=-r+.12;t<r-.18;t+=.85)approach(t,Math.min(r,t+.39),width+.46,width+3.54,.007,white);
      if(lights)approach(s<0?.14:-r,s<0?r:-.14,width+4.28,width+4.68,.007,white);
      if(street!=='Albany Ave')for(let u=width+5;u<limit;u+=3.7)approach(-.057,.057,u,Math.min(limit,u+2.26),.007,yellow);
    }
    for(const hand of pair){
      if(normal){
        const a=x+hand*r,b=normal.at(hand*r,1);
        const low=normal.z===.109?.176:.166;
        const point=(p,d,h)=>v(p+d*hand,p===a?axisAt(p+d*hand)-curbAt(p+d*hand):normal.end,h);
        const band=(l,t,z,h,m)=>{
          const q=[point(b,l,h),point(b,t,h),point(a,t,z),point(a,l,z)];
          quad(...(hand<0?q.reverse():q),m);
        };
        band(0,.21,.178,low+.012,granite);
        band(.21,normal.walk,.178,low,grout);
        const q=[point(a,0,crown(curbAt(a))),point(b,0,normal.z),point(b,0,low+.012),point(a,0,.178)];
        quad(...(hand<0?q:q.reverse()),grout);
      }
      if(spadinaSouth){
        const from=x+hand*r,to=126.68+hand*9.05,low=613.76;
        const foot=(a,d,h)=>v(a+hand*d,a===from?axisAt(a+hand*d)-curbAt(a+hand*d):low,h);
        const band=(l,u,z,h,m)=>{
          const q=[foot(to,l,h),foot(to,u,h),foot(from,u,z),foot(from,l,z)];
          quad(...(hand<0?q.reverse():q),m);
        };
        band(0,.19,.178,.211,granite);
        band(.19,2.78,.178,.203,grout);
        const q=[foot(from,0,crown(curbAt(from))),foot(to,0,.164),foot(to,0,.211),foot(from,0,.178)];
        quad(...(hand<0?q:q.reverse()),grout);
      }
      if(!old&&!bedford) {
        const first=bend?width:width+.4;
        const curbBreak=bathurstSouth?y-478.95:Infinity;
        for(const [u,t] of bathurstSouth?[[width+.4,curbBreak-5.5],[curbBreak+5.5,reach]]:[[first,reach]])
          strip(hand*r,hand*(r+pavement),u,t,repair?.191:.174,grout);
        for(let q=first;q<reach;q+=1.63) {
          if(Math.abs(q+.815-curbBreak)<6.3)continue;
          strip(hand*(r+.012),hand*(r+.21),q,Math.min(reach,q+1.618),repair?.204:.185,granite);
          strip(hand*(r+.222),hand*(r+pavement),q,Math.min(reach,q+1.618),repair?.199:.181,new M(0xaca8a1,.0214));
        }
      }
      if(r<2.3) continue;
      const a=armX(j,s,y+s*(width+.65))+hand*(r+2.13);
      dots(a,axisAt(a)+s*(curbAt(a)+.65),.182,X.scale(s));
    }
    const base=armX(j,s,y+s*(width+1.28)),a=base+s*(r+1.051),b=base-s*(r+1.17);
    if(r>2.3){
      southMast(v(a,axisAt(a)+s*(width+1.33)),X.scale(s),street.toUpperCase(),lights,true);
      southMast(v(b,axisAt(b)+s*(width+1.23)),Y.scale(s),b>1555.91?'BLOOR ST E':'BLOOR ST W',lights,true);
    }
    if(x===1330.34&&s>0)cumberland();
    if(bend)walmerApron();
    if(bathurstSouth){
      // At the first cross street south of B.streets the two sidewalks
      // break for drive-throughs. Keep the rails above the crossing.
      for(const hand of pair){
        const edge=x+hand*r, end=x+hand*99;
        B(edge,473.44,.045,end,484.45,.134,asphalt);
        for(const z of [-1,1]){
          const row=z>0?484.45:473.44;
          // Loretto terminates on the north edge of Lennox. Keep
          // the full-width driveway open through both sidewalk layers.
          const throat=z===1&&hand===1?[mask([v(-447.04,484.45),v(-441.84,484.45),
            v(-441.84,486.65),v(-447.04,486.65)])]:[];
          cutSlab(edge+hand*3.03,row,.057,end,row+z*2.17,.177,grout,throat);
          for(let q=3.13;q<98;q+=1.627){
            cutSlab(edge+hand*q,row,.093,edge+hand*(q+1.613),row+z*2.16,.183,granite,throat);
          }
        }
        for(let u=474;u<484.36;u+=.83)B(edge+hand*.28,u,.12,edge+hand*3.51,u+.36,.143,white);
        for(const row of [470.69,487.32]){
          pole(edge+hand*.611,row,.183,6.04,.074,zinc,9);
          B(edge+hand*.611-.178,row-.19,4.02,edge+hand*.611+.178,row+.19,5.139,yellow);
          for(let i=0;i<3;i++)for(const end of pair){
            const f=v(edge+hand*.611,row+end*.183,4.204+i*.353);
            rod(f,f.add(v(0,end*.059,0)),.134,charcoal,10);
          }
        }
      }
      B(-485.84,488.65,.069,-475.33,505.97,.153,asphalt);
      for(let j=0;j<=6;j++)B(-481.98,489.8+j*2.58,.148,-476.34,489.87+j*2.58,.16,white);
    }
    // 511 Bathurst rails continue into the station throat.
    if(x===bathurst) {
      for(const t of [-railCentre,railCentre]) {
        for(const g of [-railGauge,railGauge]) {
          approach(t+g-railHalf,t+g+railHalf,0,reach,.014,iron);
          approach(t+g-.043,t+g+.024,0,reach,.019,zinc);
        }
        for(let q=0;q<reach;q+=21){
          const p=v(x+t,y+s*q,5.92);
          rod(p,v(x+t,y+s*Math.min(reach,q+21),5.92),.016,lead,5);
        }
      }
      for(let q=18;q<reach;q+=31) {
        const row=y+s*q;
        for(const side of pair)pole(x+side*(r+.68),row,.156,7.63,.094,zinc,10);
        for(const side of pair)rod(v(x+side*(r+.68),row,7.04),v(x,row,5.77),.018,lead,5);
      }
    }
  }
  if(!lights)return;
  if(x===1555.91){
    // Keep both diagonals. Reserve them before painting the next pair
    // and the straight crossings at either side of the intersection.
    for(const d of pair)for(const edge of pair){
      const pt=(t,w)=>v(x+t*d,axisAt(x+t*d)+t*.784+edge*1.54+w);
      for(const [a,b] of [[-7.06,0],[0,7.06]]){
        const p=[pt(a,0),pt(b,0),pt(b,.191),pt(a,.191)];
        if(d<0)p.reverse();
        ink.paint(p,white,.007);
        ink.reserve(p);
      }
    }
  }
  for(const s of pair) {
    const a=x+s*(r+.55),b=a+s*3.25;
    const p=(u,q)=>v(u,axisAt(u)+q);
    for(let k=-width+.11;k<width-.1;k+=.854) {
      const f=Math.min(k+.409,width),l=Math.min(a,b),t=Math.max(a,b);
      ink.paint([p(l,k),p(t,k),p(t,f),p(l,f)],white,.006);
    }
    const l=x+s*(r+4.38),q=x===-495.7?width-.16:width-2.23,lo=Math.min(0,s*q),hi=Math.max(0,s*q);
    ink.paint([p(l,lo),p(l+.35,lo),p(l+.35,hi),p(l,hi)],white);
  }
}
function laneMarkings(ink) {
  for(const [lo,hi,d,turn] of turns) {
    const x=turn==='right'?atStation(10.52,-d):d>0?hi-7:lo+7;
    const y=turn==='left'?-1.51:-4.71,hand=turn==='left'?1:-1;
    const p=(u,q)=>v(x+d*u,axisAt(x+d*u)+d*(y+q*hand));
    const arrow=(...q)=>ink.paint(hand>0?q:q.reverse(),white);
    const a=p(.25,-.08),b=p(.20,.08),c=p(.72,.18),e=p(.47,.32);
    arrow(p(-2,-.08),a,b,p(-2,.08));
    arrow(a,c,e,b);
    arrow(c,p(.72,.70),p(.47,.70),e);
    arrow(p(.20,.70),p(.98,.70),p(.59,1.20));
  }
  // Keep the cycle crossing inside the right-turn pocket on both
  // approaches. The dashed outer boundary lets vehicles cross the lane.
  for(const s of pair){
    const band=(d,h,w)=>{
      const x=atStation(d,s),[q,b]=bikeBand(d);
      return v(x,axisAt(x)+s*(q+h*b+w));
    };
    const stripe=(a,b,m,h,edge=null)=>{
      const line=edge===null?
        [band(a,-1,0),band(b,-1,0),band(b,1,0),band(a,1,0)]:
        [band(a,edge,-.05),band(b,edge,-.05),band(b,edge,.05),band(a,edge,.05)];
      ink.paint(line,m,h);
    };
    stripe(4.92,14.6,white,.006,-1);
    stripe(4.92,14.6,white,.006,1);
    for(let i=0;i<6;i++){
      const d=14.6+i*(throat-14.6)/6;
      stripe(d,d+1.83,green,.004);
      for(const side of pair)stripe(d,d+1.83,white,.009,side);
    }
  }
  for(const s of pair) for(let x=-587;x<1699;x+=35.7) {
    if(nearest(x,s)<7)continue;
    const d=station(x,s),pocket=d>=0&&d<throat;
    const q=pocket?bikeBand(d)[0]:curbAt(x)-.84;
    cycleStamp(v(x,axisAt(x)+s*q,(pocket?crown(q):cycleHeight(x,s))+.007),
      v(2,axisAt(x+1)-axisAt(x-1)).unit().scale(-s));
    // Miter both boundaries of the 68 mm diamond. Independent square
    // strips overlap on all four vertices and miss the ramp crossfall.
    const width=.034*Math.hypot(.805,.35)/(.805*.35);
    const ring=f=>[[.805,0],[0,.35],[-.805,0],[0,-.35]].map(([a,b])=>{
      const u=x+s*(2.31+a*f);
      return v(u,axisAt(u)+s*(q+b*f));
    });
    const outer=ring(1+width),inner=ring(1-width);
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      ink.paint([outer[i],outer[j],inner[j],inner[i]],white,.008);
    }
  }
}

export function bloorCarriageway() {
  const ink=deckPaint();
  group('Bloor / roadbed, cycle tracks and raised footways');
  // Render to a short run-out on either side of the requested limits.
  for(let i=1;i<sightlineAxis.length;i++) {
    const l=sightlineAxis[i-1][0],r=sightlineAxis[i][0],boundaries=[l,r];
    for(const {x,r:half} of junctions) for(const s of pair) {
      const a=x+half*s;
      if(a>l&&a<r)boundaries.push(a);
    }
    const bend=junctions.find(j=>j.north==="Walmer Rd");
    for(const x of [102,125,1410,1440,westWell,eastWell,walmer[1][0]-bend.r,walmer[1][0]+bend.r])
      if(x>l&&x<r)boundaries.push(x);
    for(const side of pair)for(const d of [throat,lip]){
      const u=atStation(d,side);
      if(u>l&&u<r)boundaries.push(u);
    }
    boundaries.sort((x,y)=>x-y);
    for(let j=1;j<boundaries.length;j++)carriageway(boundaries[j-1],boundaries[j],ink);
  }
  // Walmer's descent into the Annex drops below the previous flat fill.
  // Apply the same cut on both sides of each backing tile and the stair.
  const northCuts=roadCuts(northRoads,(r,w)=>r+Math.min(.16,w))
    .filter(q=>q.b<758&&q.l<116).map(q=>mask(q.ring.map(p=>v(...p))));
  const fill=(x,y,z,u,t,h,m)=>cutSlab(x,y,z,u,t,h,m,northCuts);
  for(const [a,b,u=502,t=757] of [[-801,westWell],[eastWell,115],[-595,-395,375,502],[1400,1862],
    [westWell,eastWell,510,613],[westWell,eastWell,bookshop.lip,750]]) {
    for(let x=a;x<b;x+=22)for(let y=u;y<t;y+=24)
      aroundShaft(fill,x,y,-.087,Math.min(x+22,b),Math.min(y+24,t),.053,new M(0x8a8378,.0214));
  }
  laneMarkings(ink);
  junctions.forEach(j=>intersection(j,ink));
}

// Reproduce the parent transform before selecting a nested group.
export { bloorCarriageway as previewGroup };
// Continue from the approach to the surveyed OSM Bay / Cumberland crossing.
// The existing Yonge corridor supplies the pavement east of x=1352.
function cumberland(){
  B(1314.72,693.71,.072,1319.712,722.967,.166,grout);
  const x=y=>1328.13-(y-729.41)*.014;
  for(const [a,b]of [[719.12,725.41],[725.41,733.41],[733.41,817.22]]){
    const band=(l,r,z,m,u=a,t=b)=>{
      const p=q=>q<725.41?1328.284+(q-719.12)*(x(725.41)-1328.284)/6.29:x(q);
      quad(v(p(u)+l,u,z),v(p(u)+r,u,z),v(p(t)+r,t,z),v(p(t)+l,t,z),m);
    };
    band(-7.25,7.25,.186,asphalt);
    if(a===725.41)continue;
    for(const k of pair){
      const start=k>0?7.25:-13;
      const lo=k>0&&a>730?734.31:a,hi=k>0&&a<725?725.19:b;
      const approach=q=>q<725.41?1328.284+(q-719.12)*(x(725.41)-1328.284)/6.29:x(q);
      const outsideEdge=q=>{
        if(k<0)return approach(q)-7.25;
        if(q<726)return 1340.71+(q-725.19)*(1340.71-1341.284)/(725.19-719.12);
        return x(q)+13-Math.max(0,1-(q-734.31)/4)*(x(734.31)+13-1340.61);
      };
      const stones=(u,t,z,m)=>{
        const ring=q=>[v(approach(q)+start,q,z),v(outsideEdge(q),q,z)];
        quad(...ring(u),...ring(t).reverse(),m);
      };
      for(let q=lo;q<hi;q+=1.68){
        stones(q,Math.min(hi,q+1.68),.191,grout);
        stones(q,Math.min(hi,q+1.664),.198,granite);
      }
      const z0=a===719.12?721.52:734.21;
      for(let j=0;j<7;j++)band(k>0?.3+j:-(.756+j),k>0?.756+j:-(.3+j),.195,white,z0,z0+2.78);
    }
    if(b>735){
      for(let u=738.76;u<b-2;u+=4.317)band(-.057,.057,.194,yellow,u,u+2.113);
    }
  }
  // Cumberland meets both edges of the angled Bay deck. The
  // Bellair arm surrenders the southern sidewalk at the actual mouth.
  const west=y=>x(y)-7.25;
  const east=y=>x(y)+7.25;
  const south=725.41,north=733.41;
  quad(v(1233.95,south,.186),v(west(south),south,.186),
       v(west(north),north,.186),v(1233.95,north,.186),asphalt);
  for(const y of [722.99,north]){
    const a=y<725?1242.27:1233.95;
    const row=(t,z)=>[v(a,t,z),v((t<725.41?1328.284+(t-719.12)*(x(725.41)-1328.284)/6.29:x(t))-13,t,z)];
    quad(...row(y,.191),...row(y+2.42,.191).reverse(),grout);
    quad(...row(y,.198),...row(y+2.42,.198).reverse(),granite);
  }
  for(let t=1242.33;t<1316.93;t+=4.133)
    B(t,729.359,.186,t+1.62,729.469,.191,yellow);

  // The surveyed Yonge-owned lane starts on the oblique normal
  // (1340.68,727.13) to (1340.63,732.37). Interpolate both curbs,
  // the 15 mm grade change and the zebra to that actual boundary.
  const low=v(east(south),south,.186),high=v(east(north),north,.186);
  const endLow=v(1340.68,727.13,.201),endHigh=v(1340.63,732.37,.201);
  quad(low,endLow,endHigh,high,asphalt);
  for(const [p,q,t,sign] of [[low,endLow,v(1340.71,725.19,.292),-1],
                            [high,endHigh,v(1340.61,734.31,.292),1]]){
    const rim=v(p.x,p.y,.198),lip=v(q.x,q.y,.292);
    const wall=[p,q,lip,rim],walk=[rim,lip,t,v(east(t.y),t.y,.198)];
    quad(...(sign<0?wall.reverse():wall),grout);
    quad(...(sign<0?walk.reverse():walk),granite);
  }
  const along=(a,b,t)=>a.add(b.sub(a).scale(t));
  const bar=(s,u)=>along(along(low,endLow,u),along(high,endHigh,u),s).add(v(0,0,.007));
  for(const s of pair){
    const u=1328.13+s*8.418;
    southMast(v(u,729.41-s*5.19),X.scale(s),'CUMBERLAND ST',true,true);
    for(let j=0;j<8;j++){
      if(s<0)B(u-.419,725.717+j*.942,.185,u+1.771,726.107+j*.942,.196,white);
      else {
        const a=(j+.32)/8,b=(j+.73)/8;
        quad(bar(a,.147),bar(a,.55),bar(b,.55),bar(b,.147),white);
      }
    }
  }
}

function walmerApron(){
  // Individual slab pours lead from the bent east curb to the service bays.
  for(let i=0;i<11;i++){
    const y=680.194+i*1.78,edge=-14.863-Math.min(i,6)*.238;
    B(edge,y,.119,-11.179,y+1.759,.182,i%3?granite:grout);
    B(-11.179,y,.112,-10.83,y+1.759,.188,granite);
  }
  for(const y of [683.11,688.56,695.18]){
    B(-15.166,y,.177,-14.735,y+.791,.193,iron);
    for(let i=0;i<9;i++)B(-15.13,y+.046+i*.083,.193,-14.759,y+.08+i*.083,.201,grout);
    for(const k of pair){
      const u=y+.384+k*1.602,x=y>694?-12.91:-11.443;
      rod(v(x,u,.18),v(x,u,.984),.06,iron,8);
      rod(v(x,u,.811),v(x,u,.858),.062,yellow,8);
    }
  }
  B(-12.894,697.905,.183,-12.379,698.765,1.375,iron);
  for(let j=0;j<8;j++)B(-12.912,697.968,.366+j*.064,-12.883,698.664,.385+j*.064,grout);
}
