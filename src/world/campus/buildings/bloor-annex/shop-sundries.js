// One display run per lease. Keep the sightline over the lower tables to
// the aisle stock. Distances and stock selections are estimates.
import {B,v,rod,panel,cream,zinc,lead,brass,oak,pair,glazing} from '../bloor/detail.js';
import {colour,metal,ebony,bone,lemon,wine,jade,luminous,cool,paints,bar,disc,globe,frame,leaf,maple} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {card,bottle,counter,register,plant} from './shop-room.js';
const orange=colour(0xf7a139,1.29),cane=colour(0xc28c4e,.0218),slate=colour(0x26282a,.42);
export function scotty(p){
  const [[l,r]]=p.windows;
  const x=(l+r)/2;
  B(l+.056,.337,1.031,r-.044,.937,1.135,maple);
  for(const u of [l+.106,r-.106])B(u-.046,.389,.18,u+.046,.905,1.054,oak);
  for(let j=0;j<3;j++){
    const q=l+(r-l)*(j+.5)/3;
    bar(q,1.095,.914,.066,.204,maple,12);
    for(const s of pair)for(const k of pair){
      rod(v(q+s*.176,1.095+k*.164,.183),v(q+s*.105,1.095+k*.105,.93),.012,ebony,5);
      rod(v(q+s*.138,1.095+k*.136,.512),v(q-s*.138,1.095+k*.136,.512),.009,ebony,4);
    }
    const z=2.026+.117*(j%2),y=.608;
    bar(q,y,z+.387,p.head-z-.387,.008,metal);
    bar(q,y,z+.109,.224,.047,luminous,7,.028);
    for(let i=0;i<14;i++){
      const a=i*Math.PI/7;
      rod(v(q+.175*Math.cos(a),y+.175*Math.sin(a),z),v(q+.046*Math.cos(a+.32),y+.046*Math.sin(a+.32),z+.396),.009,cane,4);
      for(const t of [0,.109,.269]){
        const radius=.173-.325*t;
        rod(v(q+radius*Math.cos(a),y+radius*Math.sin(a),z+t),v(q+radius*Math.cos(a+Math.PI/7),y+radius*Math.sin(a+Math.PI/7),z+t),.008,cane,4);
      }
    }
  }
  // Hot pass with fluted timber front, two warming wells and light boxes.
  counter(.37,p.b-.284,3.36,1.078,oak,ebony,'slat');
  register(p.b-.733,3.673);
  for(let j=0;j<3;j++){
    const a=.266+1.24*j;
    B(a,4.126,1.836,a+1.167,4.217,2.527,ebony);
    panel(a+.033,a+1.136,4.104,1.884,2.479,orange);
    type(['BOWLS','SANDWICHES','ROTI'][j],a+.602,4.082,2.357,.742,.093,ebony,0,.022);
    for(let i=0;i<4;i++){
      disc(a+.169,4.072,1.972+.076*i,.031,paints[i+2],8);
      B(a+.232,4.074,1.955+.076*i,a+.863+i*.041,4.109,1.974+.076*i,bone);
    }
  }
  for(let j=0;j<2;j++){
    const a=.72+.777*j;
    B(a,3.417,1.09,a+.667,3.834,1.176,zinc);
    for(let i=0;i<10;i++)bar(a+.097+.122*(i%5),3.545+.147*(i%2),1.175,.081,.064,j?leaf:paints[6],6,.039);
  }
  // Coloured mural and pass-through hatch. No photograph on the wall.
  B(.124,5.944,.365,p.b-.156,6.001,2.58,slate);
  for(let j=0;j<44;j++){
    const u=.43+((j*7)%11)*.337,z=.703+Math.floor(j/11)*.491+Math.sin(j)*.127;
    disc(u,5.93-j*.001,z,.171+.044*(j%3),paints[(j*7)%12],8,.833);
  }
  type('scottybons',x-.326,5.814,1.687,2.457,.368,luminous,1,.048);
  for(let j=0;j<4;j++){
    const u=p.b-.39;
    B(u-.257,1.52,.527+.387*j,u+.263,2.811,.568+.387*j,metal);
    for(let i=0;i<4;i++)B(u-.194,1.57+i*.306,.57+.387*j,u+.184,1.843+i*.306,.777+.387*j,i%2?bone:cane);
  }
}

