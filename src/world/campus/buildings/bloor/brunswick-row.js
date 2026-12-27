// Three pairs at Brunswick 324–334. Photo and survey keys in bloor-side20.md.
// Wall frames use +X to the north, +Y west. Sloping lot lines and the
// staggered west returns use their original municipal perimeter frames.
import {M,B,v,X,Y,pair,place,span,rod,quad,tri,plate,perimeter,panel,arch,
  glazing,ash,zinc,lead,stone,brass,lamp} from '../charles/parts.js';
import {typeLine} from '../bloor-annex/shop-type.js';

const red=new M(0x954936,.0215), burnt=new M(0x78352a,.0215), band=new M(0xb36145,.0215),
  white=new M(0xdbd8d0,.0215), blush=new M(0xc19182,.0218), claret=new M(0x88372c,.0218),
  plaster=new M(0xe4e2d9,.0214), chalk=new M(0xeae3d5,.0218), linen=new M(0xbcb3a5,.0219),
  cream=new M(0xc6ae93,.0218), brown=new M(0x5a4338,.0218), oak=new M(0x876450,.0218),
  ebony=new M(0x393436,.0218), green=new M(0x416059,.0218), graphite=new M(0x484747,.0213),
  charcoal=new M(0x575659,.0213), moss=new M(0x5b6450,.0213), slate=new M(0x545853,.0213),
  cast=new M(0x34373b,.441), glass=glazing(-6), high=glazing(-7), turf=new M(0x788747,.0214),
  dirt=new M(0x574438,.0214), earth=new M(0x705343,.0213), path=new M(0xb9afa1,.0214);
const buff=new M(0xba9d7b,.0216), russet=new M(0x964533,.0215), rust=new M(0x9f523f,.0215),
  relief=new M(0x86432f,.0215), putty=new M(0xae9a7d,.0218), cherry=new M(0x6f3428,.0218);
const rooms=[0x654b3b,0x58493e,0x464748,0x503937,0x715745,0x524741].map((c,j)=>new M(c,.37913+j*.00009));
const leaves=[0x466733,0x38592c,0x48602c,0x586e32,0x576c2c,0x3b592e].map(c=>new M(c,.0212));

