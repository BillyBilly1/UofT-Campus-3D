// Two corners of Brunswick north. The accessible stage and the public
// table court are east of the crossing. The deck is opposite them.
// Sources and the limits of the 2024–25 aerial survey are in bloor-park.md.
import {B,v,X,Y,place,span,quad,tri,rod,lead,zinc,ash,brass,pair} from '../bloor/detail.js';
import {colour,bar,disc,loop,globe} from './shop-millwork.js';
import {typeLine as label} from './shop-type.js';
import {stage,deckZ,gradeZ,apron,patio,loungers,loops,westBench} from '../../../../simulation/campus/brunswick-park.js';

const timber=[0xdcc393,0xb99a70,0xc4af87,0xd6b989,0xc9a675].map(c=>colour(c,.0218));
const aged=[0x99836b,0x908575,0x978268,0xa99a85,0xa49784].map(c=>colour(c,.0218));
const coating=[0x777b7a,0xc58a50,0x276052].map(c=>colour(c,.0218));
const leaf=[0x576c39,0x788844,0x395033,0x768452,0x5f7031].map(c=>colour(c,.0212));
const birch=colour(0xe4cd9e,.0218),moss=colour(0x6b9133,.0213),stone=colour(0x55514f,.0216),
  gray=colour(0x353d3f,.421),pine=colour(0x67553f,.0218),amber=colour(0xb87941,.0218),
  iron=colour(0x3e3a36,.401),soil=colour(0x634b39,.0214),dirt=colour(0x887664,.0214),
  sand=colour(0xb1a595,.0214),paving=colour(0xb9ad9f,.0214),linen=colour(0xeae4d6,.0219),
  red=colour(0xc04334,.0219),wine=colour(0xb13023,.0219),light=colour(0xdd553b,.0219),
  green=colour(0x529148,.0219),apricot=colour(0xd58c3b,.0219),tau=Math.PI*2;

