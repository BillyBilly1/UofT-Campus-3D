import {officeDoor} from './office377-plan.js';
import {huronApproach} from './huron114-plan.js';
import {glasgowDoors} from './glasgow-plan.js';
import {approach123} from './darcy123-plan.js';
import {hallBarriers} from './hall-plan.js';
import {outerBlocks} from './bellevue-survey.js';
import {augustaOutline} from './augusta-survey.js';
import {nassauEnds} from "./nassau-end-plan.js";
import {darcySouth,darcyOutline} from './darcy-axis.js';
import {marketAxis,bayEnds} from './market-axis.js';
import {marketEdges,marketEdgeRings} from './market-ends-plan.js';
import {beverleyClaims,beverleyRings} from './beverley-plan.js';
import {eastOutline} from './kensington-east-plan.js';
import {marketLots} from './market-perimeter.js';
import {streetRings} from './market-limits.js';
import {glenOutline,entryData,walkOutline} from './glen-plan.js';
import {parkingObstacles} from './parking-plan.js';
import {gardenRails} from './gardens.js';
// Threshold and collider dimensions are calculated from the same survey
// edge and the same mullion spacing as the shopfront. No scene dependency.
import { sites, roofStarts } from './survey.js';
import { fronts } from './fronts.js';
import { linkClaims as originalClaims } from './survey.js';
export const linkClaims=new Set([...outerBlocks.map(q=>q[0]),...augustaOutline.map(q=>q[0]),...originalClaims,...nassauEnds.map(q=>q[0]),...marketEdges.map(q=>q[0]),...beverleyClaims,...Object.keys(marketLots).map(Number)]);

