import {
  v,M,B,group,plate,slab,strip,bay,ccw,sides,curtain,between,near,concrete,
  bitumen,soffit,steel,aluminium,grout,bronze,white,nickel,span,led,
} from './construction.js';
import {site,lobbyRing,paving,podium,parkIntake,loading,northBody,southBody} from './bell-plan.js';
import {pathNodes,pathFloors} from './james-path-plan.js';
import { bounds,pool } from './trinity-plan.js';
import { ring as rect } from './navigation.js';
import { egressVoid } from './osm-trinity.js';
import { marble,haze,mullion } from './bell-walls.js';
const stone=new M(0xbeb8ab,.0214),grey=new M(0xa8a49a,.0214),joint=new M(0x9d988f,.0214),
  warm=new M(0xc9c1b4,.0212),pale=new M(0xcec7bc,.0212),tactile=new M(0xb3a693,.0212);

function pavement() {
  const [,j,k,t]=parkIntake,[,J,K,T]=loading;
  const plane=[...site,[1356,t],[k,t],[k,j],[1356,j],[1356,T],[1370.782,T],[1370.782,-1195.974],[K,-1195.974],[K,J],[1356,J]];
  const cuts=[lobbyRing,rect(bounds),pool,egressVoid];
  plate(plane,paving,stone,false,cuts);
  plate(plane,paving-.347,soffit,true,cuts);
  // Seal all four survey seams down to the lower backing. The loading
  // and parking mouths each continue to a separate paved incline.
  sides(ccw(site),(a,b)=>{
    if(a[0]===1356&&b[0]===1356) {
      const ys=[a[1],t,j,T,J,b[1]];
      for(let i=0;i<ys.length-1;i++){
        const z=i%2?.131:paving-.004;
        curtain([1356,ys[i]],[1356,ys[i+1]],-9.424,z,grout);
        curtain([1356,ys[i+1]],[1356,ys[i]],-9.427,z,grout);
      }
    }else if(a[1]===site[0][1]&&b[1]===a[1]){
      // PATH crosses this vertical seam at an angle. Project the
      // unobstructed core to the seam, ending inside the two wall
      // linings and inside the stair soffit and slab.
      const [p,q]=pathNodes,dy=q[1]-p[1],cut=a[1];
      const c=p[0]+(cut-p[1])*(q[0]-p[0])/dy;
      const h=1.674*near(p,q)/Math.abs(dy);
      const l=[c-h,cut],r=[c+h,cut];
      for(const [u,t,z,w]of [[a,l,-9.424,paving-.004],[r,b,-9.424,paving-.004],
          [l,r,-9.424,pathFloors[0]-.118],[l,r,pathFloors[0]+3.266,paving-.004]]){
        curtain(u,t,z,w,grout);
        curtain(t,u,z,w,grout);
      }
    }else{
      curtain(a,b,-9.424,paving-.004,grout);
      curtain(b,a,-9.425,paving-.005,grout);
    }
  });
  for(const p of cuts)sides(ccw(p),(a,b)=>curtain(b,a,paving-.352,paving,grey));
}
function squares(a,b,c,d,width,depth,tone=stone) {
  const cols=Math.max(1,Math.floor((c-a)/width)),rows=Math.max(1,Math.floor((d-b)/depth));
  const z=paving+.007;
  const f=bay([a,b],[c,b]);
  const r=(d-b)/rows,l=(c-a)/cols;
  f.bed(0,c-a,0,d-b,z-.003,joint);
  for(let i=0;i<rows;i++)for(let k=0;k<cols;k++) {
    const m=(k*313+i*269)%8;
    f.bed(k*l+.006,(k+1)*l-.006,i*r+.006,(i+1)*r-.006,z,m===0?warm:m===1?grey:tone);
  }
}
export function bellGround() {
  group('Bell Trinity Square • paved block / arcade joints and utility covers');
  pavement();
  squares(1356.07,-1277.439,1358.516,-1220.731,1.07,1.386);
  squares(1356.07,-1213.153,1357.574,-1186.461,.75,1.311);
  squares(1356.03,-1292.559,1373.351,-1277.64,1.028,1.012);
  squares(1375.732,-1296.771,1430.036,-1294.433,1.032,.732);
  squares(1433.926,-1296.738,1458.56,-1290.134,1.283,1.193);
  squares(1454.671,-1264.297,1458.563,-1230.723,.73,1.123);
  squares(1404.031,-1215.931,1413.962,-1173.526,1.316,1.182);
  squares(1408.071,-1226.196,1460.717,-1220.518,1.212,1.008);
  squares(1356.231,-1148.901,1435.952,-1141.943,1.034,.623);
  squares(1432.221,-1172.048,1460.253,-1168.504,.956,1.009);
  for(const [x,y]of [[1357.731,-1181.39],[1356.786,-1243.67],[1395.629,-1295.846],[1451.737,-1284.772],[1410.487,-1210.533]]){
    B(x-.416,y-.295,paving+.004,x+.405,y+.316,paving+.014,steel);
    for(let j=0;j<17;j++)B(x-.377+.046*j,y-.266,paving+.011,x-.347+.046*j,y+.285,paving+.019,nickel);
  }
}