function cookware(x,y,z,i){
  if(i%3===1){
    for(let j=0;j<4;j++)bar(x,y,z+j*.039,.084,.104,j%2?cool:cream,10,.163);
  }else{
    bar(x,y,z,.157,.128,i%2?lead:zinc,10,.153);
    bar(x,y,z+.157,.027,.157,metal,10);
    bar(x,y,z+.184,.043,.037,ebony);
    for(const s of pair)rod(v(x+s*.146,y,z+.117),v(x+s*.208,y,z+.165),.019,ebony,5);
  }
}
function cooler(l,r){
  const n=Math.max(1,Math.floor((r-l)/.795)),d=(r-l)/n;
  for(let k=0;k<n;k++){
    const x=l+k*d;
    B(x,.827,.199,x+d,.939,2.406,metal);
    frame(x,x+d,.398,.262,2.372,.043,ebony,.451);
    B(x,.382,2.195,x+d,.692,2.384,k%2?jade:wine);
    B(x+.044,.455,2.134,x+d-.044,.599,2.182,cool);
    for(let j=0;j<5;j++){
      const z=.383+j*.348;
      B(x+.018,.452,z,x+d-.016,.828,z+.029,zinc);
      for(let i=0;i<5;i++){
        const a=x+(i+.5)*d/5,m=paints[(k*5+j*2+Math.floor(i/3))%12];
        if((j+k)%3)bottle(a,.563,z+.03,.253,m,j%2?bone:lemon);
        else{
          bar(a,.571,z+.029,.148,.051,m);
          bar(a,.571,z+.177,.014,.048,zinc);
          disc(a,.518,z+.103,.029,bone,8);
        }
      }
    }
    panel(x+.036,x+d-.036,.413,.316,2.166,glazing(-7));
    B(x+.073,.331,.963,x+.105,.371,1.574,zinc);
    for(const z of [.976,1.56])B(x+.075,.357,z,x+.106,.419,z+.018,zinc);
  }
}

export function sundries(p){
  if(p.no!==512&&p.no!==535&&p.no!==564)return false;
  for(const [j,[l,r]]of p.windows.entries()){
    if(p.no===535){cooler(l+.047,r-.043);continue;}
    const aisles=p.no===564?3:5,step=(r-l-.132)/aisles;
    for(let i=0;i<aisles;i++){
      const a=l+.086+i*step,b=a+step-.071;
      const use=p.no===564?(j?2:0):[[1,3,1,0,2],[3,2,0,1,3]][j][i];
      const levels=[4,3,4,2][use];
      const base=.351+((i+j)%3)*.087;
      for(const u of [a+.031,b-.031])B(u-.023,.689,.19,u+.023,.776,base+.38*levels,lead);
      for(let k=0;k<levels;k++){
        const z=base+k*.38;
        B(a,.396,z,b,.788,z+.035,j?zinc:cream);
        B(a,.389,z-.019,b,.414,z+.017,p.sign);
        const n=Math.max(1,Math.floor((b-a)/(use===0?.437:use===2?.205:.297)));
        for(let t=0;t<n;t++){
          const u=a+(t+.5)*(b-a)/n,m=paints[(i*3+t+k*7+4*j)%12];
          if(use===0) cookware(u,.599,z+.036,t+k);
          else if(use===1){
            B(u-.124,.454,z+.039,u+.112,.693,z+.279,m);
            disc(u,.452,z+.171,.081,bone,9);
            for(let h=0;h<3;h++)disc(u+.032*(h-1),.442,z+.169+.024*(h%2),.024,paints[6],6);
          }else if(use===2){
            bar(u,.582,z+.038,.202,.081,m,8,.072);
            bar(u,.582,z+.24,.041,.071,m,8,.03);
            bar(u,.582,z+.281,.035,.031,bone);
            B(u-.034,.564,z+.304,u+.068,.601,z+.326,metal);
            disc(u,.502,z+.144,.05,bone,8);
          }else{
            bar(u,.604,z+.038,.142,.078,m,9,.127);
            bar(u,.604,z+.169,.027,.135,metal,9);
            for(let g=0;g<3;g++)globe(u+.067*(g-1),.61,z+.231+.035*(g%2),.061,leaf,5,1.417);
          }
        }
      }
      card(a+.17,.373,base+.018,.174,.104);
      if(use===3)plant((a+b)/2,1.212,.182,.953,p.sign);
    }
  }
  return true;
}
