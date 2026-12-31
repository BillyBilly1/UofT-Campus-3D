import {ashlar34,greenReturns} from './walmer-courts.js';
import {courtLots} from "./court-plans.js";
import {courtHouse} from "./court-houses.js";
import {huronCourt} from './huron-yard.js';
import {yardEdges,addYardCrowns} from './annex-yards.js';
import { furnish, volumes, readingLight, parlour, returnDepth } from './room-fittings.js';
import {foyer44,foyer50} from './walmer-lobbies.js';
import { wadsworth } from './wadsworth.js';
import { kendalBend } from './kendal-plans.js';
import { kendalBuildings } from './kendal-buildings.js';
import { bernardEast, squareTrees } from './sibelius.js';
import { lowther175 } from './lowther175.js';
import { courtyard40, courtWing } from './court-entries.js';
import { lowther171 } from './lowther171.js';
import { audleyCourt } from './audley.js';
import { flowerTower } from './walmer-towers.js';
import { connection } from './walks.js';
import { border, bowl, species } from './gardens-detail.js';
import { pairDoors, bracket } from './joinery.js';
import { edgeLots } from './edge-plan.js';
import { edgeHome } from './edge-homes.js';
import { edgeChurch } from './edge-church.js';
import { group } from '../../../engine/geometry/context.js';
import { Tree } from '../landscape/grove.js';
import { markers } from './edge-verges.js';
import {
  B, M,
  oak,
  Z,
  rod,
  inscription,
  white,
  lamp,
  panel,
  v,
  perimeter,
  plate,
  sash,
  lights,
  band,
  stone,
  cream,
  sill,
  buff,
  lead,
  redbrick,
  ash,
  iron,
  concrete,
  soot,
  bark,
  brass,
  copper,
  ochre,
  paleglass,
  bronze,
} from './parts.js';