// Plane of the glass is behind the face stops and the pull. Build a
// small physical outline at the actual lever, not an invisible full-width
// panel across the vestibule. All dimensions in local façade coordinates.
export function leafPull(a,b,key,j) {
  const pitch=(b-a-.127)/(key==='D'?2:1);
  return key==='D'&&j===1 ? a+.068+pitch+.077 : a+.058+pitch-.081;
}
export const pullBase=.094, pullStandOff=.069, pullRadius=.017;
export const linkEntries = [];
import {laneRings,nassauCars} from './back-lanes.js';
export const linkRings = [...beverleyRings,...marketEdgeRings,...laneRings,...nassauCars.map(c=>c.ring)];
// The frame projects into the clear opening at two distinct depths.
// Keep its outer edge and the bell box shared with the rendered mesh.
export const stileEdge = { left:.032, right:.036, start:.008, end:.1 };
export const bellBox = { left:.057, right:.038, start:-.043, end:.026 };
export const stoneFoot = { left: .011, right: .012, front: -.059 };
export const pierBand = { left: .015, right: .018, front: -.101 };
export const wideBand = style=>['wood','marquee','corner'].includes(style);
export const hasBell = style=>style!=='crest'&&style!=='marquee';
// Only these two sills project past the old northern edge of the
// market pavement. Register them in the same frame as the door returns.
const sills=[];
export function shopLanding(x,y) {
  for (const {u,v,k,l,a,b,d} of sills) {
    const dx=x-u,dy=y-v,t=dx*k+dy*l;
    if(t>=a&&t<=b&&dy*k-dx*l>=-.068&&dy*k-dx*l<=d+.173)return .161;
  }
}
export const shopWalls = new WeakSet([...beverleyRings,...marketEdgeRings]);
for(const [a,b,y] of gardenRails)linkRings.push([[a-.049,y-.049],[b+.049,y-.049],[b+.049,y+.049],[a-.049,y+.049]]);
export const baysByWall = new Map();
const allocation = { w: 1, W: 1.52, s: 0.69, p: 0.27 };
const opening = { d: 1.074, v: 1.306, D: 1.842 };
// Ground-floor section through a recessed vestibule. v is the wider
// splayed entrance at B&J, D carries a pair of glazed leaves.
export function partition(row, start, end) {
  const [weight, no, store, han, house, rhythm, colours, use] = row;
  const [wall, levels = ''] = house.split(' '),
    [paint, ink, style] = colours.split('/');
  const w = end - start,
    pier = Math.min(0.204, w * 0.048);
  if(no==='8'&&store==='KA CHI'){
    // HCD p.193. Broad left menu window, single leaf by the common steps.
    const cuts=[pier,3.093,4.287,w-pier];
    const cells=Array.from(rhythm,(key,i)=>({
      key,a:start+cuts[i],b:start+cuts[i+1],depth:i===1?.685:0
    }));
    return {no,store,han,wall,levels:levels.split('/'),cells,paint,ink,style,use,start,end,pier};
  }
  if(no==='365'){
    // Two separate entrances with an intercom pier. The old centre
    // pair put a landing point on the pier. Keep each recess distinct.
    const cuts=[.027,.19,.363,.515,.586,.736,.854,.974];
    const cells=Array.from(rhythm,(key,i)=>({
      key,a:start+cuts[i]*w,b:start+cuts[i+1]*w,depth:key==='d'?.314:0
    }));
    return {no,store,han,wall,levels:levels.split('/'),cells,paint,ink,style,use,start,end,pier:w*cuts[0]};
  }
  if(no==='390'){
    const a=start+.041*w,b=start+.322*w,c=end-.041*w;
    const cells=[{key:'d',a,b,depth:.623},{key:'W',a:b,b:c,depth:0}];
    return {no,store,han,wall,levels:levels.split('/'),cells,paint,ink,style,use,start,end,pier:a-start};
  }
  if(no==='388'){
    // 388 Spadina, CBRE front elevation. Shared portal on the right:
    // restaurant to the left and a stair to the pool room to the right.
    const cuts=[.066,.584,.891,.934];
    const cells=Array.from(rhythm,(key,i)=>({
      key,a:start+cuts[i]*w,b:start+cuts[i+1]*w,depth:i===1?1.019:0
    }));
    return {no,store,han,wall,levels:levels.split('/'),cells,paint,ink,style,use,start,end,pier:w*cuts[0]};
  }
  if(no==='441'){
    // The 441 stair is the narrow first door in a shared recess. The
    // adjoining Puuffy entrance (439) is beside it, not at the far pier.
    const ends=[.079,.279,.501,.78,.976];
    const cells=Array.from(rhythm,(key,i)=>({
      key,a:start+ends[i]*w,b:start+ends[i+1]*w,depth:i<2?.766:0
    }));
    return {no,store,han,wall,levels:levels.split('/'),cells,paint,ink,style,use,start,end,pier:w*ends[0]};
  }
  if(no==='433'){
    // Rectified to the City wall. The clear commercial leaf is behind
    // the return glass, the two upper-level entrances almost flush.
    const cuts=[.078,.289,.519,.548,.721,.798,.982];
    const cells=Array.from(rhythm,(key,i)=>({
      key,a:start+cuts[i]*w,b:start+cuts[i+1]*w,depth:[0,.946,0,.102,0,.104][i]
    }));
    return {no,store,han,wall,levels:levels.split('/'),cells,paint,ink,style,use,start,end,pier:w*cuts[0]};
  }
  const units = Array.from(rhythm);
  const doorWidth = units.reduce((s, k) => s + (opening[k] || 0), 0);
  const glazingWidth = w - pier * 2 - doorWidth;
  const step = glazingWidth / units.reduce((s, k) => s + (allocation[k] || 0), 0);
  if (!(step > 0.087)) throw Error('Too little room at ' + store);
  let x = start + pier;
  const cells = units.map((key, i) => {
    const a = x,
      b = (x += opening[key] || allocation[key] * step);
    const depth =
      key === 'v' ? 1.07 : key === 'D' ? (no==='377'?officeDoor:0.715) : key === 'd' ? (style === 'wood' ? 0.685 : 0.462) : 0;
    return { key, a, b, depth };
  });
  return {
    no,
    store,
    han,
    wall,
    levels: levels ? levels.split('/') : [],
    cells,
    paint,
    ink,
    style,
    use,
    start,
    end,
    pier,
  };
}
for (const [key, rows] of Object.entries(fronts)) {
  const [id, i] = key.split('/').map(Number),
    r = sites[id][1];
  const [x, y] = r[i],
    [u, t] = r[(i + 1) % r.length],
    w = Math.hypot(x - u, y - t);
  const scale = w / rows.reduce((s, a) => s + a[0], 0);
  let s = 0;
  baysByWall.set(
    key,
    rows.map((row) => partition(row, s, (s += row[0] * scale))),
  );
}
for (const [id, [h, r]] of Object.entries(sites)) {
  if (roofStarts[id]) continue;
  if (+id===140658) {
    linkRings.push(...parkingObstacles(r));
    continue;
  }
  const ring = [];
  for (let i = 0; i < r.length; i++) {
    const [x, y] = r[i],
      [u, t] = r[(i + 1) % r.length],
      w = Math.hypot(x - u, y - t);
    const at = (s, d) => [x + ((u - x) * s - (t - y) * d) / w, y + ((t - y) * s + (u - x) * d) / w];
    ring.push(r[i]);
    if(+id===140466){
      // Cart, hanging leatherware and the round end posts of the sign.
      if(i===3||i===5){
        const [l,h,front]=i===3?[w*.5-.774,w*.5+.717,-.968]:[.299,1.613,-.213];
        const part=[at(l,front),at(h,front),at(h,i===3?-.283:0),at(l,i===3?-.283:0)];
        shopWalls.add(part);linkRings.push(part);
      }
      if(i===3){
        for(const a of [-1.571,-.081]){
          const x=123.539+3.712*Math.cos(a),y=-514.008+3.712*Math.sin(a);
          const ring=Array.from({length:13},(_,i)=>[x+.242*Math.cos(i*Math.PI*2/13),y+.242*Math.sin(i*Math.PI*2/13)]);
          shopWalls.add(ring);linkRings.push(ring);
        }
      }
    }
    if(+id===140918&&i===2){
      for(const [l,r,a,b]of approach123){
        const part=[at(l,a),at(r,a),at(r,b),at(l,b)];
        shopWalls.add(part);linkRings.push(part);
      }
    }
    if(+id===141167&&i===6){
      const x=w*.5;
      for(const [l,r,y,d]of [[x-1.101,x-.675,-.65,-.201],[x+.675,x+1.105,-.65,-.201],
        [x+1.197,x+2.381,-2.57,-2.506]]){
        const part=[at(l,y),at(r,y),at(r,d),at(l,d)];
        linkRings.push(part);shopWalls.add(part);
      }
    }
    if(+id===141258&&i===1)hallBarriers(at,linkRings);
    if(+id===140470&&i===5){
      for(const [a,b,d]of [[.668,1.687,.211],[7.11,8.116,.115],[13.601,14.568,.115]])
        ring.push(at(a,0),at(a,d),at(b,d),at(b,0));
    }
    if(+id===141118&&i===5)linkRings.push(roomFor(141118,5,w-4.551,w-.317,2.136));
    if(+id===141166&&i===0)
      ring.push(at(.794,0),at(.794,.219),at(1.82,.219),at(1.82,0));
    if(+id===141256 && i===2)darcyOutline(w,at,ring);
    eastOutline(id,i,w,at,ring,linkRings,linkEntries);
    glenOutline(id,i,at,ring);
    walkOutline(+id,i,at,ring);
    for (const { cells, store, no, start, end, style } of baysByWall.get(id + '/' + i) || []) {
      if(no==='365'){
        const c=cells[3],x=(c.a+c.b)*.5;
        for(const [l,r,d] of [[c.a,c.b,-.054],[x-.121,x+.121,-.092]])
          linkRings.push([at(l,d),at(r,d),at(r,.01),at(l,.01)]);
      }
      if(no==='426'&&store==='COTTON BEST'){
        const l=cells[1].b+.268,r=end-.276;
        // The caster feet project past the sleeves. Keep the two
        // corners and the narrower garment envelope separate.
        for(const [left,right,front,back] of [[l-.016,r+.016,-.914,-.27],
          ...[l,r].map(u=>[u-.036,u+.034,-.943,-.238]),
          ...[l,r].map(u=>[u-.061,u+.061,-.934,-.252])]){
          const outline=[at(left,front),at(right,front),at(right,back),at(left,back)];
          shopWalls.add(outline);linkRings.push(outline);
        }
      }
      if(no==='441'){
        for(const [s,d,r] of [[cells[2].a+.471,-.189,.09],[cells[2].a+.651,-.144,.039],
          [cells[3].a+.161,-.172,.091],[cells[3].b-.159,-.172,.091]])
          linkRings.push([at(s-r,d-.021),at(s+r,d-.021),at(s+r,.019),at(s-r,.019)]);
      }
      if(no==='452'||no==='448')for(const s of [start+.101,end-.101])
        linkRings.push([at(s-.074,-.127),at(s+.074,-.127),at(s+.074,.074),at(s-.074,.074)]);
      for (const { a, b, depth, key } of cells)
        if (depth) {
          if(+id===141326)sills.push({u:x,v:y,k:(u-x)/w,l:(t-y)/w,a,b,d:depth});
          const [px, py] = at((a + b) / 2, -0.705);
          linkEntries.push({
            id: +id,
            no:no==='441'&&a>cells[0].a?'439':no,
            store:no==='441'?(a===cells[0].a?'441':'PUUFFY'):store,
            x: px,
            y: py,
            yaw: (Math.atan2(u - x, y - t) * 180) / Math.PI,
          });
          if(no==='441'||no==='433'){
            // 433's display return is 27 mm proud of the glass, the
            // wider 62 mm stop is only on the last 44 mm of the recess.
            // Extending the stop to the street blocked a strip of the bay.
            const deep=no==='433'&&depth>.5;
            const pivot=deep||no==='441'&&a>cells[0].a;
            const jamb=deep?.0271:pivot?.052:.02503;
            const stop=pivot?.072:.046, latch=pivot?(deep?.132:.12):.131;
            const far=deep?0:pivot?.019:.02303;
            const d=depth-(pivot?(deep?.103:.106):.075);
            ring.push(at(a,deep?-.021:pivot?0:-.023),at(a+jamb,deep?-.021:pivot?.016:-.023),at(a+jamb,depth-.048),
              at(a+stop,depth-.048),at(a+stop,depth),at(a+latch-.017,depth),
              at(a+latch-.017,d),at(a+latch,d-.017),
              at(a+latch+.017,d),
              ...(pivot?[at(a+latch+.017,depth)]:[
                at(a+latch+.017,d-.017),at(a+.248,d-.017),
                at(a+.265,d),at(a+.265,depth),
                at((a+b)/2-.134,depth),at((a+b)/2-.134,depth-.022),
                at((a+b)/2+.133,depth-.022),at((a+b)/2+.133,depth)
              ]),
              at(b-.056,depth),at(b-.056,depth-.048),at(b-far,depth-.048),at(b-far,deep?0:pivot?-.047:-.023));
            if(far)ring.push(at(b,0));
            continue;
          }
          // The fixed stop is not a plate across the glass. The hinge
          // projects 109 mm, the centre notice 41 mm and the glass 26 mm.
          // Both high kick plates extend into the player's swept volume.
          const face=no==='328'?.088:key==='v'?.091:
            no==='462–464'?.076:.026;
          const base=depth-face;
          const hinge=a+.068;
          const outer=hasBell(style)?bellBox:stileEdge;
          const width=outer.right;
          // Low projecting plinth on end piers. The horizontal strap and
          // stripe on the two specialist shops extend past their plinth.
          const foot=wideBand(style)?pierBand:stoneFoot;
          const corner=(s,d)=>ring.push(at(a-.001,d),at(a+s,d),at(a+s,outer.start));
          if(no==='309')corner(.022,-.12);
          else if(no==='403'&&a===cells[0].a)corner(.015,-.12);
          else if(no==='360')corner(-.005,-.124);
          else if(a===cells[0].a)corner(foot.right,foot.front);
          else ring.push(at(a,outer.start));
          ring.push(at(a+width,outer.start),at(a+width,outer.end));
          if(hasBell(style))ring.push(at(a+stileEdge.right,outer.end),at(a+stileEdge.right,stileEdge.end));
          const bar=key==='D'||key==='v';
          const left=bar?.023:.002,right=bar?.024:.002;
          ring.push(at(a+left,stileEdge.end),at(a+left,depth-.047),at(hinge-.018,depth-.047),
            at(hinge-.018,depth-.091),at(hinge,depth-.109),at(hinge+.018,depth-.091),
            at(hinge+.018,base));
          if(no==='360'){
            // No. 360 has a number plate on the left leaf and separate
            // notices on both panes. A rail above eye level clears the
            // walking cylinder, so only the low hardware belongs here.
            const x=(a+b)*.5;
            ring.push(at(x-.692,base),at(x-.692,depth-.048),
              at(x-.647,depth-.048),at(x-.647,depth-.054),
              at(x-.176,depth-.054),at(x-.176,depth-.048),
              at(x-.131,depth-.048),at(x-.131,base));
          }else if(no==='388'){
            // The four paper notices occupy the left leaf only.
            const x=a+.063+(b-a-.127)/4;
            ring.push(at(a+.119,base),at(a+.119,depth-.04),
              at(x-.103,depth-.04),at(x-.103,depth-.041),
              at(x+.122,depth-.041),at(x+.122,depth-.04),
              at(a+.696,depth-.04),at(a+.696,base));
          }else if(style!=='metal'&&face<.041){
            const centre=a+.063+(b-a-.127)/(key==='D'?4:2);
            ring.push(at(centre-.103,base),at(centre-.103,depth-.041),
              at(centre+.122,depth-.041),at(centre+.122,base));
          }
          for(let j=0;j<(key==='D'?2:1);j++){
            const p=leafPull(a,b,key,j),d=depth-pullBase-pullStandOff;
            ring.push(at(p-pullRadius,base),at(p-pullRadius,d),
              at(p-pullRadius*.707,d-pullRadius*.707),at(p,d-pullRadius),
              at(p+pullRadius*.707,d-pullRadius*.707),at(p+pullRadius,d),
              at(p+pullRadius,base));
          }
          if(no==='360'){
            const x=(a+b)*.5;
            ring.push(at(x+.163,base),at(x+.163,depth-.046),
              at(x+.409,depth-.046),at(x+.409,base));
          }
          if(key==='D'){
            const end=b-.069;
            ring.push(at(end-.018,base),at(end-.018,depth-.091),
              at(end,depth-.109),at(end+.018,depth-.091),at(end+.018,depth-.047));
          }else ring.push(at(b-.101,base),at(b-.101,depth-.058));
          ring.push(at(b-right,depth-.047),at(b-right,stileEdge.end));
          // Roll-shutter guide at Golden Iron; stone band beside Ngoc Chau.
          if(no==='401'&&a===cells[0].a) {
            ring.push(at(b-.034,.066),at(b-.034,-.039),at(b,-.039));
          }else {
            ring.push(at(b-stileEdge.left,stileEdge.end),at(b-stileEdge.left,stileEdge.start));
            const returnFoot=(inset,front)=>ring.push(
              at(b-inset,stileEdge.start),at(b-inset,front),at(b,front));
            if(no==='360')returnFoot(.001,-.124);
            else if(no==='388')returnFoot(.009,-.073);
            else if(b===cells.at(-1).b)returnFoot(foot.left,foot.front);
          }
          ring.push(at(b,0));
        }
    }
  }
  shopWalls.add(ring);
  linkRings.push(ring);
}

