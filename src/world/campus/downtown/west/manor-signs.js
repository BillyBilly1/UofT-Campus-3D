// 184, 200.1–207.3 s. Lettering and small product studies follow the
// tilted portable panels. Individual printed photos are not imported.
import {M,v,text,quad,tri,tau} from './craft.js';
const paper=new M(0xfff9ea,.241),ink=new M(0x271c25,.228),
  red=new M(0xb02741,.211),ochre=new M(0xd8974d,.217),sand=new M(0xf2d7a6,.221),
  lettuce=new M(0x739346,.271),basil=new M(0x49632e,.242),mozz=new M(0xf0e9c7,.264),
  shadow=new M(0x4f2831,.212),meat=new M(0x7e4236,.226),berry=new M(0x771338,.227),
  rose=new M(0xed7a9d,.233),pink=new M(0xf3c6d3,.229),wine=new M(0xa91943,.241),
  cola=new M(0x510724,.216),yellow=new M(0xf3de64,.257),
  mint=new M(0x658346,.254),icy=new M(0x9fd7e6,.219),blue=new M(0x4473ab,.23);

function graphics(q){
  function oval(x,z,dx,dz,m,y=.012,n=12,turn=0){
    const c=q(x,z,y),co=Math.cos(turn),si=Math.sin(turn);
    const p=i=>{
      const a=tau*i/n,u=dx*Math.cos(a),t=dz*Math.sin(a);
      return q(x+u*co-t*si,z+t*co+u*si,y);
    };
    for(let i=0;i<n;i++)tri(c,p(i),p(i+1),m);
  }
  function block(x,r,z,t,m,y=.009){
    quad(q(x,z,y),q(r,z,y),q(r,t,y),q(x,t,y),m);
  }
  function word(s,x,z,w,h,m,space=.014){
    // Move the upper strokes ahead of the pitch of the panel.
    text(s,x,q(x,z-h/2,space).y,z,w,h,m);
  }
  return {oval,block,word};
}
export function sandwich(q){
  const {oval,block,word}=graphics(q);
  word('ITALIAN',0,.862,.407,.07,paper);
  word('SANDWICH',0,.763,.482,.073,paper);
  word('12',.032,.587,.234,.206,paper);
  // The dollar sign is a two-bowl stencil, distinct from the digits.
  word('S',-.139,.619,.071,.108,paper);
  block(-.144,-.134,.541,.697,paper,.017);
  oval(0,.292,.266,.063,shadow,.009,20,-.044);
  // Toasted roll, cheese, folds of meat and herb leaves.
  oval(-.006,.319,.251,.057,ochre,.012,20,-.083);
  oval(-.004,.328,.24,.043,sand,.014,19,-.084);
  for(let i=0;i<10;i++){
    const x=i*.048-.218,h=.339-.065*x+.013*Math.cos(i*2.114);
    oval(x,h,.037,.038+.015*Math.sin(2.733*i),i%2?red:meat,.017+i%2*.0025,8,.311*i);
    oval(x-.008,h+.007,.021,.023,i%2?meat:shadow,.023+i%2*.0025,7);
  }
  for(let i=0;i<4;i++){
    const x=-.197+.104*i;
    quad(q(x-.026,.366,.031),q(x+.042,.303,.031),q(x+.116,.376,.031),q(x,.403,.031),mozz);
  }
  for(let i=0;i<11;i++)oval(-.201+.0396*i,.385-.003*i,.061,.019,i%3?lettuce:basil,.034+.0024*(i%3),7,i*.51);
  for(let i=0;i<3;i++){
    const x=(i-1)*.134,z=.426-.009*i;
    oval(x,z,.106,.052,ochre,.046+.001*i,12,-.096);
    oval(x-.021,z+.008,.055,.024,sand,.049+.001*i,10,.171);
  }
  for(let i=0;i<16;i++)oval(-.193+i*.025,.422+.009*Math.sin(i*2.413),.007,.003,i%3?meat:sand,.054,5);
  word('AMICO',0,.163,.355,.055,paper);
  block(-.229,.229,.122,.128,paper);
}
export function drinks(q){
  const {oval,block,word}=graphics(q);
  block(-.282,.282,.147,.907,pink);
  block(-.259,-.147,.824,.889,red,.013);
  word('CUPS',-.204,.853,.103,.037,paper,.018);
  word('COCO CUPS',.003,.752,.482,.074,wine,.016);
  oval(-.151,.254,.093,.062,berry,.015);
  oval(-.21,.214,.063,.042,ochre,.019,9,.33);
  for(let i=0;i<4;i++)oval(-.157-i*.008,.287+i*.022,.056,.024,mint,.018+i*.001,7,.683*i);
  quad(q(-.068,.224,.022),q(.103,.222,.022),q(.158,.621,.022),q(-.129,.63,.022),berry);
  quad(q(-.044,.231,.024),q(.087,.229,.024),q(.128,.621,.024),q(-.096,.625,.024),red);
  for(let i=0;i<11;i++){
    const a=2.307*i;
    oval(.021+.086*Math.cos(a),.545+.073*Math.sin(a),.035,.061,i%2?wine:rose,.027+i*.001,7,a);
  }
  oval(.016,.615,.144,.051,cola,.041);
  oval(.016,.618,.126,.039,red,.044);
  for(let i=0;i<6;i++)oval(.011+.087*Math.cos(1.771*i),.626+.023*Math.sin(1.99*i),.037,.031,i%2?rose:berry,.046+i*.001,9);
  quad(q(-.076,.324,.052),q(.058,.467,.052),q(.103,.429,.052),q(-.061,.288,.052),paper);
  block(.103,.239,.252,.331,wine,.025);
}
export function slush(q){
  const {oval,block,word}=graphics(q);
  block(-.308,.308,.142,.911,icy);
  block(-.299,.299,.695,.876,red,.015);
  word('SLUSH',0,.826,.492,.077,paper,.021);
  word('PUPPIE',0,.739,.457,.069,paper,.021);
  oval(.036,.513,.17,.138,paper,.018,15);
  for(let i of [-1,1])oval(.036+.116*i,.548,.047,.076,blue,.025,11,i*.19);
  oval(.043,.481,.044,.036,ink,.033);
  quad(q(-.173,.198,.027),q(-.061,.17,.027),q(.028,.386,.027),q(-.141,.429,.027),red);
  word('DRINKS',.103,.234,.369,.107,paper,.032);
}
export function arrow(q){
  const {block,word}=graphics(q);
  word('VAPE',0,.789,.448,.105,yellow);
  word('SHOP',0,.639,.467,.102,yellow);
  block(-.108,.179,.392,.452,yellow);
  tri(q(-.18,.425,.018),q(-.032,.313,.018),q(-.032,.533,.018),yellow);
}

export function japan(q){
  const {oval,block,word}=graphics(q);
  const beige=new M(0xe3ba75,.235);
  block(-.253,.253,.15,.921,beige,.007);
  oval(-.041,.726,.21,.198,sand,.009,14);
  word('OPEN',0,.819,.431,.15,wine);
  word('JAPAN TACO',0,.659,.444,.063,red);
  block(-.204,.205,.587,.597,red,.014);
  word('CRISPY',0,.548,.326,.041,meat);
  for(let j=0;j<2;j++){
    const u=j?.06:-.072,h=j?.384:.284,d=j?.017:.037;
    oval(u,h,.164,.087,ink,d,11,.312);
    for(let k=0;k<6;k++){
      const x=u-.125+k*.053,t=h+.038+.015*k;
      oval(x,t,.044,.032,k%2?lettuce:red,d+.004+(k%2)*.0024,8,k*.824);
      oval(x-.006,t+.005,.018,.019,k%2?basil:mint,d+.014,7);
    }
    oval(u,h-.029,.144,.03,shadow,d+.018,12,.311);
  }
}