// The doors sit behind open archways. All heads are complete holes through
// the wall, including the semi-circular lights in the Flemish gable.
// A pair of concentric arcs marks the trimmed edge of each arched
// opening. Exposed voussoirs change direction around the full reveal.
function brickArch(x,s,r,frame){
  const point=(u,h,y)=>v(x+h*Math.cos(u),y,s+h*Math.sin(u));
  const count=r>.7?28:20;
  for(let i=0;i<count;i++){
    const a=Math.PI*i/count,b=Math.PI*(i+.943)/count;
    const c=i%5===0?relief:i%2?rust:russet;
    const k=r+.21,depth=-.088-.004*(i%3);
    const p=point(a,r+.012,depth),q=point(a,k,depth),u=point(b,k,depth),w=point(b,r+.012,depth);
    quad(p,q,u,w,c);
    quad(w,p,point(a,r+.012,.002),point(b,r+.012,.002),burnt);
    quad(q,point(a,k,.012),point(b,k,.012),u,relief);
    quad(point(a,k+.011,-.067),point(a,k+.045,-.067),point(b,k+.045,-.067),point(b,k+.011,-.067),burnt);
    // The joinery runs around the arched head, recessed within the brick.
    const end=(i+1)*Math.PI/count;
    quad(point(a,r-.061,.074),point(a,r+.004,.074),point(end,r+.004,.074),point(end,r-.061,.074),frame);
    quad(point(a,r-.061,.073),point(end,r-.061,.073),point(end,r-.061,.131),point(a,r-.061,.131),frame);
  }
  for(const j of pair){
    const u=x+j*(r+.094);
    B(u-.14,-.111,s-.118,u+.14,.072,s-.015,relief);
    B(u-.165,-.136,s-.024,u+.165,.033,s+.014,rust);
  }
  B(x-.055,-.139,s+r-.048,x+.055,.027,s+r+.308,band);
  B(x-.074,-.146,s+r+.268,x+.074,.011,s+r+.31,buff);
}
function opening(x,width,z,t,kind,m,frame,top){
  const a=x-width/2,b=x+width/2,door=kind==='door'||kind==='portal';
  const curved=kind==='arch'||kind==='portal',r=width/2,s=curved?t-r:t;
  const d=door?.43:.127,back=door?.63:.764;
  const n=Math.round(350+x*13+t*29)%6;
  panel(a,b,back,z,t,rooms[n]);
  B(a-.026,0,z,a+.022,back,t,m);B(b-.022,0,z,b+.026,back,t,m);
  B(a-.061,-.133,z-.093,b+.061,back,z,door?stone:frame);
  B(a,0,t,b,back,t+.025,m);
  if(curved){
    const p=(i,y)=>v(x+r*Math.cos(i*Math.PI/16),y,s+r*Math.sin(i*Math.PI/16));
    for(let i=0;i<16;i++){
      quad(p(i+1,0),p(i,0),v(p(i,0).x,0,top),v(p(i+1,0).x,0,top),m);
      quad(p(i,0),p(i+1,0),p(i+1,d),p(i,d),m);
      tri(v(x,d,s),p(i,d),p(i+1,d),door?ebony:high);
    }
    arch(x,0,s,r,.16,.068,m,16);
    if(m===red)brickArch(x,s,r,frame);
  }else{
    panel(a,b,0,t,top,m);
    B(a-.087,-.069,t,b+.087,.038,t+.147,m===red?band:frame);
  }
  for(const j of [a,b])B(j-.046,d-.076,z,j+.046,d+.03,s,frame);
  B(a,d-.077,s-.067,b,d+.028,s+.008,frame);
  if(door){
    const h=Math.min(z+2.099,s-.081),u=x-.474,w=x+.474;
    panel(a,b,d+.067,z,s,ebony);
    B(u,d+.006,z,w,d+.074,h,frame);
    for(const j of [u,w])B(j-.052,d-.035,z,j+.052,d+.048,h+.041,m===red?cream:chalk);
    for(const j of pair){
      const c=x+j*.192;
      for(const [l,o]of [[z+.113,z+.68],[z+.772,h-.131]]){
        B(c-.162,d-.018,l,c+.162,d+.022,o,oak);
        B(c-.137,d-.027,l+.036,c+.137,d+.01,o-.039,frame);
      }
    }
    if(s-h>.111)panel(u,w,d+.022,h,s-.058,glass);
    B(x+.327,d-.031,z+.874,x+.401,d+.026,z+1.06,brass);
    rod(v(x+.361,d-.014,z+.947),v(x+.361,d-.099,z+.947),.037,brass,7);
    rod(v(x-.562,-.115,z+1.685),v(x-.562,-.115,z+1.887),.079,lamp,8,.11);
    B(x-.702,-.238,z+1.876,x-.417,.017,z+1.932,cast);
    return;
  }
  panel(a,b,d,z,s,z<4?glass:high);
  const count=kind==='triple'?3:kind==='pair'?2:1;
  for(let i=1;i<count;i++){
    const u=a+i*width/count;
    B(u-.029,d-.083,z,u+.029,d+.024,s,frame);
  }
  const split=kind==='triple'?.777:n===0?.481:.566;
  B(a,d-.072,z+(s-z)*split-.021,b,d+.028,z+(s-z)*split+.024,frame);
  if(n===2||n===5){
    for(let j=0;j<(n===5?4:9);j++)B(a+.04,d+.079,s-.085-j*.077,b-.04,d+.121,s-.015-j*.077,linen);
  }else{
    for(const side of pair)for(let j=0;j<4;j++){
      const u=x+side*(width*.5-.076-j*.037);
      B(u-.022,d+.079+(j%2)*.02,z+.082,u+.022,d+.165,s-.033,n?linen:cream);
    }
  }
  if(z<4){
    B(a+.075,d+.162,z+.045,b-.075,d+.48,z+.093,brown);
    for(let j=0;j<3;j++)B(a+.16+j*.092,d+.194,z+.09,a+.241+j*.092,d+.329,z+.237+.05*(j%2),[green,oak,cream][j]);
    if(width>1.28)rod(v(b-.28,d+.284,z+.117),v(b-.28,d+.284,z+.339),.105,earth,7,.136);
  }
}
// Section of an elevation between two horizontal courses.
function wall(a,b,z,t,m,schedule){
  let u=a;
  for(const [x,w,l,h,k,trim] of schedule){
    const j=x-w*.5;
    panel(u,j,0,z,t,m);panel(j,j+w,0,z,l,m);
    opening(x,w,l,h,k,m,trim,t);
    u=j+w;
  }
  panel(u,b,0,z,t,m);
}
function cornice(a,b,z,m,count,y=0){
  B(a,y-.105,z-.173,b,y+.116,z-.075,m);
  B(a-.042,y-.183,z-.075,b+.042,y+.123,z+.031,m);
  B(a-.083,y-.223,z+.023,b+.083,y+.137,z+.066,lead);
  for(let i=0;i<count;i++){
    const x=a+(i+.5)*(b-a)/count;
    B(x-.044,y-.124,z-.271,x+.044,y+.052,z-.143,m);
  }
}
function pipe(x,m,z,y=-.112){
  rod(v(x,y,.325),v(x,y,z-.25),.053,m,7);
  rod(v(x,y,z-.266),v(x,y-.098,z+.018),.052,m,7);
  rod(v(x,y,.337),v(x,y-.236,.183),.052,m,7);
  for(const h of [.834,3.12,5.621])B(x-.081,y-.061,h,x+.082,.027,h+.042,zinc);
}
function flue(x,y,z,w=.516){
  B(x-w/2,y-.307,6.04,x+w/2,y+.307,z,red);
  for(const h of [z-.423,z-.23,z-.145])B(x-w/2-.061,y-.359,h,x+w/2+.061,y+.359,h+.088,burnt);
  B(x-w/2-.083,y-.401,z-.075,x+w/2+.083,y+.401,z+.028,stone);
  for(const j of pair){
    rod(v(x,y+j*.159,z),v(x,y+j*.159,z+.184),.102,band,8);
    rod(v(x,y+j*.159,z+.181),v(x,y+j*.159,z+.198),.081,cast,8);
  }
}
function hip(a,b,y,d,z,h,inset,finish,notch){
  const p=v(a,y,z),q=v(b,y,z),r=v(b,d,z),s=v(a,d,z);
  const l=v(a+inset,(d+y)*.5,h),u=v(b-inset,(d+y)*.5,h);
  if(notch){
    // No belt of roof slate across the two projecting brick bays.
    const [i,j]=notch;
    const f=(.134-y)/(l.y-y),t=z+(h-z)*f;
    const m=v(i,y,z),n=v(j,y,z),r1=v(i,.134,t),r2=v(j,.134,t);
    const p1=p.add(l.sub(p).scale(f)),q1=q.add(u.sub(q).scale(f));
    quad(p,m,r1,p1,finish);quad(n,q,q1,r2,finish);
    quad(p1,q1,u,l,finish);
    for(const [x1,x2]of [[a,i],[j,b]]){
      B(x1,y,z-.197,x2,.135,z-.004,finish);
      B(x1,y-.052,z-.154,x2,y+.037,z-.092,lead);
      const count=Math.round((x2-x1)/.376);
      for(let k=0;k<count;k++){
        const x=x1+(k+.5)*(x2-x1)/count;
        B(x-.043,y+.023,z-.276,x+.043,y+.383,z-.175,putty);
      }
    }
    B(a,.132,z-.197,b,d,z-.004,finish);
  }else{
    quad(p,q,u,l,finish);
    B(a,y,z-.197,b,d,z-.004,finish);
  }
  quad(r,s,l,u,finish);
  tri(q,r,u,finish);tri(s,p,l,finish);
  for(const [i,j] of [[p,l],[q,u],[r,u],[s,l],[l,u]])rod(i,j,.059,lead,6);
}
function gable(x,w,y,d,z,t,m,trim,win){
  const l=x-w*.5,r=x+w*.5;
  const p=v(l,y,z),q=v(r,y,z),s=v(x,y,t);
  for(const j of pair){
    const a=j<0?p:q,b=a.add(Y.scale(d)),c=s.add(Y.scale(d));
    if(j<0)quad(a,s,c,b,graphite);else quad(s,a,b,c,graphite);
    rod(a,s,.116,trim,4);
    rod(a.add(v(j*.083,-.067,.078)),s.add(v(0,-.067,.103)),.046,lead,4);
  }
  tri(q.add(Y.scale(d)),p.add(Y.scale(d)),s.add(Y.scale(d)),m);
  // Split the triangle at the window head so the wall never covers a pane.
  const head=win[0][3]+.194,dx=w*.5*(t-head)/(t-z);
  tri(p,v(x-dx,y,z),v(x-dx,y,head),m);tri(q,v(x+dx,y,head),v(x+dx,y,z),m);
  tri(v(x-dx,y,head),v(x+dx,y,head),s,m);
  place(v(0,y),X,()=>wall(x-dx,x+dx,z,head,m,win));
  cornice(l+.064,r-.064,z,trim,Math.ceil(w/.43),y);
  rod(s,s.add(Y.scale(d)),.061,lead,6);
}
function dormer(x,y,z,trim){
  B(x-.61,y+.027,z,x+.61,y+2.14,z+1.282,trim);
  place(v(0,y-.704),X,()=>wall(x-.608,x+.608,z,z+1.29,trim,[[x,.746,z+.072,z+1.094,'single',trim]]));
  for(const i of pair)B(x+i*.629-.044,y-.703,z,x+i*.629+.044,y+1.994,z+1.314,trim);
  B(x-.788,y-.823,z+1.277,x+.788,y+2.009,z+1.416,graphite);
  B(x-.824,y-.879,z+1.374,x+.824,y+2.012,z+1.476,lead);
  B(x-.789,y-.866,z+1.329,x+.789,y-.777,z+1.366,trim);
  B(x-.441,y-.806,z+.057,x+.441,y-.662,z+.102,putty);
  for(const j of pair){
    const c=x+.471*j;
    B(c-.034,y-.758,z+.041,c+.034,y-.671,z+1.177,trim===cream?putty:cherry);
    B(c-.082,y-.813,z+1.154,c+.082,y-.65,z+1.302,trim);
    for(let i=0;i<7;i++){
      const u=x+.684*j;
      B(u-.016,y-.618,z+.113+i*.144,u+.016,y+1.82,z+.146+i*.144,trim);
    }
  }
  for(let j=0;j<4;j++)B(x-.414,y-.827,z+1.109+j*.046,x+.414,y-.699,z+1.135+j*.046,trim);
}
function steps(x,w,y,height,m,n=5){
  for(let j=0;j<n;j++){
    const u=y-(n-j)*.297,h=.164+(height-.164)*(j+1)/n;
    B(x-w*.5,u,.078,x+w*.5,u+.307,h,m);
    B(x-w*.5-.028,u-.036,h-.04,x+w*.5+.028,u+.299,h+.014,m===oak?brown:stone);
  }
}
function rail(a,b,y,z,m){
  B(a,y-.049,z+.79,b,y+.049,z+.87,m);
  B(a,y-.041,z+.073,b,y+.041,z+.141,m);
  const n=Math.round((b-a)/.132);
  for(let j=0;j<=n;j++){
    const x=a+j*(b-a)/n;
    B(x-.024,y-.022,z+.113,x+.024,y+.022,z+.82,m);
  }
}
function verandah(a,b,y,z,h,posts,gap,balcony,second){
  const trim=chalk;
  B(a,y,.071,b,.017,z-.064,plaster);
  B(a-.035,y-.047,z-.081,b+.035,.048,z,cream);
  B(a-.147,y-.174,h-.143,b+.147,.084,h+.094,trim);
  cornice(a-.109,b+.109,h+.107,trim,Math.round((b-a)/.25),y);
  for(const x of posts){
    B(x-.157,y-.046,z,x+.157,y+.266,z+.253,trim);
    rod(v(x,y+.109,z+.249),v(x,y+.109,h-.329),.153,trim,10,.106);
    for(const o of [z+.286,h-.324,h-.267])rod(v(x,y+.109,o),v(x,y+.109,o+.057),.179,trim,10);
    B(x-.191,y-.077,h-.233,x+.191,y+.302,h-.123,trim);
  }
  const [l,r]=gap;
  if(l-a>.43)rail(a+.075,l,y+.1,z,trim);
  if(b-r>.43)rail(r,second?second[0]:b-.075,y+.1,z,trim);
  if(balcony)rail(a+.095,b-.087,y+.06,h+.095,trim);
  const screen=(p,q)=>{
    if(q-p<.66)return;
    B(p,y-.021,.215,q,y+.023,z-.138,cast);
    for(let j=p+.01;j<q-.322;j+=.111){
      rod(v(j,y-.042,.231),v(j+.306,y-.042,z-.152),.017,trim,4);
      rod(v(j+.306,y-.048,.231),v(j,y-.048,z-.152),.017,trim,4);
    }
  };
  screen(a+.15,l-.084);screen(r+.084,second?second[0]-.064:b-.15);
  steps((l+r)/2,r-l,y,z,balcony?ash:oak);
}

