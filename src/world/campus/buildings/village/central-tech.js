// Tower and light courts of the original Central Technical School.
// The west and east classroom ranges (138406) belong to the street file.
import {M,Front,shift,v,tri,quad,rod,pole,metal,zinc,limestone,ash,letters,reveal,bronze,brass,B,plate,faces} from '../park-east/common.js';
import {opening,vent,duct} from '../survey/lab-fittings.js';
const rubble=new M(0x7b7267,.0216),blueStone=new M(0x716b66,.0216),pale=new M(0xc9b9a0,.0216),keystone=new M(0xcbbfa9,.0214);
const darker=new M(0x5c5750,.0216), oak=new M(0x7a4930,.176), aged=new M(0x62877e,.355);
const black=new M(0x35383c,.328),clay=new M(0x986046,.0215), zincRoof=new M(0xb5ad9e,.115);
export const schoolLots=new Set([138395,138397,138398,138400,138401,138405,138409,138410]);
function lancet(f,x,y,r,rise,stone){
  const p=(j,d)=>f.at(x+(r+d)*Math.cos(j*Math.PI/10),y+(rise+d)*Math.sin(j*Math.PI/10),.14);
  for(let j=0;j<10;j++)quad(p(j+.98,0),p(j+.98,.152),p(j+.02,.152),p(j+.02,0),stone);
}
function tracery(f,l,r,z,h,count,quoin=false){
  reveal(f,l,r,z,h,{plane:-.239,divisions:count,transom:.768,frame:black,sill:false,depth:1.509,blind:false});
  const pitch=(r-l)/count;
  for(let i=0;i<=count;i++){
    const x=l+i*pitch;
    f.ledge(x-.061,x+.061,z,h,-.247,.102,pale);
    if(i<count)f.panel(x+pitch*.5-.018,x+pitch*.5+.018,z,h,-.181,black);
  }
  for(let j=1;j<=3;j++){
    const s=z+(h-z)*j/4;
    f.panel(l,r,s-.021,s+.021,-.183,black);
  }
  for(const y of [z-.134,h])f.ledge(l-.174,r+.174,y,y+.142,-.242,.159,pale);
  if(quoin){
    for(const x of [l,r]){
      const n=Math.ceil((h-z)/.422);
      for(let j=0;j<n;j++){
        const a=x===l?x-(j%2?.142:.306):x,b=x===l?x:x+(j%2?.142:.306);
        f.ledge(a,b,z+j*(h-z)/n,z+(j+1)*(h-z)/n-.022,-.048,.123,pale);
      }
    }
  }
}
function westPortal(f){
  const w=f.width,c=w/2,l=c-4.34,r=c+4.34;
  const recessed=shift(f,-.779,l,r);
  opening(f,0,w,-.13,7.879,l,r,2.689,6.115,blueStone);
  for(let i=0;i<3;i++){
    const a=i*recessed.width/3,b=a+recessed.width/3;
    recessed.panel(a,b,2.684,6.152,0,darker);
    const u=a+.251,t=b-.251,mid=(u+t)*.5;
    for(const [s,e] of [[u,mid],[mid,t]]){
      recessed.ledge(s,e,2.702,4.963,.009,.103,oak);
      for(const x of [s+.035,e-.095])recessed.ledge(x,x+.06,2.734,4.917,.093,.147,bronze);
      for(const y of [2.83,3.318])recessed.ledge(s+.112,e-.112,y,y+.362,.095,.126,bronze);
      recessed.panel(s+.14,e-.14,3.889,4.817,.127,black);
      for(const y of [3.958,4.372,4.726])recessed.panel(s+.14,e-.14,y,y+.036,.14,oak);
      recessed.ledge(s+.161,s+.206,3.631,3.919,.135,.22,brass);
    }
    recessed.panel(u,t,4.981,5.518,.064,black);
    for(let k=0;k<9;k++){
      const x=u+.053+k*(t-u-.106)/8;
      recessed.ledge(x-.019,x+.019,4.981,5.521,.054,.18,oak);
    }
    lancet(recessed,mid,5.4,(t-u)*.52,.483,pale);
    if(i>0){
      f.ledge(l+a-.171,l+a+.171,2.689,6.152,-.776,.147,pale);
      for(const y of [2.693,3.184,5.804,5.987])f.ledge(l+a-.243,l+a+.243,y,y+.139,-.778,.257,keystone);
    }
  }
  for(const x of [l,r])f.ledge(x-.061,x+.061,2.687,6.181,-.828,.186,pale);
  f.ledge(l,r,6.09,6.207,-.819,.123,pale);
  const arc=(j,dy,d)=>f.at(l+(r-l)*j/21,5.95+.628*Math.sin(Math.PI*j/21)+dy,d);
  for(let j=0;j<21;j++){
    quad(arc(j+.984,0,.288),arc(j+.984,.401,.288),arc(j+.016,.401,.288),arc(j+.016,0,.288),j===10?keystone:pale);
    for(const dy of [0,.388])rod(arc(j,dy,.302),arc(j+1,dy,.302),.068,ash,6);
  }
  f.ledge(c-.622,c+.622,6.982,7.975,-.02,.183,pale);
  for(let j=0;j<6;j++){
    const a=j*Math.PI/3;
    rod(f.at(c,7.497,.224),f.at(c+.343*Math.cos(a),7.497+.327*Math.sin(a),.235),.072,ash,5);
  }
  // Wide stone steps climb to the three oak doors.
  for(let i=0;i<16;i++){
    const a=-2.011+i*.079,d=6.73-i*.32;
    f.ledge(a,w-a,.077+i*.165,.244+i*.165,-.043,d,pale);
    f.ledge(a,w-a,.221+i*.165,.247+i*.165,d-.04,d+.032,limestone);
  }
  f.ledge(l,r,2.51,2.719,-.838,1.917,pale);
  for(const x of [c-1.455,c+1.455]){
    rod(f.at(x,1.213,6.68),f.at(x,3.698,1.789),.061,black,8);
    rod(f.at(x,3.698,1.789),f.at(x,3.698,.263),.061,black,8);
    for(let i=0;i<=5;i++){
      const d=6.68-i*.978,h=1.213+.497*i;
      rod(f.at(x,h-1.043,d),f.at(x,h,d),.039,black,7);
    }
  }
  for(const x of [-.487,w+.487]){
    for(let j=0;j<10;j++){
      const k=j*.388;
      f.ledge(x-.261,x+.261,1.19+j*.17,1.663+j*.17,-.059,4.563-k,rubble);
    }
    rod(f.at(x,1.666,4.55),f.at(x,3.307,.74),.247,pale,5);
  }
  for(const [z,h,s,t,count] of [[7.879,11.677,8.127,11.304,4],[11.677,16.111,12.791,15.792,4],[16.111,20.005,17.273,19.561,4]]){
    const span=count===4&&z>16?2.086:2.621;
    opening(f,0,w,z,h,c-span,c+span,s,t,rubble);
    tracery(f,c-span,c+span,s,t,count,true);
  }
  f.ledge(c-2.598,c+2.598,11.419,12.674,-.061,.123,keystone);
  for(let i=-1;i<=1;i++){
    const x=c+i*1.161;
    for(const k of [-1,1])rod(f.at(x,11.771,.197),f.at(x+.241*k,12.153,.191),.059,ash,5);
  }
  rod(f.at(c,12.3,.189),f.at(c,16.19,1.633),.047,zinc,7);
}
function crown(f,z,h){
  const w=f.width;
  for(let j=0;j<3;j++){
    const x=w/2+(j-1)*1.837;
    opening(f,w*j/3,w*(j+1)/3,z,h,x-.164,x+.164,21.983,23.325,rubble);
    tracery(f,x-.164,x+.164,21.983,23.325,1);
    lancet(f,x,23.32,.226,.224,pale);
  }
  for(const s of [20.066,24.981,25.393,26.538])f.ledge(0,w,s,s+.142,-.077,.191,pale);
  const n=Math.floor(w/.44);
  for(let i=0;i<n;i++){
    const a=w*i/n,b=w*(i+1)/n;
    f.panel(a+.052,b-.052,25.603,26.511,.045,darker);
    f.ledge(a,a+.088,25.514,26.635,-.018,.175,pale);
    lancet(f,(a+b)/2,26.299,.136,.117,keystone);
  }
}
function court(f,z,h,count,skin,trim){
  for(const [a,b] of [[0,4.68],[4.68,9.21],[9.21,13.67],[13.67,18.7],[18.7,h]]){
    const s=Math.max(z,a),t=Math.min(h,b);
    if(t<=s)continue;
    if(t-s<3.04||!count){
      f.panel(0,f.width,s,t,0,skin);
      continue;
    }
    const pitch=f.width/count;
    for(let j=0;j<count;j++){
      const u=pitch*j,lo=s+(a?1.024:.852),hi=t-.513;
      const l=u+.58,r=u+pitch-.58;
      opening(f,u,u+pitch,s,t,l,r,lo,hi,skin);
      tracery(f,l,r,lo,hi,pitch<4.3?2:4,trim);
    }
    f.ledge(0,f.width,t-.241,t-.108,-.041,.161,pale);
  }
}
export function schoolWall(f,id,i,z,h){
  const w=f.width;
  if(id===138401){
    if(i===42){
      westPortal(f);
      crown(f,20.005,h);
    }else if([5,17].includes(i))crown(f,z,h);
    else{
      f.panel(0,w,z,h,0,blueStone);
      if(i===1||i===36)for(const y of [8.17,14.56,20.78])f.ledge(.38,w-.38,y,y+1.825,-.03,.114,darker);
    }
    for(const y of [3.889,8.05,14.272,20.242,25.376,26.88])if(y>z&&i!==42)f.ledge(0,w,y,y+.194,-.124,.172,pale);
    if(i===42||i===17||z>19)return;
    for(let y=Math.max(z,3.861);y<h-.171;y+=.391)f.panel(0,w,y,y+.022,.014,darker);
    return;
  }
  if(id===138395||id===138405){
    const s=Math.max(z,id===138395?13.725:13.22);
    f.panel(0,w,s,h,0,clay);
    if(w>4.1)vent(f,.819,w-.793,s+.481,h-.427);

  }else if(id===138409||id===138410){
    const n=id===138409?({1:8,11:8}[i]||0):({8:6,9:8,10:6}[i]||0);
    court(f,z,h,n,rubble,false);
    if(z>18&&w>4.5&&[6,16,21,26].includes(i))vent(f,.91,w-.91,z+.538,h-.611);
  }else{
    const low=Math.max(z,18.7);
    if(z<18.7){
      // Two returns stand on the court line, not on the classroom
      // roof. Close the full exposed section below their vented caps.
      const count=id===138397&&i===7?2:id===138398&&i===0?0:1;
      court(f,z,18.7,count,rubble,false);
    }
    f.panel(0,w,low,h,0,blueStone);
    if(w>3.426)vent(f,.541,w-.558,low+.682,h-.518);
  }
  f.ledge(0,w,h-.166,h+.158,-.104,.25,pale);
}
export function schoolRoof(p){
  const id=p.id,h=p.height;
  if(id===138395)southWing();
  if(id===138401){
    for(const [x,y,r] of [[-367.45,351.739,1.466],[-366.96,339.49,1.341],[-357.681,351.8,1.233],[-358.081,339.39,1.178]]){
      pole(x,y,26.933,27.664,r,pale,9);
      pole(x,y,27.653,27.939,r+.063,keystone,9);
      rod(v(x,y,27.928),v(x,y,28.527),r+.118,aged,9,.228);
      pole(x,y,28.43,29.14,.071,brass,8);
    }
    B(-364.113,343.827,h-.057,-362.4,345.73,h+.486,zinc);
  }else if(id===138409){
    for(const x of [-344.61,-335.583,-326.68])for(const y of [339.484,351.835]){
      B(x-3.18,y-2.1,h,x+3.184,y+2.1,h+.353,ash);
      B(x-3,y-1.948,h+.351,x+3,y+1.938,h+.423,metal);
      for(let j=-3;j<=3;j++)B(x+j*.961-.03,y-1.951,h+.418,x+j*.961+.036,y+1.95,h+.487,zinc);
    }
    // Each duct is an axial section. Terminate at the inside face of
    // the bend, with feet seated on the actual roof (0.301 m drop).
    duct(-354.184,345.722,-314.3,345.722,h+.291,1.313);
    duct(-314.3,346.995,-314.3,352.219,h+.291,1.233);
  }else if(id===138410){
    // Follow the notch west of the lower classroom wing.
    duct(-350.986,295.113,-315.185,295.113,h+.291,1.047);
    duct(-315.185,296.16,-315.185,303.432,h+.291,1.047);
    B(-328.676,296.114,h-.056,-324.417,298.759,h+.861,ash);
  }else if(id===138405){
    for(let i=0;i<6;i++)B(-314.822+i*2.36,274.88,h-.017,-312.572+i*2.36,278.564,h+.229,metal);
  }else if(id===138400)B(-334.66,285.481,h-.025,-332.97,287.94,h+.217,zinc);
  else if(id===138395)B(-338.14,258.13,h-.028,-336.017,263.314,h+.247,ash);
  else if(id===138397)duct(-319.813,391.22,-314.948,391.22,h+.267,.781);
  else if(id===138398)duct(-317.522,365.09,-306.612,365.09,h+.243,.616);
}


