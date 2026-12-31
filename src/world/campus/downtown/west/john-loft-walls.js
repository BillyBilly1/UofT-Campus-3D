// Two separate brick buildings, joined at roof level. On John Street the
// measured 7-storey elevation is divided 2+4 below the bracketed cornice.
// Along the return on the north side the old heads are all segmental.
import {M,B,X,Y,Z,v,place,group,quad,tri,beam,frame,div,rod,rodZ,panel,mix,tube,tau} from './craft.js';
import {loftOrigin,loftAxis,joint,end,back,bays180} from './john-loft-plan.js';
import * as c from './john-loft-fabric.js';

const old=new M(0x824838,.0215),worked=new M(0x7b4434,.0215),
  south=new M(0x855040,.0215),clay=new M(0x985540,.0215),
  chocolate=new M(0x724133,.0215),antique=new M(0x7f4232,.0215),
  brown=new M(0x714333,.0215),trim=new M(0x925841,.0215),
  pale=new M(0x996450,.0212),dark=new M(0x804739,.0212),
  verdigris=new M(0x604c42,.397),paleTin=new M(0x998e7c,.455),
  slate=new M(0x4d5052,.0213),lintel=new M(0xb8a891,.0212),
  grille=new M(0x383339,.292),rough=new M(0x914c38,.0215);
