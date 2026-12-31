// South curb of Dundas West. The vehicle crossover has two tapered wings.
// The high edge abuts the shops at -18.65, not the gap behind the curb.
import {atkinsonHeight,atkinsonEdge} from '../../../simulation/chinatown/service.js';
import {group} from '../../../engine/geometry/context.js';
import {v,quad,roofPanel,B,M,iron,zinc} from '../spadina-south/kit.js';
const concrete=new M(0xada594,.0214), joint=new M(0x605b53,.0213),
      granite=new M(0xbfb6a8,.0214), drive=new M(0x968e80,.0214);
export function dundasApron(){
  group('登打士西街 · Dundas West · Vanauley');
  atkinsonWalk();
  for(const [l,r,za,zb] of [[-253.5,-238.88,1,1],[-238.88,-238.25,1,0],
      [-238.25,-225.47,0,0],[-225.47,-224.84,0,1],[-224.84,-174.45,1,1],[-174.45,-173.79,1,0],
      [-173.79,-166.41,0,0],[-166.41,-165.75,0,1],[-165.75,-162.55,1,1]]){
    const n=Math.ceil((r-l)/1.79);
    for(let i=0;i<n;i++){
      const a=l+i*(r-l)/n,b=l+(i+1)*(r-l)/n;
      const p=(x,d)=>v(x,-12-d,.145*(d===0?0:d>=1.64?1:.2/1.64+(1-.2/1.64)*(za+(zb-za)*(x-l)/(r-l))));
      for(const [y,t,m] of [[0,.2,granite],[.2,1.64,za&&zb?concrete:drive]])
        quad(p(b,y),p(a,y),p(a,t),p(b,t),m);
      for(const [y,end] of [[-18.72,-17],[-17,-15.31],[-15.31,-13.64]]){
        // Saw cuts share their boundary with the pour on both axes.
        roofPanel(a,b,end-.014,end,.145,joint);
        roofPanel(a,a+.012,y,end-.014,.145,joint);
        roofPanel(a+.012,b,y,end-.014,.145,concrete);
      }
    }
  }
  for(const x of [-242.56,-216.29,-191.14,-176.98]){
    B(x-.391,-11.96,.001,x+.391,-11.51,.012,iron);
    for(let i=0;i<13;i++)B(x-.36+i*.059,-11.932,.012,x-.339+i*.059,-11.54,.021,zinc);
  }
  for(let x=-248.04;x< -163;x+=6.08)roofPanel(x,x+2.801,-5.546,-5.439,.014,new M(0xc1a45d,.0212));
}

// The former Vanauley slabs ended at -162.55. The next pour in street.js
// begins at -125. Keep both existing curbs, including their profiles,
// and meet the skew front edge of Atkinson's garden walk at the back.
export function atkinsonWalk() {
  const n = 23;
  const at = (x, y) => v(x, y, atkinsonHeight(x, y));
  for (let i = 0; i < n; i++) {
    const a = -162.55 + i * 37.55 / n;
    const b = -162.55 + (i + 1) * 37.55 / n;
    const edge = (x) => at(x, -12);
    quad(edge(b), edge(a), at(a, -12.2), at(b, -12.2), granite);
    if (i === n - 1)
      quad(v(b, -12, 0), v(a, -12, 0), edge(a), edge(b), granite);
    for (const [l, r, seam] of [[a, a + .012, true], [a + .012, b, false]]) {
      const pour = (y, t, material) => {
        const point = (x, d) => at(x, d ?? atkinsonEdge(x));
        quad(point(r, y), point(l, y), point(l, t), point(r, t), material);
      };
      for (const [y, end] of [[-12.2, -13.64], [-13.64, -15.31], [-15.31, null]]) {
        pour(y, y - .014, joint);
        pour(y - .014, end, seam ? joint : concrete);
      }
    }
  }
}
