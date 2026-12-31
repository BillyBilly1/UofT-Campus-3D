// 50 Charles Street East and the Hayden return. The two Toronto 2025
// rings share a grade. Keep their common datum when making the local
// tower. 170119 used to appear only in the regional pass at Z 201.8.
// UrbanToronto, Casa III and the March 2018 pair with Casa II. The
// balcony lengths, interior screens and roof plant are interpretations.
import { B,v,quad,rod,panel,plate,perimeter,glazing,span,M,label,iron,
  lead,slate,cream,pale,bronze,zinc,ash,oak,lamp,brass } from '../axis-north/fabric.js';

const water=new M(0x41797e,-8),sand=new M(0xc5b8a3,.0214);
const chalk=new M(0xe1e0d7,.0214),graphite=new M(0x30373a,.45);
const gauze=new M(0x8e9b99,.37911), smoke=new M(0x61777c,.37916);
export const tower=[[1760.622,456.677],[1782.323,456.752],[1781.946,501.206],
  [1760.458,500.923],[1760.452,493.407]];
const core=[[1762.338,458.594],[1780.557,458.657],[1780.216,499.332],[1762.186,499.096]];
const screen=[[1763.424,460.159],[1779.472,460.219],[1779.133,497.941],[1763.27,497.722]];
const terrace=38.62, crown=174.18, height=180.6;

