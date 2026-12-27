import {bmvShelves} from './bmv-window.js';
import {sundries} from "./shop-sundries.js";
import {duke} from './duke.js';
import {walmer,repairWall} from './walmer-displays.js';
import {B,v,X,Y,Z,place,quad,panel,tri,rod,cream,zinc,ash,lead,brass,oak,pair,glazing} from '../bloor/detail.js';
import {typeLine as type} from './shop-type.js';
import {colour,metal,ebony,bone,pot,walnut,maple,lemon,wine,jade,luminous,cool,paints,bar,disc,globe,loop,frame,leaf,olive} from './shop-millwork.js';
import {card,bottle,plant,counter,register} from './shop-room.js';

function rack(a,b,y,z,levels,dz,stock,depth=.33){
  const top=z+dz*levels;
  for(const u of [a,b-.032])B(u,y,z,u+.032,y+depth,top+.041,stock);
  B(a,y+depth,z,b,y+depth+.035,top,stock);
  for(let j=0;j<=levels;j++)B(a+.021,y,z+j*dz,b-.021,y+depth,z+j*dz+.031,stock);
}
function merch(a,b,y,collection,levels=4,base=.236){
  const drug=collection==='rx'||collection==='spa',clay=collection==='natural',drink=collection==='bottles';
  const dz=drink?.412:drug?.362:.391;
  const counts=Math.floor((b-a-.103)/(drink?.161:drug?.126:.217));
  const span=(b-a-.103)/counts;
  const colours=drug?[bone,cool,bone,paints[11],bone,paints[4]]:clay?[jade,olive,leaf,maple,bone]:paints;
  rack(a,b,y,base,levels,dz,drink||clay?walnut:drug?bone:lead);
  for(let j=0;j<levels;j++){
    const z=base+j*dz+.031;
    for(let i=0;i<counts;i++){
      const x=a+.0515+(i+.5)*span,ix=Math.floor(i/3)+j*2;
      const m=colours[ix%colours.length],r=Math.min(span*.426,drug?.055:.1),h=dz*[.6,.74,.69,.823,.81][ix%5];
      if(drink)bottle(x,y+.094,z,h+.016,ix%2?jade:walnut,paints[(ix+2)%12]);
      else if(clay||drug&&j%2){
        bar(x,y+.104,z,h*.79,r,m,6);bar(x,y+.104,z+h*.79,h*.16,r*.89,drug?bone:walnut,6);
        panel(x-r*.71,x+r*.71,y+.104-r,z+h*.271,z+h*.657,drug?paints[ix%3]:bone);
      }else{
        B(x-r,y+.043,z,x+r,y+.229,z+h,m);
        panel(x-r*.918,x+r*.918,y+.038,z+h*.629,z+h*.784,drug?jade:bone);
        if(!drug)disc(x,y+.035,z+h*.414,r*.51,paints[(ix+3)%12],6,.71);
      }
      if(i%3===1)panel(x-.05,x+.05,y-.003,z-.029,z-.004,bone);
    }
  }
}
// Face-out jackets are invented geometric artwork. Spine runs are grouped
// by binding and height. New comics, second-hand titles and hardbacks
// use different spacing, fixture materials and display directions.
function cover(x,y,z,w,h,index){
  const c=paints[index%12],fg=paints[(index+4)%12];
  B(x,y,z,x+w,y+.039,z+h,c);
  B(x+.011,y+.04,z+.009,x+w-.01,y+.061,z+h-.007,bone);
  const pt=(u,t)=>v(x+u*w,y-.007,z+t*h);
  if(index%3===0)tri(pt(.046,.216),pt(.901,.162),pt(.518,.839),fg);
  else if(index%3===1)disc(x+w*.519,y-.007,z+h*.43,w*.294,fg,8,1.281);
  else for(let i=0;i<3;i++)quad(pt(.128,.114+.193*i),pt(.882,.242+.193*i),pt(.882,.324+.193*i),pt(.128,.184+.193*i),fg);
  for(let i=0;i<2;i++)panel(x+w*.089,x+w*(i?.688:.894),y-.011,z+h*(.907-i*.078),z+h*(.951-i*.078),bone);
  B(x+.013,y-.001,z,x+.018,y+.047,z+h,lead);
}
function books(a,b,y,z,n,mode,front=false){
  const comic=mode==='comic',used=mode==='used',dz=comic?.353:used?.295:.367;
  rack(a,b,y,z,n,dz,comic?maple:used?walnut:ebony,.256);
  for(let j=0;j<n;j++){
    const height=z+.032+j*dz;
    if(front||comic&&j>2){
      const count=Math.floor((b-a-.089)/(comic?.217:.222)),w=(b-a-.086)/count;
      for(let i=0;i<count;i++)cover(a+.046+i*w,y+.041,height,w-.018,dz*(comic?.837:.788),j*5+i);
      B(a+.024,y+.019,height+.028,b-.024,y+.038,height+.044,zinc);
    }else{
      let u=a+.044,k=0;
      while(u<b-.105){
        const edition=Math.floor(k/4)+j*2,w=[.039,.063,.047,.056,.071][edition%5];
        const high=height+dz*[.712,.821,.734,.667,.749][edition%5];
        const m=used&&k%4?cream:comic&&k%2===1?bone:paints[(k+edition*3)%12];
        B(u,y+.024,height,u+w-.003,y+.193,high,m);
        if(k%3)panel(u+.004,u+w-.006,y+.02,high-.058,high-.038,used?lead:bone);
        u+=w;k++;
      }
    }
  }
}
function bookshop(p){
  const {a,b,w,deep,fit,windows,head,axis}=p,used=fit==='used',comic=fit==='comic';
  const back=Math.max(1,Math.floor((w-.32)/1.367));
  for(let i=0;i<back;i++){
    const x=a+.157+i*(w-.314)/back;
    books(x,x+(w-.314)/back-.03,deep-.391,.215,6,fit,p.no!==471&&(i%2===1||w>9.92));
  }
  for(const [j,[l,r]]of windows.entries()){
    const width=r-l;
    if(width<.636)continue;
    if(p.no===471){bmvShelves(p,l,r,j);continue;}
    if(used&&j===0){
      books(l+.037,r-.065,.224,.483,7,fit);
      const neon=colour(0xb485ff,1.95),pink=colour(0xff5d91,1.52);
      for(const [u,t]of windows){
        B(u+.049,.039,.528,t-.058,.066,.547,neon);
        B(t-.078,.041,.533,t-.057,.069,2.964,neon);
      }
      const [u,t]=windows[1],x=(u+t)/2,f=Math.min(.539,(t-u)*.417);
      panel(x-f,x+f,.057,1.589,2.508,ebony);
      frame(x-f,x+f,.023,2.067,2.459,.024,pink,.022);
      type('NEW & USED',x,.018,2.268,1.72*f,.159,neon,1,.004,neon,.151);
      type('BOOKS',x,.018,1.799,1.45*f,.217,neon,3,.004,neon,.169);
      panel(r-.881,r-.103,.032,.651,1.473,colour(0xeae43d));
      type('KIDS',r-.493,.017,1.153,.605,.211,wine,0,.014,wine,.151);
      type('BOOKROOM',r-.497,.017,.872,.698,.126,jade,1,.014);
      continue;
    }
    if(comic){
      books(l+.047,r-.041,.389,.457,4,fit,true);
      const c=(l+r)/2;
      B(l+.061,.334,1.937,r-.059,.47,2.195,p.sign);
      type('COMICS + MANGA',c,.297,2.073,width*.778,.122,bone,0,.037);
      place(v(b-.139,1.236),Y,()=>books(0,2.783,.042,.264,6,fit,true));
    }else{
      const n=Math.max(1,Math.floor(width/1.246)),dx=(width-.127)/n;
      for(let i=0;i<n;i++){
        const u=l+.066+i*dx;
        books(u,u+dx-.042,.481,.291,i===0&&used?3:i%3===2?4:3,fit,true);
        if(!used&&width>2.05&&i%2){
          const x=u+dx*.484;
          for(const q of [x-.182,x+.182])bar(q,.419,1.952,head-1.952,.006,zinc,4);
          cover(x-.313,.407,1.375,.623,.836,i*7);
        }
      }
    }
  }
  if(!used&&w>6.01){
    const lo=axis<(a+b)/2?axis+1.27:a+.394,hi=axis<(a+b)/2?b-.43:axis-1.27;
    for(let x=lo;x+.99<hi;x+=1.774)place(v(x+.321,1.945),Y,()=>books(0,2.407,0,.213,4,fit,p.no!==471));
  }
}
function bouquet(x,y,z,r,paint,bloom=true){
  bar(x,y,z,r*1.33,r*.561,metal,8,r*.821);
  bar(x,y,z+r*1.214,r*.142,r*.865,zinc,8);
  for(let i=0;i<6;i++){
    const t=i*2.399,rho=i===5?.04:r*.872;
    const u=x+rho*Math.cos(t),d=y+rho*Math.sin(t),a=z+r*(2.47+.39*(i%3));
    rod(v(x,y,z+r*1.215),v(u,d,a),.008,leaf,3);
    if(bloom)globe(u,d,a,r*.344,paint,5,.917);
    quad(v(x,y,z+r*1.349),v(u-r*.249,d,a-r*.352),v(u,d,a-.041),v(u+r*.218,d,a-r*.451),i%2?leaf:olive);
  }
}
function produce(a,b,y,z,n,many=false){
  const pitch=(b-a)/n;
  for(let j=0;j<(many?3:2);j++)for(let i=0;i<n;i++){
    const x=a+i*pitch,s=z+.207*j,d=y+.367*j,m=[wine,olive,paints[1],lemon,jade,leaf][(i+2*j)%6];
    B(x+.009,d,s-.392,x+pitch-.009,d+.37,s,walnut);
    for(const t of [s-.153,s-.079])B(x+.014,d-.021,t,x+pitch-.014,d,t+.059,oak);
    for(const u of [x+.013,x+pitch-.042])B(u,d-.028,s-.326,u+.03,d+.369,s+.087,maple);
    for(let k=0;k<Math.max(2,Math.floor(pitch/.143));k++)for(let r=0;r<2;r++)
      globe(x+.097+k*.137,d+.081+r*.149,s+.034,.066,m,5,i%3===1?1.481:.97);
    card(x+pitch*.559,d-.06,s-.092,.191,.114,bone,wine);
  }
}
function grocer(p){
  if(p.fit==='rx'&&p.no===360)return walmer(p);
  const {a,b,no,w,fit,deep,windows,axis}=p;
  if(no===580){
    for(const [j,[l,r]]of windows.entries()){
      const n=Math.floor((r-l)/.614);
      produce(l+.112,r-.111,.394,.813,n,true);
      const count=Math.floor((r-l)/.368);
      for(let k=0;k<count;k++){
        const x=l+.21+.357*k;
        if(j===1&&k>3)continue;
        if(k%3===0)plant(x,-.48,.178,.754);
        else bouquet(x,-.499,.179,.201,paints[(2*k+1)%12]);
      }
      if(j===1)produce(l+1.683,r-.048,-.869,.589,Math.max(1,Math.floor((r-l-1.683)/.654)));
      for(let k=0;k<4;k++){
        const x=l+(r-l)*(k+.5)/4;
        bar(x,-.484,1.958,.791,.011,lead);
        bouquet(x,-.481,1.749,.154,paints[(3*k+4)%12]);
      }
    }
    
  }else if(no===425){
    for(const [l,r]of windows){
      const n=Math.max(1,Math.floor((r-l)/4.166));
      for(let k=0;k<n;k++){
        const x=l+.426+k*(r-l)/n;
        if(k===0){
          for(let i=0;i<5;i++)bouquet(x+i*.37,.693,.228,.203,[wine,lemon,bone,paints[8],paints[1]][i]);
        }else if(k<4)produce(x,x+2.814,.851,.765,5,true);
        else merch(x,x+2.747,.524,'convenience',4);
      }
    }
    for(let i=0;i<6;i++){
      const c=a+2.764+i*3.944;
      counter(c-1.171,c+1.177,4.34,.964,lead,zinc,'strip');
      register(c+.561,4.573,.964);
      bar(c,4.692,.94,1.397,.027,zinc);
      B(c-.19,4.56,2.262,c+.191,4.786,2.63,wine);
      type(''+(i+1),c,4.536,2.451,.114,.182,bone,0,.021);
    }
    // Chilled grab-and-go run and a line of nested shopping trolleys.
    const start=b-3.189;
    for(let i=0;i<4;i++){
      const x=start+.77*i,y=.434;
      frame(x,x+.731,y,.202,2.318,.049,zinc,.47);
      B(x+.021,y+.501,.236,x+.688,y+.614,2.263,bone);
      panel(x+.048,x+.691,y+.011,.263,2.247,glazing(-7));
      for(let j=0;j<5;j++){
        B(x+.034,y+.079,.334+j*.345,x+.701,y+.516,.356+j*.345,lead);
        for(let t=0;t<4;t++)bottle(x+.121+t*.147,y+.244,.358+j*.345,.271,[jade,walnut,leaf,bone][i],paints[2+j]);
      }
      B(x+.021,y+.052,2.231,x+.683,y+.312,2.26,luminous);
    }
    for(let k=0;k<6;k++){
      const x=a+1.03+k*.322,y=.979;
      for(const sign of pair){
        const side=y+sign*.27;
        for(let j=0;j<7;j++)rod(v(x-.356+.119*j,side,.473),v(x-.296+.109*j,side,.893),.008,zinc,4);
        for(let z of [.487,.703,.878])rod(v(x-.349,side,z),v(x+.419,side,z),.009,zinc,4);
        rod(v(x+.279,side,.247),v(x+.469,side,1.039),.014,lead,5);
        disc(x+.279,side,.257,.071,ebony,8);disc(x-.196,side,.257,.071,ebony,8);
        B(x-.223,side-.007,.289,x+.319,side+.009,.312,zinc);
      }
      rod(v(x+.478,y-.297,1.028),v(x+.478,y+.298,1.028),.027,wine,7);
    }
    // Glazed second line of sliding doors. Narrow warning bands on the
    // return screens are split at the centre of each entrance.
    for(const s of pair){
      const c=axis+1.102*s;
      panel(c-1.082,c+1.082,2.961,.188,2.74,glazing(-7));
      for(const x of [c-1.071,c,c+1.071])B(x-.022,2.89,.18,x+.022,3.023,2.762,zinc);
      for(const z of [.32,1.018,2.69])B(c-1.08,2.937,z,c+1.08,2.972,z+.064,zinc);
      const u=axis+s*2.191;
      quad(v(u,.123,.187),v(u,2.971,.187),v(u,2.971,2.748),v(u,.123,2.748),glazing(-7));
      // At Robert, recess the guards within the fixed door lights.
      // Projecting the posts out into the walk blocks both approaches.
      for(let k=0;k<3;k++)bar(u-s*(.159+.248*k),.164,.192,.841,.079,zinc);
    }
  }else if(fit==='bulk'){
    for(const [l,r]of windows){
      const count=Math.floor((r-l)/.493);
      for(let i=0;i<count;i++){
        const u=l+.049+.49*i,y=.456;
        B(u,y,.234,u+.454,y+.688,.811,lead);
        B(u+.014,y+.012,.809,u+.432,y+.671,1.01,paints[i%12]);
        quad(v(u,y,.933),v(u+.451,y,.933),v(u+.451,y+.713,1.372),v(u,y+.713,1.372),glazing(-7));
        for(const x of [u,u+.444])rod(v(x,y,.933),v(x,y+.713,1.372),.013,ebony,4);
        panel(u+.113,u+.341,y-.039,.741,.927,lemon);
        B(u+.171,y-.025,1.049,u+.279,y+.097,1.076,zinc);
      }
    }
  }else if(!sundries(p)){
    for(const [j,[l,r]]of windows.entries()){
      const w=r-l,n=Math.max(1,Math.floor(w/1.742));
      if(w<.649)continue;
      for(let i=0;i<n;i++){
        const x=l+.072+i*w/n,d=w/n-.148;
        if(fit==='natural'){
          for(let k=0;k<Math.floor(d/.161);k++){
            const u=x+.079+k*.161;
            B(u-.066,.269,p.sill+.066,u+.066,.291,1.345,maple);
            tri(v(u-.066,.269,1.345),v(u+.066,.269,1.345),v(u,.269,1.469),maple);
          }
          merch(x,x+d,.607,fit,5);
        }else if(fit==='convenience'||fit==='discount'||fit==='bottles'){
          merch(x,x+d,.451,fit,fit==='bottles'?4:5);
          if(p.display==='drinks'||p.display==='cold'){
            frame(x,x+d,.407,.18,2.48,.039,zinc);
            panel(x+.037,x+d-.037,.415,.241,2.29,glazing(-7));
            B(x,.414,2.264,x+d,.709,2.476,p.sign);
            B(x+.072,.365,1.171,x+.1,.434,1.723,zinc);
          }
        }else merch(x,x+d,.443,fit,3);
      }
    }
  }
  const runs=Math.min(7,Math.max(1,Math.floor(w/2.766)));
  for(let j=0;j<runs;j++){
    const x=a+(j+.5)*w/runs,half=Math.min(1.26,w/runs*.457);
    merch(x-half,x+half,deep-.521,fit,5);
  }
  if(w>8)for(let x=a+1.073;x<b-1.02;x+=2.416){
    if(Math.abs(x-axis)<1.772)continue;
    if(fit==='supermarket'||fit==='grocer'||fit==='rx'&&x>b-3)continue;
    place(v(x,2.276),Y,()=>merch(0,2.294,.03,fit,4));
  }
}
// A sleeved garment on a triangular wire hanger. Individual shoulders
// hang below the rail. Depth is normal to the hanger crossbar.
function garment(x,y,z,h,w,cloth,dress){
  const hook=v(x,y,z-.057);
  bar(x,y,z-.068,.086,.006,zinc,4);
  for(const s of pair)rod(hook,v(x+s*w*.426,y,z-.211),.007,zinc,4);
  const rim=[[-.132,.122],[.131,.122],[.482,.205],[.653,.394],[.399,.441],[.35,.366],[dress?.512:.354,h],[-(dress?.512:.354),h],[-.367,.36],[-.387,.451],[-.591,.389],[-.451,.213]];
  const point=(i,t)=>v(x+rim[i%12][0]*w,y+t,z-rim[i%12][1]);
  for(let i=0;i<12;i++){
    tri(v(x,y-.045,z-.334),point(i+1,-.024),point(i,-.024),cloth);
    tri(v(x,y+.044,z-.334),point(i,.023),point(i+1,.023),cloth);
    quad(point(i,-.024),point(i+1,-.024),point(i+1,.023),point(i,.023),cloth);
  }
  if(!dress)for(let i=0;i<4;i++)disc(x,y-.046,z-.289-i*.073,.009,bone,5);
  B(x+.057,y-.055,z-.319,x+.102,y-.043,z-.233,bone);
}
function rail(x,t,y,h,style){
  for(const u of [x,t]){
    bar(u,y,.19,h-.184,.019,zinc,6);
    B(u-.035,y-.239,.184,u+.035,y+.239,.223,metal);
  }
  rod(v(x-.033,y,h),v(t+.032,y,h),.018,brass,6);
  if(t-x<.44)return;
  const long=['dresses','lace','silk','coats','suits'].includes(style),piece=style==='suits'?ebony:style==='lace'?paints[4]:null;
  const n=Math.max(1,Math.floor((t-x)/.153));
  for(let i=0;i<n;i++){
    const u=x+(i+.5)*(t-x)/n;
    place(v(u,y),v(.221,.9753),()=>garment(0,0,h,(long?1.125:.759)+.056*(i%3),.43,piece||paints[(i+4)%12],long));
  }
}
function clothes(p){
  const {a,b,axis,w,deep,windows,fit,display}=p;
  for(const [j,[l,r]]of windows.entries()){
    const length=r-l;if(length<.69)continue;
    const n=Math.max(1,Math.floor(length/.951));
    B(l+.052,.52,.183,r-.056,.592,.281,brass);
    for(let i=0;i<n;i++){
      const u=l+length*(i+.5)/n;
      bar(u,.657,.267,1.878,.019,brass);
      rod(v(u,.654,2.12),v(u,.391,2.12),.016,brass,6);
      const material=fit==='laundry'?i%2?bone:metal:fit==='boutique'?paints[(i*3+4)%12]:paints[(i+j*4)%12];
      garment(u,.429,2.116,fit==='boutique'?1.356:.876+.063*(i%4),.537,material,display==='dresses'||display==='silk');
      if(fit==='laundry'){
        panel(u-.282,u+.282,.361,.831,1.981,glazing(-7));
        B(u-.169,.35,1.488,u+.169,.385,1.539,p.sign);
      }else if(i%2===0){
        B(u-.267,.331,.241,u+.267,.778,.579,maple);
        for(let j=0;j<3;j++)B(u-.158,.423,.58+j*.08,u+.168,.709,.652+j*.08,paints[(i+j)%12]);
        card(u-.081,.364,.582);
      }
    }
  }
  const room=w-.411;
  rail(a+.212,b-.214,deep-.476,2.183,display);
  if(room>2.1){
    const end=axis<(a+b)*.5?b-.58:a+.58;
    place(v(end,1.522),Y,()=>rail(0,2.757,0,1.812,display));
  }
  if(w>9)for(let x=a+.602;x<b-.5;x+=2.414)if(Math.abs(x-axis)>1.44)place(v(x,1.42),Y,()=>rail(0,2.56,0,1.737,display));
}
function cycle(x,y,z,m,r=.331){
  const k=r/.331;
  const p=(u,t)=>v(x+k*u,y,z+k*t);
  for(const u of [-.517,.517]){
    for(let i=0;i<24;i++){
      const w=j=>p(u+.331*Math.cos(j*Math.PI/12),.356+.331*Math.sin(j*Math.PI/12));
      rod(w(i),w(i+1),.019*k,ebony,5);
      if(i%2===0)rod(w(i),p(u,.356),.004,zinc,3);
    }
    rod(p(u,.356).sub(Y.scale(.045)),p(u,.356).add(Y.scale(.045)),.036,lead,6);
  }
  const frame=[[-.517,.356],[-.144,.819],[.361,.796],[.402,.672],[.03,.309],[-.148,.82],[-.181,.929]];
  for(let i=1;i<frame.length;i++)rod(p(...frame[i-1]),p(...frame[i]),.018*k,m,6);
  rod(p(-.517,.356),p(.03,.309),.016*k,m,6);
  rod(p(.517,.356),p(.326,.978),.018*k,m,5);
  rod(p(.326,.978),p(.326,1.069),.012,zinc,6);
  rod(p(.326,1.066).sub(Y.scale(.24)),p(.326,1.066).add(Y.scale(.24)),.016,metal,6);
  rod(p(-.281,.949),p(-.079,.947),.029,ebony,7,.017);
  loop(x+.03*k,y-.043,z+.31*k,.096*k,.014,lead,18);
  for(const s of pair){
    rod(p(.03,.309),p(.03,.31+.131*s),.011,zinc,4);
    B(x-.021,y-.147,z+k*(.301+.131*s),x+.085,y+.038,z+k*(.324+.131*s),ebony);
  }
  for(const h of [.048,-.048])rod(p(-.52,.353+h).sub(Y.scale(.046)),p(.027,.311+1.67*h).sub(Y.scale(.046)),.006,lead,4);
}
function object(style,x,y,z,m,i){
  if(style==='photo'){
    B(x-.087,y,z,x+.087,y+.086,z+.113,metal);
    B(x-.038,y+.012,z+.1,x+.038,y+.083,z+.141,ebony);
    for(let j=0;j<3;j++)rod(v(x,y-.009-.032*j,z+.061),v(x,y-.033-.037*j,z+.061),.055-j*.006,j===1?lead:ebony,10);
    disc(x,y-.112,z+.062,.033,paints[0],10);
    B(x+.047,y-.004,z+.081,x+.072,y+.01,z+.102,bone);
  }else if(style==='eyewear'){
    for(const s of pair){
      const u=x+s*.039;
      loop(u,y,z+.046,.034,.005,i%2?brass:ebony,13,.727);
      if(i%3===0)disc(u,y+.002,z+.046,.029,metal,11,.727);
      rod(v(u+s*.029,y,z+.046),v(u+s*.028,y+.148,z+.041),.003,metal,4);
    }
    B(x-.01,y,z+.043,x+.01,y+.009,z+.049,ebony);
    B(x-.033,y+.02,z,x+.033,y+.047,z+.024,bone);
  }else if(style==='knife'){
    B(x-.179,y,z+.051,x-.047,y+.046,z+.082,i%2?walnut:ebony);
    for(let j=0;j<3;j++)disc(x-.158+.039*j,y-.003,z+.066,.004,brass,7);
    const u=v(x-.048,y,z+.021),t=v(x+.14,y,z+.031),s=v(x+.192,y,z+.082),q=v(x-.048,y,z+.083);
    quad(u,t,s,q,zinc);quad(u,u.add(Y.scale(.012)),t.add(Y.scale(.012)),t,lead);
    rod(u,t,.004,bone,4);
    for(const u of [x-.098,x+.079])B(u-.018,y-.01,z,u+.019,y+.073,z+.057,oak);
  }else if(style==='runner'){
    const outer=[[-.131,.093],[-.037,.09],[.074,.044],[.142,.033],[.148,.01],[-.141,.009]];
    const point=(i,d)=>v(x+outer[i][0],y+d,z+outer[i][1]);
    for(let j=0;j<6;j++){
      const q=(j+1)%6;
      tri(v(x,y-.009,z+.046),point(q,0),point(j,0),m);
      quad(point(j,0),point(q,0),point(q,.096),point(j,.096),m);
    }
    B(x-.139,y-.005,z,x+.149,y+.1,z+.023,bone);
    for(let j=0;j<3;j++)rod(v(x-.051+.026*j,y-.008,z+.064),v(x-.031+.026*j,y-.006,z+.027),.004,bone,4);
  }else if(style==='hardware'){
    if(i%3===0){
      bar(x,y,z,.219,.089,m,10);bar(x,y,z+.219,.016,.095,zinc,10);
      panel(x-.056,x+.056,y-.091,z+.081,z+.169,bone);
    }else{
      B(x-.019,y,z,x+.019,y+.056,z+.214,m);
      B(x-.104,y-.009,z+.17,x+.088,y+.071,z+.219,metal);
      if(i%3===1)B(x-.091,y-.012,z+.136,x-.045,y+.071,z+.225,zinc);
    }
  }else if(style==='art'){
    if(i%3===0){
      bar(x,y,z,.137,.062,m,8);
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3;
        rod(v(x,y,z+.1),v(x+.083*Math.cos(a),y+.082*Math.sin(a),z+.237+.03*(j%3)),.009,paints[j],4);
      }
    }else{
      B(x-.073,y,z,x+.074,y+.011,z+.203,bone);
      for(let j=0;j<8;j++)B(x-.067+j*.017,y-.013,z+.014,x-.054+j*.017,y,z+.168,paints[j]);
    }
  }else if(style==='phone'||style==='vape'){
    const h=style==='phone'?.175:.096;
    B(x-.046,y,z+.023,x+.046,y+.017,z+h,metal);
    panel(x-.039,x+.039,y-.002,z+.042,z+h-.012,m);
    for(let j=0;j<3;j++)disc(x-.024+j*.024,y-.003,z+.054,.006,bone,5);
    B(x-.057,y-.013,z,x+.057,y+.079,z+.032,zinc);
  }else if(style==='textiles'){
    bar(x,y,z,.231,.068,m,9);
    for(const h of [.035,.129,.158])bar(x,y,z+h,.013,.07,bone,9);
  }else{
    const h=i%2?.166:.206;
    cover(x-.061,y,z,.121,h,i);
  }
}
// 412 Bloor. The shop photograph looks through a bent glass return
// to two rows of wall-hung bikes above a diagonal run of floor stands.
function curbside(p){
  const {a,b,r,deep,sill}=p;
  const frames=[paints[10],wine,lemon,metal,bone,jade,paints[1]];
  function helmet(x,y,z,m){
    globe(x,y,z+.105,.132,m,10,.747);
    for(const d of [-1,0,1]){
      const u=x+d*.062;
      disc(u,y-.126+.018*Math.abs(d),z+.122,.014,ebony,8,2.3);
    }
    B(x-.088,y-.147,z+.057,x+.092,y-.041,z+.076,metal);
  }
  function parts(length){
    B(.01,-.023,.293,length,.047,2.733,maple);
    for(let i=0;i<8;i++){
      const z=.434+i*.312;
      B(.012,-.059,z,length,.011,z+.024,metal);
      for(let x=.051;x<length-.082;x+=.134)disc(x,-.027,z+.088,.013,lead,5);
    }
    B(.012,-.212,2.707,length,.044,2.773,luminous);
    for(let j=0;j<6;j++){
      const z=.481+.328*j;
      if(j===0||j===4){
        B(.029,-.312,z-.042,length-.026,.016,z,zinc);
        for(let i=0;i<Math.floor(length/.331);i++)helmet(.183+i*.331,-.162,z,frames[(i+j)%7]);
      }else for(let i=0;i<Math.floor(length/.216);i++){
        const x=.117+i*.216;
        B(x-.011,-.163,z+.19,x+.011,.004,z+.215,lead);
        if(j===3){
          const arc=t=>v(x+.068*Math.cos(t),-.129,z+.162+.061*Math.sin(t));
          for(let k=0;k<6;k++)rod(arc(k*Math.PI/6),arc((k+1)*Math.PI/6),.012,ebony,5);
          for(const s of pair)bar(x+s*.068,-.129,z,.169,.012,ebony,5);
          B(x-.094,-.152,z,x+.094,-.111,z+.047,i%2?lemon:ebony);
        }else{
          B(x-.084,-.123,z,x+.084,-.094,z+.23,frames[(j+Math.floor(i/4))%7]);
          panel(x-.071,x+.07,-.126,z+.157,z+.19,bone);
          if(j===5)loop(x,-.139,z+.073,.067,.026,ebony,12);
          else B(x-.047,-.169,z+.025,x+.043,-.122,z+.116,j===1?metal:zinc);
        }
      }
    }
  }
  place(v(a+.171,.264),Y,()=>parts(deep-.706));
  place(v(a+.429,deep-.127),X,()=>parts(3.109));
  place(v(b-.112,deep-.203),Y.scale(-1),()=>{
    for(let j=0;j<3;j++)for(let k=0;k<2;k++){
      const u=.87+1.677*j,z=1.274+.958*k;
      for(const s of pair)B(u+s*.438-.068,-.302,z-.031,u+s*.438+.068,.019,z+.023,metal);
      cycle(u,-.263,z,frames[j+3*k],.279);
    }
  });
  for(let j=0;j<9;j++){
    const y=1.623+j*.513;
    place(v(b-1.414,y),v(-.851,-.525),()=>{
      const z=.231+.099*(j%2);
      B(-.616,-.034,.18,-.39,.037,z+.028,lead);
      cycle(0,0,z,frames[(j+2)%7],.303);
    });
  }
  counter(a+.802,a+3.38,deep-1.467,1.029,oak,maple,'panel');
  register(a+1.269,deep-1.312,1.029);
  for(const [x,y]of [[b-1.173,deep-.231],[b-1.908,deep-.271],[a+.977,.744]]){
    const z=2.267;
    bar(x,y,z+.323,p.head-z-.32,.011,zinc,4);
    loop(x,y,z,.347,.042,ebony,26);loop(x,y-.003,z,.309,.011,zinc,26);
    for(let i=0;i<14;i++)rod(v(x,y,z),v(x+.312*Math.cos(i*Math.PI/7),y,z+.312*Math.sin(i*Math.PI/7)),.006,zinc,3);
  }
  for(const [l,t]of p.windows)B(l+.04,.299,sill+.025,t-.044,.962,sill+.123,walnut);
  cycle(a+.942,.513,sill+.124,wine,.204);
  const x=r+1.587,z=sill+.127;
  cycle(x,.537,z,paints[10],.353);
  for(const d of [-.531,.611]){
    bar(x+d,.495,z+.741,.216,.136,oak,9,.198);
    for(let i=0;i<6;i++)bar(x+d,.495,z+.762+i*.036,.013,.149+.011*i,maple,9);
    bar(x+d,.495,z+.956,.009,.177,walnut,9);
  }
  plant(b-.452,.856,z,1.856);
  for(const [i,u]of [r+.252,r+.591,b-1.065,b-.736].entries()){
    const h=z+.276+.155*(i%2);
    B(u-.156,.343,z,u+.156,.709,h,maple);
    helmet(u,.463,h,frames[i+2]);
  }
}
function goods(p){
  const {a,b,w,deep,windows,fit,display}=p;
  if(fit==='cycles')return curbside(p);
  const specs={photo:[.298,.343],eyewear:[.239,.232],runner:[.381,.294],knife:[.477,.247],phone:[.27,.299],hardware:[.289,.369],vape:[.205,.238],art:[.221,.356],textiles:[.195,.314],gifts:[.199,.276]};
  for(const [j,[l,r]]of windows.entries()){
    const length=r-l;
    if(length<.616)continue;
    if(fit==='workshop'){
      if(length>1.744)cycle((l+r)/2,.601,p.sill+.14,p.no===480?colour(0x38aec0,.39):lemon);
      else if(length>1.14)cycle((l+r)/2,.542,p.sill+.1,wine,.198);
      B(l+.101,.353,p.sill+.021,r-.084,.89,p.sill+.135,metal);
      const edge=l+.843;
      // Suspended wrench rail, lanyards, stepped sizes and box ends.
      for(const x of [l+.102,edge-.052])bar(x,.611,2.117,p.head-2.109,.008,metal);
      B(l+.066,.578,2.063,edge,.645,2.128,metal);
      for(let i=0;i<6;i++){
        const x=l+.145+i*.122,z=1.608+i*.041;
        rod(v(x,.603,2.096),v(x,.506,2.096),.011,zinc,5);
        loop(x,.541,2.068,.037,.012,zinc,10);
        bar(x,.542,z+.033,2.004-z,.013,zinc);
        bar(x,.542,z+.068,.118,.021,i%2?paints[0]:wine);
        loop(x,.541,z,.045,.017,zinc,8);
      }
      continue;
    }
    if(fit==='frames'){
      const n=Math.max(1,Math.floor(length/.752)),dx=length/n;
      for(let i=0;i<n;i++)for(let j=0;j<2;j++){
        const x=l+i*dx+.033,y=.373,z=.601+j*.891;
        frame(x,x+dx-.076,y,z,z+.823,.046,j?walnut:brass);
        panel(x+.041,x+dx-.119,y+.049,z+.044,z+.776,bone);
        panel(x+.11,x+dx-.171,y+.045,z+.128,z+.697,paints[i+j*3]);
        disc(x+dx*.491,y+.029,z+.42,.142,paints[i+j*3+2],6);
      }
      continue;
    }
    const [step,gap]=specs[fit],base=Math.max(p.sill+.069,fit==='eyewear'?.901:.679);
    const n=Math.max(1,Math.floor((length-.179)/step)),levels=fit==='phone'?2:fit==='eyewear'?4:fit==='runner'?4:fit==='textiles'?5:3;
    const stock=fit==='eyewear'||fit==='phone'?bone:fit==='runner'?lead:maple;
    const y=fit==='eyewear'?.628:.45;
    B(l+.079,y-.039,.185,r-.079,y+.383,base-.018,stock);
    for(const u of [l+.105,r-.105])bar(u,y+.146,base-.1,(levels-1)*gap+.136,.016,zinc);
    for(let j=0;j<levels;j++){
      const z=base+gap*j;
      B(l+.058,y-.052,z-.021,r-.061,y+.34,z,stock);
      B(l+.067,y-.054,z-.026,r-.067,y+.028,z-.018,luminous);
      for(let i=0;i<n;i++){
        const x=l+.089+(i+.5)*(length-.178)/n;
        object(fit,x,y+.093,z,paints[(i+3*j)%12],i+j*4);
        if(i%3===0)card(x+.037,y-.041,z,.073,.047);
      }
    }
    if(fit==='runner'||fit==='textiles'||fit==='gifts'){
      const x=r-.397;
      bar(x,.842,.36,1.917,.011,brass);
      garment(x,.734,2.214,.86,.484,fit==='runner'?lemon:paints[5],fit==='gifts');
    }
  }
  if(fit==='workshop'){
    if(p.no===480)repairWall(p);
    cycle(a+w*.52,3.41,.49,metal);
    for(let j=0;j<4;j++)loop(a+.358+j*.36,deep-.104,1.651,.307,.031,ebony,18);
    counter(a+.174,b-.184,deep-1.07,.917,metal,maple,'panel');
    for(let j=0;j<9;j++)object('hardware',a+.407+j*.342,deep-.731,.919,paints[j],j);
  }else{
    const span=Math.min(w-1.129,4.972),x=a+.39;
    const count=Math.max(1,Math.floor(span/(specs[fit]?.[0]||.354)));
    rack(x,x+span,deep-.407,.38,5,.354,fit==='eyewear'?bone:oak);
    for(let j=0;j<5;j++)for(let i=0;i<count;i++){
      const u=x+.062+(i+.5)*(span-.124)/count;
      object(fit,u,deep-.302,.411+j*.354,paints[(i+j*4)%12],i+3*j);
    }
    const u=a+w*.209;
    counter(u,u+w*.516,3.47,1.07,fit==='eyewear'?bone:walnut,cream,'slat');
    register(u+.317,3.638,1.07);plant(u+w*.468,3.792,1.07,.46);
  }
}
function lampNail(x,y,z){
  bar(x,y,z,.413,.011,brass,5);globe(x,y,z,.093,luminous,9);
}
function terminal(x,y,body){
  B(x-.426,y,.185,x+.426,y+.611,1.961,body);
  B(x-.411,y-.071,.434,x+.411,y,.773,lead);
  B(x-.373,y-.067,.831,x+.373,y+.014,1.663,metal);
  B(x-.344,y-.083,1.141,x+.116,y,1.598,ebony);
  panel(x-.313,x+.086,y-.091,1.176,1.571,cool);
  for(let j=0;j<4;j++){
    B(x-.328,y-.147,.821+.033*j,x+.067,y-.047,.846+.033*j,zinc);
    for(let i=0;i<3;i++)disc(x+.169+i*.065,y-.091,1.02+.081*j,.022,zinc,6);
  }
  B(x+.145,y-.095,1.435,x+.296,y-.031,1.491,leaf);
  B(x-.482,y-.177,1.783,x+.482,y+.323,1.854,ebony);
  B(x-.39,y-.14,1.765,x+.39,y,1.784,luminous);
}
function lobby(p){
  const {a,b,w,fit,axis,deep,windows,display}=p;
  if(p.no===492){
    // A narrow former display recess behind the brick jambs. The
    // identity and occupancy at the survey date are unresolved.
    const l=a+.414,r=p.l-.106;
    B(l,1.067,.187,r,1.15,2.572,walnut);
    for(let i=0;i<17;i++){
      const x=l+.029+(r-l-.075)*i/16;
      B(x,1.034,.193,x+.023,1.088,2.569,oak);
    }
    B(l,.332,.153,r,1.104,.499,metal);
    for(let j=0;j<3;j++){
      const u=l+.148+j*.639,z=.499+[.473,.219,.731][j];
      B(u,.465,.499,u+.399,.883,z,bone);
      frame(u-.037,u+.447,.761,1.552-.326*(j%2),2.163-.326*(j%2),.029,brass);
      for(const x of [u-.018,u+.43])bar(x,.796,2.14-.326*(j%2),p.head-2.14+.326*(j%2),.006,metal,4);
    }
    B(l,.32,2.479,r,1.141,2.568,metal);
    B(l+.126,.335,2.459,r-.128,.403,2.481,luminous);
    for(let j=0;j<5;j++){
      const z=.351+j*.447;
      B(p.r+.052,.397,z,b-.253,1.123,z+.041,oak);
      B(p.r+.065,.399,z-.013,b-.276,.426,z,luminous);
    }
    B(p.r+.049,1.11,.31,b-.211,1.174,2.322,metal);
    for(let u=a+.451;u<b-.38;u+=.904)frame(u-.289,u+.292,deep-.112,.553,2.529,.029,metal);
    return;
  }
  if(p.no===388){
    // Paper and battens here only denote uncertain fit-out. Souper
    // Hot Pot & Tea's August record is later than the chosen date.
    const [l,r]=windows[0];
    for(let x=l+.041;x<r-.11;x+=.513){
      B(x,2.137,.188,x+.046,2.215,p.head,oak);
      B(x-.023,2.073,.246,x+.065,2.18,.328,lead);
      for(let z=.812;z<2.91;z+=.784)B(x,2.111,z,x+.508,2.173,z+.044,maple);
    }
    const paper=colour(0xc6a26c,.0218);
    for(let j=0;j<3;j++){
      const x=l+.032+j*(r-l)/3,z=[.767,.652,.739][j],h=[2.31,2.237,1.431][j];
      panel(x,x+(r-l)/3-.069,.241,z,h,paper);
      for(const u of [x+.039,x+(r-l)/3-.172]){
        B(u,.234,z-.086,u+.054,.239,z+.096,bone);
        B(u,.234,h-.127,u+.054,.239,h+.097,bone);
      }
    }
    for(let k=0;k<5;k++){
      const x=r-.721,y=.644+.089*k;
      rod(v(x,y,.194),v(r-.323,y,2.682-.097*k),.071,maple,4);
    }
    for(let i=0;i<4;i++){
      const x=l+.221+i*.438,h=.638+.253*(i%2);
      B(x,.66,.181,x+.398,1.111,h,paper);
      B(x+.171,.654,.227,x+.241,.66,h,bone);
      B(x+.171,.655,h,x+.241,1.112,h+.003,bone);
    }
    B(a+.312,deep-.301,.199,b-.297,deep-.017,1.148,metal);
    for(let j=0;j<4;j++)bar(a+.234,1.137+.163*j,.183,1.997,.067,cream,6);
    return;
  }
  if(fit==='unfinished'){
    // Unknown occupant. Retain fitted shells, tracks and a roll-down
    // screen without inventing a business or a sign for an empty unit.
    for(const [j,[l,r]] of windows.entries()){
      for(let k=0;k<4;k++)B(l+.054,.273,2.156+k*.046,r-.048,.316,2.178+k*.046,j?bone:ash);
      if(display==='studio')for(let k=0;k<3;k++){
        const x=l+(r-l)*(k+.5)/3;
        B(x-.159,.562,.18,x+.159,.873,.764+.212*k,cream);
        frame(x-.175,x+.175,.571,1.474,2.213,.022,zinc);
      }
      else {
        const t=Math.max(.54,(r-l)*.58);
        panel(l+.044,Math.min(r-.031,l+t),.316,1.046,2.166,colour(0xcba270,.0218));
        for(let i=0;i<2;i++)B(l+.124+i*.222,.271,1.987,l+.187+i*.222,.278,2.212,bone);
      }
    }
    for(let u=a+.257;u<b-.21;u+=1.155)B(u,deep-.137,.21,u+.046,deep-.049,p.head,lead);
    return;
  }
  if(fit==='stairs'){
    const l=axis-.691,r=axis+.691;
    for(let j=0;j<13;j++){
      const y=1.727+j*.283;
      B(l,y,.186,r,y+.283,.267+j*.176,lead);
      B(l,y-.012,.243+j*.176,r,y+.058,.273+j*.176,cream);
    }
    for(const x of [l,r])rod(v(x,1.517,1.157),v(x,4.953,3.24),.035,brass,7);
    if(p.no===398){
      for(const x of [l,r])for(let i=0;i<12;i++)bar(x,1.781+i*.283,.271+i*.176,1.046,.014,brass,5);
      const u=p.r+.276;
      B(u,1.462,.19,b-.353,1.563,2.642,walnut);
      for(let i=0;i<5;i++)for(let j=0;j<4;j++){
        const x=u+.093+i*.339,z=1.004+j*.242;
        B(x,1.388,z,x+.326,1.477,z+.226,brass);
        B(x+.037,1.378,z+.123,x+.259,1.399,z+.142,ebony);
        disc(x+.284,1.375,z+.067,.016,zinc,8);
      }
      type('398',(u+b-.35)/2,1.397,2.262,.646,.279,bone,3,.071);
      const directory=(u+b-.35)*.5;
      B(directory-.644,1.351,2.491,directory+.644,1.459,2.641,metal);
      type('200  Desjardins',directory,1.332,2.562,1.018,.077,bone,0,.02);
      B(a+.328,2.327,.19,l-.493,2.497,2.731,oak);
      for(let x=a+.379;x<l-.538;x+=.101)B(x,2.296,.197,x+.049,2.371,2.698,walnut);
      B(a+.544,1.731,.568,l-.639,2.34,.679,lead);
      B(a+.544,2.129,.672,l-.639,2.291,1.246,jade);
      for(const x of [a+.671,l-.731])bar(x,1.925,.183,.402,.033,brass,6);
      for(const x of [a+.792,l-1.064]){
        bar(x,1.723,1.814,.91,.012,brass,4);
        globe(x,1.723,1.814,.12,luminous,9);
      }
      plant(l-.873,.809,.182,1.511);
    }
  }
  if(fit==='beds')for(const [l,r]of windows){
    const n=Math.max(1,Math.floor((r-l)/2.36)),dx=(r-l)/n;
    for(let j=0;j<n;j++){
      const x=l+(j+.5)*dx,r=Math.min(.943,.43*dx);
      B(x-r,.409,.211,x+r,2.576,.56,j%2===0?lead:walnut);
      B(x-r,.411,.56,x+r,2.544,.934,bone);B(x-r,.404,.732,x+r,.412,.757,cream);
      B(x-r-.076,2.53,.171,x+r+.071,2.716,1.526,paints[11-(j%12)]);
      for(const d of pair){
        B(x+d*r*.5-.332,2.041,.936,x+d*r*.5+.332,2.47,1.076,cream);
        B(x+d*r*.5-.357,2.146,1.066,x+d*r*.5+.357,2.498,1.216,bone);
      }
      B(x-r-.012,.453,.919,x+r+.012,1.421,.964,p.sign);
      card(x+r*.612,.422,.965,.292,.226);
    }
  }
  if(fit==='bank'){
    for(const [j,[l,r]]of windows.entries()){
      for(let i=0;i<Math.floor(Math.min(r-l,3.921)/1.184);i++){
        const x=l+.671+i*1.191;
        if(j===0&&display!=='finance')terminal(x,1.073,p.sign);
        else{
          const z=.885+.263*(i%2);
          B(x-.306,.547,z,x+.307,.627,z+1.186,ebony);
          panel(x-.278,x+.278,.531,z+.044,z+1.144,p.sign);
          disc(x,.512,z+.708,.224,bone,12);
          type(p.label,x,.489,z+.306,.447,.099,bone,1,.023);
          for(const t of pair)bar(x+.236*t,.588,z+1.184,p.head-z-1.184,.007,zinc,4);
        }
      }
    }
    B(a+.227,deep-.092,1.371,b-.227,deep-.045,2.725,p.sign);
    type(p.label,p.mid,deep-.159,2.036,Math.min(w*.481,2.43),.324,bone,1,.066);
  }
  if(fit==='office'||fit==='condo'||fit==='stairs'){
    const [l,r]=windows[0],x=(l+r)/2;
    if(display==='mail'){
      const n=Math.max(1,Math.floor((r-l-.061)/.251));
      for(let j=0;j<n;j++)for(let i=0;i<6;i++){
        const u=l+.062+j*.251,z=.633+i*.184;
        B(u,.993,z,u+.241,1.144,z+.178,brass);
        disc(u+.161,.981,z+.106,.014,ebony,7);
        panel(u+.021,u+.112,.987,z+.071,z+.144,bone);
      }
    }else{
      B(x-.481,.67,.826,x+.48,.757,2.294,metal);
      for(let k=0;k<10;k++)panel(x-.422,x+.423,.651,.908+.126*k,1.027+.126*k,k%2===0?bone:cream);
      for(let k=0;k<10;k++)panel(x-.387,x+.19-.071*(k%4),.646,.964+.126*k,.976+.126*k,lead);
    }
    plant(x-.293,1.466,.189,1.189);
  }
  if(fit==='barber'||fit==='spa'||fit==='dental'){
    const n=Math.max(1,Math.floor((w-.28)/1.84));
    for(let i=0;i<n;i++){
      const x=a+.141+(i+.5)*(w-.282)/n;
      const y=3.834;
      bar(x,y,.187,.074,.318,zinc,10);
      bar(x,y,.261,.4,.075,zinc,8);
      B(x-.296,y-.271,.653,x+.296,y+.258,.798,p.sash);
      B(x-.288,y+.193,.791,x+.288,y+.319,1.379,p.sash);
      for(const s of pair)B(x+.318*s-.029,y-.214,.745,x+.318*s+.029,y+.126,.947,zinc);
      if(fit==='barber'){
        B(x-.449,deep-.081,.881,x+.451,deep,2.442,metal);panel(x-.39,x+.39,deep-.099,.944,2.384,zinc);
        B(x-.489,deep-.39,.898,x+.486,deep,.953,walnut);
        for(let j=0;j<4;j++)bottle(x-.329+.097*j,deep-.306,.953,.221,paints[j]);
      }else if(fit==='spa')merch(x-.59,x+.59,deep-.546,fit,4,.422);
      else {
        rod(v(x+.537,y,.196),v(x+.536,y,1.804),.027,zinc,6);
        rod(v(x+.536,y,1.804),v(x,y-.126,1.928),.04,bone,6);
        globe(x,y-.163,1.897,.107,luminous);
      }
    }
    const [l,r]=windows[0];
    if(p.no===415){
      // Two practices above a shared threshold, nail colours to the left.
      const a=p.a+.451,b=p.l-.221;
      for(let i=0;i<3;i++){
        const u=a+(b-a)*(i+.5)/3;
        B(u-.341,.763,.182,u+.341,1.138,.935,bone);
        B(u-.377,.719,.936,u+.377,1.169,.984,cream);
        for(let j=0;j<7;j++){
          const x=u-.232+j*.074;
          bar(x,.814,.987,.069,.031,paints[(j+4*i)%12],6);
          bar(x,.814,1.056,.04,.017,ebony,6);
        }
        B(u-.293,1.55,.188,u+.293,2.085,.69,cream);
        B(u-.294,1.953,.684,u+.295,2.089,1.104,paints[4]);
        bar(u,.951,.981,.25,.008,brass);globe(u,.951,1.233,.071,luminous,8);
      }
      for(let i=0;i<3;i++)lampNail(a+(b-a)*(i+.5)/3,1.291,2.714);
      const t=p.r+.103;
      panel(t,t+.731,.091,.731,1.891,metal);
      loop(t+.37,.064,1.478,.157,.021,bone,13,1.222);
      type('DENTAL',t+.366,.058,1.083,.571,.122,bone,1,.031);
      return;
    }
    if(fit==='spa')merch(l+.079,r-.077,.614,fit,3,.627);
    else{
      plant(l+.272,.657,.181,1.272);
      if(fit==='dental'){
        loop((l+r)/2,.083,1.827,.275,.022,p.sash,18);
        type('DENTAL',(l+r)/2,.071,1.427,.849,.118,p.sash,1,.018);
      }
    }
  }
  if(fit==='gym')for(const [l,r]of windows)for(let x=l+.662;x<r-.443;x+=1.262){
    B(x-.44,.622,.223,x+.44,2.412,.336,lead);
    B(x-.31,.655,.318,x+.31,2.391,.363,metal);
    for(const d of pair)rod(v(x+.403*d,.84,.31),v(x+.387*d,1.018,1.477),.034,zinc,6);
    B(x-.45,.824,1.312,x+.45,1.049,1.563,metal);
    panel(x-.254,x+.254,.815,1.367,1.513,cool);
  }
  if(fit==='herbal'&&p.no!==499){
    for(const [a,b]of windows)for(let x=a+.122;x<b-.169;x+=.151)B(x,.301,.54,x+.037,.442,2.464,maple);
    merch(a+.241,b-.227,deep-.491,'natural',4);
  }
  if(!['stairs','spa','barber','dental'].includes(fit)){
    const u=a+w*.224,t=u+w*.524;
    counter(u,t,deep-2.334,1.108,p.frame==='stone'?maple:p.sash,cream,fit==='bank'?'strip':'panel');
    register(u+.314,deep-2.123);
    plant(t-.294,deep-2.111,1.108,.576);
  }
}
export function retail(p){
  if(p.name==='DUKE BARBER SHOP')return duke(p);
  switch(p.fit){
    case 'books':case 'comic':case 'used':bookshop(p);return;
    case 'vintage':case 'boutique':case 'laundry':clothes(p);return;
    case 'rx':case 'convenience':case 'grocer':case 'supermarket':case 'bulk':case 'bottles':case 'natural':case 'discount':
      grocer(p);
      if(p.display==='bargain'){
        rail(p.a+.394,p.a+2.293,-.467,1.756,'jackets');
        for(let i=0;i<4;i++){
          const x=p.b-.56-i*.571;
          for(let j=0;j<3;j++){
            B(x-.27,-.86,.201+j*.321,x+.263,-.314,.516+j*.321,bone);
            panel(x-.173,x+.192,-.865,.232+j*.321,.471+j*.321,paints[2+j]);
          }
        }
      }
      return;
    case 'stairs':case 'spa':case 'dental':case 'office':case 'condo':case 'bank':case 'herbal':case 'gym':
    case 'beds':case 'barber':case 'unfinished':lobby(p);return;
    default:goods(p);
  }
}
