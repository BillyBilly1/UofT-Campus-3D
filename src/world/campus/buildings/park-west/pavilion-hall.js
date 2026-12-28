// T138555. The high training room follows the diagonal of the southeast
// corner, and sits on a line of circular columns. The folded eave changes
// pitch within the strip window rather than at the glass/metal joint.
import { M,B,v,X,Y,Z,quad,rod,tri,panel,pair,place,emitter,inscription } from '../bloor/detail.js';
import { beam } from '../varsity-materials.js';
import { fit } from '../quad/core/fittings.js';
import { base, cast, stone, joint, concrete, membrane, white, zinc, steel, frame, inox, panels, lead,
  navy, blue, chip, black, cavity, chalk, vision, clear, railGlass, tube, facade, fencing } from './pavilion-kit.js';
const length=Math.hypot(25.05,15.8),along=v(-25.05,-15.8).unit(),across=Z.cross(along);
const hall=(u,d,z=0)=>v(678.29,448.86).add(along.scale(u)).add(across.scale(d)).add(Z.scale(z));
const angle=Math.atan2(along.y,along.x);
const depth=5.47, soffit=4.291, floor=4.819, crease=7.312, left=.853, fold=8.218,end=28.146,
  change=11.619,west=length-.041,low=.038;
const eave=x=>x<fold?11.464+(x-fold)*.111:11.464-(x-fold)*.0734;
const basalt=new M(0x393f48,.37), blind=new M(0x606666,.33), laminate=new M(0x202f67,.52),
  blueGlass=new M(0x516596,-7),gasket=new M(0x35383e,.281),wall=new M(0x91989a,.211),
  silverBlue=new M(0xaab1be,.429),mat=new M(0x282934,.27),maple=new M(0x967045,.0218);