// Intersection of the Hayden south wall with each side of the tower.
export function podiumOutline(p){
  const cross=(a,b)=>{
    const [x,y]=p[2],k=(p[3][1]-y)/(p[3][0]-x);
    const t=(y-a[1]+k*(a[0]-x))/(b[1]-a[1]-k*(b[0]-a[0]));
    return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  };
  return [...p.slice(0,3),cross(tower[3],tower[4]),tower[3],tower[2],
    cross(tower[1],tower[2]),...p.slice(3)];
}
function lobby(w){
  const c=w*.5;
  // Deep two-storey portico, with a second line of revolving-door
  // glazing recessed beneath the continuous low stone entrance beam.
  B(.11,0,-.18,w-.11,7.39,.146,sand);
  B(0,.21,6.207,w,7.51,6.29,graphite);
  panel(.041,w-.043,7.38,.099,6.28,oak);
  for(let i=0;i<32;i++)B(.39+i*.64,7.256,.151,.461+i*.64,7.386,5.903,bronze);
  for(const x of [.239,4.505,c-2.43,c+2.43,w-4.505,w-.239]){
    B(x-.21,-.052,.077,x+.21,.643,6.239,graphite);
    B(x-.184,-.101,.189,x+.184,-.052,5.837,bronze);
    B(x-.051,-.125,.256,x-.019,-.094,5.672,brass);
  }
  B(c-3.731,-1.307,3.633,c+3.731,2.264,3.942,graphite);
  B(c-3.772,-1.348,3.644,c+3.772,-1.303,3.736,brass);
  label('50',c,-1.362,3.988,.717,.421,cream);
  for(const x of [c-2.49,c-1.036,c+1.036,c+2.49])
    B(x-.348,-.839,3.595,x+.348,-.739,3.64,lamp);
  for(const [a,b] of [[.178,c-2.426],[c+2.426,w-.178]]){
    panel(a,b,.269,.194,6.226,glazing(-7));
    for(let j=1;j<5;j++){
      const u=a+(b-a)*j/5;
      B(u-.038,.182,.135,u+.038,.349,6.223,zinc);
    }
    B(a,.184,3.407,b,.301,3.505,lead);
    B(a+.479,4.193,.156,b-.668,5.136,1.144,sand);
    B(a+.403,4.11,1.133,b-.59,5.219,1.211,cream);
    for(const u of [a+1.07,b-1.174]){
      rod(v(u,4.336,2.169),v(u,4.336,6.221),.02,brass,6);
      rod(v(u,4.336,2.129),v(u,4.336,2.532),.231,lamp,12,.108);
    }
  }
  panel(c-2.436,c+2.436,.263,3.889,6.223,glazing(-6));
  for(const x of [c-2.416,c+2.416]){
    const a=v(x,.279,.152),b=v(x,2.02,.152),d=v(0,0,3.49);
    quad(a,b,b.add(d),a.add(d),glazing(-7));
  }
  for(const x of [c-2.413,c-1.224,c,c+1.224,c+2.413]){
    B(x-.046,1.885,.157,x+.046,2.041,3.668,bronze);
    if(x<c+2.4)panel(x,x+1.207,1.947,.183,3.649,glazing(-7));
  }
  for(const x of [c-.142,c+.142]){
    rod(v(x,1.725,.817),v(x,1.725,1.672),.027,brass,7);
    for(const z of [.878,1.605])rod(v(x,1.725,z),v(x,1.95,z),.018,brass,6);
  }
  B(c-2.415,1.86,2.829,c+2.413,2.117,2.966,bronze);
}
function lower(base){
  // The three lines inside the taller stack are construction seams,
  // not exterior walls. Clip only these edges and keep the whole roof.
  plate(base,terrace,ash);
  perimeter(base,(w,i)=>{
    if(i>=3 && i<=5)return;
    const lane=i===8;
    for(let j=0;j<11;j++){
      const z=j?6.29+(j-1)*3.233:-.181, t=j?6.29+j*3.233:6.29;
      const n=i===8?19:i===7?7:i===9?5:i===0||i===1?3:4;
      panel(0,w,.041,z,t-.48,glazing(-7));
      panel(0,w,.967,z,t-.39,j<2?graphite:smoke);
      panel(0,w,0,t-.48,t,lead);
      B(0,-.082,t-.131,w,.133,t,pale);
      for(let a=0;a<n;a++){
        const x=a*w/n;
        B(x,-.093,z,x+.122,.146,t,iron);
        if(lane && j<1 && (a===2 || a===3 || a===13)){
          B(x+.113,-.127,.108,x+w/n,-.006,3.241,graphite);
          for(let h=.28;h<3.19;h+=.187)panel(x+.166,x+w/n-.081,-.14,h,h+.044,zinc);
        }
        if(j>=2 && (a===1 || a===n-2))panel(x+.181,x+w/n-.109,.304,z+.041,t-.593,gauze);
      }
    }
    panel(0,w,0,terrace,terrace+1.106,glazing(-6));
    B(0,-.024,terrace+1.079,w,.048,terrace+1.157,zinc);
  });
  // Hayden amenity terrace behind the tall block. Separate the pool
  // from the screen and from the adjoining terrace at the same height.
  const z=terrace;
  B(1751.18,504.412,z,1770.54,511.248,z+.256,sand);
  B(1751.641,504.876,z+.251,1770.06,510.783,z+.283,water);
  for(const x of [1752.1,1752.777]){
    rod(v(x,504.197,z),v(x,504.197,z+.927),.031,zinc,7);
    rod(v(x,504.197,z+.927),v(x,505.168,z+.927),.03,zinc,7);
    rod(v(x,505.168,z+.927),v(x,505.168,z+.262),.029,zinc,7);
  }
  for(let x=1753.66;x<1769.8;x+=2.683){
    B(x,512.436,z+.163,x+.845,514.507,z+.26,oak);
    B(x+.048,512.485,z+.26,x+.796,514.404,z+.363,cream);
    for(const d of [512.562,514.261])B(x+.048,d,z,x+.781,d+.047,z+.17,iron);
  }
  B(1782.128,496.364,z,1783.078,501.28,z+1.834,lead);
  for(let j=0;j<11;j++)B(1783.068,496.497,z+.125+j*.14,1783.13,501.123,z+.173+j*.14,zinc);
  B(1783.947,506.637,z,1791.605,514.076,z+2.959,ash);
  B(1783.877,506.556,z+2.954,1791.68,514.159,z+3.013,pale);
  for(let j=0;j<17;j++) B(1784.09+j*.36,506.52,z+.356,1784.21+j*.36,506.677,z+2.658,lead);
}

