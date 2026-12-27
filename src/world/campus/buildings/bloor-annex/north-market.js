// 580 Bloor / 635 Markham. Local X runs east on the south face, south
// on the west return. See docs/bloor-north-evidence.md for the photo bearings.
import {B,v,Y,Z,rod,quad,tri,place,panel,glazing,cream,lead,brass,zinc,ash,oak} from '../bloor/detail.js';
import {colour,bone,metal,ebony,walnut,maple,bar,disc,globe,frame,loop,leaf,luminous} from './shop-millwork.js';
import {register,shell,counter,plant} from './shop-room.js';
import {retail} from './shop-displays.js';
import {typeLine as type} from './shop-type.js';
import {schedule} from './shop-plans.js';

const brick=colour(0x943f31,.0215),rust=colour(0x7d3729,.0215),clinker=colour(0x642f28,.0215),
  pale=colour(0xc1bdb2,.0214),plaster=colour(0xd8d4c8,.0214),putty=colour(0xb3a99a,.0214),
  gray=colour(0x66625c,.37),silver=colour(0xbab7b1,.416),ink=colour(0x302e2d,.418),
  black=colour(0x1e2423,.412),faded=colour(0xb2b8b6,.0214),white=colour(0xe8e4d6,.0214),
  paper=colour(0xf3eee3,.28),navy=colour(0x465285),green=colour(0x164d42),gold=colour(0xccaf69,.35),
  red=colour(0xb23336),worn=colour(0x9a3936),bark=colour(0x473430,.0218),glass=glazing(-6),
  upperGlass=glazing(-7),cloth=colour(0xba383e,.3),blue=colour(0x456280);
