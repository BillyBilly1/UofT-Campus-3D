// May 2026 walk from the ROM to Falconer. Plywood bridge, lift bay,
// north return, hinged east gate and the turn around the TTC works.
import { M, B, v, X, Y, quad, tri, rod, plate, group, segment, place, emitter, letters } from '../../park-east/common.js';
import { inscription } from '../../bloor/detail.js';
import { zinc, lead, iron, sides } from './joinery.js';
import { boxSection, silver, ivory, nickel, guardGlass, black } from './sport.js';
import { fit } from './fittings.js';
import { coveredWalk } from './rom-shed.js';
import { southFlight, apronSlabs } from './museum-flight.js';
import { walls90 } from '../../../../../simulation/campus/quad-planetarium.js';

const gravel=new M(0xc3b7a7,.023), grit=new M(0xb1a391,.023), ash=new M(0x7e746b,.0213),
  crushed=new M(0xa3937e,.023), road=new M(0x7c746f,.0213), paving=new M(0x999087,.0214),
  redPaving=new M(0x966d60,.023), slab=new M(0x9b9389,.0229), timber=new M(0x99744e,.0218),
  ply=new M(0xb78b60,.0218), birch=new M(0xc79966,.0218), pine=new M(0xbbaa88,.0218),
  shed=new M(0x364a43,.0218), sheet=new M(0xefefe8,.23), orange=new M(0xe45526,.31),
  barrier=new M(0xb2aba4,.0214), blue=new M(0x28578d,.24), dark=new M(0x282b31,.19),
  mesh=new M(0x353363,-7.89), border=new M(0x272747,.17), leaf=new M(0x77a93b,.24),
  teal=new M(0x4e8132,.16), red=new M(0x9f212d,.21), lamp=new M(0xffedd7,1.38);
