// Exterior oak doors, steel outer stringers, masonry steps and lamp
// groups reconstructed from MLS C3476385 front/oblique photographs.
import { B,M,v,quad,tri,panel,rod,glazing,Z,brass,zinc,oak } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { westStairAt,westToe,westGardens } from './irwin-west-site.js';
import { faceBrick,roofSlate } from '../../../../../engine/materials/masonry.js';
export const brick=new M(0x9f5235,faceBrick),red=new M(0x975333,faceBrick);
export const stone=new M(0xb5a18a,.0216),ashlar=new M(0xc3af95,.0216),shadow=new M(0x564c4a,.37928);
export const oxide=new M(0x427a7c,.463),patina=new M(0x42797d,.346),marine=new M(0x366365,.43);
export const white=new M(0xd9d8cb,.39),ink=new M(0x302d30,.444),warm=new M(0xffe1ad,1.571);
export const glass=glazing(-7),lens=glazing(-8),slate=new M(0x5e564f,roofSlate);
const silver=new M(0x779398,.451),wood=new M(0x79462b,.396),walnut=new M(0x603825,.381),granite=new M(0x918680,.0216);
const burgundy=new M(0x7e3933,.407),rose=new M(0xb57366,.372),ivory=new M(0xcbbbab,.37943);
const leaf=new M(0x47603c,.361),bush=new M(0x5c7041,.382),soil=new M(0x574836,.0214),dark=new M(0x322d2a,.431);
export function lamp(x,d,z,s=.13){
  rod(v(x,d,z),v(x,d,z+.075),s*.543,ink,7,s*.971);
  rod(v(x,d,z+.075),v(x,d,z+.253),s*.831,warm,6,s*.915);
  rod(v(x,d,z+.223),v(x,d,z+.335),s*1.144,dark,6,.013);
  for(let j=0;j<6;j++){
    const u=x+s*.87*Math.cos(j*Math.PI/3),y=d+s*.87*Math.sin(j*Math.PI/3);
    rod(v(u,y,z+.072),v(u,y,z+.224),.009,ink,4);
  }
}
function entryRoom(x,z,width,no){
  const l=x-width*.5,r=x+width*.5;
  B(l,.149,z-.038,r,3.813,z+.014,stone);
  B(l,.158,z+2.652,r,3.883,z+2.731,white);
  for(const u of [l,r])B(u-.032,.226,z,u+.028,3.865,z+2.738,ivory);
  panel(l,r,3.72,z,z+2.693,shadow);
  B(x-.177,1.448,z+2.572,x+.161,1.741,z+2.66,warm);
  if(no===25){
    for(let j=0;j<7;j++){
      const y=1.718+j*.281,h=z+.177*(j+1);
      B(x,y,z,r-.032,y+.288,h,burgundy);
      B(x-.014,y-.018,h-.026,r-.024,y+.049,h+.005,rose);
    }
    B(l+.027,.887,z+.732,l+.311,1.661,z+.793,walnut);
    for(const a of [l+.087,l+.27])for(const d of [1.011,1.534])B(a-.017,d-.016,z,a+.018,d+.017,z+.754,walnut);
    B(l+.012,1.051,z+1.037,l+.077,1.716,z+1.896,wood);
    B(l+.071,1.113,z+1.097,l+.089,1.669,z+1.814,zinc);
  }else{
    for(const y of [1.326,2.131,3.017])B(r-.095,y,z+1.176,r+.011,y+.486,z+1.852,wood);
    B(l+.029,1.421,z+.031,l+.367,2.386,z+.598,oak);
  }
}
export function door(e){
  const {no,door:x,base,count,rise}=e,z=base+count*rise,t=z+2.161,skin=no===23?ink:no===29?walnut:wood;
  const w=1.034,l=x-.517,r=x+.517;
  entryRoom(x,z,w,no);
  for(const u of [l,r])B(u-.058,.082,z,u+.057,.317,t+.379,skin);
  for(const h of [z+.062,t-.035,t+.289])B(l-.069,.059,h-.053,r+.066,.331,h+.043,skin);
  B(l,.118,z+.037,r,.286,z+.824,skin);
  for(const u of [x-.223,x+.223]){
    B(u-.178,.082,z+.141,u+.176,.193,z+.714,walnut);
    B(u-.132,.064,z+.193,u+.126,.156,z+.664,skin);
  }
  for(const u of [l+.074,r-.072])B(u-.068,.093,z+.743,u+.067,.263,t,skin);
  panel(l+.092,r-.094,.191,z+.779,t-.126,lens);
  panel(l+.039,r-.033,.178,t-.004,t+.282,glass);
  B(l,.129,t-.149,r,.271,t-.035,skin);
  B(l,.064,z+.773,r,.226,z+.873,skin);
  for(const s of [-1,1])for(let j=-1;j<=1;j++){
    const u=x+j*.176;
    rod(v(u,.153,z+.977),v(u+s*.157,.153,z+1.441),.008,brass,5);
    rod(v(u+s*.157,.153,z+1.441),v(u,.153,z+1.912),.008,brass,5);
  }
  rod(v(r-.091,.091,z+.913),v(r-.091,-.029,z+.913),.039,brass,7);
  rod(v(r-.091,-.035,z+.861),v(r-.091,-.035,z+1.086),.017,brass,6);
  const plate=no===23||no===27?r+.176:l-.217,h=no===23||no===27?1.165:1.542;
  B(plate-.129,-.099,z+h-.059,plate+.133,.046,z+h+.162,ink);
  label(String(no),plate,-.124,z+h,.196,.105,white);
  lamp(r+.196,-.149,z+1.549);
}
function stairs(e){
  const {r,count,going,base,rise,landing,door:x,no}=e;
  const top=base+count*rise;
  B(x-r,-landing,.094,x+r,.285,top,granite);
  const pt=(t,s,z)=>v(westStairAt(e,t)+s*r,-landing-going*count*t,z);
  const outer=no===29?oxide:silver;
  for(let i=0;i<count;i++){
    const a=i/count,b=(i+1)/count,h=top-i*rise;
    const upper=side=>pt(a,side,h),lower=side=>pt(b,side,h);
    quad(upper(-1),lower(-1),lower(1),upper(1),stone);
    quad(lower(-1),pt(b,-1,h-rise),pt(b,1,h-rise),lower(1),granite);
    rod(lower(-1),lower(1),.018,ashlar,6);
    for(const side of [-1,1]){
      quad(upper(side),pt(a,side,.111),pt(b,side,.111),lower(side),granite);
      if(count<2)continue;
      rod(pt(a,side,h+.986),pt(b,side,h-rise+.986),.031,outer,7);
      rod(pt(a,side,h+.138),pt(b,side,h-rise+.138),.022,outer,6);
      for(let k=0;k<2;k++){
        const t=(i+k*.5)/count;
        rod(pt(t,side,h-.056),pt(t,side,h+.991-k*.5*rise),k===0?.017:.012,outer,5);
      }
    }
  }
  if(count<2)return;
  for(const side of [-1,1]){
    for(const h of [.111,.986])rod(pt(0,side,top+h),v(x+side*r,-.073,top+h),.028,outer,7);
    for(let i=0;i<6;i++){
      const u=x+side*r,y=-landing+landing*(i+1)/7;
      rod(v(u,y,top+.094),v(u,y,top+.995),.014,outer,5);
    }
    rod(pt(1,side,base-.028),pt(1,side,base+1.032),.04,outer,7);
    rod(pt(1,side,base+.982),pt(1,side,base+1.091),.068,outer,8,.025);
  }
}
function hedge(e){
  const bed=westGardens.find(([n])=>n===e.no);
  if(!bed)return;
  const [,l,y,r,d]=bed,h=e.no===23?.49:.871;
  B(l,y,.131,r,d,.372,soil);
  for(const t of [l,r])B(t-.048,y-.058,.11,t+.049,d+.065,.451,granite);
  for(const t of [y,d])B(l,t-.043,.116,r,t+.036,.461,stone);
  const n=Math.ceil((r-l)*(d-y)*33);
  for(let j=0;j<n;j++){
    const u=l+.074+(r-l-.145)*(.5+.484*Math.sin(j*2.472)),a=y+.114+(d-y-.229)*(.5+.497*Math.cos(j*3.035));
    const k=.293+h*(.778+.227*Math.sin(j*1.191));
    rod(v(u,a,.329),v(u,a,k),.089,j%3?leaf:bush,6,.142);
    for(let i=0;i<4;i++){
      const t=i*1.572+j;
      const q=v(u+.236*Math.cos(t),a+.245*Math.sin(t),k+.071);
      const n=v(.064*Math.sin(t),-.064*Math.cos(t),.083);
      tri(v(u,a,k),q.add(n),q.sub(n),i===1?bush:leaf);
    }
  }
  if(e.no===25){
    const x=(l+r)*.5,t=y+.321;
    rod(v(x,t,.312),v(x,t,2.182),.051,ink,9);
    rod(v(x,t,1.973),v(x,t,2.277),.091,dark,9,.117);
    for(const s of [-1,1]){
      rod(v(x,t,2.12),v(x+s*.305,t,2.264),.036,dark,7);
      lamp(x+s*.305,t,2.234,.139);
    }
    lamp(x,t,2.427,.153);
  }
}
export function drive(e,w){
  const {no,bay:x}=e;
  B(-.008,-7.459,.108,w+.006,.155,.201,granite);
  for(let j=0;j<13;j++){
    const y=-7.398+j*.593;
    B(.012,y,.198,w-.014,y+.018,.208,stone);
    for(let i=0;i<7;i++){
      const u=(i+(j%2?.476:0))*w/7;
      if(u>.082)B(u,y,.199,u+.017,y+.593,.207,stone);
    }
  }
  stairs(e);hedge(e);
  B(x-1.243,.112,.146,x+1.247,.286,2.559,no===23?marine:oxide);
  for(let j=0;j<5;j++)for(let i=0;i<4;i++){
    const u=x-1.192+i*.598,z=.251+j*.441;
    B(u,.061,z,u+.557,.127,z+.409,marine);
    B(u+.036,.042,z+.027,u+.521,.099,z+.374,patina);
    B(u+.068,.051,z+.053,u+.493,.081,z+.351,oxide);
  }
  B(x-1.324,-.065,2.474,x+1.318,.25,2.634,ink);
  for(const u of [x-1.27,x+1.27])B(u-.051,.024,.123,u+.048,.326,2.525,marine);
}
