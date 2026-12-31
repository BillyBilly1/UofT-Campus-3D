// 777 Bay, south side facing the skate trail. Contains information licensed
// under the Open Government Licence – Toronto (3D Massing 141852, 141853, 141845).
// https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer
// 2025 8cm ortho, College Park crop facing north: eight roof
// lights, pair of outlets, west curb, chamfer, stepped parapet.
// Park elevation, five ribbons, glazed base, west turn and inset lobby:
// https://juliekinnear.com/imagesall/2020/02/Barbara20Ann20Scott20Skate20Trail20Toronto2012.jpg
// Mullion spacing, lobby plan, rooflight sections and hidden returns inferred.
// One continuous podium. No party walls against 141851, 141845 or Eaton's.
import {group,span,v,rod,B,M,plate,panel,glazing,quad,iron,zinc,lead,ash} from '../axis-north/fabric.js';
const granite=new M(0xb0a69e,.0216), cap=new M(0x666365,.39),
  gasket=new M(0x1e282e,.33), lining=new M(0x333c40,.37914),
  graniteDark=new M(0x343b41,.463), ceiling=new M(0xf1deb1,1.23);
const roof=37.7, terrace=25.2;
const west=[1402.62,-461.32], elbow=[1402.8,-470.7],
  a=[1411.7,-479.8], b=[1475.348,-479.8], c=[1416.2,-484.5], d=[1475.3,-484.3];
