// Vertical imagery 2024 and 2025. The paired sinuous roof rails run
// around all four corners. East of the central penthouse is a second
// long paired row of condensers, distinct from the two large cooling fans.
import { B,M,v,faces,pole,rod } from '../../park-east/common.js';
import { dark,aluminium,fixture } from './bay-office.js';
import { fanWheel } from './manufactured.js';
import { wellesley56 as q } from '../../../../../simulation/campus/quad-wellesley.js';
const W=q.width,D=q.depth,deck=67.203,plant=73.302;
const gravel=new M(0xa79d90,.0219),galvanized=new M(0xb6b7b4,.48),
  grille=new M(0x6e726f,.38),screen=new M(0x787570,.0214),
  rail=new M(0x504c48,.42),light=new M(0xd8d6ce,.32),pipe=new M(0xa4a5a5,.41);
const fans=[[14.608,40.647],[14.624,43.059]];
function condenserFine(fine){
  B(-.34,-.376,.004,.357,.375,.562,grille);
  B(-.372,-.382,.562,.368,.382,.638,pipe);
  pole(0,0,.637,.672,.312,dark,fine?12:6);
  if(!fine)return;
  for(const x of [-.292,.263]){
    B(x-.026,-.382,.041,x+.031,.385,.572,galvanized);
    B(x-.068,-.442,.001,x+.063,.438,.078,galvanized);
  }
  for(let i=-3;i<=3;i++){
    B(i*.069-.012,-.247,.669,i*.069+.011,.242,.687,aluminium);
    B(-.248,i*.066-.013,.686,.227,i*.066+.014,.704,aluminium);
  }
  for(let i=0;i<7;i++)B(-.323,-.384,.094+i*.064,.332,-.366,.113+i*.064,screen);
}
const stations=[...Array.from({length:13},(_,i)=>[23.475,32.043+i*1.043]),
  ...Array.from({length:13},(_,i)=>[25.713,32.048+i*1.042]),[24.584,32.049],[24.582,44.558]];