// The main context cut omitted the Harbord Street addition under the
// two rooftop rooms. Stations come from the 2025 roof, aligned to 138406.
function frontispiece(f){
  const w=f.width,c=w/2;
  f.panel(0,w,0,.231,0,pale);
  for(let j=0;j<3;j++){
    const a=j*w/3,b=a+w/3;
    opening(f,a,b,.231,4.168,a+.281,b-.281,.231,3.488,pale);
    reveal(f,a+.281,b-.281,.231,3.488,{divisions:2,transom:.741,plane:-.293,depth:2.86,frame:black,blind:false});
    const x=(a+b)/2;
    f.ledge(x-.108,x-.079,.954,1.489,-.285,-.196,brass);
    f.ledge(x+.079,x+.108,.954,1.489,-.285,-.196,brass);
    for(const z of [.248,3.443])f.ledge(a,b,z,z+.126,-.286,.167,keystone);
  }
  f.ledge(0,w,3.562,4.279,-.076,.361,keystone);
  letters(f,'CENTRAL TECHNICAL SCHOOL',c,3.791,w-.562,.292,.389,bronze);
  for(const [lo,hi] of [[4.168,8.568],[8.568,13.21]]){
    opening(f,0,w,lo,hi,.863,w-.863,lo+.707,hi-.697,pale);
    tracery(f,.863,w-.863,lo+.707,hi-.697,4,true);
  }
  for(const x of [.137,w-.137])f.ledge(x-.173,x+.173,.031,13.38,-.018,.416,pale);
  f.ledge(c-.489,c+.489,12.535,13.721,-.052,.302,pale);
  for(const k of [-1,1])rod(f.at(c,12.704,.339),f.at(c+k*.364,13.427,.339),.061,rubble,4);
  f.ledge(0,w,.047,.223,-.3,.581,ash);
}
function harbordLight(f){
  const w=f.width,c=w/2;
  const a=f.at(.484,0),b=f.at(w-.484,0),u=f.at(.841,0,.883),r=f.at(w-.841,0,.883);
  for(const [x,y] of [[a,u],[u,r],[r,b]]){
    const g=new Front(x,y),n=x===u?3:1;
    for(const [lo,hi] of [[3.523,7.921],[7.921,12.492]]){
      opening(g,0,g.width,lo,hi,.201,g.width-.201,lo+.686,hi-.439,pale);
      tracery(g,.201,g.width-.201,lo+.686,hi-.439,n);
    }
  }
  f.ledge(.489,w-.489,12.491,12.758,-.013,.923,pale);
  f.ledge(.491,w-.491,3.396,3.534,-.011,.915,ash);
  for(const t of [c-1.193,c+1.193])rod(f.at(t,2.582,.037),f.at(t,3.47,.761),.198,ash,5);
  for(const [l,r] of [[0,.484],[w-.484,w]])f.panel(l,r,3.523,12.492,0,clay);
  f.panel(0,w,12.492,13.22,0,clay);
  opening(f,0,w,-.117,3.523,c-.924,c+.924,.882,2.286,rubble);
  tracery(f,c-.924,c+.924,.882,2.286,2);
}
function southWing(){
  const plan=[[-368.78,231.683],[-368.78,272.433],[-365.34,272.433],[-365.34,280.59],[-349.18,280.12],
    [-349.18,272.524],[-345.238,268.833],[-320.233,268.833],[-316.3,272.511],[-316.3,280.326],
    [-299.35,280.998],[-299.35,272.484],[-296.863,272.484],[-296.863,264.411],[-295.957,264.411],
    [-295.957,257.268],[-296.863,257.268],[-296.863,231.727],[-316.827,231.727],[-316.827,227.169],
    [-329.041,227.169],[-329.041,226.071],[-336.487,226.071],[-336.487,227.169],[-349.492,227.169],[-349.492,231.683]];
  plate(plan,13.22,zincRoof);
  faces(plan,(f,i)=>{
    const w=f.width;
    if(i===3||i===9)return;
    if(i===21||i===14)frontispiece(f);
    else if([17,19,23,25].includes(i)){
      const n=i===17||i===25?4:3;
      for(let j=0;j<n;j++){
        const g=shift(f,0,j*w/n,(j+1)*w/n);
        if((j===1||j===n-1)&&g.width>4.72)harbordLight(g);
        else for(const [z,h] of [[0,3.45],[3.45,8.241],[8.241,13.22]]){
          const x=g.width/2,r=z?.247:.804;
          opening(g,0,g.width,z,h,x-r,x+r,z+.963,h-.814,z?clay:rubble);
          tracery(g,x-r,x+r,z+.963,h-.814,z?1:2);
        }
      }
    }else if(w>4) court(f,0,13.22,{0:8,5:1,6:5,7:1,12:2,16:5}[i]||1,clay,false);
    else f.panel(0,w,-.083,13.22,0,clay);
    f.ledge(0,w,13.114,13.418,-.094,.159,pale);
  });
  B(-345.292,227.21,13.211,-320.675,265.003,13.725,ash);
  const solar=new M(0x475360,.415);
  for(const [x,y,n,m,z] of [[-340.749,231.119,8,9,13.725],[-365.392,232.943,6,3,13.22],[-365.392,241.399,6,3,13.22],[-365.392,249.273,6,3,13.22],[-365.392,257.115,6,3,13.22],[-313.049,232.971,6,3,13.22],[-313.049,241.384,6,3,13.22],[-313.049,249.364,6,3,13.22]]){
    B(x-.132,y-.134,z-.024,x+n*2.011,y+m*2.107,z+.178,metal);
    for(let a=0;a<n;a++)for(let b=0;b<m;b++){
      const l=x+a*2.011,t=y+b*2.107;
      quad(v(l,t,z+.179),v(l+1.93,t,z+.179),v(l+1.93,t+2.024,z+.293),v(l,t+2.024,z+.293),solar);
    }
  }
}