// Storeys, facade, metalwork, lobby wall, balconies, and rooftop plant bounds
// from the separate 3D Massing elevations. The drum at 44 Walmer has continuous
// ribbon windows following its measured walls, unlike the three-storey walkups.
const courts = {
  359946: [6, ochre, cream, 6, true, [-32.83, 787.85, -27.62, 792.32, 24.01]],
  357478: [3, redbrick, bronze, 7, false],
  359950: [8, new M(0x37373b,.228), iron, 14, true, [-49.22, 846.67, -41.64, 851.89, 31.27]],
  357471: [4, bark, cream, 8, false, [-38.19, 918.87, -35.68, 922.84, 14.24]],
  360436: [11, stone, copper, 25, false, [-50.69, 941.61, -36.19, 968.03, 39.4]],
  357466: [3, soot, bronze, 1, false],
};
// A second set of leaves beyond the entrance, with a narrow bank of
// mail slots to the side. Keep a clear route through the vestibule.
function innerHall(id,x,a,b,z,t){
  const walmer22=id===359946,offset=walmer22?-.107:.141,
    c=x+offset,u=c-.552,v=c+.552;
  B(u,1.824,z,v,1.981,t-.172,walmer22?oak:iron);
  for(const q of [u+.063,c+.026]){
    B(q,1.79,z+.692,q+.465,1.827,t-.302,stone);
    panel(q+.028,q+.438,1.785,z+.726,t-.353,lead);
  }
  for(const q of [c-.053,c+.053])B(q-.019,1.729,z+.877,q+.019,1.798,z+1.349,brass);
  for(const q of [u-.041,v+.041])B(q-.041,1.712,z,q+.041,2.084,t,sill);
  B(a+.109,.743,t-.124,b-.107,.942,t-.043,lamp);
  const l=walmer22?v+.105:a+.046,r=walmer22?b-.043:u-.105;
  if(r-l>.24){
    B(l,1.378,z+.433,r,2.071,t-.169,oak);
    const cols=walmer22?2:3;
    for(let j=0;j<cols;j++)for(let i=0;i<(walmer22?4:6);i++){
      const q=l+.022+j*(r-l-.033)/cols,w=(r-l-.033)/cols-.019,h=z+.642+i*.201;
      B(q,1.319,h,q+w,1.385,h+.182,ash);
      panel(q+.021,q+w-.026,1.314,h+.104,h+.132,iron);
    }
  }
}
// Room treatments for the three east-facing runs at 34 and the four
// bays at 22. The wall bends are surveyed. The contents are inferred.
const walmerRooms = {
  359946: { 6:['DB-T','RLVS','NCBS','TSDH','LVCR','BHTN'] },
  359950: { 12:['CT','DL','HS','NV','SR','TB','BV','LS'],
    14:['N-','VS','BL','RD','LN','HT','NC','TB'],
    16:['BD','RT','CB','VS','HB','DV','LC','RH'] },
};
function walmerRoom(type,a,b,lo,hi,t) {
  const w=b-a,d={B:1.471,N:1.628,T:1.33,C:1.222,D:1.749,L:1.51,R:1.418,S:1.295,V:1.19,H:1.549}[type];
  lights(a,b,lo,hi,Math.max(1,Math.round(w/.891)),t,0,d);
  if(type!=='D'){
    furnish(type,a,b,0,lo,hi,d);
    if('VLSRH'.includes(type)&&w>1.16){
      const u=type==='R'?a+.124:b-.526;
      B(u,d-.411,lo,u+.371,d,lo+.422,oak);
      if(type==='S'||type==='R')volumes(u+.015,d-.36,lo+.422,.328);
      if(type==='L'||type==='V'){
        B(u-.06,d-.167,lo+.774,u+.399,d,lo+1.112,lead);
        panel(u-.039,u+.378,d-.17,lo+.806,lo+1.087,cream);
      }
    }
    return;
  }
  // A desk with an independent return under the window.
  const z=lo+.204;
  B(a+.078,d-.662,z,b-.072,d-.046,z+.043,oak);
  for(const x of [a+.091,b-.151]) B(x,d-.625,lo,x+.06,d-.093,z,lead);
  volumes(a+.175,d-.412,z+.043,.402);
  readingLight(b-.372,d-.391,z+.043,.595);
  B(a+.057,.562,hi-.138,b-.057,.689,hi-.047,cream);
}
function court([id, height, name, , p]) {
  // 40 Walmer's municipal planning application 23 217877, p.10, records
  // four storeys and 12 m for the existing 33-suite building. Keep its
  // 14.24 m surveyed stairhouse, distinct from the main occupied volume.
  const h = id === 357471 ? 12 : height;
  const [n, skin, t, lobby, balconies, plant] = courts[id],
    drum = id === 360436;
  if(id===357466)greenReturns();
  perimeter(p, (w, i) => {
    const face22=id===359946, side22=face22&&[3,4,5].includes(i);
    const count = w < 1.062 ? 0 : Math.max(1, Math.round(w / (drum ? 2.74 : 3.53)));
    if (!count) {
      if(id===359950){
        ashlar34(0,w,.2,3.37,i);
        for(let j=1;j<8;j++){
          const z=.2+(h-.2)*j/8;
          panel(0,w,-.022,z-.081,z+.032,white);
        }
      }
      return panel(0, w, 0, 0.077, drum ? 3.071 : h, side22?white:skin);
    }
    const pitch = (h - 0.2) / n,
      step = w / count;
    panel(0, w, 0, 0.08, 0.2, band);
    for (let j = 0; j < (drum ? 1 : n); j++) {
      const z = 0.2 + j * pitch,
        top = drum ? 3.071 : z + pitch;
      const m=side22?white:face22&&!j?concrete:skin;
      if(face22&&!j){
        B(0,-.037,top-.223,w,.018,top-.086,white);
        panel(0,w,-.026,z+.036,z+.174,band);
      }
      if(id===359950&&j){
        panel(0,w,-.022,z-.081,z+.032,white);
        for(let u=.723;u<w-.064;u+=1.266){
          panel(u-.008,u+.008,-.013,z+.04,z+.089,lead);
          panel(u-.008,u+.008,-.013,top-.508,top-.091,lead);
        }
      }
      if (drum) B(-0.021, -0.122, top - 0.19, w + 0.021, 0.074, top + 0.001, concrete);
      for (let k = 0; k < count; k++) {
        const x = step * (k + 0.5),
          door = i === lobby && !j && k === Math.floor(count / 2);
        const deck = balconies && j > 0 && step > 2.85 && (id === 359950 ? i !== 18 : (id===359946&&i===6)||k % 3 === 1);
        const punched=id===359950&&j&&!deck;
        const lo = door ? z : deck ? z + 0.103 : punched ? z+1.151 : z + (drum ? 0.638 : 0.813);
        const hi = door ? z + 2.417 : punched ? top-.758 : top - (drum ? 0.304 : 0.526),
          r = step * (door ? 0.377 : punched?.229:drum ? 0.448 : 0.319);
        const a = x - r,
          b = x + r;
        panel(k * step, a, 0, z, top, m);
        panel(b, (k + 1) * step, 0, z, top, m);
        if (z < lo) panel(a, b, 0, z, lo, m);
        panel(a, b, 0, hi, top, m);
        if(id===359950&&!j&&i>=8&&i<19){
          for(const [l,r,h,t]of [[k*step,a,z,top],[b,(k+1)*step,z,top],[a,b,z,lo],[a,b,hi,top]])
            ashlar34(l,r,h,t,i+2*k);
          if(!door){
            // Frost film leaves a clear upper strip and a clear desk
            // reveal. The full-depth room and glass remain behind it.
            panel(a+.044,b-.044,.072,lo+.117,hi-.437,new M(0xb2c5bf,-8));
            B(a,.018,hi-.464,b,.162,hi-.419,white);
          }
        }
        if (door) {
          const start = v(...p[i]),
            u = v(...p[(i + 1) % p.length])
              .sub(start)
              .unit();
          connection(id, start, Z.cross(u), x, Math.max(1.696, Math.min(2.514, r * 2)), 0.18, 0.184);
          if (id === 357471) {
            courtyard40(x, r, z, hi);
            B(x - r - 0.076, -0.41, 0.129, x + r + 0.076, 0.369, 0.214, stone);
            B(x - step * 0.53, -1.918, hi + 0.053, x + step * 0.53, 0.03, hi + 0.237, t);
            B(x - 0.472, -0.932, hi + 0.015, x + 0.472, -0.844, hi + 0.063, lamp);
            continue;
          }
          if(id===357466){
            // Slender glazed pair and bright projecting lintel over
            // independent brick piers. Preserve the back doors.
            B(a,.01,z,b,2.177,z+.032,stone);
            B(a,.01,hi-.018,b,2.177,hi+.012,sill);
            panel(a,b,2.131,z,hi,lead);
            for(const s of [-1,1]){
              const k=x+s*r;
              B(k-.028,-.031,z,k+.028,2.148,hi,stone);
              B(k-.052,.249,z,k+.052,.408,hi,bronze);
              B(k+s*.22-.159,-.269,z,k+s*.22+.159,.036,hi+.126,redbrick);
              B(k+s*.22-.177,-.311,z,k+s*.22+.173,.042,z+.276,band);
              const u=x+.13*s;
              rod(v(u,.003,.959),v(u,.003,1.483),.022,bronze,6);
              for(const h of [.972,1.47])B(u-.014,-.012,h,u+.015,.312,h+.032,bronze);
            }
            panel(a,b,.362,z+.043,hi-.025,paleglass);
            B(x-.042,.262,z,x+.042,.388,hi,bronze);
            for(const h of [z+.035,z+.917,hi-.322,hi-.062])
              B(a,.261,h,b,.395,h+.061,bronze);
            innerHall(id,x,a,b,z,hi);
            B(a-.452,-1.827,hi-.018,b+.452,.044,hi+.362,white);
            B(a-.495,-1.864,hi+.348,b+.49,.084,hi+.413,sill);
            B(a-.277,-1.653,hi-.051,b+.278,-1.521,hi,lamp);
            inscription('50',x-.228,-1.848,hi+.061,.453,.212,iron);
            continue;
          }
          const hall=id===359946||id===359950;
          pairDoors(x, 2 * r, z, hi - z, 0.351, t, bronze,brass,hall);
          if(hall)innerHall(id,x,a,b,z,hi);
          B(x - r - 0.076, -0.41, 0.129, x + r + 0.076, 0.369, 0.214, stone);
          for (const s of [-1, 1]) {
            const q = x + s * (r + 0.115);
            B(q - 0.073, -0.127, 0.193, q + 0.073, 0.048, hi + 0.037, stone);
            B(q - 0.057, -0.167, 1.16, q + 0.061, -0.11, 1.491, iron);
            for (let j = 0; j < 4; j++)
              panel(q - 0.036, q + 0.036, -0.169, 1.224 + j * 0.06, 1.263 + j * 0.06, j ? brass : lamp);
          }
          if (!drum) {
            const office = id === 359950 || id === 359946;
            for (const u of [a + 0.06, b - 0.06]) B(u - 0.061, -0.129, 0.216, u + 0.061, 0.156, hi, t);
            if(!hall)B(a + 0.137, 0.923, 0.239, b - 0.126, 1.198, 0.921, oak);
            if(!hall)B(a + 0.095, 0.876, 0.917, b - 0.083, 1.231, 0.982, stone);
            for (const u of [x - 0.128, x + 0.128])
              B(u - 0.019, -0.065, 0.824, u + 0.019, 0.346, 1.411, brass);
            if (office) {
              for (const u of [a - 0.213, b + 0.213])
                B(u - 0.103, -0.172, 0.112, u + 0.103, 0.041, hi + 0.197, concrete);
              B(a - 0.353, -0.236, hi - 0.038, b + 0.345, 0.193, hi + 0.194, lead);
            } else {
              for (const u of [a - 0.203, b + 0.203])
                for (let k = 0; k < 7; k++)
                  B(u - 0.118, -0.17, 0.221 + 0.34 * k, u + 0.118, 0.016, 0.538 + 0.34 * k, band);
              B(a - 0.371, -0.259, hi - 0.052, b + 0.378, 0.142, hi + 0.162, stone);
            }
          }
          if (drum) {
            B(x - 0.468, 0.773, 0.264, x + 0.424, 1.027, 1.232, oak);
            B(x - 0.516, 0.747, 1.231, x + 0.473, 1.15, 1.299, stone);
            B(x - 0.429, 0.919, 2.344, x + 0.471, 1.022, 2.418, lamp);
            continue;
          }
          if(face22){
            B(a-.627,-2.134,hi+.117,b+.627,.103,hi+.266,white);
            B(a-.664,-2.172,hi+.251,b+.664,.096,hi+.307,sill);
            for(const x of [a-.465,b+.464]){
              B(x-.059,-1.977,hi+.034,x+.059,.066,hi+.139,white);
              rod(v(x,-.173,hi-.564),v(x,-1.457,hi+.111),.037,white,5);
            }
            B(x-.474,-1.061,hi+.078,x+.474,-.944,hi+.126,lamp);
            inscription('22',x-.165,-2.159,hi+.131,.329,.118,iron);
            continue;
          }
          for (const s of [-1, 1]) bracket(x + s * step * 0.461, 0.01, hi + 0.057, 0.16, 0.557, t);
          B(x - step * 0.53, -1.918, hi + 0.053, x + step * 0.53, 0.03, hi + 0.237, t);
          B(x - step * 0.51, -1.94, hi + 0.091, x + step * 0.51, -1.92, hi + 0.122, brass);
          B(x - 0.463, -1.977, hi - 0.051, x + 0.463, -1.871, hi + 0.306, bronze);
          inscription(name.split(' ')[0], x - 0.201, -1.991, hi + 0.024, 0.402, 0.217, white);
          B(x - 0.472, -0.932, hi + 0.015, x + 0.472, -0.844, hi + 0.063, lamp);
        } else if (id === 357471 && (i === 6 || i === 8 || i === 10)) {
          if (!j) courtWing(i, x, r, lo, hi);
          // Two end wings flank a narrower, vertically glazed stair.
          const trim = i === 8 ? lead : cream;
          const type=({6:['BN','LV','HT','RS'],10:['TB','SR','NH','VL']})[i]?.[j]?.[k];
          const d=returnDepth(id,type,j);
          sash(a, b, 0, lo, hi, i === 8 ? 1 : i === 6 ? 3 : 2, trim, !j,d);
          if(type)parlour(id,type,a,b,lo,hi,d);
          if(j&&i!==8&&type&&b-a>1.17){
            const x=i===6?a+.094:b-.498;
            if('HSL'.includes(type)){
              B(x,.592,lo,x+.399,.762,lo+.322,oak);
              volumes(x+.023,.607,lo+.322,.336);
            }else if('RV'.includes(type)){
              const w=(b-a)*.258;
              B(a+.084,.367,lo+.051,a+w,.426,hi-.072,stone);
              for(const v of [a+.112,a+w-.075])B(v,.349,lo+.083,v+.02,.367,hi-.104,cream);
            }
          }
          B(a - 0.118, -0.163, lo - 0.081, b + 0.117, 0.076, lo, sill);
          panel(a - 0.119, b + 0.119, -0.049, hi, hi + 0.077, band);
          if (i === 8) {
            for (const u of [a - 0.124, b + 0.124]) B(u - 0.064, -0.131, z, u + 0.064, 0.027, top, lead);
            B(a, 0.637, lo + 0.727, b, 0.694, lo + 0.769, iron);
          } else if (!j && ((i === 10 && k === 1) || (i === 6 && k === 0))) {
            for (let l = 0; l < 9; l++)
              panel(a + 0.061, b - 0.061, 0.346, hi - 0.143 - l * 0.092, hi - 0.064 - l * 0.092, sill);
          }
        } else if (n === 3 || id === 357471) {
          const suite=id===357466&&i===1&&j;
          const d=suite?1.767:undefined;
          // Set the light at the actual rear wall of each room. Night
          // occupancy is illustrative. Retain the neighbouring sash depths.
          if(suite){
            const mode=([[],[0,1,2,0,1],[2,0,1,2,0]])[j][k];
            panel(a,b,d,lo,hi,[iron,new M(0x574d45,.37924),new M(0x706256,.37959)][mode]);
            B(a,.002,lo-.034,b,d,lo,oak);
            B(a,.002,hi,b,d,hi+.032,lead);
            for(const [l,r] of [[a-.035,a],[b,b+.035]])B(l,.002,lo,r,d,hi,ash);
            panel(a,b,.139,lo,hi,new M(0x90a1ae,-7));
            const split=mode===1?.39:mode===2?.618:.5;
            for(const q of mode===0?[.216,.784]:[split]){
              const u=a+(b-a)*q;
              B(u-.034,.073,lo,u+.034,.172,hi,t);
            }
            if(mode!==2)B(a,.061,hi-.433,b,.162,hi-.365,t);
            else B(a,.074,lo+.396,b,.169,lo+.442,t);
          }else sash(a, b, 0, lo, hi, id === 357471 && i !== 2 ? 2 : 3, t, !j,d);
          if(suite){
            const kind=['','NCTBN','TBNCT'][j][k];
            furnish(kind,a,b,.45,lo+.23,hi,d-.45);
            if(kind==='N'||kind==='C'){
              const q=j===1?b-.553:a+.118;
              B(q,.341,lo,q+.312,.579,lo+.363,oak);
              B(q-.041,.319,lo+.363,q+.345,.6,lo+.401,stone);
              volumes(q+.027,.374,lo+.401,.249);
            }else if(kind==='B'){
              for(let s=0;s<(j===1?6:3);s++)B(a+.071,.314,hi-.11-s*.107,b-.073,.356,hi-.036-s*.107,band);
            }
            B(a+.032,.737,lo,b-.032,d,lo+.233,oak);
          }
          B(a - 0.071, -0.101, lo - 0.079, b + 0.075, 0.036, lo, stone);
          panel(a - 0.08, b + 0.08, -0.02, hi, hi + 0.112, band);
        } else if (walmerRooms[id]?.[i]?.[j]?.[k]) {
          walmerRoom(walmerRooms[id][i][j][k],a,b,lo,hi,t);
        } else lights(a, b, lo, hi, Math.max(1, Math.round((2 * r) / 0.891)), t);
        if(drum&&!door)foyer44(i,a,b,lo,hi);
        if(id===357466 && i===1 && !door)foyer50(k,j,a,b,lo,hi);
        if (!j && !drum && !door && i === lobby) {
          B(a - 0.149, -0.243, lo - 0.151, b + 0.161, 0.064, lo - 0.055, stone);
          if (id !== 359950 && id !== 359946) {
            for (const u of [a - 0.047, b + 0.047])
              B(u - 0.069, -0.111, lo - 0.143, u + 0.069, 0.078, hi + 0.187, t);
            B(a - 0.154, -0.126, hi + 0.123, b + 0.158, 0.096, hi + 0.214, t);
          }
        }
        if (deck) {
          if(j<=3&&walmerRooms[id]?.[i]){
            const side=(k===0||j===2)?a-.205:b+.205;
            B(side-.029,-1.037,z+.081,side+.03,.037,z+1.417,t);
            B(side-.015,-1.143,z+1.382,side+.017,.047,z+1.448,cream);
            if(j===2||i===16){
              const q=side<a?side+.144:side-.697;
              B(q,-.724,z+.075,q+.562,-.264,z+.464,oak);
              B(q-.034,-.748,z+.463,q+.597,-.242,z+.527,cream);
            }
          }
          if(id===359950){
            B(a-.33,-1.206,z-.101,b+.33,.09,z+.077,white);
            B(a-.33,-1.217,z+.994,b+.33,-1.167,z+1.081,white);
            // Solid white apron on the east returns. The transparent
            // railing and its original glass plane are retained behind.
            panel(a-.298,b+.298,-1.193,z+.171,z+1.004,paleglass);
            for(const [l,r]of [[a-.293,x-.016],[x+.016,b+.292]])
              B(l,-1.244,z+.143,r,-1.211,z+.929,white);
            for(const p of [a-.29,x,b+.29])B(p-.017,-1.246,z+.057,p+.018,-1.154,z+1.036,lead);
            for(const p of [a-.29,b+.29])B(p-.026,-1.214,z+1.011,p+.021,.022,z+1.08,white);
            continue;
          }
          if(id===359946&&i===6){
            if(!k){
              B(.053,-1.206,z-.109,w-.053,.044,z+.079,concrete);
              B(.063,-1.229,z+.999,w-.064,-1.166,z+1.092,white);
              panel(.092,w-.081,-1.191,z+.151,z+1.001,new M(0x6189a2,-7));
              for(const u of [.1,w-.1])B(u-.036,-1.238,z+.063,u+.036,.024,z+1.1,white);
            }
            for(const u of [k*step+.224,x])B(u-.027,-1.234,z+.063,u+.026,-1.149,z+1.041,white);
            continue;
          }
          B(a - 0.33, -1.206, z - 0.101, b + 0.33, 0.09, z + 0.077, concrete);
          B(a - 0.33, -1.217, z + 0.994, b + 0.33, -1.167, z + 1.081, t);
          panel(a - 0.298, b + 0.298, -1.193, z + 0.171, z + 1.004, paleglass);
          for (const u of [a - 0.293, x, b + 0.293]) B(u - 0.025, -1.208, z, u + 0.025, -1.148, z + 1.018, t);
          for (const u of [a - 0.293, b + 0.293])
            B(u - 0.028, -1.212, z + 1.013, u + 0.029, 0.026, z + 1.087, t);
        }
      }
    }
    B(-0.012, -0.092, h - 0.173, w + 0.012, 0.088, h + 0.172, drum ? white : t);
  });
  if (drum) flowerTower(p, h);
  else plate(p, h, ash);
  // The door position, not a precomputed strip of grass, determines
  // where a path meets the circular street at each of the six addresses.
  const x=-24.107,k=species.Hosta;
  if(id===357478)for(const y of [822.237,826.14]){
    border([x - 2.053, y], [x + 2.016, y], k, 0.822, 0.911, 0.792);
    B(x - 2.07, y - 0.437, 0.102, x + 2.08, y + 0.439, 0.165, band);
    bowl(x + 2.572, y, 0.181, 0.412, 0.481, species.Lily);
  }
  if (id === 357471) {
    border([-24.836, 922.025], [-24.803, 928.591], species.Spirea, 0.987, 1.166, 1.351);
    border([-28.235, 911.104], [-28.228, 914.694], species.Box, 0.923, 0.893, 1.056);
    // Access to the church yard and the apartment's rear lot as visible on
    // the city orthophoto. Stop before the bend of Walmer Road.
    B(-79.159, 907.746, 0.097, -37.984, 911.791, 0.154, concrete);
    B(-78.969, 911.712, 0.092, -71.674, 927.744, 0.154, concrete);
    for (const y of [913.16, 915.89, 918.62, 921.35, 924.08, 926.81])
      B(-77.057, y, 0.146, -71.852, y + 0.082, 0.158, cream);
    B(-68.958, 929.733, 0.094, -32.428, 933.244, 0.161, band);
    for (const y of [929.801, 933.051]) B(-68.472, y, 0.137, -32.411, y + 0.169, 0.273, stone);
  }
  if (id === 359946) B(-72.92, 786.13, h, -23.1, 795.01, 20.68, concrete);
  if (!plant) return;
  const [l, a, r, b, top] = plant;
  B(l, a, h, r, b, top, skin);
  B(l - 0.09, a - 0.09, top - 0.196, r + 0.09, b + 0.09, top, lead);
  for (let x = l + 0.46; x < r - 1.39; x += 1.73) {
    panel(x, x + 1.14, a - 0.012, top - 2.36, top - 0.66, iron);
    for (let z = top - 2.24; z < top - 0.6; z += 0.21) panel(x, x + 1.14, a - 0.026, z, z + 0.059, lead);
  }
}
export function annexEdges(selection = '') {
  for (const row of edgeLots) {
    const [id, , name, , p] = row;
    const label = 'Annex return / ' + name + ' · ' + id;
    if (selection && selection !== label) continue;
    group(label);
    if (courtLots.includes(row)) courtHouse(row);
    else if (id === 357110) wadsworth(row);
    else if (kendalBend.includes(row)) kendalBuildings(row);
    else if (id === 357460) edgeChurch(p);
    else if (id === 359952) lowther171(p);
    else if ([357157,356978,357031,357233].includes(id)) huronCourt(row);
    else if (courts[id]) court(row);
    else edgeHome(row);
    yardEdges(id);
    if (id === 358022) bernardEast();
    if (id === 357506) audleyCourt();
    if (id === 359953) lowther175();
  }
}
export { annexEdges as previewSelection };
export function edgeTrees(grove) {
  const nearby = grove.placements.filter(
    ({ origin: p }) => p.y > 749 && p.y < 1475 && (p.x < 34 || p.x > 219),
  );
  for (const [x, y, k, f] of markers) {
    if (nearby.some(({ origin: p }) => Math.hypot(p.x - x, p.y - y) < 3.5)) continue;
    const tree = new Tree(k, v(x, y, 0.146), y % 6.28, f * 0.83, f, 38, true);
    nearby.push(tree);
    grove.placements.push(tree);
  }
  squareTrees(grove, nearby);
  addYardCrowns(grove);
}
