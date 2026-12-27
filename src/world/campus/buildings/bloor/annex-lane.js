// Brunswick to the rear of Tranzac. Measured from the 2024 city ortho.
// The covered route through no. 296 opens on the north side of the lane.
import {M,B,v,rod,quad,tri,lead,zinc,ash,place,Y,lamp} from '../charles/parts.js';
import {southParked} from '../assets.js';
import {block} from '../../../../engine/geometry/context.js';

const asphalt=new M(0x757171,.0213), tar=new M(0x5b5959,.0213),
  faded=new M(0x827e79,.0213), line=new M(0xe3dfcf,.0219),
  blue=new M(0x487ba4,.0219),soil=new M(0x564537,.0214),green=new M(0x747944,.0212),
  cement=new M(0xb7afa3,.0214), iron=new M(0x3a3c40,.36);
function grate(x,y){
  B(x-.44,y-.32,.144,x+.44,y+.32,.18,iron);
  for(let j=-5;j<=5;j++)B(x+j*.071-.016,y-.294,.178,x+j*.071+.019,y+.294,.188,zinc);
  for(const u of [-.156,.156])B(x-.411,y+u,.18,x+.411,y+u+.048,.19,lead);
}
function accessible(){
  for(let j=0;j<8;j++){
    const y=570.642+j*.612;
    rod(v(-227.045,y,.171),v(-225.704,y+.617,.171),.038,line,4);
  }
  B(-224.973,574.133,.153,-223.472,575.671,.177,blue);
  const p=(a,b)=>v(-224.33+a,574.84+b,.19);
  rod(p(0,.435),p(0,.435).add(v(0,0,.021)),.118,line,9);
  const path=[p(-.01,.27),p(.026,-.067),p(.39,-.067),p(.55,-.451),p(.641,-.421)];
  for(let i=1;i<path.length;i++)rod(path[i-1],path[i],.047,line,5);
  rod(p(0,.104),p(.272,.104),.044,line,5);
  const arc=i=>p(-.059+.333*Math.cos(i),-.193+.333*Math.sin(i));
  for(let i=0;i<13;i++)rod(arc(1.967+i*.31),arc(2.277+i*.31),.046,line,5);
  rod(v(-225.81,570.091,.158),v(-225.81,570.091,2.203),.036,zinc,7);
  B(-225.995,570.064,1.689,-225.625,570.105,2.285,line);
  B(-225.932,570.101,1.927,-225.686,570.117,2.21,blue);
}
const washed=new M(0xab9f8e,.0214), tile=new M(0x8b4938,.0213), brick=new M(0x8b493c,.0215),
  cedar=new M(0x916e56,.0218),cedarDark=new M(0x725040,.0218),door=new M(0x8b8782,.0219);