function plank(a,b,y,z,h,m){
  B(a,y-.012,z,b,y+.038,h,m);
}
function lightSlot(){
  // Narrow vertical vision slot interrupts the western field of panels.
  const l=15.193,r=15.632,z=5.301,h=8.796;
  for(const x of [l,r])B(x-.041,-.041,z-.066,x+.039,.296,h+.057,frame);
  for(const u of [z,6.973,h])B(l,-.04,u-.029,r,.236,u+.026,inox);
  B(l,.57,z,r,.658,h,basalt);
  panel(l+.026,r-.025,.138,z,h,vision);
  B(l+.042,-.082,z-.041,r-.029,.151,z+.01,zinc);
  B(l,-.021,4.653,r,.153,z-.037,steel);
}
function upperMetal(){
  const wallAt=h=>west+(end-west)*(h-soffit)/(eave(end)-soffit);
  const cuts=[change,13.467,15.193,15.632,17.86,20.118,22.374,24.614,26.856,west];
  // Each tray follows the upper fold and the leaning end. The continuous
  // dark joint behind the trays stops at the vertical slot.
  for(let j=0;j<cuts.length-1;j++){
    const a=cuts[j],b=cuts[j+1],last=j===cuts.length-2,slot=j===2;
    const topLeft=eave(a),topRight=eave(last?end:b);
    const at=(side,k,d)=>{
      const z=soffit+(side?topRight-soffit:topLeft-soffit)*k;
      return v(side?(last?wallAt(z):b):a,d,z);
    };
    if(!slot)quad(at(0,0,.086),at(1,0,.086),at(1,1,.086),at(0,1,.086),lead);
    if(!slot)quad(at(0,0,.198),at(0,1,.198),at(1,1,.198),at(1,0,.198),wall);
    else{
      B(a,.009,soffit,b,.189,5.269,zinc);
      B(a,.009,8.792,b,.168,topLeft,steel);
    }
    for(let k=0;k<9;k++){
      const bottom=(k+.016)/9,top=(k+.984)/9;
      const p=at(0,bottom,.009),q=at(1,bottom,.009),r=at(1,top,.009),s=at(0,top,.009);
      if(slot&&s.z>5.19&&p.z<8.906)continue;
      const l=p.add(X.scale(.011)),u=q.sub(X.scale(.011)),h=r.sub(X.scale(.011)),t=s.add(X.scale(.011));
      quad(l,u,h,t,panels);
      quad(l,t,t.add(Y.scale(.067)),l.add(Y.scale(.067)),steel);
      quad(t,h,h.add(Y.scale(.066)),t.add(Y.scale(.066)),frame);
      quad(h,u,u.add(Y.scale(.066)),h.add(Y.scale(.066)),zinc);
      quad(u,l,l.add(Y.scale(.068)),u.add(Y.scale(.068)),silverBlue);
    }
    beam(at(0,1,.062),at(1,1,.062),.139,.224,steel);
  }
  lightSlot();
}
function ribbon(){
  const l=z=>low+(left-low)*Math.max(0,(z-crease)/(eave(left)-crease));
  // The irregular first bay wraps the field end. The upper clear lights
  // terminate in two different triangular spandrels at the roof peak.
  const mullions=[low,1.444,2.784,4.133,5.491,6.854,fold,9.922,change];
  const bands=[soffit+.162,5.319,5.791,6.338,7.301,8.151,8.998,9.751,10.267];
  for(let i=0;i<mullions.length-1;i++){
    const a=mullions[i],b=mullions[i+1];
    for(let j=0;j<bands.length;j++){
      const z=bands[j],u=i? a:l(z),s=j<bands.length-1?bands[j+1]:eave(i?a:left);
      const t=j<bands.length-1?s:eave(b),r=i?a:l(s);
      const solid=[0,1,4,7,8].includes(j),tint=[0,1,7,8].includes(j);
      const pts=d=>[v(u,d,z),v(b,d,z),v(b,d,t),v(r,d,s)];
      quad(...pts(.143),tint?blueGlass:vision);
      if(solid)quad(...pts(.204),tint?laminate:chip);
      beam(v(u,.083,z),v(r,.083,s),.053,.132,zinc);
      beam(v(u,.048,z),v(b,.048,z),.059,.169,j===4?lead:frame);
      beam(v(u,-.04,z-.025),v(b,-.04,z-.025),.021,.022,steel);
      if(j===3||j===6){
        // Mullions are set back behind the continuous reflective band.
        B(b-.021,.159,z,b+.023,.271,t,aluminium);
      }
    }
    B(b-.037,.055,bands[0],b+.046,.215,eave(b),zinc);
    if(i===0){
      beam(v(low,.103,soffit),v(low,.103,crease),.171,.207,steel);
      beam(v(low,.103,crease),v(left,.103,eave(left)),.171,.214,steel);
    }
  }
  B(change-.071,-.106,soffit,change+.063,.257,eave(change),zinc);
  // Short diagonal termination of the perforated service ledge.
  const a=v(7.656,-.601,floor-.614),b=v(12.393,-.601,floor-.614),
    c=v(11.924,-.601,floor+.388),d=v(8.231,-.601,floor+.388);
  quad(a,b,c,d,steel);quad(a,d,d.add(Y.scale(.672)),a.add(Y.scale(.672)),zinc);
  quad(b,b.add(Y.scale(.672)),c.add(Y.scale(.672)),c,zinc);
  quad(c,c.add(Y.scale(.672)),d.add(Y.scale(.672)),d,aluminium);
  for(let i=0;i<=22;i++){
    const x=i/22;
    beam(v(a.x+(b.x-a.x)*x,-.613,a.z),v(d.x+(c.x-d.x)*x,-.613,d.z),.024,.019,lead);
  }
}
const aluminium=new M(0xabb0b4,.478);
function returns(){
  const segs=[[[low,soffit],[low,crease]],[[low,crease],[left,eave(left)]],[[west,soffit],[end,eave(end)]]];
  for(const [[x,z],[u,t]] of segs){
    const side=x===west?1:-1;
    const at=(k,d)=>v(x+(u-x)*k,d,z+(t-z)*k);
    for(let j=0;j<9;j++){
      const d=depth*j/9,q=depth*(j+1)/9;
      const pts=[at(0,d),at(0,q),at(1,q),at(1,d)];
      if(side<0)pts.reverse();
      quad(...pts,silverBlue);
      quad(...pts.slice().reverse().map(p=>p.add(X.scale(-.163*side))),wall);
      beam(at(0,d).add(v(.005*side,0,0)),at(1,d).add(v(.005*side,0,0)),.019,.022,zinc);
      if(x===west)beam(at(.51,d),at(.51,q),.026,.031,steel);
    }
    for(const d of [0,depth])beam(at(0,d),at(1,d),.121,.217,steel);
  }
  for(const [a,b] of [[left,fold],[fold,end]]){
    const p=(k,d,h=0)=>{const x=a+(b-a)*k;return v(x,d,eave(x)+h);};
    quad(p(0,0),p(1,0),p(1,depth),p(0,depth),membrane);
    quad(p(0,0,-.218),p(0,depth,-.218),p(1,depth,-.218),p(1,0,-.218),wall);
    for(const d of [.007,depth-.007]){
      beam(p(0,d,-.092),p(1,d,-.092),.357,.29,lead);
      beam(p(0,d,.064),p(1,d,.064),.072,.37,frame);
      beam(p(0,d,.112),p(1,d,.112),.039,.181,inox);
    }
    const n=Math.round((b-a)/1.494);
    for(let i=0;i<=n;i++){
      const k=i/n;
      beam(p(k,.241,.006),p(k,depth-.221,.006),.021,.032,steel);
      for(const d of [.43,depth-.364]){
        const u=p(k,d,.012);
        rod(u,u.add(Z.scale(.086)),.027,zinc,6);
      }
      if(i%2===0)beam(p(k,.052,-.326),p(k,depth-.084,-.326),.229,.152,frame);
    }
    quad(v(a,depth,soffit),p(0,depth),p(1,depth),v(b,depth,soffit),zinc);
    quad(v(a,depth-.11,floor),v(b,depth-.11,floor),p(1,depth-.11,-.149),p(0,depth-.11,-.149),wall);
  }
  for(const e of [left,end]){
    const u=e===left?low:west;
    const a=v(u,depth,soffit),b=v(e,depth,soffit),c=v(e,depth,eave(e));
    if(u===low)quad(a,v(u,depth,crease),c,b,zinc);
    else tri(a,b,c,zinc);
    beam(v(e,0,eave(e)),c,.214,.274,steel);
    beam(v(e,0,eave(e)+.086),v(e,depth,eave(e)+.086),.063,.319,frame);
  }
  for(const x of [2.46,23.127,25.889]){
    const a=v(x,3.979,eave(x));
    rod(a,a.add(Z.scale(.145)),.133,steel,8);
    rod(a.add(Z.scale(.129)),a.add(Z.scale(.197)),.196,white,8);
  }
}
function entryDoor(a,y){
  const w=2.311;
  B(a-.051,y-.059,.161,a+w+.064,y+.176,.201,steel);
  B(a-.1,y-.047,2.613,a+w+.064,y+.193,2.747,frame);
  for(let k=0;k<2;k++){
    const l=a+k*w/2,r=l+w/2;
    panel(l,r,y+.036,.218,2.658,clear);
    for(const u of [l+.046,r-.046])B(u-.048,y-.07,.216,u+.048,y+.099,2.653,frame);
    for(const z of [.208,.351,1.139,2.532])B(l,y-.067,z,r,y+.083,z+(z===.208?.16:.079),white);
    const x=k?l+.166:r-.166;
    for(const z of [.924,1.364])rod(v(x,y-.073,z),v(x,y-.158,z),.015,inox,7);
    rod(v(x,y-.162,.885),v(x,y-.162,1.431),.023,inox,8);
    B(l+.118,y+.087,.977,r-.123,y+.179,1.048,zinc);
    B(l+.339,y-.012,1.576,l+.717,y+.014,1.892,navy);
    inscription('VARSITY',l+.362,y-.024,1.696,.34,.061,chalk);
  }
}
function underHall(){
  B(0,.028,soffit,west,depth,floor-.132,lead);
  B(.059,.064,floor-.133,west-.041,depth,floor,cast);
  B(-.034,-.164,soffit-.079,west+.031,.38,soffit+.177,steel);
  B(-.016,-.175,soffit-.097,west+.049,.131,soffit-.035,aluminium);
  for(const x of [.638,4.761,10.139,15.656,21.606,27.671]){
    rod(v(x,.441,.081),v(x,.441,soffit-.129),.269,cast,19);
    rod(v(x,.441,soffit-.151),v(x,.441,soffit+.016),.318,concrete,17);
    rod(v(x,.441,.116),v(x,.441,.264),.32,base,16);
    B(x-.188,.059,soffit-.146,x+.18,depth,soffit+.031,panels);
    B(x-.076,.146,1.593,x+.068,.201,1.989,steel);
    B(x-.048,.137,1.673,x+.043,.183,1.868,tube);
  }
  B(-.017,2.517,.019,22.663,depth,.181,stone);
  B(.02,2.453,.181,22.616,2.576,.26,frame);
  B(.027,2.455,soffit-.282,22.618,2.674,soffit-.17,zinc);
  const xs=[.027,1.164,3.475,4.796,6.117,7.438,8.759,10.08,11.401,12.722,14.043,15.364,
    16.685,18.006,19.327,20.648,22.613];
  for(let i=0;i<xs.length-1;i++){
    const l=xs[i],r=xs[i+1],d=2.484;
    const door=i===1;
    if(door)entryDoor(l,d);
    for(const x of i?[r]:[l,r])B(x-.031,d-.067,.193,x+.031,d+.117,soffit,frame);
    panel(l+.032,r-.032,d+.052,door?2.693:.255,soffit-.228,clear);
    for(const z of door?[2.686]:[.688,2.271])B(l,d-.049,z,r,d+.101,z+.069,frame);
    if(i>5&&i<13)B(l+.028,d+.131,1.115,r-.029,d+.156,1.482,blind);
  }
  for(let i=0;i<64;i++){
    const x=i*.459;
    B(x,.153,soffit-.021,x+.033,depth,soffit+.019,zinc);
  }
  for(let j=0;j<6;j++){
    const x=2.453+j*4.411;
    B(x-.471,1.188,soffit-.071,x+.467,1.354,soffit-.02,tube);
    if(j%2===0)emitter(v(x,1.262,soffit-.117),6.515,17.53,0xffe6bc,3);
  }
  // Return the glazed vestibule to the side of the stair tower. The
  // outer column stands in front of the door line, in the open air.
  for(const [a,b] of [[2.486,3.806],[3.806,5.488]]){
    for(const [z,t] of [[.289,2.706],[2.706,4.235]]){
      quad(v(.048,b,z),v(.048,a,z),v(.048,a,t),v(.048,b,t),clear);
      B(-.026,a,z-.046,.131,b,z+.044,frame);
    }
  }
  for(const y of [2.491,3.806,5.477])B(-.044,y-.035,.19,.154,y+.037,soffit,frame);
  B(-.004,2.491,.062,.149,5.492,.321,base);
  B(0,2.486,4.189,.213,5.496,4.355,panels);
  // The west end of the recessed wall turns back towards the rear lane.
  B(22.603,2.491,.106,22.774,depth,soffit,base);
  B(2.17,depth-.175,.067,22.647,depth+.056,soffit,concrete);
  for(let i=0;i<5;i++){
    const x=6.533+i*2.989;
    B(x,4.79,.171,x+2.616,5.344,2.455,zinc);
    for(let k=0;k<6;k++){
      const l=x+k*.429;
      B(l+.026,4.752,.29,l+.412,4.81,2.364,navy);
      B(l+.047,4.735,1.181,l+.098,4.784,1.326,steel);
      for(let m=0;m<4;m++)B(l+.066,4.73,2.14+m*.041,l+.367,4.763,2.157+m*.041,chip);
    }
    B(x+.184,3.87,.482,x+2.379,4.22,.576,maple);
    for(const t of [.411,2.014])B(x+t,3.923,.162,x+t+.081,4.19,.5,lead);
  }
  B(.273,3.764,.18,3.274,4.385,1.039,navy);
  B(.194,3.661,1.025,3.321,4.493,1.132,white);
  B(.757,3.913,1.149,1.344,4.021,1.54,black);
  B(.948,4.007,1.13,1.044,4.089,1.336,zinc);
}