// No. 324 and 326. The arched entries alternate with broad sitting-room
// windows, the left hand oriel is painted wood. The two upper arched lights
// rise above the eave, between the tall corbelled brick ribs.
function number(text,x,y,z,dark){
  if(dark){
    rod(v(x,y+.041,z),v(x,y-.064,z),.157,brown,12);
    rod(v(x,y-.063,z),v(x,y-.079,z),.138,chalk,12);
  }
  typeLine(text,x,y-(dark?.083:.018),z,dark?.219:.298,dark?.089:.116,ebony,1,.009);
}
function steppedHead(x,a,b){
  // Two receding stair wraps. Narrow stone weatherings end above each
  // separate step. The centre brick pier rises uninterrupted between them.
  for(const j of pair){
    for(let k=0;k<5;k++){
      const z=9.445+k*.289,d=1.627-.321*k,inner=Math.max(.114,d-.345);
      const l=x+j*.079,r=x+j*d,t=x+j*inner;
      B(l,.001,z,r,.438,z+.301,red);
      B(t-j*.046,-.092,z+.218,r+j*.045,.482,z+.291,burnt);
      B(t-j*.031,-.098,z+.276,r+j*.051,.49,z+.315,relief);
      B(t-j*.026,-.108,z+.307,r+j*.048,.487,z+.334,buff);
      B(r-j*.082,-.029,z,r,.036,z+.222,rust);
    }
    // Raking brickwork across the gable: individual headers with a narrow
    // dark bed above them, below the horizontal stone cap of every tread.
    const p=v(x+1.628*j,-.042,9.236),q=v(x+.12*j,-.042,10.527);
    const e=q.sub(p).scale(1/19);
    for(let i=0;i<19;i++){
      const c=p.add(e.scale(i)),d=c.add(e.scale(.918)),u=v(0,0,.131);
      const lo=j===1?d:c,hi=j===1?c:d;
      quad(lo,hi,hi.add(u),lo.add(u),i%3?rust:relief);
      quad(lo.add(u),hi.add(u),hi.add(u).add(Y.scale(.074)),lo.add(u).add(Y.scale(.074)),burnt);
    }
    rod(p.add(v(0,0,.148)),q.add(v(0,0,.148)),.021,relief,4);
  }
  for(const u of [a,x,b]){
    const h=u===x?10.846:9.626;
    B(u-.152,-.111,3.764,u+.152,.178,h,red);
    for(let i=0;i<5;i++){
      const t=3.306+.093*i,d=.073+i*.026;
      B(u-d,-.084-i*.028,t,u+d,.02,t+.096,i%2?relief:burnt);
    }
    for(const j of pair){
      const l=u+j*.133;
      B(l-.026,-.149,3.791,l+.026,-.067,h-.193,rust);
      for(const t of [3.349,3.447,3.586])B(l-.031,-.145,t,l+.031,-.058,t+.071,red);
    }
    for(const t of [3.747,3.901,4.184,6.727,7.303,h-.234,h-.108])B(u-.206,-.192,t,u+.206,.162,t+.073,band);
    B(u-.238,-.191,h,u+.238,.236,h+.093,burnt);
    B(u-.244,-.221,h+.074,u+.244,.27,h+.137,buff);
    if(u===x)continue;
    // Coped square end pier, folded cap and a short turned finial.
    B(u-.195,-.169,h+.13,u+.195,.234,h+.229,russet);
    B(u-.266,-.234,h+.208,u+.266,.294,h+.269,burnt);
    const top=v(u,.027,h+.487),colour=u===a?green:relief;
    for(let i=0;i<4;i++){
      const at=j=>v(u+.377*Math.cos(Math.PI*(.25+.5*j)),.027+.377*Math.sin(Math.PI*(.25+.5*j)),h+.268);
      tri(at(i),at(i+1),top,colour);
      rod(at(i),top,.019,lead,5);
    }
    rod(v(u,.027,h+.447),v(u,.027,h+.544),.062,lead,8);
    rod(v(u,.027,h+.536),v(u,.027,h+.628),.079,colour,9,.096);
    rod(v(u,.027,h+.626),v(u,.027,h+.724),.098,colour,9,.02);
  }
}
function stepped(w,eave){
  const x=w*.523,a=x-2.022,b=x+2.022;
  const bottom=[
    [1.271,1.159,.994,3.425,'portal',ebony],
    [4.606,1.629,1.361,3.503,'arch',brown],
    [7.791,1.344,.947,3.462,'portal',brown],
    [10.982,1.531,1.341,3.391,'arch',ebony]
  ];
  wall(0,w,.126,4.106,red,bottom);
  wall(0,w,4.106,eave,red,[
    [1.922,2.204,4.33,6.374,'triple',cream],
    [5.848,1.102,4.521,6.427,'single',ebony],
    [7.964,1.018,4.53,6.35,'single',brown],
    [10.97,1.022,4.537,6.388,'single',ebony]
  ]);
  number('324',2.456,-.016,1.949,true);number('326',9.188,-.018,2.607,true);
  // Return the oriel around the painted assembly, with a pane at each end.
  const l=.668,r=3.198;
  B(l,-.599,3.619,r,.031,3.73,cream);
  B(l,-.538,3.695,r,.023,4.184,chalk);
  for(let i=0;i<3;i++){
    const u=l+.082+i*.818;
    B(u,-.56,3.741,u+.741,-.514,4.119,cream);
    B(u+.044,-.576,3.791,u+.694,-.542,4.068,chalk);
  }
  for(const j of [l,l+.824,l+1.685,r])B(j-.052,-.573,4.113,j+.052,-.429,6.502,cream);
  panel(l,r,-.503,4.201,6.39,glass);
  for(const u of [l,l+.824,l+1.685,r]){
    B(u-.036,-.602,4.143,u+.036,-.555,6.474,chalk);
    B(u-.069,-.616,6.195,u+.069,-.552,6.362,putty);
  }
  for(let i=0;i<3;i++){
    const u=l+.041+i*.828;
    for(const z of [3.782,4.083,4.161,6.367])B(u,-.617,z,u+.769,-.567,z+.038,putty);
    for(const j of [u,u+.748])B(j,-.606,3.782,j+.031,-.549,4.102,cream);
  }
  B(l-.075,-.569,6.373,r+.075,.098,6.531,cream);
  for(const u of [l,r]){
    B(u-.047,-.472,4.128,u+.047,.012,6.434,cream);
    B(u-.167,-.491,3.545,u+.164,.033,3.673,burnt);
  }
  // Belt courses stop at the open windows and wrap the raised piers.
  for(const h of [1.082,1.231,2.183,2.243,2.328,3.953,4.036,4.174]){
    let u=0;
    for(const [c,d,z,t]of bottom){
      if(h+.05<z||h>t+.03)continue;
      const k=c-d*.5-.065;
      if(k>u)B(u,-.034,h,k,.037,h+.042,h<1.3?burnt:band);
      u=c+d*.5+.064;
    }
    B(u,-.034,h,w,.037,h+.042,h<1.3?burnt:band);
  }
  for(const j of [4.605,10.97]){
    B(j-.627,-.094,.227,j+.612,-.01,.746,cast);
    for(const s of pair)B(j+.232*s-.191,-.109,.263,j+.232*s+.19,-.083,.714,slate);
    B(j-.716,-.164,.734,j+.708,.066,.807,stone);
  }
  for(const [u,j]of [[0,a],[b,w]])cornice(u,j,eave,brown,Math.round(j-u)*3);
  wall(a,b,eave,9.448,red,[
    [x-1.022,.861,7.561,9.017,'arch',brown],[x+1.006,.866,7.563,9.009,'arch',brown]
  ]);
  steppedHead(x,a,b);
  for(const [l,r,z]of [[.039,.644,4.24],[3.222,w-.018,4.24],[a,b,7.412],[a,b,7.496]]){
    B(l,-.109,z,r,.073,z+.061,buff);B(l,-.086,z-.034,r,.063,z,relief);
  }
  // Slightly cambered flat heads above the first-floor sashes.
  for(const [u,d,z]of [[5.848,1.102,6.427],[7.964,1.018,6.35],[10.97,1.022,6.388]]){
    const p=(k,y,h)=>v(u+(k/13-.5)*(d+.181),y,z+.029+.307*(k/13)*(1-k/13)+h);
    for(let j=0;j<13;j++){
      quad(p(j,-.082,0),p(j+.911,-.082,0),p(j+.911,-.082,.161),p(j,-.082,.161),j%2?rust:relief);
    }
    B(u-d*.5-.092,-.189,4.388,u+d*.5+.092,.039,4.435,buff);
  }
  for(let i=0;i<41;i++){
    const j=.14+i*.319;
    B(j-.054,-.089,4.075,j+.051,.033,4.153,i%2?burnt:band);
  }
  for(const u of [1.271,7.791])steps(u,1.267,0,.964,ash);
  pipe(3.505,zinc,eave);pipe(9.744,brown,eave);
  hip(-.226,w+.241,-.546,11.957,eave+.162,10.017,1.29,graphite,[a,b]);
  // The gable stands proud of an enclosed cross roof.
  const p=v(a,.027,eave-.02),q=v(b,.027,eave-.02),s=v(x,.031,10.391);
  quad(p,s,s.add(Y.scale(6.611)),p.add(Y.scale(6.611)),graphite);
  quad(s,q,q.add(Y.scale(6.611)),s.add(Y.scale(6.611)),graphite);
  for(const j of [2.636,10.955])dormer(j,1.221,eave+.577,j>5?brown:cream);
  flue(.296,3.427,10.765,.412);flue(w-.372,4.627,10.321,.495);
}

