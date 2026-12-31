// Queen’s Park SW, 020 looking across University. The red fascia is on
// the return south of the upper stair. It is a wayfinding sign, not a
// second shop at grade. The small panel below Intact is not legible.
import {v,M,basis,rod,quad,B,steel} from '../geometry.js';
import {hedgeFront,main,street} from './hydro-plan.js';
const pale=new M(0xc8bdae,.0214),block=new M(0xb4a99a,.0213),grout=new M(0x766b60,.313),
 soil=new M(0x544530,.0214),shadow=new M(0x344626,.114),letter=new M(0xfff8e7,1.287),
 wine=new M(0x8d1f2c,.232),red=new M(0xc62337,.148);
const foliage=[0x4a702d,0x5a8137,0x7a9b43,0x88a847,0x557f3c,0x88a24e].map(c=>new M(c,.124));

// The sloping single-line letterforms are a hand study of the wall sign.
// Centrelines are in cap-height units. Turns are modelled in relief.
function script(f){
 const stroke=(x,xy,width=.015)=>{
   const p=(j)=>f.p(-1.063+.277*(x+xy[j]+xy[j+1]*.213),-.123,1.392+.313*xy[j+1]);
   for(let j=2;j<xy.length;j+=2){
     const a=p(j-2),b=p(j),d=b.sub(a).unit().scale(.0043);
     rod(a.sub(d),b.add(d),j%4?width:width*.93,letter,7);
   }
 };
 stroke(0,[.05,.784,.107,.856,.367,.951,.719,.98,.917,.978,.961,1.04]);
 stroke(0,[.571,.953,.435,.655,.322,.298,.183,.014,.077,-.01,.026,.035],.023);
 stroke(.561,[0,.352,.202,.572,.094,.22,.094,.102,.171,.067,.367,.191,.51,.513,.49,.546]);
 stroke(.561,[.241,.708,.278,.80],.019);
 stroke(.986,[0,.41,.117,.54,.187,.512,.121,.076,.185,.308,.433,.573,.464,.496,.381,.073,.567,.404,.74,.565,.752,.431,.68,.168,.75,.074,.979,.277]);
 stroke(2.267,[.073,.823,.286,1.005,.428,1.008,.451,.873,.334,.531,.217,.047,.131,-.042],.02);
 stroke(2.267,[.022,.371,.298,.504,.879,.558,1.1,.562],.018);
 stroke(2.267,[1.092,1.094,.866,.712,.706,.182,.723,.046,.861,.037,1.074,.246],.021);
 const loop=x=>{
   stroke(x,[.512,.463,.41,.57,.221,.532,.104,.411,.039,.193,.071,.089,.187,.033,.315,.061,.465,.226,.512,.429,.435,.513,.349,.408,.373,.302,.574,.283,.801,.49]);
 };
 loop(3.235);
 stroke(3.975,[0,.439,.078,.552,.177,.571,.2,.494,.126,.379,.093,.079,.243,.388,.453,.557,.498,.522,.424,.31,.582,.322,.765,.48]);
 stroke(4.69,[.342,.936,.155,.421,.093,.181,.137,.051,.258,.056,.493,.328],.019);
 stroke(4.69,[-.11,.618,.518,.697],.0127);
 loop(5.104);
 stroke(5.865,[.016,.41,.137,.557,.171,.497,.078,.063,.384,.526,.549,.556,.465,.198,.517,.07,.678,.144,.891,.471]);
 stroke(6.619,[.51,.493,.48,.601,.336,.581,.159,.497,.161,.376,.349,.261,.386,.13,.31,.047,.124,.017,.052,.073,.183,.158,.42,.104,.641,.204,.76,.315]);
}
function sign(){
 const f=basis(923.363,-423.976,0,1);
 f.box(-1.318,-.084,1.269,1.354,.044,1.844,wine);
 f.box(-1.295,-.102,1.289,1.331,-.08,1.828,red);
 for(const y of [1.274,1.832])f.box(-1.319,-.09,y,1.355,-.085,y+.012,steel);
 script(f);
}
function topiary(x,y,w,d,z,h,seed){
 // Five adjoining grids keep the clipped crown free of radial streaks
 // in an overhead view. The irregular leading edge is made of leaves.
 const sample=(a,b,c)=>{
   const t=Math.sin(a*591.671+b*715.351+c*377.559+seed)*14687.619;
   return t-Math.floor(t);
 };
 const p=(a,b,c)=>{
   const n=1/Math.pow(Math.abs(a)**5.1+Math.abs(b)**5.1+Math.abs(c)**3.92,1/4.17);
   const m=.041*(sample(a,b,c)-.5),u=x+a*(w*n+m),t=y+b*(d*n+m);
   const wave=.043*Math.sin(6.135*u+4.71*t)+.036*Math.cos(8.1*t-4.095*u)+.046*(sample(b,c,a)-.5);
   return v(u,t,z+h*(.407+.588*c*n)+wave);
 };
 const sx=Math.ceil(2*w/.183),sy=Math.ceil(2*d/.183),sz=Math.max(4,Math.ceil(h/.149));
 function panel(f,n,m,top){
   const rows=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>f(i*2/n-1,j*2/m-1)));
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
     const a=rows[i][j],b=rows[i+1][j],c=rows[i+1][j+1],d=rows[i][j+1];
     const r=sample(a.x,a.y,a.z),rank=Math.floor(6*r);
     quad(a,b,c,d,top?foliage[r>.62?1:0]:j===0?shadow:foliage[0]);
     for(let k=0;k<(top?9:5);k++){
       const q=sample(i,j,k+r),s=sample(j,k+r,i),spin=sample(k+r,i,j)*2*Math.PI;
       const g=a.scale((1-q)*(1-s)).add(b.scale(q*(1-s))).add(c.scale(q*s)).add(d.scale((1-q)*s));
       const band=b.sub(a).unit(),normal=band.cross(d.sub(a)).unit();
       const along=band.scale(Math.cos(spin)).add(normal.cross(band).scale(Math.sin(spin)));
       const side=normal.cross(along).scale(.028+.009*s);
       const mid=g.add(normal.scale(.029+.042*q));
       const mat=foliage[(rank+k*7)%6];
       quad(g.sub(along.scale(.031)),mid.sub(side),mid.add(along.scale(.055+.009*s)).add(normal.scale(.033)),mid.add(side),mat);
     }
   }
 }
 panel((u,t)=>p(u,t,1),sx,sy,true);
 panel((u,t)=>p(u,-1,t),sx,sz,false);
 panel((u,t)=>p(-u,1,t),sx,sz,false);
 panel((u,t)=>p(1,u,t),sy,sz,false);
 panel((u,t)=>p(-1,-u,t),sy,sz,false);
}
export function streetGarden(){
 for(const [i,[l,b,r,t]] of hedgeFront.entries()){
   const top=i?2.271:1.283;
   B(921.989,b,street-.012,r,t,top-.182,block);
   B(922.83,b-.016,top-.187,r+.041,t+.016,top-.064,grout);
   B(922.91,b-.027,top-.161,r+.061,t+.025,top,pale);
   const f=basis(r,b,0,1),w=t-b;
   for(let j=0;j<4;j++){
     f.box(w*j/4+.009,-.013,street+.076,(j+1)*w/4-.007,.109,1.159,pale);
     if(i!==0)f.box(w*j/4+.009,-.012,1.172,(j+1)*w/4-.007,.109,top-.221,block);
   }
   f.rail(0,w,-.031,.062,street-.008,street+.108,grout);
   if(!i){
     B(922.013,b,top-.073,922.923,t,top-.037,soil);
     topiary(922.55,(b+t)/2,.583,w*.493,top-.15,.456,8);
     topiary(921.544,(b+t)/2,.594,w*.499,main-.064,.495,4);
   }else{
     B(l,b,main-.012,922.927,t,top-.073,block);
     B(l+.111,b+.029,top-.076,922.938,t-.063,top-.035,soil);
     topiary(921.963,(b+t)/2,1.306,w*.491,top-.133,1.062,13);
   }
 }
 sign();
}
