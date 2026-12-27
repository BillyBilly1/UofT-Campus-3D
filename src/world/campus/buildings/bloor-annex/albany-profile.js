// Photo register and inferred dimensions in docs/bloor-albany-profile.md.
// Coordinates are measured inside the local parcel. The registered civic
// widths, roof setbacks and party-wall offsets are unchanged.
import {B,v,rod,span,quad,tri,panel,place,Y,glazing,zinc,ash,brass,lead,oak,cream,emitter,pair} from '../bloor/detail.js';
import {typeLine as type} from './shop-type.js';
import {millwork,colour,bar,disc,loop,frame,globe,ebony,metal,luminous,cool,bone,maple,walnut,lemon,leaf,jade,wine,paints} from './shop-millwork.js';
import {shell,register,card,bottle,plant,counter} from './shop-room.js';

const steel=colour(0xbabdc0,.423),paper=colour(0xf4f3ed,.28),white=colour(0xfff7eb,1.374),glass=glazing(-7);
const ochre=colour(0xca8348,.0218),rose=colour(0xd32b37,1.18),blue=colour(0x2149a2,1.367);
const green=colour(0x79bf48,1.31),mint=colour(0xabccca,.36),slate=colour(0x37383e,.43);
const orange=colour(0xde581e,1.14),plum=colour(0x392438),buff=colour(0xc8b19b,.368);
const sky=colour(0x668fa5,.47),porcelain=colour(0xece6d9,.39),rim=colour(0x56433f,.42);
const dot=(x,y,z,r,m)=>disc(x,y,z,r,m,10);
function stroke(x,y,z,k,m,t,...points){
  const q=i=>v(x+points[i]*k,y,z+points[i+1]*k);
  for(let i=2;i<points.length;i+=2)rod(q(i-2),q(i),t*k,m,5);
}
function fan(x,z){
  B(x-.286,-.331,z,x+.286,.262,z+.344,cream);
  B(x-.261,-.343,z+.029,x+.147,-.329,z+.32,metal);
  for(let i=0;i<8;i++)B(x-.258,-.364,z+.041+i*.035,x+.151,-.339,z+.051+i*.035,steel);
  for(const h of [.089,.224])dot(x+.215,-.349,z+h,.033,zinc);
  for(const t of pair)rod(v(x+t*.22,-.303,z),v(x+t*.22,-.032,z-.226),.016,zinc,5);
}
// The clear lights of the two bay windows have real joints and deep returns.
// Pin bars only occur on the white sash of 488.
function light(l,r,y,s,t,m,kind=0){
  const mid=(l+r)/2;
  panel(l,r,y,s,t,glass);
  frame(l,r,y-.064,s,t,.058,m,.107);
  if(kind===3)return;
  const h=s+(t-s)*(kind===1?.479:.327);
  B(l,y-.05,h-.026,r,y+.017,h+.027,m);
  if(kind===1){
    for(let i=1;i<3;i++){
      const x=l+(r-l)*i/3;
      B(x-.009,y-.034,s+.049,x+.009,y+.006,t-.046,m);
    }
    for(let i=1;i<6;i++)if(i!==3)B(l+.046,y-.037,s+(t-s)*i/6-.009,r-.045,y-.002,s+(t-s)*i/6+.009,m);
  }else if(kind===2){
    for(const d of [-1,0,1]){
      const x=mid+d*(r-l)/4;
      B(x-.023,y-.044,s,x+.023,y+.018,h,rim);
    }
  }else B(mid-.022,y-.046,s,mid+.022,y+.013,h,m);
}
function upperRoom(l,r,s,t,night,blind){
  const deep=2.653,z=s-.29,h=t+.11;
  B(l,.013,z,r,deep,z+.078,walnut);
  B(l,.013,h,r,deep,h+.076,cream);
  for(const x of [l,r-.044])B(x,.012,z,x+.044,deep,h,lead);
  B(l,deep,z,r,deep+.106,h,night?ash:buff);
  B(l+.228,deep-.498,z+.076,r-.207,deep-.006,z+.758,night?walnut:cream);
  for(let x=l+.359;x<r-.361;x+=.445){
    B(x-.147,deep-.513,z+.19,x+.203,deep-.494,z+.688,night?oak:bone);
    dot(x+.029,deep-.52,z+.605,.015,metal);
  }
  if(blind)for(let j=0;j<blind;j++)B(l+.026,.286,t-.078-j*.056,r-.027,.322,t-.032-j*.056,night?zinc:porcelain);
  else for(let i=0;i<16;i++){
    const x=l+.05+i*.046;
    quad(v(x,.278+.048*(i%2),z+.108),v(x+.046,.326-.048*(i%2),z+.108),
      v(x+.046,.326-.048*(i%2),t+.062),v(x,.278+.048*(i%2),t+.062),bone);
  }
}
function bay(w,z,t,fuzz,m){
  const l=.244*w,r=w-l,d=fuzz?.549:.483,s=z+.481,h=t-.569;
  const trim=fuzz?porcelain:buff;
  panel(l,r,0,z,s,m);panel(l,r,0,h,t,m);
  upperRoom(l,r,s,h,fuzz,fuzz?0:5);
  const p=[[l,0],[l+.136*w,-d],[r-.136*w,-d],[r,0]];
  for(let j=0;j<3;j++)span(p[j],p[j+1],u=>{
    B(-.053,-.087,z+.025,u+.049,.078,s+.041,trim);
    B(-.107,-.127,h-.024,u+.101,.116,h+.103,trim);
    B(-.142,-.214,h+.092,u+.142,.123,h+.168,trim);
    B(-.158,-.236,h+.156,u+.159,.124,h+.184,lead);
    for(let x=.016;x<u;x+=.114)B(x,-.103,z+.037,x+.012,-.079,s-.029,fuzz?cream:rim);
    for(const x of [0,u])B(x-.055,-.104,s-.019,x+.055,.084,h+.011,trim);
    for(const a of [s,h-.048])B(-.061,-.148,a-.042,u+.062,.036,a+.034,trim);
    light(0,u,.003,s,h,fuzz?porcelain:rim,fuzz?1:j===1?3:0);
    if(!fuzz&&j===1)panel(.05,u-.05,.045,s+.078,h-.197,bone);
  });
  for(const a of [s,h])quad(...p.map(q=>v(...q,a)),trim);
}
function masonryRow(no,w,z,h,m){
  const fuzz=no===488,ii=no===490,sushi=no===486,cut=(z+h)/2;
  const stone=colour(0xb8a187,.0212),pale=colour(0xd9cbb0,.0212),clay=colour(0x944738,.0215);
  const l=sushi?.256*w:.241*w,r=w-l;
  for(const [a,b]of [[0,l],[r,w]]){
    panel(a,b,0,z,h,m);
    if(sushi)for(let t=z+.22;t<h;t+=.273){
      B(a+.011,-.026,t,b-.007,.026,t+.263,Math.round(10*t)%5?colour(0x986948):colour(0xa67854));
      panel((a+b)/2,(a+b)/2+.01,-.032,t,t+.261,oak);
    }
    if(ii)for(let x=a+.039;x<b;x+=.101)B(x,-.039,z,x+.013,.01,h-.081,stone);
  }
  if(sushi){
    for(const [lo,hi]of [[z,cut],[cut,h]]){
      const s=lo+.423,t=hi-.897;
      upperRoom(l,r,s,t,lo===z,lo===z?4:0);
      light(l,r,.114,s,t,rim,2);
      fan(lo===z?r-.329:l+.639*(r-l),s+.03);
      for(const [a,b] of [[lo,s],[t,hi]]){
        panel(l,r,0,a,b,ash);
        const n=Math.ceil((b-a)/.086);
        for(let j=0;j<n;j++){
          const c=a+(b-a)*j/n;
          let u=l,k=j;
          while(u<r-.006){
            const q=Math.min(r,u+[.218,.307,.174,.343,.261][(j+2*k)%5]);
            B(u,-.036-(k%3)*.014,c,q-.005,.018,c+(b-a)/n-.006,[cream,buff,pale,stone][(j+3*k)%4]);
            k++;u=q;
          }
        }
      }
    }
    const u=w-.228;
    for(let j=0;j<3;j++)rod(v(u,-.016,z+.46+j*.17),v(u+.07,-.037,h-.09),.009,lead,4);
  }else{
    bay(w,z,cut,fuzz,m);
    const a=.301*w,b=w-a,s=cut+.382,t=h-1.055;
    for(const [x1,x2]of [[l,a],[b,r]])panel(x1,x2,0,cut,h,m);
    panel(a,b,0,cut,s,m);panel(a,b,0,t,h,m);
    upperRoom(a,b,s,t,fuzz,fuzz?9:0);
    for(const d of [0,1])light(a+d*(b-a)/2,a+(d+1)*(b-a)/2,.132,s,t,fuzz?porcelain:rim,fuzz?1:0);
    B(a-.124,-.129,s-.097,b+.124,.191,s+.014,fuzz?porcelain:buff);
    if(fuzz){
      fan(a+.439,s+.063);
      for(let j=0;j<17;j++){
        const pt=(k,q)=>v(a+(b-a)*k/17,-.049,t+.032+.092*Math.sin(k*Math.PI/17)+q);
        quad(pt(j,0),pt(j+.922,0),pt(j+.922,.214),pt(j,.214),j%3?clay:m);
      }
      for(const c of [z+.117,cut+.26,cut+.71,cut+1.16,cut+1.61]){
        const ranges=c<cut?[[.029,l],[r,w-.026]]:[[.029,a],[b,w-.026]];
        for(const [u,v] of ranges)B(u,-.036,c,v,.056,c+.031,walnut);
      }
      B(0,-.147,z,w,.1,z+.101,porcelain);
      B(.029,-.111,h-.184,w-.024,.053,h-.021,metal);
      for(let x=.043;x<w-.23;x+=.236)B(x,-.13,h-.153,x+.224,-.072,h-.064,clay);
      B(.016,-.043,h-.423,w-.031,.056,h-.361,clay);
    }else{
      for(let x=a+.021;x<b;x+=.103){
        B(x,-.039,cut,x+.014,.042,s-.112,stone);B(x,-.039,t,x+.014,.042,h-.117,stone);
      }
      for(let x=l+.021;x<r;x+=.101)B(x,-.038,cut-.563,x+.012,.005,cut,stone);
      B(.013,-.496,h-.164,w-.016,.154,h-.039,buff);
      for(let x=.061;x<w-.096;x+=.113)B(x,-.471,h-.189,x+.017,-.014,h-.157,rim);
      B(.011,-.521,h-.066,w-.017,.182,h+.014,porcelain);
    }
  }
  B(.012,-.081,h-.031,w-.012,.345,h+.063,lead);
}
function office(w,z,h){
  const n=9,dx=w/n,dz=(h-z)/4;
  for(let j=0;j<2;j++){
    const lo=z+2*j*dz;
    B(.029,.131,lo,w-.039,4.392,lo+.113,lead);
    B(.019,4.313,lo,w-.036,4.409,lo+2*dz,sky);
    for(let i=0;i<n;i++){
      const x=dx*i;
      if(i%3===0)B(x+.007,.126,lo,x+.057,4.393,lo+2*dz,sky);
      panel(x,x+dx,.031,lo,lo+2*dz,glazing(-8));
      panel(x+.021,x+dx-.021,.109,lo+.034,lo+.519,sky);
      B(x+.153,1.317,lo+.781,x+dx-.143,2.188,lo+.841,walnut);
      for(const u of [x+.19,x+dx-.203])B(u,1.383,lo+.09,u+.046,2.097,lo+.781,zinc);
      B(x+.417,1.704,lo+.852,x+dx-.39,1.83,lo+1.264,lead);
      for(const t of [1.031,2.837])B(x+.216,t,lo+2*dz-.164,x+dx-.213,t+.111,lo+2*dz-.122,cool);
    }
  }
  for(let i=0;i<=n;i++){
    const x=(w-.057)*i/n;
    B(x,-.063,z,x+.057,.128,h,metal);
    B(x+.014,-.081,z,x+.022,-.052,h,zinc);
  }
  for(let j=0;j<=4;j++){
    const u=z+j*dz;
    B(.005,-.074,u-.025,w-.005,.163,u+.024,metal);
  }
  B(.008,-.105,h-.014,w-.005,.172,h+.079,lead);
}
import {southCrown,southRooms} from './south-evidence.js';
export function albanyUpper(no,w,z,h,n,m){
  if(southCrown(no,w,z,h,m))return true;
  if([486,488,490].includes(no))masonryRow(no,w,z,h,m);
  else if(no===500)office(w,z,h);
  else if(no===492){
    // The projecting Money Mart blade in the old 494 leasing view has
    // gone. Retain the light masonry courses, supports and a capped feed.
    for(let j=0;j<2;j++){
      const lo=z+j*(h-z)/2,t=lo+(h-z)/2;
      const l=w*(j?.317:.256),r=w-l,s=lo+.422,b=t-.663;
      for(const [x,u]of [[0,l],[r,w]])panel(x,u,0,lo,t,m);
      panel(l,r,0,lo,s,m);panel(l,r,0,b,t,m);
      upperRoom(l,r,s,b,j===0,j===0?6:0);
      for(let i=0;i<2;i++)light(l+(r-l)*i/2,l+(r-l)*(i+1)/2,.135,s,b,rim,3);
      for(const x of [l,r])B(x-.041,-.039,s,x+.028,.163,b,buff);
      B(l-.099,-.113,s-.109,r+.099,.21,s,cream);
      B(l-.075,-.068,b,r+.073,.162,b+.117,m);
      for(let i=1;i<6;i++){
        const u=lo+.447*i;
        for(const [a,q] of [[0,l-.025],[r+.027,w]])B(a,-.034,u,q,.024,u+.023,cream);
      }
    }
    B(.006,-.115,h-.097,w-.014,.26,h+.036,lead);
    B(.031,-.186,z,w-.011,.091,z+.118,slate);
    for(const u of [z+.531,z+1.744]){
      B(.318,-.123,u,.496,.069,u+.145,lead);
      for(const t of [.363,.442])dot(t,-.126,u+.071,.014,zinc);
    }
    rod(v(.409,-.041,z+.536),v(.409,-.041,z+1.748),.015,lead,5);
  }else if(no===456){
    const l=.218*w;
    for(const a of [l,w*.601]){
      const b=a+.22*w,s=z+.189,t=h-.499;
      panel(a,b,0,z,s,m);panel(a,b,0,t,h,m);
      light(a,b,.118,s,t,rim);
      upperRoom(a,b,s,t,false,20);
      B(a-.062,-.076,s-.121,b+.054,.224,s+.016,m);
    }
    for(const [a,b]of [[0,l],[l+.22*w,w*.601],[w*.821,w]])panel(a,b,0,z,h,m);
    for(const u of [.114,w-.217])B(u,-.142,z,u+.104,.153,h,m);
    for(let x=.172;x<w-.176;x+=.091)B(x,-.163,z+.015,x+.083,-.021,z+.143,m);
    B(.014,-.186,z,w-.019,.13,z+.05,metal);
    B(.015,-.186,h-.064,w-.019,.23,h+.055,lead);
  }else return false;
  return true;
}