function suites(z,t,level){
  // The outer guard, inner curtain wall, interior floor and balcony
  // soffit occupy distinct planes. The two narrow ends have full decks.
  const even=level%2===0;
  plate(tower,z,slate,true);
  plate(tower,z+.203,pale);
  perimeter(tower,(w,i)=>{
    const light=(i===1||i===3)?even:!even;
    panel(0,w,0,z,z+.203,light?chalk:lead);
    panel(0,w,.023,z+.211,z+1.241,light?glazing(-6):water);
    B(0,.001,z+1.226,w,.072,z+1.292,light?zinc:iron);
    const count=Math.ceil(w/1.524);
    for(let a=0;a<count;a++){
      const x=w*a/count;
      B(x,.004,z+.198,x+.031,.057,z+1.227,lead);
    }
  });
  perimeter(core,(w,i)=>{
    const long=i%2===1, count=long?14:6;
    panel(0,w,0,z+.201,t,glazing(-7));
    panel(0,w,1.03,z+.202,t,even?smoke:graphite);
    B(0,-.051,t-.172,w,.073,t,graphite);
    for(let a=0;a<count;a++){
      const x=a*w/count;
      B(x,-.039,z+.196,x+.084,.082,t,iron);
      const u=x+w*.573/count;
      B(u,-.024,z+.2,u+.039,.068,t-.158,zinc);
      if((long && [1,2,9,12].includes(a))||(!long && (a===0||a===4)))
        panel(x+.098,u-.01,.224,z+.232,t-.191,gauze);
      if(a>0 && (long?a%3===1:a===3)){
        const d=long?1.623:1.792;
        const p=v(x,-d,z+.237),q=v(x,-.042,z+.237),h=v(0,0,1.703);
        quad(p,q,q.add(h),p.add(h),glazing(-8));
        B(x-.022,-d,z+.205,x+.028,-d+.063,z+1.962,lead);
      }
    }
  });
}
export function casaThree(p){
  const base=podiumOutline(p);
  lower(base);
  const join=[tower[0],tower[1],base[6],base[3],tower[4]];
  perimeter(join,(w,i)=>{
    if(i===2)return;
    if(i===0) lobby(w);
    else{
      panel(0,w,.038,-.155,6.293,glazing(-7));
      panel(0,w,.672,-.178,6.292,graphite);
      for(let x=.183;x<w-.12;x+=3.106)B(x-.085,-.103,-.173,x+.085,.412,6.292,bronze);
    }
    for(let j=0;j<10;j++){
      const z=6.29+j*3.233;
      panel(0,w,.041,z,z+3.233,glazing(-7));
      panel(0,w,.934,z,z+3.233,smoke);
      B(0,-.159,z,w,.104,z+.233,j%2?graphite:chalk);
      for(let x=.064;x<w-.094;x+=1.547)B(x-.031,-.028,z+.217,x+.031,.149,z+3.23,iron);
    }
  });
  const step=(crown-terrace)/44;
  for(let k=0;k<44;k++)suites(terrace+k*step,terrace+(k+1)*step,k);
  plate(tower,crown,graphite,true);
  plate(tower,crown+.221,slate);
  perimeter(tower,w=>panel(0,w,0,crown,crown+.221,pale));
  perimeter(screen,(w,i)=>{
    panel(0,w,.089,crown+.216,height,graphite);
    for(let x=.119;x<w-.044;x+=.511)B(x-.022,-.042,crown+.232,x+.026,.133,height,zinc);
    for(let z=crown+.591;z<height-.33;z+=.477)
      B(0,-.027,z,w,.104,z+.062,i%2?iron:ash);
    B(0,-.081,height-.269,w,.122,height,cream);
  });
  plate(screen,height,ash);
}
