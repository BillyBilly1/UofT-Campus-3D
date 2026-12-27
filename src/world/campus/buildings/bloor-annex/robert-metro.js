// Metro, 425 Bloor W. North is the long solid elevation. Robert Street
// receives the window, stock, tills and the parkette. See bloor-metro.md.
import {B,v,X,Y,Z,place,panel,quad,tri,rod,glazing,lead,zinc,ash,brass,cream,face,emitter} from '../bloor/detail.js';
import {colour,bar,disc,frame,metal,ebony,bone,glass,maple,walnut,jade,luminous,paints,leaf,olive} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {retail} from './shop-displays.js';
import {lamp,bottle} from './shop-room.js';

const chalk=colour(0xccc3ac,.0213),warm=colour(0xbcb099,.0213),cool=colour(0xb7b0a5,.0213),
  tan=colour(0xaf9d84,.0213),sill=colour(0x544b45,.0214),seam=colour(0x83796e,.0214),
  red=colour(0xde292d,1.427),edge=colour(0x972129,.44),tin=colour(0xa6a09a,.455),
  floor=colour(0xb1aaa1,.0214),charcoal=colour(0x363738,.414),rubber=colour(0x373937,.0214),
  grey=colour(0x716960,.0213),clear=glazing(-6),copper=colour(0xbb6d46,.42),
  asphalt=colour(0x524842,.0214),buff=colour(0xa29179,.0218),rock=colour(0x686166,.0212);
