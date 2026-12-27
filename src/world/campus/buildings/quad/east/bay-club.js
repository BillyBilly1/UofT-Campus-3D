import { bayLibrary, bayCorner, dining, slats, studio } from './suites.js';
import { subway, sunny, forecourt, mat, concierge } from './bay-interiors.js';
import { exposedAggregate } from '../../../../../engine/materials/masonry.js';
// Bay Club and Allegro. The two clipped height surveys have common party
// walls, one retail deck, two separate crowns and opposed living-room stacks.
// Plan coordinates are the 2025 Toronto massing in the local Campus frame.
import {
  M, B, X, Y, Z, v, rod, face, panel, plate, span, group, ash, cream, concrete, lead,
  zinc, iron, chalk, grille, glazing, door, pane, oak, lamp,
} from '../../axis-north/fabric.js';
import { label, enamel, ivory } from '../../yonge-mid/finishes.js';
import {
  elevations, levels, openings, balcony, sash, handrail, silver, living, room, study,
  housing, coping, cooler, exhaust, guard, jamb,
} from './assembly.js';
import { granite, plinth, pink, glassBar, pier, fanPortal, canopy, storefront, fixtures, service, sign } from './arcade.js';

const bayClub = [
  [1367.55,-15.49],[1367.79,-36.03],[1368.71,-36.02],[1368.75,-39.33],
  [1371.95,-39.29],[1387.60,-39.11],[1390.80,-39.07],[1390.77,-35.76],
  [1391.68,-35.75],[1391.44,-15.21],[1390.52,-15.22],[1390.48,-11.91],
  [1387.28,-11.95],[1371.63,-12.13],[1368.43,-12.17],[1368.47,-15.48],
];
const allegro = [
  [1367.99,-67.7],[1368.23,-88.25],[1369.15,-88.23],[1369.19,-91.54],
  [1372.42,-91.50],[1388.07,-91.33],[1391.25,-91.29],[1391.21,-87.97],
  [1392.13,-87.96],[1391.88,-67.42],[1390.96,-67.43],[1390.93,-64.12],
  [1387.75,-64.16],[1372.10,-64.34],[1368.87,-64.38],[1368.91,-67.69],
];
const common = [
  [1371.63,-12.13],[1368.43,-12.17],[1368.47,-15.48],[1366.6,-15.5],[1366.61,-16.06],
  [1362.74,-16.1],[1362.77,-18.72],[1362.32,-18.73],[1362.48,-32.92],[1362.94,-32.92],
  [1362.97,-35.53],[1366.84,-35.49],[1367.05,-68.27],[1363.18,-68.32],[1363.21,-70.93],
  [1362.76,-70.94],[1362.93,-85.13],[1363.38,-85.13],[1363.41,-87.74],[1367.28,-87.7],
  [1367.36,-94.69],[1369.16,-94.67],[1369.21,-98.99],[1391.25,-98.74],[1391.2,-94.41],
  [1393,-94.39],[1392.92,-87.93],[1394.88,-87.91],[1394.64,-67.39],[1392.64,-67.41],
  [1392.52,-42.28],[1395.4,-42.25],[1405.9,-31.57],[1407.02,-31.55],[1406.75,-8.59],
  [1390.83,-8.78],[1390.78,-4.46],[1375.33,-4.64],[1375.39,-8.98],[1371.59,-9.02],
];
const cast = new M(0xcdb9ac,exposedAggregate), ivoryCast = new M(0xd9cdc2,0.0214);
const mesh = new M(0x97948e,0.42), sandblast = new M(0xb9a399,0.0214);
const casement = sash([0.227,0.729], silver, [0.236,0.81], [2,0.236,0.81]);
const twin = sash([0.52],mesh,[0.34],[0,0.34,0.98]);
const sliding = sash([0.241,0.5,0.759],silver,[0.853]);
const rail = handrail(4,zinc), endRail = handrail(3,silver);
const window = { frame:casement, wall:cast, edge:0.286, sill:0.49, head:0.299, stool:ivoryCast, back:study, depth:1.779, contents:slats };
const narrow = { ...window,frame:twin,edge:0.351,back:room,contents:studio };
const salon = { ...window,frame:sliding,edge:0.156,sill:0.18,head:0.238,back:living,contents:bayCorner };
const centre = { ...salon, rail, nose:-1.63, rear:0.53, slab:ivoryCast, metal:silver };
const corner = { ...centre, frame:casement, nose:-1.71, rear:0.19, rail:endRail };
const terrace = { ...centre, contents:dining, frame:twin, rear:1.32, nose:-0.149, rail:endRail };
function rib(x,z,h,d,m=ivoryCast) {
  B(x-0.113,-d,z,x+0.113,0.132,h,m);
  panel(x-0.111,x+0.111,-d-0.003,h-0.128,h-0.09,mesh);
}
function bayFace(w,fit,floors,south) {
  const a = south ? 5.28 : 8.54, b = a+5.82;
  const order=south
    ? [[0,2.66,window],[2.66,a,narrow],[b,b+2.73,window],[b+2.73,b+5.92,window],[b+5.92,w,window]]
    : [[0,2.91,window],[2.91,5.78,window],[5.78,a,window],[b,b+2.068,narrow],[b+2.068,b+3.996,narrow],[b+3.996,w,window]];
  const top=floors.at(-1);
  for (const [l,r,p] of order) {
    openings(fit,l,r,floors,p);
    if (l>0 && l!==b) rib(l,30.5,top,0.174,cast);
  }
  balcony(fit,a,b,floors,south?{...centre,contents:dining}:centre);
  for(const x of [a,b]) rib(x,30.5,top,0.409);
  const cap = south ? 84.5:97.6;
  for(const x of [a+0.251,(a+b)/2,b-0.251]) {
    B(x-0.173,-0.873,top-0.308,x+0.173,3.993,cap+0.617,cast);
    B(x-0.19,-0.907,cap+0.57,x+0.19,4.025,cap+0.702,ivoryCast);
  }
  B(a-0.196,-0.311,top+1.242,b+0.196,0.211,top+1.639,ivoryCast);
}
function tower(p,top,n,shoulders,south) {
  const floors=levels(30.5,top,n);
  elevations(p,(w,i,fit)=>{
    if(i===0) bayFace(w,fit,floors,south);
    else if(i===8) {
      const a=south?7.86:6.42, b=a+5.31;
      const lines=south?[0,2.48,5.09,a,b,b+2.41,b+4.69,w]:[0,2.24,4.51,a,b,b+2.93,b+5.83,w];
      for (let k=1;k<lines.length;k++) {
        const l=lines[k-1], r=lines[k];
        if (k===4) balcony(fit,l,r,floors,centre);
        else openings(fit,l,r,floors,(k===2||k===6)?narrow:window);
        if(k<7)rib(r,30.5,top,0.24);
      }
    } else if(i===4||i===12) {
      const { h }=shoulders[i===4?0:1];
      panel(0,w,0,30.5,h,cast);
      const attic=levels(h,top,2);
      for(let j=0; j<5; j++)openings(fit,j*w/5,(j+1)*w/5,attic,window);
    } else if([2,6,10,14].includes(i))balcony(fit,0,w,floors,corner);
    else if(w>2.41)openings(fit,0,w,floors,window);
    else panel(0,w,0,30.5,top,cast);
    B(-0.045,-0.093,top-0.536,w+0.045,0.161,top-0.38,ivoryCast);
  });
  for (const {outline,h} of shoulders) {
    const storeys=levels(30.5,h,n-2);
    elevations(outline,(d,k,put)=>{
      if(k===outline.length-1)return;
      if(d<1.36)panel(0,d,0,30.5,h,cast);
      else if(d>10) {
        for(let t=0;t<5;t++) {
          const u=t*d/5;
          openings(put,u,(t+1)*d/5,storeys,t===2?narrow:window);
          if(t>0)rib(u,30.5,h,0.19);
        }
      } else if(d>6) {
        openings(put,0,d/2,storeys,window);
        openings(put,d/2,d,storeys,window);
        rib(d/2,30.5,h,0.17);
      } else openings(put,0,d,storeys,narrow);
    });
    coping(outline,h,ivoryCast);
  }
  coping(p,top,ivoryCast);
}
function roofNorth() {
  const plant=[[1388.88,-28.62],[1382.3,-28.7],[1382.26,-25.24],[1383.66,-25.22],
    [1383.62,-22.17],[1382.61,-22.18],[1382.52,-14.51],[1371.14,-14.64],[1371.41,-36.85],[1388.97,-36.64]];
  housing(plant,93.3,97.6,cast,[0,5,8]);
  cooler(1384.17,-27.94,93.32,4.58,11.65,2.68,2);
  for (const x of [1372.21,1374.1,1375.93,1377.76,1379.63]) exhaust(x,-33.66,97.61,0.291,0.68);
  for (const [x,y] of [[1372.16,-28.18],[1379.71,-30.28],[1386.73,-29.86]])exhaust(x,y,97.61,0.18,0.46);
  B(1371.35,-26.63,97.616,1382.42,-26.36,97.72,zinc);
  B(1380.49,-36.52,97.615,1380.91,-14.88,97.708,cream);
}
function roofSouth() {
  const plant=[[1389.21,-66.57],[1371.50,-66.77],[1371.76,-88.92],[1379.29,-88.83],
    [1379.17,-78.58],[1383.07,-78.53],[1383.02,-74.67],[1389.31,-74.60]];
  const lower=[[1379.17,-78.58],[1379.29,-88.83],[1383.19,-88.78],[1383.1,-81.07],[1384.11,-81.05],[1384.07,-78.09],[1383.06,-78.11],[1383.07,-78.53]];
  housing(plant,80.5,84.5,cast,[0,2,3,6]);
  housing(lower,80.5,82.1,sandblast,[1]);
  cooler(1384.49,-88.11,80.512,4.73,10.94,3.37,2);
  for(const x of [1373.22,1375.03,1376.91,1378.71,1380.51])exhaust(x,-68.87,84.51,0.29,0.71);
  B(1371.72,-78.18,84.513,1382.91,-77.96,84.592,cream);
  for (const [x,y] of [[1373.7,-75.1],[1379.41,-73.11],[1377.48,-82.27]])exhaust(x,y,84.514,0.187,0.57);
}

