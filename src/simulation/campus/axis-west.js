// Contains information licensed under the Open Government Licence –
// Toronto. Outside the edited Avenue blocks, EOR 6390/6396/6402/6404/
// 6406/6408/6411/6480 and the physical sidewalks locate each return.
// [station, centre, half width, south/north walk, south/north verge,
// road and walk elevations]. Crossfall is relative to each existing tie.
export function westArms(junctions, profile, crossY) {
  const arms=[];
  function add(id,name,rows,north=false) {
    const j=junctions.find(q=>q[1]===name);
    if (j && id!==6406) rows.push([profile(j[0])[0]-j[2],crossY(j,-j[2]),j[4],id===4550?0:3.22]);
    const points=rows.map(([x,y,r,w,h=w,s=0,t=0,z=.112,p=.192])=>[x,y,r,w,h,s,t,z,p]);
    const station=points.map(p=>p[0]), across=points.map(p=>p[1]);
    const lo=Math.min(...across)-16,hi=Math.max(...across)+16;
    arms.push({id,name,north,points,start:station[0],end:station.at(-1),lo,hi});
  }
  // Existing Bedford segment at z=.177. Reduce the old oversized width
  // gradually over the first 15 m to meet the double row of boulevards.
  add(6411,'PRINCE ARTHUR AVE',[
    [719.23,770.638,4.859,2.235,2.235,0,0,.177,.202],
    [724.31,770.16,4.38,2.04,2.06,1.57,1.31,.155,.199],
    [735.60,769.56,3.74,1.91,1.86,4.15,3.41],
    [776.74,769.58,3.74,1.91,1.86,4.15,3.41],
    [814.04,769.57,3.75,1.91,1.86,4.15,3.41],
    [826.40,769.84,3.91,2.04,2.20,2.75,1.93],
  ]);
  add(6480,'LOWTHER AVE',[
    [684,895.10,3.48,1.64,1.49,0,3.52],
    [752.55,895.07,3.35,1.64,1.50,0,3.52],
    [798.24,895.11,3.39,1.64,1.50,0,3.52],
    [819.11,895.14,3.38,1.65,1.50,0,3.43],
    [830.33,895.13,3.379,2.46,1.96,0,1.57],
  ]);
  add(6408,'ELGIN AVE',[
    [684,997.15,3.78,1.50,1.51,3.23,3.41],
    [737.02,997.25,3.73,1.50,1.51,3.25,3.41],
    [798.05,997.32,3.71,1.50,1.51,3.25,3.41],
    [819.33,997.34,3.72,1.50,1.51,3.25,3.41],
    [830.40,997.62,3.63,2.12,2.12,1.46,1.56],
  ]);
  // EOR 6406 ends at the pedestrian link to Avenue, not at the
  // nearest whole 1.64 m slab course. The two sidewalks of 12034
  // continue on each side of the planted closure. Sample the last
  // normal at the midpoint of the 62 mm skew of the kerb.
  add(6406,'BOSWELL AVE',[
    [684,1084.88,2.80,1.34],[720.11,1085.01,2.78,1.36],
    [795.08,1085.07,2.79,1.34],[820.10,1085.08,2.78,1.36],
    [830.7824,1085.106,2.7726,1.35],[843.7773,1085.130,2.7777,1.36],
    [858.6078,1085.134,2.7615,1.32],[873.7136,1085.1705,2.7777,1.33],
    [890.5812,1085.1903,2.7742,1.33],[909.0256,1085.32705,2.61205,1.30,1.40],
  ]);
  add(6404,'TRANBY AVE',[
    [684,1166.21,2.81,1.24,1.37],[737.12,1165.88,2.79,1.23,1.37],
    [810.14,1165.34,2.81,1.23,1.37],[825.01,1165.25,2.81,1.23,1.37],
    [835.41,1165.85,3.04,2.11,2.27],
  ]);
  add(6402,'BERNARD AVE',[
    [684,1243.52,3.26,1.58,1.92],[724.01,1243.33,3.28,1.57,1.92],
    [798.01,1242.88,3.23,1.58,1.92],[825.02,1242.70,3.25,1.56,1.92],
    [836.34,1242.97,3.22,2.12,2.44],
  ]);
  add(6396,'DAVENPORT RD',[
    [684,1356.44,10.06,2.93],[698.14,1351.58,10.05,2.91],
    [724.14,1342.64,10.06,2.87],[748.02,1334.45,10.06,2.84],
    [755.03,1332.14,10.00,2.79],[765.14,1329.36,9.72,2.74],
    [774.03,1327.66,9.63,2.74],[785.07,1326.68,9.52,2.76],
    [798.04,1326.30,9.49,2.74],[808.22,1326.12,8.98,2.64],
    [815.44,1326.16,8.30,2.78],
  ]);
  // Beyond the last walkable block the existing Avenue branch continues
  // behind the Pears tower. Its west arm fills the open end of the model.
  add(6390,'PEARS AVE',[
    [684,1425.25,3.49,1.72],[748.1,1424.53,3.49,1.64],
    [755.2,1423.65,4.27,1.63],[765.17,1423.66,4.16,1.63],
    [774.31,1424.24,3.50,1.63],[785.04,1424.12,3.51,1.63],
    [795.59,1423.27,4.35,1.64],[798.9,1423.18,4.34,1.63],
    [801.58,1422.32,3.46,1.63],[820.95,1422.05,3.37,1.64],
    [823.55,1422.90,4.29,1.62],[850.22,1422.60,4.29,1.62],
    [895.98,1422.37,3.95,1.62],[914.33,1422.06,4.01,1.65],
    [934.04,1422.06,4.01,1.65,1.65,0,0,.109,.186],
  ]);
  // EOR 59800 is an unkerbed, dead-end service drive north of Boswell.
  add(59800,'BOSWELL SERVICE DRIVE',[
    [1085.07,795.07,1.35,0],[1087.87,795.07,1.35,0],
    [1107.19,794.82,1.39,0],[1120.37,795.06,1.29,0],
  ],true);
  // Mouth kept between the actual threshold of 158 Avenue and the
  // projecting shop window on the south return of Pears.
  add(4550,'LANE N DAVENPORT W AVENUE',[
    [852.05,1373.46,1.16,0],[858.90,1373.46,1.14,0],
    [874.96,1373.06,1.00,0],[895.33,1372.76,1.36,0],
    [907.41,1372.51,1.50,0],[915.88,1372.54,1.36,0],
  ]);
  return arms;
}

export function westPosition(arm,t) {
  const rows=arm.points;
  let i=1;
  while(i<rows.length-1 && t>rows[i][0])++i;
  const a=rows[i-1],b=rows[i];
  const f=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0])));
  return a.map((p,k)=>p+(b[k]-p)*f);
}
export function westHeight(arms,x,y) {
  if(x<684 || x>935 || y<757 || y>1433)return;
  let walk;
  for(const arm of arms) {
    const t=arm.north?y:x,q=arm.north?x:y;
    if(t<arm.start||t>arm.end||q<arm.lo||q>arm.hi)continue;
    const [,c,r,w,h,s,l,z,deck]=westPosition(arm,t);
    const d=Math.abs(q-c)-r;
    if(d<=0)return z;
    const gap=q<c?s:l;
    if(d<=gap+(q<c?w:h))walk=d>.26&&d<=gap+.26?deck-.023:deck;
  }
  return walk;
}
