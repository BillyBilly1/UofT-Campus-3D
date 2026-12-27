// 400–408 Bloor St W. The three two-storey slate bays alternate with
// pairs of sash windows. Measured from the 404 rental view, not from
// the present storefront names. Local +y extends through the front wall.
import {B,v,X,Y,Z,face,place,quad,rod,panel,glazing,cream,lead,zinc,brass,oak} from '../bloor/detail.js';
import {colour} from './shop-millwork.js';
const iron=colour(0x333333,.38), bronze=colour(0x534b42,.4),lip=colour(0x6c6863,.34),
  blind=colour(0x887966,.32),cloth=colour(0xa39b89,.4),granite=colour(0xcac0ad,.0212),
  slate=[0x574f49,0x70665b,0x675d54,0x635c56,0x5c5350].map(c=>colour(c,.0214)),
  chip=[0xaa694b,0x8e4f37,0x834132,0xcf9371,0x995236].map(c=>colour(c,.0215));
function valance(w,h){
  B(0,-.423,h-.31,w,.16,h-.162,bronze);
  B(0,-.573,h-.21,w,.19,h+.122,iron);
  B(0,-.588,h+.121,w,.24,h+.153,zinc);
  B(0,-.605,h-.259,w,.16,h-.199,lip);
  B(0,-.483,h-.351,w,-.289,h-.313,iron);
  for(let i=0;i<3;i++){
    const a=w*i/3,b=w*(i+1)/3;
    B(a+.007,-.599,h-.184,b-.007,-.558,h+.11,bronze);
    B(a+.004,-.615,h-.206,a+.026,-.476,h+.131,lip);
  }
  for(let i=0;i<7;i++){
    const x=w*(i+.5)/7;
    B(x-.096,-.469,h-.431,x+.096,.022,h-.307,bronze);
    B(x-.078,-.383,h-.471,x+.078,.021,h-.414,iron);
  }
}
function recess(w,y,s,t,id,projected){
  const deep=projected?1.53:1.91,centre=w*.5;
  const plaster=colour([0x665149,0x544843,0x645447,0x51443c][id%4],.37916+id%3*.00005);
  panel(0,w,deep,s,t,plaster);
  for(const x of [0,w])face(v(x,0,s),Y.scale(deep),Z.scale(t-s),bronze);
  B(0,.043,s-.048,w,deep,s,oak);
  B(0,.043,t,w,deep,t+.045,plaster);
  panel(0,w,y,s,t,glazing(-7));
  for(const x of [.014,w-.072]){
    B(x,y-.074,s,x+.058,y+.044,t,iron);
    B(x+.016,y-.09,s+.014,x+.033,y-.056,t-.015,lip);
  }
  for(const z of [s,(s+t)*.5,t-.052])B(.013,y-.061,z,w-.015,y+.021,z+.051,iron);
  B(centre-.082,y-.081,s+.058,centre+.082,y-.009,s+.079,brass);
  if(id%3===1){
    const n=id%2?14:21;
    for(let j=0;j<n;j++){
      const z=t-.142-j*.078;
      quad(v(.031,y+.166,z),v(w-.038,y+.166,z),v(w-.038,y+.192,z+.071),v(.031,y+.192,z+.071),j%4?blind:lip);
    }
  }else{
    const pitch=w*(.14+.065*(id%4))/5;
    for(let i=0;i<5;i++)for(const k of [-1,1]){
      const a=(k<0?w-.046:.046)+k*pitch*i;
      quad(v(a,y+.172+i%2*.063,s),v(a+k*pitch,y+.235-i%2*.063,s),
        v(a+k*pitch,y+.235-i%2*.063,t),v(a,y+.172+i%2*.063,t),i%2?cloth:blind);
    }
    B(.102,.684,s+.042,w-.111,.821,s+.116,bronze);
  }
}
// Pair of independent punched windows below a single lintel.
function paired(no,w,z,h,m){
  const l=w*.219,r=w*.783,bw=w*.209;
  for(const [a,b]of [[0,l],[l+bw,r-bw],[r,w]])B(a,0,z,b,.277,h,m);
  for(const [k,s,t]of [[0,4.313,6.026],[1,7.202,8.899]]){
    for(const a of [l,r-bw]){
      B(a,0,k?6.361:z,a+bw,.272,s,m);
      B(a,0,t,a+bw,.272,k?h:6.361,m);
      place(v(a,0),X,()=>recess(bw,.191,s,t,no+k*3+(a===l?0:1),false));
    }
    B(l-.348,-.123,s-.136,r+.336,.211,s+.019,granite);
    B(l-.328,-.086,s-.161,r+.322,.139,s-.128,bronze);
    for(let i=0;i<2;i++){
      const a=l-.334+(w*.5-l+.334)*i;
      B(a,-.093,t,a+w*.5-l+.329,.178,t+.261,granite);
      B(a,-.115,t+.218,a+w*.5-l+.33,.084,t+.264,cream);
    }
  }
  for(let j=0;j<61;j++)for(let i=0;i<21;i++){
    const x=.035+(i+.48*(j%2))*(w-.073)/21,a=z+.034+j*.094;
    if(x+.19>w||a>h-.46)continue;
    if(x+.21>=l&&x<=r&&((a>=4.22&&a<6.289)||(a>7.109&&a<9.187)))continue;
    if((i*3+j*5+no)%11<5)continue;
    B(x,-.008-(i%3)*.002,a,x+.179,.014,a+.071,chip[(i*7+j*j+no)%5]);
  }
  // The loop of pale paint is specific to the west shop, near the old
  // embossed fixing for a sign. There is no corresponding mark on 402.
  if(no===406)for(let i=0;i<76;i++){
    const t=1.24+i*.048,x=.952+.827*Math.cos(t),s=7.952+.953*Math.sin(t);
    if(x>l-.063)continue;
    B(x-.018,-.024,s,x+.022+(i%4)*.015,-.011,s+.034+(i%3)*.019,i%4?granite:chip[3]);
  }
  const x=no===406?.489:w-.537,high=no===406?5.201:6.819;
  rod(v(x,-.144,z),v(x,-.144,high),.034,iron,8);
  rod(v(x,-.144,high),v(x-.118,-.024,high+.121),.033,bronze,7);
  for(let s=z+.27;s<high;s+=.704)B(x-.059,-.194,s,x+.055,.044,s+.034,lip);
}
function shingleStrip(w,s,t,id){
  B(0,-.011,s,w,.183,t,iron);
  const rows=Math.max(1,Math.round((t-s)/.191)),nx=Math.max(2,Math.round(w/.234));
  for(let j=0;j<rows;j++)for(let i=0;i<nx+j%2;i++){
    const l=Math.max(0,(i-.5*(j%2))*w/nx),r=Math.min(w,(i+1-.5*(j%2))*w/nx);
    const a=s+j*(t-s)/rows,b=a+(t-s)/rows;
    B(l+.004,-.052-(i%2)*.003,a+.003,r-.003,.012,b-.004,slate[(j*j+i*3+id)%5]);
    B(l+.005,-.063,a+.002,r-.005,-.049,a+.021,slate[(i+id)%5]);
  }
}
function projecting(no,w,z,h,m){
  const width=no===400?2.925:no===404?2.739:2.684;
  const centre=no===400?w*.395:no===408?w*.562:w*.502,l=centre-width*.5,r=centre+width*.5;
  const delta=width*.245,d=no===404?.577:no===400?.551:.523;
  const p=[[l,.003],[l+delta,-d],[r-delta,-d],[r,.003]];
  for(const [a,b]of [[0,l],[r,w]])B(a,0,z,b,.28,h,m);
  for(let j=0;j<3;j++){
    const [x,y]=p[j],dx=p[j+1][0]-x,dy=p[j+1][1]-y,len=Math.hypot(dx,dy);
    place(v(x,y),v(dx/len,dy/len,0),()=>{
      for(const [a,b]of [[z,4.411],[6.073,7.326],[9.028,h-.352]])shingleStrip(len,a,b,no+j);
      for(const [s,t]of [[4.411,6.073],[7.326,9.028]]){
        recess(len,.082,s,t,no+j+(s>7?4:0),true);
        B(0,-.128,s-.119,len,.168,s+.011,iron);
        B(0,-.086,t-.025,len,.146,t+.038,bronze);
        if(j===1)B(.071,.014,s+.042,len-.064,.072,s+.064,lip);
      }
      B(0,-.112,h-.428,len,.176,h-.28,bronze);
    });
  }
  for(const [x,y]of p)B(x-.032,y-.069,z,x+.036,y+.133,h-.296,iron);
  for(const [a,b]of [[z,4.354],[6.102,7.245],[9.045,h-.209]])
    B(l,.068,a,r,.352,b,m);
  B(l,-d+.015,h-.381,r,.124,h-.128,lead);
  if(no===404){
    // Former tenant plaque between floors. Retain the support and
    // chipped paint without putting an obsolete shop name on the wall.
    B(centre-.617,-d-.089,6.226,centre+.617,-d-.027,7.212,granite);
    for(const x of [centre-.57,centre+.57])for(const y of [6.279,7.151])
      B(x-.014,-d-.112,y,x+.014,-d-.073,y+.023,bronze);
    for(const x of [w-.273,.201]){
      rod(v(x,-.121,z+.024),v(x,-.121,7.017),.025,zinc,6);
      for(let i=0;i<4;i++)B(x-.042,-.156,4.093+i*.836,x+.053,.003,4.124+i*.836,iron);
    }
  }
}
export function brunswickUpper(no,w,z,h,m){
  if(no===402||no===406)paired(no,w,z,h,m);
  else projecting(no,w,z,h,m);
  valance(w,h);
  B(.002,-.126,z-.017,w-.002,.107,z+.119,iron);
  B(.004,-.184,z+.101,w-.003,.078,z+.144,lip);
}