// No. 328 and 330. The two projected bays are dissimilar. Ground-floor
// openings in the inset central return follow the actual 2.02 m recess.
function whitePair(eave){
  wall(0,4.961,.086,4.016,white,[
    [1.046,1.138,1.024,3.687,'portal',ebony],[3.327,1.654,1.343,3.557,'arch',chalk]
  ]);
  wall(0,4.961,4.016,eave,white,[
    [1.049,.926,4.51,6.242,'single',chalk],[3.352,1.618,4.317,6.673,'arch',chalk]
  ]);
  place(v(4.961,2.019),X,()=>{
    wall(0,3.89,.111,4.034,white,[
      [1.181,1.274,1.349,3.632,'arch',chalk],[2.869,.85,1.343,3.549,'single',chalk]
    ]);
    wall(0,3.89,4.034,eave,white,[[.956,.854,4.261,6.368,'single',chalk],[2.625,.873,4.273,6.411,'single',chalk]]);
    cornice(0,3.89,eave,green,9);
  });
  // A white-painted canted bay projects from the inset wall to the north
  // porch. Each cant carries a deep individual sash, even at the return.
  const bay=[[5.686,2.021],[5.686,.323],[6.374,-.422],[8.019,-.422],[8.868,.252]];
  for(let i=1;i<bay.length;i++)span(bay[i-1],bay[i],w=>{
    const trim=i===3?chalk:cream;
    wall(0,w,.092,3.982,white,[[w*.5,w*.659,1.271,3.524,'single',trim]]);
    wall(0,w,3.982,eave,white,[[w*.5,w*.713,4.486,6.48,'single',trim]]);
    cornice(0,w,eave,chalk,Math.max(2,Math.round(w/.328)));
  });
  place(v(8.858,-.138),X,()=>{
    wall(0,3.221,.095,4.02,white,[[.427,.655,1.392,3.598,'single',chalk],[2.203,1.272,1.033,3.715,'portal',ebony]]);
    wall(0,3.221,4.02,eave,white,[[2.071,1.036,4.531,6.461,'single',chalk]]);
    cornice(0,3.221,eave,chalk,9);
  });
  B(8.831,-.138,.155,8.897,.278,eave,white);
  B(4.915,-.02,.136,4.999,2.027,eave,white);
  B(4.951,-.01,6.414,5.687,2.024,eave,white);

  cornice(0,4.961,eave,chalk,14);
  pipe(4.8,zinc,eave);pipe(11.926,zinc,eave,-.246);
  verandah(.009,4.919,-2.187,1.002,3.794,[.178,1.874,4.737],[.124,1.806],true);
  verandah(7.757,12.139,-2.328,1.021,3.849,[7.951,10.042,11.956],[10.077,11.831],true);
  // A small masonry post and the dogleg stair rail beside the left entry.
  B(1.816,-2.391,.143,2.231,-1.953,1.927,white);
  B(1.758,-2.448,1.872,2.284,-1.896,2.012,stone);
  number('328',2.026,-2.392,1.624,false);
  number('330',10.281,-.139,2.136,false);
  for(const j of [.204,1.74,10.101,11.801]){
    rod(v(j,-3.588,.467),v(j,-3.588,1.296),.027,cast,6);
    rod(v(j,-3.632,1.246),v(j,-2.183,1.882),.029,cast,6);
  }
  hip(-.269,12.41,-.359,12.952,eave+.158,9.567,3.557,slate);
  gable(3.42,3.805,-.293,5.038,eave+.288,9.75,plaster,chalk,[[3.42,.737,eave+.462,8.783,'single',chalk]]);
  gable(7.188,4.348,-.676,5.165,eave+.05,9.751,plaster,green,[[7.188,1.21,eave+.285,8.621,'pair',chalk]]);
  flue(6.321,3.693,10.451,.672);flue(11.526,9.744,9.468);
}

