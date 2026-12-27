// Bloor south at the street corner. See docs/bloor-coyote.md. The two
// halves of the salmon / grey cross gable are set out at the party wall.
// Keep the mechanical roof behind the steep street apron.
import {M,B,Y,Z,v,place,rod,tri,quad,panel,glazing,zinc,ash,lead,oak,cream,pair} from '../bloor/detail.js';
const black=new M(0x252328,.427),slate=new M(0x454449,.0214),lip=new M(0x686068,.417);
const red=new M(0xa4534a,.0218),tile=new M(0xc47159,.0218),tile2=new M(0xbd6857,.0218);
const grey=new M(0xb4aba3,.0214),iron=new M(0x4d4748,.428),linen=new M(0xdad2c3,.0219);
const glass=glazing(-7),room=new M(0x524943,.37915),shade=new M(0x726f68,.37917);
function light(a,b,y,z,h,c,kind){
  const w=b-a;
  for(const x of [a,b])B(x-.041,y-.023,z-.036,x+.041,y+.187,h+.03,c);
  for(const k of [z,h])B(a-.049,y-.039,k-.044,b+.049,y+.191,k+.044,c);
  panel(a,b,y+.113,z,h,glass);
  B(a-.118,y-.113,z-.109,b+.118,y+.231,z-.043,c);
  if(kind==='triple'){
    for(const x of [a+w*.194,b-w*.194])B(x-.036,y+.018,z,x+.036,y+.132,h,c);
  }
  if(kind==='pair')B(a+w*.5-.027,y+.013,z,a+w*.5+.027,y+.127,h,c);
  if(kind==='high'||kind==='triple'||kind==='sash'){
    const q=h-(h-z)*(kind==='sash'?.445:.214);
    B(a,y+.016,q-.034,b,y+.139,q+.034,c);
  }
}
// A separate lintel, deep reveals and folded cloth behind each opening.
// The short corner return uses a shallower light well than the front.
function window(a,b,y,z,h,m,c,kind,d=1.32){
  light(a,b,y,z,h,c,kind);
  for(const x of [a,b])B(x-.022,y+.166,z,x+.022,y+d,h,m);
  for(const u of [z,h])B(a,y+.15,u-.018,b,y+d,u+.018,ash);
  panel(a,b,y+d,z,h,kind==='pair'?room:shade);
  for(const s of pair){
    const edge=s<0?a:b;
    for(let j=0;j<(kind==='triple'?7:3);j++){
      const x=edge-s*(j+.5)*.056;
      B(x-.032,y+.419-(j%2)*.036,z+.05,x+.032,y+.464,h-.008,j%2?grey:linen);
    }
  }
  if(kind==='triple'||kind==='high'){
    B(a+.068,y+d-.47,z+.318,b-.083,y+d-.039,z+.386,oak);
    for(let i=0;i<3;i++)
      B(a+.163+i*.104,y+d-.396,z+.39,a+.241+i*.104,y+d-.203,z+.644+.067*i,[red,lead,cream][i]);
  }
}
function compressor(x,y,z){
  B(x-.351,y-.358,z,x+.351,y+.063,z+.425,ash);
  B(x-.329,y-.382,z+.046,x+.316,y-.341,z+.39,iron);
  for(let i=0;i<8;i++)B(x-.292,y-.41,z+.058+i*.041,x+.285,y-.375,z+.075+i*.041,zinc);
  for(const s of pair){
    const u=x+.235*s;
    rod(v(u,y-.01,z-.29),v(u,y-.34,z-.01),.018,iron,5);
    B(u-.027,y-.393,z-.039,u+.027,y+.037,z,iron);
  }
}
function bay(a,b,z,h,c,m,ac){
  const l=a+.292,r=b-.292,d=-.524,k=z+(ac?.56:.174);
  B(l-.06,d-.054,z,r+.06,.072,k,c);
  B(l-.137,d-.101,k-.091,r+.137,.076,k,iron);
  B(l-.143,d-.137,h,r+.143,.144,h+.131,c);
  for(const [u,t] of [[a,l],[b,r]]){
    quad(v(u,0,z),v(t,d,z),v(t,d,k),v(u,0,k),c);
    quad(v(u,0,k),v(t,d,k),v(t,d,h),v(u,0,h),glass);
    tri(v(u,0,k),v(t,d,k),v(t,0,k),iron);
    tri(v(u,0,h),v(t,d,h),v(t,0,h),iron);
    for(const v1 of [z,k,h,h+.105])rod(v(u,0,v1),v(t,d,v1),.048,c,5);
    for(const [x,y] of [[u,0],[t,d]])B(x-.06,y-.068,z,x+.06,y+.063,h+.09,c);
  }
  light(l,r,d,k,h,c,'sash');
  B(l,d-.061,k+(h-k)*.555-.042,r,d+.112,k+(h-k)*.555+.041,c);
  panel(a,b,1.01,k,h,room);
  for(const x of [a,b])B(x-.036,.003,k,x+.036,1.015,h,m);
  B(a,0,h,b,1.018,h+.034,iron);
  B(a,0,k-.034,b,1.016,k,ash);
  B(l+.023,-.238,k+(h-k)*.62,r-.021,-.208,h,linen);
  if(ac){
    for(let i=0;i<8;i++)B(l+.046+i*.124,d-.071,z+.076,l+.061+i*.124,d-.035,k-.084,tile);
    for(const x of [l+.059,r-.059])rod(v(x,0,z-.195),v(x,d,z),.04,iron,6);
    compressor((l+r)*.5,d-.019,k+.065);
  }
}
export function coyoteSide(d,h,m){
  // Local tangent in masonry.side() runs from rear to Bloor.
  let a=0;
  for(const [dist,w,z,k] of [[24.35,.91,4.71,'sash'],[20.18,1.25,4.51,'high'],[16.4,1,4.41,'sash'],
    [12.42,1.83,4.14,'bay'],[7.681,.896,4.47,'high'],[1.976,1.536,4.12,'bay']]){
    const l=d-dist-w/2,r=l+w;
    panel(a,l,0,3.83,h,m);
    panel(l,r,0,3.83,z,m);
    panel(l,r,0,6.399,h,m);
    if(k==='bay')bay(l,r,z,6.399,black,m,false);
    else window(l,r,0,z,6.399,m,black,k);
    a=r;
  }
  panel(a,d,0,3.83,h,m);
  B(d-12.88,-.203,h-.155,d+.195,.235,h,black);
  B(d-12.92,-.252,h-.069,d+.233,.282,h-.014,lead);
  B(d-12.87,-.171,h-.228,d+.127,.167,h-.179,iron);
}
function scallop(x,y,z,s,c){
  const p=v(x-.098*s,y,z),q=v(x+.098*s,y,z);
  const u=v(x-.098*s,y-.016,z-.095*s),t=v(x+.098*s,y-.016,z-.095*s);
  quad(p,q,t,u,c);
  tri(u,t,v(x,y-.019,z-.165*s),c);
}
function pike(x,y,r,h){
  const g=h+2.095*r,top=v(x,y,g+1.136*r);
  // Square turret with two exposed cheeks and slate courses.
  const points=[[-1,-1],[1,-1],[1,1],[-1,1]];
  for(let i=0;i<4;i++){
    const [u,t]=points[i],[a,b]=points[(i+1)%4];
    const p=v(x+u*r,y+t*r,h),dir=v((a-u)/2,(b-t)/2);
    place(p,dir,()=>{
      const H=g-h,s=.603*r,l=r-s*.667,k=r+s*.667;
      panel(0,l,0,0,H,slate);panel(k,2*r,0,0,H,slate);
      panel(l,k,0,0,.582*r,slate);panel(l,k,0,1.723*r,H,slate);
      const exposed=i===3||(i===0&&y<2);
      if(exposed)window(l,k,0,.582*r,1.723*r,slate,black,'fixed',.648);
      else panel(l,k,0,.582*r,1.723*r,slate);
      if(exposed)for(let j=1;j<=12;j++){
        const z=j*.164*r;
        for(let t=0;t<9;t++){
          const x=(.113+.207*t+(j%2)*.101)*r;
          if(z>.523*r&&z<1.948*r&&x>l-.163*r&&x<k+.163*r)continue;
          scallop(x,-.006,z,r,(t+j)%4?slate:iron);
        }
      }
    });
    const base=v(x+u*(r+.117),y+t*(r+.117),g);
    tri(base,v(x+a*(r+.117),y+b*(r+.117),g),top,lead);
    rod(base,top,.022,black,5);
  }
  for(const k of [g-.12,g-.035])B(x-r-.123,y-r-.118,k,x+r+.123,y+r+.117,k+.048,black);
  rod(top,top.add(Z.scale(.276)),.029,black,7);
  for(const k of [.047,.203])rod(top.add(Z.scale(k)),top.add(Z.scale(k+.074)),.081,black,7,.063);
}
// The edge can run either way. Wind the tiles upwards, the soffit down
// and the bargeboard towards Bloor. A single roof skin lets sky show
// through between the projecting trim and the recessed gable.
function slope(p,q,back,gauge,m,c){
  const [l,r]=p.x<q.x?[p,q]:[q,p],shift=Y.scale(back-l.y),down=Z.scale(-gauge);
  const a=l.add(shift),b=r.add(shift),u=l.add(down),t=r.add(down);
  quad(l,r,b,a,m);
  quad(u,u.add(shift),t.add(shift),t,lead);
  quad(u,t,r,l,c);
  quad(a,b,t.add(shift),u.add(shift),c);
  const f=p.add(shift),k=p.add(down);
  if(p.x<q.x)quad(p,f,k.add(shift),k,lead);
  else quad(p,k,k.add(shift),f,lead);
}
function pitched(a,b,y,back,z,g,m,c){
  const mid=(a+b)*.5;
  for(const u of [a,b]){
    const p=v(u,y,z),q=v(mid,y,g),shift=Y.scale(back-y);
    slope(p,q,back,.134,m,c);
    rod(p,q,.044,c,5);
    rod(p.add(Z.scale(-.134)),q.add(Z.scale(-.134)),.032,c,5);
    rod(p,p.add(shift),.044,c,5);
  }
  rod(v(mid,y,g),v(mid,back,g),.054,lip,5);
}
function frontDormer(h){
  const a=3.079,b=4.946,y=-.122,g=h+1.712;
  for(const x of [a,b])B(x-.04,y,h,x+.04,1.555,g,slate);
  panel(a,b,y,h,h+.398,slate);
  panel(a,a+.508,y,h+.398,g,slate);panel(b-.508,b,y,h+.398,g,slate);
  panel(a+.508,b-.508,y,h+1.519,g,slate);
  window(a+.508,b-.508,y,h+.398,h+1.519,slate,black,'fixed',.708);
  panel(a,b,y,g,g+.164,slate);
  tri(v(a,y,g+.164),v(b,y,g+.164),v((a+b)/2,y,g+1.119),slate);
  pitched(a-.205,b+.205,y-.26,2.433,g-.021,g+1.153,slate,black);
  tri(v(b,2.432,g),v(a,2.432,g),v((a+b)/2,2.432,g+1.134),slate);
}
function corner(w,z,h,m){
  for(const [a,b]of [[0,.599],[1.638,3.056],[4.871,w]])panel(a,b,0,z,h,m);
  for(const [l,r]of [[.599,1.638],[3.056,4.871]]){
    panel(l,r,0,z,4.16,m);
    panel(l,r,0,6.638,h,m);
    window(l,r,0,4.16,6.638,m,black,l<1?'high':'triple',1.074);
    B(l-.071,-.105,4.021,r+.071,.18,4.103,ash);
  }
  for(let j=0;j<11;j++)B(w*j/11,-.042,6.685,w*(j+1)/11-.012,.037,6.985,j%3===0?grey:cream);
  B(-.16,-.175,h-.225,w,.177,h-.132,lead);
  B(-.204,-.204,h-.136,w,.185,h,black);
  B(-.224,-.237,h-.075,w,.231,h-.019,iron);
  rod(v(w-.138,-.073,z),v(w-.138,-.073,h-.139),.058,black,7);
  for(const k of [4.109,5.558,7.108])B(w-.237,-.149,k,w-.055,.023,k+.05,iron);
  // Return mansard, ending before the first surveyed roof fittings.
  const end=12.86;
  quad(v(-.164,-.167,h),v(1.98,1.86,h+2.038),v(1.98,end,h+2.038),v(-.164,end,h),slate);
  quad(v(-.164,-.167,h),v(w,-.167,h),v(w,1.86,h+2.038),v(1.98,1.86,h+2.038),slate);
  B(1.978,1.857,h+1.994,w,end,h+2.038,slate);
  B(w-.076,1.86,h,w,end,h+2.021,m);
  tri(v(1.98,end,h),v(-.164,end,h),v(1.98,end,h+2.038),slate);
  quad(v(w-.077,end,h),v(1.98,end,h),v(1.98,end,h+2.023),v(w-.077,end,h+2.023),slate);
  B(1.986,1.861,h+2.038,2.081,end,h+2.077,iron);
  B(1.986,end-.123,h+2.038,w,end+.015,h+2.093,iron);
  for(let j=0;j<3;j++)B(2.917+j*.971,2.703,h+2.038,2.937+j*.971,end-.136,h+2.049,lip);
  for(const [y,r]of [[.93,1.024],[5.088,.807],[9.564,.755]])pike(r-.104,y,r,h);
  frontDormer(h);
}
// Fish-scale cladding on the painted half of the projecting gable.
// Short courses stop at the window reveals or at the sloping verge.
function scales(a,b,y,z,h,l,r){
  for(let i=0;i<18;i++){
    const low=z+.163*i,high=low+.156;
    if(low>h)break;
    for(let j=0;j<14;j++){
      const x=a+j*.213+(i%2)*.106;
      if(x<a+.101||x+.105>b||high>h-(b-x+.1)*.839)continue;
      if(high>z+.23&&low<z+1.36&&x>l-.188&&x<r+.178)continue;
      scallop(x,y,high,1,(i+j)%3?tile:tile2);
    }
  }
}
function halfGable(w,h,left){
  // Both coordinates meet at -301.86. Front datum steps by 5 cm.
  const ridge=left?w+.006:-.006,outer=ridge+(left?-2.474:2.474);
  const a=Math.min(outer,ridge),b=Math.max(outer,ridge);
  const y=left?-.624:-.574,wall=left?tile:grey,trim=left?red:linen;
  const l=left?b-1.473:a+.355,r=l+1.118;
  const roof=x=>h+2.536-Math.abs(ridge-x)*(2.187/2.742);
  for(const [u,t,base]of [[a,l,h-.319],[l,r,h+1.27],[r,b,h-.319]])
    quad(v(u,y,base),v(t,y,base),v(t,y,roof(t)),v(u,y,roof(u)),wall);
  panel(l,r,y,h-.319,h+.211,wall);
  window(l,r,y,h+.211,h+1.27,wall,trim,'pair',.936);
  const lipZ=h+.371,ridgeZ=h+2.558;
  const edge=outer+(left?-.268:.268),p=v(edge,y-.276,lipZ),q=v(ridge,y-.276,ridgeZ);
  const back=v(ridge,2.618,ridgeZ);
  slope(p,q,2.618,.113,slate,trim);
  rod(p,q,.049,iron,5);
  rod(p.sub(Z.scale(.113)),q.sub(Z.scale(.113)),.036,trim,5);
  if(left)rod(q,back,.045,iron,6);
  const tip=h+2.376;
  B(a,y-.077,h-.303,b,.041,h-.203,trim);
  const cap=roof(outer);
  quad(v(outer,y,h-.303),v(outer,.51,h-.303),v(outer,.51,cap),v(outer,y,cap),wall);
  tri(v(ridge,2.616,h+2.034),v(ridge,2.616,ridgeZ),v(ridge+(left?-.685:.685),2.616,h+2.034),slate);
  if(left){
    scales(a,b,y-.008,h-.026,ridgeZ-.052,l,r);
    compressor(.5*(l+r),y-.043,h+.301);
    for(const x of [a+.112,b-.083])B(x-.04,y-.057,h-.293,x+.04,y+.061,h+.368,red);
  }else{
    for(let i=0;i<4;i++)panel(a,b,y-.008,h-.195+i*.098,h-.186+i*.098,ash);
    B(.029,y-.031,h-.308,.104,y+.082,tip,linen);
  }
}
function pairHouse(w,z,h,m,left){
  const c=left?red:iron;
  const windows=left?[[.613,1.598,5.894,6.927],[2.516,4.264,4.167,6.991]]:
    [[.527,2.174,4.142,6.596],[2.938,4.512,4.142,6.596]];
  let x=0;
  for(const [a,b,sill,head]of windows){
    panel(x,a,0,z,h,m);
    panel(a,b,0,z,sill,m);panel(a,b,0,head,h,m);
    if(left&&a>2)bay(a,b,sill,head,c,m,true);
    else{
      window(a,b,0,sill,head,m,c,left?'pair':'fixed');
      B(a-.114,-.081,head+.043,b+.114,.054,head+.172,left?red:grey);
      if(!left){
        for(const u of [a-.084,b+.084])B(u-.027,-.098,sill,u+.027,.004,head+.155,grey);
        B(a+.097,.354,head-.231,b-.079,.379,head,linen);
        for(let j=0;j<5;j++)panel(a+.137,b-.111,.341,head-.201+.034*j,head-.191+.034*j,grey);
      }
    }
    x=b;
  }
  panel(x,w,0,z,h,m);
  B(0,-.144,z,w,.109,z+.093,lead);
  B(0,-.135,h-.179,w,.168,h,iron);
  B(0,-.17,h-.085,w,.152,h-.017,left?red:grey);
  if(left){
    for(const k of [4.103,5.794,6.917])B(.017,-.133,k,.223,.039,k+.052,iron);
    rod(v(.133,-.07,z),v(.133,-.07,h),.048,iron,6);
    rod(v(.136,-.088,4.16),v(2.715,-.088,4.16),.026,lead,6);
    for(let j=0;j<7;j++)B(.697+j*.35,-.018,5.196,.842+j*.35,.016,5.287,red);
  }
  const q=left?0:.05,p=-.167+q,r=1.86+q,k=10.216+q,hh=h+2.038;
  quad(v(0,p,h),v(w,p,h),v(w,r,hh),v(0,r,hh),slate);
  for(let j=1;j<12;j++){
    const y=p+(r-p)*j/12-.009,t=h+(hh-h)*j/12;
    quad(v(0,y,t),v(w,y,t),v(w,y+.016,t+.016),v(0,y+.016,t+.016),lip);
  }
  B(0,r,hh-.074,w,k,hh,slate);
  panel(.057,w-.057,k,h,hh-.074,slate);
  B(0,k-.102,hh,w,k+.024,hh+.052,iron);
  for(let i=1;i<6;i++)B(.065,3.45+i*.958,hh,w-.065,3.468+i*.958,hh+.012,lip);
  B(w-.101,r+.014,hh,w,k-.126,hh+.044,iron);
  for(const t of [.028,w-.028]){
    B(t-.028,r,h,t+.028,k,hh-.074,m);
    tri(v(t,p,h),v(t,r,h),v(t,r,hh),slate);
  }
  if(left){
    B(.736,2.919,hh-.091,1.379,3.593,hh+.903,m);
    B(.692,2.865,hh+.813,1.444,3.619,hh+.933,iron);
    B(.814,2.991,hh+.926,1.276,3.462,hh+1.023,lead);
  }
  halfGable(w,h,left);
}
export function coyoteUpper(no,w,z,h,m){
  if(no===511)corner(w,z,h,m);
  else pairHouse(w,z,h,m,no===513);
}
