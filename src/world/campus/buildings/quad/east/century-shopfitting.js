// Ground-level views, March 24, clip 25 at 1049–1077 s. Preserve the
// sightlines through the glazing and the three portable boards by columns.
import { M,B,X,Y,Z,v,rod,quad,face,panel,place,iron,ash,lead,lamp,oak,zinc,brass,cream,glazing,emitter } from '../../axis-north/fabric.js';
import { label,enamel,ivory,cherry } from '../../yonge-mid/finishes.js';
import { cashier, pendant, stool, lightMenu } from './bay-interiors.js';
import { centuryBoards } from '../../../../../simulation/campus/quad-east.js';
const black=new M(0x242525,.38),leaf=new M(0x649135,.24),mint=new M(0x92b545,.354);
const red=new M(0x981429,.297),berry=new M(0x7b1721,.316),paper=new M(0xf1efd9,.357);
const sand=new M(0xcfab6b,.0218),broth=new M(0xca742f,.311),stone=new M(0xbeb1a0,.0216);
const noodles=new M(0xf0d49e,.394),basil=new M(0x31723a,.34),cider=new M(0xc49d56,.328);
const litGreen=new M(0x64bda0,1.369),litBlue=new M(0x669cd4,1.426);
const lines=(x,y,z,w,n,m=ink)=>{
  for(let j=0;j<n;j++)panel(x-w*.5,x+w*(j===n-1?.144:.5),y,z-j*.044,z+.016-j*.044,m);
};
const ink=new M(0x23272b,.34);
function menuBowl(x,y,z,side) {
  const dot=(u,h,d,r,m)=>{
    const p=v(x+u,y-d,z+h);
    rod(p,p.sub(Y.scale(.006)),r,m,10);
  };
  dot(0,0,.003,.243,cream);
  dot(0,0,.012,.217,broth);
  for(const [u,h,d,r,m]of [[-.066,.074,.021,.129,noodles],[.064,.025,.029,.094,oak],[.044,-.074,.034,.086,oak],
    [-.119,-.045,.041,.045,basil],[-.057,-.108,.046,.034,basil],[.144,.07,.042,.034,basil],[.072,.149,.039,.039,side?enamel.wine:mint]])dot(side?-u:u,h,d,r,m);
  for(const [u,h]of [[-.017,.113],[-.092,.127],[-.031,.046],[.087,-.106]])
    dot(side?-u:u,h,.054,.013,basil);
}
export function sidewalkMenus() {
  for(const [u,d,store] of centuryBoards)place(v(u,d,0),v(.271,-.963).unit(),()=>{
    const tint=store==='Salon'?mint:store==='Platis'?enamel.navy:black;
    for(const s of [-1,1]){
      const p=v(.369*s,-.269,.198),q=v(.369*s,0,1.237);
      rod(p,q,.043,cream,4);
      rod(v(p.x,.272,p.z),q,.043,cream,4);
      rod(v(p.x,-.199,.48),v(p.x,.192,.48),.013,iron,4);
    }
    B(-.37,-.069,1.208,.368,.058,1.278,cream);
    B(-.383,-.154,.392,.389,-.075,1.214,tint);
    const name=store==='Salon'?'MY TOUCH':store==='Platis'?'PLATIS':'BEEF NOODLES';
    label(name,0,-.166,1.05,.686,.083,paper);
    if(store==='Yee') {
      menuBowl(0,-.157,.771,true);
      panel(-.377,.388,-.167,.403,.558,enamel.amber);
    } else if(store==='Platis'){
      for(const s of [-1,1])rod(v(.246*s,-.17,.784),v(0,-.17,.911),.018,cream,6);
      B(-.242,-.186,.746,.233,-.165,.777,cream);
      label('CLEANERS',0,-.171,.481,.562,.096,cream);
    } else {
      for(const s of [-1,1]){
        rod(v(.144*s,-.171,.519),v(-.146*s,-.171,.942),.017,ink,6);
        rod(v(.174*s,-.168,.49),v(.174*s,-.183,.49),.077,ink,8);
        rod(v(.174*s,-.184,.49),v(.174*s,-.193,.49),.046,mint,8);
      }
    }
  });
}
export function restaurant(l,r,y) {
  const x=(l+r)/2;
  // Window counter to the right, narrow bench inside the left window.
  B(x+1.08,y+.368,.181,r-.122,y+.877,.65,oak);
  B(x+1.06,y+.321,.61,r-.113,y+.894,.768,sand);
  for(const c of [x+1.747,x+3.481]) {
    B(c-.449,y+.948,.954,c+.476,y+1.628,1.079,sand);
    B(c-.039,y+1.218,.211,c+.068,y+1.331,1.017,iron);
    B(c-.231,y+1.108,.214,c+.286,y+1.441,.288,iron);
    stool(c,y+1.918,.647,oak,true);
    for(const q of [c-.213,c+.222]){
      rod(v(q,y+1.323,1.089),v(q,y+1.323,1.272),.047,cream,7);
      rod(v(q,y+1.323,1.268),v(q,y+1.323,1.317),.041,enamel.wine,7);
    }
    B(c-.104,y+1.144,1.075,c+.112,y+1.339,1.211,lead);
    B(c-.061,y+1.199,1.202,c+.065,y+1.249,1.312,paper);
    pendant(c,y+1.347,2.663,3.932,enamel.wine);
  }
  for(const [a,b]of [[l+.21,l+1.51],[l+1.553,l+2.942],[l+2.984,x-1.072]]){
    const u=(a+b)*.5;
    B(a,y+3.187,1.746,b,y+3.309,2.739,black);
    menuBowl(u,y+3.168,2.243,b-l>2);
    lines(u,y+3.179,1.942,b-a-.376,2,cream);
  }
  // Two-sided grill, service shelf and open-kitchen task lights.
  B(l+.217,y+2.421,.212,x-.838,y+2.889,1.228,lead);
  B(l+.162,y+2.419,1.176,x-.827,y+2.914,1.265,sand);
  B(l+.248,y+2.061,2.807,x-.847,y+2.866,3.038,zinc);
  B(l+.334,y+2.06,2.776,x-.943,y+2.19,2.844,lamp);
  cashier(x-1.772,y+2.464,1.291);
  for(const [a,b] of [[l+.163,x-.968],[x+.944,r-.158]]){
    const n=Math.round((b-a)/1.06);
    for(let j=0;j<n;j++){
      const u=a+(j+.5)*(b-a)/n;
      menuBowl(u,y+.098,1.029,j>=2);
      lines(u,y+.104,.655,.54,2,cream);
    }
  }
  emitter(v(x+3.034,y+1.263,2.397),3.74,1.046,0xffdfb4);
}
export function lemonade(l,r,y) {
  const x=(l+r)/2;
  B(l+.029,y+.213,.196,l+1.422,y+.927,1.22,cider);
  B(l+.029,y+.206,1.178,l+1.508,y+.983,1.261,leaf);
  B(x+.911,y+.214,1.273,r-.169,y+.543,1.351,sand);
  for(const q of [x+1.267,x+2.536]) {
    stool(q,y+.864,.887,iron);
    rod(v(q,y+.364,1.332),v(q,y+.364,1.559),.073,cider,8,.085);
    rod(v(q,y+.364,1.558),v(q+.024,y+.364,1.706),.009,leaf,5);
  }
  for(const q of [x-2.281,x+2.193])
    lightMenu(q-.767,q+.769,y+3.201,1.781,q<x?'LEMON TEA':'FRUIT TEA',leaf);
  for(let i=0;i<7;i++){
    const q=l+.371+.141*i;
    rod(v(q,y+.355,1.269),v(q,y+.355,1.412),.061,enamel.amber,8,.071);
  }
  B(x+1.185,y+1.928,.213,r-.179,y+2.594,1.213,cider);
  B(x+1.106,y+1.898,1.179,r-.16,y+2.633,1.271,stone);
  cashier(x+1.626,y+2.04,1.271);
  for(const q of [l+.643,r-.591])pendant(q,y+1.016,2.612,3.932,mint);
  panel(l+.313,l+1.181,y+.012,.784,1.641,cream);
  rod(v(l+.747,y+.007,1.332),v(l+.747,y-.008,1.332),.202,enamel.amber,10);
  rod(v(l+.747,y-.011,1.332),v(l+.747,y-.019,1.332),.166,paper,10);
  lines(l+.731,y-.019,1.026,.512,4,basil);
}
export function pressing(l,r,y) {
  B(l+.163,y+2.91,.223,r-.298,y+3.39,2.765,ash);
  for(let j=0;j<3;j++) {
    const a=l+.211+j*1.446;
    B(a,y+2.816,.234,a+1.376,y+2.963,2.069,cream);
    for(const z of [.704,1.531]) {
      rod(v(a+.668,y+2.81,z),v(a+.668,y+2.767,z),.364,zinc,14);
      rod(v(a+.668,y+2.751,z),v(a+.668,y+2.74,z),.308,iron,14);
      B(a+.178,y+2.714,z+.213,a+.304,y+2.796,z+.266,lead);
    }
  }
  cashier(l+.887,y+.794,.947);
  for(const x of [l+.446,l+1.873]) {
    B(x-.286,y+.031,.521,x+.282,y+.129,1.484,paper);
    lines(x,y+.019,1.392,.429,6,enamel.navy);
    B(x-.226,y-.013,.736,x+.222,y+.024,1.014,stone);
  }
  B(l+.116,y+1.546,3.232,r-.343,y+1.742,3.319,lamp);
  B(l+.109,y+2.744,3.392,r-.317,y+2.923,3.461,lamp);
}
export function salon(l,r,y) {
  // Mirrored workstations and two hydraulic seats face the rear wall.
  for(const x of [l+1.037,r-2.749,r-1.018]) {
    B(x-.583,y+2.921,.516,x+.588,y+3.119,2.661,iron);
    panel(x-.503,x+.521,y+2.907,.782,2.57,glazing(-8));
    for(const u of [x-.528,x+.541])B(u-.021,y+2.879,1.008,u+.024,y+2.907,2.602,lamp);
    B(x-.686,y+2.418,.213,x+.646,y+2.795,.982,black);
    B(x-.701,y+2.302,.982,x+.674,y+2.798,1.077,sand);
    rod(v(x,y+1.497,.211),v(x,y+1.497,.267),.303,zinc,10);
    rod(v(x,y+1.497,.271),v(x,y+1.497,.742),.059,zinc,8);
    B(x-.333,y+1.223,.729,x+.319,y+1.812,.862,black);
    B(x-.313,y+1.162,.811,x+.305,y+1.263,1.377,ink);
    for(const s of [-1,1]) {
      B(x+s*.325-.035,y+1.283,.841,x+s*.325+.032,y+1.697,1.073,zinc);
      B(x+s*.325-.059,y+1.241,1.033,x+s*.325+.061,y+1.78,1.126,ink);
    }
    for(const u of [x-.514,x-.377,x+.39]) {
      rod(v(u,y+2.515,1.074),v(u,y+2.515,1.339),.049,mint,7);
      B(u-.036,y+2.493,1.334,u+.082,y+2.525,1.392,black);
    }
  }
  B(r-1.638,y+.053,.372,r-.139,y+.123,2.438,mint);
  for(const z of [.611,1.319,2.013]) {
    panel(r-1.447,r-.341,y+.032,z-.097,z+.212,black);
    label(z<.7?'COLOUR':z<1.4?'STYLE':'CUT',r-.891,y+.008,z-.027,.876,.182,ivory);
  }
  label('OPEN',l+3.722,y-.091,2.099,.752,.172,cherry);
  emitter(v(r-2.921,y+1.233,2.424),3.16,1.053,0xffefcf);
}
const cans=[enamel.red,enamel.red,paper,paper,leaf,leaf,broth,broth,berry];
function stock(a,b,y,palette) {
  B(a,y,.22,b,y+.376,2.144,iron);
  for(const z of [.511,.866,1.225,1.588,1.946]) {
    B(a-.014,y-.276,z,b+.014,y+.013,z+.048,cream);
    const w=(b-a-.112)/palette.length;
    palette.forEach((m,j)=>{
      const x=a+.061+w*j;
      B(x+.007,y-.231,z+.061,x+w-.023,y-.011,z+.312,m);
      panel(x+.031,x+w-.053,y-.24,z+.106,z+.172,paper);
    });
    panel(a+.111,b-.162,y-.284,z+.012,z+.031,berry);
  }
}
export function grocery(l,r,y){
  const d=l+.683*(r-l);
  // Printed red kick panels and dark fascia. The icon to the right of the
  // sliding door is the small Ah-So Sushi sign in frame 1077.
  const left=l+.065,end=d-.865;
  B(left,y-.013,.328,end,y+.039,1.297,red);
  for(const [x,name,line]of [[l+1.832,'FRESH','BAKERY'],[l+5.163,'FRESH MEAT','AND POULTRY'],[l+9.067,'EUROPEAN DELI','AND SANDWICHES']]){
    const w=name==='FRESH'?1.521:2.46;
    label(name,x-.136,y-.046,.879,w,.164,paper,.174);
    label(line,x+.184,y-.049,.621,w+.083,.157,paper,.174);
  }
  B(l+7.251,y-.088,.348,l+7.84,y+.018,2.338,paper);
  B(l+7.217,y-.119,1.335,l+7.892,y-.078,2.314,red);
  label('RABBA',l+7.56,y-.132,2.143,.553,.106,cream);
  label('EVERYDAY',l+7.56,y-.134,1.972,.556,.092,cream);
  label('PRICES',l+7.56,y-.134,1.856,.549,.094,cream);
  for(let i=0;i<3;i++)label('ABM'[i],l+7.541,y-.107,1.021-i*.292,.233,.267,red);
  panel(d+.872,r-.137,y+.076,.363,1.147,litBlue);
  label('ONE',r-1.477,y+.039,.693,1.199,.332,paper);
  // The entrance fascia is a lottery display and a small vendor pennant.
  for (const [u,q,m]of [[d-.942,'MAX',litGreen],[d-.432,'649',litBlue]]) {
    B(u-.261,y-.169,2.761,u+.267,y-.124,3.412,black);
    label(q,u,y-.182,3.164,.391,.171,m);
    for(let i=-1;i<=1;i++)B(u+.131*i-.032,y-.188,2.857,u+.131*i+.032,y-.171,3.061,cherry);
  }
  B(d+.133,y-.153,2.752,d+1.389,y-.087,3.292,paper);
  label('AH SO SUSHI',d+.741,y-.184,2.931,1.093,.17,red);
  for(const u of [d+.419,d+1.094])B(u-.083,y-.192,3.298,u+.078,y-.138,3.364,red);
  for(const x of [l+1.313,l+4.419,l+8.398,r-1.442]) {
    B(x-.448,y+.083,1.448,x+.452,y+.113,2.126,paper);
    lines(x,y+.051,1.972,.616,3,ink);
    panel(x-.377,x+.161,y+.047,1.572,1.768,berry);
  }
  // Short gondola ends recede from the check-out and sliding doors.
  stock(l+.207,l+2.537,y+2.561,cans);
  stock(l+2.674,l+4.977,y+2.217,[leaf,leaf,ink,paper,mint,mint,enamel.orange,enamel.orange]);
  stock(l+5.112,l+7.411,y+2.733,[cider,cider,broth,broth,berry,paper,berry,paper]);
  stock(d+1.661,r-.216,y+2.81,[ink,paper,enamel.navy,litBlue,leaf,leaf,cider,ink,enamel.red]);
  B(d-3.332,y+1.289,.213,d-.922,y+1.946,1.187,red);
  B(d-3.422,y+1.221,1.153,d-.856,y+1.989,1.259,zinc);
  cashier(d-1.386,y+1.318,1.266);
  B(d-2.992,y+1.313,1.265,d-2.311,y+1.69,1.64,black);
  B(d-2.931,y+1.277,1.319,d-2.411,y+1.338,1.577,mint);
  for(const x of [l+1.614,l+4.726,l+8.074,d-.294,r-1.851]){
    for(const t of [-.139,.166])B(x+t,y+.316,3.698,x+t+.073,y+2.722,3.783,lamp);
    emitter(v(x,y+1.363,2.483),3.07,.807,0xfff8da);
  }
}