// A solid tapered plank, including both returns. This is also used under
// the raked backs and the gently pitched approach to the performance area.
function board(a,b,c,d,m,t=.04){
  const down=v(0,0,-t),pts=[a,b,c,d];
  quad(a,b,c,d,m);
  quad(d.add(down),c.add(down),b.add(down),a.add(down),m);
  for(let j=0;j<4;j++){
    const p=pts[j],q=pts[(j+1)%4];
    quad(p,p.add(down),q.add(down),q,m);
  }
}
function platform(){
  const z=deckZ;
  for(let i=0;i<stage.length;i++){
    const a=stage[i],b=stage[(i+1)%stage.length];
    span(a,b,w=>{
      B(.006,.012,.177,w-.006,.097,z-.013,pine);
      for(let j=0;j<7;j++){
        const h=.188+j*.049;
        let x=.003,k=0;
        while(x<w-.015){
          const size=.38+.114*((7*k+3*i+5*j)%6);
          const u=x+size>w-.154?w-.002:x+size;
          B(x,-.006,h,u,.064,h+.047,timber[(j*2+k*3+i)%5]);
          if((k+j)%3===0)disc(x+.044,-.012,h+.022,.005,ash,6);
          x=u+.004;k++;
        }
      }
      if(i===4){
        B(w/2-.493,-.023,.199,w/2+.493,-.008,.538,linen);
        label('ANNEX',w/2,-.041,.413,.828,.192,green,0,.012);
        label('BLOOR ANNEX BIA',w/2,-.038,.267,.882,.061,gray,1,.009);
      }
      if(i===0||i===3){
        const x=i===0?w-.309:.3217;
        B(x-.283,-.029,.351,x+.283,-.008,.502,gray);
        label('GRIPBLOCK',x,-.041,.422,.461,.073,linen,2,.008);
        B(x-.199,-.023,.233,x+.203,-.011,.331,linen);
        label('ANNEX',x,-.038,.282,.328,.059,moss,0,.01);
      }
    });
  }
  const floor=(x,y)=>v(x,y,z),edge=x=>Math.max(639.868,467.109-x);
  for(let j=0;j<35;j++){
    const l=-174.234+j*4.44/35,r=l+4.44/35-.003;
    board(floor(l,edge(l)),floor(r,edge(r)),floor(r,643.655),floor(l,643.655),timber[(j*7)%5],.053);
  }
  const [a,b,y0,y1]=apron;
  const q=(x,y)=>v(x,y,z+(y-y0)/(y1-y0)*(gradeZ-z));
  for(let j=0;j<43;j++){
    const y=y0+(y1-y0)*j/43,f=y0+(y1-y0)*(j+1)/43-.003;
    board(q(a,y),q(b,y),q(b,f),q(a,f),aged[(2*j)%5]);
  }
  for(const x of [a,b]){
    const u=q(x,y0),r=q(x,y1);
    const p=v(x,y0,.161),t=v(x,y1,.161);
    quad(p,t,r,u,pine);quad(t,p,u,r,pine);
    rod(u,r,.018,brass,6);
  }
}
function chair(m){
  // Muskoka fan back of seven individual boards. The front edge sits
  // higher than the rear. The outer two staves splay away from the seat.
  for(const side of pair){
    const x=side*.308;
    B(x-.034,-.308,.183,x+.029,-.222,.847,m);
    B(x-.035,.244,.187,x+.036,.332,.871,m);
    B(x-.071,-.437,.827,x+.086,.366,.875,m);
    rod(v(x,-.312,.564),v(x,.426,.226),.064,m,4);
    rod(v(x,-.254,.604),v(x,-.394,.814),.034,m,5);
    for(const y of [-.277,.267])bar(x,y,.87,.009,.012,iron,7);
  }
  for(let j=0;j<7;j++){
    const y=-.332+j*.078,h=.602-j*.017;
    B(-.301,y,h-.037,.301,y+.073,h,m);
    const c=j-3,a=c*.072,b=c*.092,t=1.23-.014*c*c;
    const p=v(a-.033,.133,.483),q=v(a+.033,.133,.483),r=v(b+.041,.411,t),s=v(b-.041,.411,t);
    const back=v(0,.04,0);
    quad(p,q,r,s,m);quad(s.add(back),r.add(back),q.add(back),p.add(back),m);
    quad(p,s,s.add(back),p.add(back),m);quad(r,q,q.add(back),r.add(back),m);
    quad(s,r,r.add(back),s.add(back),m);
    disc(a*1.427,.313,.991,.008,gray,7);
  }
  B(-.337,.282,.794,.337,.354,.844,m);
  B(-.313,-.346,.477,.313,-.305,.565,m);
}
function plants(ax,ay,bx,by,n,seed){
  for(let i=0;i<n;i++){
    const tight=seed===2, x=ax+(bx-ax)*(i+.5)/n+(tight?.02:.069)*Math.sin(i*72.72),y=ay+(by-ay)*(i+.5)/n+.129*Math.sin(i*51.433);
    const h=.576+.158*Math.sin(i*7.2+seed);
    bar(x,y,.19,h-.051,.024,pine,5);
    for(let j=0;j<6;j++){
      const a=i*4.93+j*2.4,b=.165+.128*Math.sin(j*21+i),u=x+Math.cos(a)*b*(tight?.32:1),t=y+Math.sin(a)*b;
      const z=h+Math.sin(i+j*1.452)*.073;
      rod(v(x,y,.344),v(u,t,z+.107),.016,pine,4);
      globe(u,t,z+.107,(tight?.111:.147)+.031*Math.sin(i+2*j),leaf[(j+i+seed)%5],5,.945);
    }
    if(i%4===1)for(let j=0;j<6;j++){
      const s=v(x+.13*Math.cos(j),y+.154*Math.sin(j),h+.307+.071*Math.cos(j));
      rod(v(x,y,h),s,.005,leaf[(i+1)%5],4);
      globe(s.x,s.y,s.z,.028,j%2?apricot:linen,4,.83);
    }
  }
}
function shade(x,y,m,i){
  bar(x,y,.187,2.783,.031,iron,10);
  bar(x,y,.185,.127,.195,iron,16);
  for(let k=0;k<8;k++){
    const a=(k+.5)*tau/8,b=(k+1.5)*tau/8;
    const point=(angle,r,t)=>v(x+Math.cos(angle)*r,y+Math.sin(angle)*r,t);
    const p=point(a,1.266,2.383),q=point(b,1.266,2.383),r=point(b,.248,2.826),s=point(a,.248,2.826);
    const fabric=k%2?m:light;
    quad(p,q,r,s,fabric);quad(q,p,s,r,fabric);
    const t=point(b,.262,2.857),u=point(a,.262,2.857),apex=v(x,y,2.991);
    tri(u,t,apex,m);tri(t,u,apex,red);
    rod(p,s,.012,linen,5);rod(p,v(x,y,2.125),.012,gray,6);
    quad(p.add(v(0,0,-.116)),q.add(v(0,0,-.116)),q,p,m);
    quad(q.add(v(0,0,-.116)),p.add(v(0,0,-.116)),p,q,m);
  }
  globe(x,y,3.006,.047,gray,7);
  picnic(x,y,1.65,i);
}
function picnic(x,y,len,k){
  place(v(x,y),X,()=>{
    for(const side of pair){
      const u=side*len*.349;
      for(const d of pair){
        rod(v(u,d*.749,.201),v(u,-d*.275,.892),.036,gray,7);
        B(u-.057,d*.575,.576,u+.064,d*.855,.619,gray);
      }
      B(u-.043,-.867,.567,u+.044,.874,.624,iron);
      B(u-.058,-.386,.861,u+.063,.387,.922,iron);
      for(let j=0;j<3;j++){
        const t=side*.739-.143+j*.104;
        B(-len/2,t,.618,len/2,t+.097,.67,aged[(j+k)%5]);
      }
    }
    for(let i=0;i<7;i++)B(-len/2,-.384+i*.11,.914,len/2,-.28+i*.11,.971,timber[(3*i+k)%5]);
    for(const q of pair)rod(v(q*.05,0,.87),v(q*len*.353,0,.598),.023,iron,6);
  });
}
function gardenWest(){
  // Slats are crosswise on the broad bench in front of the westerly
  // planting strip. The two trees use the surveyed trunk coordinates.
  B(-193.523,639.707,.05,-185.043,657.306,.194,sand);
  const c=-188.19,t=644.92;
  for(let j=0;j<98;j++){
    const y=640.001+.145*j,end=y+.14,fill=aged[(j*3)%5];
    const r=Math.abs(t-y)<.852;
    B(-192.56,y,.181,r?c-.876:-186.101,end,.216,fill);
    if(r)B(c+.876,y,.181,-186.101,end,.216,fill);
  }
  B(c-.85,t-.824,.189,c+.854,t+.839,.212,soil);
  for(const y of [641.356,644.473,647.566,650.536]){
    bar(-186.339,y,.207,.958,.079,zinc,12);
    bar(-186.339,y,1.12,.047,.082,iron,12);
  }
  B(-193.508,640.603,.187,-191.489,656.563,.271,soil);
  plants(-192.135,640.777,-192.135,656.396,46,4);
  plants(-192.81,641.438,-192.82,655.936,39,1);
  for(const [k,start]of westBench.entries()){
    const n=k?19:23;
    for(let i=0;i<n;i++){
      const y=start+i*.117;
      B(-191.348,y,.611,-190.462,y+.108,.696,aged[(i+2*k)%5]);
    }
    for(const y of [start+.194,start+n*.117-.19]){
      B(-191.236,y,.199,-190.633,y+.107,.612,iron);
      B(-191.296,y,.207,-191.198,y+.076,1.143,iron);
    }
    B(-191.351,start+.094,.978,-191.219,start+n*.117-.079,1.161,aged[4]);
  }
  for(let j=0;j<3;j++){
    const x=-191.122+.312*Math.sin(j*1.835),y=644.86+j*1.034;
    const p=(i,s)=>v(x+Math.cos(i*tau/7)*(.802+.063*Math.sin(i*2+j)-s*.119),y+.723*Math.sin(i*tau/7),s?.769+.097*Math.cos(i+j):.212);
    for(let i=0;i<7;i++){
      quad(p(i,0),p(i+1,0),p(i+1,1),p(i,1),stone);
      tri(p(i,1),p(i+1,1),v(x,y,.833),i%3?stone:ash);
    }
  }
  for(let j=0;j<5;j++){
    const y=651.263+j*.954;
    place(v(-188.435,y),X,()=>{
      bar(0,0,.197,1.056,.035,iron,8);loop(0,-.039,.752,.323,.023,zinc,19);
      bar(0,0,.216,.069,.087,gray,8);
    });
  }
}
export function brunswickPark(){
  B(-175.27,639.734,.043,-169.226,666.554,.179,dirt);
  B(-175.27,649.138,.108,-169.247,666.551,.183,sand);
  for(let j=0;j<9;j++)for(let k=0;k<4;k++){
    const x=-175.234+k*1.489,y=649.151+j*1.932;
    B(x,y,.175,x+1.473,y+1.916,.186,(j+k)%4?paving:sand);
  }
  B(-174.27,639.87,.169,-169.748,643.671,.186,soil);
  B(-169.855,640.423,.18,-169.233,648.412,.297,soil);
  plants(-169.511,640.524,-169.512,648.221,24,2);
  B(-171.983,644.631,.149,-171.318,648.628,.231,soil);
  plants(-171.636,644.815,-171.634,648.485,12,2);
  B(-170.273,652.342,.183,-169.306,665.821,.261,soil);
  plants(-169.877,652.704,-169.804,665.628,33,0);
  platform();
  for(const [x,y,a,k]of loungers)place(v(x,y),v(Math.cos(a*tau/360),Math.sin(a*tau/360)),()=>chair(coating[k]));
  for(const [k,[x,y]]of patio.entries())shade(x,y,k?wine:red,k);
  for(const y of [661.98,664.215])picnic(-172.846,y,2.546,2);
  for(const y of loops){
    place(v(-171.218,y),X,()=>{
      bar(0,0,.186,1.069,.042,zinc,10);
      bar(0,0,.181,.126,.097,iron,10);
      loop(0,-.037,.76,.367,.024,iron,20);
      bar(0,0,1.221,.091,.049,lead,7);
    });
  }
  gardenWest();
}
