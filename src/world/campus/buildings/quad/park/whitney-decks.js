import { M,B,v,quad,plate,faces,rectangle,segment,rod,group } from '../../park-east/common.js';
import { cap,lead,shell,pilaster,bed,soot,band } from './whitney-stone.js';
const deck=new M(0xbdb6ab,.0219),newRoof=new M(0xd2cfc7,.0219),patch=new M(0xcdc9be,.0219),
  join=new M(0xaba698,.0219),black=new M(0x484644,.42),gray=new M(0x8a857b,.39),
  facing=new M(0xb2b2ab,.51),grate=new M(0x616463,.51);
export function roof(x,y,u,t,h,returnWing=false){
  plate(rectangle(x,y,u,t),h,deck);
  for(let a=x+1.164;a<u-.102;a+=1.221)
    B(a,y+.011,h-.006,a+.022,t-.014,h+.006,join);
  if(!returnWing){
    for(const b of [y+2.693,t-2.592])
      B(x+.031,b-.018,h-.006,u-.027,b+.022,h+.007,join);
  }
}
function box(x,y,u,t,z,h,material=bed,cover=newRoof) {
  B(x,y,z,u,t,h,material);
  B(x-.069,y-.073,h-.147,u+.072,t+.063,h+.117,lead);
  B(x+.074,y+.071,h+.102,u-.082,t-.074,h+.142,cover);
  for(let i=x+1.081;i<u-.081;i+=1.068)B(i,y+.112,h+.132,i+.018,t-.108,h+.15,join);
}
function flue(x,y,z,h){
  B(x-.322,y-.269,z,x+.319,y+.279,h-.098,gray);
  B(x-.246,y-.109,h-.112,x+.245,y+.112,h+.031,black);
  B(x-.41,y-.38,h+.017,x+.41,y+.378,h+.104,facing);
}
function grill(x,y,u,t,z){
  B(x,y,z,u,t,z+.24,gray);
  B(x+.046,y+.047,z+.23,u-.055,t-.053,z+.273,black);
  for(let j=y+.103;j<t-.124;j+=.113)
    B(x+.091,j,z+.273,u-.082,j+.048,z+.324,facing);
}
export function atticRoof(x,y,u,t,h,top) {
  const pad=.193;
  box(x+pad,y+1.118,u-pad,t-1.119,h-.037,top-.214,pilaster,patch);
  box(x+.168,(y+t)/2-2.582,u-.175,(y+t)/2+2.581,top-.094,top+.422,bed,deck);
  for(const b of [y+1.128,t-1.127]){
    B(x+.22,b-.106,top-.19,u-.238,b+.089,top+.321,shell);
    B(x+.193,b-.146,top+.293,u-.177,b+.139,top+.391,lead);
  }
}
function machinery(x,y,u,t,z,h,orientation=1) {
  box(x,y,u,t,z,h,pilaster,newRoof);
  faces(rectangle(x,y,u,t),(f,i)=>{
    const g=f.width;
    for(let j=z+.48;j<h-.224;j+=.511)f.panel(.012,g-.014,j,j+.017,.006,soot);
    f.ledge(-.046,g+.049,h-.392,h-.171,-.082,.112,cap);
    if(i===orientation){
      f.ledge(.481,g-.485,z+.479,h-.695,-.084,.104,black);
      for(let r=z+.568;r<h-.662;r+=.156)f.ledge(.529,g-.582,r,r+.076,.089,.199,grate);
      for(let j=1.473;j<g-.712;j+=1.036)f.ledge(j-.045,j+.042,z+.474,h-.693,.062,.223,gray);
    }else if((i+1)%4===orientation){
      f.ledge(g*.511-.469,g*.511+.468,z+.12,z+2.498,-.033,.051,gray);
      f.panel(g*.511-.391,g*.511+.39,z+.199,z+2.409,.058,grate);
      f.ledge(g*.511-.343,g*.511-.181,z+1.14,z+1.209,.063,.101,facing);
    }
  });
}
// Long roof walk west of the raised mechanical plant. The southernmost
// extension receives the cover of the glazed bridge at ground level.
export function plant(){
  group('惠特尼楼平屋面与高设备层 · Whitney mechanical stairs and asphalt returns');
  machinery(1103.544,-42.661,1110.697,-28.596,27.419,32.904,0);
  grill(1104.612,-37.967,1109.478,-34.331,33.036);
  machinery(1111.912,-51.844,1116.261,-44.112,27.523,34.518,2);
  box(1103.695,-59.469,1111.878,-44.393,27.556,31.811,shell);
  box(1111.776,-64.271,1116.388,-52.458,27.187,30.696,pilaster);
  const x=1114.71,y=-61.736;
  rod(v(x,y,30.82),v(x,y,31.211),1.327,lead,14);
  rod(v(x,y,31.211),v(x,y,31.383),1.202,black,14);
  for(let j=-5;j<=5;j++){
    const r=Math.sqrt(1.381-j*j*.04);
    rod(v(x+.2*j,y-r,31.408),v(x+.2*j,y+r,31.408),.031,facing,6);
  }
  machinery(1104.286,-86.776,1112.097,-68.621,27.232,32.748,0);
  box(1112.031,-86.643,1121.823,-81.132,27.231,32.537,pilaster);
  box(1103.681,-78.362,1111.553,-75.126,32.89,32.926,gray);
  B(1100.927,-88.662,27.52,1104.216,-26.332,28.029,deck);
  for(let j=0;j<19;j++){
    const t=-29.911-j*3.051;
    B(1101.37,t-.613,28.023,1102.346,t+.538,28.346,gray);
    B(1101.439,t-.541,28.331,1102.283,t+.471,28.385,patch);
  }
  for(const x of [1119.416,1131.952])grill(x,-52.084,x+2.116,-50.227,27.811);
  box(1118.61,-121.825,1132.287,-114.854,27.174,31.749,bed,grate);
  box(1123.25,-121.076,1127.317,-116.79,31.864,32.357,pilaster,deck);
  flue(1126.641,-117.283,32.481,32.926);
  for(const x of [1119.161,1120.62,1122.087,1128.411,1129.813,1131.222])
    for(const y of [-120.658,-117.331])flue(x,y,31.88,32.227);
  box(1076.476,-55.538,1081.415,-48.587,29.546,32.63,pilaster,deck);
  grill(1077.318,-53.984,1080.517,-50.209,32.774);
  box(1134.82,-54.832,1139.411,-48.573,29.342,32.911,pilaster,deck);
  for(const y of [-54.346,-52.247,-50.116])flue(1136.791,y,33.027,33.434);
  // Pale replacement runs visible on the 2024 vertical. These join
  // the walk to the north roof edge and the stacks at the south end.
  for(const [x,y,u,t,z] of [[1081.567,-24.699,1102.066,-23.588,27.679],
    [1115.112,-24.417,1134.241,-23.253,27.679],[1114.963,-23.31,1116.174,-18.343,27.679],
    [1083.335,-124.693,1107.971,-123.346,27.138],[1097.912,-115.271,1118.577,-113.636,27.138]]){
    B(x,y,z-.012,u,t,z+.019,patch);
  }
  for(const [x,y,z] of [[1107.463,-19.123,27.683],[1107.72,-23.225,27.685],[1091.693,-79.966,27.232],
    [1095.337,-85.335,27.232],[1123.811,-48.231,27.549]])flue(x,y,z,z+.719);
}