const arcadeTop=7.02;
const podiumStoreys=levels(arcadeTop,30.5,7);
const podiumBay={...window,contents:dining,wall:granite,edge:0.329,head:0.324,sill:0.513};
const podiumLoggia={...terrace,wall:granite,edge:0.193,slab:plinth};
const tallOffice={...window,contents:studio,depth:2.17,frame:sliding,wall:sandblast,sill:0.231,head:0.224,edge:0.131};
function podiumRun(fit,w,plan) {
  const d=w/plan.length;
  for(let j=0;j<plan.length;j++) {
    const l=j*d, r=l+d;
    if(plan[j]==='L')balcony(fit,l,r,podiumStoreys,podiumLoggia);
    else if(plan[j]==='B')balcony(fit,l,r,podiumStoreys,{...corner,wall:pink,nose:-0.882});
    else if(plan[j]==='S')panel(l,r,0,arcadeTop,30.5,granite);
    else if(plan[j]==='R'){
      openings(fit,l,r,podiumStoreys.slice(0,2),{...tallOffice,contents:bayLibrary});
      openings(fit,l,r,podiumStoreys.slice(1),{...tallOffice,contents:bayCorner});
    }else if(plan[j]==='D')openings(fit,l,r,podiumStoreys,{...podiumBay,contents:slats});
    else openings(fit,l,r,podiumStoreys,plan[j]==='G'?tallOffice:podiumBay);
    if(j>0)rib(l,arcadeTop,30.5,0.163,pink);
  }
}
function transoms(a,b,y) {
  pane(a,b,4.01,6.31,Math.max(2,Math.round((b-a)/1.26)),glassBar,y,0,1.79,0.72);
  B(a,y-0.082,3.52,b,y+0.47,4.01,pink);
  B(a,y-0.08,6.31,b,y+0.68,arcadeTop,granite);
}
function clubPortal(w) {
  // Broad corner return and recessed west entrance on the north tower.
  const middle=w/2;
  mat(middle,2.53);
  concierge(middle,2.53,true,1.089);
  B(0,0,6.24,w,3.37,arcadeTop,granite);
  for(const x of [0.36,middle-2.73,middle+2.73,w-0.36])pier(x,6.28,0.72);
  for(const [a,b] of [[0,middle-2.73],[middle-2.73,middle+2.73],[middle+2.73,w]]) {
    transoms(a,b,2.58);
    if(a===middle-2.73) {
      storefront(a,b,2.53,3.53,0.5,4,(l,r,y)=>{
        B(l,y,0.17,r,y+0.9,0.966,oak);
        B(l-0.05,y-0.11,0.962,r+0.05,y+0.946,1.044,plinth);
      });
      B(a+0.17,0.04,3.286,b-0.17,2.708,3.643,glassBar);
      label('925',middle,-0.011,3.337,0.891,0.254,plinth);
      for(const t of [-1,1]) rod(v(middle+t*1.94,0.17,3.614),v(middle+t*1.94,2.59,5.113),0.035,silver,6);
    } else {
      pane(a+0.061,b-0.061,0.41,3.56,3,glassBar,2.58,0,2.52,0.724);
      B(a,2.47,-0.71,b,2.88,0.417,pink);
      canopy(a+0.16,b-0.16,2.59,2.27,3.28);
    }
  }
}
function planter(x,y,w,d,h) {
  const base=30.52;
  B(x,y,base,x+w,y+d,base+h,concrete);
  B(x-0.085,y-0.069,base+h,x+w+0.091,y+d+0.057,base+h+0.07,plinth);
  B(x+0.08,y+0.084,base+h+0.072,x+w-0.082,y+d-0.078,base+h+0.14,new M(0x545936,0.0212));
}
function parkTerrace() {
  B(1392,-31.3,30.504,1406.58,-9.01,30.578,plinth);
  for(let x=1392.5;x<1406.55;x+=0.808)face(v(x,-31.26,30.583),X.scale(0.018),Y.scale(22.17),ash);
  for(let y=-31;y<-9.2;y+=0.83)face(v(1392.1,y,30.585),X.scale(14.37),Y.scale(0.016),ash);
  for(const p of [[1392.28,-29.86,1.08,13.1,0.36],[1405.47,-27.71,0.98,14.61,0.49],
    [1398.18,-28.89,5.64,0.97,0.447],[1396.79,-23.82,3.26,1.21,0.5],[1393.09,-11.58,7.56,1.62,0.561],
    [1397.38,-18.39,3.83,1.49,0.417]])planter(...p);
  for(const [x,y] of [[1397,-15.31],[1402.84,-20.81],[1396.25,-25.61],[1401.37,-26.75]]) {
    rod(v(x,y,30.59),v(x,y,31.24),0.078,iron,7);
    rod(v(x,y,31.23),v(x,y,31.31),0.646,oak,12);
    for(const t of [-1,1]) {
      B(x-0.32,y+t-0.201,30.61,x+0.32,y+t+0.201,30.98,zinc);
      B(x-0.32,y+t*1.193-0.045,30.93,x+0.32,y+t*1.193+0.045,31.381,oak);
    }
  }
}
function bayRetail(w) {
  const slots=[0,6.04,13.38,20.62,26.78,w];
  for (const x of slots) pier(x,6.28,0.627,0.052);
  for(let j=0; j<slots.length-1; j++) {
    const l=slots[j],r=slots[j+1],x=(l+r)/2;
    transoms(l,r,1.34);
    canopy(l+0.051,r-0.051,1.34,2.41,3.589);
    if (j===1) {
      storefront(l,r,1.326,3.56,0.736,5,subway);
      mat(l+0.736*(r-l),1.326);
      B(l+0.193,1.14,2.63,r-0.173,1.31,3.46,enamel.pine);
      label('SUB',x-0.81,1.102,2.792,1.271,0.503,enamel.gold);
      label('WAY',x+0.631,1.102,2.792,1.48,0.503,ivory);
    } else if (j===2) {
      storefront(l,r,1.327,3.56,0.204,6,sunny);
      mat(l+0.204*(r-l),1.327);
      sign(l+0.254,r-0.254,1.138,2.653,0.784,'SUNNY TAIWANESE BREAKFAST',enamel.cream,enamel.orange);
    } else if(j===4) {
      storefront(l,r,1.34,3.56,0.71,5,(a,b,y)=>{
        fixtures(a,b,y+0.653,enamel.white,3);
        for(const x of [a+0.748,b-0.671])B(x-0.324,y+0.121,0.164,x+0.326,y+0.62,0.68,enamel.pink);
      });
      sign(l+0.246,r-0.243,1.153,2.648,0.762,'VENUS NAILS',enamel.white,enamel.purple);
    } else {
      storefront(l,r,1.33,3.56,0.49,4);
      B(l+0.252,1.167,2.67,r-0.241,1.311,3.397,plinth);
    }
  }
}
function podium() {
  const modules = {
    0:'P',1:'B',4:'B',5:'B',7:'PPLLP',9:'B',10:'L',11:'BPDLPGLDPB',12:'L',13:'B',
    15:'PPLLP',17:'B',18:'L',19:'PP',21:'P',22:'PPLGPPLP',23:'P',25:'PG',
    27:'BPDGLPB',29:'LPGDLPGL',31:'GRRG',33:'DGRRPGL',34:'PGDGL',35:'P',36:'LLLLP',37:'P',38:'P',39:'P',
  };
  elevations(common,(w,i,fit)=>{
    if(modules[i]) podiumRun(fit,w,modules[i]);
    else panel(0,w,0,arcadeTop,30.5,granite);
    if(i===7||i===15) forecourt(w,i===7?1.893:1.897,3.51,0.756);
    if(i===11) forecourt(w,6.046,1.346,1.194);
    if(i===19) forecourt(w,6.091,0.747,1.146);
    if(i===7)clubPortal(w);
    else if(i===15)fanPortal(w,909,arcadeTop);
    else if(i===11)bayRetail(w);
    else if(i===19) {
      transoms(0,w,0.762);
      storefront(0,w,0.751,3.541,0.219,6,(a,b,y)=>{
        fixtures(a,b,y+1.9,cream,3);
        panel(a,b,y-0.366,0.359,1.23,enamel.white);
      });
      sign(0.241,w-0.261,0.551,2.741,0.697,'FOOTCARE ON BAY',enamel.white,enamel.navy);
      canopy(0,w,0.76,1.82,3.562);
    } else if([22,34,36].includes(i)) {
      const cuts=i===22?[0,5.31,10.97,16.411,w]:i===34?[0,4.72,10.28,w]:[0,4.37,10.62,w];
      for(let u=1; u<cuts.length; u++) {
        const l=cuts[u-1], r=cuts[u];
        pier(l,6.341,0.626);
        storefront(l,r,1.818,3.513,0.46,4);
        transoms(l,r,1.82);
        if(i!==22)canopy(l+0.16,r-0.16,1.826,2.082,3.52);
      }
      pier(w-0.272,6.341,0.55);
    } else if([25,27,29].includes(i)) {
      const cuts=i===25?[0,w]:i===27?[0,6.01,10.27,13.26,w]:[0,7.98,12.27,15.64,21.08,w];
      for(let u=1;u<cuts.length;u++)service(cuts[u-1],cuts[u],0,arcadeTop,granite,u===2||i===25);
    } else if([31,33].includes(i)) {
      const cuts=i===31?[0,5.61,10.176,w]:[0,5.81,11.22,16.69,w];
      for(let j=1;j<cuts.length;j++) {
        const a=cuts[j-1],b=cuts[j];
        transoms(a,b,0.271);
        storefront(a,b,0.26,3.519,0.431,4);
        pier(a,6.311,0.529);
      }
    } else if(i===0||i===1||i===4||i===5) {
      const t=2.066;
      transoms(0,w,t);
      storefront(0,w,t,3.531,0.5,4);
      pier(0.332,6.341,0.635);
      B(0,0,6.201,w,2.121,6.328,plinth);
    } else if(w>2.14) {
      transoms(0,w,0.186);
      pane(0.231,w-0.231,0.411,3.537,w>3.2?3:2,glassBar,0.195,0,1.477,0.738);
      B(0,0,-0.691,w,0.481,0.415,pink);
      for(const x of [0,w-0.231])B(x,-0.026,0.41,x+0.231,0.47,3.561,granite);
    } else panel(0,w,0,-0.67,arcadeTop,granite);
    B(-0.038,-0.064,6.214,w+0.038,0.321,arcadeTop,granite);
    for(const h of [6.227,6.978,28.997,29.214,30.383])
      B(-0.031,-0.132,h,w+0.031,0.103,h+0.079,plinth);
  });
  coping(common,30.5,plinth);
  parkTerrace();
}
export function bayClubAndAllegro() {
  group('Bay / 35–39 Wellesley W and 905–929 Bay • arcade and garden deck');
  podium();
  group('Bay / 925 • The Bay Club');
  tower(bayClub,93.3,23,[
    {h:88.4,outline:[bayClub[4],[1371.99,-42.41],[1375.89,-42.36],[1375.9,-43.32],[1383.75,-43.23],[1383.74,-42.27],[1387.64,-42.22],bayClub[5]]},
    {h:87.9,outline:[bayClub[12],[1387.24,-8.84],[1371.59,-9.02],bayClub[13]]},
  ],false);
  roofNorth();
  group('Bay / 909 • The Allegro');
  tower(allegro,80.5,18,[
    {h:76.5,outline:[allegro[4],[1372.46,-94.62],[1388.11,-94.43],allegro[5]]},
    {h:75.5,outline:[allegro[12],[1387.71,-61.05],[1372.06,-61.23],allegro[13]]},
  ],true);
  roofSouth();
}
