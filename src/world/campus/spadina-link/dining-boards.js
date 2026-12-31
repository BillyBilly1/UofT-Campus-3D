// Window display study. Reliefs are interpretations of each business type,
// not a transcription of prices, specific dishes, or present-day tenants.
// The local XZ frame follows the existing menu frame, not the entire bay.
import { B, v, quad, tri, panel, paint, cream, iron, zinc, brass, ink, casing, ellipse, ring, M } from './detail.js';
const ginger = new M(0xc88539,.32), wheat = new M(0xecc47e,.38), stock = new M(0x843523,.32),
  jade = new M(0x428252,.34), glaze = new M(0x204865,.38);
const displays = {
  407: ['pot'], 361: ['noodles'], 309: ['fish','steamer'], 382: ['rice'],
  350: ['pho'], 354: ['split','slices'], 383: ['rolls','pho'], 412: ['curry'],
  307: ['skewers'], 318: ['rice','steamer'], 322: ['bread'], 328: ['dumplings'],
  332: ['ramen'], 338: ['fish','shrimp'],
};
export function showcase(no, second, x, y, z, w, h, c) {
  const type = displays[no][second ? 1 : 0];
  const dark = ['split','skewers','fish','ramen','pot','shrimp'].includes(type);
  const field=dark?ink:paint.ivory;
  B(x-w*.5,y,z,x+w*.5,y+.021,z+h,field);
  casing(x-w*.5,x+w*.5,y-.004,z,z+h,c,.026);
  const u = a=>x+w*a, t=b=>z+h*b;
  const point=(a,b,d)=>v(u(a),y-d,t(b));
  const oval=(a,b,r,s,m,d=.012)=>ellipse(u(a),y-d,t(b),w*r,h*s,m,14);
  const edge=(a,b,r,s,m,d=.012)=>ring(u(a),y-d,t(b),w*r,h*s,m,w*.015,16);
  const slab=(a,b,r,s,m,d=.01)=>panel(u(a),u(a+r),y-d,t(b),t(b+s),m);
  const strip=(a,b,g,j,k,m,d=.017)=>quad(point(a-k,b,d),point(a+k,b,d),point(g+k,j,d),point(g-k,j,d),m);
  const dots=(n,b,r,s,d)=>{
    for(let j=0;j<n;j++){
      const a=(j+.08)*2.4, f=Math.sqrt((j+1)/n);
      oval(Math.cos(a)*r*f,b+Math.sin(a)*s*f,.082+(j%3)*.017,.041,[jade,wheat,cream,paint.red][j%4],d+j*.0007);
    }
  };
  const plate=(b,color)=>{
    oval(0,b,.793,.416,cream,.008);
    edge(0,b,.373,.193,glaze,.01);
    oval(0,b,.632,.319,color,.011);
  };
  if(['pot','split','curry'].includes(type)){
    const pan=type==='curry'?brass:zinc;
    for(const sign of [-1,1]) edge(sign*.345,.51,.086,.041,pan);
    slab(-.267,.258,.534,.067,iron);
    strip(0,.312,0,.514,.31,pan,.01);
    oval(0,.342,.621,.157,pan,.011);
    oval(0,.541,.716,.341,cream);
    oval(0,.541,.649,.284,type==='curry'?ginger:stock,.013);
    if(type==='split') {
      oval(-.139,.539,.353,.234,wheat,.014);
      strip(.064,.424,-.056,.671,.018,cream,.015);
    }
    dots(type==='pot'?11:8,.544,.271,.102,.016);
    for(let j=0;j<3;j++) {
      const a=(j-1)*.141;
      strip(a,.724,a+.042,.792,.01,cream);
      strip(a+.042,.792,a-.011,.854,.01,cream);
    }
  } else if(['noodles','pho','ramen'].includes(type)){
    const rim = type==='pho'?jade:type==='ramen'?paint.red:glaze;
    const bowl = dark?cream:rim;
    slab(-.166,.223,.332,.041,bowl);
    quad(point(-.142,.252,.01),point(.142,.252,.01),point(.379,.554,.01),point(-.379,.554,.01),bowl);
    oval(0,.558,.764,.258,bowl,.011);
    oval(0,.558,.681,.212,type==='pho'?ginger:stock,.013);
    dots(7,.553,.26,.077,.014);
    for(let j=0;j<5;j++) strip(-.082+.032*j,.523,.045+.021*j,.769,.009,wheat,.021);
    for(let j=0;j<2;j++) strip(-.039,.715+.038*j,.399,.82+.059*j,.023,dark?ginger:ink,.023);
    for(let j=-2;j<=2;j++) oval(.083*j,.376,.048,.031,dark?rim:cream);
  } else if(['steamer','dumplings'].includes(type)){
    for(let j=0;j<3;j++) {
      const b=.284+.094*j;
      oval(0,b,.694,.261,ginger,.007+j*.002);
      slab(-.347,b,.694,.093,wheat,.008+j*.002);
    }
    oval(0,.57,.701,.325,ginger,.014); oval(0,.57,.63,.271,stock,.016);
    for(let j=0;j<5;j++){
      const a=.207*Math.cos(1.257*j), b=.58+.079*Math.sin(1.257*j);
      oval(a,b,type==='steamer'?.135:.196,.083,cream,.017+j*.001);
      for(let k=-1;k<=1;k++) strip(a+k*.033,b+.006,a+k*.018,b+.047,.009,wheat,.023);
    }
  } else if(['fish','shrimp'].includes(type)){
    plate(.514,glaze);
    if(type==='fish'){
      tri(point(.131,.52,.013),point(.318,.434,.013),point(.318,.61,.013),ginger);
      oval(-.045,.525,.468,.16,wheat,.014);
      oval(-.19,.544,.035,.023,ink,.016);
      for(let j=-1;j<=1;j++)strip(j*.079,.476,j*.079+.045,.579,.014,stock);
    }else for(let j=0;j<5;j++){
      const a=j*1.257;
      edge(.196*Math.cos(a),.51+.093*Math.sin(a),.064,.037,paint.orange,.015);
    }
    for(let j=-2;j<3;j++) oval(.077*j,.403,.066,.029,jade,.018);
  } else if(type==='bread'||type==='rolls'){
    for(let j=0;j<(type==='bread'?2:3);j++){
      const b=(type==='bread'?.305:.241)+j*(type==='bread'?.369:.237);
      oval(0,b,.742,.176,ginger);oval(0,b+.042,.698,.148,type==='bread'?wheat:cream,.013);
      slab(-.324,b,.648,.032,jade,.015);
      for(let k=-2;k<=2;k++)strip(k*.12,b+.005,k*.12+.059,b+.059,.022,stock);
    }
  } else if(type==='skewers'||type==='slices'){
    for(let j=0;j<4;j++) {
      const a=.182*j-.322;
      strip(a,.146,a+.105,.865,.013,ginger,.008);
      for(let k=0;k<4;k++) {
        const b=.316+.126*k;
        oval(a+.141*(b-.146),b,.144,.108,type==='slices'?paint.rose:[stock,ginger,jade][(k+j)%3]);
        if(type==='slices')oval(a+.141*(b-.146),b,.082,.06,cream,.014);
      }
    }
  } else {
    plate(.56,ginger); oval(-.086,.59,.362,.178,cream,.013);
    dots(10,.53,.239,.113,.014);
  }
  // Porcelain side dishes and a brass pin at each top corner.
  if(!['skewers','slices','bread','rolls'].includes(type)){
    for(const [j,m] of (no==='382'?[jade,ginger,stock]:[stock,jade]).entries()){
      const a=no==='382'?(j-1)*.238:(j-.5)*.35;
      oval(a,.123,.201,.101,dark?cream:c);
      oval(a,.128,.154,.068,m,.014);
    }
  }
  for(const s of [-1,1]) oval(s*.399,.916,.033,.022,brass);
}