// Secondary entrances, civic buildings, steps and oriels use the same
// measured frame as the façade. Keep each projection a separate polygon
// so an interior recess is never filled with a convex hull.
import { sidePlaces, sideDepth, porchDepth, marketMarkers, courtNumbers } from './addresses.js';
export const civicDoor = {
  140213: { 3: [0.5, 2.525, '10', 'Anshei Minsk'] },
  141160: { 3: [0.5, 2.026, '58', 'Cecil Community Centre'] },
  141254: { 16: [0.5, 0.81, '379', 'Grossman’s Tavern'] },
  141256: { 0: [0.905, 0.86, '315', 'The Darcy'] },
  140522: { 1: [0.5, 0.82, '160', 'Kensington Market Lofts'] },
};
export const nassauLobby=[91.28,-643.27,5.53,3.72];
export const nassauGardens={17:[[0,1],[1,-1],[3,1]],22:[[0,-1],[2,1],[3,-1],[4,1]]};
{
  const [x,y,w,d]=nassauLobby;
  linkRings.push([[x,y],[x-w,y],[x-w,y-d],[x,y-d]]);
  linkRings.push([[x-4.735,y],[x-5.369,y],[x-5.369,y+.683],[x-4.735,y+.683]]);
  linkEntries.push({id:140535,no:'21',store:'Kensington Market Lofts',x:x-1.074,y:y+.73,yaw:-90});
  linkRings.push(roomFor(140535,13,.64,4.251,1.253));
  const ring=sites[140535][1];
  for(const i of [17,22]){
    const [x,y]=ring[i],[u,t]=ring[(i+1)%ring.length],pitch=Math.hypot(x-u,y-t)/(i===17?4:5);
    for(const [j,hand] of nassauGardens[i]){
      const a=pitch*j,b=a+pitch;
      linkRings.push(roomFor(140535,i,a+(hand>0?1.582:0)+.174,b-(hand<0?1.582:0)-.192,1.253));
    }
  }
}
export function roomFor(id, i, a, b, depth) {
  const r = sites[id][1],
    [x, y] = r[i],
    [u, t] = r[(i + 1) % r.length],
    w = Math.hypot(x - u, y - t);
  const along = (s, d) => [x + ((u - x) * s + (t - y) * d) / w, y + ((t - y) * s - (u - x) * d) / w];
  return [along(a, 0), along(a, depth), along(b, depth), along(b, 0)];
}
for (const [i, [, ring]] of Object.entries(sites)) {
  const id = +i,
    mask = sidePlaces[id]?.[4],
    gates = civicDoor[id];
  if (!mask && !gates) continue;
  ring.forEach(([x, y], i) => {
    const [u, t] = ring[(i + 1) % ring.length],
      w = Math.hypot(x - u, y - t);
    function gate(s, d, no, store) {
      const [px, py] = roomFor(id, i, s, s, d + 0.56)[1];
      linkEntries.push({ id, no, store, x: px, y: py, yaw: (Math.atan2(u - x, y - t) * 180) / Math.PI });
    }
    if(id===141258&&i===1){
      for(const x of [1.56,2.528])gate(x,1.482,'138','138 D’Arcy');
      return;
    }
    if(id===140470&&i===5){
      for(const x of [1.177,7.615,14.086])gate(x,.17,'2','2 Nassau');
      return;
    }
    if(id===141166&&i===0){
      gate(1.305,.17,'160','160 Huron · Building B / Glasgow court');
      return;
    }
    if(id===140942&&i===9){
      huronApproach((l,r,near,far)=>{
        const [,a,b]=roomFor(id,i,l,r,near),[,c,d]=roomFor(id,i,l,r,far);
        const fence=[a,c,d,b];
        linkRings.push(fence);shopWalls.add(fence);
      },gate);
      linkRings.push(roomFor(id,i,w*3.5/6-1.126,w*3.5/6+1.126,.545));
      return;
    }
    if(id===140895&&glasgowDoors[i]){
      const {x,depth,no}=glasgowDoors[i];
      if(depth){
        const shell=roomFor(id,i,x-.651,x+.912,depth);
        linkRings.push(shell);shopWalls.add(shell);
      }
      gate(x,depth+.17,no,no+' Glasgow');
      return;
    }
    const measured=entryData.get(id+'/'+i);
    if(measured){
      for(const e of measured.entries){
        const street=id===140635||id===140636?' Glen Baillie Place':' D’Arcy Street';
        gate(e.x,e.k===-1? .592:.165-e.d,e.no,e.no+street);
        if(e.porch)for(const u of [e.x-e.half+.071,e.x+e.half-.071]){
          const [a,b,c,d]=roomFor(id,i,u-.072,u+.072,1.219);
          const [,p,q]=roomFor(id,i,u-.072,u+.072,.432);
          linkRings.push([p,b,c,q]);
        }
      }
      return;
    }
    const axis=marketAxis[id+'/'+i];
    if(axis){
      if(axis.bounds.length!==mask[i].length || axis.bounds.at(-1)>=w)throw Error('Invalid frontage '+id+'/'+i);
      if(id===140153){
        for(let j=0;j<4;j++){
          const [l,r]=bayEnds(axis,w,j,4);
          if(j===1||j===2){
            const c=(l+r)*.5, half=Math.min(.948,(r-l)*.483);
            linkRings.push(roomFor(id,i,c-half-.009,c+half+.009,1.256));
            const no=axis.numbers[j];
            gate(c,1.256,no,no+' '+axis.street);
          }else linkRings.push(roomFor(id,i,l+.019,r-.019,.861));
        }
        return;
      }
      for(const [k,no] of Object.entries(axis.numbers)){
        const [l,r]=bayEnds(axis,w,+k,axis.bounds.length);
        gate((l+r)/2,.17,no,no?no+' '+axis.street:sidePlaces[id][0]);
      }
      return;
    }
    const row = mask?.[i];
    if (row)
      for (let k = 0; k < row.length; k++) {
        const slot = w / row.length,
          letter = row[k],
          s = (k + 0.5) * slot;
        if (porchDepth[letter]) {
          const half = Math.min(letter === 'p' ? 0.948 : 1.126, 0.483 * slot);
          linkRings.push(roomFor(id, i, s - half, s + half, porchDepth[letter]));
        }
        if (sideDepth[letter]) {
          const title = sidePlaces[id][0];
          if(courtNumbers[id]){
            const no=courtNumbers[id][i][k],street=id===141101?' Glasgow':(id===141263||id===141262)?' Baldwin':' Huron';
            gate(s,porchDepth[letter]||.17,no,no?no+street:title);
          }else if(id===140124){
            const no=({0:['13'],4:[null,'15','17'],44:['7',null,'9',null,null,'11']})[i][k];
            const x=i===44?[1.348,0,6.676,0,0,14.532][k]:i===4?(k===1?4.086:6.756):w*.25;
            gate(x,.17,no,no+' Oxford');
          }else if(id===140196){
            const no=i===2?'20':'18';
            gate(s,.17,no,no+' Oxford');
          }else gate(s, porchDepth[letter] || 0.17, title.split(' ')[0], title);
        }
      }
    if (gates?.[i]) {
      const [p, d, no, name] = gates[i];
      gate(w * p, d, no, name);
    }
  });
}
for (const [x, y] of marketMarkers)
  linkRings.push([
    [x - 0.21, y - 0.21],
    [x + 0.21, y - 0.21],
    [x + 0.21, y + 0.21],
    [x - 0.21, y + 0.21],
  ]);

