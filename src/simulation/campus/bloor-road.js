// © OpenStreetMap contributors (ODbL). Street axes in the Campus survey
// frame. Half carriageway widths and corner radii are reconstructed values.
export const streetAxis = [
  [-642,629.98],[-598.26,630.36],[-546.43,630.51],[-505.25,630.40],[-495.70,630.35],
  [-444.44,630.30],[-392.97,630.26],[-337.06,630.20],[-280.68,630.15],[-180.96,630.05],
  [-112.63,630],[-83.02,629.96],[-3.95,629.9],[20.02,629.86],[65.19,629.82],
  [124.36,629.76],[185.30,629.69],[219.95,629.66],[286.74,629.58],[318.36,629.55],
  [345.68,629.73],[398.16,629.96],[431.72,630.11],[460.03,630.16],[479.47,630.18],
  [505.54,629.79],[586.93,629.69],[625.87,629.76],[664.19,629.92],[673.2,629.96],
  [714.77,629.41],[747.84,628.86],[772.38,628.44],[824.82,627.76],[878.22,627.94],
  [905.27,627.82],[937.64,627.67],[983.47,627.54],[993.63,627.59],[1126.87,629.43],
  [1136.52,629.56],[1202.06,630.28],[1237.07,630.94],[1288.30,631.04],[1330.34,631.12],
  [1400.45,631.25],[1435.88,629.97],[1451.89,629.10],[1545.28,626.64],[1555.91,626.75],
  [1607.08,627.26],[1621.67,627.41],[1691.8,628.11],[1730,628.49],
];
// Beyond the playable atlas the same verges remain visible in flight.
// Keep these OSM nodes out of the raster and of the guide destinations.
export const sightlineAxis = [
  [-800.97,627.75],[-720.48,628.66],[-708.34,628.79],[-699.92,628.89],[-678.15,629.33],[-656.71,629.85],
  ...streetAxis,[1787.5,629.06],[1810.31,629.29],[1819.34,629.38],[1861.54,629.8]
];
export function axisAt(x) {
  let lo = 0, hi = sightlineAxis.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (sightlineAxis[mid][0] < x) lo = mid;
    else hi = mid;
  }
  const [a,b] = sightlineAxis[lo], [u,v] = sightlineAxis[hi];
  return b + (v-b) * (x-a) / (u-a);
}
// x, southern and northern arms, half width, signals, depth of continuation.
export const junctions = [
  [-598.26,'Markham St','Markham St',3.12,false,119,82],
  [-495.7,'Bathurst St','Bathurst St',7.05,true,251,244],
  [-444.44,'Loretto Lane','',1.91,false,145.85],
  [-392.97,'Lippincott St','Albany Ave',3.42,false,124,124],
  [-337.06,'Croft St','',1.85,false,40.7],
  [-280.68,'Borden St','Howland Ave',3.29,false,123,119],
  [-180.96,'Brunswick Ave','Brunswick Ave',3.64,true,137,111],
  [-112.63,'','Dalton Rd',3.34,false,119],
  [-83.02,'Major St','',3.27,false,117],
  [-3.95,'Robert St','Walmer Rd',3.76,true,112,116],
  [65.19,'Sussex Mews','',1.82,false,127],
  [124.36,'Spadina Ave','Spadina Rd',8.26,true,116],
  [219.95,'','Madison Ave',3.76,false,121],
  [318.36,'Huron St','Huron St',3.85,true,119],
  [460.03,'St George St','St George St',6.32,true,115],
  [586.93,'Devonshire Pl','',3.9],
  [664.19,'','Bedford Rd',4.37,true,94],
  [937.64,'Queens Park','Avenue Rd',8.8,true,99],
  [1202,'St Thomas St','',4.57], // Charles survey at y=621.36
  [1237.07,'','Bellair St',3.12,false,94.47],
  [1330.34,'Bay St','Bay St',7.25,true,88],
  [1451.89,'Balmuto St','',3.56],
  [1503.64,'','Mayfair Mews',1.78],
  [1555.91,'Yonge St','Yonge St',6.05,true,100],
  [-699.92,'Palmerston Blvd','Palmerston Ave',3.61,false,140.46,100],
].map(([x,south,north,r,lights=false,length=63,southLength=length])=>({x,y:axisAt(x),south,north,r,lights,length,southLength}));

