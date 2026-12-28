// O58741954, east tribune. The six opposing pairs of flights and the
// interruptions for the gondola were measured on three Toronto surveys.
// See docs/quad/core for the field-side and end section photographs.
import { group, B, v, Z, Y, quad, tri, place, inscription, pair, rod, emitter } from './bloor/detail.js';
import { prototype } from './botany.js';
import { Tree } from '../landscape/grove.js';
import {
  aisle, aisles, sideOf, apron, gallery, lowerCount, lowerRise, run, lip, front, pitch, rise, rows,
  landing, edge, firstBack, pressSouth, accessNorth, shortRows, tier, westStep
} from '../../../simulation/campus/grandstand.js';
import {
  north, south, rail, beam, concrete, soffit, edgeCast, tread, paving, grout, alloy, silver, stainless,
  guard, black, zinc, navy, paint, stripLamp, white, bronze, night
} from './varsity-materials.js';
import { mediaBox } from './varsity-media.js';
import { ticketOffice } from './varsity-ticket.js';
import { fit } from './quad/core/fittings.js';

function grip(fine){
  // Recessed rubber strip and ridged extrusion. Origin at the tread nose.
  B(-.009,-.776,-.027,.067,.776,.004,silver);
  if(!fine)return;
  B(.012,-.763,.003,.052,.763,.008,guard);
  for(const x of [.023,.042])B(x,-.767,.008,x+.003,.767,.011,zinc);
  for(const y of [-.68,0,.68])rod(v(.033,y,.007),v(.033,y,.013),.009,stainless,6);
}
function flight(i) {
  const y=aisle(i),s=sideOf(i),end=y+s*landing,toe=end+s*lowerCount*run,r=y-s*landing;
  B(edge,r,gallery-.237,lip+.05,end,gallery,concrete);
  B(edge-.041,r,gallery-.295,lip+.227,r+s*.193,gallery-.144,edgeCast);
  for(let j=0;j<lowerCount;j++){
    const z=gallery-(j+1)*lowerRise, q=end+s*j*run;
    B(edge+.014,q,z-lowerRise-.013,lip-.023,q+s*run,z,tread);
    fit(grip,v((edge+lip)/2,q+s*run,z),-s*Math.PI/2,1,1,23);
  }
  // This is a cast inclined waist, not a stack of isolated tread boxes.
  const high=v((edge+lip)/2,end,gallery-.312),low=v((edge+lip)/2,toe,apron-.312);
  beam(high,low,.214,lip-edge-.035,soffit);
  for(const x of [edge+.021,lip-.029]){
    const a=v(x,end,gallery),b=v(x,toe,apron);
    const offset=v(0,.018*s,-.146);
    rail(a,b,4,true);
    beam(a.add(offset),b.add(offset),.261,.11,concrete);
    beam(a.sub(Z.scale(.097)),b.sub(Z.scale(.097)),.19,.054,silver);
    const d=v(x,r,gallery);
    if(x<edge+.1)rail(d,a,2,true);
    const inside=x<edge+.1?.107:-.107;
    const start=a.add(v(inside,-.112*s,.86)),stop=b.add(v(inside,0,.782));
    rod(start,stop,.026,guard,7);
    for(let j=0;j<=4;j++){
      const p=start.add(stop.sub(start).scale(j/4));
      rod(p,p.add(v(-inside,0,-.063)),.016,alloy,5);
    }
    rod(stop,stop.add(v(0,.212*s,0)),.026,guard,7);
  }
  rail(v(edge,r,gallery),v(lip,r,gallery),2,true);
}
function pier(x,y,h,thick=false) {
  const dx=thick?.538:.262,dy=thick?.393:.223;
  B(x-dx,y-dy,apron-.107,x+dx,y+dy,h,soffit);
  B(x-dx-.032,y-dy-.035,.073,x+dx+.032,y+dy+.035,.373,concrete);
  B(x-dx-.068,y-dy-.037,h-.19,x+dx+.073,y+dy+.037,h+.087,concrete);
  B(x-dx-.054,y-dy-.021,h-.057,x+dx+.054,y+dy+.021,h-.024,zinc);
  for(const a of pair)for(let k=.61;k<h-.35;k+=1.227){
    B(x-dx-.008,y+a*dy*.683-.016,k,x-dx,y+a*dy*.683+.016,k+.033,grout);
    B(x+dx,y+a*dy*.683-.016,k,x+dx+.008,y+a*dy*.683+.016,k+.033,grout);
  }
}
function rake(y,end=false) {
  // The deep end crutch reads against the sky at Bloor. Its head forks
  // below the upper seats, leaving an open passage against the arena.
  const a=v(front-.2,y,gallery-.431),b=v(firstBack-.01,y,tier(rows)-.461);
  const depth=end?.938:.493;
  beam(a,b,depth,end?.626:.414,soffit);
  const x=704.273,h=gallery+rise*(x-front)/pitch-.663;
  pier(x,y,h,true);
  const l=x-.523,r=x+.523;
  for(const s of pair){
    const u=r+3.366,q=h+2.47;
    const p=(i,j)=>v(i,y+s*.376,j);
    const pts=[p(l,h-.635),p(r,h-.635),p(u,q-.568),p(u,q+.097),p(l,h+.258)];
    for(let j=1;j<4;j++){
      const f=[pts[0],pts[j],pts[j+1]];
      if(s===1)f.reverse();
      tri(...f,soffit);
    }
    if(s===1) for(let j=0;j<5;j++){
      const c=pts[j],d=pts[(j+1)%5],offset=Y.scale(-.752);
      quad(c,d,d.add(offset),c.add(offset),concrete);
    }
    if(end)beam(p(l+.023,h-.69),p(l+.773,h+.069),.072,.046,grout);
  }
  B(l-.246,y-.313,h-.471,r+.063,y+.313,h-.404,bronze);
}
function sectionName(i) {return 'MLKJIHGFEDCBA'[i];}
function concourse() {
  B(688.5,south,.069,710.042,north,apron,paving);
  B(lip,south,gallery-.246,front+.012,north,gallery,concrete);
  B(lip-.068,south,gallery-.702,lip+.148,north,gallery-.004,edgeCast);
  B(lip+.145,south,gallery-.58,lip+.524,north,gallery-.233,soffit);
  B(lip-.075,south,gallery-.067,lip+.062,north,gallery+.013,concrete);
  for(let i=0;i<aisles;i++){
    flight(i);
    const y=aisle(i)-sideOf(i)*1.266;
    pier(lip+.258,y,gallery-.421);
    B(lip-.072,aisle(i)-.017,gallery-.682,lip-.061,aisle(i)+.006,gallery-.072,grout);
    place(v(lip-.022,y,1.26),Y.scale(-1),()=>{
      B(-.209,-.018,-.084,.209,.036,.479,navy);
      inscription(sectionName(i),-.141,-.024,.024,.284,.347,white);
    });
  }
  for(const y of [south+.501,north-.501]){
    pier(lip+.328,y,gallery-.482,true);
    B(lip-.152,y-.336,gallery-.837,front+.271,y+.335,gallery-.215,soffit);
  }
  // The structural grid behind the fascia is independent of the stairs.
  for(let i=0;i<16;i++){
    const y=south+.476+(north-south-.952)*i/15;
    rake(y,i===0||i===15);
    B(lip+.147,y-.195,gallery-.56,front+.557,y+.197,gallery-.205,soffit);
    B(688.563,y-.012,apron-.002,709.915,y+.012,apron+.004,grout);
    if(i===15)break;
    const q=y+(north-south-.952)/30;
    for(const x of [696.581,702.914,707.423]){
      const z=x<698?2.778:x<705?4.884:5.282;
      for(const s of pair) {
        const p=v(x,q+s*.519,z+.073);
        rod(p,v(x,p.y,tier(Math.ceil((x-front)/pitch))-.171),.012,alloy,5);
      }
      stripLamp(x,q,z);
      if(x<705)emitter(v(x,q,z-.056),7.87,18.33,0xffefd3,3);
    }
    if([0,4,8,12].includes(i)){
      // Lidded recycling containers against the arena, clear of its doors.
      const m=y+1.575;
      B(706.33,m-.31,.161,706.955,m+.318,1.041,paint);
      B(706.294,m-.345,1.041,706.982,m+.349,1.147,guard);
      B(706.386,m-.238,1.145,706.869,m+.243,1.15,black);
      for(let k=0;k<5;k++)B(706.31,m-.268+k*.117,.257,706.338,m-.247+k*.117,.879,alloy);
    }
    // Pipe saddles are suspended below the transverse beams.
    for(const x of [701.93,702.12]){
      const len=(north-south-.952)/15;
      rod(v(x,y,4.697),v(x,y+len,4.697),.056,alloy,7);
      for(const k of [1,5,9])rod(v(x,y+k,4.697),v(x,y+k+.073,4.697),.077,guard,7);
    }
    B(701.811,q-.014,4.593,702.222,q+.027,4.641,bronze);
    for(const x of [701.848,702.199])B(x-.011,q-.012,4.631,x+.011,q+.024,5.859,guard);
  }
  for(const x of [691.029,695.066,698.553,702.114,705.664,709.178])
    B(x,south,apron-.001,x+.019,north,apron+.006,grout);
  for(const y of [south,north])rail(v(lip,y,gallery),v(westStep,y,gallery),2,true);
}