const sill=4.414,crown=6.237;
function pier(a,b,lo,hi,m=brick){
  if(b-a<.005||hi-lo<.005)return;
  B(a,.001,lo,b,.231,hi,m);
  const n=Math.floor((hi-lo)/.087);
  for(let j=1;j<n;j++){
    const z=lo+j*(hi-lo)/n;
    for(let x=a+(j%2?.008:.108);x+.21<b;x+=.227){
      const k=Math.round(x*71+z*103);
      if(k%13===0||k%11===4)panel(x,x+.222,-.008,z+.006,z+.079,k%13===0?rust:clinker);
    }
    panel(a+.002,b-.002,-.004,z,z+.004,rust);
  }
}
function schoolPane(x,r,top,arched,i){
  const l=x-r,t=x+r;
  B(l-.094,-.101,sill-.103,t+.094,.312,sill,putty);
  B(l-.092,-.125,sill-.038,t+.092,.304,sill+.019,pale);
  for(const u of [l,t-.069])B(u,.023,sill,u+.069,.283,top,clinker);
  frame(l+.021,t-.021,.079,sill+.015,top,.048,black,.106);
  panel(l+.064,t-.064,.163,sill+.052,top-.037,upperGlass);
  B(l+.044,.07,sill+.734,t-.044,.236,sill+.788,black);
  if(!arched)B(x-.023,.078,sill+.016,x+.023,.182,sill+.781,black);
  // Short, uneven blind drops. The lower panes face a shallow classroom.
  const draw=[.464,.857,.297,.576,.793][i%5];
  for(let j=0;j<Math.floor(draw/.056);j++){
    const z=top-.128-j*.056;
    B(l+.101,.248,z,t-.101,.291,z+.046,i%2?pale:putty);
  }
  B(l,.192,sill,t,1.922,sill+.055,walnut);
  B(l,.204,top-.049,t,1.938,top+.018,lead);
  B(l,1.888,sill,t,1.969,top,i%3===1?ash:gray);
  for(const u of [l,t-.054])B(u,.212,sill,u+.051,1.931,top,bark);
  B(l+.099,.82,sill+.347,t-.061,1.18,sill+.407,maple);
  for(const u of [l+.153,t-.152])bar(u,.909,sill+.011,.352,.017,lead);
  if(i%2===0)for(let j=0;j<3;j++)B(x-.183,.832,sill+.408+.039*j,x+.094,1.042,sill+.443+.039*j,[navy,paper,green][j]);
}
function archWindow(x,idx){
  const r=.499,outer=.707,z=5.849;
  schoolPane(x,r,z,true,idx);
  const pt=(i,rad,y)=>v(x+rad*Math.cos(Math.PI*i/20),y,z+rad*Math.sin(Math.PI*i/20));
  for(let i=0;i<20;i++){
    const a=pt(i,r,-.032),b=pt(i+1,r,-.032),c=pt(i+1,outer,-.032),d=pt(i,outer,-.032);
    tri(v(x,.168,z),pt(i,r,.168),pt(i+1,r,.168),upperGlass);
    tri(v(x,.387,z),pt(i,r,.387),pt(i+1,r,.387),gray);
    quad(a,d,c,b,i===9||i===10?putty:i%3===1?rust:clinker);
    quad(a,b,pt(i+1,r,.198),pt(i,r,.198),rust);
    quad(d,v(d.x,.001,6.674),v(c.x,.001,6.674),c,pale);
    rod(a,d,.0038,putty,4);
    rod(pt(i,r-.012,.076),pt(i+1,r-.012,.076),.026,black,5);
  }
  B(x-.501,.044,z-.044,x+.501,.191,z+.039,black);
  for(const a of [x-outer,x+r]){
    B(a,.001,sill- .001,a+.209,.187,z,brick);
    B(a,-.034,z-.091,a+.209,.256,z+.021,cream);
  }
}
// Painted coping has two scrolls at the top of each paired bay. The front
// and back surfaces close against a raised profile, not a flat applique.
function wave(x,h){
  const knot=[[0,.263],[.439,.273],[.749,.304],[.875,.42],[1.004,.477],[1.161,.372],[1.291,.229],[1.428,.112],[1.745,.021],[1.892,0]];
  for(const s of [-1,1]){
    const p=(i,y,z)=>v(x+s*knot[i][0],y,h+z+knot[i][1]);
    for(let i=0;i<knot.length-1;i++){
      const k=s>0?i:i+1,j=s>0?i+1:i;
      const a=p(k,-.102,0),b=p(j,-.102,0),c=p(j,.187,0),d=p(k,.187,0);
      quad(a,b,c,d,white);
      quad(v(a.x,-.017,h-.099),v(b.x,-.017,h-.099),b,a,pale);
      quad(v(c.x,.187,h-.072),v(d.x,.187,h-.072),d,c,plaster);
      quad(p(k,-.117,-.069),p(j,-.117,-.069),p(j,-.117,.038),p(k,-.117,.038),white);
      rod(p(k,-.122,-.067),p(j,-.122,-.067),.015,putty,5);
    }
    const q=i=>{const a=i*.244-.269,r=.358-i*.0096;return v(x+s*(.86-r*Math.cos(a)),-.135,h+.316-r*Math.sin(a))};
    for(let i=0;i<31;i++)rod(q(i),q(i+1),.044,white,6);
    disc(x+s*.839,-.148,h+.291,.098,white);
  }
}
function paired(x,h,j,guard){
  const l=x-1.414,r=x+1.414;
  pier(l,r,4.074,sill);
  B(l,-.013,6.669,r,.226,h+.009,pale);
  archWindow(x-.707,j);archWindow(x+.707,j+1);
  wave(x,h);
  if(guard){
    for(const u of [l+.116,r-.119]){
      B(u-.03,-.207,sill-.072,u+.03,.139,sill+.072,metal);
      bar(u,-.176,sill,.456,.019,black);
    }
    for(const z of [sill+.045,sill+.418])rod(v(l+.074,-.184,z),v(r-.074,-.184,z),.024,black,6);
    for(let u=l+.175;u<r-.135;u+=.105)bar(u,-.178,sill+.033,.386,.012,black,4);
  }
}
function medallion(x,h){
  const z=h-.688;
  disc(x,-.031,z,.249,putty,28);
  loop(x,-.049,z,.251,.034,cream,28);
  for(let j=0;j<10;j++){
    const t=j*.6283;
    rod(v(x,-.076,z),v(x+.171*Math.cos(t),-.065,z+.171*Math.sin(t)),.061,putty,5,.026);
  }
  disc(x,-.091,z,.074,cream,12);
}
function schoolBanner(x,z,w,tag){
  const h=tag?.985:1.123;
  B(x-w/2,-.108,z-h/2,x+w/2,-.008,z+h/2,lead);
  B(x-w/2+.023,-.124,z-h/2+.021,x+w/2-.027,-.102,z+h/2-.023,paper);
  type('C C L C S',x,-.146,z+.114,w*.873,.349,navy,1,.025);
  if(tag){for(let j=0;j<3;j++)panel(x-1.126,x+.471-.077*j,-.131,z-.223-.078*j,z-.197-.078*j,gray);}
  else type('Excellence in Education',x,-.146,z-.281,w*.812,.101,gray,1,.023);
  for(const s of [-1,1])for(const k of [-1,1])disc(x+s*(w/2-.064),-.133,z+k*(h/2-.062),.013,metal,6);
}
function upper(w,h,side){
  const row=side?
    [[1.911,1],[4.417,0],[7.748,0],[10.739,0],[14.626,1],[19.573,0],[23.772,0],[27.816,1]]:
    [[2.755,1],[7.716,0],[11.913,1]];
  const start=4.074;
  let a=0;
  for(const [i,[x,pair]] of row.entries()){
    const r=pair?1.414:side?.611:.659;
    pier(a,x-r,start,crown);
    if(pair)paired(x,h+.196,i,side&&(i===0||i===7));
    else{
      pier(x-r,x+r,start,sill);
      schoolPane(x,r,6.123,false,i);
      B(x-r,-.026,6.123,x+r,.272,crown,rust);
    }
    if(pair)B(x-r,-.024,h-.073,x+r,.209,h+.004,plaster);
    else B(x-r,-.018,crown,x+r,.243,h,pale);
    B(a,-.018,crown,x-r,.243,h,pale);
    a=x+r;
  }
  pier(a,w,start,crown);
  B(a,-.018,crown,w,.243,h,pale);
  // The west flashing hides the edge of the raised party-wall at roof level.
  const lip=.196;
  B(0,-.014,h-.062,w,.092,h+lip,pale);
  B(0,-.071,h+lip-.064,w,.242,h+lip+.014,white);
  for(const [u,t]of (side?[[17.361,23.101],[23.186,25.973]]:[[4.743,10.194]])){
    panel(u,t,-.025,h-.816,h-.081,faded);
    for(let j=0;j<14;j++){
      const l=u+(t-u)*j/14;
      panel(l,l+(t-u)/14,-.027,h-.838,h-.778+.013*((j*7)%9),pale);
    }
  }
  if(side){
    schoolBanner(21.722,5.493,2.688,true);
    medallion(27.816,h);
    B(24.536,-.113,4.786,26.289,.032,6.139,red);
    type('Pizzaville',25.411,-.146,5.694,1.487,.296,bone,0,.037,bark,.127);
    B(24.893,-.141,5.139,26.051,-.105,5.229,paper);
    tri(v(24.689,-.143,5.184),v(25.038,-.143,5.014),v(25.038,-.143,5.354),paper);
    for(const x of [3.003,16.481]){
      rod(v(x,-.125,4.204),v(x,-.125,h+.031),.029,lead,6);
      B(x-.068,-.153,h-.082,x+.069,.154,h+.026,metal);
    }
  }else{
    schoolBanner(5.612,5.469,2.711,false);
    B(8.322,-.088,5.733,10.423,-.033,6.049,paper);
    type('TEACHER TRAINING',9.413,-.104,5.895,1.918,.132,navy,1,.022);
  }
}
function returnBay(a,b,s,h,n){
  B(a,-.021,.152,b,.239,s,black);
  B(a,-.059,s-.032,b,.23,s+.043,ebony);
  frame(a,b,.01,s,h,.043,black,.123);
  panel(a+.038,b-.038,.103,s+.045,h-.037,glass);
  for(let j=1;j<n;j++){
    const u=a+(b-a)*j/n;
    B(u-.021,.018,s,u+.022,.116,h,black);
  }
}
function fascia(a,b,size){
  const x=(a+b)*.5;
  B(a,-.173,2.802,b,.218,4.103,black);
  B(a,-.249,3.977,b,.05,4.289,ebony);
  B(a,-.204,2.836,b,.067,3.978,green);
  for(const z of [2.84,3.949])B(a,-.224,z,b,-.19,z+.027,gold);
  for(const u of [a+.021,b-.046])B(u,-.226,2.843,u+.026,-.174,3.97,gold);
  type('VILLAGE',x-2.036*size,-.307,3.407,3.219*size,.456,luminous,1,.101,black,0,.043);
  type('MARKET',x+1.765*size,-.307,3.407,3.507*size,.456,gold,1,.101,black,0,.044);
  for(let i=0;i<3;i++){
    const point=j=>v(x+(3.624+j*.05)*size,-.266,3.271+j*(.129+i*.01)-j*j*.012-.092*i);
    for(let j=0;j<10;j++)rod(point(j),point(j+1),.013,gold,4);
    globe(point(9).x,-.26,point(9).z,.048,gold,6,.616);
  }
}
function awning(a,b){
  const v0=v(a,-.179,2.849),v1=v(b,-.179,2.849),dir=v(0,-.586,-.183);
  quad(v0,v0.add(dir),v1.add(dir),v1,cloth);
  quad(v1,v1.add(dir),v0.add(dir),v0,worn);
  B(a,-.779,2.483,b,-.737,2.677,cloth);
  B(a,-.792,2.654,b,-.726,2.685,white);
  for(const x of [a+.059,b-.055])rod(v(x,-.058,2.509),v(x,-.764,2.636),.019,metal,6);
  for(let i=0;i<4;i++){
    const x=a+(b-a)*(.124+i*.25);
    for(let j=0;j<9;j++)panel(x-.137+j*.032,x-.119+j*.032,-.798,2.553,2.578+.016*(j%3),cream);
  }
}
function shutters(a,b,fold){
  const h=2.722;
  B(a,.112,h-.085,b,.236,h+.046,gray);
  if(fold){
    // Folded back at the jambs, so the flower window remains open in May.
    for(const x of [a+.113,b-.207])for(let k=0;k<4;k++){
      const u=x+k*.029;
      for(let j=0;j<6;j++){
        const z=.621+j*.328;
        rod(v(u,.188,z),v(u+.044,.185,z+.321),.006,silver,4);
        rod(v(u+.044,.181,z),v(u,.184,z+.321),.006,gray,4);
      }
    }
  }else{
    for(let x=a+.119;x<b-.087;x+=.277)B(x,.184,.612,x+.009,.205,h,silver);
    for(let z=.719;z<h;z+=.293)B(a,.184,z,b,.205,z+.008,silver);
  }
}
function storefront(w,p){
  const {axis:x,d}=p,l=x-1.043,r=x+1.043;
  B(0,-.091,.143,.246,.273,2.919,black);
  B(.226,.068,.165,l,.201,2.878,metal);
  frame(.274,l-.048,.012,.461,2.564,.052,ink);
  B(.339,-.002,.859,l-.132,.029,2.379,bark);
  for(let k=0;k<4;k++)disc(.583,-.007,1.244+.246*k,.097,[maple,worn,leaf,cream][k],9);
  B(l-.117,-.073,.159,l,.294,2.914,black);
  for(const u of [l,r-.066])B(u,.044,.18,u+.066,d+.035,2.816,ebony);
  for(const t of [-1,1]){
    const u=x+.488*t;
    frame(u-.481,u+.481,d-.039,.181,2.478,.049,black,.102);
    panel(u-.424,u+.424,d+.018,.238,2.416,glass);
    B(u-.457,d-.053,.206,u+.456,d+.029,.383,black);
    B(u-.411,d-.054,1.047,u+.403,d+.035,1.121,ebony);
    bar(x+.143*t,d-.105,.891,.632,.016,silver);
    for(const z of [.953,1.456])rod(v(x+.143*t,d-.106,z),v(x+.143*t,d-.023,z),.016,silver,6);
  }
  B(l,.127,2.47,r,d+.141,2.844,metal);
  B(l,-.079,.163,r,d+.121,.184,ash);
  returnBay(r,7.898,.583,2.862,2);
  shutters(r,7.898,false);
  B(7.891,-.068,.166,8.786,.237,2.861,black);
  for(let i=0;i<3;i++)type('580'[i],8.299,-.094,2.422-i*.262,.163,.203,bone,1,.032);
  type('OPEN',8.302,-.109,1.466,.466,.107,bone,1,.025);
  returnBay(8.788,w-.174,.546,2.87,3);
  shutters(8.788,w-.178,true);
  B(w-.176,-.026,.162,w,.219,2.899,black);
  fascia(-.168,w,1.081);
  awning(-.724,4.938);
  p.windows=[[8.789,w-.175,3],[r,7.89,2]];
}

