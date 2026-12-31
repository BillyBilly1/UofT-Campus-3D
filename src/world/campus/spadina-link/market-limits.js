import {pairedDepth,porchSpan} from './nassau-bases.js';
import {verandaBounds} from './baldwin-porches.js';
import {leaves,doorGrille,entryPulls} from './market-leaf.js';
import {coffee,coffeeHeight,cellar,cellarHeight,paired,pairSplit,pairEnd,porch36,height36} from '../../../simulation/kensington-well.js';
// Identity, stationing, frontage widths and actual hinged leaf. Fractions
// are measured along each surveyed edge, not along a common street line.
// A recessed door and its two reveals form one notch in the walk mask.
import {marketLots} from './market-perimeter.js';
export const shops = {
 140170:{4:[['12',0,.502,.19,1.005,.638],['14',.502,1,.655,1.064,.493]]},
 141269:{0:[['2',0,1,.337,2.063,.354]],1:[['70',0,1,.5,2.282,.613]]},
 141270:{2:[['3',0,1,.811,1.664,.237]]},
 // West to east, including two separate levels of trade on the shared
 // 174–176 counter. Department names don't imply a separate entrance.
 140105:{
  4: [['184',0,1, .655,1.769,.301]],
  6: [['182',0,1, .748,1.149,.576]],
  8: [['180',0,1, .785,1.142,.641]],
  10:[['178',0,1, .311,1.238,.664]],
  12:[['176',0,.581, .623,1.791,.446],['174',.581,1,.268,1.216,.516]],
  17:[['172',0,.498,.493,1.929,.255],['170',.498,1,.717,1.341,.276]],
 },
};
// Door offsets at the level of the pavement. A single address can cover
// several businesses, e.g. the arcade at 58 and the food hall at 56.
Object.assign(shops,{
 140602:{
  8:[['64',0,.532,.214,1.173,.271],['66',.532,1,.279,1.114,.254]],
  12:[['70',0,.177,.779,1.038,.652],['72',.177,.402,.258,1.3,.37],
     // Keep 74's full opening inside 5455202, south of 76 (5455096).
     ['74',.402,.599,.229,1.055,.324],['76',.599,.819,.27,1.112,.425],
     ['78',.819,1,.55,1.088,.41]],
  16:[['80',0,1,.272,1.145,.273]],
  17:[['185',0,1,.632,1.921,.417]],
  21:[['187',0,1,.815,1.17,.354]],
 },
 140609:{
  // OAR 14208546 and 14208545 projected along the shared frontage.
  // Its normal offset is 4.90 m, so retain the surveyed building line.
  // At this station the entire door projects into parcel 5456267.
  4:[['54',0,.358,.773,1.055,.38],['56B',.358,.692,.392025,1.02,.263],['56D',.692,1,.175507,1.023,.534]],
  6:[['58',0,1,.48,1.813,.971]],
  7:[['60',0,1,.507,1.898,.663]],
  17:[['EXILE',0,1,.425,1.679,.564]],
 },
 140606:{3:[['46',0,1,.35,1.106,.286]],5:[['48',0,.329,.76,1.123,.297],['50',.329,.681,.317,1.146,.276],['52',.681,1,.188,1.081,.378]]},
 // Right-hand shop entries on HCD plates 117 and 119. Keep the jambs
 // within 5457710 and 5457465, not at the end of the combined wall.
 140285:{1:[['42',0,1,.588,1.051,.233]],2:[['44',0,1,.214,1.061,.428]]},
 // HCD pp.112,117. On these east-facing elevations increasing station
 // runs north, so Pearl's door is on the left and Lola's on the right.
 140219:{4:[['38',0,1,.484,1.183,.411]],5:[['40',0,1,.67,1.125,.61]]},
 140316:{8:[['24',0,1,.208,1.096,.41]]},
});
export const wards={
 140281:{2:[['16',0,.494,.783],['18',.494,1,.209]]},
 140260:{8:[['20',0,pairSplit,.836],['22',pairSplit,1,.14]]},
 140251:{10:[['37',0,.48,.791],['39',.48,1,.221]]},
 140264:{1:[['40',0,.506,.286],['38',.506,1,.713]]},
 140269:{0:[['44',0,1,.815]],2:[['42',0,1,.179]]},
 140284:{8:[['36',0,1,.226]],12:[['34',0,1,.798]]},
 140357:{5:[['35',0,1,.362]]},
 140359:{1:[['43',0,1,.397]]},
 140207:{9:[['39',0,.491,.86],['41',.491,1,.195]]},
 140346:{0:[['43',0,1,.413]],17:[['43B',0,1,.657]]},
 140384:{16:[['34',0,1,.5]]},
 140913:{8:[['107',0,1,.734]],5:[['105',0,1,.754]],2:[['103',0,1,.813]],0:[['99',0,.484,.831],['101',.484,1,.461]]},
 140912:{10:[['100',0,1,.788]],12:[['98',0,1,.799]],15:[['96',0,1,.41]],17:[['94',0,1,.623]],19:[['92',0,1,.651]]},
 140316:{10:[['26',0,1,.479]]},
 140604:{8:[['28',0,1,.48]]},
 140599:{18:[['30',0,1,.52]],22:[['32',0,1,.52]],25:[['34',0,.473,.23],['36',.473,1,.246]]},
};
for(const [id,edges] of Object.entries(wards)){
 const shop=shops[id]||={};
 for(const [edge,homes] of Object.entries(edges)){
  shop[edge]=homes.map(([n,l,r,p])=>[n,l,r,p,n==='34'&&id==='140384'?1.937:.928,id==='140207'?.657:.332]);
 }
}
export function counters(id,i,w){
 return (shops[id]?.[i]||[]).map(([no,u,t,at,leaf,d])=>{
  const l=w*u,r=w*t,x=l+(r-l)*at;
  const a=x-leaf/2,b=x+leaf/2;
  if(a<l+.126||b>r-.126) throw Error('Door outside shop '+[id,i,no,l,a,b,r]);
  return {no,l,r,a,b,d,x};
 });
}
// The HCD photographs show exterior runs on both semi-detached
// pairs. Heights and tread depths are estimates; the walk samples use
// exactly the same narrow flights as the geometry below each door.
export const entries={
  140281:{18:[3,.153,.295,1.186]},
  140260:{20:[5,.154,.263,1.351],22:[5,.154,.263,1.351]},
  140207:{39:[4,.154,.282,1.91],41:[3,.167,.305,1.91]},
  140284:{36:[3,.172,.292,1.92],34:[4,.166,.269,1.63]},
  140316:{26:[5,.163,.28,1.725]},
  140219:{40:[2,.141,.284,.789]},
  140599:{30:[4,.158,.284,1.353],32:[4,.164,.267,1.81],
    34:[3,.163,.274,1.601],36:[5,.159,.268,1.508]},
  140285:{42:[2,.155,.277,.972],44:[4,.153,.28,1.22]}
};
export const kerbDoors=[];
const stoops=[],railRings=[];
export function marketStep(x,y){
  if(x> -14&&x< -10&&y> -829.92&&y< -827.62){
    const z=height36(x,y);
    if(z!==undefined)return z;
  }
  if(x> -16.23&&x< -13.25&&y> -869.55&&y< -867.91){
    const z=cellarHeight(x,y);
    if(z!==undefined)return z;
  }
  if(x> -18.72&&x< -12.8&&y> -813.4&&y< -808.4){
    const z=coffeeHeight(x,y);
    if(z!==undefined)return z;
  }
  if(!((x> -5.1&&x<5.7&&((y< -534.35&&y> -538.67)||(y> -621.812&&y< -617.6)))||
       (x> -17.8&&x< -10.7&&y> -896&&y< -808)))return;
  for(const [a,b,ux,uy,n,rise,run,front,depth,left=-.644,right=.644] of stoops){
    const u=x-a,v=y-b;
    const local=u*ux+v*uy;
    if(local<left||local>right)continue;
    const out=u*uy-v*ux;
    if(out< -depth || out>front+(n-1)*run)continue;
    return .145+rise*(n-Math.max(0,Math.ceil((out-front)/run)));
  }
}
// The exterior bow of the two upper floors at No. 60 is a cantilever.
export function pavementRing(id,r){
 // The orthophoto includes the edge of 43 Oxford's open veranda.
 // Keep the east return but continue the recessed ground wall at edge 0.
 if(+id===140346)return [...r.slice(0,17),[r[16][0],r[0][1]]];
  return +id===140609?[...r.slice(0,8), ...r.slice(17)]:r;
}
export function streetOutline(id,ring){
 ring=pavementRing(id,ring);
 const walk=[];
 ring.forEach(([x,y],i)=>{
  const [r,t]=ring[(i+1)%ring.length], w=Math.hypot(r-x,t-y);
  const ux=(r-x)/w,uy=(t-y)/w;
  const p=(s,d)=>[x+s*ux-d*uy,y+s*uy+d*ux];
  walk.push([x,y]);
  // 99/101 Baldwin have two projecting, enclosed bays. Their central
  // open porch remains walkable all the way to both recessed leaves.
  if(+id===140604&&i===11){
    for(const [s,t,y,b]of [[-2.428,w,-3.852,-3.727],[w-.101,w,-3.786,.008]])
      railRings.push([p(s,y),p(t,y),p(t,b),p(s,b)]);
    for(const c of [.456,1.84]){
      for(const [d,k]of [[-1.691,.422],[-2.436,.217],[-.964,.217]])
        railRings.push(Array.from({length:12},(_,i)=>p(c+k*Math.cos(i*Math.PI/6),d+k*Math.sin(i*Math.PI/6))));
    }
  }
  if(+id===140913&&i===0)walk.push(p(.133,0),p(.133,-1.182),p(2.619,-1.182),p(2.619,0));
  for(const e of counters(id,id===140609&&i>7?i+9:i,w)){
    const {a,b,d,no}=e;
    const stairs=entries[id]?.[no];
    const guard=(u,v,j,k)=>railRings.push([p(u,j),p(v,j),p(v,k),p(u,k)]);
    if(id===140912||id===140913||id===140207)verandaBounds(e,guard);
    if(id===140264){
      const [l,r]=porchSpan(e),d=pairedDepth[no];
      for(const u of [l+.081,r-.081])guard(u-.114,u+.112,-d-.031,-d+.256);
    }
    if(id===140599&&no==='36'){
      const {l,r,nose,depth}=porch36;
      for(const u of [l,r])guard(u-.034,u+.034,nose,depth);
      guard(l,r,depth-.064,.012);
    }
    if(id===140260&&no==='20')guard(.073,2.351,-2.294,-.533);
    if(id===140281&&no==='16')guard(.116,2.088,-2.276,-.57);
    if(id===140281&&no==='18')guard(5.911,7.593,-2.036,-.561);
    if(id===140599&&no==='30')guard(1.616,3.986,-2.472,-1.045);
    if(id===140599&&no==='32')guard(-1.141,.116,-2.017,-1.309);
    if(id===140599&&no==='34')guard(1.601,3.192,-2.634,-2.533);
    if(id===140606&&no==='46')for(const u of [a-.074,b+.074])guard(u-.067,u+.067,-.463,.02);
    if(id===140606&&no==='48')guard(.121,2.308,-1.486,-1.162);
    if(id===140606&&no==='50')guard(b+.371,e.r-.329,-1.169,-.503);
    if(id===140606&&no==='52')guard(b+.236,e.r-.251,-.763,-.194);
    if(id===140609&&no==='EXILE'){
      guard(.088,1.12,-.989,-.362);
      guard(b+.298,e.r-.128,-.864,-.341);
    }
    if(id===140285&&no==='44'){
      const {l,r,nose,depth}=coffee;
      for(const u of [l,r])
        railRings.push([p(u-.046,nose),p(u+.046,nose),p(u+.046,.006),p(u-.046,.006)]);
    }
    if(id===140170&&no==='12'){
      // Patio screens enclose the tables, leaving a direct path to the recess.
      railRings.push([p(b+.433,-3.397),p(e.r-.098,-3.397),p(e.r-.098,-.81),p(b+.433,-.81)]);
    }
    if(id===140170&&no==='14'){
      guard(e.l+.153,a-.192,-.993,-.166);
      guard(b+.288,e.r-.107,-.635,-.112);
    }
    const bay=id===140281||id===140260;
    const low=no==='16'||no==='20';
    const bow=(l,r)=>{
      const depth=id===140281?.56:.486, bevel=(r-l)*.233;
      walk.push(p(l,0),p(l+bevel,-depth),p(r-bevel,-depth),p(r,0));
    };
    if(bay&&low)bow(e.l,a-.207);
    if(stairs){
      const edges=id===140260?paired(no):null;
      // One continuous tread across 20/22. Two independent centre-based
      // tests can both miss a point on the seam by a rounding unit.
      if(!edges)stoops.push([...p(e.x,0),ux,uy,...stairs,d]);
      else if(no==='20')stoops.push([...p(0,0),ux,uy,...stairs,d,edges[0],paired('22')[1]]);
      const [n,,run,front]=stairs,shop=+id===140285||+id===140219;
      const y=-front-(n-1)*run+(shop?-.022:.041);
      const rails=edges?[no==='20'?edges[0]+.041:edges[1]-.041]:[e.x-(shop?.615:.603),e.x+(shop?.615:.603)];
      if(edges&&no==='22'){
        for(const u of [cellar.l,cellar.r])
          railRings.push([p(u-.036,cellar.nose),p(u+.036,cellar.nose),p(u+.036,cellar.depth),p(u-.036,cellar.depth)]);
        railRings.push([p(cellar.l,cellar.depth-.081),p(cellar.r,cellar.depth-.081),p(cellar.r,.014),p(cellar.l,.014)]);
      }
      for(const u of rails){
        const k=shop?.027:.034,end=edges?pairEnd+k:.006;
        railRings.push([p(u-k,y),p(u+k,y),p(u+k,end),p(u-k,end)]);
      }
    }
    // Raised timber panels project 14 mm beyond the leaf. Round pulls
    // are octagons on plan, with the same orientation as the mesh.
    const solid=(!!wards[id]?.[i]&&id!==140384)||id===141269||id===141270;
    const face=d-.082;
    walk.push(p(a,-.049),p(a+.046,-.049),p(a+.046,face));
    if(solid)for(const {edge:[l,r,y],mouldings} of leaves(a,b,d,true)){
      walk.push(p(l,face),p(l,y));
      for(const [u,t,z] of mouldings)walk.push(p(u,y),p(u,z),p(t,z),p(t,y));
      walk.push(p(r,y),p(r,face));
    }
    walk.push(p(b-.053,face),p(b-.053,-.049),p(b,-.049),p(b,0));
    for(const x of entryPulls(a,b,no))
      railRings.push(Array.from({length:8},(_,j)=>p(x+.025*Math.cos(j*Math.PI/4),d-.134+.025*Math.sin(j*Math.PI/4))));
    if(id===141269||id===141270){
      // Main canopy supports and the two pairs of yellow side bollards.
      const main=no==='70',rad=main?.084:.086,n=main?8:9;
      for(const u of main?[-.882,w+.878]:[a-.25,b+.26])
        railRings.push(Array.from({length:n},(_,j)=>p(u+rad*Math.cos(2*j*Math.PI/n),(main?-1.943:-.446)+rad*Math.sin(2*j*Math.PI/n))));
    }
    if(id===140219||id===140285&&no==='42'){
      const [u,t,y]=doorGrille(e);
      guard(u,t,y-.013,y+.013);
      for(const x of [u,t])guard(x-.018,x+.018,y-.022,y+.029);
    }
    if(id===140285&&no==='44'){
      const {l,r,depth}=coffee,c=(l+r)*.5;
      walk.push(p(l,0),p(l,depth-.091),p(c-.598,depth-.091),p(c-.598,depth-.151),
        p(c-.527,depth-.151),p(c-.527,depth-.091),p(r,depth-.091),p(r,0));
    }
    if(bay&&!low)bow(b+.207,e.r);
    kerbDoors.push({id,no,x:p(e.x,0)[0],y:p(e.x,0)[1],nx:uy,ny:-ux,depth:d});
  }
  if(+id===140913&&i===0)walk.push(p(w-2.041,0),p(w-2.041,-1.182),p(w-.131,-1.182),p(w-.131,0));
 });
 return walk;
}
// City OID 141007, oriented from the north end of the Huron frontage.
export const huronBack=[[316.082,-781.147],[315.923,-795.393],[324.472,-795.488],
 [333.199,-795.283],[333.251,-790.64],[328.4,-790.586],[328.468,-784.479],
 [330.114,-784.497],[330.15,-781.305]];
export function streetRings(){
 return [...Object.entries(marketLots).map(([id,[,ring]])=>streetOutline(+id,ring)),...railRings,huronBack];
}