function backGuard(a,b) {
  const z=tier(rows), x=firstBack;
  B(x-.055,a,z-.182,x+.127,b,z+1.103,alloy);
  B(x-.087,a,z+1.072,x+.158,b,z+1.129,stainless);
  const n=Math.ceil((b-a)/1.26);
  for(let i=0;i<=n;i++){
    const y=a+(b-a)*i/n;
    B(x-.088,y-.024,z-.456,x+.194,y+.024,z+1.11,silver);
    B(x+.151,y-.028,z-.491,x+.243,y+.028,z+1.054,zinc);
    beam(v(x+.191,y,z+.168),v(x-.242,y,z-.572),.055,.051,zinc);
  }
  for(let i=0;i<=aisles;i++){
    const [l,r]=bankLimits(i,rows-1);
    if(l<a||r>b||r-l<1)continue;
    place(v(x-.087,l+.54,z+.377),Y.scale(-1),()=>{
      B(-.203,-.02,-.02,.203,0,.492,night);
      inscription(sectionName(i),-.149,-.032,.027,.298,.404,white);
    });
  }
}
function terraces() {
  for(let j=0;j<rows;j++){
    const x=front+j*pitch,z=tier(j+1);
    const spans=j<shortRows?[[south,north]]:[[south,pressSouth],[accessNorth,north]];
    for(const [a,b] of spans){
      B(x,a,z-.171,x+pitch,b,z,tread);
      B(x,a,z-rise-.102,x+.144,b,z-.143,edgeCast);
      B(x+.027,a,z-rise-.17,x+.185,b,z-rise-.086,soffit);
      B(x-.011,a,z-.041,x+.066,b,z+.004,silver);
      B(x+pitch-.207,a,z-.188,x+pitch-.142,b,z-.168,grout);
    }
    for(let i=0;i<aisles;i++){
      const y=aisle(i);
      if(j>=shortRows&&y>pressSouth&&y<accessNorth)continue;
      B(x-pitch/2,y-.816,z-rise,x,y+.816,z-rise/2,concrete);
      for(const u of [0,1])fit(grip,v(x-u*pitch/2,y,z-u*rise/2),0,1,1,24);
    }
    for(const y of [south,north]){
      // Projecting concrete fins are separated by a finger-wide reveal.
      const s=y===north?1:-1,l=x-.361,r=l+pitch-.049;
      B(l,y-s*.133,z-.611,r,y+s*.16,z+1.221,edgeCast);
      B(l+.009,y+s*.135,z+1.183,r-.009,y+s*.177,z+1.217,concrete);
      B(l+.067,y+s*.156,z-.46,r-.069,y+s*.166,z-.446,concrete);
      for(const k of [l+.139,r-.126])for(const h of [z-.232,z+.894])
        rod(v(k,y+s*.148,h),v(k,y+s*.174,h),.017,soffit,6);
      B(r+.011,y-s*.027,z-.21,r+.049,y+s*.029,z+.862,alloy);
    }
  }
  backGuard(south,pressSouth);
  backGuard(accessNorth,north);
}
export function stands() {
  group('Varsity / ground concourse, piers, paired field stairs and guardrails');
  concourse();
  ticketOffice();
  group('Varsity / west-facing terraced bleachers, media gondola and glass');
  terraces();
  mediaBox();
}
function bankLimits(i,j){
  let a=i?aisle(i-1)+.848:south+.19,b=i===aisles?north-.19:aisle(i)-.848;
  if(j>=shortRows&&b>pressSouth&&a<accessNorth) {
    if(a<pressSouth)b=pressSouth-.149;
    else a=accessNorth+.157;
  }
  return [a,b];
}

