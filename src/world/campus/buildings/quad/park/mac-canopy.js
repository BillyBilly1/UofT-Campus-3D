// Separate planted roofs of the podium, central hall and high western
// stairhead. Drain covers and lightning conductor jogs are taken from
// Toronto's 2024 spring ortho. The 2025 leaf-on mosaic confirms the
// pale perimeter pavers and the rectangular interrupted edge of the hall.
import { M,B,v,quad,plate,faces,rod,group,segment,metal,aluminium } from '../../park-east/common.js';
const grass=new M(0x6d7948,.0217),sedum=new M(0x667545,.0217),sedge=new M(0x727949,.0217),
  paver=new M(0xd3cfc1,.0214),granite=new M(0xa29f94,.0216),
  sheet=new M(0x9c978e,.0219),groove=new M(0x746a5d,.0219),
  iron=new M(0x454849,.37),sand=new M(0xc0bbb0,.0216),white=new M(0xb9b7aa,.41),
  dark=new M(0x33312c,.48),cool=new M(0x827d6d,.0216),steel=new M(0x797772,.43);
const low=8.721,tall=11.139;
const hall=[
  [1203.811,-62.073],[1221.106,-61.866],[1221.613,-110.224],[1204.148,-110.431],
  [1203.922,-87.223],[1201.803,-87.317],[1201.882,-81.387],[1203.894,-81.412],
];
function head(f,h,side){
  f.ledge(-.019,f.width+.019,h-.297,h+.173,-.239,.033,white);
  f.ledge(-.036,f.width+.033,h+.139,h+.211,-.284,.061,aluminium);
  f.ledge(-.011,f.width+.013,h+.151,h+.163,.061,.081,dark);
  // Cut pavers follow the returns. A second narrow strip separates
  // gravel, raised metal edging and the root barrier of each garden.
  const back=side?.981:1.449;
  f.ledge(-.014,f.width+.017,h-.041,h+.037,-back,-.19,granite);
  const n=Math.max(1,Math.ceil(f.width/.997));
  for(let k=0;k<n;k++) {
    const a=k*f.width/n,b=a+f.width/n;
    f.ledge(a+.006,b-.006,h+.036,h+.057,-back+.048,-.231,paver);
    if(!(k%7))f.ledge(a-.017,a+.019,h+.042,h+.223,-.281,.047,steel);
  }
  f.ledge(0,f.width,h+.023,h+.072,-back-.032,-back+.053,sand);
  f.ledge(0,f.width,h+.063,h+.089,-back-.064,-back+.017,steel);
}
function drainage(pts,h) {
  for(const [x,y] of pts) {
    B(x-.391,y-.388,h-.008,x+.389,y+.383,h+.049,granite);
    B(x-.331,y-.339,h+.042,x+.331,y+.336,h+.088,paver);
    B(x-.201,y-.207,h+.082,x+.202,y+.203,h+.091,iron);
    for(let k=-2;k<=2;k++)B(x-.186,y+k*.071-.015,h+.09,x+.187,y+k*.071+.014,h+.102,white);
  }
}
function conductor(line,h){
  const at=([x,y])=>v(x,y,h+.167);
  for(let i=1;i<line.length;i++){
    const a=at(line[i-1]),b=at(line[i]),u=b.sub(a);
    rod(a,b,.018,sand,5);
    const n=Math.ceil(u.len()/3.978);
    for(let j=0;j<n;j++){
      const {x,y}=a.add(u.scale(j/n));
      B(x-.097,y-.099,h-.025,x+.098,y+.096,h+.134,cool);
      B(x-.064,y-.071,h+.129,x+.059,y+.063,h+.182,steel);
    }
  }
}
function hallCrown(){
  group('麦克唐纳楼中央长厅与西侧楼梯间 · Macdonald central hall and west stairhead');
  plate(hall,tall,sedum);
  faces(hall,(f,i)=>{
    f.ledge(0,f.width,8.071,tall-.22,-.584,.033,granite);
    f.ledge(-.029,f.width+.038,8.414,tall-.337,-.047,.148,sand);
    const n=Math.ceil(f.width/1.311);
    for(let k=1;k<n;k++){
      const x=k*f.width/n;
      f.panel(x-.008,x+.009,8.719,tall-.257,.159,cool);
    }
    f.ledge(-.019,f.width+.023,tall-.519,tall-.258,-.093,.217,white);
    f.ledge(-.017,f.width+.026,tall-.351,tall-.207,-.14,.274,metal);
    f.ledge(-.037,f.width+.04,low-.134,low+.088,.118,1.201,paver);
    f.ledge(-.033,f.width+.031,low+.073,low+.12,.118,.287,iron);
    head(f,tall,true);
  });
  drainage([[1212.222,-68.439],[1212.414,-85.09],[1212.592,-101.987],[1212.751,-107.488]],tall);
  conductor([[1207.085,-63.64],[1207.132,-82.926],[1209.651,-82.916],[1209.671,-86.23],
    [1207.179,-86.222],[1207.361,-108.709]],tall);
  // High white service head, with the screened face looking west.
  B(1196.846,-86.619,low-.084,1200.387,-79.454,11.893,sand);
  B(1196.713,-86.74,11.854,1200.46,-79.321,12.031,steel);
  B(1196.794,-86.663,12.03,1200.382,-79.395,12.114,paver);
  for(let k=0;k<10;k++){
    const y=-86.404+k*.688;
    B(1196.731,y,12.08,1200.431,y+.042,12.142,granite);
  }
  const f=segment([1196.84,-86.566],[1196.849,-79.492]);
  f.ledge(.398,f.width-.409,9.036,11.474,-.084,.046,dark);
  for(let k=0;k<17;k++){
    const h=9.104+k*.139;
    f.ledge(.423,f.width-.432,h,h+.072,.023,.116,white);
  }
  for(let k=0;k<5;k++){
    const x=.401+k*1.563;
    f.ledge(x-.041,x+.042,9.047,11.471,.018,.137,granite);
  }
  for(const x of [1195.22,1195.994,1196.782]) {
    B(x-.223,-70.118,low-.047,x+.222,-69.687,low+.151,white);
    rod(v(x,-69.911,low+.128),v(x,-69.911,low+.728),.119,iron,10);
    rod(v(x,-69.911,low+.719),v(x,-69.911,low+.811),.208,sheet,10,.184);
  }
}
function southAccess(){
  // Small rectangular pale pad and connecting service walk.
  B(1221.961,-118.51,low-.074,1228.901,-113.113,low+.134,paver);
  B(1221.977,-118.39,low+.109,1228.781,-113.212,low+.144,sheet);
  for(let i=0;i<4;i++)B(1222.211+i*1.894,-118.403,low+.139,1222.251+i*1.894,-113.148,low+.179,groove);
  B(1222.484,-117.411,low+.173,1228.43,-114.316,low+.273,sand);
  B(1222.584,-117.314,low+.268,1228.348,-114.411,low+.297,white);
  for(let j=0;j<2;j++){
    const x=1224.05+2.84*j;
    B(x-1.318,-117.28,low+.294,x+1.313,-114.472,low+.358,paver);
    B(x-.261,-117.317,low+.321,x+.26,-117.236,low+.441,iron);
  }
  B(1221.868,-113.149,low-.038,1223.342,-104.042,low+.111,paver);
}
export function livingRoofs(){
  const a=[1177.071,-51.673],b=[1221.107,-51.122],c=[1221.398,-68.196],
    d=[1257.514,-67.917],e=[1257.831,-103.287],f=[1221.603,-103.753],
    g=[1203.97,-105.562],k=[1199.29,-142.824],l=[1291.764,-141.411],
    m=[1291.621,-129.681],q=[1270.608,-130.158],r=[1270.061,-98.034],
    s=[1269.57,-74.766],t=[1269.274,-31.979],u=[1245.458,-32.279],w=[1245.679,-50.764];
  const west=[[1177.286,-105.876],a,b,c,f,[1221.528,-105.712],g];
  const north=[b,w,u,t,[1269.451,-67.801],d,c];
  const south=[k,[1198.63,-105.588],g,[1221.528,-105.712],f,e,[1270.312,-103.193],q,m,l];
  const east=[d,[1269.45,-67.799],s,r,[1270.312,-103.193],e];
  for(const [plan,material] of [[west,sedum],[north,sedge],[south,grass],[east,grass]]){
    plate(plan,low,material);
    plate(plan,low-.238,groove,true);
    plate(plan,.219,granite);
  }
  for(const [p,v] of [[west,[0,1,6]],[north,[0,1,2,3]],[south,[0,6,7,8,9]],[east,[1,2,3]]])
    faces(p,(f,i)=>{if(v.includes(i))head(f,low,true);});
  // Around the quadrangle the planted border turns outwards.
  faces([f,e,d,c],edge=>head(edge,low,false));
  drainage([[1184.836,-60.132],[1184.973,-74.233],[1185.098,-88.304],[1185.26,-102.357],
    [1198.733,-60.372],[1198.882,-74.307],[1199.121,-88.592],[1199.384,-102.696],
    [1237.045,-64.867],[1254.464,-64.538],[1263.446,-52.249],[1253.279,-42.574],[1262.196,-42.422],
    [1264.343,-82.499],[1264.429,-95.244],[1211.05,-125.702],[1211.021,-137.191],
    [1238.922,-119.889],[1239.186,-136.951],[1255.242,-119.764],[1255.318,-136.63],[1281.09,-136.211]],low);
  conductor([[1222.687,-60.947],[1237.714,-60.663],[1237.672,-57.911],[1241.009,-57.853],
    [1241.043,-60.576],[1261.169,-60.298],[1261.213,-66.86],[1264.393,-66.807],
    [1264.451,-70.412],[1261.223,-70.394],[1261.603,-96.137],[1264.928,-96.123],
    [1265.014,-99.362],[1261.692,-99.395],[1261.767,-111.184],[1241.376,-111.532],
    [1241.462,-114.671],[1238.389,-114.691],[1238.343,-111.579],[1221.77,-111.736]],low);
  southAccess();
  hallCrown();
}