const PI=Math.PI;
function jersey(fine){
  const profile=[[-.304,0],[.304,0],[.304,.133],[.142,.39],[.103,.871],[-.104,.871],[-.142,.39],[-.304,.133]];
  const p=(i,x)=>v(x,...profile[i]);
  for(let i=0;i<8;i++){
    const j=(i+1)%8;
    quad(p(i,.019),p(j,.019),p(j,2.979),p(i,2.979),barrier);
    for(const x of [.019,2.979])tri(v(x,0,.394),p(x<1?j:i,x),p(x<1?i:j,x),slab);
  }
  if(!fine)return;
  for(const x of [.545,2.423]){
    B(x-.104,.302,.012,x+.102,.311,.093,lead);
    B(x-.102,-.311,.012,x+.104,-.302,.093,lead);
    B(x-.038,-.029,.856,x+.041,.03,.885,iron);
  }
}
function wire(fine){
  for(const x of [.039,2.961]){
    rod(v(x,0,.025),v(x,0,2.162),.028,nickel,6);
    if(fine)for(const z of [.301,1.62])B(x-.057,-.046,z,x+.068,.046,z+.061,silver);
  }
  for(const z of [.037,2.089])rod(v(.036,0,z),v(2.966,0,z),.027,zinc,6);
  if(!fine)return;
  // A pressed V in the wire keeps the lower part rigid.
  for(let j=1;j<40;j++){
    const x=.049+2.905*j/40;
    B(x-.005,-.006,.055,x+.005,.006,.601,lead);
    boxSection(v(x,0,.601),v(x,.05,.651),.011,.012,lead);
    boxSection(v(x,.05,.651),v(x,0,.704),.011,.012,lead);
    B(x-.005,-.006,.704,x+.005,.006,2.081,lead);
  }
  for(let j=1;j<11;j++){
    const z=.054+j*.201,y=j===3?.05:0;
    B(.042,y-.006,z,2.946,y+.006,z+.012,iron);
  }
}
function screen(f,a,b,z,t){
  const yaw=Math.atan2(f.u.y,f.u.x);
  fit(wire,f.at(a,z),yaw,(b-a)/3,(t-z)/2.12,31);
  const mid=(a+b)*.5;
  // Four physical folds. Hem is clear of the gate tubes and lowered at
  // the two middle eyes. The gauze transmits the outline of the equipment.
  const l=a+.088,r=b-.089;
  const eye=(u,h,d)=>f.at(u,h,d);
  const spans=[[l,.072,0],[l+.124,.084,.024],[mid,.096,.043],[r-.118,.077,.018],[r,.065,0]];
  for(let i=1;i<spans.length;i++){
    const [s,d,e]=spans[i-1],[q,w,g]=spans[i];
    quad(eye(q,z+.093+g,w),eye(s,z+.093+e,d),eye(s,t-.084-e,d),eye(q,t-.084-g,w),mesh);
    for(const h of [z+.099,t-.086]){
      const k=h>z+1?-1:1;
      boxSection(eye(s,h+k*e,d),eye(q,h+k*g,w),.018,.012,border);
    }
  }
  for(const u of [l,r])for(const h of [z+.13,z+.812,t-.152]){
    rod(eye(u,h,.076),eye(u+(u===l?-.05:.05),h+.028,-.026),.008,sheet,5);
  }
}
// Exterior print on the two swing leaves. The small square is a print
// impression only, without a destination or any encoded data.
function print(fine){
  const f=segment([0,0],[2.967,0]);
  place(v(2.288,.124,1.334),X.scale(-1),()=>inscription('PRODIGY',0,0,0,1.693,.267,sheet,.184));
  for(const s of sides){
    const a=f.at(1.075,1.633,.121),b=f.at(1.076+s*.102,1.811,.121);
    quad(a,f.at(1.064+s*.078,1.671,.123),b,f.at(1.085+s*.019,1.751,.124),s===1?leaf:teal);
  }
  if(!fine)return;
  for(const [i,text] of ['CREATE.','INSPIRE.','ACHIEVE.'].entries()){
    letters(f,text,1.246,.681-.133*i,.422,.078,.119,sheet);
  }
  for(const [a,z] of [[1.627,.399],[1.836,.599],[1.626,.599]]){
    f.panel(a,a+.106,z,z+.106,.121,sheet);f.panel(a+.019,a+.087,z+.019,z+.087,.126,border);
    f.panel(a+.036,a+.068,z+.036,z+.068,.132,sheet);
  }
  for(const [u,h,k] of [[.118,.021,.112],[.137,.055,.071],[.205,.103,.089],[.127,.169,.14],[0,.139,.093],[.132,.227,.048],[.131,.289,.049],[.25,.031,.043],[.049,.179,.078]]){
    f.panel(1.626+u,1.626+u+k,.399+h,.416+h,.125,sheet);
  }
}
function screenWall(f,n,low=false){
  const w=f.width/n,a=Math.atan2(f.u.y,f.u.x);
  for(let i=0;i<n;i++){
    const l=i*w,r=l+w;
    if(!low)fit(jersey,f.at(l,.168),a,w/3,1,43);
    else f.ledge(l+.015,r-.015,.171,.366,-.24,.218,lead);
    screen(f,l,r,low?.275:1.028,low?2.611:3.008);
  }
}
function danger(f,x){
  for(const s of sides){
    const u=x+s*.489;
    f.ledge(u-.244,u+.246,1.582,2.208,.109,.125,sheet);
    for(const [a,b] of [[1.623,1.707],[1.774,2.018],[2.083,2.196]])f.panel(u-.236,u+.233,a,b,.133,red);
    letters(f,'DANGER',u,1.816,.428,.148,.146,sheet);
    letters(f,'PDX',u+.114,2.106,.182,.071,.146,sheet);
  }
  f.ledge(x-.157,x+.158,1.557,2.232,.108,.13,dark);
  for(let j=0;j<3;j++){
    const z=1.711+.167*j;
    rod(f.at(x+.069,z,.132),f.at(x+.069,z,.149),.06,sheet,12);
    rod(f.at(x+.069,z,.147),f.at(x+.069,z,.153),.041,lead,9);
    f.panel(x-.131,x-.008,z-.008,z+.015,.16,ivory);
  }
}
function compound(){
  // North return and a two leaf service gate on the Queen's Park side.
  const north=segment([896.309,455.482],[917.736,455.482]);
  screenWall(north,7);
  const short=segment([917.736,455.482],[917.736,451.365]);
  screenWall(short,2);
  const turn=segment([917.736,451.365],[922.024,451.365]);
  screenWall(turn,2);danger(turn,3.117);
  const gate=segment([922.024,451.365],[922.024,445.284]);
  for(let j=0;j<2;j++){
    const a=3.04*j;
    screen(gate,a+.017,a+3.021,.244,2.789);
    fit(print,gate.at(a+.036,.247),-PI/2,1.003,1,34);
    for(const z of [.28,2.777])rod(gate.at(a+.051,z),gate.at(a+2.983,z),.034,nickel,8);
    rod(gate.at(a+.032,.258),gate.at(a+2.974,2.724),.023,zinc,6);
    for(const x of [a+.014,a+3.021]){
      rod(gate.at(x,.188),gate.at(x,2.877),.041,silver,8);
      for(const z of [.449,1.867,2.461])rod(gate.at(x,z),gate.at(x,z+.076),.062,zinc,8);
    }
  }
  for(const x of [0,6.079]){
    rod(gate.at(x,.161),gate.at(x,3.208),.088,zinc,9);
    rod(gate.at(x,3.173),gate.at(x,3.264),.092,silver,9);
  }
  const east=segment([922.024,445.284],[922.024,426.512]);
  screenWall(east,6);
  for(const j of [1,3,5])fit(print,east.at(j*east.width/6+.06,1.036),-PI/2,1,.741,39);
  for(const [a,b] of [[[922.024,426.512],[922.024,421.684]],[[922.024,421.684],[910.637,421.684]],
    [[910.637,421.684],[910.637,425.612]],[[910.637,425.612],[865.691,425.612]],
    [[865.691,425.612],[865.691,456.541]],[[865.691,456.541],[896.308,456.541]],
    [[896.308,456.541],[896.308,455.482]]]){
    const f=segment(a,b),n=Math.max(1,Math.round(f.width/1.21)),w=f.width/n;
    for(let j=0;j<n;j++){
      const u=j*w;
      f.ledge(u+.006,u+w-.006,.166,2.928,-.102,.031,a[0]>910?shed:pine);
      f.ledge(u-.023,u+.032,.164,3.019,-.168,.074,timber);
      if(j%3===0){
        boxSection(f.at(u,2.286,-.153),f.at(u,.226,-.896),.091,.091,timber);
        f.ledge(u-.062,u+.061,.176,.268,-1.085,-.1,timber);
      }
    }
    for(const z of [.317,1.991,2.914])f.ledge(0,f.width,z,z+.069,-.183,.039,a[0]>910?shed:timber);
  }
}
function ttc(){
  const rail=segment([924.997,417.797],[924.997,454.791]),w=rail.width/12;
  for(let j=0;j<12;j++){
    const a=j*w;
    fit(jersey,rail.at(a,.174),PI/2,w/3,1,45);
    fit(wire,rail.at(a,1.017),PI/2,w/3,.878,28);
    rail.ledge(a+.078,a+w-.079,1.072,2.79,-.034,-.019,dark);
    for(const u of [a+.039,a+w-.041])rail.ledge(u-.014,u+.014,1.045,2.832,-.085,.084,zinc);
  }
  for(const [x,y] of [[922.171,451.832],[922.199,444.927],[924.748,417.712],[925.063,454.929]]){
    B(x-.187,y-.181,.18,x+.187,y+.185,.258,black);
    rod(v(x,y,.254),v(x,y,1.237),.098,orange,9,.063);
    for(const z of [.732,1.032])rod(v(x,y,z),v(x,y,z+.105),z<1?.082:.071,sheet,9);
  }
}
function scaffold(){
  // Trussed protection over the lower ROM service path. The dark recess
  // and shallow apron meet the existing museum south wing on its own grid.
  for(const y of [455.618,461.149]){
    for(let j=0;j<=7;j++){
      const x=896.466+j*2.194;
      rod(v(x,y,.197),v(x,y,5.19),.052,nickel,7);
      B(x-.081,y-.081,.186,x+.079,y+.08,.337,zinc);
      if(j===7)continue;
      rod(v(x,y,3.52),v(x+2.194,y,3.52),.062,iron,7);
      for(const z of [4.109,4.54,5.109])rod(v(x,y,z),v(x+2.194,y,z),.031,zinc,6);
      for(let k=0;k<4;k++){
        const a=x+k*.5485,b=a+.5485;
        rod(v(a,y,k%2?3.51:4.1),v(b,y,k%2?4.1:3.51),.036,lead,6);
      }
      if(j%2===1)rod(v(x,y,.31),v(x+2.194,y,3.432),.026,iron,6);
    }
  }
  for(let j=0;j<13;j++){
    const x=896.262+j*1.221;
    B(x,455.373,4.121,x+1.212,461.323,4.208,pine);
    B(x-.062,455.443,4.015,x+.069,461.256,4.13,lead);
    if(j%3===1){
      B(x-.071,456.74,3.921,x+.071,458.831,4.016,zinc);
      B(x-.047,456.781,3.874,x+.047,458.774,3.928,lamp);
      emitter(v(x,457.74,3.753),5.213,21,0xffedd4);
    }
  }
  for(const [x,y,w,l,h] of [[908.515,455.029,3.673,.395,3.999],[910.638,455.405,1.53,.139,3.541],
    [910.577,460.074,1.615,1.263,2.051],[900.23,460.957,2.472,.299,3.52],[896.283,455.527,.14,4.471,3.901]]){
    B(x,y,.174,x+w,y+l,.184+h,ply);
    for(let u=x+.03;u<x+w;u+=1.19){
      B(u,y-.024,.192,u+.028,y+l+.027,.183+h,timber);
      B(u-.017,y+l-.023,1.854,u+.04,y+l+.056,1.927,lead);
    }
    for(const z of [1.328,2.506])B(x+.014,y-.021,z,x+w+.02,y+l+.024,z+.028,birch);
  }
  const f=segment([912.131,461.197],[912.131,455.571]);
  for(const z of [3.412,4.097,4.581,5.097])rod(f.at(0,z),f.at(f.width,z),.049,zinc,6);
  for(let j=0;j<16;j++)rod(f.at(j*f.width/16,j%2?3.43:4.073),f.at((j+1)*f.width/16,j%2?4.073:3.43),.031,zinc,6);
  B(912.002,455.436,3.414,912.211,455.746,4.181,birch);
  southFlight();coveredWalk();
  B(896.413,455.738,.173,897.339,459.704,.207,ash);
  B(896.591,455.757,.212,897.289,460.729,3.493,dark);
}
function apron(){
  plate(walls90,.187,gravel);
  plate([[894.157,447.938],[898.227,454.622],[917.686,455.441],[917.721,451.327],
    [921.975,451.255],[921.977,442.663],[916.512,443.375],[910.733,439.531],[901.847,439.479]],.192,grit);
  plate([[895.228,428.723],[901.472,428.14],[907.388,432.625],[909.925,436.219],
    [906.622,439.674],[900.147,438.908],[895.415,435.329]],.194,crushed);
  B(922.039,426.512,.109,925.019,455.467,.207,road);
  B(922.022,418.035,.134,925.021,426.511,.211,redPaving);
  B(917.726,451.349,.135,922.035,455.471,.205,paving);
  for(let i=0;i<8;i++){
    const x=896.325+i*3.381;
    apronSlabs(x,x+3.374,paving);
  }
  for(const x of [922.483,924.597])for(let j=0;j<6;j++){
    const y=418.172+j*6.049;
    B(x,y,.206,x+.038,y+5.647,.215,ash);
  }
  // Fabricated stillages beneath the north wall, and stacked panels to
  // the south of the tanker. Keep both crane outrigger mats clear.
  for(const y of [451.902,453.343]){
    for(const x of [902.371,906.691,910.967]){
      for(const r of [.262,3.714]){
        B(x+r,y,.187,x+r+.121,y+1.107,.425,timber);
        for(const s of [.05,1.084])B(x+r,y+s,.185,x+r+.072,y+s+.071,1.526,lead);
      }
      for(let k=0;k<7;k++){
        const z=.421+k*.118;
        B(x,y+.111,z,x+4.063,y+1.087,z+.076,pine);
        B(x+.61,y+.13,z+.059,x+.68,y+1.012,z+.119,timber);
        B(x+3.331,y+.13,z+.063,x+3.4,y+1.012,z+.12,timber);
      }
    }
  }
  for(let k=0;k<10;k++){
    const x=916.583+.115*k,y=427.904;
    B(x,y,.194,x+.091,y+4.816,2.702,k<4?blue:silver);
    B(x-.014,y-.054,.372,x+.077,y+4.861,.429,zinc);
    B(x-.014,y-.036,2.544,x+.094,y+4.837,2.611,lead);
  }
  for(let k=0;k<2;k++){
    const y=424.031+1.563*k;
    B(918.143,y,.206,920.209,y+1.347,.338,timber);
    for(let j=0;j<11;j++){
      const z=.337+j*.064;
      B(918.128,y+.01,z,920.217,y+1.331,z+.053,ply);
    }
    for(const x of [918.49,919.782])B(x,y-.01,.306,x+.041,y+1.361,1.061,iron);
  }
}
export function yard(){
  group('皇后公园路九十号博物馆南棚 · 90 Queen’s Park, ROM south shed, trusses and enclosed work area');
  apron();scaffold();
  group('皇后公园路西侧便道 · Prodigy gate, screens and temporary TTC diversion');
  compound();ttc();
}
