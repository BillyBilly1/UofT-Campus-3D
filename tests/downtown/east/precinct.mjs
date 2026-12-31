import {
  precinctGrade as grade,precinctBlocked as blocked,precinctStops as stops,
} from '../../../src/world/campus/downtown/east/precinct-plan.js';
import { galleryHeight,terrazzo,lower,basement,entry,exit } from '../../../src/world/campus/downtown/east/eaton-plan.js';
import { old } from '../../../src/world/campus/downtown/east/heritage-plan.js';
import { station } from '../../../src/world/campus/downtown/east/holy-plan.js';
const p=(u,t)=>old.point(u,t),q=station,g=.218,H=terrazzo;
export const routes=[
 ['Trinity around north and east',[[1436.998,-1145.647],[1437.577,-1128.174],[1462.177,-1127.993],[1483.851,-1128.143],[1492.019,-1140.875],[1491.858,-1170.118],[1463.392,-1168.89]],g,g],
 ['Trinity Square west walk',[[1436.998,-1145.647],[1436.902,-1168.639],[1454.698,-1168.868],[1463.392,-1168.89]],g,g],
 ['Trinity hotel arch',[[1462.177,-1127.993],[1461.572,-1120.749],[1461.487,-1103.165],[1461.412,-1082.512]],g,g],
 ['Trinity James Street',[[1463.388,-1168.95],[1463.4,-1193.057],[1463.17,-1224.409]],g,g],
 ['Trinity James east walk',[[1463.4,-1193.057],[1470.444,-1193.005],[1469.819,-1198.061],[1469.701,-1204.717],[1470.068,-1210.59],[1470.283,-1213.871],[1471.412,-1215.877],[1471.523,-1221.812],[1470.49,-1226.632],[1470.983,-1231.91],[1471.061,-1235.534],[1472.04,-1242.399],[1471.878,-1258.931]],g,g],
 ['Trinity James northwest',[[1463.392,-1168.89],[1463.267,-1177.933],[1470.534,-1181.361],[1471.176,-1193.112]],g,g],
 ['Trinity church west',[[1437.45,-1147.025],q(-3.719,0),q(-.128,0)],g,.854],
 ['Trinity church south',[[1475.463,-1169.921],q(32.169,-18.879),q(32.169,-14.311)],g,1.013],
 ['Trinity church east',[[1491.867,-1164.71],q(47.726,-18.372),q(45.395,-18.372)],g,.536],
 ['Trinity north service',[[1485.173,-1127.809],[1489.928,-1124.162],[1490.243,-1122.517],[1499.895,-1122.461]],g,g],
 ['Trinity rear stair',[p(13.071,11.861),p(13.086,10.39),p(13.083,9.637),p(9.973,9.637)],g,1.39],
 ['Trinity terrace and rectory',[[1491.88,-1147.441],[1496.44,-1147.475],p(6.522,-6.283),p(6.491,-1.164),p(6.492,-.128)],g,1.026],
 ['Trinity east rail',[[1491.824,-1140.382],[1495.472,-1140.348],[1498.17,-1140.487],[1501.893,-1140.28]],g,.537],
 ['Trinity Scadding cupboard',[[1492.058,-1166.952],[1497.32,-1166.952],[1497.316,-1164.336]],g,.397],
 ['Trinity north-end path',[[1491.003,-1160.247],[1494.417,-1160.047],[1494.407,-1154.475],[1494.777,-1144.581]],g,.537],
 ['Trinity cafe through lane',[q(45.91,-22.363),q(45.905,-19.465),q(45.922,-18.43),q(48.037,-18.421)],g,g],
 ['Trinity portal to Yonge',[[1491.858,-1170.118],[1504.53,-1170.205],[1517.606,-1169.945],[1520.09,-1169.89],[1532.115,-1169.662],[1545.377,-1169.399],[1568.265,-1169.273]],g,g],
 ['Trinity interior west',[[1507.907,-1170.183],[1517.692,-1169.947],[1511.422,-1171.389],[1511.486,-1175.726],[1511.36,-1190.331],[1512.174,-1208.605],[1511.731,-1233.791],[1516.514,-1233.795]],H,H],
 ['Trinity interior east',[[1545.91,-1169.372],[1525.481,-1169.791],[1525.42,-1175.461],[1525.864,-1190.527],[1526.148,-1208.965],[1525.779,-1233.729],[1514.773,-1233.823]],H,H],
 ['Trinity shoe display',[[1509.773,-1169.978],[1509.998,-1165.216],[1521.682,-1164.752],[1548.368,-1164.794],[1563.613,-1164.762],[1563.462,-1169.416]],H,galleryHeight(1563.462)],
 ['Trinity lower stair one',[[1520.093,-1169.893],[1520.168,-1172.332],[1520.169,-1187.927]],H,lower],
 ['Trinity lower stair two',[[1520.181,-1188.421],[1515.177,-1188.401],[1515.201,-1181.332],[1515.201,-1166.738]],lower,basement],
 ['Trinity double descent',[[1491.858,-1170.118],[1504.53,-1170.205],[1517.606,-1169.945],[1520.09,-1169.89],[1520.169,-1172.394],[1520.169,-1188.626],[1515.178,-1188.633],[1515.201,-1181.351],[1515.201,-1166.621],[1524.878,-1166.621],[1524.812,-1227.741],[1511.835,-1227.716]],g,basement],
 ['Trinity L2 U turn',[[1520.169,-1188.226],[1525.392,-1189.847],[1525.276,-1233.888],[1512.325,-1233.861],[1512.387,-1184.846],[1511.893,-1167.073]],lower,lower],
 ['Trinity L1 north',[ [1515.231,-1167.133],[1511.312,-1167.432],[1511.392,-1191.427],[1511.251,-1233.677],[1524.669,-1233.668]],basement,basement],
];
export const probes=[];
let failed=0,samples=0,largest=0,paths=0;
function route(title,start,z,end,reverse=false) {
  const p=reverse?[...start].reverse():start;
  const expected=reverse?z:end;
  if(reverse)z=end;
  let prev=z;paths++;
  for(let j=1;j<p.length;j++) {
    const [a,b]=p[j-1],[u,t]=p[j],n=Math.ceil(Math.hypot(u-a,t-b)/.056);
    for(let i=0;i<=n;i++) {
      const x=a+(u-a)*i/n,y=b+(t-b)*i/n;
      const h=grade(x,y,prev)??.215,hit=blocked(x,y,prev);
      if(hit||!Number.isFinite(h)||Math.abs(h-prev)>.34) {
        console.log('FAIL',title,reverse?'return':'out',hit?'collision':'step',x.toFixed(3),y.toFixed(3),prev.toFixed(3),h.toFixed(3));
        failed++;if(!process.env.ALL)return;
      }
      if(!reverse)probes.push({title,x,y,z:h});
      largest=Math.max(largest,Math.abs(h-prev));
      samples++;prev=h;
    }
  }
  if(Math.abs(prev-expected)>.05) {console.log('FAIL',title,reverse?'return':'out','short',prev,expected);failed++}
}
for(const p of routes){route(...p);route(...p,true)}
for(const [zh,en,x,y]of stops){
  if(grade(x,y)==null||blocked(x,y)) {console.log('Invalid stop',zh);failed++}
}
console.log({paths,samples,largest,failed});
if(failed&&!process.env.ALL)process.exitCode=1;

