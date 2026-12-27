// South front opposite the cinema. Two distinct recesses in 523, one
// full-height door in 517. Local +Y faces into each unit.
import {kalguksu} from './kalguksu.js';
import {B,v,rod,panel,quad,zinc,lead,ash} from '../bloor/detail.js';
import {colour,ebony,metal,luminous,bone,bar,disc,millwork} from './shop-millwork.js';
import {typeLine} from './shop-type.js';
import {shell} from './shop-room.js';
import {retail} from './shop-displays.js';
const cherry=colour(0xe44942,1.39), lacquer=colour(0x972322,.38),chalk=colour(0xd0cbc2,.0212);
const soot=colour(0x443b37,.0215), umber=colour(0x59463f,.0215);
const mint=colour(0x71ba46,1.19),denim=colour(0x2d5688),leaf=colour(0x6ba44c);

function cutlery(p){
  millwork(p);
  shell(p);
  retail(p);
  const {b,l,r,head:h}=p;
  // Dark planks continue over the angled return. The opening announcement
  // showed a red fascia, superseded by the charcoal shopfront in the shop's photo.
  for(let i=0;i<7;i++){
    const z=h+(p.h-h)*i/7;
    B(.014,-.141,z,b-.014,.084,z+(p.h-h)/7-.004,i%3?ebony:metal);
  }
  B(.016,-.223,p.h-.047,b-.016,.021,p.h+.012,lead);
  for(const x of [.076,b-.075]){
    B(x-.071,-.093,.166,x+.071,.145,h,lacquer);
    for(let j=0;j<19;j++)B(x-.065,-.115,.244+j*.148,x+.065,-.081,.377+j*.148,j%2?lacquer:cherry);
  }
  const x=b-.96;
  typeLine('KNIFEWEAR',x,-.205,h+.291,1.572,.235,cherry,0,.069,lacquer,.182,-.017);
  B(x-.636,-.211,h+.489,x-.33,-.138,h+.543,cherry);
  quad(v(x-.323,-.212,h+.467),v(x+.168,-.212,h+.498),v(x+.451,-.212,h+.577),v(x-.323,-.212,h+.577),cherry);
  // Narrow illuminated blade beside the recessed entry and the horizontal
  // crash bar on the exterior of the long, otherwise undivided pane.
  B(.126,.025,1.184,l,.134,1.243,zinc);
  B(r+.047,.174,.306,b-.154,.228,h-.038,ebony);
  const post=(r+b-.106)/2;
  for(const [i,c]of [...'KNIFEWEAR'].entries())typeLine(c,post,.124,h-.217-i*.274,.228,.227,cherry,0,.054,lacquer);
  typeLine('KNIFEWEAR',l-.686,.066,1.583,1.037,.123,bone,0,.017,bone,.154);
  typeLine('OPEN',l-1.031,.066,1.424,.364,.087,luminous,0,.018);
  // Red stepped wall and long rails. The pattern follows the shop's
  // pre-opening section. Products on the rails are original geometry.
  for(let j=0;j<10;j++){
    const y=.23+.119*Math.abs(j-5),z=.362+.213*j;
    B(.085,y,z,.161,5.823,z+.207,j%2?lacquer:colour(0xae3934));
    if(j%2){
      B(.168,y+.26,z+.068,.21,5.76,z+.122,metal);
      for(let i=0;i<14;i++){
        const u=y+.362+i*.319;
        B(.211,u,z+.04,.238,u+.021,z+.163,soot);
        const a=v(.239,u,z+.021),b=v(.239,u+.159,z+.029),c=v(.239,u+.218,z+.112),d=v(.239,u,z+.112);
        quad(a,b,c,d,zinc);
      }
    }
  }
}

function loans(p){
  const {w,head:h}=p;
  // Separate stair at the right of the three fixed lights. The doors sit
  // behind their own soffits, not in the plane of the centre pane.
  const c=w-1.229;
  const front={...p,b:c,w:c,trim:.143};
  millwork(front);
  const side={...p,a:c,w:w-c,axis:c+.569,l:c+.043,r:c+1.095,width:.958,n:0,m:0,trim:.037,d:.794};
  millwork(side);
  Object.assign(p,{windows:front.windows,sash:front.sash,sign:front.sign,letter:front.letter,shell:front.shell});
  shell(p);
  front.deep=p.deep;
  retail(front);
  B(c-.055,.137,.18,c+.056,5.944,h,chalk);
  for(let j=0;j<10;j++){
    const y=1.44+.299*j;
    B(c+.06,y,.182,w-.077,y+.299,.351+j*.167,ash);
    B(c+.068,y-.026,.324+j*.167,w-.074,y+.096,.359+j*.167,lead);
  }
  rod(v(w-.159,1.374,1.166),v(w-.159,4.292,2.816),.029,zinc,7);
  for(const a of [.012,w-.233])B(a,-.119,.165,a+.221,.152,p.h,chalk);
  B(.138,-.098,h,w-.138,.144,p.h,chalk);
  B(.272,-.164,h+.081,w-.272,-.084,p.h-.071,mint);
  const pivot=w*.5-.244;
  typeLine('easy',pivot-.363,-.201,h+.29,.713,.231,denim,1,.04);
  typeLine('financial',pivot+.725,-.201,h+.31,1.421,.254,bone,1,.04);
  const l=front.r+.043,r=c-.151;
  B(l,.013,2.416,r,.147,2.462,zinc);
  for(const [j,x] of [l+(r-l)/6,r-(r-l)/6].entries()){
    B(x-.327,.198,1.043,x+.327,.207,2.118,bone);
    panel(x-.312,x+.312,.189,1.37,1.879,j?leaf:denim);
    disc(x,.177,1.625,.178,j?denim:mint,16);
    for(let i=0;i<3;i++)B(x-.219,.174,1.138+i*.052,x+.128+.036*i,.195,1.156+i*.052,denim);
    for(const s of [-1,1])bar(x+.22*s,.203,2.112,.312,.006,zinc,4);
  }
  // Soot-coloured brick jambs bonded back into the buff courses. The
  // soldiers and the short projecting headers follow the two rows of sashes.
  const rise=(9.91-p.h)*.5;
  for(let k=0;k<2;k++){
    const z=p.h+k*rise,t=z+rise;
    for(const x of [.134,w-.134]){
      B(x-.122,-.086,z,x+.122,.026,t,soot);
      for(let i=0;i<34;i++)B(x-.119,-.101,z+i*rise/34,x+.119,-.074,z+(i+.91)*rise/34,i%3?soot:umber);
    }
    for(let i=0;i<56;i++){
      const a=w*i/56;
      B(a+.002,-.091,t-.84,a+w/56-.004,.032,t-.623,i%3?soot:umber);
    }
    for(let j=0;j<3;j++){
      const mid=w*(j+.5)/3;
      B(mid-.542,-.135,z+.389,mid+.542,.084,z+.521,soot);
      for(const s of [-1,1])for(let i=0;i<19;i++){
        const x=mid+s*.408,edge=x+s*(i%2?.191:.111);
        B(Math.min(x,edge),-.064,z+.523+i*.087,Math.max(x,edge),.014,z+.605+i*.087,(i+j)%3?soot:umber);
      }
    }
  }
}
export function southShop(p){
  if(p.no===467)kalguksu(p);
  else if(p.no===517)cutlery(p);
  else if(p.no===523)loans(p);
  else return false;
  return true;
}
