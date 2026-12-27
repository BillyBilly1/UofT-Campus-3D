import { brunswickPark } from '../buildings/bloor-annex/brunswick-park.js';
import { majorPark } from '../buildings/bloor-annex/major-park.js';
import { howlandPark } from '../buildings/bloor-annex/howland-park.js';
// The same curve drives tyres, road markings, storm inlets and the map.
// The ramp down from each raised bikeway ends before the intersecting lane.
import { axisAt, sightlineAxis, junctions, curbAt, cycleHeight, bookshop, armX, walmer } from '../../../simulation/campus/bloor-road.js';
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
function carriageway(l,r) {
  const rng=new Dice(81161+Math.floor(l*31));
  const n=Math.ceil((r-l)/1.612);
  for(let i=0;i<n;i++) {
    const a=l+(r-l)*i/n, b=l+(r-l)*(i+1)/n,x=(a+b)*.5;
    const road=curbAt(x), track=road-(x<110?1.58:1.83), bay=track-.382;
    const junction=Math.min(nearest(x,-1),nearest(x,1));
    const crossing=junction<.05;
    for(const s of pair) {
      const dist=nearest(x,s);
      const d=dist<.05?road:bay;
      stripe(a,b,s<0?-d:0,s<0?0:d,s<0?crown(d):crown(0),s<0?crown(0):crown(d),asphalt);
      if (junction>4.75) {
        tile(a,b,s*.055,s*.151,crown(.1)+.004,yellow);
        const turn=turns.some(([lo,hi,dir])=>lo<=x&&x<=hi&&s===-dir);
        if ((turn || x>490 && x<905) && i%3!==0) tile(a,b,s*3.08,s*3.184,crown(3.13)+.004,white);
      }
      if(dist<.05) {
        // Green conflict pavement is confined to intersections.
        tile(a,b,s*(road-1.74),s*(road-.09),.094,green);
        if(i%2)for(const q of [road-1.78,road-.07])tile(a,b-.035,s*(q-.074),s*(q+.074),.1,white);
        continue;
      }
      const z0=cycleHeight(a,s),z1=cycleHeight(b,s);
      const deck=(u,t,z)=>v(u,axisAt(u)+s*t,z);
      const section=(f,g,h,k,m)=>{
        const points=[deck(a,f,h),deck(b,f,k),deck(b,g,k),deck(a,g,h)];
        quad(...(s>0?points:points.reverse()),m);
      };
      section(track,road,z0,z1,shoulder);
      section(bay,track,z0+.003,z1+.003,dist>4?granite:white);
      for(const [off,base] of [[bay,crown(bay)],[road,.178]]){
        const p=[deck(a,off,base),deck(b,off,base),deck(b,off,z1),deck(a,off,z0)];
        quad(...(s>0?p.reverse():p),grout);
      }
      if(dist>5 && i%10===3 && (x<97||x>673&&x<916||x>1238)){
        const y=axisAt(x)+s*(track-.18);
        B(x-.155,y-.089,z0,x+.155,y+.089,z0+.046,rubber);
        pole(x,y,z0+.03,z0+.794,.044,white,7);
        for(const k of [.49,.624])pole(x,y,z0+k,z0+k+.07,.046,new M(0xb6c0bc,.54),7);
      }
      if (dist>5.5 && i%14===1) {
        const h=crown(bay-.215)+.007;
        tile(a,a+.7,s*(bay-.42),s*bay,h,iron);
        for(let k=0;k<9;k++)tile(a+.037+k*.074,a+.067+k*.074,s*(bay-.38),s*(bay-.023),h+.005,zinc);
      }
      const well=s<0 && x>westWell && x<eastWell;
      const width=well ? axisAt(x)-bookshop.lip : x<116 ? 10.95 : x<490 ? (s<0?14.1:12.45) : x<1238 ? (s<0?10.57:12.25) : x<1450?16.4:17.58;
      const slabs=Math.ceil((width-road-.24)/(x>938?.95:1.63));
      tile(a,b,s*road,s*width,.17,grout);
      const slope=t=>Math.min(.18,.103+Math.abs(t-2.42)*.031);
      const sa=nearest(a,s),sb=nearest(b,s);
      section(road,road+.248,slope(sa),slope(sb),granite);
      for(let k=0;k<slabs;k++){
        const f=road+.248+k*(width-road-.248)/slabs;
        const g=road+.248+(k+1)*(width-road-.248)/slabs;
        const paint=new M(rng.tint(x>938&&x<1544?0x969291:0xb6afa6,.047),.0214);
        tile(a+.006,b-.006,s*(f+.005),s*(g-.005),.178,paint);
      }
      if(i%17===(s>0?6:13) && !crossing) {
        const u=a+.24, q=s*2.26;
        tile(u,b,s*1.4,s*2.73,crown(2.06)+.008,new M(0x49494a,.0213));
        const center=v(u+.51,axisAt(x)+q,crown(2.06)+.012);
        rod(center,center.add(v(0,0,.009)),.307,iron,18);
        for(let k=-3;k<=3;k++) {
          const p=center.add(v(-.19,.056*k,.009));
          southStrip(p,p.add(v(.38,0,0)),.015,lead);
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
function intersection(j) {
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
    const old=x>100&&x<1400&&!repair, limit=old?Math.min(18,reach):reach;
    
    const bend=s>0 && north==='Walmer Rd';
    const strip=(a,b,c,d,h,m)=>{
      if(x===1330.34&&s>0){
        const bay=t=>x-2.056*(t-width)/(reach-width);
        const l=Math.min(a,b),r=Math.max(a,b);
        quad(v(bay(c)+l,y+c,h),v(bay(c)+r,y+c,h),v(bay(d)+r,y+d,h),v(bay(d)+l,y+d,h),m);
        return;
      }
      if(!bend)return B(x+a,y+s*c,.036,x+b,y+s*d,h,m);
      const lo=Math.min(a,b),hi=Math.max(a,b);
      const breaks=[y+c,...walmer.map(p=>p[1]).filter(row=>row>y+c&&row<y+d),y+d];
      for(let k=1;k<breaks.length;k++){
        const u=breaks[k-1],t=breaks[k],f=armX(j,s,u),g=armX(j,s,t);
        quad(v(f+lo,u,h),v(f+hi,u,h),v(g+hi,t,h),v(g+lo,t,h),m);
      }
    };
    strip(-r,r,width-.05,limit,old||repair?.186:.133,asphalt);
    const h=old||repair?.193:.14;
    if(r>2.3) {
      for(let t=-r+.12;t<r-.18;t+=.85)strip(t,Math.min(r,t+.39),width+.46,width+3.54,h,white);
      if(lights)strip(s<0?.14:-r,s<0?r:-.14,width+4.28,width+4.68,h,white);
      for(let u=width+5;u<limit;u+=3.7)strip(-.057,.057,u,Math.min(limit,u+2.26),h,yellow);
    }
    for(const hand of pair){
      if(!old) {
        const curbBreak=bathurstSouth?y-478.95:Infinity;
        for(const [u,t] of bathurstSouth?[[width+.4,curbBreak-5.5],[curbBreak+5.5,reach]]:[[width+.4,reach]])
          strip(hand*r,hand*(r+pavement),u,t,repair?.191:.174,grout);
        for(let q=width+.4;q<reach;q+=1.63) {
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
          const row=478.95+z*5.52;
          B(edge+hand*3.03,row,.057,end,row+z*2.17,.177,grout);
          for(let q=3.13;q<98;q+=1.627){
            B(edge+hand*q,row,.093,edge+hand*(q+1.613),row+z*2.16,.183,granite);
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
    if(x===-495.7) {
      for(const t of [-1.56,1.56]) {
        for(const g of [-.748,.748]) {
          strip(t+g-.092,t+g+.092,0,reach,.147,iron);
          strip(t+g-.043,t+g+.024,0,reach,.152,zinc);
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
    // The two diagonal crosswalks at the Yonge pedestrian scramble.
    for (const d of pair) for(const edge of pair){
      const pt=(t,w)=>{
        const u=x+t*d,offset=t*.784+edge*1.54+w;
        const h=Math.abs(offset)>width-2.07?.156:crown(offset)+.012;
        return v(u,axisAt(u)+offset,h);
      };
      for(let t=-7.06;t<7;t+=.24){
        const p=[pt(t,0),pt(t+.24,0),pt(t+.24,.191),pt(t,.191)];
        quad(...(d>0?p:p.reverse()),white);
      }
    }
  }
  for(const s of pair) {
    const a=x+s*(r+.55),b=a+s*3.25;
    for(let k=-width+.11;k<width-.1;k+=.854) {
      const f=Math.min(k+.409,width);
      const h=q=>Math.abs(q)>width-2.25?.153:crown(q)+.01;
      stripe(Math.min(a,b),Math.max(a,b),k,f,h(k),h(f),white);
    }
    const q=width-2.23;
    stripe(x+s*4.38+s*r,x+s*4.38+s*r+.35,Math.min(0,s*q),Math.max(0,s*q),
      crown(s<0?q:0)+.009,crown(s>0?q:0)+.009,white);
  }
}
function laneMarkings() {
  for(const [lo,hi,d,turn] of turns) {
    const x=d>0?hi-7:lo+7;
    place(v(x,axisAt(x),.127),X.scale(d),()=>{
      const y=turn==='left'?-1.51:-3.61, hand=turn==='left'?1:-1;
      const p=(u,q)=>v(u,y+q*hand,.006);
      const line=(a,b)=>southStrip(p(...a),p(...b),.141,white);
      line([-2,0],[.25,0]);line([.22,0],[.63,.23]);line([.59,.2],[.59,1.046]);
      for(const s of pair)line([.59,1.046],[.59+s*.33,.648]);
    });
  }
  for(const s of pair) for(let x=-587;x<1699;x+=35.7) {
    if(nearest(x,s)<7)continue;
    cycleStamp(v(x,axisAt(x)+s*(curbAt(x)-.84),cycleHeight(x,s)+.007),
      v(2,axisAt(x+1)-axisAt(x-1)).unit().scale(-s));
    const q=curbAt(x)-.84;
    const p=(a,b)=>v(x+s*a,axisAt(x+s*a)+s*(q+b),cycleHeight(x,s)+.008);
    for(const i of pair)for(const j of pair)southStrip(p(2.31+i*.805,0),p(2.31,j*.35),.068,white);
  }
}

export function bloorCarriageway() {
  group('Bloor / roadbed, cycle tracks and raised footways');
  // Render to a short run-out on either side of the requested limits.
  for(let i=1;i<sightlineAxis.length;i++) {
    const l=sightlineAxis[i-1][0],r=sightlineAxis[i][0],boundaries=[l,r];
    for(const {x,r:half} of junctions) for(const s of pair) {
      const a=x+half*s;
      if(a>l&&a<r)boundaries.push(a);
    }
    const bend=junctions.find(j=>j.north==="Walmer Rd");
    for(const x of [westWell,eastWell,walmer[1][0]-bend.r,walmer[1][0]+bend.r])if(x>l&&x<r)boundaries.push(x);
    boundaries.sort((x,y)=>x-y);
    for(let j=1;j<boundaries.length;j++)carriageway(boundaries[j-1],boundaries[j]);
  }
  for(const [a,b,u=502,t=757] of [[-801,westWell],[eastWell,115],[-595,-395,375,502],[1400,1862],
    [westWell,eastWell,510,613],[westWell,eastWell,bookshop.lip,750]]) {
    for(let x=a;x<b;x+=22)for(let y=u;y<t;y+=24)
      B(x,y,-.087,Math.min(x+22,b),Math.min(y+24,t),.053,new M(0x8a8378,.0214));
  }
  laneMarkings();
  junctions.forEach(intersection);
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
      band(start,start+5.75,.191,grout);
      for(let q=a;q<b;q+=1.68)band(start+.009,start+5.74,.198,granite,q,Math.min(q+1.664,b));
      const z0=a===719.12?721.52:734.21;
      for(let j=0;j<7;j++)band(k>0?.3+j:-(.756+j),k>0?.756+j:-(.3+j),.195,white,z0,z0+2.78);
    }
    if(b>735){
      for(let u=738.76;u<b-2;u+=4.317)band(-.057,.057,.194,yellow,u,u+2.113);
    }
  }
  for(const [l,r]of [[1236.59,1320.93],[1335.27,1352.06]]){
    B(l,725.41,.031,r,733.41,.183,asphalt);
    for(const y of [722.99,733.41]){
      B(l,y,.096,r,y+2.418,.187,grout);
      for(let t=l;t<r;t+=1.694)B(t,y,.09,Math.min(t+1.675,r),y+2.41,.192,granite);
    }
    for(let t=l+3.566;t<r-4;t+=4.133)B(t,729.359,.183,t+1.62,729.469,.188,yellow);
  }
  for(const s of pair){
    const u=1328.13+s*8.418;
    southMast(v(u,729.41-s*5.19),X.scale(s),'CUMBERLAND ST',true,true);
    for(let j=0;j<8;j++)B(u-.419,725.717+j*.942,.185,u+1.771,726.107+j*.942,.196,white);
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