const lower=4.752,full=end-joint,hi=27.403;
const rails=[
  // Bottom sill, top light, slab or sill upper line.
  [5.075,7.718,8.482],[8.286,10.961,11.927],
  [11.689,14.296,15.176],[14.991,17.702,18.477],
  [19.094,21.482,22.473],[23.132,25.561,27.379],
];
// Position of the three bars is slightly different at both ends.
const normal=[0,.229,.776,1],eastEdge=[0,.157,.738,1],northEdge=[0,.225,.839,1];
function cornice(z,depth,k){
  // Full-depth brackets hold the shelf above the fifth storey. The
  // upper course is shallower and wider spaced over the narrow windows.
  const l=joint-.081,r=end+.041;
  const t=-depth;
  B(l,.025,z-.388,r,.368,z-.176,c.jointMetal);
  B(l-.041,-.074,z-.317,r+.052,.127,z-.237,c.steel);
  B(l-.094,-.177,z-.292,r+.084,.031,z-.245,c.bronze);
  B(l-.103,t+.071,z-.187,r+.082,.14,z-.012,c.iron);
  B(l-.12,t-.019,z-.092,r+.129,.088,z+.011,paleTin);
  B(l-.163,t-.054,z-.029,r+.16,.101,z+.022,c.steel);
  B(l-.118,t-.021,z+.019,r+.128,.207,z+.039,c.gun);
  const mount=z-.364,n=k?34:33;
  for(let i=0;i<n;i++){
    const x=div(i+.5,n,l+.128,r-.124);
    B(x-.106,t+.207,mount,x+.107,.122,z-.155,c.steel);
    B(x-.119,t+.166,z-.245,x+.121,.091,z-.173,paleTin);
    B(x-.13,t+.131,z-.212,x+.131,t+.278,z-.166,c.alloy);
    B(x-.103,-.097,z-.421,x+.106,.132,z-.296,verdigris);
    beam(v(x,-.041,z-.361),v(x,t+.215,z-.302),.178,.071,c.jointMetal,X);
  }
  for(let j=0;j<10;j++){
    const x=div(j+.5,10,l,r);
    B(x-.013,t-.033,z-.174,x+.013,.081,z+.052,c.gun);
  }
  for(let [x,u]of [[l-.129,l+.117],[r-.1,r+.133]]){
    B(x,t-.012,z-.248,u,.82,z-.043,c.steel);
    B(x-.009,t-.003,z-.045,u+.016,.829,z+.027,c.jointMetal);
  }
}
function east180(){
  // The measured shelf returns at 4.6, 18.1 and 27.2 m, relative to
  // the south datum. Window/door proportions come from the front plates.
  const lo=[4.746,8.114,11.524,14.868,18.279,22.643];
  const cap=[8.114,11.524,14.868,18.279,22.643,27.297];
  for(let j=0;j<6;j++){
    const upper=j>=4,y=upper?.241:.197;
    const [z,top]=rails[j];
    const openings=bays180.map(([a,b],i)=>{
      const A=i===0?.014:i===5?-.012:0;
      const bars=i===0?eastEdge:i===5?northEdge:normal;
      const glass=[c.slate,c.grey,c.glass,c.grey,c.blue,c.slate][(i+3*j)%6];
      return [a+A,b,z,top,0,.703+(j>3?.038:0),bars,glass,c.iron,j*7+i+3];
    });
    c.wallRun(joint,end,y,lo[j],cap[j],upper?c.newWall:c.burnt,openings,0,2);
    for(let [i,[l,r]]of bays180.entries()){
      B(l-.094,y-.159,z-.127,r+.092,y+.041,z-.011,c.stone);
      B(l-.076,y-.169,z-.072,r+.075,y-.116,z-.011,lintel);
      B(l-.023,y-.037,top-.013,r+.028,y+.112,top+.072,c.iron);
      if(j<4){
        B(l-.02,y-.086,lo[j]+.023,r+.023,y+.089,z-.071,worked);
        B(l-.018,y-.023,top+.071,r+.023,y+.081,cap[j]-.017,trim);
      }
      // Two header courses on the original wall, a square-punched
      // reveal above the dark stringcourse on the new two levels.
      if(upper)for(let t of [top+.22,top+.347]){
        B(l+.003,y-.037,t,r-.006,y+.041,t+.027,dark);
      }
    }
  }
  const piers=[[joint,12.613],[14.441,15.573],[18.127,19.166],[21.733,22.709],
    [25.273,26.342],[28.949,30.123],[32.094,end]];
  for(let [k,[a,b]]of piers.entries()){
    const main=k===2||k===4||k===0||k===6;
    const y=main?.037:.074;
    B(a,y,4.751,b,.228,18.14,main?c.burnt:old);
    if(main)for(let j=0;j<53;j++){
      const z=4.916+.2397*j;
      B(a+.048,y-.012,z,b-.059,y+.021,z+.027,j%4?dark:pale);
      for(let x of [a+.122,b-.159])B(x,y-.017,z+.118,x+.056,y+.009,z+.178,pale);
    }
    if(k===2||k===4)for(let z of [9.801,15.916]){
      const x=(a+b)/2;
      rod(v(x,.085,z),v(x,-.049,z),.091,c.iron,11);
      rod(v(x,-.028,z),v(x,-.078,z),.042,c.steel,8);
    }
    const ys=k===3?.069:.137;
    B(a+.009,ys,18.293,b-.006,.31,27.263,main?clay:c.newWall);
    B(a+.014,ys-.013,22.623,b-.018,.291,22.691,dark);
  }
  cornice(18.342,.759,0);cornice(27.408,.69,1);
  B(joint,.291,27.014,end,.786,27.366,c.newWall);
}
function east172(){
  // The 172 door and narrow boundary bay predate the east glazing.
  // A second, taller frame reaches over the double doors.
  c.wallRun(.04,3.662,.315,4.572,17.862,c.wall,[
    [1.346,2.337,5.287,7.947,0,.682,[0,1],c.slate,c.steel,1],
    [1.361,2.412,9.118,11.878,.024,.679,[0,1],c.blue,c.alloy,7],
    [1.385,2.398,12.731,15.541,.019,.641,[0,1],c.grey,c.steel,9],
  ],1,1);
  const l=3.669,r=11.549;
  B(3.533,.265,4.511,4.059,.671,17.727,c.wall);
  B(l,.138,5.612,r,.463,5.964,clay);
  let top=5.764;
  for(let [i,[z,h,limit]]of [[6.049,8.687,9.126],[9.731,12.25,12.858],[13.361,15.902,17.652]].entries()){
    c.wallRun(3.912,11.6,.31,top,limit,old,[
      [4.4,7.972,z,h,0,.745,[0,.247,.754,1],i===0?c.blue:c.tint,c.alloy,i+8],
      [8.853,10.711,z+.014,h-.038,.006,i===0?.637:.714,[0,.386,1],i===1?c.blue:c.tint,c.alloy,i+16],
    ],0,1);
    for(let [a,b]of [[4.319,8.05],[8.801,10.768]]){
      B(a,.192,z-.11,b,.576,z-.053,c.stone);
      B(a,.175,h-.021,b,.479,h+.375,c.sill);
      if(a<5)B(6.106,.164,h-.018,6.117,.221,h+.376,c.stone);
    }
    const a=i===2?7.11:5.2;
    B(a-.673,.416,z+.511,a+.001,.491,z+.561,c.alloy);
    top=limit;
  }
  for(let [a,b]of [[3.657,4.284],[8.17,8.801],[10.911,11.582]]){
    B(a,.043,5.617,b,.417,17.677,a<8?c.wall:worked);
    for(let z of [5.76,9.249,13.035])B(a-.017,.027,z,b+.021,.434,z+.063,pale);
  }
  B(.022,.289,16.441,joint,.709,16.569,c.wall);
  B(.014,.24,17.471,joint,.911,17.769,c.wall);
  for(let [x,u,h]of [[.011,3.675,17.934],[3.675,8.168,17.69],[8.168,joint,17.911]]){
    B(x,.264,17.443,u,.782,h-.037,worked);
    B(x-.023,.182,h-.086,u+.02,.817,h,c.steel);
    B(x-.046,.181,h-.073,u+.051,.23,h+.023,c.jointMetal);
  }
  const x=8.448;
  B(x-.218,.012,1.313,x+.23,.146,1.701,pale);
  for(let i=0;i<7;i++)B(x-.167,.005,1.362+.041*i,x+.137,.023,1.381+.041*i,c.iron);
}
export function johnFront(){
  group('180 John · six bays and two bracketed cornices');
  place(v(...loftOrigin),v(...loftAxis),east180);
  group('172 John · blue steel sashes and stone heads');
  place(v(...loftOrigin),v(...loftAxis),east172);
}

