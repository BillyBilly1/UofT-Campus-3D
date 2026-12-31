// City topographic survey 2021 (fids 293016,198945,198946,450223,198940,
// 198932,152080) and 2025 orthophotography separate what OID 141408 joins.
// The eastern half of City Planning part 128 belongs to queen-276-plan.js.
export const tavern=[[410.648,-1432.898],[411.465,-1433.868],[421.715,-1434.000],
  [421.381,-1423.250],[421.31,-1422.543],[416.891,-1422.407],[416.721,-1412.275],
  [416.703,-1407.986],[410.231,-1408.114]];
export const inn=[[410.231,-1408.114],[416.703,-1407.986],[417.248,-1407.975],[417.243,-1406.837],
  [421.249,-1406.769],[421.142,-1400.451],[410.105,-1400.637]];
export const range=[[421.724,-1433.298],[421.891,-1433.301],[430.094,-1433.406],
  [430.087,-1434.020],[443.713,-1434.196],[444.036,-1433.740],[444.037,-1433.621],
  [460.693,-1433.836],[460.612,-1423.125],[454.362,-1422.921],[454.261,-1422.434],
  [444.218,-1422.603],[444.091,-1415.135],[438.668,-1415.119],[430.084,-1414.947],
  [430.105,-1416.161],[421.415,-1416.211],[421.31,-1422.543],[421.381,-1423.250]];
export const cornerHouse=[[460.625,-1439.113],[463.112,-1441.773],[470.237,-1441.686],
  [470.091,-1426.016],[469.567,-1404.298],[460.372,-1404.454],[460.585,-1416.529],
  [454.249,-1416.636],[454.261,-1422.434],[454.362,-1422.921],[460.612,-1423.125],[460.693,-1433.836]];
export const arcShop=[[421.724,-1433.298],range[2],[430.084,-1416.161],range[16],range[17],range[18]];
export const tealShop=[range[3],range[4],range[11],range[12],range[13],range[14]];
export const slateShop=[range[6],range[7],range[8],range[9],range[10],range[11]];
export const annex=[cornerHouse[3],cornerHouse[4],cornerHouse[5],cornerHouse[6],cornerHouse[7],cornerHouse[8],cornerHouse[9],cornerHouse[10],[460.651,-1426.227]];
export const friendship=[...cornerHouse.slice(0,4),[460.651,-1426.227],cornerHouse[11]];
const bounds=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
// Preserve the 3 Soho breezeway under the service structure.
export const patio=[
  bounds(400.894,-1433.522,401.218,-1412.018),bounds(401.186,-1412.206,410.435,-1411.813),
  bounds(401.133,-1433.516,404.701,-1433.162),bounds(406.381,-1433.52,410.731,-1433.189),
  bounds(404.493,-1433.541,404.811,-1432.167),bounds(406.293,-1433.541,406.661,-1430.771),
];
export const clubhouseTables=[];
for(const [x,yy] of [[402.924,[-1431.624,-1429.07,-1426.429,-1423.727,-1421.054,-1418.193,-1415.436,-1413.076]],
                       [405.486,[-1428.607,-1426.173,-1423.616,-1421.07,-1418.097,-1415.287,-1413.061]],
                       [408.077,[-1431.501,-1427.53,-1424.325,-1420.897,-1417.538]]]){
  for(const y of yy)clubhouseTables.push([x,y]);
}
export const lowRear=[
  [[444.218,-1422.603],[445.766,-1422.579],[445.821,-1418.501],[444.191,-1418.518]],
  [[445.766,-1422.579],[449.352,-1422.517],[449.311,-1418.427],[445.821,-1418.501]],
  [[450.54,-1422.498],[454.261,-1422.434],[454.173,-1417.327],[450.567,-1417.441]],
];
function boardFoot(p,x,y,w){
  const [[a,b],[c,d]]=p;
  const len=Math.hypot(c-a,d-b),s=(c-a)/len,t=(d-b)/len;
  return bounds(x-w/2-.035,y-.407,x+w/2+.035,y+.407)
    .map(([u,r])=>[a+u*s-r*t,b+u*t+r*s]);
}
export const shopNotices=[boardFoot(slateShop,5.116,-.521,.509),boardFoot(slateShop,9.454,-.527,.564),
  ...[.824,1.391].map(x=>boardFoot([friendship[5],friendship[0]],x,-.637,.487))];
// Three limestone steps to the recessed 280 entrance. Survey front
// follows the short edge from (463.112,-1441.773) to the party line.
const width280=Math.hypot(7.125,.087),u280=7.125/width280,v280=.087/width280;
const at280=(x,y)=>[463.112+x*u280-y*v280,-1441.773+x*v280+y*u280];
export const door280=[2.133,4.799,1.372];
const [dl,dr,dep]=door280;
export const shop280=[cornerHouse[0],cornerHouse[1],at280(dl,0),at280(dl,dep),at280(dr,dep),at280(dr,0),...cornerHouse.slice(2)];
export const meter=[451.46,-1444.31];
export const steelGuard=[455.294,-1439.934];
export const streetSolids=[
  bounds(meter[0]-.26,meter[1]-.194,meter[0]+.26,meter[1]+.19),
  bounds(steelGuard[0]-.224,steelGuard[1]-.209,steelGuard[0]+.156,steelGuard[1]+.226),
];
export const metersBehindQueen=[[441.68,-1415.016],[434.119,-1414.934],[427.971,-1416.099],[445.012,-1418.409]];
export const queenSolids=[
  ...metersBehindQueen.map(([x,y])=>bounds(x-.279,y-.146,x+.284,y+.243)),
  ...streetSolids,tavern,inn,range,shop280,...shopNotices,...lowRear,...patio,
  ...clubhouseTables.map(([x,y])=>bounds(x-.873,y-.712,x+.873,y+.712)),
  bounds(416.711,-1412.198,417.17,-1408.182),bounds(420.812,-1412.198,421.25,-1411.784),
  bounds(420.812,-1408.383,421.25,-1407.969),
  bounds(458.756,-1434.325,460.442,-1433.845),
  bounds(434.004,-1435.043,434.667,-1434.361),bounds(426.241,-1434.46,426.881,-1433.801),
];
export function queenGrade(x,y){
  if(x>465.17&&x<467.845&&y> -1441.821&&y< -1440.307){
    const u=(x-463.112)*u280+(y+1441.773)*v280,
      v=(y+1441.773)*u280-(x-463.112)*v280;
    if(u>dl&&u<dr&&v>=.011&&v<dep+.027)return .217+.164*Math.min(3,1+Math.floor((v-.011)/.305));
  }
  if(x>401&&x<410.729&&y>=-1433.612&&y< -1411.827)return .252;
  return undefined;
}
