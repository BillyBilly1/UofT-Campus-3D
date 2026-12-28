// The southern deck follows the splay of Bay. The 2025 photograph
// identifies the lap pool's four straight sides, the small circular basin,
// tree crowns, and the sweeping ribbons in the concrete below the trees.
import { M,B,v,Z,rod,quad,plate,segment,faces,metal,aluminium,zinc,ash,lamp } from '../../park-east/common.js';
import { fit } from './manufactured.js';
const bed=new M(0x58473c,.0217),stone=new M(0xa49a8d,.0214),joint=new M(0xb9afa0,.0214),
  paving=new M(0xd5ccbf,.0214),cream=new M(0xeee5d2,.0214),
  coping=new M(0x8f918d,.0214),shell=new M(0x86bec4,.38),
  dark=new M(0x435f65,.35),water=new M(0x68b6c0,-11.5),
  guard=new M(0x99b6ba,-7),pipe=new M(0x296387,.39),
  seat=new M(0xada390,.0218),stripe=new M(0xe5dfce,.0218);
const z=11.029;
export const trees=[
  [1312.981,-296.491,1.932,.412],[1317.371,-300.014,2.086,.428],
  [1324.418,-296.686,2.074,.488],
  [1324.673,-290.401,2.213,.549],[1325.684,-285.648,2.427,.606],
  [1323.906,-280.432,2.409,.595],[1329.411,-281.262,1.884,.418],[1327.351,-276.47,2.273,.492],
];
function chaise(fine) {
  B(-.353,-.974,.231,.353,.297,.307,seat);
  const at=(x,y,h)=>v(x,y,h);
  quad(at(-.346,.302,.307),at(.346,.302,.307),at(.346,.974,.829),at(-.346,.974,.829),seat);
  for(const x of [-.34,.34]){
    rod(at(x,-.949,.26),at(x,.331,.26),.029,zinc,5);
    rod(at(x,.32,.272),at(x,.978,.821),.029,zinc,5);
    for(const y of [-.718,.373])rod(at(x,y,.009),at(x,y,.267),.031,zinc,5);
    if(fine){
      rod(at(x,.582,.32),at(x,.281,.023),.025,zinc,5);
      rod(at(x,.491,.329),at(x,-.134,.536),.021,aluminium,5);
    }
  }
  if(fine)for(let j=0;j<13;j++){
    const y=-.938+j*.093;
    B(-.332,y,.303,.334,y+.014,.318,stripe);
  }
}
function well(fine) {
  const loop=[[1.502,.021],[1.908,.057],[2.113,.25],[2.119,.409],[2.056,.527],[1.926,.614],[1.521,.637],[1.461,.573],[1.441,.446]];
  const n=fine?20:10,at=(r,h,j)=>v(r*Math.cos(j*2*Math.PI/n),r*Math.sin(j*2*Math.PI/n),h);
  for(let j=0;j<n;j++)for(let i=1;i<loop.length;i++) {
    const a=loop[i-1],b=loop[i];
    quad(at(...a,j),at(...a,j+1),at(...b,j+1),at(...b,j),i===6?paving:stone);
  }
  rod(v(0,0,.148),v(0,0,.475),1.473,bed,n);
  if(fine)for(let i=0;i<16;i++){
    const p=at(1.989,.58,i*n/16);
    rod(p,p.add(Z.scale(.013)),.027,coping,5);
  }
}
export function rooftopOrders() {
  for(const [x,y,r] of trees)fit(well,v(x,y,z),0,r/2.12,1,53);
  for(const [x,y,h] of [[1310.285,-294.384,1.147],[1316.843,-296.603,-.092],
    [1320.962,-293.948,.336],[1321.67,-289.49,-.345],[1321.845,-285.741,.242],[1310.465,-286.454,.097],
    [1328.401,-290.006,.078],[1330.136,-284.457,.21]])
    fit(chaise,v(x,y,z+.014),h,1,1,43);
}
function basin() {
  const x=1313.568,u=1319.019,y=-290.882,t=-279.132;
  B(x-.235,y-.249,z-.061,u+.226,t+.228,z+.053,coping);
  B(x-.036,y-.014,z+.049,u+.015,t+.016,z+.071,shell);
  for(let i=0;i<4;i++){
    const a=t-.904+i*.232;
    B(x+.043,a,z+.061,u-.051,a+.224,z+.082,paving);
    B(x+.049,a,z+.076,u-.055,a+.028,z+.086,dark);
  }
  for(const a of [x+1.362,u-1.35])for(const b of [y+1.664,t-2.846]){
    B(a-.115,b-.109,z+.066,a+.106,b+.111,z+.081,coping);
    B(a-.076,b-.076,z+.078,a+.076,b+.081,z+.084,dark);
  }
  plate([[x,y],[x,t],[u,t],[u,y]],z+.098,water);
  for(const [l,r,h,cap] of [[x-.257,x-.02,y, t],[u+.023,u+.241,y,t],[x-.238,u+.224,t,t+.241],[x-.234,u+.228,y-.249,y]]) {
    B(l,h,z+.067,r,cap,z+.129,coping);
    const along=r-l>1;
    for(let i=0;i<(along?8:18);i++){
      const a=along?l+(r-l)*i/8:l,b=along?h:h+(cap-h)*i/18;
      B(a,b,z+.129,along?a+.015:r,along?cap:b+.018,z+.141,stone);
    }
  }
  // Stainless handrails turn over the coping and dip under the waterline.
  for(const s of [1,-1])for(const x0 of [0,.721]){
    const u=s===1?1318.043-x0:1316.287-x0,a=s===1?t:y;
    const points=[[.392,.128],[.392,.784],[.329,.894],[.217,.943],[.102,.925],[-.999,.535],[-1.07,.433],[-1.07,.072]];
    const at=p=>v(u,a+s*p[0],z+p[1]);
    for(let i=1;i<points.length;i++)rod(at(points[i-1]),at(points[i]),.032,aluminium,7);
    rod(at([.392,.117]),at([.392,.167]),.083,zinc,8);
  }
  const tub=v(1310.396,-281.108,z+.009);
  rod(tub,tub.add(Z.scale(.413)),1.297,coping,22);
  rod(tub.add(Z.scale(.41)),tub.add(Z.scale(.49)),1.281,paving,22);
  rod(tub.add(Z.scale(.481)),tub.add(Z.scale(.503)),1.027,shell,22);
  rod(tub.add(Z.scale(.508)),tub.add(Z.scale(.514)),1.023,water,22);
  // The coiled hose sits at the west fence in the listing photograph.
  for(const [i,r] of [[0,.377],[1,.329],[2,.281]]){
    const p=k=>v(1308.885+r*Math.cos(Math.PI*k/7),-289.953+r*Math.sin(Math.PI*k/7),z+.038+i*.026);
    for(let j=0;j<14;j++)rod(p(j),p(j+1),.024,pipe,5);
  }
}
function lampPost(x,y,d) {
  const p=v(x,y,z+.03);
  rod(p,p.add(Z.scale(2.749)),.079,aluminium,6);
  const q=p.add(v(Math.cos(d)*.206,Math.sin(d)*.206,2.734));
  rod(p.add(Z.scale(2.714)),q,.062,zinc,6);
  rod(q,q.add(Z.scale(.083)),.23,aluminium,9);
  rod(q.add(Z.scale(-.038)),q,.195,lamp,9);
}
function fence(f) {
  const w=f.width,n=Math.ceil(w/1.519);
  f.ledge(-.025,w+.027,z-.208,z+.092,-.489,.022,stone);
  f.panel(0,w,z+.092,z+1.181,-.304,guard);
  f.ledge(-.019,w+.014,z+1.143,z+1.211,-.353,-.263,metal);
  f.ledge(0,w,z+.223,z+.256,-.351,-.27,zinc);
  for(let j=0;j<=n;j++){
    const u=w*j/n;
    f.ledge(u-.028,u+.028,z+.043,z+1.203,-.359,-.245,metal);
  }
}
function ribbon(points,width) {
  let old;
  for(let i=0;i<points.length-1;i++){
    const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(points.length-1,i+2)];
    for(let j=0;j<=8;j++) {
      if(i&&j===0)continue;
      const t=j/8,at=(k,u)=>.5*(2*b[k]+(c[k]-a[k])*u+
        (2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u*u*u);
      const x=at(0,t),y=at(1,t);
      const ang=Math.atan2(at(1,t+.01)-at(1,t-.01),at(0,t+.01)-at(0,t-.01));
      const cur=[v(x-width*Math.sin(ang),y+width*Math.cos(ang),z+.021),
        v(x+width*Math.sin(ang),y-width*Math.cos(ang),z+.021)];
      if(old)quad(...old,cur[1],cur[0],cream);
      old=cur;
    }
  }
}
export function poolDeck(p) {
  const deck=[p[0],p[1],p[2],[1307.871,-278.643],[1307.9,-279.86],[1329.64,-269.36],
    [1330.617,-269.313],[1334.069,-270.616],p[13],p[14],p[15],p[16]];
  plate(deck,z,paving);
  for(const i of [0,1,13,14,15,16])fence(segment(p[i],p[(i+1)%p.length]));
  fence(segment([1334.074,-270.613],p[13]));
  for(let j=0;j<16;j++){
    const x=1308.566+j*1.537,t=-279.17+(x-1308.566)*.478;
    const y=x<1323.97?-305.417:x<1328.63?-305.42+(x-1324.03)*.908:-301.366+(x-1328.68)*3.668;
    B(x,y,z-.016,x+.015,t,z+.009,joint);
  }
  ribbon([[1304.489,-303.65],[1307,-301.861],[1310.223,-302.529],[1313.331,-303.886],
    [1316.561,-301.659],[1319.988,-300.488],[1323.705,-302.032],[1326.341,-301.686]],.318);
  ribbon([[1308.401,-295.381],[1312.331,-294.239],[1315.492,-295.226],[1319.007,-293.717],
    [1321.619,-291.991],[1321.117,-287.981],[1323.217,-285.09],[1324.117,-281.327],[1327.12,-279.631],[1328.993,-275.036]],.353);
  ribbon([[1312.822,-293.958],[1310.871,-291.623],[1311.776,-289.668],[1312.158,-287.016],
    [1309.869,-284.642],[1309.888,-282.075]],.283);
  basin();
  for(const [x,y,h] of [[1310.184,-291.909,0],[1316.633,-294.058,1.57],[1321.732,-292.073,2.7],
    [1321.783,-283.307,3.26],[1310.294,-284.714,.137]])
    lampPost(x,y,h);
}