function fence(a,b){
  const size=b.sub(a).len(),n=Math.ceil(size/.164);
  place(a,b.sub(a).unit(),()=>{
    for(const h of [.327,1.382])B(0,-.052,h,size,.05,h+.077,cedarDark);
    const count=Math.ceil(size/2.25);
    for(let i=0;i<=count;i++){
      const x=i*size/count;
      B(x-.069,-.057,.077,x+.07,.072,1.706,cedarDark);
      B(x-.083,-.079,1.689,x+.085,.085,1.736,iron);
    }
    for(let i=0;i<n;i++)B(i*size/n,-.088,.222,(i+.928)*size/n,-.039,1.619+.019*Math.sin(i*3.57),i%5?cedar:cedarDark);
  });
}
function shutter(x,w,h,trim){
  const a=x-w*.5,b=x+w*.5;
  B(a,-.041,.151,b,.053,h,iron);
  for(const q of [a,b])B(q-.084,-.109,.144,q+.088,.034,h+.087,zinc);
  for(let i=0;i<5;i++){
    const y=.165+(h-.169)*i/5;
    B(a+.046,-.067,y,b-.052,-.029,y+(h-.196)/5,trim);
    for(let j=0;j<4;j++){
      const l=a+.107+(w-.136)*j/4;
      B(l,-.082,y+.044,l+w/4-.162,-.056,y+.326,i===3?iron:trim);
      if(i===3)B(l+.03,-.091,y+.068,l+w/4-.19,-.068,y+.306,asphalt);
    }
  }
  B(a-.131,-.121,h,b+.131,.023,h+.158,zinc);
  B(x-.11,-.124,1.109,x+.104,-.089,1.168,iron);
  B(x-.19,-.161,h+.234,x+.19,-.019,h+.346,iron);
  B(x-.134,-.153,h+.209,x+.124,-.069,h+.237,lamp);
}
// Two small outbuildings abutting the parking apron. The city image gives
// the roof outlines and colours. Doors and internal lot fences are estimates.
function garages(){
  B(-254.348,563.618,.03,-236.482,576.124,.141,green);
  B(-251.706,571.118,.13,-245.473,572.138,.159,washed);
  B(-250.847,568.479,.127,-244.572,569.604,.157,cement);
  fence(v(-245.611,575.736),v(-252.915,575.736));
  fence(v(-245.61,570.098),v(-252.775,570.098));
  fence(v(-245.611,569.955),v(-245.611,568.886));
  fence(v(-244.577,563.706),v(-253.932,563.706));
  B(-245.633,570.038,.138,-236.55,575.561,3.074,washed);
  block(-245.633,570.038,-236.55,575.561);
  B(-245.794,569.921,3.021,-236.363,575.681,3.188,iron);
  B(-245.717,570.009,3.184,-236.451,575.611,3.233,tar);
  for(const y of [570.026,575.553])B(-245.684,y-.052,3.2,-236.404,y+.051,3.291,zinc);
  for(const x of [-242.826,-240.81]){
    B(x-.491,571.702,3.21,x+.476,572.333,3.407,zinc);
    B(x-.432,571.753,3.369,x+.411,572.278,3.429,blue);
    rod(v(x,574.572,3.187),v(x,574.572,3.683),.147,ash,8);
    rod(v(x,574.572,3.636),v(x,574.572,3.758),.22,zinc,8,.118);
  }
  place(v(-236.55,570.038),Y,()=>{
    shutter(1.463,2.281,2.342,door);shutter(4.066,2.224,2.342,cement);
  });
  for(let j=0;j<4;j++){
    const x=-244.677+j*1.855;
    B(x,575.55,1.983,x+1.303,575.595,2.659,iron);
    for(let i=0;i<3;i++)B(x+.045+i*.418,575.593,2.024,x+.427+i*.418,575.611,2.61,asphalt);
    B(x-.046,575.525,1.93,x+1.349,575.69,2.006,zinc);
  }
  for(const x of [-245.453,-236.891])rod(v(x,575.657,.17),v(x,575.657,3.12),.059,zinc,6);
  B(-244.656,563.618,.072,-236.844,568.918,2.881,brick);
  block(-244.656,563.618,-236.844,568.918);
  place(v(-236.844,563.618),Y,()=>shutter(2.651,4.529,2.36,cedar));
  const p=v(-244.834,563.392,2.89),q=v(-236.618,563.392,2.89),
    r=v(-236.618,569.125,2.89),u=v(-244.834,569.125,2.89),
    l=v(-244.834,566.258,3.842),a=v(-236.618,566.258,3.842);
  quad(p,q,a,l,tile);quad(a,r,u,l,tile);tri(q,r,a,brick);tri(u,p,l,brick);
  B(-244.827,563.415,2.758,-236.627,569.115,2.894,cedarDark);
  for(const [j,k]of [[p,q],[q,a],[a,r],[l,u],[r,u],[l,p],[l,a]])rod(j,k,.062,cedar,5);
}
export function annexLane(){
  garages();
  B(-252.985,576.102,.047,-186.602,583.342,.151,asphalt);
  B(-236.826,548.707,.046,-223.093,576.137,.152,faded);
  B(-227.706,567.613,.049,-193.812,576.101,.157,tar);
  B(-193.821,567.743,.038,-186.606,576.095,.164,green);
  B(-191.798,571.233,.152,-189.49,573.377,.172,soil);
  B(-193.876,567.839,.055,-193.673,575.974,.24,cement);
  for(let j=0;j<4;j++)B(-193.694+1.77*j,575.91,.051,-191.939+1.77*j,576.129,.237,cement);
  // Repaved bands and storm covers along the centre of the travel lane.
  B(-236.612,570.02,.137,-235.549,576.134,.159,washed);
  B(-239.85,579.141,.134,-187.012,579.477,.157,tar);
  for(const x of [-237.43,-226.08,-210.68,-199.78,-191.38]){
    B(x,576.212,.137,x+.092,582.31,.161,tar);
    B(x+.2,578.71,.146,x+2.36,579.82,.163,faded);
  }
  grate(-203.438,579.352);grate(-232.378,579.362);
  B(-227.647,570.234,.148,-193.85,570.36,.171,line);
  const paint=[0x2b3942,0xd9d8ce,0x343336,0x474b54,0xadafae,0x363333];
  const pitch=2.602;
  for(let i=0;i<=11;i++){
    const a=-222.63+i*pitch;
    B(a-.045,570.348,.148,a+.045,575.763,.169,line);
    if(i===11)break;
    B(a+.53,570.676,.153,a+2.113,570.84,.267,ash);
    if([2,4,7].includes(i))continue;
    const x=a+pitch*.5,y=573.223+.102*Math.sin(i);
    southParked(v(x,y,.159),i%4?1.574:-1.553,paint[i%6]);
    block(x-.986,y-2.286,x+.986,y+2.286);
  }
  for(const x of [-227.12,-225.621])B(x,570.36,.153,x+.082,575.766,.17,line);
  accessible();
  for(let i=0;i<=6;i++){
    const a=551.697+i*2.636;
    B(-229.225,a,.143,-223.863,a+.081,.167,line);
    if(i===6||i===1||i===4)continue;
    const y=a+1.338;
    southParked(v(-226.517,y,.154),i%3?3.132:.015,paint[(i+1)%6]);
    block(-228.784,y-.988,-224.25,y+.988);
  }
}
