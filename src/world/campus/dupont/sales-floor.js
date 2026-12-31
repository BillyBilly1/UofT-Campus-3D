import { volumes,readingLight,louvres } from '../spadina-north/room-fittings.js';
// Display construction, separate from the inset shop doors. Letters remain
// on the store’s fascia. Interior arrangements are interpretive.
import {
  B,
  v,
  panel,
  rod,
  iron,
  brass,
  cream,
  stone,
  white,
  lamp,
  oak,
  bronze,
  sill,
  lead,
  moss,
  redbrick,
  band,
} from '../spadina-north/parts.js';
export function strip(a, b, z, m) {
  B(a, -0.242, z, b, -0.024, z + 0.098, m);
  B(a - 0.039, -0.267, z + 0.093, b + 0.033, -0.073, z + 0.144, stone);
  for (const x of [a + 0.136, b - 0.136]) {
    B(x - 0.106, -0.218, 0.136, x + 0.106, 0.032, z, m);
    B(x - 0.142, -0.246, 0.144, x + 0.142, -0.084, 0.466, band);
    B(x - 0.126, -0.252, z - 0.168, x + 0.126, -0.017, z + 0.031, m);
  }
}
function pendant(x, y, t, m) {
  rod(v(x, y, t), v(x, y, 2.175), 0.015, iron, 4);
  rod(v(x, y, 2.116), v(x, y, 2.33), 0.177, m, 9, 0.068);
  rod(v(x, y, 2.069), v(x, y, 2.119), 0.094, lamp, 8, 0.137);
}
// Single-sided returns in the common shop kit need an inward-facing
// finish at their right edge. Stop at the back wall, short of the door
// frame, leaving the actual demising line unchanged.
function lineRoom(a,b,h,m){
  for(const x of [a+.173,b-.173])B(x-.033,.235,.19,x+.033,3.817,h-.043,m);
  B(a+.234,3.791,.193,b-.236,3.827,.362,oak);
}
function bookWall(a,b,y,m){
  for(const x of [a,b])B(x-.031,y,.191,x+.031,y+.368,2.434,m);
  for(const z of [.479,1.048,1.582,2.117])B(a,y-.041,z,b,y+.384,z+.043,oak);
  volumes(a+.058,y+.033,.522,.43);
  volumes(b-.511,y+.061,1.091,.395);
  volumes(a+.312,y+.018,1.625,.489);
}
export function roti(w) {
  const end = 0.51 * w;
  strip(0.012, end - 0.017, 3.738, redbrick);
  strip(end + 0.006, w - 0.031, 3.738, lead);
  lineRoom(0,end,3.739,redbrick);
  lineRoom(end,w,3.739,stone);
  const corner=w-1.836;
  B(corner,1.399,.193,corner+.083,3.805,3.407,oak);
  B(end+.251,1.504,.19,corner-.163,2.225,.558,oak);
  B(end+.223,1.467,.538,corner-.131,2.204,.677,moss);
  B(end+.223,2.197,.658,corner-.131,2.353,1.232,moss);
  for(const q of [end+.29,corner-.679]) B(q,1.981,.677,q+.474,2.18,1.07,cream);
  B(end+.689,.715,.196,end+1.552,1.238,.543,oak);
  B(end+.609,.669,.541,end+1.613,1.262,.61,sill);
  volumes(end+.872,.706,.61,.36);
  bookWall(end+.361,corner-.212,3.212,bronze);
  readingLight(corner-.673,3.37,.522,.462);
  louvres(end+.247,corner-.041,.238,1.996,2.882,11);
  for(const q of [end+1.093,w-.86])B(q-.527,.641,3.627,q+.471,.823,3.739,lamp);
  B(w-1.329,3.61,.212,w-.238,3.791,2.524,oak);
  for(const q of [w-1.229,w-.741])B(q,3.586,.303,q+.407,3.632,2.362,cream);
  for(const q of [w-.851,w-.69])B(q,3.548,1.175,q+.026,3.599,1.436,brass);
  B(1.789, 0.241, 0.118, end - 0.223, 0.366, 0.452, redbrick);
  B(1.803, 0.271, 0.451, end - 0.225, 0.426, 0.498, brass);
  B(end + 0.231, 0.33, 0.195, w - 1.69, 0.426, 0.591, oak);
  for (const x of [2.389, 3.951]) pendant(x, 0.748, 3.746, brass);
  const x = end - 0.681;
  B(x - 0.374, 0.331, 0.532, x + 0.374, 0.371, 1.241, bronze);
  panel(x - 0.332, x + 0.334, 0.329, 0.567, 1.196, white);
  // Two clipped cards and a brass mounting shoe. The menu layout is
  // illustrative; no current prices or dishes are claimed.
  for(const p of [x-.279,x+.278])B(p-.024,.318,.49,p+.024,.392,.628,brass);
  for(const [q,t,h]of[[x-.263,.756,.349],[x+.029,.651,.473]]){
    B(q,.308,t,q+.233,.331,t+h,cream);
    B(q+.092,.294,t+h-.017,q+.133,.333,t+h+.037,iron);
    panel(q+.015,q+.211,.306,t+h-.062,t+h-.034,redbrick);
    for(let j=0;j<4;j++){
      const z=t+h-.13-.053*j;
      panel(q+.019,q+[.172,.136,.161,.116][j],.304,z,q<x?z+.017:z+.009,lead);
      panel(q+.19,q+.214,.304,z,z+.014,bronze);
    }
  }
  B(x-.052,.327,.196,x+.054,.38,.566,iron);
  B(end-.07,.314,.199,end+.065,3.793,3.693,stone);
  B(end-.096,.297,.218,end+.089,.358,3.642,bronze);
  for(const h of [.382,1.328,2.895])B(end-.127,.324,h,end-.044,2.649,h+.053,oak);
  for (const x of [end + 0.561, w - 1.995]) B(x - 0.037, 0.469, 0.587, x + 0.037, 0.728, 2.904, cream);
}
export function walmerPair(w) {
  const end = 0.47 * w;
  strip(0.015, end - 0.011, 2.802, stone);
  strip(end + 0.013, w - 0.019, 3.705, iron);
  lineRoom(0,end,3.739,cream);
  lineRoom(end,w,3.739,band);
  // A worktable and a tilted display board sit behind the two fixed
  // panes. Keep the left-hand door clear of the easel and the bench.
  // The shop uses are unverified. A neutral workbench and sample
  // display retain the previous model's interpretation, no new tenant.
  B(1.114,3.199,.19,end-.23,3.763,1.046,oak);
  B(1.076,3.15,1.034,end-.204,3.765,1.108,stone);
  for(const [j,dx] of [[0,.741],[1,.814],[2,.413],[3,.641]]){
    const u=[1.164,1.933,2.774,3.21][j];
    B(u,3.16,.236,u+dx,3.204,.989,j===2?lead:sill);
    B(u+.085,3.114,.866,u+dx-.085,3.172,.906,brass);
  }
  for(const h of [1.524,2.123]){
    B(.913,3.41,h,end-.267,3.824,h+.044,oak);
    for(const f of [.14,.553,.837]){
      const u=1.084+f*(end-1.647);
      B(u-.156,3.447,h+.044,u+.156,3.767,h+.318,cream);
      panel(u-.087,u+.072,3.439,h+.104,h+.238,f>.5?lead:redbrick);
    }
  }
  B(1.208,3.619,2.613,3.93,3.836,2.821,iron);
  B(1.285,3.575,2.624,3.877,3.688,2.749,lamp);
  const target=end*.765;
  for(const x of [target-.469,target+.469]){
    rod(v(x,.59,.177),v(target,1.119,2.271),.043,oak,4);
    rod(v(x,.59,.177),v(x,1.739,.177),.039,brass,4);
  }
  rod(v(target,1.125,2.226),v(target,1.833,.17),.041,oak,4);
  B(target-.596,.677,.763,target+.59,.841,.825,oak);
  for(let i=0;i<5;i++){
    const u=target-.512+i*.208;
    rod(v(u,.711,.824),v(u+.128,.961,1.238+.142*i),.063,[stone,moss,redbrick,cream,brass][i],8);
  }
  const q=end*.441;
  for(const x of [q-.247,q+.239])B(x,.541,.189,x+.043,1.18,.783,lead);
  B(q-.309,.495,.778,q+.311,1.266,.852,oak);
  volumes(q-.257,.66,.852,.453);
  // Two small spots over the tilted frames at 304.
  for(const u of [2.044,3.581]){
    rod(v(u,.655,3.707),v(u,.655,2.565),.014,iron,4);
    rod(v(u,.655,2.617),v(u,.573,2.463),.096,brass,7,.126);
    rod(v(u,.573,2.463),v(u,.565,2.449),.118,lamp,7);
  }
  // At 302 separate the counter from the access to the stair.
  const limit=w-1.891;
  B(limit,1.013,.19,limit+.087,3.823,3.092,oak);
  bookWall(end+.294,limit-.183,3.215,iron);
  B(end+.402,.715,.191,limit-.074,1.281,.944,bronze);
  B(end+.338,.683,.936,limit-.018,1.316,1.023,stone);
  for(const q of [end+.496,limit-.571])B(q,.693,.317,q+.407,.728,.864,oak);
  readingLight(end+.619,.974,1.023,.817);
  volumes(limit-1.342,.762,1.023,.383);
  B(w-1.567,3.34,.19,w-.34,3.742,2.736,sill);
  B(w-1.445,3.306,.19,w-.478,3.388,2.528,lead);
  B(1.564, 0.329, 0.119, end - 0.164, 0.806, 0.404, stone);
  for (const [x, z, dx] of [
    [2.074, 0.447, 0.343],
    [3.178, 0.631, 0.536],
    [3.967, 0.465, 0.229],
  ]) {
    B(x - dx, 0.456, 0.397, x + dx, 0.625, z + 0.677, oak);
    panel(x - dx + 0.05, x + dx - 0.05, 0.441, 0.444, z + 0.63, white);
    panel(x - dx + 0.101, x + dx - 0.101, 0.435, 0.522, z + 0.518, x > 3 ? moss : bronze);
  }
  // Three matted sample boards, each with a different section return.
  for(const [u,s,m]of [[2.074,.187,oak],[3.178,.334,lead],[3.967,.108,bronze]]){
    B(u-s,.403,.704,u+s,.437,.763,m);
    B(u-s,.403,.754,u-s+.036,.437,.933,m);
    panel(u-s+.051,u+s-.017,.428,.791,.908,u>3.2?white:cream);
  }
  B(limit-.611,.81,1.023,limit-.241,1.158,1.091,lead);
  B(limit-.486,.943,1.087,limit-.44,1.067,1.39,brass);
  B(limit-.725,.938,1.304,limit-.161,1.043,1.682,oak);
  panel(limit-.671,limit-.193,.933,1.353,1.635,lead);
  for(const f of [.637,.891,1.222,1.516]){
    const u=end+f;
    B(u,3.431,2.16,u+.192,3.705,2.393,f<1?white:brass);
  }
  for (const x of [end + 0.451, w - 1.977]) pendant(x, 1.056, 3.738, iron);
  for (let i = 0; i < 7; i++) panel(end + 0.236, w - 1.792, 0.284, 2.19 + i * 0.117, 2.239 + i * 0.117, cream);
}
export function cafePair(w) {
  const end = w * 0.521;
  strip(0.019, end - 0.021, 3.588, cream);
  strip(end + 0.01, w - 0.021, 3.588, moss);
  // Wall cupboards beyond the Euphoria café tables.
  for(const x of [.355,end-1.68]){
    B(x,3.213,.19,x+1.321,3.794,1.077,oak);
    B(x-.041,3.149,1.07,x+1.364,3.816,1.137,cream);
    for(const z of [1.462,2.023]){
      B(x,3.433,z,x+1.321,3.822,z+.047,oak);
      for(const [s,r,h,m]of [[.226,.103,.294,white],[.49,.091,.239,brass],[.977,.139,.347,redbrick]]){
        rod(v(x+s,3.593,z+.047),v(x+s,3.593,z+.047+h),r,m,8,r*.89);
        rod(v(x+s,3.593,z+.047+h),v(x+s,3.593,z+.081+h),r*.92,bronze,8);
      }
    }
  }
  // Bete Suk has table settings and a separate back service niche.
  const back=end+1.847;
  B(back,3.226,.191,w-.312,3.763,.932,moss);
  B(back-.056,3.169,.927,w-.254,3.777,1.02,brass);
  for(const q of [back+.278,back+.611,w-.811]){
    rod(v(q,3.452,1.02),v(q,3.452,1.29),.114,bronze,9,.153);
    rod(v(q,3.452,1.287),v(q,3.452,1.427),.153,bronze,9,.043);
  }
  for(const q of [end+2.035,w-.79]){
    B(q-.419,3.635,1.713,q+.362,3.804,2.849,oak);
    panel(q-.36,q+.311,3.623,1.776,2.787,q===end+2.035?cream:redbrick);
  }
  B(end + 0.033, -0.403, 2.683, w - 0.017, -0.135, 2.824, moss);
  for (const x of [end + 2.107, w - 0.629]) pendant(x, 0.698, 3.58, brass);
  for (const x of [0.956, end - 0.968]) {
    B(x - 0.693, 0.182, 0.194, x + 0.693, 0.366, 0.638, oak);
    B(x - 0.72, 0.158, 0.631, x + 0.72, 0.377, 0.698, cream);
    B(x - 0.497, 0.343, 0.699, x + 0.497, 0.74, 0.732, white);
    for (const a of [x - 0.36, x, x + 0.36]) rod(v(a, 0.513, 0.738), v(a, 0.513, 0.849), 0.082, cream, 8, 0.052);
  }
  B(end + 1.804, 0.316, 0.144, w - 0.201, 0.512, 0.479, moss);
  B(end + 1.779, 0.296, 0.489, w - 0.18, 0.546, 0.538, brass);
}
export function studioPair(w) {
  const half = 0.5 * w;
  strip(0.014, half - 0.025, 2.783, bronze);
  strip(half + 0.021, w - 0.011, 3.651, stone);
  lineRoom(0,half,3.656,band);
  lineRoom(half,w,3.656,cream);
  const span=(half-.35)/4;
  B(.175+span+.053,.975,.19,.175+span+.154,3.796,3.13,oak);
  bookWall(.175+span+.231,.175+span*2.81,3.325,lead);
  // Inside 248, fill the back shelving, with gaps for larger folios.
  // The front vertical screen is lifted off the worktop sightline.
  for (const [a,h,n] of [[2.387,1.512,3],[3.446,1.956,2],[2.506,.984,2]]) {
    B(a-.063,2.726,h-.053,a+.632*n,3.043,h,oak);
    for(const q of [a-.028,a+.632*n-.049])B(q,2.854,.193,q+.043,3.026,h,lead);
    for(let j=0;j<n;j++)volumes(a+j*.632,2.747,h,.523);
  }
  const bench=.175+span*1.5;
  B(bench-.514,.977,.19,bench-.193,1.623,.984,oak);
  B(bench+.541,.977,.19,bench+.608,1.623,.984,oak);
  B(bench-.562,.921,.961,bench+.659,1.677,1.017,stone);
  for(const z of [.316,.594,.872])B(bench-.446,.943,z,bench-.287,.988,z+.038,brass);
  volumes(bench-.386,1.163,1.017,.361);
  const desk=half-1.16;
  for(const u of [desk-.641,desk+.556])B(u,1.815,.19,u+.068,2.553,1.017,oak);
  B(desk-.691,1.747,1.001,desk+.684,2.623,1.043,moss);
  B(desk-.454,2.077,1.043,desk-.399,2.256,1.282,iron);
  B(desk-.624,2.099,1.26,desk-.155,2.193,1.553,lead);
  B(desk-.602,2.078,1.28,desk-.176,2.121,1.529,cream);
  readingLight(half-1.16,2.244,1.043,.788);
  B(half-1.473,3.373,.19,half-.289,3.817,2.624,stone);
  for(const h of [.347,1.073,1.807])B(half-1.392,3.331,h,half-.368,3.391,h+.647,bronze);
  // The small gallery next door has two stands and a longer rear rail.
  B(half+.332,3.724,2.772,w-.271,3.812,2.84,brass);
  for(const [start,size,base,high,m]of [[.597,1.416,1.195,2.398,moss],[2.652,1.018,.716,2.545,redbrick],[4.057,1.577,1.347,2.309,band]]){
    const p=half+start;
    for(const x of [p+.181,p+size-.181]) B(x,3.768,high,x+.01,3.789,2.802,iron);
    B(p,3.697,base,p+size,3.799,high,oak);
    panel(p+.042,p+size-.042,3.688,base+.041,high-.054,cream);
    panel(p+.159,p+size-.136,3.677,base+.186,high-.201,m);
    panel(p+size*.379,p+size*.635,3.667,base+.116,high-.274,bronze);
  }
  for(const q of [half+.628,half+2.638]){
    rod(v(q,.98,.19),v(q,.98,.882),.183,oak,8,.121);
    rod(v(q,.98,.878),v(q,.98,1.029),.082,brass,8,.171);
  }
  for (const [a,b]of [[2.079,2.629],[half-.937,half-.152]]){
    for(let j=0;j<=4;j++){
      const x=a+(b-a)*j/4;
      B(x,.281,.191,x+.039,.339,2.794,bronze);
    }
    for(const z of [.199,2.734])B(a-.033,.261,z,b+.061,.36,z+.059,iron);
  }
  // A low timber case at 246, set between the stands and the rear rail.
  const g=half+3.579;
  B(g,1.812,.19,g+1.464,2.345,.926,oak);
  B(g-.041,1.785,.916,g+1.527,2.397,.992,stone);
  for(const q of [g+.183,g+.647,g+1.185]) {
    const h=q<g+.5?1.246:q<g+1?1.556:1.338;
    rod(v(q,2.046,.992),v(q,2.046,h),.144,bronze,9,.066);
    rod(v(q,2.046,h),v(q,2.046,h+.121),.061,moss,9,.099);
  }
  pendant(g+.659,2.141,3.603,bronze);
  B(half + 0.221, 0.582, 0.163, w - 2.138, 0.887, 0.632, cream);
  for (const x of [half + 1.311, w - 3.531]) {
    rod(v(x, 0.648, 0.632), v(x, 0.648, 1.224), 0.198, stone, 9, 0.152);
    rod(v(x, 0.648, 1.224), v(x, 0.648, 1.464), 0.196, bronze, 9, 0.27);
    pendant(x, 0.678, 3.66, white);
  }
}
export function stock(l, r, t, j) {
  const x = 0.5 * (l + r);
  if (j === 1) {
    B(l, -0.081, 2.571, r, 0.102, 2.712, iron);
    for (const a of [x - 0.123, x + 0.123]) B(a - 0.018, -0.102, 0.797, a + 0.018, 0.113, 1.574, brass);
    B(l + 0.137, 0.652, 2.76, r - 0.123, 0.793, 2.801, lamp);
    // Inferred vestibule returns. Preserve the clear central aisle and
    // align the low cabinet with the cash desk in the next bay.
    const q=r-.738;
    B(l+.119,.431,.162,r-.096,1.628,.173,lead);
    B(q,1.734,.163,r-.068,3.644,1.031,oak);
    B(q-.092,1.695,1.028,r-.035,3.689,1.111,cream);
    for(const u of [q+.012,q+.332])B(u,1.713,.316,u+.273,1.734,.958,moss);
    B(q+.172,2.007,1.111,r-.201,2.269,1.148,iron);
    rod(v(q+.327,2.114,1.14),v(q+.327,2.114,1.39),.036,brass,6);
    B(q+.096,2.074,1.286,r-.174,2.138,1.569,iron);
    panel(q+.13,r-.199,2.068,1.319,1.54,moss);
    B(l+.064,2.185,.165,l+.571,3.718,1.925,oak);
    for(let j=0;j<4;j++){
      const h=.372+j*.41;
      B(l+.04,2.023,h,l+.624,2.212,h+.036,cream);
      for(let i=0;i<3;i++){
        const u=l+.102+i*.158;
        B(u,2.043,h+.036,u+.123,2.185,h+.284+(i%2)*.068,i===j?bronze:j===1?redbrick:moss);
      }
    }
    for(const z of [.177,2.483])B(l+.679,3.678,z,q-.071,3.828,z+.083,stone);
    for(const a of [l+.686,x,q-.114])B(a,3.646,.16,a+.067,3.794,2.506,oak);
    panel(l+.719,q-.089,3.723,.253,2.511,moss);
    for(const u of [x-.112,x+.168])B(u,3.589,1.044,u+.024,3.741,1.484,brass);
    for(const y of [1.64,3.117]){
      B(l+.146,y,3.439,r-.146,y+.124,3.688,lead);
      B(l+.208,y+.019,3.421,r-.217,y+.102,3.44,lamp);
    }
    return;
  }
  B(l - 0.066, -0.104, 0.356, r + 0.068, 0.052, 0.462, sill);
  const span = r-l;
  // The return and the last bay meet at 135 degrees. Short shelves here
  // stay inside the angled corner. The three centre bays look further in.
  const deep = j >= 2 && j <= 4;
  const end = deep ? 2.85 : 1.055;
  function bottle(u, y, h, i, space=.132) {
    const kind = i % 4;
    const [radius, neck, crown, m, cap] = [
      [.055,.188,.312,bronze,redbrick], [.042,.214,.348,moss,brass],
      [.051,.137,.251,lead,white], [.046,.184,.304,redbrick,iron],
    ][kind];
    const p = z=>v(u,y,h+z),r=Math.min(radius,space*.434);
    rod(p(0),p(neck),r,m,7);
    rod(p(neck-.004),p(neck+.038),r,m,7,.019);
    rod(p(neck+.035),p(crown),.019,m,6);
    rod(p(crown-.022),p(crown+.006),.023,cap,6);
    const label=[cream,white,brass,oak,moss,band][(i+j)%6];
    if(kind===1)rod(p(.078),p(neck-.059),r+.002,label,7);
    else rod(p(.042),p(neck-.021),r+.002,label,7);
    panel(u-r*.47,u+r*.47,y-r-.003,h+.062,h+neck-.041,cap);
  }
  function shelf(a,b,y,z,count,offset) {
    B(a,y-.118,z-.046,b,y+.139,z,oak);
    B(a,y-.129,z-.031,b,y-.114,z-.012,brass);
    // Case, loose bottles, presentation tube and empty picking gap.
    // Each display is set relative to its actual shelf, away from the side reveal.
    const high=z>1.12;
    const run=j===3?(z<1?'CCCT-543T':z<1.5?'13-TT12':'CC342-TT'):
      j===4?(z<1?'T223-0':z<1.26?'C1T3T':z<1.65?'1-T3':'10C34'):
      j===5?'C03-T1':j===2?(z>1.5?'T221-004':'0-CC3T1'):null;
    if(run){
      const span=b-a,units=Array.from(run,q=>q==='C'?1.68:q==='-'?.86:1);
      const pitch=span/units.reduce((a,b)=>a+b);
      let edge=a;
      for(const [k,code]of Array.from(run).entries()){
        const size=pitch*units[k],u=edge+size*.5,h=high?.292:.32,dy=y+.041*Math.sin(k*2.15+offset);
        edge+=size;
        if(code==='-')continue;
        if(code==='T'){
          const rr=Math.min(.063,size*.374);
          rod(v(u,dy,z),v(u,dy,z+h),rr,k%2?cream:moss,8);
          rod(v(u,dy,z+h-.022),v(u,dy,z+h+.011),rr+.004,brass,8);
          panel(u-rr*.423,u+rr*.423,dy-rr-.003,z+.057,z+.165,bronze);
        }else if(code==='C'){
          const r=Math.min(size*.466,.167),h=.178+.038*((k+offset)%3);
          B(u-r,dy-.071,z,u+r,dy+.077,z+h,k%2?redbrick:bronze);
          B(u-r+.004,dy-.079,z+h-.046,u+r-.005,dy+.083,z+h+.007,oak);
          panel(u-r*.717,u+r*.717,dy-.075,z+.034,z+h-.057,cream);
          panel(u-.033,u+.033,dy-.081,z+h-.031,z+h-.016,lead);
        }else bottle(u,dy,z,+code+offset,size);
        if(k===1||k===run.length-1)panel(u-.044,u+.044,y-.131,z-.041,z-.006,white);
      }
      return;
    }
    for(let k=0;k<count;k++){
      const u = a+(b-a)*(k+.5)/count;
      bottle(u,y,z,offset+Math.floor(k/2));
      if(!(k%2)) panel(u-.041,u+.041,y-.131,z-.042,z-.004,white);
    }
  }
  if(deep){
    for (const u of [l+.169,r-.169]) {
      B(u-.032,1.522,.449,u+.032,end,2.144,oak);
      for(const z of [.713,1.158,1.597,2.072])
        B(u-.144,1.512,z-.045,u+.144,end,z,stone);
    }
    for(const h of [.927,1.901,2.381])B(l+.378,2.743,h,r-.38,2.771,h+.02,lamp);
    const stop=j===4?x+.176:r-.394;
    shelf(l+.394,stop,2.608,j===4?1.341:1.524,j===4?5:9,j);
    shelf(l+.394,stop,2.608,j===4?1.786:1.965,j===4?5:9,j+2);
    if(j===4){
      const q=x+.207;
      B(q,1.913,.439,q+.041,2.734,2.137,oak);
      B(q-.714,2.416,.439,q,2.735,.903,oak);
      B(q-.728,2.397,.894,q,2.721,.932,brass);
      shelf(q-.663,q-.047,2.547,.979,3,3);
    }
    B(l+.367,2.764,.453,r-.366,2.822,2.442,lead);
  }
  const c=j===2 ? x-.365 : x;
  if (j===2) {
    B(l+.063,.629,.448,r-.081,1.178,1.041,oak);
    B(l+.042,.571,1.041,r-.039,1.235,1.119,stone);
    B(c-.129,.714,1.119,c+.124,.919,1.146,iron);
    rod(v(c,.82,1.14),v(c,.82,1.37),.033,iron,6);
    B(c-.216,.787,1.279,c+.214,.866,1.576,lead);
    panel(c-.191,c+.192,.779,1.304,1.551,iron);
    shelf(x+.27,r-.119,.921,1.164,7,1);
  } else {
    const a=l+.126+(j===5?.097:0), b=j===4?x+.184:r-.126-(j===5?.382:0);
    const n=j===0?8:j===3?10:7;
    const high=j===0?.816:j===5?1.046:j===4?1.788:1.486;
    B(a,.803,.459,b,.967,high,oak);
    if(j===0){
      B(a,.522,.468,b,.844,.776,oak);
      B(a-.009,.488,.772,b+.009,.897,.826,cream);
      shelf(a+.096,x+.094,.643,.873,6,2);
      for(let k=0;k<3;k++){
        const u=x+.297+k*.384;
        B(u,.491,.826,u+.319,.908,1.163+k*.122,moss);
        panel(u+.032,u+.288,.49,.914,1.029,cream);
      }
    }else if(j===5){
      B(a,.433,.469,x,.84,1.029,oak);
      B(a-.023,.412,1.029,x+.024,.884,1.081,cream);
      shelf(x+.123,b,.601,.741,6,1);
      for(let k=0;k<4;k++){
        const u=a+.114+k*.318;
        B(u,.531,1.081,u+.275,.836,1.364+(k%2)*.261,k===0?redbrick:bronze);
      }
    }else{
      for (const z of [.658,1.09]) shelf(a,b,.579,z,n,j+(z>1?1:0));
      if(j===4) shelf(a,b,.691,1.513,5,0);
    }
    if(j===3) {
      B(a,.411,1.473,b,.935,1.518,oak);
      for(let k=0;k<3;k++) {
        const u=a+.23+k*.29;
        B(u-.126,.469,1.518,u+.126,.775,1.782, k===1?redbrick:bronze);
        B(u-.118,.461,1.681,u+.118,.469,1.704,brass);
      }
    }
  }
  if (j===0||j===4) pendant(x,.566,t,brass);
  else {
    const u=x+span*.177;
    for(const a of [u-.291,u+.291])rod(v(a,.559,2.452),v(a,.559,t),.008,lead,4);
    B(u-.351,.533,2.147,u+.351,.598,2.466,moss);
    B(u-.366,.519,2.119,u+.366,.611,2.154,brass);
    for(const s of [-1,1])rod(v(u+s*.05,.524,2.212),v(u+s*.139,.524,2.383),.009,brass,5);
  }
  panel(l, r, 0.053, t - 0.949, t - 0.877, iron);
}
export function stacked(l, r, z, t, steel) {
  const x = 0.5 * (l + r);
  if (r - l < 1.11) return;
  for (const u of [l + 0.068, r - 0.068]) B(u - 0.057, 0.231, z + 0.009, u + 0.057, 0.404, t - 0.141, cream);
  if (steel) {
    B(l + 0.097, 0.463, z + 0.069, r - 0.099, 0.633, z + 0.384, oak);
    B(l + 0.062, 0.414, z + 0.387, r - 0.064, 0.796, z + 0.464, stone);
    B(x - 0.185, 0.574, z + 0.537, x + 0.184, 0.618, z + 0.849, iron);
  } else {
    for (let j = 0; j < 4; j++)
      panel(l + 0.071, r - 0.071, 0.469, t - 0.212 - j * 0.099, t - 0.153 - j * 0.099, white);
  }
}