// No. 332 and 334. The turret is a ring of framed lights over a red
// masonry bay. The shingled cap has a different pitch from the main roof.
const shakes=[0x74735d,0x656657,0x777766,0x79765d,0x7c7e68,0x686b59].map(c=>new M(c,.0213));
// Scalloped shingles fitted to a single tapered sector. Courses lap on
// the slope, and half-shakes close staggered rows against the metal hips.
function scales(p,q,s,sector){
  const normal=q.sub(p).cross(s.sub(p)).unit();
  const point=(u,h,k)=>p.add(q.sub(p).scale(u)).scale(1-h).add(s.scale(h)).add(normal.scale(k));
  for(let i=0;i<20;i++){
    const z=i*.049,n=Math.max(2,Math.round((1-z)*11)),stagger=i%2*.5;
    for(let j=0;j<n+stagger;j++){
      const l=Math.max(0,(j-stagger+.019)/n),r=Math.min((j-stagger+.984)/n,1);
      const a=point(l,z+.014,.014),b=point(l+(r-l)*.19,z+.004,.017),
        c=point((l+r)*.5,z+.001,.019),d=point(l+(r-l)*.81,z+.004,.017),
        e=point(r,z+.014,.014),f=point(r,z+.062,.006),g=point(l,z+.062,.006);
      const m=shakes[(i*5+j*7+sector+Math.floor(Math.sin(j*i+5)*12+18))%6];
      quad(a,b,d,e,m);tri(b,c,d,m);quad(a,e,f,g,m);
      quad(b,b.sub(normal.scale(.012)),d.sub(normal.scale(.012)),d,slate);
    }
  }
}
function turret(x,y,z){
  const points=(i,r,k)=>v(x+r*Math.cos((i+.5)*Math.PI/4),y+r*Math.sin((i+.5)*Math.PI/4),k);
  for(let j=0;j<8;j++){
    const a=points(j,1.849,0),b=points(j+1,1.849,0);
    span([a.x,a.y],[b.x,b.y],w=>{
      const pairLights=j===5||j===6;
      const windows=pairLights?[[w*.299,.515],[w*.701,.515]]:[[w*.5,.791]];
      wall(0,w,z,z+1.704,plaster,windows.map(([u,d])=>[u,d,z+.185,z+1.552,'single',brown]));
      // Painted casing on the outer face, mahogany sashes in the reveal.
      for(const [u,d] of windows){
        const l=u-.5*d,r=u+.5*d;
        for(const k of [l,r]){
          B(k-.022,-.048,z+.136,k+.023,.064,z+1.605,cherry);
          B(k-.011,-.062,z+.117,k+.012,.007,z+1.643,putty);
        }
        B(l-.047,-.114,z+.117,r+.047,.071,z+.159,cherry);
        B(l-.048,-.079,z+1.561,r+.048,.013,z+1.627,cherry);
        B(l,-.047,z+.842,r,.071,z+.881,brown);
        if(j===4)B(u-.014,.041,z+.856,u+.016,.159,z+1.559,brown);
      }
      cornice(0,w,z+1.814,brown,4);
      B(-.047,-.069,z,.047,.081,z+1.746,cherry);
      B(-.016,-.086,z+.073,.017,.067,z+1.691,cream);
      B(0,-.083,z-.102,w,.099,z+.027,chalk);
      B(0,-.119,z-.036,w,.097,z+.018,cream);
      B(0,-.18,z+1.704,w,.026,z+1.759,chalk);
      B(0,-.169,z+1.781,w,.121,z+1.833,cherry);
    });
    const p=points(j,2.087,z+1.875),q=points(j+1,2.087,z+1.875),s=v(x,y,z+4.816);
    tri(p,q,s,moss);scales(p,q,s,j);
    rod(p,s,.036,slate,5);
    const u=points(j,1.845,z+1.722),r=points(j+1,1.845,z+1.722);
    quad(q,p,u,r,brown);
    rod(p,q,.04,cherry,6);
  }
  rod(v(x,y,z+4.684),v(x,y,z+4.926),.135,lead,8,.042);
  rod(v(x,y,z+4.905),v(x,y,z+5.137),.055,cast,8,.031);
  rod(v(x,y,z+4.944),v(x,y,z+5.019),.077,lead,9,.101);
  rod(v(x,y,z+5.017),v(x,y,z+5.103),.101,lead,9,.061);
  rod(v(x,y,z+5.116),v(x,y,z+5.224),.039,cast,8,.018);
}
// Central boarded light, the two glazed side sashes, sloping bargeboards,
// painted shingles and the small triangular return above the top lintel.
function attic332(eave){
  const x=3.164,base=eave+.04,peak=11.165;
  gable(x,6.558,-.309,6.14,base,peak,blush,cream,[[x,1.819,7.987,9.428,'triple',brown]]);
  B(x-.335,-.427,7.877,x+.335,-.287,9.427,green);
  B(x-.277,-.442,8.024,x+.277,-.379,9.325,brown);
  for(const h of [8.307,9.046])B(x-.284,-.479,h,x+.284,-.401,h+.049,cream);
  B(x-1.084,-.473,9.422,x+1.084,-.291,9.553,green);
  B(x-1.114,-.508,9.535,x+1.114,-.336,9.607,putty);
  B(x-1.009,-.429,9.668,x+1.009,-.307,9.714,brown);
  for(const dir of pair){
    const c=x+dir*.624;
    for(const j of pair){
      const u=c+j*.289;
      B(u-.041,-.395,7.939,u+.041,-.265,9.445,putty);
      B(u-.024,-.426,8.009,u+.024,-.382,9.382,green);
    }
    B(c-.343,-.446,7.93,c+.343,-.277,8.018,green);
    B(c-.302,-.411,8.945,c+.302,-.261,8.986,putty);
    B(c-.016,-.327,8.962,c+.016,-.244,9.417,cream);
    const start=v(x+dir*3.204,-.509,base+.031),end=v(x,-.509,peak-.045);
    rod(start,end,.069,chalk,4);
    rod(start.add(v(-dir*.064,.019,-.051)),end.add(v(-dir*.064,.019,-.051)),.046,green,5);
    rod(start.add(v(dir*.04,.014,.081)),end.add(v(dir*.04,.014,.081)),.044,slate,4);
    for(let i=0;i<10;i++){
      const k=.082+i*.089,p=start.add(end.sub(start).scale(k));
      rod(p.add(v(0,-.063,0)),p.add(v(0,-.085,0)),.018,lead,5);
    }
  }
  const courses=[blush,new M(0xc78e80,.0218),new M(0xc49c91,.0218),new M(0xd0ada0,.0218),new M(0xc7908a,.0218)];
  for(let j=0;j<27;j++){
    const l=base+.091+j*.129,d=3.219*(peak-l-.147)/(peak-base);
    for(let i=-15;i<16;i++){
      const k=i*.217+(j%2)*.107;
      if(Math.abs(k)+.116>d||(Math.abs(k)<1.109&&l>7.745&&l<9.712))continue;
      const m=courses[(Math.abs(j*13+i*7)+Math.round(5+Math.sin(i*j)*5))%5];
      const a=v(x+k-.104,-.343,l+.021),b=v(x+k+.104,-.343,l+.021);
      quad(a,b,b.add(v(0,.026,.125)),a.add(v(0,.026,.125)),m);
      tri(v(x+k,-.349,l-.024),b,a,m);
    }
  }
}
// The main slopes turn up into flashing behind the tower. Cut both
// faces and the soffit so that neither can run through the bay sashes.
function towerHip(w,eave){
  const x=w+.196,z=eave+.161,h=9.96,y=-.169,d=13.664,t=2.784,edge=7.172;
  const p=v(-.183,y,z),q=v(x,y,z),r=v(x,d,z),s=v(-.183,d,z);
  const l=v(2.411,(d+y)*.5,h),u=v(x-2.594,(d+y)*.5,h);
  const f=(t-y)/(u.y-y),a=p.add(l.sub(p).scale(f)),b=q.add(u.sub(q).scale(f));
  const c=v(edge,y,z),k=v(edge,t,a.z),m=v(x,t,z);
  quad(p,c,k,a,graphite);quad(a,b,u,l,graphite);
  quad(m,r,u,b,graphite);quad(r,s,l,u,graphite);tri(s,p,l,graphite);
  B(-.183,y,z-.197,edge,d,z-.004,graphite);
  B(edge,t,z-.197,x,d,z-.004,graphite);
  const base=i=>v(i.x,i.y,eave-.017);
  quad(base(k),base(b),b,k,lead);quad(base(b),base(m),m,b,lead);
  quad(base(c),base(k),k,c,lead);
  for(const [i,j] of [[p,l],[b,u],[r,u],[s,l],[l,u],[c,k],[k,b],[b,m]])rod(i,j,.053,lead,6);
}
function queenAnne(w,eave){
  wall(0,6.224,.111,4.126,white,[
    [.845,1.175,1.048,3.64,'door',brown],[4.045,1.816,1.402,3.649,'arch',brown]
  ]);
  wall(0,6.224,4.126,eave,white,[[1.895,1.119,4.493,6.546,'single',brown],[4.694,1.108,4.469,6.522,'single',brown]]);
  for(const j of [1.895,4.694])B(j-.645,-.174,4.421,j+.645,.034,4.531,claret);
  B(4.307,-.297,4.537,5.084,.224,4.908,linen);
  for(let j=0;j<6;j++)B(4.374,-.32,4.572+j*.052,4.961,-.279,4.59+j*.052,cast);
  // Exposed patches in the whitewash down the outer edge of the wall.
  for(let j=0;j<21;j++)for(let i=0;i<3;i++){
    const x=6.05-.197*i+(j%2)*.083,z=4.472+.083*j;
    if(Math.sin(i*27+j*3.44)<i*.226-.452)continue;
    B(x,-.012,z,x+.087+(j%3)*.023,.015,z+.061,j%2?russet:relief);
  }
  wall(6.224,w,.128,4.091,red,[
    [6.982,1.161,.962,3.628,'door',green],[9.484,1.338,1.331,3.564,'single',chalk]
  ]);
  const bay=[[6.221,0],[7.223,0],[8.015,-.748],[9.645,-.748],[w,0]];
  for(let j=1;j<bay.length;j++)span(bay[j-1],bay[j],len=>{
    wall(0,len,4.091,eave,j===1?white:red,[[len/2,len-.36,4.476,6.251,'single',j<3?chalk:brown]]);
    B(.068,-.098,6.26,len-.062,.038,6.479,stone);
    B(.047,-.117,6.445,len-.047,.032,6.526,chalk);
    B(.024,-.176,4.392,len-.028,.043,4.458,putty);
    for(const x of [.161,len-.162])B(x-.027,-.037,4.447,x+.027,.048,6.258,brown);
    B(0,-.048,4.021,len,.527,4.143,red);
    cornice(0,len,eave,brown,3);
  });
  pipe(.117,cream,eave);
  verandah(-.066,w+.088,-2.143,1.019,3.857,[.279,3.371,6.581,9.158],[1.294,3.219],false,[6.889,8.719]);
  number('332',1.774,-.021,2.721,false);
  // A spindle chair under the wide first-floor arch and paired green bins
  // seen in the photo. Clear passage between both stair landings and doors.
  for(const x of [3.845,4.949]){
    for(const s of pair)for(const i of pair){
      const p=v(x+s*.227,-.809+i*.185,1.034);
      rod(p,p.add(v(0,.022,.418)),.032,brown,5);
    }
    B(x-.268,-1.025,1.432,x+.268,-.551,1.509,oak);
    for(let j=0;j<5;j++)B(x-.247+j*.111,-.606,1.503,x-.203+j*.111,-.562,1.933,brown);
    B(x-.279,-.635,1.913,x+.27,-.531,1.997,oak);
  }
  for(const j of [.652,1.041]){
    B(j-.158,-1.778,1.023,j+.158,-1.391,1.521,green);
    B(j-.176,-1.801,1.518,j+.176,-1.372,1.59,cast);
    B(j-.082,-1.788,1.253,j+.07,-1.775,1.342,chalk);
  }
  // Separate stair on 334 and a solid screen on the north end.
  steps(7.786,1.755,-2.143,1.019,ash);
  B(9.151,-2.11,1.088,w+.084,-1.986,1.905,chalk);
  hip(-.322,w+.321,-2.469,.226,4.061,4.514,1.043,slate);
  towerHip(w,eave);
  attic332(eave);
  turret(8.929,1.016,eave+.028);
  // The south attic dormer is visible on the approach from Bloor.
  place(v(-.198,8.157),Y.scale(-1),()=>{
    B(-.999,.183,eave,1,2.018,eave+1.594,claret);
    place(v(0,-.566),X,()=>wall(-.992,.992,eave,eave+1.562,claret,[[0,1.248,eave+.17,eave+1.334,'pair',chalk]]));
    for(const j of pair)B(j-.049,-.563,eave,j+.049,1.997,eave+1.564,claret);
    gable(0,2.246,-.748,3.667,eave+1.56,eave+2.559,cream,chalk,[[0,.288,eave+1.646,eave+1.876,'single',brown]]);
  });
  flue(4.21,5.363,10.554);flue(.78,12.63,9.158,.472);
}

