// Old City Hall, Bay Street court house entrance. The sill stacks and
// blocked tympana are specific to the court house. The east passage has
// a separate opening schedule. All lengths here are local to the survey
// segment between the two corner towers.
import {
  M,B,v,rod,tube,pole,quad,tri,type,TAU,emitter,brass,
} from './construction.js';
import {
  tawny,ash,brown,dark,coal,pale,umber,sash,walnut,pink,pinkRed,rust,
  front,bed,end,lip,slant,molded,ashlar,order,lunette,light,sashLight,relief,
  tympanum,archivolt,registerRow,boss,leaf,
} from './old-stone.js';
import { level } from './old-plan.js';
const iron=new M(0x303133,.467),ferrule=new M(0x4b4840,.438),
  bronze=new M(0x795538,.439),honey=new M(0x986635,.0218),
  inner=new M(0x221e1e,.321),lamp=new M(0xdec49a,1.082),
  limestone=new M(0xbab09d,.0212),spandrel=new M(0xb79679,.0212),
  blind=new M(0xc9c3ad,.0218),drape=new M(0xa49883,.0218),
  glass=new M(0xbcc5b9,-8.371);
function wallLantern(x) {
  // Three lanterns clustering around a single corbel. Filigree inferred
  // from the relief outline, not an unsourced badge or heraldic device.
  const d=-.232,z=2.139;
  B(x-.197,d-.054,z+.167,x+.197,.138,z+1.589,iron);
  for(let j=-1;j<=1;j++){
    const u=x+.406*j,y=d-(j?.349:.692),b=z+(j?.291:.482);
    tube(v(x,d,z),v(u,y,b+.207),.042,iron,7);
    tube(v(x,d,z+.251),v(u,y,b+.162),.032,ferrule,6);
    pole(u,y,b-.009,b+.217,.054,ferrule,8);
    rod(v(u,y,b+.117),v(u,y,b+.291),.049,iron,6,.193);
    pole(u,y,b+.288,b+.326,.215,ferrule,6);
    rod(v(u,y,b+.317),v(u,y,b+.798),.136,lamp,6,.157);
    for(let t=0;t<6;t++) {
      const a=t*TAU/6,pt=(r,h)=>v(u+r*Math.cos(a),y+r*Math.sin(a),b+h);
      tube(pt(.151,.297),pt(.173,.831),.016,iron,5);
    }
    pole(u,y,b+.796,b+.853,.225,iron,6);
    rod(v(u,y,b+.849),v(u,y,b+.982),.209,ferrule,6,.057);
    pole(u,y,b+.976,b+1.067,.038,iron,7);
    tube(v(u,y,b+1.027),v(x,d,z+1.522),.02,iron,6);
  }
  rod(v(x,d-.348,z),v(x,d-.351,z+.209),.061,iron,7,.144);
  emitter(v(x,d-.917,z+.751),3.568,.771,0xffdbab);
}
function leafDoor(a,b,d,handle) {
  const z=level+.107,h=3.065,lower=2.073,upper=2.946;
  B(a,d-.043,z,b,d+.062,z+.271,iron);
  // Four independent timber leaves. Keep the top lights hollow with
  // glazing and a recessed vestibule behind them.
  B(a,d-.027,z+.259,b,d+.059,lower,honey);
  for(const x of [a,b-.088])B(x,d-.057,z+.182,x+.088,d+.057,h,honey);
  for(const t of [z+.256,lower-.054,upper])B(a,d-.062,t,b,d+.033,t+.105,walnut);
  front(a+.067,b-.071,d+.031,lower+.018,upper+.011,glass);
  for(const x of [a+.093,b-.115])B(x,d-.038,lower,x+.023,d-.012,upper,bronze);
  const cx=(a+b)*.5,cz=z+.542;
  for(const [y,m] of [[d-.053,walnut],[d-.069,honey]]) {
    const off=y<d-.062?.037:0;
    lip(a+.091+off,b-.092-off,z+.261+off,z+.851-off,.011,m,y);
  }
  for(let j=0;j<4;j++){
    const a=Math.PI*j/2,b=a+Math.PI/2;
    const p=(t,r)=>v(cx+Math.cos(t)*r,d-.095,cz+Math.sin(t)*r);
    quad(p(a,.285),p(b,.285),p(b,.249),p(a,.249),bronze);
    tube(p(a,.218),p(b,.218),.009,brass,4);
  }
  for(let j=0;j<3;j++){
    const l=a+.108+j*(b-a-.213)/3,r=l+(b-a-.217)/3-.026;
    for(let k=0;k<3;k++){
      const y=z+.896+k*.238;
      B(l,d-.056,y,r,d-.026,y+.186,walnut);
      const x=(l+r)*.5,c=v(x,d-.061,y+.091);
      const p=v(l+.016,d-.078,y+.013),q=v(r-.016,d-.078,y+.013),
        t=v(r-.016,d-.078,y+.172),u=v(l+.016,d-.078,y+.172);
      tri(p,q,c,honey);tri(q,t,c,bronze);tri(t,u,c,honey);tri(u,p,c,honey);
    }
  }
  for(const t of [z+.486,z+1.107,z+1.571,upper+.056]){
    const x=handle>0?a+.083:b-.084;
    B(x-.041,d-.102,t-.044,x+.043,d-.049,t+.047,ferrule);
  }
  const u=handle>0?b-.134:a+.134;
  B(u-.059,d-.092,z+.769,u+.059,d-.059,z+1.269,iron);
  for(const t of [z+.843,z+1.179])rod(v(u,d-.081,t),v(u,d-.209,t),.022,brass,8);
  tube(v(u,d-.198,z+.794),v(u,d-.198,z+1.225),.024,bronze,8);
  rod(v(u,d-.083,z+1.342),v(u,d-.112,z+1.342),.033,brass,8);
}
function windowUnit(x,d,z,w) {
  B(x-w*.5,d-.269,z,x+w*.5,d+.051,z+w*.636,limestone);
  front(x-w*.431,x+w*.431,d-.274,z+.061,z+w*.541,iron);
  for(let i=1;i<9;i++)front(x-w*.417,x+w*.417,d-.28,z+w*(.081+i*.051),z+w*(.089+i*.051),ferrule);
}
function returnPortal(x) {
  const r=2.427,a=x-r,b=x+r,z=level+.096,d=1.071,spring=6.573;
  end(a,-.051,d+.238,z,spring,ash);
  end(b,d+.238,-.051,z,spring,tawny);
  front(a,b,d+1.666,z,9.167,inner);
  bed(a,b,d,d+1.693,z+.031,umber);
  bed(a,b,d+1.693,d,3.167,brown);
  lip(a-.165,b+.162,level-.045,z,.944,tawny,0,d+.153);
  for(const sign of [-1,1]){
    const l=x+(sign>0?.094:-1.91),u=l+1.818;
    leafDoor(l,l+.901,d,1);leafDoor(l+.918,u,d,-1);
    for(const t of [l-.043,u+.041]) {
      B(t-.041,d-.151,z,t+.043,d+.083,3.107,walnut);
      order(t,d-.141,z,3.136,.061,1,honey);
    }
    const c=x+sign*2.172;
    ashlar(c-.208,c+.208,z,3.524,d-.047,'base');
    order(c,d-.114,z,3.574,.148,2,tawny);
    for(let k=0;k<3;k++)order(x+sign*(1.998+.164*k),d-.297+.072*k,z+.022,3.53,.076,1,pink);
    for(let j=0;j<5;j++) {
      const u=x+sign*(r+.087+j*.292),y=-.354+j*.031;
      order(u,y,3.814,spring,.139,2,ash);
      lip(u-.155,u+.154,5.041,5.169,.157,tawny,y);
      lip(u-.148,u+.154,4.001,4.179,.176,pink,y);
    }
    const t=x+sign*(r+.623);
    ashlar(t-.729,t+.729,level-.047,3.781,-.202,'base',sign+11);
    slant(t-.77,t+.769,-.171,3.656,3.845,.143,.069,ash);
    lip(t-.791,t+.792,3.823,3.973,.271,pink,-.137);
    wallLantern(t);
    const h=x+sign*1.047;
    sashLight(h-.877,h+.877,d-.246,4.847,6.191,{depth:.246,lights:1,seed:sign+4,rail:sign<0?.342:0});
    front(h-.822,h+.822,d+.076,sign<0?5.334:4.917,6.161,blind);
    lunette(h,d-.246,6.191,.877,.246,0);
    for(let j=-2;j<=2;j++){
      const u=j*.308,t=6.191+Math.sqrt(.877**2-u*u);
      front(h+u-.018,h+u+.018,d-.049,6.191,t,sash);
    }
    for(const z of [6.495,6.784]){
      const t=Math.sqrt(.877**2-(z-6.191)**2);
      front(h-t,h+t,d-.053,z,z+.024,sash);
    }
    if(sign<0)windowUnit(h+.495,d,4.891,.558);
    archivolt(h,d-.246,6.191,.877,.128,.167,pink,{n:13,into:.295});
    archivolt(h,d-.38,6.191,1.023,.064,.073,ash,{n:15,joints:false});
    order(x+sign*1.999,d-.369,4.704,6.215,.086,2,pale);
  }
  front(a,b,d+.481,3.071,4.896,inner);
  B(x-.093,d-.123,z,x+.093,d+.038,3.293,honey);
  for(const h of [3.075,3.212,3.349])lip(a+.248,b-.248,h,h+.118,.21,walnut,d);
  for(let k=0;k<19;k++){
    const u=x+(k-9)*.187;
    leaf(u,d-.234,3.099,.123,.239,honey,(k%2?.315:-.315));
    rod(v(u,d-.223,3.369),v(u,d-.254,3.369),.029,brass,7);
  }
  relief(a+.138,b-.138,3.417,3.808,d-.138,2);
  ashlar(a+.102,b-.111,3.769,4.833,d-.265,'pink');
  lip(a+.19,b-.184,4.518,4.829,.174,pink,d-.227);
  relief(a+.212,b-.212,4.122,4.505,d-.311,1);
  lip(x-.122,x+.122,4.627,6.264,.051,pink,d-.331);
  order(x,d-.396,4.777,6.221,.126,2,tawny);
  const y=d-.163;
  // Close the recess above the fanlights up to the soffit. The old
  // square backing stopped at the oculus and exposed the roof beyond.
  tympanum(x-1.047,y,6.191,7.203,.877,tawny,1,18);
  tympanum(x+1.047,y,6.191,7.203,.877,tawny,1,18);
  front(x-.172,x+.172,y-.009,6.221,7.221,ash);
  front(a,b,y,7.199,9.259,tawny);
  for(const sign of [-1,1]){
    const u=x+sign*2.171;
    front(u-.241,u+.241,y-.016,4.754,7.306,ash);
  }
  const h=7.557;
  rod(v(x,y,h),v(x,y-.122,h),.434,pink,24);
  rod(v(x,y-.112,h),v(x,y-.191,h),.345,ash,24);
  rod(v(x,y-.19,h),v(x,y-.207,h),.276,inner,22);
  for(let i=-3;i<=3;i++){
    const z=h+i*.053,t=Math.sqrt(.235**2-(z-h)**2);
    front(x-t,x+t,y-.222,z,z+.021,ferrule);
  }
  tympanum(x,.078,spring,10.481,r,tawny,1,23);
  archivolt(x,0,spring,r,.118,.088,ash,{into:y,n:25});
  archivolt(x,0,spring,r+.114,.107,.185,tawny,{n:29,beads:true});
  archivolt(x,-.139,spring,r+.221,.389,.144,pink,{n:29,alternate:tawny});
  archivolt(x,-.243,spring,r+.608,.146,.121,rust,{n:31,beads:true});
  for(let j=0;j<44;j++){
    const a=Math.PI*(j+.5)/44,r0=r+.682;
    leaf(x+r0*Math.cos(a),-.38,spring+r0*Math.sin(a),.111,.103,ash,a-.863);
  }
}
function courtFrieze(n){
  const x=n*.5;
  // Carved COURT HOUSE frieze on the Bay frontage. Letter forms and
  // trailing foliage simplified at the stone scale.
  for(const s of [-1,1]){
    const l=s===1?x+1.219:.081,r=s===1?n-.083:x-1.221;
    lip(l,r,9.395,10.417,.107,umber);
    relief(l,r,8.948,9.423,-.016);
    const m=(l+r)*.5,step=(r-l)/27;
    for(let i=0;i<27;i++){
      const u=l+step*(i+.5);
      leaf(u,-.128,9.444,.171,.175,tawny,(i%2?.64:-.845));
      leaf(u,-.128,10.392,.166,.189,ash,2.5+(i%2?1.36:0));
    }
    type(s>0?'HOUSE':'COURT',m,-.129,9.884,r-l-.669,.437,new M(0x946c59,.0213),1,.019,brown,0,.156);
  }
  lip(x-1.228,x+1.227,9.717,10.415,.107,umber);
  for(let i=-5;i<=5;i++)boss(x+i*.205,-.123,10.114,.099,tawny,7);
  molded(0,n,10.382,.824,-.018);
}
function courtWindows(n){
  const part=n/4;
  for(let j=0;j<4;j++){
    const l=j*part,r=l+part,x=l+part*.5,gap=.172,w=.85;
    // Three separate reveals per light. The middle pair is infilled in
    // the frontal view, with a cut sill and two stone courses.
    const q=(z,t,upper)=>[-1,1].map(s=>({
      x:x+s*(gap+.5*w),w,b:z,t,lights:1,rail:upper?.443:((j===1||j===3)&&s>0?.699:0),
      depth:upper?.491:.363,bar:.067,trim:false,sill:false,seed:j*7+s+6,
    }));
    registerRow(l,r,10.448,13.358,q(10.756,13.317,false),{seed:9+j});
    ashlar(l,r,13.358,14.919,-.011,'cream',28+j);
    registerRow(l,r,14.921,16.551,q(14.988,16.231,true),{seed:32+j});
    for(const s of [-1,1]){
      const c=x+s*(gap+.5*w),a=c-w*.5,b=c+w*.5;
      const lift=j===1&&s>0?11.601:10.867;
      front(a+.067,b-.067,.443,lift,13.279,(j+s)%2?blind:drape);
      front(a+.079,b-.067,.549,(j===2?15.62:15.108),16.177,blind);
      for(let k=0;k<2;k++){
        const z=13.448+k*.669;
        lip(a,b,z,z+.66,.124,spandrel);
        front(a+.039,b-.039,-.129,z+.061,z+.624,limestone);
      }
    }
    lip(x-1.127,x+1.129,10.643,10.757,.203,pink);
    lip(x-1.119,x+1.117,13.284,13.507,.266,pink);
    lip(x-1.121,x+1.118,14.742,14.967,.278,tawny);
    lip(x-.129,x+.123,10.722,16.296,.211,pink);
    for(const u of [x-1.103,x+1.103]){
      lip(u-.078,u+.082,10.709,16.25,.178,tawny);
      order(u,-.119,14.937,16.271,.088,1,pink);
    }
    order(x,-.173,14.943,16.284,.121,2,ash);
    lip(l+.043,r-.047,16.238,16.939,.234,tawny);
    ashlar(l,r,16.456,19.774,.044,'red',j+38);
    const spring=16.916,rad=.982;
    for(let k=0;k<21;k++){
      const q=i=>v(x+Math.cos(Math.PI*i/21)*rad,-.111,spring+Math.sin(Math.PI*i/21)*rad);
      tri(v(x,-.111,spring-.01),q(k),q(k+1),limestone);
    }
    for(const z of [spring+.327,spring+.653]){
      const dx=Math.sqrt(rad*rad-(z-spring)**2);
      front(x-dx,x+dx,-.124,z,z+.017,dark);
    }
    lip(x-.968,x+.967,spring-.009,spring+.212,.164,umber);
    for(let i=-5;i<=5;i++)leaf(x+i*.155,-.177,spring+.031,.128,.171,tawny,.261*i);
    archivolt(x,0,spring,rad,.11,.209,coal,{n:15,joints:false});
    archivolt(x,-.049,spring,rad+.103,.134,.22,pink,{n:15,beads:true});
    archivolt(x,-.133,spring,rad+.237,.296,.188,rust,{n:17,alternate:tawny});
    for(const u of (j?[r-.064]:[l+.064,r-.064])){
      lip(u-.203,u+.194,16.471,17.068,.265,pink);
      lip(u-.167,u+.158,16.239,16.425,.321,ash);
    }
    if(j<3){
      const z=10.711;
      ashlar(r-.354,r+.355,z,16.817,-.171,'cream',j+6);
      lip(r-.412,r+.413,z,z+.204,.261,pink);
      lip(r-.439,r+.423,16.177,16.313,.294,brown);
      for(const s of [-1,1])order(r+s*.261,-.274,16.394,spring,.083,1,tawny);
    }
  }
  for(let j=0;j<40;j++){
    const x=(j+.5)*n/40,w=n/40;
    for(let k=0;k<3;k++){
      const z=18.578+k*.233;
      const p=v(x-w*.512,-.132,z),q=v(x,-.139,z-.109),r=v(x+w*.512,-.132,z),s=v(x,-.137,z+.109);
      const c=v(x,-.231,z);
      tri(p,q,c,rust);tri(q,r,c,pink);tri(r,s,c,tawny);tri(s,p,c,ash);
    }
  }
  relief(0,n,19.221,20.309,-.039,2);
  molded(0,n,20.306,1,-.079);
  front(0,n,.086,19.62,20.718,tawny);
}
export function bayCourt(n){
  const x=n*.5;
  for(const s of [-1,1]){
    const l=s<0?0:x+2.427,r=s<0?x-2.427:n,c=x+s*4.713;
    const q=[{x:c,w:1.472,b:1.068,t:3.181,lights:1,trim:false,rail:.623}];
    registerRow(l,r,level-.153,3.981,q,{seed:s+4,tone:'base'});
    lip(l,r,3.354,3.739,.177,tawny);
    registerRow(l,r,3.978,9.671,[{x:c,w:1.684,b:4.817,t:7.914,
      bow:.842,arc:.286,fan:1,order:true,trim:false,lights:2,count:15}],{seed:s+12});
    ashlar(l,r,9.673,10.453,.062,'cream',s+41);
    for(const u of [c-.982,c+.98])order(u,-.158,4.627,7.076,.141,1,pink);
    for(const u of [c-1.239,c+1.243])order(u,-.089,4.613,7.077,.111,1,tawny);
    archivolt(c,-.121,7.072,1.167,.201,.167,pink,{n:17,alternate:rust});
    for(const h of [4.801,7.018])lip(c-1.232,c+1.231,h-.149,h,.236,tawny);
    relief(l,r,8.628,9.081,0);
    windowUnit(c+.44,.119,4.85,.532);
    if(s<0)windowUnit(c+.388,.111,1.134,.484);
  }
  returnPortal(x);
  courtFrieze(n);
  courtWindows(n);
  const q=Array.from({length:5},(_,i)=>{
    const w=i===2?1.363:1.059;
    return {x:x+(i-2)*2.067,w,b:20.751,t:i===2?24.639:24.061,
      bow:w*.5,rail:.521,arc:.18,arch:rust,order:true,lights:1,fan:1,
      depth:.36,trim:false,sill:false,count:11};
  });
  registerRow(0,n,20.691,25.786,q,{seed:87});
  for(const a of q){
    const r=a.w*.5,y=a.t-r;
    archivolt(a.x,-.068,y,r+.184,.312,.203,tawny,{n:17,alternate:pink});
    lip(a.x-r-.054,a.x+r+.054,y-.091,y+.036,.218,pink);
    for(let i=-2;i<=2;i++) {
      const u=i*r*.271,h=y+Math.sqrt(r*r-u*u)-.067;
      front(a.x+u-.017,a.x+u+.017,.314,y-.747,h,coal);
    }
  }
  for(let j=-2;j<=3;j++){
    const t=x+(j-.5)*2.067;
    const w=j===0||j===1?.237:.182;
    for(let k=-1;k<=1;k++)order(t+w*k,-.236,20.667,23.491,.103,2,tawny);
    lip(t-.348,t+.349,23.347,23.555,.349,pink);
  }
  lip(0,n,20.591,20.737,.128,pink);
  lip(0,n,25.436,25.904,.137,tawny);
}