export function curbAt(x) {
  return x < 102 ? 6.06 : x < 125 ? 6.06+(x-102)*1.07/23 : x<1410 ? 7.13 : x<1440 ? 7.13-(x-1410)*.019 : 6.56;
}
export const signalStops = junctions.filter(j=>j.lights);
export function cycleHeight(x, side) {
  const dist = Math.min(...junctions.filter(j=>side<0?j.south:j.north).map(j=>Math.abs(j.x-x)-j.r));
  return 0.082 + Math.max(0,Math.min(1,(dist-1.5)/3.8)) * (x>1237 ? .021 : .058);
}

// Yonge has a separate all-way pedestrian crossing. The actual signal
// schedule varies with demand. Give it a simulated 17 s after the usual
// 59 s sequence, including two clearance seconds with both hands lit.
export function scramblePhase(seconds) {
  return (seconds + 9.5) % 76;
}

// 509 Bloor W, relative to the east jamb, facing south. The shop and
// pavement share these limits so a continuous slab cannot cover the steps.
export const bookshop = {
  origin:-263.446, start:2.95, end:7.678, front:619.87, lip:621.30,
  head:4.17, tread:.356, rise:.16,
};
// At 509, the restaurant stair climbs south while the bookshop
// approach turns west and descends. Only the bookshop uses the lip.
export const mezcalero={axis:1.484,edge:-1.383,tread:.226,rise:.163,n:7};
export function mezcaleroLevel(y){
  const stair=mezcalero,d=bookshop.front-y-stair.edge;
  return .178+Math.max(0,Math.min(stair.n,1+Math.floor(d/stair.tread)))*stair.rise;
}
export function bookshopLevel(u) {
  const step=Math.max(0, Math.min(3,1+Math.floor((u-bookshop.head)/bookshop.tread)));
  return .178-step*bookshop.rise;
}

// Walmer swings to the west, unlike Robert on the opposite side.
// Keep the first bend clear of the east end of the 362 commercial block.
export const walmer=[
  [-3.95,629.90],[-6.17,635.96],[-7.29,638.74],
  // TCL 10759044 and EOR 7483 diverge inside the historic 362 model.
  // Keep the sidewalk clear of the wall at x=-18.90 through y=670.76,
  // then ease back to the projected tangent before the service bays.
  [-8.99,644.06],[-10.56,649.24],[-11.69,654.37],[-12.27,659.4],
  [-12.48,664.46],[-12.60,668.65],[-12.88,670.72],[-13.39,672.21],
  [-14.15,673.63],[-16.3,676.19],[-18.34,678.65],[-19.64,680.53],
  [-20.72,682.76],[-21.62,686.37],[-22.38,692.15],[-22.65,704.47],[-21.67,712.51],
  [-20.12,722.37],[-17.69,731.65],[-14.12,741.36],[-13.89,741.90],
];
export function armX(j,s,y){
  if(s<0 || j.north!=='Walmer Rd')return j.x;
  let i=1;
  while(i<walmer.length-1 && walmer[i][1]<y)i++;
  const [x0,y0]=walmer[i-1],[x1,y1]=walmer[i];
  return x0+(y-y0)*(x1-x0)/(y1-y0);
}

// The edge of the parking bay is also the clearance limit for the
// modelled vehicles and their colliders beside the protected cycle lane.
export const trackAt = x => curbAt(x) - 1.58 - .25 * Math.min(1, Math.max(0, (x - 102) / 23));
export const bayAt = x => trackAt(x) - .382;

// The municipal deck takes over on the south normal at t=18. The
// endpoints below come from the campus polygons and the Bay Street
// survey in Charles. Keep the importer, mesh and player on this profile.
export const southNormals = [
  [318.36,313.6972,322.1345,.129,1.10], // Huron
  [460.03,453.8212,465.8221,.129,1.10], // St George
  [586.93,583.5548,590.7959,.129,1.10], // Devonshire
  [1330.34,1321.26,1340.6,.109,3.10],  // Bay
].map(([x,left,right,z,walk])=>{
  const {y,r}=junctions.find(j=>j.x===x);
  const end=y-18;
  return {x,left,right,z,walk,end,r,
    at(u,f){
      return x+u+f*((left+right)/2-x+u*((right-left)/(2*r)-1));
    }};
});

// Dalton's docking station is in the eastern parking lane. The two
// returns are clear of both Bloor and the driveway behind the block.
export const daltonDock = {
  left:-111.55,right:-109.29,start:643.02,flat:644.31,stop:656.42,end:657.71,
  stations:[[643.02,0],[644.31,2.26],[656.42,2.26],[657.71,0]],
};