function plank(width,light,fine){
  const n=Math.round(width/.41),step=width/n,seat=light?stainless:paint,rim=light?silver:navy;
  // Folded channel, mounting track and continuous return visible from the field.
  B(.043,0,.318,.217,width,.36,alloy);
  B(0,0,.359,.26,width,.407,seat);
  B(-.004,0,.304,.017,width,.391,rim);
  B(.246,0,.322,.262,width,.387,rim);
  if(!fine) {
    for(let k=0;k<n;k+=4)B(.081,(k+.37)*step,0,.179,(k+.37)*step+.059,.319,zinc);
    return;
  }
  B(.016,0,.403,.033,width,.412,seat);
  B(.224,0,.403,.243,width,.417,seat);
  for(let k=0;k<n;k++){
    const a=step*k;
    B(.057,a+.003,.406,.214,a+.009,.41,rim);
    B(-.009,a+step*.378,.328,.002,a+step*.622,.381,white);
    B(-.012,a+step*.435,.341,-.009,a+step*.565,.371,bronze);
    if(k%3===0){
      const y=a+.392*step;
      B(.06,y-.034,.017,.164,y+.032,.331,zinc);
      beam(v(.112,y,.051),v(.206,y,.319),.034,.055,alloy);
      B(.017,y-.071,-.002,.244,y+.072,.029,silver);
      B(.006,y-.061,.282,.254,y+.059,.319,alloy);
      for(const x of [.044,.217])rod(v(x,y,.024),v(x,y,.043),.014,bronze,5);
    }
  }
}
export function stadiumSeats(g){
  // Only the real extruded lengths are instanced. A short bank terminates
  // on either side of the media box, with no seats hidden under its floor.
  const banks=new Map();
  for(let j=0;j<rows;j++)for(let i=0;i<=aisles;i++){
    const [a,b]=bankLimits(i,j);
    if(b-a<.46)continue;
    const length=Math.round((b-a)*1000)/1000;
    const light=[1,6,11,15].includes(j),key=length+(light?' silver':' blue');
    if(!banks.has(key))banks.set(key,prototype(g,fine=>plank(length,light,fine)));
    g.placements.push(new Tree(banks.get(key),v(front+pitch*(j+1)-.26,a,tier(j+1)),0,1,1,38));
  }
}