function schoolDoor(x){
  // Retain the full-height stone surround, fanlight recess and deep soffit.
  const r=.943,t=2.969;
  for(const s of [-1,1]){
    const u=x+s*1.186;
    B(u-.241,-.132,.163,u+.241,.387,4.885,putty);
    B(u-.228,-.196,.172,u+.228,.411,.479,plaster);
    for(let j=0;j<8;j++){
      const z=.479+j*.421;
      B(u-.191,-.164,z,u+.191,.302,z+.411,cream);
    }
    B(u-.238,-.234,3.814,u+.238,.354,3.971,plaster);
    B(u-.234,-.182,3.978,u+.234,.23,4.734,putty);
    B(u-.286,-.247,4.691,u+.286,.278,4.774,plaster);
    B(u-.236,-.209,4.759,u+.234,.141,4.839,white);
    bar(u,.012,4.83,.194,.158,cream,7,.056);
    globe(u,.011,5.036,.089,plaster,7,1.165);
    B(x+r*s-.05,.117,.163,x+r*s+.055,1.066,t,plaster);
  }
  B(x-r,-.133,3.911,x+r,.305,4.789,putty);
  B(x-r+.061,-.155,3.996,x+r-.061,.082,4.681,cream);
  frame(x-r+.057,x+r-.059,-.181,4.011,4.683,.038,pale);
  B(x-r-.189,-.229,4.71,x+r+.189,.255,4.796,pale);
  B(x-.08,-.232,4.139,x+.08,-.13,4.529,plaster);
  disc(x,-.247,4.507,.092,black,12);
  disc(x,-.252,4.506,.061,luminous,12);
  const pt=(i,r,y)=>v(x+r*Math.cos(i*Math.PI/24),y,t+r*Math.sin(i*Math.PI/24));
  for(let i=0;i<24;i++){
    const a=pt(i,r,-.213),b=pt(i+1,r,-.213),c=pt(i+1,r+.211,-.213),d=pt(i,r+.211,-.213);
    tri(v(x,1.087,t),pt(i,r,1.087),pt(i+1,r,1.087),metal);
    quad(a,b,pt(i+1,r,1.09),pt(i,r,1.09),pale);
    quad(a,d,c,b,white);
    quad(d,v(d.x,-.133,4.137),v(c.x,-.133,4.137),c,cream);
    rod(a,b,.025,plaster,6);
    rod(c,d,.016,plaster,5);
  }
  B(x-r,.041,.133,x+r,1.241,.197,ash);
  B(x-r,1.091,.197,x+r,1.199,t+.011,lead);
  B(x-r+.08,1.014,.211,x+r-.08,1.101,2.649,black);
  for(const s of [-1,1]){
    const u=x+s*.417;
    frame(u-.384,u+.384,.982,.351,2.511,.041,gray);
    panel(u-.337,u+.339,.974,.411,2.421,blue);
    bar(x+s*.131,.925,.949,.604,.016,silver);
  }
  type('635',x,.984,2.783,.677,.186,paper,1,.115);
  B(x+1.59,-.083,1.926,x+2.611,.116,3.626,white);
  type('C C L C S',x+2.102,-.101,3.34,.844,.148,navy,0,.022);
  for(let j=0;j<4;j++)panel(x+1.744,x+2.358-.023*j,-.087,2.524+j*.122,2.584+j*.122,navy);
  B(x+1.719,-.086,1.451,x+2.557,.068,1.796,brass);
}
function markham(d){
  // x increases towards Bloor. 635 is set back from the corner and has
  // its own stone stair portal, separate from the small former takeaway.
  const gate=8.721;
  B(0,.001,3.851,gate-1.077,.121,4.102,brick);
  B(gate+1.077,.001,3.851,d,.121,4.102,brick);
  B(0,.012,.153,.366,.226,3.851,brick);
  B(.354,-.052,2.793,4.269,.281,3.846,white);
  returnBay(.366,2.641,.539,2.801,3);
  B(2.642,.067,.146,4.262,.219,2.799,metal);
  frame(2.733,4.099,-.011,.208,2.533,.081,silver);
  B(.344,.194,.185,4.222,3.431,.206,ash);
  B(.343,3.389,.184,4.207,3.496,2.841,gray);
  B(.363,.262,.241,.474,3.472,2.818,cream);
  B(2.477,.275,.243,2.658,3.471,2.876,cream);
  for(const z of [1.119,1.638])B(.47,.919,z,2.47,1.23,z+.063,silver);
  pier(4.232,gate-1.397,.148,3.946);
  schoolDoor(gate);
  pier(gate+1.404,17.21,.154,4.083);
  B(gate+1.431,-.037,.186,17.184,.211,3.106,brick);
  for(const x of [11.272,13.204,15.207,17.07]){
    B(x-.06,-.142,.129,x+.067,.142,3.123,rust);
    B(x-.093,-.153,.132,x+.088,.202,.331,brick);
  }
  B(gate+1.446,-.119,3.073,17.207,.163,3.172,rust);
  B(17.165,-.061,.184,20.086,.248,2.846,brick);
  for(const [a,b] of [[10.188,17.132],[17.172,20.061]]){
    const y=b<17.15?-.046:-.072;
    for(let j=1;j<32;j++){
      const z=.174+.081*j;
      panel(a,b,y,z,z+.004,rust);
      for(let u=a+.017+(j%2?.112:.004);u+.195<b;u+=.218){
        if((Math.round(u*73)*j+Math.floor(u*33))%29===0)panel(u,u+.19,y-.003,z+.008,z+.076,rust);
        else panel(u,u+.004,y-.001,z+.002,z+.079,rust);
      }
    }
  }
  returnBay(20.066,21.803,.399,2.827,2);
  B(20.062,1.927,.38,21.815,2.039,2.875,gray);
  B(20.071,.137,.38,21.795,2.036,.416,putty);
  for(const u of [20.084,21.727])B(u,.143,.398,u+.069,2.031,2.875,gray);
  for(const z of [.792,1.378,1.972]){
    B(20.136,.418,z,21.721,1.061,z+.052,silver);
    for(let j=0;j<3;j++){
      const u=20.163+j*.509;
      B(u,.532,z+.052,u+.473,1.029,z+.318,bark);
      B(u+.018,.508,z+.068,u+.458,.533,z+.301,z>1.5?putty:maple);
      for(let i=0;i<3;i++)panel(u+.028,u+.435,.504,z+.092+i*.073,z+.109+i*.073,walnut);
    }
  }
  for(let x=20.188;x<21.723;x+=.194)B(x,-.011,.423,x+.008,.072,2.789,silver);
  for(let z=.519;z<2.821;z+=.197)B(20.11,-.003,z,21.785,.042,z+.009,silver);
  B(21.8,-.063,.174,22.416,.381,2.857,rust);
  B(22.402,.424,.191,25.511,.552,2.862,bark);
  B(22.5,.282,.22,24.816,.481,2.748,metal);
  for(let j=0;j<9;j++){
    const x=22.57+j*.248;
    B(x,.108,.194,x+.022,.186,2.777,black);
    for(let i=0;i<4;i++)B(x,.19,1.514+i*.246,x+.218,.223,1.735+i*.246,j%2?putty:gray);
  }
  B(21.807,.523,.181,24.391,.619,2.802,brick);
  B(24.511,-.063,.183,25.279,.233,2.874,brick);
  B(24.897,-.137,.18,25.284,.511,2.822,brick);
  B(25.28,-.059,.168,29.343,.183,2.869,ebony);
  frame(25.501,28.723,-.097,.758,2.483,.037,metal);
  panel(25.554,28.67,-.077,.831,2.44,bark);
  for(let j=0;j<6;j++){
    const x=25.774+.475*j;
    bar(x,-.107,1.21,.479,.106,j%2?worn:walnut,7);
    bar(x,-.107,1.689,.122,.105,j%2?worn:walnut,7,.053);
    bar(x,-.107,1.812,.134,.058,worn,7);
    panel(x-.097,x+.093,-.224,1.396,1.578,red);
  }
  returnBay(29.326,d-.143,.822,2.856,1);
  B(d-.14,-.068,.174,d,.122,2.869,black);
  fascia(17.172,d+.164,1.067);
  awning(25.434,d+.742);
  for(let k=0;k<4;k++){
    const z=.18+.105*k;
    for(const x of [18.788,19.454])B(x,-.835,z,x+.128,-.107,z+.068,blue);
    for(let j=0;j<5;j++)B(18.73,-.854+.147*j,z+.064,19.702,-.735+.147*j,z+.104,blue);
  }
}
function floralWindow(w){
  B(w-5.562,.624,.962,w-.289,1.022,1.014,maple);
  for(let i=0;i<5;i++){
    const x=w-5.391+.992*i;
    B(x,.731,.221,x+.042,.813,2.473,oak);
    for(let k=0;k<2;k++){
      const z=1.383+k*.483;
      B(x,.596,z,x+.953,.987,z+.044,maple);
      for(let j=0;j<3;j++){
        const u=x+.164+j*.267;
        bar(u,.772,z+.045,.166,.064,j===2?white:worn,7,.096);
        for(let a=0;a<4;a++){
          const t=a*1.57;
          const top=v(u+.084*Math.cos(t),.772+.083*Math.sin(t),z+.354-.023*j);
          rod(v(u,.772,z+.191),top,.007,leaf,4);
          globe(top.x,top.y,top.z,.042,[worn,paper,gold][j],6,.739);
        }
      }
    }
  }
  counter(.74,2.078,3.674,1.039,bark,maple);
  register(1.352,3.844,1.039);
  for(let x=4.075;x<11.717;x+=3.263){
    B(x,2.307,.183,x+1.132,4.382,.844,walnut);
    for(let j=0;j<4;j++){
      const y=2.311+j*.488;
      B(x+.018,y,.814,x+1.113,y+.021,.938,maple);
      for(let i=0;i<4;i++)globe(x+.162+i*.238,y+.203,.894,.123,[leaf,green,gold,red][j],7,1.074);
    }
  }
  plant(w-.348,4.916,.185,1.553,lead);
}
export function village(w,d,h,store){
  const p=schedule(0,w,store,580,4.074);
  Object.assign(p,{sash:black,sign:green,joinery:false});
  shell(p);
  upper(w,h,false);
  storefront(w,p);
  retail(p);
  floralWindow(w);
  place(v(0,d),Y.scale(-1),()=>{
    upper(d,h,true);
    markham(d);
  });
  B(w-.086,.172,.176,w,d,h,brick);
}