function platform(fine){
  // Recessed timber lifting platforms at the field end of the room.
  B(-1.202,-.981,0,1.202,.971,.047,mat);
  B(-.568,-.949,.042,.56,.932,.059,maple);
  for(const s of pair){
    const u=s*.49;
    B(u-.049,.251,.03,u+.051,.354,2.291,steel);
    B(u-.063,-.328,.052,u+.062,.831,.118,lead);
    B(u-.042,.719,.096,u+.043,.813,2.214,steel);
    beam(v(u,.763,1.981),v(u,.276,2.261),.067,.079,zinc);
    B(u-.084,.11,1.185,u+.081,.329,1.249,black);
    rod(v(s*.708,.165,1.292),v(s*.828,.165,1.292),.218,navy,fine?16:8);
    if(fine){
      for(let j=0;j<11;j++){
        const p=v(u,.245,.866+j*.073);
        rod(p,p.add(v(0,.031,0)),.013,black,5);
      }
      for(let j=0;j<3;j++){
        const h=.389+j*.384;
        rod(v(u,.734,h),v(u+.274*s,.734,h),.023,inox,7);
        rod(v(u+.051*s,.734,h),v(u+.162*s,.734,h),.156,mat,12);
      }
      for(const t of [.172,.726]){
        const p=v(u-.137,t,.097);
        rod(p,p.add(v(.273,0,0)),.015,zinc,6);
      }
    }
  }
  B(-.541,.233,2.234,.537,.342,2.337,steel);
  rod(v(-.993,.165,1.292),v(.993,.165,1.292),.027,inox,8);
  if(!fine)return;
  for(let i=-5;i<=5;i++)B(i*.098,-.929,.058,i*.098+.005,.91,.061,bronzeLine);
  for(const s of pair)rod(v(s*.857,.165,1.292),v(s*.904,.165,1.292),.055,zinc,9);
}
const bronzeLine=new M(0x6a503b,.249);
function athletics(){
  B(.768,.496,floor-.005,27.218,5.219,floor+.031,mat);
  B(.85,5.178,floor,25.731,5.298,9.714,wall);
  for(let j=0;j<7;j++){
    const x=1.019+j*3.449;
    B(x,5.143,5.088,x+3.404,5.218,6.463,navy);
    B(x+.021,5.122,6.403,x+3.389,5.164,6.458,silverBlue);
    B(x,.432,9.654,x+.115,5.187,9.732,frame);
    B(x+.528,2.997,9.656,x+2.837,3.117,9.733,tube);
    if(j<4)emitter(v(x+1.63,3.019,9.566),6.413,15.33,0xffead5,3);
  }
  for(const x of [1.354,5.506,9.887,15.645,21.723,26.419]){
    B(x-.1,4.96,floor,x+.118,5.214,9.963,steel);
    const z=eave(x)-.284;
    B(x-.141,.357,9.256,x+.144,5.213,9.606,chalk);
    beam(v(x,4.926,8.87),v(x,.341,z),.147,.144,white);
    if(x<12) {
      const end=v(x+1.942,.488,6.598);
      beam(v(x,.488,9.593),end,.073,.082,lead);
      beam(end,v(x,.488,4.839),.073,.082,lead);
      B(x-.047,.438,floor,x+.052,.537,9.439,aluminium);
      B(end.x-.079,.163,end.z-.105,end.x+.076,.567,end.z+.114,zinc);
    }
  }
  for(const t of [1.017,10.068]){
    B(t-.097,1.078,5.123,t+.072,4.712,5.311,zinc);
    B(t-.061,1.079,5.718,t+.067,4.687,5.804,zinc);
    for(const u of [1.198,2.713,4.48])B(t-.063,u-.066,floor,t+.049,u+.067,5.809,lead);
    for(let i=0;i<9;i++){
      const y=1.319+i*.361;
      for(const z of [5.438,5.925]){
        rod(v(t-.252,y,z),v(t+.235,y,z),.021,steel,6);
        for(const s of pair)rod(v(t+.105*s,y,z),v(t+.198*s,y,z),.093,black,9);
      }
    }
  }
}
export function fieldHall(){
  place(hall(0,0),along,()=>{
    underHall();upperMetal();ribbon();returns();athletics();
  });
  for(const u of [3.627,7.129,12.748,16.198,19.659,23.226])fit(platform,hall(u,2.71,floor+.034),angle,1,1,42);
  const a=hall(26.941,.19),b=hall(4.816,.19),c=hall(2.901,.19);
  fencing([653.246,433.219],[a.x,a.y],true);
  fencing([a.x,a.y],[b.x,b.y]);
  fencing([b.x,b.y],[c.x,c.y],true);
  // Open gate on the line of the recessed double doors.
}
const peak=11.822;
function glassFront(w,n,returnSide=false){
  const levels=[.413,2.581,5.657,8.77,11.121,peak-.127];
  const cuts=returnSide?[0,1.126,2.119,2.591,3.832,w]:[0,.977,1.458,2.661,3.854,4.948,5.446,6.662,w];
  B(0,0,.053,w,.186,.451,base);
  B(-.047,-.067,.407,w+.05,.104,.469,inox);
  B(-.041,-.034,peak-.218,w+.025,.211,peak-.036,silverBlue);
  for(let i=0;i<cuts.length-1;i++){
    const a=cuts[i],b=cuts[i+1],accent=returnSide?i===2:i===1||i===5;
    for(let k=0;k<levels.length-1;k++){
      const z=levels[k],h=levels[k+1];
      const spandrel=accent&&(returnSide||i===5||k>=3);
      panel(a,b,.056,z,h,spandrel?blueGlass:vision);
      if(spandrel)panel(a,b,.128,z,h,laminate);
      if(k===0&&!returnSide)panel(a,b,.212,z,z+.357,steel);
      B(a,-.02,z-.01,b,.156,z+.046,inox);
      B(a,-.031,z-.019,b,.085,z-.005,lead);
    }
  }
  for(const x of cuts){
    B(x-.029,-.051,.243,x+.029,.153,peak-.069,frame);
    B(x-.017,-.062,.443,x+.017,-.047,peak-.099,inox);
    for(const z of levels.slice(1,4))B(x-.052,.107,z-.117,x+.053,.284,z+.144,steel);
  }
  B(-.087,-.117,.204,.064,.14,peak-.041,aluminium);
  B(w-.053,-.092,.212,w+.066,.121,peak-.027,aluminium);
}
function switchback(z,d,s){
  const count=15,run=.299,h=2.603/count,x0=s>0?1.303:5.788;
  const p=(k,y)=>v(x0+s*run*k,d+y,z+h*k);
  for(let j=0;j<count;j++){
    const x=x0+s*j*run,top=z+(j+1)*h;
    B(x,d,top-.206,x+s*run,d+1.353,top,cast);
    B(x-.039*s,d+.014,top-.029,x+.041*s,d+1.342,top+.003,steel);
  }
  beam(p(0,.676).add(v(0,0,-.111)),p(15,.676).add(v(0,0,-.111)),.207,1.397,base);
  for(const y of [.052,1.308]){
    const a=p(0,y).add(v(0,0,1.113)),b=p(15,y).add(v(0,0,1.113));
    rod(a,b,.031,steel,7);
    for(let i=0;i<=5;i++){
      const t=p(3*i,y);
      rod(t,t.add(Z.scale(1.117)),.02,zinc,6);
      if(i<5){
        const r=p(3*i+3,y);
        quad(t.add(Z.scale(.203)),r.add(Z.scale(.203)),r.add(Z.scale(1.075)),t.add(Z.scale(1.075)),railGlass);
      }
    }
  }
  const t=x0+run*s*count;
  B(t,.43,z+2.42,t+s*1.24,3.83,z+2.604,concrete);
}
export function stairTower(){
  const nw=[681.18,444.22],ne=[687.26,448.13],se=[690.15,443.7];
  const d=Math.hypot(se[0]-ne[0],se[1]-ne[1]);
  facade(ne,nw,w=>{
    glassFront(w,8);
    B(.033,.091,.112,w-.04,d,.195,concrete);
    B(.036,d-.388,.098,w-.012,d,peak-.061,wall);
    B(.108,d-.416,.564,4.011,d-.367,11.361,slabPanel);
    for(const u of [1.27,2.51,3.664])B(u-.036,d-.461,.652,u+.041,d-.322,11.079,steel);
    B(.048,.19,peak-.302,w,d,peak-.137,liner);
    B(.017,.141,peak-.164,w,d,peak-.099,membrane);
    for(const x of [.053,w-.068])B(x-.083,-.059,peak-.212,x+.071,d+.018,peak+.039,frame);
    for(const y of [.019,d-.041])B(-.036,y-.064,peak-.153,w+.03,y+.066,peak+.063,inox);
    B(1.046,2.241,peak-.094,1.524,2.686,peak+.108,steel);
    for(let j=0;j<4;j++)switchback(.201+j*2.603,j%2?2.176:.599,j%2?-1:1);
    // The west return opens at grade to the ticketed vestibule.
    B(w-.19,.099,4.179,w,.924,peak-.136,steel);
    B(w-.16,.089,.09,w,.467,4.211,frame);
    for(const t of [2.273,5.561,8.928]){
      B(6.818,1.144,t,6.906,1.279,t+1.475,tube);
      rod(v(6.871,1.211,t+1.463),v(6.871,1.211,peak-.179),.016,steel,6);
    }
    for(const z of [2.81,7.923])emitter(v(5.789,1.008,z),5.134,13.23,0xffe7bc,3);
  });
  facade(se,ne,w=>glassFront(w,5,true));
  fencing([681.319,444.623],[686.93,448.375]);
  fencing([686.93,448.375],[688.729,448.114]);
}
const slabPanel=new M(0x686e77,.438),liner=new M(0xbebbb7,.327);
