import {evaWindow} from './shop-window-art.js';
// Displays seen from Bloor. Fixtures are reconstructed where only the
// merchandise, shop format or an older storefront is documented.
import {B,v,X,Y,Z,place,quad,panel,tri,rod,cream,zinc,ash,lead,brass,oak,pair,glazing} from '../bloor/detail.js';
import {typeLine as type} from './shop-type.js';
import {colour,metal,ebony,bone,pot,walnut,maple,lemon,wine,jade,luminous,cool,bar,disc,globe,loop,frame,leaf,olive} from './shop-millwork.js';
import {card,bottle,plant,counter,register} from './shop-room.js';
const toast=colour(0xc77a39),crust=colour(0x9f4e23),pink=colour(0xe09faa),berry=colour(0xad2932);
const navy=colour(0x203243),papaya=colour(0xf07a34),bright=colour(0xffde45),foam=colour(0xf5e3bf);
const carmine=colour(0x8e1727),sky=colour(0x5191c1),mint=colour(0x709483),salmon=colour(0xe97958);
function tableLeg(x,y,s,paint=lead){
  bar(x,y,.18,.041,.207,paint,10,.189);
  bar(x,y,.221,s-.221,.038,paint,7);
}
function ringCake(x,y,z,m){
  for(let i=0;i<10;i++){
    const at=k=>v(x+.041*Math.cos(k*Math.PI/5),y+.041*Math.sin(k*Math.PI/5),z+.028);
    const p=at(i),q=at(i+1);
    rod(p,q,.023,toast,5);
    rod(p.add(v(0,0,.013)),q.add(v(0,0,.013)),.018,m,5);
  }
}
function breadRack(a,b,y,z,levels,serve){
  const w=b-a;
  for(const u of [a,b-.052])B(u,y,z,u+.052,y+.59,z+levels*.32,maple);
  for(let j=0;j<levels;j++){
    const f=z+.071+j*.319;
    B(a,y,f-.059,b,y+.613,f,oak);
    for(let i=0;i<4;i++)B(a,y+.09+.129*i,f,b,y+.142+i*.129,f+.021,walnut);
    const n=Math.max(1,Math.floor(w/.246));
    for(let i=0;i<n;i++){
      const u=a+(i+.5)*w/n;
      if((i+2*j)%7===2)continue;
      for(let t=0;t<2;t++)serve(u,y+.181+.205*t,f+.021,'loaf',(i+j+t)%2?0:3);
      if(i%3===0)card(u,y+.036,f,.144,.082);
    }
    B(a,y-.012,f+.043,b,y+.032,f+.076,brass);
  }
}
function counterTop(a,b,z,m){
  B(a,.613,.18,b,1.283,z-.058,m);
  B(a-.023,.56,z-.066,b+.02,1.309,z,cream);
  B(a,.59,.18,b,.62,.244,inkTrim);
}
const inkTrim=colour(0x272126);
function coldRail(a,b,z,s,arc){
  const path=arc?[[.513,0],[.513,.41],[.567,.71],[.744,.952],[.87,1],[1.31,1]]:[[.511,0],[.638,1],[1.278,1]];
  const point=(x,i)=>v(x,path[i][0],z+path[i][1]*s);
  for(let j=1;j<path.length;j++){
    quad(point(a,j-1),point(b,j-1),point(b,j),point(a,j),glazing(-7));
    for(const u of [a,b])rod(point(u,j-1),point(u,j),.022,lead,5);
  }
  B(a,.78,z+s-.028,b,.826,z+s+.021,brass);
  B(a+.016,.795,z+s-.046,b-.019,.838,z+s-.027,luminous);
}
function baguettes(x,y,z){
  bar(x,y,z,.419,.15,oak,12,.227);
  for(const h of [.09,.31,.391])bar(x,y,z+h,.023,.158+h*.198,walnut,12);
  for(let k=0;k<8;k++){
    const a=k*2.4;
    const p=v(x+.096*Math.cos(a),y+.096*Math.sin(a),z+.101);
    const q=p.add(v(.169*Math.cos(a),.169*Math.sin(a),.936-.07*(k%4)));
    rod(p,q,.047,k%3?toast:crust,7,.038);
    for(let j=0;j<4;j++){
      const u=q.add(p.sub(q).scale(.052+j*.096));
      rod(u.add(v(-.024,-.041,-.021)),u.add(v(.021,-.041,.023)),.009,foam,4);
    }
  }
}
function oven(x,y,z){
  B(x-.498,y,z,x+.498,y+.634,z+.757,zinc);
  B(x-.467,y-.063,z+.1,x+.319,y,z+.683,ebony);
  panel(x-.414,x+.265,y-.086,z+.151,z+.626,glazing(-7));
  for(const j of [0,1,2]){
    const h=z+.242+j*.166;
    disc(x+.402,y-.047,h,.044,j===0?berry:metal,10);
    rod(v(x-.383,y-.171,h),v(x+.224,y-.171,h),.025,lead,6);
    for(let k=0;k<5;k++)rod(v(x-.221+k*.076,y-.169,h),v(x-.16+k*.076,y-.169,h),.063,toast,8,.073);
  }
}
// Bloor-facing left door to the upper unit and separate recessed right
// shop entry. The long band and the four lower illustrations are relief.
export function originalChimneys(p){
  const {a,b,h,head,w}=p;
  const u=a+.224*w,r=b-1.275,x=(r+u)/2;
  p.sash=inkTrim;p.joinery=false;p.shell=p.sash;p.sign=bone;p.letter=ebony;
  p.windows=[[u+.116,r-.101,1]];
  B(a+.02,-.179,head,b-.021,.363,h,whiteBoard);
  B(a+.021,-.218,head-.055,b-.019,.04,head+.048,metal);
  for(const t of [a+.067,u,r,b-.087]){
    B(t-.062,-.136,.136,t+.058,.673,head+0.12,t===u||t===r?metal:lead);
    for(let j=0;j<13;j++)B(t-.071,-.158,.21+.194*j,t+.073,-.117,.23+.194*j,ash);
  }
  B(a+.167,.068,.182,u-.079,.426,head,ebony);
  frame(a+.162,u-.066,.012,.215,2.26,.039,lemon,.051);
  type('454',(a+.166+u-.047)*.5,-.028,2.534,.561,.163,lemon,1,.041);
  panel(a+.24,u-.126,.006,.343,1.946,glazing(-7));
  B(r+.061,.519,.173,b-.139,.59,head,metal);
  panel(r+.139,b-.191,.497,.328,2.544,glazing(-7));
  B(r+.213,.411,.989,r+.252,.527,1.671,zinc);
  for(const t of [r+.087,b-.094])B(t-.04,-.046,.18,t+.039,.607,head,metal);
  panel(u+.061,r-.05,.046,.914,head,glazing(-7));
  B(u+.041,-.06,.151,r-.05,.225,.929,inkTrim);
  type('EVA’S ORIGINAL',a+1.961,-.238,head+.626,2.368,.246,ebony,1,.069);
  type('CHIMNEY CAKES & ICE CREAM',a+1.966,-.236,head+.348,2.291,.093,carmine,1,.061);
  disc(a+.462,-.217,head+.519,.329,mint,22);
  disc(a+.462,-.225,head+.519,.281,bone,22);
  type('Eva’s',a+.451,-.264,head+.517,.537,.181,carmine,5,.04);
  for(let k=0;k<2;k++){
    const l=a+3.267+.811*k;
    B(l,-.194,head+.063,l+.807,-.166,h-.044,k?pink:papaya);
    const q=l+.394;
    if(!k){
      disc(q,-.207,head+.665,.197,navy,19);
      loop(q,-.219,head+.665,.168,.012,papaya,18);
      for(let j=0;j<3;j++)disc(q,-.225-.003*j,head+.614+j*.045,.113,j===1?bright:toast,11,.198);
    }else{
      // Half-shell silhouette and fillings on the right pink panel.
      for(let j=0;j<6;j++)disc(q-.167+.067*j,-.207,head+.646+.086*Math.sin(j*.626),.071,j%2?jade:wine,9);
      disc(q,-.219,head+.634,.189,navy,24,.836);
      disc(q,-.222,head+.633,.163,bright,24,.738);
      panel(q-.219,q+.219,-.227,head+.468,head+.61,pink);
      panel(q-.192,q+.192,-.233,head+.598,head+.613,navy);
    }
    type(k?'HAPPY':'GUERRILLA',q,-.241,head+.376,k?.399:.482,.071,navy,0,.008);
    type(k?'TACO':'BURGER',q,-.241,head+.275,k?.326:.36,.068,navy,0,.008);
  }
  const t=(a+.166+u-.047)*.5;
  frame(a+.188,u-.09,-.057,2.297,2.763,.026,lemon,.069);
  type('GLO ON',t,-.039,2.018,.496,.091,lemon,0,.021);
  type('ANNEX',t,-.039,1.878,.483,.094,lemon,0,.021);
  B(u-.211,-.057,1.008,u-.177,.011,1.232,brass);
  evaWindow(p);
  type('ICE CREAM',b-.65,.371,1.483,.769,.136,mint,1,.071);
}
const whiteBoard=colour(0xeae4d8);
function bear(x,y,z){
  globe(x,y,z+.105,.098,toast,9,1.083);
  for(const k of pair){
    globe(x+k*.082,y,z+.194,.039,toast,7);
    disc(x+k*.081,y-.035,z+.193,.022,foam,10);
    disc(x+k*.037,y-.097,z+.122,.011,ebony,8);
    disc(x+k*.038,y-.099,z+.125,.003,cream,6);
    globe(x+k*.075,y-.056,z+.024,.032,walnut,7,.71);
  }
  globe(x,y-.089,z+.085,.041,foam,8,.81);
  disc(x,y-.13,z+.097,.012,ebony,8);
}
function miniJet(x,y,z){
  globe(x,y,z+.082,.103,sky,12,.855);
  const pt=(u,vv,h)=>v(x+.787*u+.617*vv,y-.617*u+.787*vv,z+h);
  rod(pt(0,-.122,.185),pt(0,.093,.209),.023,bone,9,.015);
  globe(x-.075,y-.096,z+.185,.023,bone,7);
  for(const s of pair){
    for(let k=0;k<4;k++)rod(pt(.02*s,-.068+k*.028,.201),pt(.02*s,-.059+k*.028,.202),.004,navy,5);
    quad(pt(.019*s,-.046,.183),pt(.132*s,.047,.204),pt(.131*s,.067,.204),pt(.016*s,.026,.187),bone);
    rod(pt(.069*s,-.027,.17),pt(.069*s,.019,.17),.014,navy,8);
    tri(pt(0,.042,.198),pt(.043*s,.112,.209),pt(0,.102,.207),bone);
  }
  tri(pt(0,.05,.206),pt(0,.095,.261),pt(0,.112,.208),berry);
}
export function showcase(p,{serve,seat}){
  const {fit,no,windows,display,mid:a,deep,head}=p;
  if(!windows.length)return false;
  const [start,end]=windows[0],l=start+.081,r=end-.079,mid=(l+r)/2,w=r-l;
  if(w<.63)return false;
  if(fit==='bakery'){
    if(no===370){
      counterTop(l,r,.782,walnut);
      breadRack(l,r-.57,.601,.788,2,serve);
      baguettes(r-.248,.938,.782);
      for(let j=0;j<3;j++)B(l-.028,.56,.38+j*.134,r+.019,.611,.411+j*.134,oak);
      for(const x of [l+.135,l+.411,l+.691]){
        rod(v(x,1.98,head),v(x,1.98,2.149),.014,brass,4);
        bar(x,1.98,2.016,.149,.137,cream,8,.044);
      }
    }else{
      const m=l+w*.427;
      const z=1.024;
      counterTop(l,r,z,jade);
      coldRail(m,r,z,.506,false);
      for(let k=0;k<5;k++)serve(m+(r-m)*(k+.5)/5,.847,z,'loaf',k%2?3:0);
      baguettes(l+.263,1.051,z);
      plant(m-.122,.693,z,.47,cream);
      breadRack(p.a+.207,p.b-.227,deep-.581,1.291,3,serve);
    }
  }else if(fit==='pancake'){
    // Pale yellow, scalloped soufflé stand, whipped fruit and domes.
    counterTop(l,r,.876,bright);
    for(let j=0;j<4;j++){
      const u=l+(j+.5)*w/4,t=1.157+.113*(j%2);
      bar(u,.917,.875,.034,.174,bone,16);
      bar(u,.917,.901,t-.908,.035,brass,8);
      bar(u,.917,t-.031,.044,.212,bone,15);
      serve(u,.917,t+.012,'stack',j);
      for(const k of pair){
        globe(u+k*.044,.865,t+.155,.032,berry,7,1.22);
        globe(u+k*.068,.891,t+.154,.018,navy,5);
      }
      if(j%2===0){
        bar(u,.917,t+.014,.223,.181,glazing(-7),14,.173);
        bar(u,.917,t+.237,.084,.173,glazing(-7),14,.043);
        globe(u,.917,t+.34,.027,brass);
      }
      card(u,.593,.88,.127,.119);
    }
    for(const k of pair){
      const x=mid+k*w*.272;
      rod(v(x,.411,head),v(x,.411,2.247),.012,lead,5);
      disc(x,.374,2.072,.232,k>0?bright:bone,19);
      disc(x,.368,2.054,.132,k>0?bone:bright,16,.562);
    }
  }else if(fit==='cones'){
    counterTop(l,r,.989,walnut);
    oven(mid+.526,.873,.99);
    for(let i=0;i<4;i++){
      const x=l+.153+i*.242,t=1.041+.096*(i%2);
      bar(x,.694,.991,t-.986,.088,zinc,7);
      for(let j=0;j<7;j++)bar(x,.694,t+j*.031,.033,.061+j*.006,j%2?toast:crust,11,.068+j*.006);
      for(let j=0;j<4;j++)globe(x,.694,t+.245+j*.053,.113-j*.02,[bone,pink,foam,bone][i],8,.68);
      card(x,.553,.992);
    }
    for(let i=0;i<6;i++)bottle(l+.206+i*.169,1.133,1,.27,[wine,jade,walnut][i%3]);
  }else if(fit==='sushi'||fit==='diner'){
    if(no===362){
      // Low refrigerated rail with a rounded glass nose and a side stack of bowls.
      counterTop(l,r,.943,inkTrim);
      coldRail(l,r-.552,.943,.343,true);
      for(let j=0;j<Math.floor((w-.54)/.31);j++)serve(l+.179+.308*j,.766,.945,'maki',j);
      for(let j=0;j<5;j++)bar(r-.271,.846,.944+j*.043,.075,.064,bone,9,.108);
      for(let j=0;j<8;j++)B(l+.125+j*.196,.504,.423,l+.166+j*.196,.599,.935,maple);
    }else if(no===525||fit==='diner'){
      // Dining seats behind glazing with timber banquettes. No display fridge.
      const count=Math.max(1,Math.floor(w/1.387));
      for(let i=0;i<count;i++){
        const x=l+(i+.5)*w/count;
        tableLeg(x,1.068,.923);
        if(fit==='diner')bar(x,1.068,.92,.057,.363,oak,14);
        else B(x-.409,.717,.916,x+.418,1.445,.976,walnut);
        for(const k of pair){
          const t=x+k*.538;
          B(t-.181,.693,.565,t+.18,1.437,.672,fit==='diner'?navy:carmine);
          B(t-.122,.773,.175,t+.123,1.362,.579,oak);
          B(t+k*.17-.041,.696,.579,t+k*.17+.042,1.445,1.261,fit==='diner'?navy:carmine);
          serve(x+k*.163,1.065,.982,fit==='diner'?'soup':'maki',i);
        }
        bottle(x,1.36,.976,.201,walnut);
        card(x,.759,.976,.134,.17);
      }
      if(fit==='diner')plant(r-.148,1.881,.19,1.47,brass);
    }else{
      const box=fit==='sushi'&&no===493;
      counterTop(l,r,box?.777:1.078,box?carmine:maple);
      if(box){
        B(l+.041,.59,.778,l+w*.46,1.196,1.248,walnut);
        for(let k=0;k<3;k++){
          const x=l+.24+.391*k;
          B(x-.152,.706,1.247,x+.15,1.061,1.667,foam);
          disc(x,.694,1.443,.063,carmine,11);
          loop(x,.872,1.674,.082,.009,walnut,9);
        }
        for(let i=0;i<2;i++){
          const x=mid+.396+i*.511;
          for(let j=0;j<3-i;j++){
            B(x-.19,.739,.78+j*.094,x+.19,1.054,.865+j*.094,inkTrim);
            B(x-.19,.72,.844+j*.094,x+.19,1.054,.881+j*.094,carmine);
          }
          serve(x,.901,.787+(3-i)*.094,'maki',i);
        }
        type('PICK UP',l+w*.228,.554,1.017,Math.min(1.007,w*.334),.173,bone,1,.043);
      }else{
        coldRail(l,r,1.078,.472,false);
        for(let k=0;k<Math.floor(w/.39);k++){
          const u=l+.201+k*.39;
          serve(u,.75,1.081,'maki',k);
          if(!(k%2))card(u,.609,1.082);
        }
      }
    }
  }else if(fit==='coffee'){
    const tim=p.name==='TIM HORTONS';
    if(tim){
      const f=no===526,z=f?.746:.971,b=Math.min(r,l+(f?2.47:2.106));
      counterTop(l,b,z,f?carmine:walnut);
      coldRail(l,b,z,f?.871:.52,!f);
      for(let j=0;j<(f?4:2);j++){
        const s=z+.038+j*.187;
        B(l+.025,.635,s-.034,b-.022,1.159,s,lead);
        for(let i=0;i<Math.floor((b-l-.06)/.162);i++){
          const x=l+.118+i*.161;
          if(i%5===1)card(x,.626,s,.094,.069);
          ringCake(x,.831,s,[berry,foam,pink,crust][(i+j)%4]);
        }
      }
      if(!f&&r-b>.68)for(let k=0;k<2;k++)bar(b+.168+k*.305,.813,.183,.93,.133,carmine,12,.188);
    }else{
      const n=Math.max(2,Math.floor(w/.536));
      for(let k=0;k<n;k++){
        const x=l+(k+.5)*w/n,z=.872+.264*(k%3);
        B(x-.224,.644,.179,x+.218,1.175,z,p.no===533?k%2?sky:navy:maple);
        B(x-.238,.625,z,x+.229,1.184,z+.034,brass);
        disc(x,.631,z-.125,.033,bone,9);
        const q=z+.036;
        if(no===533){
          if(k%2)bear(x,.856,q);
          else miniJet(x,.856,q);
          bar(x,.878,q,.324,.173,glazing(-7),12,.164);
          bar(x,.878,q+.324,.067,.164,glazing(-7),12,.036);
          globe(x,.878,q+.412,.027,brass);
        }else serve(x,.861,q,'cake',k);
        card(x,.649,q,.116,.084);
      }
    }
  }else if(fit==='slice'){
    const z=.949,q=Math.min(r,l+3.141);
    counterTop(l,q,z,no===558?papaya:metal);
    coldRail(l,q,z,.442,no!==558);
    for(let i=0;i<Math.floor((q-l)/.411);i++){
      const x=l+.207+i*.41;
      serve(x,.855,z+.037,'pizza',i);
      card(x,.674,z+.02,.135,.113);
    }
    for(let i=0;i<5;i++)B(l+.037,1.024,1.715+i*.054,l+.443,1.395,1.761+i*.054,i%2?papaya:foam);
    B(l+.017,1.007,1.659,l+.447,1.398,1.72,lead);
    for(const x of [l+.047,l+.418])B(x,1.342,1.39,x+.028,1.374,1.667,zinc);
  }else return false;
  return true;
}
