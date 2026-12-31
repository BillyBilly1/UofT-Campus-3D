// The red-roofed semi-detached house at 51/53 is south of 55/57.
// The municipal address points are on land, so do not infer door offsets
// or identify 51 as a club just from a sign on the shared porch fascia.
import {huronDoors as doors} from '../../../simulation/huron-entrances.js';
import {block} from '../../../engine/geometry/context.js';
import {B,v,panel,quad,pole,rod,letters,roofPanel,iron,oak,cream,cast,zinc,slate,
  tin,daylight,windowGlass,roundel} from './kit.js';
import {chamber,surround,springDoor,paint,redOak,rail,flutes} from './joinery.js';
import {society} from './huron-sign.js';
import {inset} from './darcy-court.js';
const brick=paint(0x8e4135,.0215),clay=paint(0xb45135,.22),bone=paint(0xede6d3,.0213),
  beige=paint(0xc7a070,.0215),stone=paint(0xcac0a9,.0214),doorwood=paint(0x593628,.0218),
  green=paint(0x406747,.234),pine=paint(0x36513a,.0217),sage=paint(0x54704d,.0217),
  lawn=paint(0x71834e,.0217),red=paint(0xa41f23,.18);
export function stop(no,l,r,a,b){
  const {x0,y0,c,s}=doors[no];
  block(x0+Math.min(c*l,c*r)-Math.max(s*a,s*b),y0+Math.min(s*l,s*r)+Math.min(c*a,c*b),
    x0+Math.max(c*l,c*r)-Math.min(s*a,s*b),y0+Math.max(s*l,s*r)+Math.max(c*a,c*b));
}
export function passage(no,l,r,h,wall,colour){
  const {u,d,w,z,n,pad,rise,tread,base}=doors[no];
  const a=u-w/2,b=u+w/2,t=z+2.392;
  panel(l,a,0,0,h,wall);
  panel(b,r,0,0,h,wall);
  panel(a,b,0,0,z,cast);
  panel(a,b,0,t,h,wall);
  if(no>=20){
    chamber(a,b,z,t,0,2.561,oak,stone,cream,bone);
    // Mail tray, foyer wall and threshold are separate from the closed door.
    B(a+.07,1.634,z,a+.528,2.514,z+.798,redOak);
    B(a+.05,1.611,z+.781,a+.56,2.525,z+.84,oak);
    B(a+.21,1.721,z+.84,a+.488,2.186,z+.879,bone);
    B(a+.14,2.435,z+1.19,b-.073,2.532,z+1.845,colour);
    B(a+.212,2.414,z+1.251,b-.134,2.472,z+1.779,cast);
  }else{
    // The porch itself encloses the foyer. Return the side door to
    // that common volume without drawing a second wall across it.
    for(const x of [a-.028,b-.017])B(x,.017,z,x+.045,d+.06,t,bone);
  }
  springDoor(a,b,d,z,t,colour,no===87?null:no);
  surround(a-.027,b+.027,z+.027,t+.023,-.121,.084,bone,.072);
  B(a+.021,d-.064,z+.054,b-.025,d+.029,z+.853,colour);
  for(const p of [a+.101,u+.048])surround(p,p+.318,z+.177,z+.731,d-.088,d-.04,colour,.025);
  if(no===87){
    B(a+.025,d-.073,t-.214,b-.022,d+.031,t-.006,iron);
    letters('87',u,d-.079,t-.113,.328,.163,bone,0,.01);
  }
  const lamp=no===10?b+.193:a-.16;
  B(lamp-.057,-.121,t-.687,lamp+.056,-.001,t-.328,iron);
  B(lamp-.037,-.144,t-.653,lamp+.027,-.072,t-.382,daylight);
  const left=a-.125,right=b+.125,toe=-pad-(n-1)*tread;
  const frame=no<20?(no===10?oak:redOak):no===87?iron:green;
  for(let i=0;i<n;i++){
    const f=toe+i*tread,g=i===n-1?d+.033:f+tread,top=base+(i+1)*rise;
    B(left,f,.104,right,g,top-.035,cast);
    B(left-.012,f-.008,top-.035,right+.012,g,top,stone);
  }
  for(const x of [left,right]){
    const first=toe+.018;
    for(const [y,height] of [[first,base+rise],[-pad,z],[-.063,z]]){
      B(x-.032,y-.029,height-.022,x+.032,y+.029,height+.917,frame);
      B(x-.047,y-.043,height+.899,x+.047,y+.044,height+.954,zinc);
    }
    rod(v(x,first,base+rise+.871),v(x,-pad,z+.871),.032,frame,7);
    B(x-.032,-pad,z+.842,x+.032,-.055,z+.902,frame);
    for(let i=0;i<n-1;i++){
      for(const q of [.237,.671]){
        const y=toe+(i+q)*tread,a=base+(i+1)*rise;
        B(x-.01,y-.011,a-.02,x+.01,y+.011,a+.854+rise*q,frame);
      }
    }
    for(let p=-pad+.118;p<-.136;p+=.126)B(x-.011,p-.012,z-.028,x+.011,p+.012,z+.871,frame);
    stop(no,x-.035,x+.035,first-.03,.01);
  }
}
function gable(l,r,z,top,d,finish,cover,y=-.163){
  const m=(l+r)/2;
  const a=v(l,y,z),b=v(r,y,z),p=v(m,y,top),
    c=v(l,d,z),e=v(r,d,z),q=v(m,d,top);
  quad(a,b,p,p,finish);
  quad(e,c,q,q,finish);
  quad(a,p,q,c,cover);
  quad(p,b,e,q,cover);
  rod(a,p,.091,bone,6);
  rod(p,b,.091,bone,6);
  rod(p,q,.074,cover,7);
}
function pair(w,h){
  const split=6.162;
  passage(53,4.189,split,3.791,brick,doorwood);
  passage(51,split,8.016,3.791,brick,bone);
  inset(.001,4.189,0,3.791,1.225,3.018,brick,bone,'curtain',3);
  inset(8.016,w,0,3.791,1.181,3.016,brick,bone,'blind');
  B(8.436,-.42,1.189,9.726,.199,1.615,tin);
  B(8.519,-.443,1.237,9.638,-.408,1.585,slate);
  for(let i=0;i<8;i++)B(8.539,-.466,1.252+i*.043,9.625,-.43,1.273+i*.043,cast);
  // The roof on the 2025 orthophoto is red. The northern and southern
  // peaks sit separately, and only the southern attic has a fanlight.
  for(const [a,b,n]of [[0,split,3],[split,w,2]]){
    for(let i=0;i<n;i++){
      const left=a+i*(b-a)/n,right=a+(i+1)*(b-a)/n;
      inset(left,right,3.791,h,4.897,7.357,brick,bone,['desk','curtain','shade'][i]);
      B(left+.179,-.137,7.342,right-.177,.009,7.493,bone);
    }
    B(a,-.227,h-.241,b,.046,h+.03,bone);
    B(a,-.181,h-.379,b,.009,h-.295,cream);
    const x=(a+b)/2,peak=h+(a===0?1.948:1.714);
    gable(a,b,h+.009,peak,a===0?5.867:5.045,bone,clay);
    for(let i=-7;i<=7;i++){
      const p=x+i*.147;
      const top=peak-Math.abs(p-x)*(peak-h)*2/(b-a)-.17;
      if(top>h+.16)B(p-.013,-.188,h+.09,p+.013,-.14,top,cream);
    }
    pole(x,-.258,peak-.651,peak+.128,.046,bone,8);
    rod(v(x,-.258,peak-.603),v(x,-.258,peak-.801),.091,bone,7,.017);
    if(a){
      roundel(x,-.222,h+.414,.427,stone,18,.579);
      roundel(x,-.228,h+.414,.363,iron,18,.518);
      B(x-.55,-.271,h+.015,x+.55,-.205,h+.416,bone);
      for(const theta of [.66,1.571,2.485])rod(v(x,-.238,h+.413),v(x+.518*Math.cos(theta),-.238,h+.414+.369*Math.sin(theta)),.022,bone,5);
    }
  }
  const z=doors[53].z;
  B(.128,-1.137,3.357,w-.108,.046,3.623,bone);
  B(.073,-1.214,3.579,w-.044,.039,3.71,slate);
  for(const [l,r]of [[.181,4.502],[7.764,w-.179]]){
    B(l,-1.022,.119,r,-.002,z-.026,brick);
    B(l-.01,-1.059,z-.026,r+.01,.008,z,cast);
    stop(51,l,r,-1.058,0);
    for(const p of [l+.203,r-.202]){
      B(p-.158,-.994,z,p+.158,-.678,1.371,brick);
      B(p-.193,-1.027,1.37,p+.193,-.641,1.461,bone);
      pole(p,-.831,1.458,3.34,.074,bone,10);
      for(const q of [1.46,3.209])pole(p,-.831,q,q+.156,.121,bone,9);
    }
    rail(l+.36,r-.368,-.836,z,.777,bone,.142);
  }
  rail(.19,split-.094,-1.091,3.698,.856,green,.126);
  // Two fascia boards share a canopy. Do not silently transfer the
  // society at 55 (a separate lot) to the southernmost civic number.
  for(const [l,r]of [[2.539,4.251],[4.352,6.062]]){
    B(l,-1.266,3.307,r,-1.124,3.774,red);
    B(l+.018,-1.28,3.327,r-.018,-1.259,3.754,bone);
    B(l+.07,-1.286,3.403,r-.07,-1.267,3.43,red);
  }
  society(5.207,-1.291,3.58,red);
  // Sidewalk hydrant close to the parking cut. Offset and colour are
  // estimates. The trunk farther north is registered in court-trees.
  const x=10.232,y=-5.942,ochre=paint(0xe3af36,.331);
  pole(x,y,.129,.307,.175,iron,11);
  pole(x,y,.251,.857,.133,ochre,11);
  for(const z of [.294,.762,.889])pole(x,y,z,z+.045,.169,ochre,12);
  rod(v(x,y,.923),v(x,y,1.034),.151,ochre,12,.062);
  pole(x,y,1.027,1.092,.047,iron,5);
  for(const d of [-1,1]){
    rod(v(x,y,.672),v(x+d*.211,y,.672),.073,ochre,8);
    rod(v(x+d*.191,y,.672),v(x+d*.238,y,.672),.084,iron,8);
    rod(v(x+d*.231,y,.672),v(x+d*.279,y,.672),.047,ochre,5);
  }
  rod(v(x,y,.528),v(x,y-.221,.528),.11,ochre,9);
  rod(v(x,y-.204,.528),v(x,y-.254,.528),.112,iron,10);
  // Flange fasteners and two independent retaining chains.
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    pole(x+.149*Math.cos(a),y+.149*Math.sin(a),.79,.832,.013,iron,6);
  }
  for(const d of [-1,1]){
    let last=v(x+.112*d,y-.093,.759);
    for(let i=1;i<=9;i++){
      const t=i/9,next=v(x+d*(.112+.1*t),y-.093+.018*t,.76-.096*t-.257*Math.sin(Math.PI*t));
      rod(last,next,.007,i%2?iron:zinc,4);
      last=next;
    }
  }
  stop(51,x-.219,x+.219,y-.237,y+.159);
  // The two red-edged panels are attached to the fascia. The other
  // title was not verified here. Keep the 51 doorway unlabelled.
  for(const [l,r]of [[.198,4.383],[7.877,w-.151]]){
    for(const p of [l,(l+r)/2,r])pole(p,-1.833,.127,1.082,.027,green,7);
    for(const z of [.221,1.024])rod(v(l,-1.833,z),v(r,-1.833,z),.022,green,7);
    wire(l,r,.221,1.024,(u,z,d)=>v(u,-1.833+d,z));
    stop(51,l,r,-1.852,-1.802);
  }
  // Narrow wire divider between the two runs, wholly between handrails.
  const toe=-1.838;
  for(const d of [-1.819,-1.018,-.114])pole(split,d,.15,d< -1.2?1.198:1.647,.022,green,6);
  for(const [a,b,h,slope]of [[toe,-1.022,.316,.566],[-1.022,-.108,.778,0]]){
    wire(a,b,0,.852,(u,z,d)=>v(split+d,u,h+z+(u-a)*slope));
    rod(v(split,a,h+.852),v(split,b,h+.852+(b-a)*slope),.019,green,6);
  }
  stop(51,split-.023,split+.023,toe,-.1);
  parkingSouth();
}
// The 2025 ortho resolves a hard court south of 51, vehicles parked
// transversely to Huron, and the dark straight seam at its east side.
// Kerbs, paint, wheel stops and joints are estimates. Leave the central
// driveway open and keep the entire street-side footpath unobstructed.
function parkingSouth(){
  const seal=paint(0x726e6a,.0213),wear=paint(0x807873,.0213);
  const l=14.477,r=26.176,a=-2.076,b=7.347;
  B(l,a,.032,r,b,.146,seal);
  for(const [x,y,p,q]of [[14.52,-1.913,16.29,2.442],[19.079,4.881,22.48,7.215],
    [23.917,.371,26.06,4.199],[14.548,5.234,16.873,6.719]])roofPanel(x,p,y,q,.151,wear);
  for(const x of [14.61,17.309,20.026,23.272,25.981]){
    roofPanel(x,x+.043,-1.957,.76,.155,cast);
    roofPanel(x,x+.043,.838,3.339,.155,cast);
  }
  for(const x of [15.97,18.648,24.618]){
    B(x-.731,3.201,.146,x+.733,3.406,.23,cast);
    B(x-.691,3.223,.228,x+.69,3.376,.297,cast);
    for(const u of [x-.521,x+.537])pole(u,3.314,.291,.312,.022,iron,6);
    stop(51,x-.729,x+.732,3.202,3.401);
  }
  B(l,7.202,.101,r,7.367,.279,cast);
  stop(51,l,r,7.201,7.368);
  for(let i=0;i<7;i++){
    const x=l+(r-l)*i/6;
    B(x-.017,7.246,.261,x+.016,7.287,.288,slate);
  }
  for(const x of [14.863,25.61]){
    B(x-.248,5.213,.148,x+.271,5.527,.158,iron);
    for(let j=0;j<8;j++)roofPanel(x-.228+j*.061,x-.204+j*.061,5.232,5.504,.162,zinc);
  }
}
// Clip both diagonal wire families to the frame and separate crossings.
function wire(l,r,b,t,at){
  const step=.124,h=t-b;
  for(let x=l-h+.034;x<r-.009;x+=step){
    const a=Math.max(l,x),c=Math.min(r,x+h);
    if(c-a<.008)continue;
    for(const d of [-1,1]){
      const point=u=>at(u,(d===1?b:t)+(u-x)*d,d*.004);
      rod(point(a),point(c),.004,green,3);
    }
  }
}
// Three bays are vertically aligned on the pale stone pier. The two
// low lights sit beneath the parlour, independent of the transom at 87.
function oriel(z,t,inside){
  const left=.226,right=3.658;
  const y=-.306;
  chamber(left,right,z,t,y,1.884,oak,cream,stone,bone);
  panel(left,right,y+.153,z,t,windowGlass);
  surround(left+.047,right-.047,z+.052,t-.052,y+.033,y+.184,bone,.052);
  for(const x of [1.208,2.678])B(x-.053,y+.034,z,x+.053,y+.19,t,bone);
  B(left,y+.027,t-.537,right,y+.213,t-.457,bone);
  for(const x of [left+.011,right-.469])flutes(x,x+.443,z+.052,t-.03,.149,6,inside===2?cream:cast,stone);
  B(left-.086,y-.128,z-.107,right+.086,.115,z+.026,stone);
  B(left-.093,y-.115,t-.04,right+.093,.142,t+.115,stone);
  if(inside===0){
    B(.884,.576,z,2.968,1.367,z+.392,doorwood);
    B(.96,.59,z+.386,2.881,1.336,z+.489,cream);
    B(.906,1.099,z+.387,2.921,1.399,z+.832,cast);
    for(const p of [1.017,2.423])B(p,.85,z+.486,p+.331,1.117,z+.787,green);
  }else if(inside===1){
    B(.794,.618,z+.492,3.208,1.184,z+.567,redOak);
    for(const p of [.839,3.039])B(p,.721,z,p+.092,1.112,z+.502,oak);
    for(let i=0;i<7;i++){
      const x=2.117+i*.074;
      B(x,.763,z+.568,x+.066,1.014,z+.809+.031*(i%3),[slate,cream,brick,zinc][i%4]);
    }
    pole(1.239,.937,z+.562,z+1.069,.016,tin);
    rod(v(1.239,.937,z+1.042),v(1.239,.937,z+1.268),.18,daylight,8,.092);
  }else{
    B(.493,1.11,z,3.33,1.726,z+.474,oak);
    B(.498,1.102,z+.47,3.33,1.737,z+.551,cream);
    for(let i=0;i<3;i++)B(1.66+i*.014,1.168,z+.546+i*.063,2.513,1.47,z+.605+i*.063,[cream,slate,cast][i]);
  }
}
// Spruce at 87. The trunk location and clearance envelope are unchanged.
// Branch lengths and broken whorls are inferred. No scene random draws.
function spruce(x,y){
  const bark=paint(0x66503b,.0218),shadow=paint(0x293f34,.0217),bud=paint(0x769163,.0217);
  rod(v(x,y,.081),v(x,y,7.737),.132,bark,9,.022);
  stop(87,x-.132,x+.132,y-.131,y+.131);
  for(let i=0;i<6;i++){
    const a=1.047*i+.18*Math.sin(i);
    rod(v(x,y,.398),v(x+.296*Math.cos(a),y+.296*Math.sin(a),.129),.068,bark,5,.026);
  }
  // Folded sprays expose a different face to a viewer beneath the bough.
  function spray(p,end,width,mat){
    const e=end.sub(p),mid=p.add(e.scale(.426));
    const side=v(-e.y,e.x,0).unit().scale(width);
    const tip=mid.add(v(0,0,width*.79)),l=mid.add(side),r=mid.sub(side);
    quad(p,r,tip,tip,mat);
    quad(tip,r,end,end,mat);
    quad(p,tip,l,l,mat);
    quad(l,tip,end,end,mat);
    quad(p,l,end,r,shadow);
  }
  for(let i=0;i<18;i++){
    const z=1.594+.343*i+.093*Math.sin(1.39*i);
    const n=i>14?5:i%3===1?7:8;
    for(let j=0;j<n;j++){
      const seed=41*i+17*j,frac=i/18;
      const a=2*Math.PI*j/n+2.397*i+.163*Math.cos(seed),c=Math.cos(a),s=Math.sin(a);
      const reach=(1.283-1.135*frac)*(.89+.151*Math.sin(seed*4.93));
      const height=z+.161*Math.sin(seed*7.19),drop=.276*reach-.114*frac;
      const at=(f,t,h)=>v(x+c*f*reach-s*t,y+s*f*reach+c*t,height+h);
      const base=at(0,0,0),elbow=at(.68,0,-drop);
      rod(base,elbow,.032-.019*frac,bark,4,.009);
      const width=.176*(1-.72*frac);
      spray(base,elbow,width,shadow);
      spray(elbow,at(1,0,-drop+.125+.21*frac),width*.59,j%3?sage:bud);
      for(let k=0;k<5;k++){
        const f=.098+.148*k,from=at(f,0,-drop*Math.min(1,f/.68));
        for(const side of [-1,1]){
          const offset=side*width*(1.665+.405*Math.cos(k+seed)-k*.163);
          const end=at(f+.229,offset,-drop*f*1.37-.076+.166*Math.sin(1.7*k+side+seed)+.103*frac);
          spray(from,end,width*(.81-.058*k),(k+j)%4===1?sage:pine);
        }
      }
    }
  }
  spray(v(x,y,7.35),v(x+.036,y-.028,7.97),.066,sage);
}
function north(w,h){
  const side=3.857,peak=h+1.753;
  passage(87,side,w,4.136,beige,iron);
  inset(side,w,4.136,h,4.756,6.96,beige,bone,'curtain',2);
  for(const p of [0,side-.21])B(p,-.32,.079,p+.21,.092,h+.047,stone);
  for(const [a,b]of [[.21,1.883],[1.883,side-.21]]){
    const l=a+.148,r=b-.136;
    B(a,-.316,.119,b,.062,.309,stone);
    B(a,-.316,.871,b,.062,1.49,stone);
    for(const [p,q]of [[a,l],[r,b]])B(p,-.316,.288,q,.071,.879,stone);
    chamber(l,r,.309,.871,-.316,1.619,slate,iron,cast);
    panel(l,r,-.107,.309,.871,windowGlass);
    surround(l+.03,r-.03,.336,.841,-.182,-.057,iron,.033);
    B(l,-.183,.539,r,-.07,.591,iron);
  }
  for(const [a,b]of [[3.729,4.521],[6.839,7.184],[8.806,8.961]])
    B(.209,-.31,a,side-.201,.089,b,stone);
  for(const [i,[b,t]]of [[1.482,3.735],[4.517,6.842],[7.182,8.809]].entries())oriel(b,t,i);
  gable(0,side,8.941,peak,3.438,bone,slate,-.439);
  for(const p of [0,side-.219])B(p,-.319,h-.037,p+.219,3.441,8.969,stone);
  B(0,3.361,h-.013,side,3.449,8.958,beige);
  // Horizontal ceiling behind the dormer, up to the restored flat roof.
  B(side,2.681,h-.067,w,3.531,h+.002,slate);
  B(-.01,.001,h-.024,.012,3.421,h+.033,beige);
  // Short sloping bay adjoining the attic room, with an actual opening
  // at the dormer. Keep the glazed recess clear of both roof sheets.
  const l=4.362,r=5.846;
  for(const [a,b]of [[side,l],[r,w]]){
    quad(v(a,-.163,h-.019),v(b,-.163,h-.019),v(b,2.686,h+1.364),v(a,2.686,h+1.364),slate);
  }
  quad(v(w,-.163,h-.019),v(w,2.686,h-.019),v(w,2.686,h+1.364),v(w,2.686,h+1.364),beige);
  panel(l,r,-.163,h-.028,h+.168,slate);
  chamber(l,r,h+.168,h+1.184,-.163,1.882,oak,cream,stone);
  panel(l,r,.012,h+.168,h+1.184,windowGlass);
  surround(l+.041,r-.041,h+.216,h+1.134,-.126,.047,bone,.052);
  B(l,-.117,h+.763,r,.042,h+.827,bone);
  for(const x of [l,r])B(x-.045,-.163,h,x+.045,2.676,h+1.284,slate);
  B(l-.105,-.231,h+1.174,r+.108,2.711,h+1.375,slate);
  B(side,2.66,h-.051,w,2.723,h+1.358,beige);
  B(.012,-9.739,.047,w-.013,-.011,.129,lawn);
  for(let i=0;i<8;i++){
    const a=-9.743+i*.914;
    B(4.132,a,.088,5.699,a+.905,.136,cast);
  }
  for(const [a,b]of [[.118,3.822],[5.991,w+.794]]){
    for(let i=0;i<5;i++)B(a,-5.986,.133+i*.154,b,-5.91,.269+i*.154,oak);
    for(const x of [a+.048,b-.045])B(x-.048,-5.944,.122,x+.048,-5.819,.963,doorwood);
    stop(87,a,b,-5.993,-5.817);
  }
  for(const x of [6.349,7.112]){
    B(x-.107,-.708,.113,x+.107,-.428,1.762,brick);
    B(x-.136,-.727,1.762,x+.136,-.41,1.847,stone);
  }
  rail(6.45,7.007,-.563,.185,1.369,iron,.094);
  stop(87,6.222,7.236,-.724,-.407);
  spruce(1.574,-4.297);
}
export function huronFront(id,i,w,h){
  if(id===141343&&i===14)pair(w,h);
  else if(id===141343&&i===11)panel(0,w,0,0,h,brick);
  else if(id===141677&&i===3)north(w,h);
  else if(id===141677&&i===0){
    // Less than one metre between 85 and 87. The former 2.56 m
    // landing crossed this entire gap and emerged inside 85.
    panel(0,w,0,0,h,beige);
    B(.032,-.055,.097,w-.041,.022,.591,cast);
    for(const x of [1.026,5.933,9.652])pole(x,-.081,.137,h-.05,.054,zinc,7);
  }else return false;
  return true;
}