function ribbon(w,l,h,n,entry=false){
  const depth=entry&&w>8?3.1:.91;
  panel(0,w,depth,l,h,lining);
  // Close the reveals at the chamfer and the east seam without extending
  // a glazing plane across either adjoining street elevation.
  for(const jamb of [.011,w-.011]) B(jamb-.01,.028,l,jamb+.01,depth,h,lining);
  B(0,.015,l-.052,w,depth,l+.02,gasket);
  B(0,.015,h-.02,w,depth,h+.052,gasket);
  panel(0,w,.026,l+.02,h-.02,glazing(-7));
  for(let j=0;j<=n;j++){
    const x=w*j/n;
    B(x-.032,-.015,l,x+.032,.112,h,gasket);
    if(j===n) break;
    const p=w/n;
    if(j%4===1&&j<n-1) B(x,.07,l,x+.09,depth,h,ash);
    if(j%3===1&&j<n-1) B(x+.11,.34,h-.19,x+p-.11,.59,h-.11,ceiling);
    if(entry&&w>8){
      B(x,-.027,4.24,x+p,.091,4.34,iron);
      const door=(w>50&&[1,2,8,9,29,30].includes(j))||(w<50&&[2,3].includes(j));
      if(!door&&j>0&&j<n-1){
        B(x+.035,.83,.9,x+p-.035,1.38,1.33,iron);
        B(x+.02,.78,1.33,x+p-.02,1.42,1.44,granite);
        B(x+.36,1.19,1.44,x+p-.36,1.26,1.91,iron);
      }
      if(door){
        B(x,-.082,2.9,x+p,.01,3.04,iron);
        const q=x+(j%2?.18:p-.18);
        B(q,-.16,1.11,q+.052,.012,2.14,zinc);
      }
    }
  }
}
function graniteBand(w,l,h,n){
  B(-.006,-.026,l,w+.006,.17,h,granite);
  for(let i=1;i<n;i++){
    const x=i*w/n;
    panel(x-.014,x+.014,-.034,l,h,cap);
  }
  B(0,-.058,h-.058,w,.112,h,gasket);
}
function frontage(p,q,n,lo,hi,main=false){
  span(p,q,w=>{
    let z=lo;
    if(lo===0){
      graniteBand(w,-1,.25,n);
      ribbon(w,.25,6.71,n,true);
      B(0,-.049,6.71,w,.13,9.13,graniteDark);
      for(let i=1;i<n;i+=2) B(w*i/n-.062,-.102,.25,w*i/n+.062,.17,6.79,iron);
      if(main){
        B(3,-.99,6.52,37,.012,6.82,iron);
        for(const x of [2.8,32.6,36.9,40.2]) B(x,-.21,.16,x+.61,.44,6.89,granite);
        B(33.14,-.08,.19,36.89,.011,6.59,graniteDark);
      }
      z=9.13;
    }
    for(const [s,t] of [[10.14,12.91],[15.59,18.27],[21.08,23.34],[26.76,29.23],[32.11,34.85]]){
      if(s<lo||t>hi)continue;
      graniteBand(w,z,s,n); ribbon(w,s,t,n); z=t;
    }
    graniteBand(w,z,hi,n);
    B(0,-.05,hi-.07,w,.25,hi+.135,cap);
  });
}
function atrium(){
  for(let i=0;i<8;i++){
    const x=1432.08+i*3.035;
    B(x,-468.91,roof+.012,x+2.67,-461.79,roof+.024,lining);
    for(const y of [-468.91,-461.87]){
      B(x,y,roof-.023,x+2.67,y+.08,roof+.29,lead);
      const l=v(x+.045,y,roof+.29),m=v(x+1.335,y,roof+1.05),r=v(x+2.625,y,roof+.29);
      if(y< -465)quad(l,r,m,m,glazing(-8));
      else quad(r,l,m,m,glazing(-8));
    }
    for(const sign of [-1,1]){
      const p=x+1.335+sign*1.29;
      const pt=(s,y)=>v(x+1.335+sign*1.29*s,y,roof+1.05-.77*s);
      const r=pt(0,-468.87),e=pt(1,-468.87),f=pt(1,-461.84),t=pt(0,-461.84);
      if(sign>0)quad(r,e,f,t,glazing(-8));else quad(t,f,e,r,glazing(-8));
      for(let j=0;j<=6;j++){
        const y=-468.87+j*7.03/6;
        rod(pt(0,y),pt(1,y),.044,zinc,5);
        if(j===0||j===6) rod(pt(1,y),v(x+1.335,y,roof+.29),.049,lead,5);
      }
      B(p-.031,-468.90,roof-.022,p+.031,-461.79,roof+.36,zinc);
    }
    B(x+1.29,-468.91,roof+1,x+1.38,-461.79,roof+1.09,zinc);
  }
  for(const y of [-464.14,-468.23]){
    const p=v(1459.11,y,roof);
    rod(p,v(p.x,y,roof+.68),.68,lead,14);
    rod(v(p.x,y,roof+.67),v(p.x,y,roof+.83),.78,zinc,14);
  }
  B(1421.47,-470.61,roof,1430.31,-461.86,roof+.45,ash);
  B(1421.37,-470.71,roof+.45,1430.41,-461.76,roof+.57,zinc);
}
// Existing yonge-returns/lots.js clips 141845 to x=1461.78. Its east
// return stops at the west wall of Eaton's up to 30.828 m. Above this,
// bridge the narrow strip up to the 141855 measured west face.
function court(){
  const h=34.51, nw=[1461.78,-433.22], edge=[1472.958,-433.0425],
    ne=[1475.639,-433.0], join=[1475.46,-461.5];
  plate([[1461.78,-461.44],join,ne,nw],h,ash);
  span(edge,nw,w=>{
    // Carry through the eight slab lines of the adjacent curtain wall.
    const lobby=1.31+h/9, rise=(h-.22-lobby)/8;
    graniteBand(w,-1,.31,4);
    ribbon(w,.31,lobby-.25,8);
    graniteBand(w,lobby-.25,lobby,4);
    for(let i=0;i<8;i++){
      const z=lobby+i*rise;
      graniteBand(w,z,z+.35,4);
      ribbon(w,z+.35,z+rise-.51,8);
      graniteBand(w,z+rise-.51,z+rise,4);
    }
    for(let j=1;j<4;j++)B(j*w/4-.09,-.068,.17,j*w/4+.09,.16,h-.2,zinc);
    graniteBand(w,h-.22,h,4);
    B(0,-.09,h-.06,w,.13,h+.172,zinc);
  });
  span(ne,edge,w=>graniteBand(w,30.828,h,2));
  // White rectangular upstand and staggered service clusters read off
  // the orthophoto. Flue sections, fixings and conduit runs interpreted.
  B(1465.78,-443.30,h,1470.11,-440.46,h+.63,cap);
  B(1465.63,-443.44,h+.63,1470.26,-440.32,h+.74,zinc);
  B(1465.89,-443.19,h+.74,1470.02,-440.57,h+.79,new M(0xe1e3df,.41));
  B(1461.87,-445.25,h,1472.7,-445.16,h+.093,lead);
  for(const [x,y,r] of [[1462.48,-452.32,.31],[1463.31,-452.36,.34],
      [1465.18,-452.53,.47],[1465.0,-455.0,.68],[1467.78,-452.53,.42],
      [1469.7,-452.78,.75],[1474.06,-453.61,.38],[1474.05,-455.06,.42]]){
    B(x-r,-r+y,h,x+r,y+r,h+.39,lead);
    rod(v(x,y,h+.38),v(x,y,h+1.02),.77*r,iron,12);
    rod(v(x,y,h+1.01),v(x,y,h+1.16),r,zinc,12);
  }
}
export function gerrardReturn(){
  group('777 Bay / College Park south terraces • 141852 + 141853, east return of 141845');
  frontage(west,elbow,6,0,roof);
  frontage(elbow,a,8,0,roof);
  frontage(a,c,4,0,terrace);
  // The south gallery steps back twice. 141865 was formerly an
  // independent background block in front of the continuous shop glass.
  const e=[1420.7,-489], f=[1463,-488.7], g=[1463.4,-491.6],
    k=[1471.4,-491.6], l=[1471.5,-489], m=[1475.3,-489.1];
  frontage(c,e,4,0,19.8);
  frontage(e,f,27,0,19.8,true);
  frontage(f,g,2,0,19.8);
  frontage(g,k,5,0,19.8);
  frontage(k,l,2,0,19.8);
  frontage(l,m,2,0,19.8);
  frontage(m,d,3,0,19.8);
  frontage(c,d,38,19.8,terrace);
  plate([c,e,f,g,k,l,m,d],19.8,ash);
  span(e,f,w=>{
    for(const x of [1.37,9.88,15.19,24.74,34.36,39.74]){
      B(x-.63,1.09,19.8,x+.63,2.41,20.26,lead);
      rod(v(x,1.74,20.25),v(x,1.74,20.66),.38,zinc,10);
    }
    B(1,3.11,19.8,w-1,3.22,19.91,zinc);
  });
  // 141848. Park side of Eaton's. Concrete blank east return, a high
  // row of intake screens and the paired roof ducts in the city ortho.
  const nw=[1497.4,-477.3], sw=[1497.5,-488.9], se=[1514.02,-489], ne=[1514,-477.3];
  plate([nw,sw,se,ne],29.5,ash);
  for(const [p,q] of [[nw,sw],[sw,se]])span(p,q,w=>{
    panel(0,w,0,-1,29.5,granite);
    B(0,-.134,.04,w,.02,1.33,graniteDark);
    for(let j=0;j<6;j++){
      const x=j*w/6;
      B(x,-.026,1.33,x+.041,.02,29.47,cap);
      if(j>0&&j<5){
        B(x+.3,-.122,20.68,x+w/6-.29,.02,22.81,lead);
        for(let k=0;k<9;k++)B(x+.35,-.208,20.79+k*.218,x+w/6-.37,-.126,20.861+k*.218,zinc);
      }
    }
    for(const z of [4.3,9.7,15.2,19.82,25.28,29.39])B(-.02,-.068,z,w+.02,.083,z+.124,cap);
  });
  span(se,ne,w=>panel(0,w,0,25.81,29.5,granite));
  for(const y of [-486.43,-481.14]){
    B(1499.62,y,29.5,1509.87,y+1.66,30.07,zinc);
    for(let i=0;i<12;i++)B(1499.9+i*.826,y-.09,30.07,1499.99+i*.826,y+1.72,30.16,lead);
  }
  frontage(a,b,41,terrace,roof);
  frontage(d,b,3,0,terrace);
  // The old department store has two distinct plans on either side of 30.8m.
  span(b,[1475.363,-477.3],w=>graniteBand(w,-1,30.78,2));
  span([1475.46,-461.5],[1461.78,-461.44],w=>graniteBand(w,34.51,roof,9));
  span([1461.78,-461.44],[1455.13,-461.39],w=>graniteBand(w,34.51,roof,4));
  court();
  span([1455.13,-461.39],[1455.1,-458.48],w=>graniteBand(w,34.51,roof,2));
  span([1455.1,-458.48],[1449.89,-458.53],w=>graniteBand(w,34.51,roof,3));
  plate([a,c,d,b],terrace,ash);
  plate([west,elbow,a,b,[1475.46,-461.5],[1461.78,-461.44],[1455.13,-461.39],
    [1455.1,-458.48],[1449.89,-458.53],[1449.91,-461.54],[1429.22,-461.44]],roof,ash);
  atrium();
}