// Rear extensions follow the actual jogs of each survey polygon. All the
// windows on those returns are estimates. Neighbour-facing frames are narrower.
function returns(ring,front,eave,m,south){
  plate(ring,eave,graphite);
  perimeter(ring,(w,i)=>{
    if(front.includes(i))return;
    const face=i===south&&m===burnt?claret:m;
    const n=w<3.176?0:Math.floor(w/4.251)+1,trim=m===white?chalk:brown;
    B(0,-.045,.099,w,.122,.676,m===white?stone:burnt);
    const openings=level=>{
      const out=[];
      for(let j=0;j<n;j++){
        if(i===south&&w>15&&j===n-1)continue;
        const x=(j+.5)*w/n;
        if(!level&&i===0&&j===0)out.push([x,1.196,.772,3.048,'door',trim]);
        else out.push([x,j%3?.807:1.009,level?4.516:1.451,level?6.054:3.128,'single',trim]);
      }
      return out;
    };
    wall(0,w,.146,3.716,m,openings(0));
    wall(0,w,3.716,eave,face,openings(1));
    B(0,-.077,eave-.096,w,.088,eave+.081,lead);
    if(w>4.875)pipe(.192,trim,eave);
  });
}
// Rear membranes and cresting around the shallow west extensions.
function rear(x,y,b,t,z,n){
  const top=z+.124;
  B(x,y,z-.033,b,t,top,slate);
  for(const j of [y,t])B(x-.068,j-.057,top-.169,b+.074,j+.059,top+.048,lead);
  for(let j=x+.758;j<b-.348;j+=.867)B(j,y+.054,top-.03,j+.039,t-.054,top+.018,graphite);
  for(let j=0;j<n;j++){
    const u=x+(b-x)*(j+.5)/n,l=t-.987;
    rod(v(u,l,top-.063),v(u,l,top+.053),.217,cast,8);
    rod(v(u,l,top+.044),v(u,l,top+.653),.098,zinc,8);
    rod(v(u,l,top+.646),v(u,l,top+.757),.194,lead,8,.073);
  }
}
function bush(x,y,h,r,n){
  for(let i=0;i<14;i++){
    const t=i*2.399+n*.223,d=r*(i%5)*.178,u=x+Math.cos(t)*d,j=y+Math.sin(t)*d;
    const z=.174+h*(.955-d/r*.462+.065*Math.sin(i*23+n));
    rod(v(u,j,.149),v(u,j,z-.122),r*.28,leaves[(i+n)%6],5,r*.414);
    rod(v(u,j,z-.157),v(u,j,z+.042),r*.418,leaves[(i+n+2)%6],5,r*.162);
    if(r>.731||i%2===0){
      const tip=v(u+r*.507*Math.cos(t),j+r*.507*Math.sin(t),z+.015);
      rod(v(u,j,z-.304),tip,r*.225,leaves[(i+n+3)%6],5,r*.123);
      for(let k=0;k<5;k++){
        const s=t+k*1.257,dir=v(.147*Math.cos(s),.147*Math.sin(s),.076),d=v(-.051*Math.sin(s),.051*Math.cos(s),.01);
        const a=tip.add(dir),b=tip.add(d),c=tip.sub(d),m=leaves[(i+n+k)%6];
        tri(a,b,c,m);tri(a,c,b,m);
      }
    }
  }
}
function garden(id){
  const walk=(a,b,y,w,m,n)=>{
    const d=(b-a)/n;
    B(a,y-w*.5,.044,b,y+w*.5,.172,ash);
    for(let j=0;j<n;j++)B(a+j*d+.013,y-w*.5,.154,a+(j+1)*d-.009,y+w*.5,.183,m);
  };
  if(id===357584){
    B(-195.452,721.133,.038,-186.694,735.286,.151,turf);
    B(-195.376,722.111,.129,-193.437,735.019,.165,dirt);
    walk(-194.048,-186.676,723.301,1.284,path,6);
    walk(-194.118,-188.085,729.793,1.417,earth,13);
    walk(-195.377,-186.657,736.097,3.178,graphite,2);
    B(-188.364,728.582,.152,-186.689,734.552,.166,path);
    B(-194.873,729.064,.132,-193.823,734.842,.468,burnt);
    B(-194.952,729.012,.466,-193.79,734.89,.551,red);
    for(let j=0;j<6;j++)bush(-194.19,730.665+j*.709,.72+.13*Math.sin(j),.446,3+j);
    bush(-193.009,722.004,2.578,1.063,2);
    bush(-193.144,728.079,1.947,.976,4);
    bush(-191.817,728.344,1.433,.694,1);
    return;
  }
  if(id===357581){
    B(-194.408,737.839,.043,-186.676,750.349,.149,turf);
    B(-196.347,743.169,.056,-194.282,746.984,.146,dirt);
    B(-194.302,740.829,.111,-191.766,747.997,.162,dirt);
    walk(-190.942,-186.661,739.054,1.745,path,4);
    walk(-190.861,-186.674,749.107,1.787,path,3);
    bush(-191.464,743.562,.651,.833,2);
    bush(-191.623,746.484,.721,.689,4);
    walk(-194.29,-186.681,752.114,3.423,ash,3);
    return;
  }
  B(-192.898,753.817,.043,-186.655,766.047,.158,turf);
  B(-192.83,754.016,.122,-190.185,764.495,.166,dirt);
  walk(-189.366,-186.674,756.005,1.962,path,3);
  walk(-189.367,-186.664,761.583,1.824,ash,3);
  bush(-189.291,758.181,1.474,.979,2);
  bush(-189.702,759.526,.609,.637,4);
  bush(-190.202,764.15,2.203,.884,3);
}
export function brunswickRow(id,h,ring){
  if(id===357584){
    const eave=h-1.683;
    returns(ring,[5],eave,red,4);
    rear(-214.893,725.819,-207.716,734.163,eave,2);
    span(ring[5],ring[6],w=>stepped(w,eave));
  }else if(id===357581){
    const eave=h-2.192;
    returns(ring,[2,3,4,5,6],eave,white,1);
    rear(-214.551,738.216,-207.663,750.18,eave,3);
    span(ring[2],ring[3],()=>whitePair(eave));
  }else if(id===357594){
    const eave=h-1.081;
    returns(ring,[4],eave,burnt,3);
    rear(-212.323,753.942,-206.513,764.456,eave,1);
    span(ring[4],ring[5],w=>queenAnne(w,eave));
  }else return false;
  garden(id);
  return true;
}