const gl=3.355,corner=21.574,front=-1.313,southGate=35.135;
function cladding(a,b,y,zs,n){
  const w=(b-a)/n;
  B(a,y+.017,zs[0],b,y+.194,zs.at(-1),seam);
  for(let i=0;i<n;i++){
    for(let j=1;j<zs.length;j++){
      const m=[warm,cool,warm,chalk,warm,tan][(i+3*j)%6];
      B(a+i*w+.007,y,zs[j-1]+.007,a+(i+1)*w-.007,y+.026,zs[j]-.007,m);
    }
  }
}
function sign(x,y,h,width){
  const z=(h+gl)/2+.034;
  for(const u of [z-.284,z+.331])B(x-width*.481,y-.09,u,x+width*.48,y+.049,u+.061,metal);
  type('metro',x,y-.277,z,width,1.697,red,0,.216,edge,.139,-.041);
}
function capping(a,b,y,h){
  B(a,y-.054,h-.106,b,y+.288,h-.017,chalk);
  B(a,y-.077,h-.016,b,y+.398,h+.049,zinc);
  B(a,y-.041,gl-.056,b,y+.217,gl+.024,metal);
}
function entrance(x,number){
  // Leading fixed screens / sliding leaves. The opening is closed in
  // the simulation, just behind its ribbed threshold.
  const l=x-2.291,r=x+2.291;
  B(l,-.073,.132,r,.654,.179,zinc);
  B(l+.063,.051,.177,r-.062,.553,.19,rubber);
  for(let j=0;j<17;j++)B(l+.089,.066+j*.028,.191,r-.081,.075+j*.028,.193,metal);
  for(const u of [l,r-.097])B(u,-.067,.166,u+.097,.629,gl,metal);
  for(let i=0;i<4;i++){
    const a=x+(i-2)*1.102,b=a+1.102,sliding=i===1||i===2;
    const y=sliding?.501:.606;
    frame(a,b,y-.048,.192,2.704,.054,zinc);
    panel(a+.03,b-.034,y,.239,2.657,clear);
    B(a,y-.052,.201,b,y+.034,.384,metal);
    B(a,y-.061,1.092,b,y+.031,1.153,tin);
    if(sliding){
      const mid=a+.551;
      disc(mid,y-.02,1.427,.122,edge,17);
      const dx=i===1?1:-1;
      const p=(u,t)=>v(mid+u*dx,y-.026,1.427+t*dx);
      tri(p(-.073,-.048),p(.084,0),p(-.073,.048),bone);
      B(mid-.128,y-.026,1.664,mid+.118,y-.014,2.042,bone);
      for(let j=0;j<7;j++)panel(mid-.103,mid+.066+.024*(j%2),y-.031,1.744+j*.037,1.751+j*.037,j===6?edge:charcoal);
    }
  }
  B(l,.018,2.686,r,.668,gl,chalk);
  B(l+.094,.007,2.671,r-.101,.556,2.75,zinc);
  B(x-.173,-.097,2.65,x+.173,.07,2.781,metal);
  B(x-.084,-.104,2.676,x+.084,-.078,2.736,ebony);
  type('Entrance',x,-.024,3.029,1.891,.309,edge,1,.022);
  if(number)type('425',r-.476,-.027,3.048,.413,.177,metal,0,.011);
}
function north(w,h,x){
  const l=x-2.291,r=x+2.291;
  // The surveyed building steps at x=20.71. Keep the north projection
  // above the pedestrian clearway, separate from the main east plane.
  cladding(0,corner,.879,[.137,.732,1.734,2.743,gl,4.651,h],10);
  capping(0,corner,.879,h);
  B(.011,.788,.123,corner,1.203,.452,sill);
  B(0,.809,.133,.184,1.21,h,grey);
  B(corner-.167,-.036,.124,corner+.067,1.101,h,seam);
  cladding(corner,l,.026,[.136,.655,1.713,2.744,gl],3);
  cladding(r,w,.026,[.135,.655,1.713,2.744,gl],1);
  B(corner,-.031,.125,l,.417,.43,sill);
  B(r,-.031,.125,w,.419,.43,sill);
  B(corner,front+.022,gl,w,.362,h,tan);
  cladding(corner,w,front,[gl,4.617,h],5);
  capping(corner,w,front,h);
  B(corner-.028,front-.024,h-.095,corner+.126,1.014,h+.046,zinc);
  B(corner,front+.051,gl-.041,w,.061,gl,tin);
  for(let j=0;j<5;j++){
    const u=corner+1.166+2.339*j;
    B(u-.152,-.897,gl-.075,u+.151,-.558,gl-.025,metal);
    B(u-.115,-.866,gl-.083,u+.118,-.591,gl-.069,luminous);
  }
  sign((corner+w)/2,front,h,9.432);
  entrance(x,true);
  // Double leafs open into a separate draught lobby, facing Bloor.
  for(const side of [-1,1]){
    const c=x+side*1.094;
    frame(c-1.07,c+1.07,2.651,.186,2.795,.044,zinc);
    panel(c-1.037,c+1.036,2.684,.215,2.733,clear);
    B(c-.033,2.657,.217,c+.033,2.719,2.757,tin);
    B(c-1.055,2.643,1.072,c+1.063,2.752,1.137,zinc);
    const u=x+side*2.174;
    quad(v(u,.599,.192),v(u,2.691,.192),v(u,2.691,2.784),v(u,.599,2.784),glass);
    B(u-.047,.539,2.719,u+.043,2.714,2.782,zinc);
  }
  for(const u of [corner+.881,l-.577]){
    B(u-.089,-.074,.23,u+.097,.024,3.252,seam);
    for(let j=0;j<3;j++)B(u-.125,-.131,.526+j*1.147,u+.13,.012,.573+j*1.147,zinc);
  }
  B(corner+1.516,-.103,.716,corner+2.422,.086,1.487,tin);
  frame(corner+1.542,corner+2.399,-.13,.745,1.461,.029,lead);
  for(let j=0;j<10;j++)B(corner+1.611,-.157,.774+j*.062,corner+2.32,-.111,.8+j*.062,metal);
  for(const u of [2.118,12.886,19.511]){
    B(u-.091,.691,2.743,u+.091,.943,3.079,metal);
    B(u-.073,.685,2.807,u+.077,.701,3.031,luminous);
    B(u-.141,.668,3.024,u+.143,.904,3.097,lead);
  }
}
function drinks(){
  // Through the Robert windows the photograph shows tall stacks of
  // shrink-wrapped drinks, interspersed with green cardboard flats.
  for(let k=0;k<6;k++){
    const a=25.992+k*1.019;
    B(a,.358,.181,a+.998,1.083,.302,walnut);
    for(let j=0;j<6;j++){
      const h=.304+j*.271;
      const pack=[jade,paints[0],pewter,pewter,blue,jade][k];
      B(a,.373,h,a+.973,1.076,h+.253,pack);
      if(k===0||k===5){
        B(a+.01,.359,h+.039,a+.962,.375,h+.081,bone);
        disc(a+.379,.351,h+.142,.081,olive,9);
        disc(a+.534,.351,h+.142,.081,chalk,9);
      }else{
        for(let i=0;i<7;i++){
          const x=a+.086+i*.134;
          bar(x,.39,h+.016,.177,.062,pewter,7);
          bar(x,.39,h+.191,.046,.061,pewter,7,.027);
          bar(x,.39,h+.237,.017,.031,blue,6);
          bar(x,.39,h+.061,.079,.063,i%3?pack:blue,7);
          disc(x,.324,h+.109,.026,ivory,6);
        }
        panel(a,a+.969,.308,h+.002,h+.254,glass);
      }
    }
  }
}
const pewter=colour(0x7a9b9e,.428),blue=colour(0x285878,.426),ivory=colour(0xe3e4d9,.399);
function salesFloor(){
  B(.024,.037,.114,38.124,10.081,.181,floor);
  B(.024,.123,gl+.037,38.122,10.094,gl+.115,ivory);
  B(.124,9.79,.143,38.137,9.904,gl+.043,cool);
  B(37.943,.076,.165,38.119,9.913,gl+.041,grey);
  for(let i=1;i<47;i++)face(v(i*.802,.091,.183),X.scale(.009),Y.scale(9.732),zinc);
  for(let i=1;i<13;i++)face(v(.153,i*.802,.183),X.scale(37.787),Y.scale(.009),zinc);
  for(const y of [1.66,4.927,8.324]){
    B(.127,y-.027,gl-.024,37.943,y+.036,gl+.024,lead);
    for(let j=0;j<17;j++)lamp(1.19+2.19*j,y,gl+.04,.183,'strip',bone);
  }
  for(const x of [3.145,13.943,24.724,34.684])
    emitter(v(x,1.441,2.71),5.186,6.48,0xffefe2,2);
  // The main entry faces Bloor at station zero. Keep the first four
  // metres between the door and the checkouts clear.
  retail({no:425,a:3.777,b:25.54,w:21.763,head:gl,fit:'supermarket',deep:9.752,
    axis:southGate,sign:red,sash:tin,windows:[[4.137,6.821],[7.21,11.336],[11.49,15.041],
      [15.172,18.772],[18.886,22.051]]});
  drinks();
  for(const u of [28.55,31.74]){
    B(u-.913,5.162,.177,u+.945,6.901,1.03,metal);
    B(u-.978,5.147,1.022,u+.996,6.924,1.097,chalk);
    for(let j=0;j<9;j++)bottle(u-.743+j*.19,5.339,1.099,.31,j%2?jade:pewter,ivory);
    B(u-.727,6.379,1.109,u+.723,6.647,2.482,edge);
    for(let j=0;j<6;j++)panel(u-.551,u+.546-.052*(j%2),6.375,1.778+.077*j,1.803+.077*j,bone);
  }
}
function west(d,h){
  const end=southGate-2.291,right=southGate+2.291;
  B(front+.051,.009,gl,d,.172,h,cool);
  cladding(front,d,-.042,[gl,4.617,h],18);
  capping(front,d,-.053,h);
  B(13.511,-.141,gl+.039,27.122,.137,h+.093,chalk);
  sign(20.271,-.152,h,11.428);
  B(.016,-.029,.146,end,.184,.359,sill);
  B(.021,-.077,.345,end,.191,.414,tin);
  B(0,-.092,.15,.299,.265,gl,metal);
  B(right,-.029,.141,d,.201,gl,cool);
  for(let j=0;j<19;j++){
    const a=.256+j*(end-.256)/19,b=.256+(j+1)*(end-.256)/19;
    frame(a,b,.027,.378,gl,.044,metal,.139);
    B(a+.044,.046,2.684,b-.044,.124,2.726,zinc);
    panel(a+.031,b-.03,.101,.418,gl-.026,clear);
    if(j%4===3){
      B(a-.011,.178,.182,a+.171,.514,gl,ivory);
      B(a-.031,.164,.182,a+.207,.544,.419,lead);
    }
  }
  entrance(southGate,false);
  salesFloor();
}
function granite(profile,seat){
  const mid=profile.reduce((p,[x,y])=>p.add(v(x,y)),v(0,0)).scale(1/profile.length);
  const centre=v(mid.x,mid.y,seat);
  for(let j=0;j<profile.length;j++){
    const build=(i,base)=>{
      const [x,y,z]=profile[i%profile.length];
      return base?v(x*.921+mid.x*.079,y*.921+mid.y*.079,.199):v(x,y,z);
    };
    const a=build(j,true),b=build(j+1,true),p=build(j,false),q=build(j+1,false);
    quad(a,b,q,p,j%2?grey:rock);
    const l=p.scale(.927).add(centre.scale(.073)),r=q.scale(.927).add(centre.scale(.073));
    quad(p,q,r,l,j%3?seam:cool);
    tri(l,r,centre,j%2?rock:grey);
    const n=Math.ceil(p.sub(q).len()/.216);
    for(let k=0;k<n-1;k++){
      const f=(k+.092)/n,g=(k+.592)/n;
      const normal=b.sub(a).cross(Z).unit().scale(.004);
      rod(a.scale(1-f).add(b.scale(f)).add(normal),p.scale(1-g).add(q.scale(g)).add(normal),.009,seam,4);
    }
  }
}
// Small leaf clusters with a woody stem at the two ends of the deck.
// The inner walking strip starts at local y = -1.55. Keep it clear.
function dogwood(x,y,r,h,k){
  const bark=colour(0x664430,.0216),tip=colour(0x93a357,.0219);
  for(let j=0;j<7;j++){
    const a=j*2.4+k*.732,dx=Math.cos(a)*r,dy=Math.sin(a)*r;
    const q=v(x+dx*.61,y+dy*.61,.194+h*(.47+.043*((k+j*3)%6)));
    rod(v(x,y,.184),q,.012,bark,4,.006);
    for(let n=0;n<9;n++){
      const b=n*2.399+j,c=Math.cos(b),s=Math.sin(b),sign=n%2?1:-1;
      const p=q.add(v(c*.043,s*.044,(n-6)*.027));
      const base=p.add(v(c*.102,s*.107,.077)),width=v(-s*.038,c*.038,.016*sign);
      const end=p.add(v(c*.197,s*.197,.146+.04*sign));
      const m=(j+n+k)%5===0?tip:(n%3?leaf:olive);
      for(const side of [1,-1]){
        const t=base.add(width.scale(side));
        tri(p,t,end,m);tri(p,end,t,m);
      }
    }
  }
}
function hoop(x){
  // Bent stainless bicycle stands toward the car park.
  for(const y of [-7.455,-6.523]){
    B(x-.097,y-.101,.166,x+.097,y+.101,.201,slateMetal);
    bar(x,y,.194,.598,.033,zinc,9);
    for(const offset of [-.069,.069])bar(x+offset,y,.201,.009,.012,metal,5);
    let q=v(x,y,.792);
    for(let j=1;j<=5;j++){
      const a=j*Math.PI/10;
      const p=v(x,y+(y< -7.1?1:-1)*.126*(1-Math.cos(a)),.792+.126*Math.sin(a));
      rod(q,p,.033,zinc,9);q=p;
    }
  }
  rod(v(x,-7.329,.918),v(x,-6.649,.918),.033,zinc,9);
}
const slateMetal=colour(0x665d59,.44);
function parkette(){
  // Flush slats stay within 17 mm of the walk. The granite and fixed
  // seat footprints correspond to the shared scene obstacles.
  for(let j=0;j<32;j++){
    const y=-4.787+j*.129;
    B(16.759,y,.173,32.52,y+.124,.195,j%3?buff:liner);
    for(let k=0;k<5;k++){
      const u=17.161+(j%3)*.77+k*3.284;
      if(u<32.51)B(u,y,.194,u+.01,y+.124,.196,grey);
    }
  }
  granite([[20.582,-3.321,.862],[21.36,-3.879,.896],[22.671,-3.794,1.117],
    [23.353,-2.306,1.234],[22.414,-1.758,.936],[20.862,-2.27,.713]],.901);
  granite([[28.039,-4.021,.676],[28.538,-4.376,.629],[29.81,-3.97,.797],
    [31.545,-2.585,1.021],[31.213,-1.988,1.169],[29.352,-2.661,.931],[28.164,-3.419,.816]],.73);
  for(const x of [24.991,26.274])B(x-.041,-2.631,.194,x+.049,-2.123,.591,copper);
  for(let j=0;j<22;j++){
    const x=24.744+.082*j;
    B(x,-2.674,.589,x+.076,-2.062,.677,buff);
    for(const y of [-2.603,-2.15])bar(x+.039,y,.678,.003,.007,zinc,5);
  }
  for(const x of [24.837,25.645,26.411]){
    for(const y of [-2.579,-2.156])bar(x,y,.672,.211,.018,zinc,7);
    rod(v(x,-2.579,.879),v(x,-2.156,.879),.021,tin,7);
  }
  for(const x of [35.556,36.767,37.978,39.189])hoop(x);
  for(const [i,[a,b,y,y1]]of [
    [15.64,17.903,-4.223,-2.311],[22.879,25.782,-4.223,-3.229],
    [26.228,27.76,-4.223,-3.372],[31.779,33.487,-4.223,-2.032]
  ].entries()){
    B(a,y,.167,b,y1,.249,asphalt);
    for(const v of [y,y1])B(a-.049,v-.041,.186,b+.049,v+.041,.328,slateMetal);
    for(const u of [a,b])B(u-.044,y,.186,u+.044,y1,.328,slateMetal);
    for(let u=a+.27;u<b-.14;u+=.389)for(let v=y+.238;v<y1-.107;v+=.414){
      const seed=Math.round(17*u+23*v);
      dogwood(u,v,.207+(seed%4)*.033,.614+.091*((i+seed)%5),seed);
    }
  }
  // Low grass and soil taper toward the continuous clear walking strip.
  for(const [x0,x1,y]of [[7.525,15.911,-1.414],[22.762,27.41,-1.103],[31.372,33.069,-1.91]]){
    const n=Math.round((x1-x0)*6);
    for(let i=0;i<n;i++){
      const x=x0+(x1-x0)*i/n,dy=y-(i/n)*.31;
      B(x,dy,.151,x+(x1-x0)/n,-.582,.198,asphalt);
      for(let k=0;k<3;k++){
        const p=v(x+.076,dy+.077+k*.16,.196);
        for(let t=0;t<4;t++){
          const a=.063*Math.sin(2.11*t+i),b=.064*Math.cos(2.11*t+i);
          const q=p.add(v(a,b,.081+.033*((k+t+i)%4)));
          tri(p.add(v(-.027,.006)),p.add(v(.027,-.006)),q,t%2?olive:leaf);
          tri(p.add(v(.027,-.006)),p.add(v(-.027,.006)),q,t%2?olive:leaf);
        }
      }
    }
  }
}
const liner=colour(0x928471,.0218);
export function robertMetro(w,d,h,store){
  north(w,h,w*store.door);
  place(v(w,0),Y,()=>{
    west(d,h);
    parkette();
  });
}