// Raised entrance stairs and the exposed fire escape have solid stringers.
// Keep the overhanging handrails out of the street-level collision mask.
for (const [id, i, half, depth] of [
  [140213, 3, 2.485, 2.526],
  [141160, 3, 1.412, 2.026],
]) {
  const ring = sites[id][1],
    p = ring[i],
    q = ring[i + 1],
    mid = Math.hypot(p[0] - q[0], p[1] - q[1]) / 2;
  linkRings.push(roomFor(id, i, mid - half, mid + half, depth));
}
linkRings.push(roomFor(141160, 1, 0.312, 10.279, 1.412));
for (const [id, i, frac, no, store] of [
  [140466, 2, 0.5, '8', 'Oxford Street'],
  ...darcySouth.map((s,i)=>[141256,2,s,i===3?'140':'',i===3?"140 D'Arcy Street · The Darcy":"D'Arcy Street"]),
  [140658, 1, 1.5 / 8, '161', 'Baldwin Green P'],
  [140658, 9, 2.5 / 4, '20', 'St Andrew Green P'],
]) {
  const r = sites[id][1],
    [x, y] = r[i],
    [a, b] = r[(i + 1) % r.length],
    s = Math.hypot(x - a, y - b) * frac;
  const [px, py] = roomFor(id, i, s, s, 0.721)[1];
  linkEntries.push({ id, no, store, x: px, y: py, yaw: (Math.atan2(a - x, y - b) * 180) / Math.PI });
}

// Articulated commercial bays and the recessed front doors of the
// Kensington and Oxford terraces own the entire City polygon.
for(const ring of streetRings()){
  shopWalls.add(ring);
  linkRings.push(ring);
}