export function plant56Orders(){
  for(const [x,y] of fans)fixture(fanWheel,x,y,75.167,0,1.057,.953,99);
  for(const [x,y] of stations)fixture(condenserFine,x,y,deck+.137,0,1,1,86);
}
function tracker(margin,r,h){
  const corners=[
    [W-margin-r,margin+r,-Math.PI*.5],[W-margin-r,D-margin-r,0],
    [margin+r,D-margin-r,Math.PI*.5],[margin+r,margin+r,Math.PI],
  ];
  const at=(i,j)=>{const [u,w,a]=corners[i],t=a+j*Math.PI/18;return v(u+r*Math.cos(t),w+r*Math.sin(t),h);};
  for(let i=0;i<4;i++){
    const p=at(i,9),e=at((i+1)%4,0);
    for(let j=0;j<9;j++)rod(at(i,j),at(i,j+1),.041,rail,5);
    rod(p,e,.045,rail,5);
    const n=i%2?9:17;
    for(let j=0;j<=n;j++){
      const k=p.add(e.sub(p).scale(j/n));
      pole(k.x,k.y,deck-.029,h,.092,grille,5,.046);
      B(k.x-.153,k.y-.113,deck-.019,k.x+.149,k.y+.117,deck+.034,screen);
    }
  }
}
function plenum(x,y,w,d,z,h){
  B(x,y,z,x+w,y+d,h,grille);
  B(x-.051,y-.053,h-.081,x+w+.049,y+d+.054,h+.039,pipe);
  for(const s of [y,y+d])for(let i=0;i<8;i++){
    const b=z+.094+(h-z-.226)*i/8;
    B(x+.049,s-.038,b,x+w-.054,s+.035,b+.045,galvanized);
  }
  for(const s of [x,x+w])B(s-.052,y-.037,z+.046,s+.052,y+d+.037,h,screen);
}
function run(coords,r,m=pipe){
  for(let i=1;i<coords.length;i++)rod(v(...coords[i-1]),v(...coords[i]),r,m,7);
}
function machinery(){
  const west=10.376,east=19.079,south=5.997,north=44.963;
  const p=[[west,south],[west,north],[east,north],[east,south]];
  B(west,south,deck-.067,east,north,plant,screen);
  faces(p,f=>{
    const n=Math.round(f.width/2.647);
    f.ledge(0,f.width,deck,deck+.512,.016,.131,dark);
    f.ledge(0,f.width,plant-.383,plant+.027,-.069,.166,aluminium);
    for(let j=0;j<n;j++){
      const a=f.width*j/n,b=f.width*(j+1)/n;
      f.ledge(a,b,deck+.517,plant-.371,.002,.063,grille);
      f.ledge(a-.034,a+.032,deck+.419,plant-.31,.038,.132,pipe);
      for(let k=0;k<19;k++){
        const z=deck+.561+k*.248;
        f.ledge(a+.047,b-.057,z,z+.098,.056,.11,screen);
        f.panel(a+.048,b-.055,z+.087,z+.114,.121,galvanized);
      }
    }
  });
  B(west+.167,south+.153,plant-.03,east-.178,north-.122,plant+.03,gravel);
  for(let k=0;k<10;k++){
    const y=6.231+k*3.903;
    B(west+.048,y-.018,plant+.021,east-.06,y+.014,plant+.042,screen);
  }
  B(11.108,38.792,plant,18.64,44.509,73.829,rail);
  plenum(11.893,39.129,5.769,5.175,73.801,75.102);
  B(11.827,39.063,75.101,17.751,44.421,75.166,pipe);
  for(const s of [11.865,17.649]){
    B(s-.236,39.335,75.128,s+.097,44.177,75.421,grille);
    for(const y of [39.1,41.835,44.18])pole(s,y,75.134,75.808,.078,galvanized,6);
    rod(v(s,39.067,75.761),v(s,44.213,75.761),.042,pipe,6);
  }
  for(const y of [39.12,41.835,44.16])B(11.844,y-.042,75.162,17.668,y+.041,75.249,aluminium);
  // Twin bright pipes come around the east wall at the south corner.
  for(const s of [0,.388]){
    run([[19.282+s,34.68,69.619],[19.282+s,34.68,72.967],[19.239+s,34.72,73.45],
      [18.783+s,34.934+s,73.681],[12.413+s,34.934+s,73.681],
      [10.72+s,37.004+s,73.646],[10.72+s,42.566,73.646],[11.86,42.566,73.646]],.095,light);
    run([[12.617+s,34.941,73.677],[12.617+s,10.215+s,73.676],
      [17.674,10.215+s,73.671],[18.467+s,9.697+s,73.677],
      [18.467+s,6.838,73.677],[18.467+s,6.141,73.485],[18.467+s,5.825,72.693],
      [18.467+s,5.825,69.228]],.079,pipe);
    run([[11.567+s,21.278,73.565],[11.567+s,6.721,73.565],[11.783+s,6.184,73.566],
      [14.628+s,6.184,73.566],[14.628+s,7.389,73.567]],.061,light);
  }
  for(const y of [7.24,14.626,25.784,33.118,39.233]){
    B(10.633,y-.236,plant+.014,11.739,y+.229,plant+.489,grille);
    B(10.595,y-.277,plant+.469,11.786,y+.266,plant+.526,galvanized);
  }
  plenum(16.287,6.242,1.309,1.412,plant+.024,74.102);
  for(const x of [10.784,18.344])for(const y of [7.308,44.268]){
    pole(x,y,plant-.019,74.711,.061,pipe,6);
    pole(x,y,74.653,74.89,.106,aluminium,6);
  }
}
export function officeRoof(){
  B(.067,.071,66.613,W-.063,D-.063,deck,gravel);
  for(let j=0;j<10;j++)B(2.794+j*2.566,.271,deck-.026,2.821+j*2.566,D-.272,deck+.009,screen);
  tracker(.652,2.553,deck+.222);
  tracker(2.413,1.703,deck+.231);
  machinery();
  for(const x of [23.465,25.718]){
    B(x-.469,31.619,deck-.014,x+.477,45.081,deck+.139,rail);
    for(const s of [-1,1])B(x+s*.418-.038,31.531,deck+.132,x+s*.418+.034,45.117,deck+.184,pipe);
  }
  B(23.889,31.612,deck-.015,25.249,32.489,deck+.139,rail);
  B(23.904,44.109,deck-.015,25.234,45.005,deck+.139,rail);
  for(const [x,y] of stations)run([[x-.238,y-.169,deck+.535],[x-.482,y-.169,deck+.489],[x-.482,y-.168,deck+.181]],.021);
  B(22.296,46.072,deck-.002,26.785,48.171,deck+.256,grille);
  for(let j=0;j<16;j++)B(22.369,46.105+j*.122,deck+.237,26.684,46.159+j*.122,deck+.301,pipe);
  plenum(4.674,9.381,5.293,1.807,deck,68.978);
  plenum(19.182,32.654,2.159,2.186,deck,69.087);
  plenum(19.172,35.866,1.873,1.733,deck,69.168);
  plenum(5.278,25.723,1.226,1.008,deck,68.448);
  for(const [x,y] of [[6.661,25.388],[6.982,26.488],[4.118,29.517],[4.195,32.503],[6.249,34.318],[11.692,3.756]]){
    pole(x,y,deck-.049,deck+.577,.212,grille,7);
    pole(x,y,deck+.512,deck+.693,.347,pipe,8);
  }
  run([[5.891,26.101,deck+.51],[5.851,28.657,deck+.508],[4.126,29.517,deck+.518],[4.195,32.503,deck+.514],[6.245,34.323,deck+.515]],.143,pipe);
  run([[19.44,33.392,deck+.228],[21.024,33.392,deck+.23],[21.024,26.894,deck+.229],[19.079,26.896,deck+.231]],.206,galvanized);
}