function boxSign({a,b,head,h},m,d=.22){
  B(a+.021,-d,head,b-.021,.168,h-.031,m);
  B(a+.009,-d-.024,h-.047,b-.01,.193,h+.007,lead);
  B(a+.016,-d-.012,head-.019,b-.019,.133,head+.014,metal);
}
function open(x,z,r,edge,neon,y=.266){
  for(const d of pair)bar(x+.51*r*d,y,z+r*.425,2.941-z-r*.425,.007,metal,4);
  loop(x,y,z,r,.016,edge,28,.52);
  type('OPEN',x,y-.024,z,r*1.476,r*.421,neon,1,.016,neon,.14);
}
function landing(p,s){
  // The secondary door runs separately past the restaurant, to the upper
  // floor. Move only the food shop's jamb and keep a continuous landing.
  const {l,r,b,d,head:h}=p,u=r+.128,t=b-.148;
  millwork({...p,b:r+.085});
  B(l,-.069,.156,b,d+.051,.212,s);
  B(r-.063,.078,.189,u,3.467,h,metal);
  B(t,.009,.189,b,4.224,h,lead);
  frame(u,t,d-.021,.213,h,.054,ebony);
  B(u,d-.051,2.301,t,d+.063,2.394,metal);
  B(u,d-.043,1.164,t,d+.031,1.226,metal);
  B(u+.054,d-.069,.891,u+.123,d+.029,1.356,zinc);
  panel(u,t,d,.221,h,glass);
  B(u,d+.04,1.083,u+.075,d+.068,1.126,metal);
  for(let j=0;j<11;j++)B(u,d+.277+j*.269,.19,t,d+.548+j*.269,.36+j*.175,ash);
  B(r+.035,d+.149,.188,r+.097,4.243,h,cream);
  B(r+.049,4.222,.19,t,4.38,h,lead);
  B(r-.043,.112,h-.041,b,d+.131,h+.074,metal);
  for(const a of [r+.11,b-.237])bar(a,d*.508,h-.058,.026,.063,luminous,9);
  for(let i=0;i<3;i++){
    const z=.666+i*.304;
    B(r+.017,d-.114,z,u+.017,d+.018,z+.201,metal);
    panel(r+.046,u-.035,d-.119,z+.095,z+.144,paper);
    dot(u-.029,d-.118,z+.059,.016,zinc);
  }
}
function dinner(x,y,z,r,c,j){
  bar(x,y,z,.027,r,bone,14,r*1.109);
  bar(x,y,z+.027,.016,r*.951,c,13);
  for(let i=0;i<6;i++){
    const a=2.4*i+j,d=.279*r*Math.sqrt(i);
    globe(x+d*Math.sin(a),y+d*Math.cos(a),z+.066,r*.236,[osteel,c,lemon,leaf,orange,bone][i],6,.576);
  }
}
const osteel=colour(0x674938);
function teaTable(x,y,m,i){
  B(x-.281,y-.258,.188,x+.279,y+.259,.237,metal);
  B(x-.058,y-.058,.224,x+.058,y+.058,.914,metal);
  B(x-.388,y-.382,.904,x+.388,y+.382,.96,m);
  for(const d of pair){
    dinner(x+.161*d,y+.164*d,.96,.136,i===1?ebony:ochre,i);
    bar(x+.173*d,y-.18*d,.96,.121,.043,porcelain,9,.057);
    for(const j of [.0,.024])B(x+.298*d+j,y-.141,.963,x+.298*d+j+.007,y+.156,.971,oak);
  }
  bottle(x,y+.303,.96,.204,walnut);
}
function chair(x,y,m,dir){
  for(const d of pair)for(const s of pair){
    const u=x+.171*d,t=y+.187*s;
    B(u-.018,t-.018,.184,u+.017,t+.018,d===dir?1.059:.613,maple);
  }
  B(x-.208,y-.205,.586,x+.208,y+.209,.655,m);
  const u=x+.179*dir;
  B(u-.031,y-.22,.904,u+.028,y+.22,1.094,m);
}
function ceilingLamps(x,y,last,h,shade){
  for(let i=0;i<6;i++){
    const t=y+(last-y)*i/5,z=h-.485-.072*(i%2);
    bar(x,t,z,.483+.072*(i%2),.008,metal,5);
    bar(x,t,z-.127,.264,.129,shade,12);
    globe(x,t,z-.123,.121,luminous,10,.332);
    globe(x,t,z+.124,.129,shade,10,.426);
  }
}
function tenon(p){
  const {a,b,l,r,head:h}=p;
  landing(p,slate);
  B(a,-.179,h,b,.119,h+.202,walnut);
  boxSign({...p,head:h+.198},white,.287);
  panel(a+.028,b-.03,-.298,h+.221,h+.537,green);
  const x=a+.495,z=h+.644;
  disc(x,-.327,z,.389,green,29);
  for(let j=0;j<15;j++){
    const q=i=>v(x+.381*Math.cos(i*Math.PI/15),-.34,z-.379*Math.sin(i*Math.PI/15));
    tri(v(x,-.34,z),q(j+1),q(j),blue);
  }
  tri(v(x,-.345,z-.108),v(x+.168,-.345,z-.108),v(x,-.345,z+.095),paper);
  tri(v(x-.175,-.345,z-.108),v(x,-.345,z-.108),v(x,-.345,z+.095),paper);
  for(const d of [-1,0,1])disc(x+d*.082,-.371,z-.234,.036,white,11,1.821);
  for(const line of [[-.309,.249,.316,.249],[-.241,.156,.247,.156],[0,.258,0,.139,-.203,-.109],[.007,.138,.201,-.117]])
    stroke(x,-.368,z,1,blue,.029,...line);
  type('Tenon',a+1.434,-.372,z+.086,1.067,.322,blue,3,.087,lead);
  type('Vegan Sushi',a+3.432,-.372,z+.044,2.805,.49,green,3,.089,steel);
  B(a+.087,.167,2.521,l-.056,.238,2.689,bone);
  B((l+a)/2,.123,.331,(l+a)/2+.014,.169,2.597,steel);
  open(l-.438,2.327,.339,cool,luminous,.319);
  panel(l-.307,l-.092,.092,1.876,2.126,mint);
  for(let i=0;i<6;i++)panel(l-.279,l-.134,.087,1.894+i*.029,1.901+i*.029,lead);
  B(a+.111,1.97,.19,a+.566,6.09,.648,lead);
  B(a+.126,1.981,.614,a+.254,6.099,1.305,slate);
  for(let y=2.012;y<6.072;y+=.136)B(a+.225,y,.666,a+.287,y+.087,1.279,lead);
  for(let i=0;i<3;i++){
    const y=1.235+i*1.633,x=a+1.314;
    teaTable(x,y,porcelain,i);
    chair(x+.717,y,maple,1);
    if(!i)chair(x-.724,y,maple,-1);
  }
  ceilingLamps(a+1.368,.91,5.272,h,white);
  plant(l-.282,.535,.182,1.344,wine);
  counter(a+.572,r-.241,5.57,1.221,maple,cream,'slat');
  register(l-.791,5.664,1.221);
  for(let i=0;i<9;i++)bottle(a+.814+i*.124,5.904,1.221,.274,i%2?jade:lead);
  for(const x of [b-.185,b-.036])bar(x,-.231,.16,.774,.033,zinc,8);
  rod(v(b-.188,-.231,.922),v(b-.038,-.231,.922),.034,zinc,8);
  rod(v(b-.142,-.329,.612),v(b-.142,-.043,.612),.138,zinc,13);
  dot(b-.142,-.333,.612,.089,steel);
}
function fuzz(p){
  const {a,b,head:h,l,r,mid,axis}=p;
  millwork(p);
  boxSign(p,plum,.299);
  B(a,-.284,h-.092,b,.017,h+.156,colour(0x453149));
  type('fuzz',b-.893,-.416,h+.348,1.414,.416,white,0,.129,ebony);
  type('WAXBAR',b-.756,-.412,h+.673,1.113,.144,white,2,.111,ebony,0,.073);
  panel(a+.173,l-.039,.154,.294,h-.103,mint);
  panel(r+.043,b-.156,.208,.378,.847,porcelain);
  B(r+.051,.161,h-.259,b-.143,.29,h-.044,mint);
  const x=r+(b-r)*.49;
  type('fuzz',x,.095,1.754,.811,.253,bone,0,.006);
  type('WAXBAR',x+.094,.092,1.962,.593,.072,bone,2,.006);
  counter(l-.023,b-.457,2.786,1.184,porcelain,bone,'simple');
  register(axis+1.431,2.894,1.184);
  for(const x of [r+.359,r+.865]){
    const t=1.192;
    bar(x,3.069,t,.111,.148,steel,11);
    for(let i=0;i<5;i++)bar(x+.084*Math.sin(i*2.4),3.069+.063*Math.cos(i*2.4),t+.108,.195,.014,cream,6);
  }
  const left=b-2.278;
  B(left,4.258,.18,b-.162,4.594,2.784,white);
  for(let j=0;j<5;j++){
    const z=.76+j*.352;
    B(left,3.936,z,b-.154,4.273,z+.039,porcelain);
    B(left+.021,3.998,z-.009,b-.181,4.064,z,cool);
    for(let i=0;i<11;i++){
      const u=left+.154+i*.181;
      if(j%2)bottle(u,4.066,z+.04,.232,i%3?bone:plum);
      else{
        bar(u,4.074,z+.039,.124,.062,cream,9);
        bar(u,4.074,z+.163,.031,.066,i%2?plum:metal,9);
      }
    }
  }
  B(a+.142,1.126,.218,a+.876,2.547,.651,lead);
  B(a+.097,1.146,.579,a+.291,2.553,1.237,plum);
  plant(a+.701,3.149,.189,1.436,paper);
  for(const u of [a+.516,a+1.836]){
    B(u,6.028,.198,u+1.071,6.348,2.519,porcelain);
    panel(u+.126,u+.95,6.006,1.44,2.223,mint);
    dot(u+.957,5.998,1.207,.032,brass);
  }
  for(let i=0;i<3;i++){
    const t=axis+.556+i*.763;
    bar(t,2.835,2.202,h-2.201,.008,metal,4);
    globe(t,2.835,2.194,.156,white,12,.843);
  }
  // Hinged black pavement board against the fixed pane, clear of the door.
  const q=r+.543;
  for(const d of pair){
    const x=q+d*.281;
    rod(v(x,-.563,.158),v(x,-.266,.99),.018,metal,6);
    rod(v(x,-.039,.158),v(x,-.266,.99),.018,metal,6);
  }
  quad(v(q-.273,-.514,.282),v(q+.275,-.514,.282),v(q+.275,-.293,.945),v(q-.273,-.293,.945),slate);
  type('fuzz',q,-.399,.704,.336,.126,white,0,.019);
}
const work={456:hongdae,474:framer,476:inti,492:formerUnit,486:tenon,488:fuzz,490:topGun,500:cinemaPair,520:tonkatsu};
export function albanyShop(p){
  if(southRooms(p))return true;
  const build=work[p.no];
  if(!build)return false;
  shell({...p,sash:metal,light:'spot'});
  build(p);
  return true;
}
// Four hand-laid syllables 홍 대 반 점 and the bowl's pair of chopsticks.
function hangul(x,y,z,k,m){
  const p=(...v)=>stroke(x,y,z,k,m,.054,...v);
  p(.188,.844,.465,.844);p(.073,.745,.581,.745);
  loop(x+.337*k,y,z+.591*k,.116*k,.056*k,m,16,.677);
  p(.334,.49,.334,.402);p(.043,.393,.647,.393);
  loop(x+.341*k,y,z+.196*k,.198*k,.07*k,m,18,.602);
  p(1.061,.727,.781,.727,.781,.256,1.064,.256);
  p(1.162,.861,1.162,.129);p(1.162,.531,1.328,.531);p(1.336,.876,1.336,.062);
  p(1.528,.816,1.528,.428,1.848,.428,1.848,.813);p(1.529,.617,1.848,.617);
  p(2.003,.871,2.003,.283);p(2.003,.612,2.158,.612);
  p(1.655,.322,1.655,.091,2.047,.091);
  p(2.281,.789,2.643,.789);p(2.456,.765,2.416,.591,2.242,.423);p(2.429,.628,2.647,.459);
  p(2.637,.627,2.823,.627);p(2.831,.866,2.831,.386);
  p(2.403,.306,2.838,.306,2.838,.068,2.401,.068,2.401,.306);
}
function aBoard(x,y){
  for(const d of pair){
    const u=x+d*.391;
    rod(v(u,y,.151),v(u,y+.021,1.482),.016,metal,6);
    rod(v(u,y+.498,.151),v(u,y+.021,1.482),.016,metal,6);
  }
  B(x-.393,y,.295,x+.393,y+.024,1.475,wine);
  type('KOREAN',x,y-.009,1.386,.423,.059,bone,1,0);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    const u=x+(i-1)*.264,z=.514+j*.321;
    disc(u,y-.017,z,.108,bone,14);
    disc(u,y-.021,z,.09,[ochre,walnut,orange][(i+j)%3],14,.941);
    for(let a=0;a<6;a++)dot(u+.061*Math.sin(2.4*a),y-.027,z+.039*Math.cos(2.4*a),.018,[bone,green,lemon][a%3]);
    panel(u-.067,u+.061,y-.009,z-.156,z-.137,bone);
  }
}
function hongdae(p){
  const {a,b,w,head:h,l,axis}=p;
  const forest=colour(0x1a5446),straw=colour(0xd69a62,.0218),bamboo=colour(0xa76d40,.0218);
  landing(p,colour(0x92553e,.0215));
  boxSign({...p,head:h+.413},forest,.234);
  const u=a+.785,z=h+.865;
  disc(u,-.259,z,.341,forest,20);
  for(let j=0;j<12;j++){
    const at=i=>v(u+.258*Math.cos(Math.PI*i/12),-.29,z-.223*Math.sin(Math.PI*i/12));
    rod(at(j),at(j+1),.017,lemon,6);
  }
  for(const d of pair)rod(v(u-.15,-.291,z-.029),v(u+.352,-.291,z+.246+d*.051),.016,rose,6);
  loop(u-.104,-.286,z-.049,.114,.013,lemon,17,.756);
  loop(u+.107,-.286,z-.052,.048,.013,rose,11,1.168);
  type('HONG DAE BANJEOM',u,-.274,z-.291,1.126,.054,lemon,1,.047);
  hangul(a+1.67,-.296,h+.574,.527,lemon);
  type('Korean Restaurant',a+4.584,-.269,h+.549,2.201,.147,paper,1,.044);
  for(const [t,q,bottom,top]of [[a,b,h,h+.44],[a,l,.356,1.132]]){
    B(t,-.071,bottom,q,.087,top,walnut);
    const n=Math.ceil((q-t)/.061);
    for(let i=0;i<n;i++){
      const x=t+(i+.5)*(q-t)/n;
      bar(x,-.092,bottom,top-bottom,.027,[straw,bamboo,ochre,maple][(i*3+Math.floor(i/4))%4],7);
      if(i%3!==0)bar(x,-.092,bottom+.061+(top-bottom)*((i*23)%17)*.047,.017,.031,bamboo,7);
    }
  }
  for(let j=0;j<12;j++)B(a-.005,-.114,.206+j*.211,a+.088,.137,.411+j*.211,oak);
  B(a,-.098,.107,l,.01,.337,cream);
  type('From Flour to Soul',(a+l)/2,.073,1.424,2.139,.153,bone,1,.008);
  open(a+.536,2.186,.334,rose,rose);
  B(a+.317,.291,1.721,a+.759,.336,2.004,ebony);
  for(let j=0;j<6;j++)for(const x of [a+.35,a+.532])panel(x,x+.121,.28,1.742+j*.041,1.757+j*.041,rose);
  for(let j=0;j<3;j++){
    const x=a+.285+j*.234;
    panel(x,x+.211,.074,1.528,1.724,paper);
    for(let i=0;i<5;i++)panel(x+.019,x+.171,.069,1.566+i*.026,1.574+i*.026,lead);
  }
  disc(axis,.805,1.643,.193,forest,16);
  type('HONG DAE',axis,.797,1.634,.314,.054,lemon,1,0);
  for(let i=0;i<4;i++)B(l-.028,.139+i*.214,2.551,b-.061,.352+i*.214,2.614,wine);
  aBoard(l-.487,-.591);
  for(let j=0;j<3;j++){
    const x=a+2.096,y=.959+j*1.679;
    teaTable(x,y,oak,j);
    for(const d of pair)chair(x+d*.654,y,rose,d);
    bar(x,y,2.177,h-2.177,.018,brass);
    bar(x,y,2.132,.185,.182,brass,12,.071);
    globe(x,y,2.124,.212,luminous,12,.564);
    for(let i=0;i<12;i++)bar(x+.198*Math.sin(Math.PI*i/6),y+.198*Math.cos(Math.PI*i/6),1.998,.143,.021,brass,5);
  }
  B(a+.086,.404,.213,a+.268,5.709,2.49,forest);
  for(let i=0;i<3;i++)place(v(a+.293,1.177+i*1.251,0),Y,()=>{
    B(-.404,-.038,1.229,.412,.035,2.216,oak);
    panel(-.382,.391,-.052,1.265,2.189,wine);
    for(let j=0;j<3;j++)disc(j%2?.133:-.105,-.063,1.465+j*.246,.174,j===1?lemon:bone,12,.773);
  });
  counter(a+.391,l-.229,5.249,1.284,oak,ebony);
  register(l-.714,5.376,1.284);
  for(let j=0;j<12;j++)bottle(a+.571+j*.139,5.497,1.284,.283,j%2?jade:walnut);
}
function sandwich(x,y,z,k,m){
  disc(x,y,z+.118*k,.36*k,m,22,.405);
  panel(x-.368*k,x+.368*k,y,z-.069*k,z+.034*k,m);
  panel(x-.286*k,x+.286*k,y,z-.151*k,z-.102*k,m);
  loop(x,y-.007,z-.203*k,.373*k,.016*k,m,24,.324);
  for(let i=-2;i<=2;i++)loop(x+i*.129*k,y-.013,z-.199*k,.053*k,.016*k,m,12);
  for(let i=-2;i<=2;i++)dot(x+i*.102*k,y-.006,z+(.164+.036*Math.sin(2*i))*k,.013*k,metal);
}
function foodPoster(x,y,z,w,h,i){
  const bg=i%2===0?metal:slate;
  panel(x-w*.5,x+w*.5,y,z,z+h,bg);
  type(['MON','TUE','WED','THU','FRI','SAT','SUN'][i],x,y-.009,z+.878*h,w*.686,.097*h,paper,1,0);
  disc(x,y-.006,z+.544*h,w*.332,[ochre,lemon,maple][i%3],14,.394);
  for(let j=0;j<4;j++)panel(x-w*.376,x+w*.368,y-.011,z+(.249+j*.058)*h,z+(.308+j*.058)*h,[ochre,walnut,green,rose][j]);
  panel(x-w*.298,x+w*.301,y-.013,z+.118*h,z+.163*h,paper);
}
function topGun(p){
  const {a,b,head:h,l,mid:x}=p;
  millwork(p);
  boxSign(p,slate,.246);
  type('TOP',x-.391,-.274,h+.763,.603,.147,white,1,.039);
  type('GUN',x+.392,-.274,h+.763,.584,.147,white,1,.039);
  for(let j=0;j<7;j++){
    const t=(j-3)*.418;
    rod(v(x,-.289,h+.674),v(x+.118*Math.sin(t),-.289,h+.699+.131*Math.cos(t)),.023,rose,5,.002);
  }
  type('BURGERS',x,-.307,h+.452,3.952,.382,white,0,.077,steel);
  type('STEAK SANDWICH, FRIES, POUTINE, MILK SHAKE & MORE',x,-.276,h+.122,4.201,.087,bone,1,.031);
  for(let i=0;i<6;i++)bar(a+.24+i*.814,-.116,h-.033,.032,.052,white,8);
  B(a+.117,-.136,.167,l-.011,.142,p.sill-.056,buff);
  const q=(a+l)/2;
  for(let i=0;i<7;i++){
    const u=a+.213+(l-a-.339)*(i+.5)/7;
    foodPoster(u,.087,.874,(l-a-.484)/7,.573,i);
  }
  open(a+.842,2.192,.421,green,rose);
  B(a+.541,.374,1.52,a+1.14,.409,1.942,ebony);
  for(let j=0;j<6;j++)for(let i=0;i<3;i++)panel(a+.577+i*.174,a+.694+i*.174,.361,1.551+.059*j,1.578+.059*j,rose);
  sandwich(q+.755,.077,2.032,1.063,paper);
  type('TOP GUN',q+.755,.077,2.429,.911,.128,bone,1,0);
  type('BURGERS',q+.755,.077,1.574,1.191,.148,bone,1,0);
  sandwich(p.axis,.34,1.796,.659,paper);
  type('BURGERS',p.axis,.33,1.511,.547,.084,bone,1,0);
  B(a+.126,.461,.186,l-.047,.904,1.096,oak);
  B(a+.087,.442,1.087,l-.032,.929,1.169,bone);
  for(let i=0;i<4;i++){
    const t=a+.553+i*.773;
    bar(t,1.207,.181,.701,.036,zinc);
    bar(t,1.207,.858,.077,.188,metal,12);
    dinner(t,.656,1.174,.129,ochre,1);
  }
  B(a+.083,5.854,.18,b-.106,6.241,h,steel);
  B(a+.161,5.571,1.412,l-.395,5.741,2.794,ebony);
  sandwich(x-.778,5.529,2.119,1.356,white);
  type('TOP GUN',x-.778,5.516,2.604,1.113,.142,bone,1,0);
  type('BURGERS',x-.778,5.499,1.549,1.392,.138,bone,1,0);
  counter(a+.504,b-.268,4.418,1.244,steel,ebony,'simple');
  register(b-.917,4.597,1.244);
  for(let j=0;j<6;j++)bottle(a+.754+j*.224,4.583,1.244,.241,j%3?lemon:wine);
  teaTable(x-.597,2.881,walnut,2);
  for(const d of pair)chair(x-.597+d*.744,2.881,metal,d);
}
function pane(l,r,y,z,h,bars=1,m=steel){
  panel(l,r,y,z,h,glass);frame(l,r,y-.058,z,h,.047,m,.12);
  for(let j=1;j<bars;j++){
    const u=l+(r-l)*j/bars;
    B(u-.022,y-.043,z+.037,u+.023,y+.038,h-.041,m);
  }
}
function cornerDoor(x,d,h,accent,intoLeft){
  const s=intoLeft?1:-1;
  place(v(x,intoLeft?d:0,0),Y.scale(-s),()=>{
    const r=d-.125;
    pane(.048,r,.018,.186,2.476);
    B(.093,-.068,.187,r-.02,.088,.309,steel);
    B(.092,-.074,1.192,r-.028,.078,1.241,metal);
    const t=intoLeft?r-.147:.199;
    for(const h of [.922,1.447])rod(v(t,-.132,h),v(t,-.028,h),.019,zinc,6);
    bar(t,-.133,.922,.525,.023,steel,7);
    panel(t-.037,t+.043,-.079,1.727,1.876,accent);
    pane(.032,r+.046,.013,2.471,h);
    B(.043,-.047,2.312,r-.032,.033,2.33,zinc);
    bar(t,-.051,2.194,.166,.012,metal,6);
  });
}
function awOval(x,y,z,r){
  disc(x,y,z,r,white,32,.484);
  loop(x,y-.007,z,r*.952,.058*r,orange,30,.456);
  type('A&W',x,y-.042,z-.015,1.568*r,.452*r,walnut,0,.047);
}
function poster(x,y,z){
  panel(x-.403,x+.403,y,z-.604,z+.603,orange);
  panel(x-.353,x+.358,y-.016,z-.497,z+.536,paper);
  type('SMASH',x,y-.027,z+.378,.561,.147,wine,0,0);
  disc(x,y-.029,z+.094,.239,ochre,16,.571);
  for(let i=0;i<6;i++)panel(x-.268,x+.267,y-.034,z-.223+i*.057,z-.166+i*.057,[ochre,walnut,lemon,walnut,leaf,rose][i]);
  type('BURGER',x,y-.027,z-.367,.572,.138,wine,0,0);
}
function burgerFamily(p){
  const {a,b,head:h,mid:x}=p;
  const d=1.728,l=a+2.341,r=a+4.19;
  // Independent 500A entrance and service leaf beside the deep vestibule.
  B(a,-.074,.16,a+1.226,.38,p.h,ash);
  frame(a+.124,a+1.129,-.129,.183,2.571,.061,steel);
  panel(a+.18,a+1.071,-.104,.221,2.518,colour(0x999fa0,.487));
  panel(a+.369,a+.931,-.142,2.213,2.427,bone);
  type('500A',a+.65,-.159,2.324,.416,.144,metal,1,.022);
  bar(a+.974,-.229,1.023,.473,.024,steel,8);
  for(const t of [1.034,1.482])rod(v(a+.971,-.225,t),v(a+.971,-.101,t),.019,zinc,7);
  B(a+1.228,-.042,.185,l,d+.074,h,walnut);
  frame(a+1.264,l-.077,-.093,.198,2.517,.041,lead);
  dot(l-.234,-.106,1.196,.043,zinc);
  B(l,-.042,.132,r,d,.19,ash);
  for(let j=0;j<4;j++)B(l,.039+j*.433,.189,r,.044+j*.433,.193,zinc);
  pane(l,r,d,.324,h,2,metal);
  B(l,d-.069,.176,r,d+.089,.344,lead);
  B(l,-.023,h-.042,r,d+.033,h,walnut);
  cornerDoor(r,d,h,orange,false);
  for(let j=0;j<14;j++)B(r-.049,-.08,.174+j*.207,r+.669,.191,.378+j*.207,j%2?oak:walnut);
  B(r+.666,-.041,.162,b,.4,.676,slate);
  pane(r+.671,b,.105,.654,h,2);
  B(a+1.205,-.362,h,b,.063,p.h,orange);
  B(a+1.173,-.417,p.h-.052,b,.193,p.h+.012,metal);
  const u=a+3.715;
  awOval(a+2.492,-.466,h+.409,.799);
  for(const q of [h+.348,h+.518])B(u-.041,-1.38,q-.024,u+.043,-.324,q+.022,metal);
  for(let i=0;i<26;i++){
    const q=(t,j)=>v(u+.072*t,-1.139+.539*Math.cos(j*Math.PI/13),h+.433+.261*Math.sin(j*Math.PI/13));
    quad(q(-1,i),q(1,i),q(1,i+1),q(-1,i+1),porcelain);
  }
  for(const s of pair)place(v(u+s*.083,-1.14,h+.435),Y.scale(s),()=>awOval(0,-.002,0,.542));
  for(const [i,txt]of ['HOME OF THE','BURGER FAMILY'].entries())
    type(txt,b-1.612,-.429,h+.532-i*.271,i?2.522:2.181,.196,white,1,.078,steel);
  poster(b-.492,.083,1.841);
  const sign=r-.484;
  for(let i=0;i<2;i++)type(i?'24 HRS':'OPEN',sign,d+.169,1.915-i*.278,.771,.218,rose,2,.013);
  for(const q of [sign-.301,sign+.313])bar(q,d+.208,2.023,h-2.022,.007,ebony,5);
  // Counter and wooden seating, framed food graphics on the back and side.
  B(r+.804,.344,1.121,b-.163,.823,1.206,cream);
  for(let j=0;j<3;j++){
    const u=r+1.003+j*.624;
    for(const s of pair)bar(u+s*.049,.608,.182,.947,.029,steel);
    if(j===1){
      bar(u,1.089,.894,.074,.194,orange,12);
      for(const d of pair)for(const e of pair)rod(v(u+.139*d,1.079+e*.155,.184),v(u+.118*d,1.079+e*.113,.911),.021,zinc,6);
    }
  }
  B(b-.118,.306,.184,b-.083,5.549,1.179,maple);
  place(v(b-.134,5.576,0),Y.scale(-1),()=>{
    panel(.193,4.723,.001,1.217,2.579,orange);
    type('A&W',2.466,-.041,1.892,3.647,.925,paper,0,.049);
  });
  counter(a+.584,b-.671,5.507,1.264,maple,steel,'simple');
  for(const u of [a+2.211,b-1.686])register(u,5.612,1.264);
  for(let i=0;i<5;i++){
    const u=a+.942+i*1.22;
    B(u-.591,5.458,2.095,u+.589,5.639,2.823,ebony);
    panel(u-.552,u+.553,5.444,2.141,2.781,i===0?plum:cool);
    if(!i){type('ALL DAY',u,5.431,2.449,.84,.134,bone,1,0);continue;}
    for(let j=0;j<3;j++){
      const c=u+(j-1)*.343;
      disc(c,5.414,2.394,.132,j%2?ochre:walnut,12,.522);
      for(let k=0;k<2;k++)panel(c-.131,c+.111-k*.071,5.426,2.627-k*.061,2.645-k*.061,lead);
    }
  }
  for(const [i,m]of [jade,orange,green,lemon,blue,ochre].entries()){
    const u=a+.24+i*.649;
    panel(u,u+.619,6.242,1.283,2.117,m);
    disc(u+.309,6.224,1.683,.252,bone,12,.581);
  }
  for(let j=0;j<2;j++){
    const y=2.73+j*1.551;
    teaTable(b-1.348,y,maple,j);
    for(const d of pair)chair(b-1.348+d*.697,y,maple,d);
    bar(b-1.336,y,2.132,h-2.134,.012,metal,5);
    bar(b-1.336,y,2.126,.162,.261,steel,15,.129);
    bar(b-1.336,y,2.108,.031,.24,orange,13);
  }
}
function bud(x,y,z,r,logo,m){
  for(let j=-2;j<=2;j++){
    const a=j*.497;
    const q=(u,t)=>v(x+r*(u*Math.sin(a)+t*Math.cos(a)),y,z+r*(u*Math.cos(a)-t*Math.sin(a)));
    const h=1-.105*Math.abs(j);
    quad(q(.051,0),q(h*.475,-.084),q(h,0),q(h*.575,.087),m);
  }
  if(logo)stroke(x+r*.265,y-.011,z-.072,r,lemon,.133,-.491,.114,-.189,-.358,.459,.617);
}
function valueBuds(p){
  const {a,b,w,head:h,mid:x,d,l}=p;
  const sun=colour(0xf9c916,1.162),chart=colour(0xd3bc28);
  const q=a+.426,u=a+2.469,t=l-.549,r=b-.389;
  for(const [start,end]of [[a,q],[u-.227,u+.229],[t,l],[r,b]]){
    B(start,-.08,.173,end,.219,h,metal);
    if(start<t)for(let x=start+.015;x<end-.019;x+=.029)B(x,-.099,.176,x+.019,-.063,h,steel);
  }
  boxSign(p,slate,.291);
  type('Value Buds',x,-.418,h+.379,3.348,.484,sun,0,.139,ebony);
  for(const u of [a+.478,b-.479])bud(u,-.379,h+.286,.306,true,white);
  bud(x-1.69,-.437,h+.554,.219,false,white);
  for(const [i,[left,right]]of [[q,u-.227],[u+.229,t]].entries()){
    B(left,.002,.18,right,.377,.577,lead);
    pane(left,right,.131,.557,h);
    for(let j=0;j<7;j++)panel(left+.049,right-.049,.063,.64+j*.063,.681+j*.063,j%2?zinc:lead);
    const c=(left+right)/2;
    if(i===0)bud(c,.109,1.396,.384,false,metal);
    else{
      quad(v(left+.116,.612,1.18),v(right-.132,.612,1.18),v(right-.791,.612,2.73),v(left+.116,.612,2.73),chart);
      for(const [j,s]of ['BUD','ON A','BUDGET'].entries())
        type(s,left+[.626,.693,.918][j],.584,2.382-j*.364,[.769,.912,1.423][j],.307,ebony,0,.034);
      frame(right-.882,right-.058,.158,1.122,1.457,.024,blue);
      type('OPEN',right-.471,.142,1.289,.691,.235,rose,1,.02);
    }
  }
  B(l,.005,.167,b,d+.044,.194,cream);
  B(l,.003,h-.065,r,d+.071,h,cream);
  bar((l+r)/2,d*.563,h-.146,.092,.05,metal,6);
  globe((l+r)/2,d*.563,h-.163,.044,white,7);
  cornerDoor(l,d,h,chart,true);
  B(r,.035,.188,b,d+.141,h,lemon);
  pane(l,r,d,.196,2.621,2);
  B(l,d+.094,.196,r,d+.173,h,cream);
  for(let i=0;i<2;i++){
    const c=l+(i+.5)*(r-l)/2;
    panel(c-.441,c+.445,d+.058,.254,2.569,chart);
    for(let j=0;j<2;j++)type([['GET','MORE'],['PAY','LESS']][i][j],c,d+.029,1.741-.385*j,.726,.338,metal,0,.032);
  }
  B(l,d-.028,2.611,r,d+.073,h,cream);
  // Grooved panels, reception and lateral return remain visible behind glass.
  counter(a+.415,l-.221,2.351,1.196,slate,walnut,'slat');
  register(a+1.082,2.453,1.196);
  B(a+.246,5.763,.185,b-.538,6.186,2.78,metal);
  type('Value Buds',x,5.729,2.304,2.742,.364,sun,0,.05);
  for(let j=0;j<2;j++){
    B(a+.391,5.431,.653+j*.509,b-.574,5.981,.686+j*.509,zinc);
    for(let i=0;i<16;i++){
      const u=a+.651+i*.412;
      B(u,5.549,.687+j*.509,u+.286,5.764,.99+j*.509,i%3?lemon:bone);
    }
  }
}
function cinemaPair(p){
  if(p.name==='A&W')burgerFamily(p);
  else valueBuds(p);
}
// The left recess, right three-light serving rail, projecting square sign
// and the two rows of downlights are legible next to Dollarama.
function tonkatsu(p){
  const {a,b,r,head:h,mid:x}=p;
  p.axis=a+.825;p.l=p.axis-.535;p.r=p.axis+.535;
  millwork(p);
  boxSign(p,ebony,.347);
  // Thin pale grout is continuous around the corner and into the
  // reveal. The left upright has a deeper return than the end mullion.
  const stone=[slate,colour(0x32343a,.0212),colour(0x41434a,.0212)];
  B(a,-.166,.186,p.l-.01,p.d-.012,h,steel);
  B(b-.17,-.119,.185,b,.154,h,steel);
  for(let j=0;j<10;j++){
    const z=.186+(h-.186)*j/10,t=z+(h-.186)/10-.006;
    for(const [l,r]of [[a+.003,a+.153],[a+.16,p.l-.006],[b-.17,b-.001]])
      B(l,l<b-.3?-.177:-.127,z,r,.116,t,stone[j%3]);
    for(let i=0;i<4;i++){
      const y=-.169+i*.291;
      B(p.l+.036,y,z,p.l+.056,y+.284,t,stone[(j+2*i)%3]);
    }
  }
  B(a+.036,-.187,1.514,p.l-.014,-.175,1.743,ebony);
  B(a+.057,-.191,1.546,p.l-.063,-.187,1.684,lemon);
  for(let i=0;i<3;i++)B(a+.067,-.194,1.561+i*.046,p.l-.093+.013*i,-.188,1.579+i*.046,slate);
  for(const y of [.117,.176])B(a+.094,y,1.132,p.l-.038,y+.042,1.175,ash);
  B(a+.049,-.202,.141,p.l+.072,.068,.207,metal);
  for(let i=0;i<19;i++)for(const d of pair)bar(a+.182+i*.243,-.174+d*.065,h-.031,.032,.041,luminous,8);
  for(let i=0;i<3;i++){
    const u=p.r+.066+(b-p.r-.199)*(i+.5)/3;
    B(u-.457,.063,1.179,u+.458,.158,1.249,metal);
  }
  type('TONKATSU',x-.118,-.451,h+.543,2.76,.387,white,1,.123,zinc);
  const red=colour(0xc12f38,1.216);
  const u=x-1.371;
  B(u-.073,-.41,h+.769,u+.077,-.326,h+.968,red);
  for(const d of pair)disc(u+.077*d,-.417,h+.867,.098,red,15);
  type('MR.',u,-.443,h+.867,.225,.101,paper,1,.038);
  type('LLBO',a+.344,-.377,h+.156,.379,.092,bone,1,.043);
  type('by GBM',b-.396,-.378,h+.139,.478,.081,bone,2,.041);
  // とんかつ, from the lettering below the main wordmark.
  const kana=(...pts)=>stroke(x+.297,-.437,h+.093,1,steel,.013,...pts);
  kana(0,.171,.039,.095,.128,.158,.053,.094,.019,.045,.039,.01,.151,.017);
  kana(.302,.197,.213,.013,.289,.094,.318,.077,.314,.022,.347,.01,.386,.059);
  kana(.437,.124,.543,.141,.549,.051,.529,.009,.509,.022);
  kana(.504,.196,.439,.016);kana(.594,.146,.649,.081);
  kana(.684,.122,.797,.157,.846,.137,.856,.084,.808,.046,.731,.024);
  const k=b-.134,y=-.946,z=h+.492;
  for(const d of pair)B(k-.031,-.831,z+.235*d-.019,k+.032,.066,z+.235*d+.019,metal);
  B(k-.063,y-.433,z-.447,k+.066,y+.427,z+.449,steel);
  for(const d of pair)place(v(k+.068*d,y,z),Y.scale(d),()=>{
    panel(-.402,.402,-.011,-.416,.416,red);
    type('TONKATSU',0,-.031,.328,.601,.079,ebony,1,0);
    // Flat snout and ear shapes in the square brand panel.
    for(const s of pair)tri(v(.149*s,-.023,.119),v(.259*s,-.023,.211),v(.246*s,-.023,.049),bone);
    disc(0,-.035,.007,.236,ebony,21,.924);
    disc(0,-.041,.007,.218,bone,22,.923);
    for(const s of pair){
      dot(s*.098,-.048,.039,.024,ebony);
      dot(s*.041,-.062,-.077,.016,ebony);
    }
    loop(0,-.055,-.076,.093,.018,ebony,16,.771);
    for(const s of pair)rod(v(s*.233,-.028,-.343),v(-s*.167,-.028,-.189),.024,ebony,5);
  });
  const l=p.r+.306;
  B(l-.039,.431,1.185,b-.173,.932,1.271,walnut);
  for(let i=0;i<3;i++){
    const t=l+.31+i*.959;
    B(t-.154,1.146,.185,t+.145,1.449,.821,oak);
    B(t-.228,1.09,.803,t+.211,1.483,.898,maple);
    dinner(t,.689,1.274,.159,ochre,i);
    bottle(t+.314,.836,1.276,.196,slate);
    bar(t-.238,.626,1.274,.107,.053,bone);
  }
  place(v(p.r+.018,.089),Y,()=>pane(0,.894,.036,.252,h-.031,1,metal));
  const px=l+.176;
  panel(px-.289,px+.289,.219,1.509,2.237,metal);
  type('KATSUDON',px,.205,2.126,.428,.073,bone,1,0);
  disc(px,.201,1.844,.211,bone,15,.687);
  for(let j=0;j<4;j++)disc(px+(j-1.5)*.078,.194,1.882,.041,ochre,9,1.771);
  panel(p.axis-.197,p.axis+.197,.839,1.762,1.903,ebony);
  type('OPEN',p.axis,.819,1.836,.316,.087,paper,1,.026);
  for(let i=0;i<2;i++){
    teaTable(b-1.354,2.584+i*1.568,maple,i);
    for(const d of pair)chair(b-1.354+.669*d,2.584+i*1.568,metal,d);
  }
  counter(a+.367,b-.441,5.388,1.283,oak,cream);
  register(a+.911,5.492,1.283);
  for(let i=0;i<12;i++)bottle(b-.693-i*.153,5.794,1.283,.242,i%2?jade:walnut);
  for(let i=0;i<3;i++){
    const t=a+1.025+i*1.346;
    disc(t,6.42,2.094,.471,ebony,25);
    loop(t,6.415,2.094,.402,.017,rose,25);
    for(let j=-2;j<=2;j++)disc(t+j*.119,6.411,2.112,.055,j%2?ochre:lemon,11,2.965);
  }
}
// 492 stood empty in both annual surveys. The old 494 listing at the
// west corner only shows the pale casing of the former Money Mart.
function formerUnit(p){
  const {a,b,l,r,head:h,axis}=p;
  millwork(p);
  boxSign(p,lead);
  B(a+.056,-.309,h+.064,b-.052,-.201,p.h-.05,slate);
  panel(a+.131,b-.114,-.314,h+.149,p.h-.117,buff);
  for(let i=0;i<12;i++)for(const z of [h+.116,p.h-.083])dot(a+.221+i*.379,-.32,z,.009,zinc);
  type('492',axis,-.337,h+.439,.497,.154,metal,2,.031);
  for(const x of [a+.015,l-.071,r+.036])B(x,-.127,.173,x+.089,.104,h,slate);
  const y=.251;
  for(let j=0;j<4;j++){
    const u=a+.174+(l-.244)*j/4,v=u+(l-.244)/4;
    const upper=2.326-.062*(j%2);
    quadPanel(u,v,y+.023*(j%2),.508,upper,j);
  }
  // Removed fittings leave empty backing, a service hatch and dead rails.
  B(a+.121,4.191,.176,l-.677,4.458,2.597,ash);
  for(const u of [a+.332,a+1.417])frame(u,u+.86,4.154,.579,1.873,.029,steel);
  B(a+.123,3.939,.183,l-.711,4.128,.934,walnut);
  B(a+.102,3.917,.907,l-.64,4.18,1.001,zinc);
  B(r-.331,6.292,.174,b-.066,6.428,2.418,metal);
  dot(r+.18,6.252,1.148,.043,brass);
}
function quadPanel(l,r,y,z,t,i){
  const c=colour(0xd6cbb4,.298);
  quad(v(l+.009,y,z),v(r-.011,y,z),v(r-.006,y+.032,t),v(l+.011,y+.032,t+.049),i===2?cream:c);
  for(const x of [l+.122,r-.132])rod(v(x,y-.008,t-.052),v(x+.021,y-.008,t+.093),.019,buff,4);
  if(!i){
    panel(l+.133,r-.117,y-.019,1.43,1.974,paper);
    for(let j=0;j<6;j++)panel(l+.171,r-.164-(j%3)*.047,y-.032,1.579+.054*j,1.593+.054*j,lead);
  }
}
function frameRack(x,y,z,width,rows,n){
  const dx=width/n;
  B(x,y,z,x+width,y+.153,z+rows*.095+dx*.49,metal);
  for(let j=0;j<n;j++)for(let i=0;i<rows;i++){
    const mid=x+dx*(j+.5),t=z+.019+i*.095;
    const m=[maple,ebony,walnut,brass,paper,oak,cream][(i+j*3)%7];
    for(const d of pair){
      const x0=mid+d*(dx*.5-.023),c=v(mid,y-.04,t+dx*.406),p=v(x0,y-.04,t);
      const h=v(0,0,.068);
      quad(p,c,c.add(h),p.add(h),m);
      rod(p,c,.009,brass,4);
      rod(p.add(h),c.add(h),.009,m,4);
    }
  }
}
function picture(x,y,z,w,h,t){
  B(x-w*.5,y,z,x+w*.5,y+.076,z+h,ebony);
  frame(x-w*.5,x+w*.5,y-.045,z,z+h,.038,t===1?brass:walnut);
  panel(x-w*.481,x+w*.481,y-.008,z+.023,z+h-.027,t===1?buff:bone);
  const ink=t===2?blue:jade;
  if(!t){
    // A leafless tree from the tone study on the framer's site.
    const branch=(x,z,s,a,n)=>{
      const d=Math.cos(a)*s,t=Math.sin(a)*s;
      rod(v(x,y-.024,z),v(x+t,y-.023,z+d),.0027*n,walnut,4,.0021*n);
      if(n<=1)return;
      branch(x+t,z+d,s*.69,a-.537,n-1);
      branch(x+t,z+d,s*.773,a+.459,n-1);
    };
    branch(x,z+.153,h*.221,0,5);
  }else{
    panel(x-.376*w,x+.376*w,y-.017,z+.117,z+h-.092,ink);
    disc(x,y-.02,z+h*.501,w*.278,bone,18);
    for(let j=0;j<10;j++){
      const a=Math.PI*j/5;
      dot(x+.175*w*Math.cos(a),y-.024,z+h*.506+.176*w*Math.sin(a),w*.063,j%2?orange:wine);
    }
    dot(x,y-.032,z+h*.504,w*.087,lemon);
  }
}
function framer(p){
  const {a,b,l,r,head:h}=p;
  // The SOCCO address illustration shows two projecting windows flanking
  // a recessed door, and a separate east entrance. Dimensions inferred.
  const end=b-.854;
  millwork({...p,b:end});
  boxSign({...p,b:end},ebony);
  type('Alternative Arts',end/2,-.293,h+.467,end*.844,.298,cream,3,.079);
  type('PRINTING  &  FRAMING',end/2,-.259,h+.156,1.973,.096,bone,1,.042);
  B(end,-.114,.17,b,.368,p.h,bone);
  B(end+.073,-.134,.186,b-.065,.074,2.639,paper);
  frame(end+.104,b-.119,-.166,.261,1.931,.046,cream);
  disc((end+b)*.5,-.152,2.174,.293,slate,19);
  panel(end+.12,b-.125,-.164,1.848,2.157,bone);
  for(const d of pair)rod(v((end+b)*.5,-.172,2.159),v((end+b)*.5+d*.221,-.172,2.335),.017,cream,4);
  dot(end+.199,-.197,1.106,.031,brass);
  for(const u of [l-.015,r+.014])place(v(u,.113),Y,()=>pane(0,.729,.022,.514,h,1,metal));
  frameRack(a+.204,3.553,.533,1.691,17,5);
  frameRack(b-2.059,4.588,.413,1.681,20,5);
  picture(.652,.491,.614,.831,1.029,0);
  picture(2.853,.862,.972,.76,.781,1);
  picture(2.833,.612,.578,.581,.514,2);
  for(const [u,t,w] of [[.655,.537,.953],[2.798,.533,.908]]){
    B(u-w*.5,.38,.191,u+w*.5,1.001,t+.046,walnut);
    B(u-w*.5-.016,.355,t+.042,u+w*.5+.016,1.024,t+.086,oak);
    for(const d of pair)bar(u+d*w*.26,.881,t+.075,.898,.016,brass,5);
  }
  frameRack(2.444,1.746,1.637,.881,9,2);
  for(const d of pair)bar(2.881+d*.352,1.806,.186,1.532,.018,zinc);
  counter(2.001,3.605,1.182+1.804,1.106,walnut,cream,'panel');
  register(3.153,3.115,1.106);
  B(.111,5.931,.181,b-.102,6.382,2.931,metal);
  picture(1.118,5.826,.759,1.431,1.652,2);
}
// Inti Crafts. File 17 131577 DST specifies a 4.85 m × .74 m sign at
// 6.95 m. The fascia colours, actual installation and 478 jamb are inferred.
function pot(x,y,z,s,m){
  globe(x,y,z+.132*s,.137*s,m,13,.916);
  bar(x,y,z,.031*s,.083*s,m,10);
  bar(x,y,z+.241*s,.029*s,.098*s,m,12,.051*s);
  globe(x,y,z+.275*s,.031*s,brass,8);
  loop(x+.149*s,y,z+.151*s,.080*s,.02*s,m,17,1.217);
  rod(v(x-.114*s,y,z+.09*s),v(x-.204*s,y,z+.149*s),.044*s,m,8,.033*s);
  rod(v(x-.204*s,y,z+.149*s),v(x-.24*s,y,z+.235*s),.033*s,m,8,.024*s);
  for(let j=-2;j<=2;j++)loop(x+.047*s*j,y-.136*s,z+.132*s,.023*s,.005*s,brass,6);
}
function earring(x,y,z,m){
  dot(x,y,z,.034,brass);dot(x,y-.009,z,.026,m);
  loop(x,y,z-.081,.047,.013,brass,12);
  for(let i=0;i<=6;i++)dot(x+.043*Math.cos(i*Math.PI/6),y-.008,z-.088-.041*Math.sin(i*Math.PI/6),.012,bone);
  rod(v(x,y,z-.135),v(x,y,z-.193),.006,brass,5,.018);
}
function beaded(x,y,z){
  const enamel=colour(0x397d7a);
  B(x-.171,y+.015,z,x+.173,y+.213,z+.373,enamel);
  disc(x,y+.011,z+.369,.173,enamel,21);
  for(let j=-3;j<=3;j++){
    const u=x+j*.047;
    rod(v(u,y+.001,z+.041),v(u,y+.001,z+.348),.004,brass,4);
  }
  loop(x,y,z+.544,.049,.008,brass,14);
  loop(x,y+.003,z+.36,.164,.009,brass,18);
  frame(x-.171,x+.173,y,z+.004,z+.369,.012,brass,.026);
  disc(x-.018,y-.022,z+.224,.061,blue,14,1.264);
  dot(x+.028,y-.028,z+.311,.044,ochre);
  dot(x+.049,y-.032,z+.317,.011,metal);
  for(const [u,v]of [[-.105,.061],[.1,.093],[.085,.382]]){
    for(let i=0;i<6;i++)dot(x+u+.026*Math.cos(i*1.047),y-.027,z+v+.026*Math.sin(i*1.047),.018,paints[5]);
    dot(x+u,y-.032,z+v,.016,lemon);
  }
}
function inti(p){
  const {a,b,head:h,l,r,mid}=p;
  millwork({...p,a:l-.174});
  const x=b-2.507;
  for(const u of [x-1.881,x-.658,x+.659,x+1.888]){
    for(const z of [3.401,3.733])B(u-.047,-.316,z,u+.052,.079,z+.043,metal);
  }
  B(x-2.425,-.347,3.294,x+2.425,-.187,3.833,walnut);
  frame(x-2.422,x+2.422,-.383,3.298,3.828,.026,brass);
  type('INTI CRAFTS',x,-.431,3.570,3.954,.32,luminous,4,.085,brass);
  // The narrow adjoining residential entrance has an independent soffit.
  B(a,.021,.176,l-.164,.342,p.h,oak);
  B(a+.072,-.031,.209,l-.233,.026,2.511,walnut);
  frame(a+.102,l-.258,-.049,.251,2.46,.029,brass);
  panel(a+.157,l-.317,-.055,.833,2.284,metal);
  for(let j=0;j<4;j++)panel(a+.186,l-.346,-.061,.867+j*.339,1.182+j*.339,sky);
  bar(l-.349,-.124,.815,.308,.019,zinc);
  type('478',(a+l-.191)*.5,-.037,2.719,.367,.146,bone,1,.067);
  B(l-.156,-.112,h,b,.222,p.h,walnut);
  for(let u=l-.118;u<b-.021;u+=.082)B(u,-.126,h+.016,u+.024,-.089,p.h-.026,oak);
  B(l-.143,-.181,h-.022,b,.114,h+.036,brass);
  for(const u of [r+.491,mid+.959,b-.688]){
    B(u-.021,-.427,h+.126,u+.024,.038,h+.167,brass);
    bar(u,-.389,h+.05,.091,.087,brass,10,.063);
    bar(u,-.389,h+.032,.019,.077,luminous,9);
  }
  // Display tables behind the two main lights. Their heights step down
  // towards the street so that small items don't disappear behind boxes.
  const q=(r+b-.181)*.5;
  for(const [u,t]of [[r+.079,q-.081],[q+.063,b-.228]]){
    B(u,.391,.21,t,1.123,.806,oak);
    B(u-.033,.355,.788,t+.028,1.136,.829,maple);
    B(u+.021,.808,.829,t-.015,1.103,1.028,walnut);
  }
  const first=(r+q)*.5;
  pot(first-.243,.652,.829,1.318,lemon);pot(first+.261,.899,1.028,.938,bone);
  for(let i=0;i<3;i++){
    const u=first+.114+i*.138;
    bar(u,.54,.829,.015,.067,cream,10);
    bar(u,.54,.842,.093,.048,i===0?lemon:porcelain,9,.056);
    loop(u+.061,.546,.895,.029,.008,brass,9);
  }
  for(let i=0;i<3;i++){
    const u=r+.287+i*.151;
    bar(u,.939,1.028,.073,.049,bone,9,.026);
    bar(u,.939,1.089,.378+.088*i,.024,paints[4],9,.008);
    bar(u,.939,1.467+.088*i,.019,.004,ebony,4);
  }
  beaded(q+.355,.827,1.028);
  const stand=b-.884;
  for(const u of [stand-.347,stand+.297])bar(u,.964,1.028,.611,.011,brass,5);
  for(let j=0;j<2;j++){
    const z=1.617-j*.248;
    rod(v(stand-.392,.951,z),v(stand+.339,.951,z),.013,brass,6);
    for(let k=0;k<4;k++)earring(stand-.264+.158*k,.946,z-.036,paints[j*4+k+2]);
  }
  for(let i=0;i<5;i++){
    const u=q+.241+i*.277;
    B(u-.094,.457,.829,u+.096,.62,.977,paints[(i+3)%12]);
    B(u-.023,.44,.832,u+.026,.649,.983,cream);
    dot(u,.438,.918,.029,brass);
  }
  // Handwoven cloth stripe runs over the rear bar, visible between the
  // display table and a row of coloured pendant globes.
  B(r+.225,2.161,.186,b-.142,2.488,.441,walnut);
  for(const t of [r+.269,b-.246])bar(t,2.372,.4,1.974,.024,brass,7);
  rod(v(r+.2,2.367,2.374),v(b-.148,2.367,2.374),.029,oak,7);
  const cloth=[wine,blue,ochre,green,paints[8],maple];
  for(let j=0;j<6;j++){
    const u=r+.345+j*.526,z=.843+[.012,.245,.039,.181,.126,.082][j];
    B(u,2.329,z,u+.432,2.395,2.402,cloth[j]);
    for(let i=0;i<5;i++)panel(u, u+.428,2.314,z+.092+i*.064,z+.127+i*.064,i%2?cream:brass);
    for(let i=0;i<9;i++)bar(u+.016+.049*i,2.346,z-.089,.096,.007,cream,4);
    const t=u+.216;
    bar(t,1.236,2.3+(j%2)*.165,h-2.3-(j%2)*.165,.009,brass,5);
    globe(t,1.236,2.271+(j%2)*.165,.119,cloth[(j+2)%6],11,1.354);
    bar(t,1.236,2.193+(j%2)*.165,.044,.124,luminous,10);
  }
  counter(a+1.282,b-1.083,4.667,1.146,walnut,cream,'panel');
  register(a+2.316,4.803,1.146);
  for(let j=0;j<3;j++){
    const z=1.298+j*.371;
    B(a+1.209,5.921,z,b-.333,6.295,z+.038,oak);
    for(let k=0;k<14;k++)bottle(a+1.39+.284*k,6.103,z+.039,.219,paints[(j+k)%12]);
  }
}
