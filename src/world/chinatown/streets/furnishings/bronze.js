// A seated, horned qilin on the east lip of Huron Square. Use curved
// sections for the body and flowing, tapered locks for the cast mane.
// The detail of the face and ornament is an interpretation.
import { M, block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, quad, rod } from '../../core/geometry.js';
import { section } from '../../buildings/china-blocks.js';

const skin=new M(0x413930,.47);
const patina=new M(0x393c35,.42);
const bronzeLip=new M(0x665640,.53);
const oxidised=new M(0x48594e,.46);
const black=new M(0x262720,.32);
const pi=Math.PI;

// Each row of the profile is height, local centre y, width radius,
// depth radius. The last row can close to a single vertex at the crown.
function sweep(rows,metal,n=12) {
  const at=(j,k)=>{
    const [z,y,w,d,x=0]=rows[j],a=k*2*pi/n;
    return new V(x+w*Math.cos(a),y+d*Math.sin(a),z);
  };
  for(let j=0;j<rows.length-1;j++)for(let k=0;k<n;k++)
    quad(at(j,k),at(j,k+1),at(j+1,k+1),at(j+1,k),metal);
}

function relief(x,y,z,w,d,h,m,n=9) {
  const rows=[];
  for(let j=-3;j<=3;j++){
    const a=j*pi/6, f=Math.cos(a);
    rows.push([z+h*Math.sin(a),y,w*f,d*f,x]);
  }
  sweep(rows,m,n);
}

function lock(points,m) {
  for(let j=1;j<points.length;j++){
    const [x,y,z,r]=points[j-1], [a,b,c,q]=points[j];
    rod(new V(x,y,z),new V(a,b,c),r,m,7,q);
  }
}

function cast() {
  B(-.314,-.642,-.063,.314,.611,.035,new M(0x71675a,.0212));
  sweep([[.026,.143,.188,.268],[.117,.134,.263,.404],[.289,.125,.291,.442],
    [.486,.076,.284,.403],[.662,-.014,.267,.366],[.833,-.092,.26,.31],
    [1.036,-.135,.193,.198],[1.149,-.136,.172,.161],[1.261,-.13,0,0]],patina,15);
  sweep([[.952,-.226,0,0],[1.018,-.211,.147,.179],[1.101,-.203,.214,.217],
    [1.245,-.196,.25,.24],[1.345,-.169,.224,.218],[1.419,-.137,.163,.162],
    [1.458,-.124,0,0]],skin,15);
  relief(0,-.408,1.084,.133,.153,.072,skin);
  relief(0,-.452,1.13,.136,.129,.047,black);
  relief(0,-.447,1.185,.161,.163,.087,patina);
  relief(0,-.538,1.226,.124,.082,.072,bronzeLip,12);
  for(const s of [-1,1]) {
    // Hocks tucked underneath, front hooves bracing the weight.
    relief(s*.204,.268,.258,.151,.276,.214,skin,11);
    relief(s*.215,.062,.096,.128,.236,.081,patina);
    relief(s*.146,-.193,.628,.134,.181,.219,skin);
    lock([[s*.177,-.24,.63,.094],[s*.192,-.379,.38,.076],
      [s*.209,-.5,.159,.055]],skin);
    relief(s*.209,-.526,.124,.091,.116,.092,patina);
    for(const u of [-1,0,1])relief(s*.209+u*.047,-.594,.077,.032,.075,.046,bronzeLip,7);
    for (let j=0;j<3;j++)
      relief(s*.197,-.389-.014*j,.302+.027*j,.089,.093,.018,bronzeLip,8);
    // Brow ridges, eyelids, nostrils, ears and a branching horn.
    relief(s*.064,-.608,1.223,.029,.011,.021,black,7);
    relief(s*.157,-.368,1.253,.068,.051,.062,bronzeLip);
    relief(s*.168,-.406,1.251,.035,.021,.04,black);
    lock([[s*.069,-.434,1.276,.042],[s*.192,-.357,1.324,.053],[s*.274,-.207,1.347,.008]],bronzeLip);
    lock([[s*.174,-.106,1.331,.072],[s*.264,-.033,1.408,.049],[s*.323,.057,1.449,.007]],skin);
    lock([[s*.122,-.115,1.378,.061],[s*.135,.019,1.49,.045],
      [s*.151,.242,1.638,.023],[s*.203,.336,1.777,.005]],bronzeLip);
    lock([[s*.137,.025,1.497,.031],[s*.172,.044,1.628,.013],[s*.192,-.014,1.683,.004]],oxidised);
    for(let i=0;i<7;i++) {
      const z=1.328-.107*i;
      lock([[s*.169,-.152,z,.075],[s*(.233+i*.006),-.046,z-.069,.091],
        [s*.246,.081,z-.186,.058],[s*.291,.197,z-.183,.009]],i%2?patina:skin);
    }
    lock([[s*.12,-.501,1.181,.017],[s*.23,-.513,1.136,.013],
      [s*.302,-.446,1.167,.01],[s*.298,-.431,1.214,.004]],bronzeLip);
    for(let i=0;i<6;i++) {
      const a=i*pi/6;
      lock([[s*(.157+.087*Math.cos(a)),.379,.135,.051],[s*.223,.555,.22,.054],
        [s*(.224-.078*Math.sin(a)),.607,.428,.044],[s*.142,.493,.556+.016*i,.024],
        [s*.209,.419,.499,.004]],i%2?skin:oxidised);
    }
  }
  for(let i=-2;i<=2;i++) {
    const a=i*.031;
    lock([[a,-.461,1.049,.029],[a*1.3,-.403,.943,.024],
      [a*.9,-.456,.799+.035*Math.abs(i),.005]],patina);
  }
}

export function bronze() {
  const x=161.636,y=8.582;
  const p=new V(x,y,.144);
  section(p,p.add(new V(.988,-.152)),cast);
  for (let d=-1;d<=1;d++){
    const u=x+d*.063,v=y+d*.416;
    block(u-.307,v-.209,u+.307,v+.209);
  }
}
