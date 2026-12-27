// Service road behind Woodsworth. North and east legs meet at the
// western end of the Varsity block, where the asphalt crosses the
// concrete strip at the base of the two stair towers.
import { B, M, v, rod, group } from '../../park-east/common.js';
const tar=new M(0x686660,.0213), joint=new M(0x726e66,.0214), pavement=new M(0xb1aaa0,.0214),
  gutter=new M(0x908c84,.0214),rim=new M(0x5e5850,.38),drain=new M(0x393934,.26);
function bands(x,y,u,t,n,m,z=.171){
  B(x,y,.067,u,t,z-.013,joint);
  const dx=(u-x)/n,dy=(t-y)/m;
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)B(x+i*dx+.005,y+j*dy+.006,z-.013,
    x+(i+1)*dx-.005,y+(j+1)*dy-.006,z,pavement);
}
function catchbasin(x,y){
  B(x-.318,y-.371,.121,x+.317,y+.367,.156,drain);
  for(let j=-6;j<=6;j++)B(x-.293,y+j*.053-.012,.155,x+.293,y+j*.053+.013,.172,rim);
  for(const u of [x-.273,x,x+.268])B(u-.018,y-.357,.152,u+.018,y+.36,.174,rim);
}
function lid(x,y){
  const p=z=>v(x,y,z);
  rod(p(.116),p(.161),.415,drain,24);rod(p(.161),p(.168),.372,rim,24);
  for(let j=-5;j<=5;j++) {
    const u=.054*j,l=Math.sqrt(.332**2-u*u);
    B(x+u-.009,y-l,.167,x+u+.009,y+l,.176,drain);
  }
}
export function lanes(){
  group('伍兹沃思学院后巷与南侧装卸道 · Woodsworth service lanes and south loading road');
  B(474.738,465.691,.063,537.991,474.293,.139,tar);
  B(529.951,474.285,.066,538.012,512.413,.142,tar);
  B(529.671,512.408,.067,537.983,558.633,.14,tar);
  B(531.479,558.622,.064,538.031,586.445,.143,tar);
  B(476.557,556.665,.062,531.499,564.359,.141,tar);
  // Existing city sidewalk continues through the Woodsworth hoarding.
  // Leave the access road west of the crane free of any raised edge.
  bands(472.29,474.284,474.822,490.816,2,11,.175);
  bands(472.29,490.816,476.58,493.241,3,2,.174);
  B(472.093,474.294,.041,472.291,493.229,.173,gutter);
  for(let i=0;i<4;i++){
    const y=473.091+.301*i;
    B(472.101,y,.06,474.823,y+.3,.146+i*.007,pavement);
  }
  bands(476.65,562.911,531.624,564.344,38,1);
  bands(476.677,557.154,498.462,558.603,15,1);
  bands(503.454,556.689,529.794,558.603,21,1);
  bands(530.46,474.481,531.867,512.363,1,27);
  bands(529.776,517.206,531.863,556.735,2,29);
  bands(477.349,465.642,524.929,467.476,32,1);
  bands(475.156,473.058,529.996,474.018,40,1);
  bands(476.526,554.883,478.992,557.156,2,2);
  bands(494.088,556.501,498.19,557.164,4,1,.164);
  // A narrow open valley carries runoff along the lane, with jointed
  // concrete gutters outside the lorry track and removable cast lids.
  for(const [a,b] of [[474.337,512.387],[512.433,558.596],[558.642,584.686]]){
    B(537.226,a,.094,538.013,b,.161,gutter);
    for(let u=a+.164;u<b;u+=1.832)B(537.242,u,.157,538.026,u+.021,.165,joint);
  }
  for(const y of [492.781,521.125,544.094,574.113])catchbasin(537.594,y);
  for(const [x,y] of [[498.104,471.588],[534.75,490.173],[534.015,543.121],[501.703,560.856]])lid(x,y);
  // Long steel delivery grating at south end, seen beside the crane.
  B(480.491,467.494,.136,486.52,469.353,.151,drain);
  for(let j=0;j<94;j++)B(480.532+j*.064,467.532,.149,480.564+j*.064,469.31,.158,rim);
  for(const y of [467.504,468.412,469.318])B(480.521,y-.026,.157,486.513,y+.023,.165,drain);
  for(const x of [481.839,483.324,484.84])B(x-.027,467.487,.153,x+.027,469.322,.164,joint);
}
