// Mature apartment grounds as photographed before the 2025 infill proposal.
// Survey outlines, not new construction lines, determine the access yard.
import {M,B,v,X,Y,Z,span,place,beam,slab,rod,rodZ,frame,tri,face,panel,
  div,quad,lead,iron,alloy,zinc,lamp,snow,black,onyx,brass,cream} from './craft.js';
import {boundary50,gates50,screens50,boxes50,trellis50,westStairs,westCentre,westLanding,shoulderTriangles} from './tower50-plan.js';

const stucco=new M(0xdbd8cc,.0214),foot=new M(0xa8a299,.0212),
  dark=new M(0x202325,.33),picket=new M(0x222527,.249),
  lid=new M(0x534b48,.437),sides=new M(0x40505a,.39),
  sign=new M(0xa2372e,.386),wood=new M(0x733d3b,.0218),
  salt=new M(0xddd8d0,.0214),sill=new M(0xbdb8ac,.0214),
  hinges=new M(0x48484c,.437),rubber=new M(0x403739,.34),
  binRed=new M(0x8d322e,.451),binBlue=new M(0x516170,.339),
  green=new M(0x346340,.389),panelGrey=new M(0x797f80,.328);
function stile(x,z,t){
  B(x-.029,-.04,z,x+.034,.045,t,dark);
  B(x-.037,-.048,t-.021,x+.043,.047,t+.027,iron);
}
function spears(x,u,from,t){
  const n=Math.max(1,Math.round((u-x)/.131));
  for(let i=0;i<n;i++){
    const p=div(i+.5,n,x,u);
    B(p-.012,-.017,from,p+.013,.017,t,picket);
    const a=v(p-.012,-.017,t),b=v(p+.013,-.017,t),c=v(p+.013,.017,t),d=v(p-.012,.017,t);
    const m=v(p,.001,t+.059);
    tri(a,b,m,dark);tri(b,c,m,iron);tri(c,d,m,picket);tri(d,a,m,iron);
  }
}
function lotEdge(a,b,type,count,steps=null){
  span(a,b,w=>{
    if(type===1){
      // The separate street packet finishes about 0.6 m inside this
      // wall. Bring the grass strip to the inner face of the plinth.
      const m=new M(0x708344,.0217);
      const ext=1.01;
      quad(v(0,.054,.201),v(w,.054,.201),v(w,ext,.208),v(0,ext,.208),m);
    }
    const west=type===1,start=west?.662:.296,top=west?1.147:type===2?1.343:.991;
    B(0,-.117,.159,w,.119,start,west?stucco:sill);
    B(0,-.133,start-.036,w,.145,start+.006,salt);
    B(.001,-.122,.211,w,.123,.281,foot);
    const centre=west?1.238:type===2?1.42:.948;
    for(let j=0;j<count;j++){
      const x=steps?(steps[j-1]??0):w*j/count,u=steps?(steps[j]??w):w*(j+1)/count;
      for(let z of [start+.078,top-.109])B(x,-.027,z-.02,u,.029,z+.018,dark);
      const n=Math.max(1,Math.round((u-x)/1.827));
      for(let i=1;i<n;i++)stile(div(i,n,x,u),start,top);
      if(j){
        const r=west?.513:.581;
        B(x-r,-.15,.179,x+r,.132,centre-.023,stucco);
        B(x-r-.021,-.169,centre-.031,x+r+.022,.147,centre+.021,salt);
      }
      const lo=x+(j?(west?.514:.58):.031),hi=u-(j+1<count?(west?.513:.581):.027);
      if(hi-lo>.063)spears(lo,hi,start+.016,top);
    }
    for(let x of [.024,w-.027])stile(x,start,top+.033);
  });
}
function notice(x,h){
  B(x-.114,-.062,h-.157,x+.113,-.036,h+.151,snow);
  panel(x-.103,x+.101,-.066,h+.071,h+.137,sign);
  for(let j=0;j<2;j++)panel(x-.093,x+.094,-.066,h-.128+.021*j,h-.121+.021*j,panelGrey);
  let b=v(x+.059,-.071,h-.016);
  for(let j=1;j<=16;j++){
    const a=j*Math.PI/8,q=v(x+.059*Math.cos(a),-.071,h-.016+.059*Math.sin(a));
    beam(b,q,.005,.013,sign,Y);b=q;
  }
  beam(v(x-.039,-.076,h+.023),v(x+.041,-.076,h-.054),.01,.012,sign,Y);
}
function doubleGate(a,b){
  span(a,b,w=>{
    for(let x of [.057,w-.057]){
      B(x-.053,-.054,.145,x+.053,.059,2.144,dark);
      B(x-.064,-.063,2.113,x+.063,.067,2.148,iron);
      for(let z of [.436,1.734])rodZ(x,-.071,z,z+.136,.039,hinges,7);
    }
    for(let j=0;j<2;j++){
      const x=j?w*.5+.015:.103,u=j?w-.107:w*.5-.011;
      frame(x,u,-.021,.249,1.821,.046,.054,picket);
      B(x,-.025,.514,u,.031,.554,iron);
      const n=Math.max(1,Math.round((u-x)/.131));
      for(let i=1;i<n;i++){
        const t=div(i,n,x+.023,u-.026);
        B(t-.014,-.012,.297,t+.014,.017,1.782,picket);
      }
      const g=x+(u-x)*.427;
      beam(v(j?u:x,.04,.311),v(j?x:u,.04,1.777),.032,.037,dark,Y);
      if(j===0)notice(g,1.561);
    }
    B(w*.5-.084,-.074,.944,w*.5+.105,-.026,1.116,hinges);
    rod(v(w*.5+.044,-.082,1.046),v(w*.5+.044,-.114,1.046),.027,brass,8);
    B(w*.5+.028,-.073,.262,w*.5+.069,-.051,.961,iron);
  });
}
function lattice(a,b){
  span(a,b,w=>{
    for(let j=0,n=Math.ceil(w/1.93);j<=n;j++){
      const x=div(j,n,.052,w-.051);
      B(x-.054,-.054,.144,x+.054,.063,1.735,wood);
      B(x-.06,-.057,1.717,x+.059,.065,1.773,lid);
    }
    const n=Math.ceil(w/.157);
    for(let j=0;j<n;j++){
      const x=div(j,n,0,w),u=div(j+1,n,0,w);
      B(x+.016,-.026,.33,u-.014,.025,1.541,wood);
    }
    for(let z of [.33,1.437])B(0,.021,z,w,.066,z+.101,wood);
    B(0,-.064,1.528,w,.077,1.596,lid);
  });
}
function container(w,d,h,m,tipped=false){
  for(let s of [-1,1])for(let t of [-1,1]){
    const x=s*(w*.5-.177),y=t*(d*.5-.146);
    rod(v(x-.044,y,.309),v(x+.044,y,.309),.097,black,9);
    B(x-.062,y-.043,.302,x+.073,y+.056,.439,hinges);
  }
  const x=w*.5,y=d*.5;
  B(-x,-y,.426,x,y,h-.169,m);
  B(-x-.036,-y-.031,h-.201,x+.037,y+.032,h-.087,m);
  B(-x-.029,-y-.027,h-.093,x+.026,y+.025,h,rubber);
  for(let s of [-1,1]){
    const u=(x-.017)*s,t=(y+.012)*s;
    B(u-.083,-y+.086,.735,u+.082,y-.083,.961,m);
    for(let j=1;j<5;j++){
      const a=div(j,5,-x,x);
      B(a-.027,t-.022,.435,a+.025,t+.023,h-.203,m);
    }
  }
  if(tipped){
    const a=v(-x+.057,-y+.16,h+.371),b=v(x-.066,-y+.16,h+.371);
    const c=v(x-.066,y-.041,h),e=v(-x+.057,y-.041,h);
    quad(a,b,c,e,sides);
    tri(e,v(a.x,a.y,h-.016),a,sides);tri(b,v(b.x,b.y,h-.016),c,sides);
    B(-x+.057,-y+.14,h-.01,x-.066,-y+.18,h+.298,onyx);
    for(let j=0;j<=6;j++){
      const u=div(j,6,-x+.077,x-.086);
      beam(v(u,-y+.16,h+.393),v(u,y-.029,h+.015),.043,.031,sides,X);
    }
  }else for(let j=0;j<7;j++){
    const u=div(j,6,-x+.086,x-.089);
    B(u-.032,-y+.11,h-.023,u+.036,y-.017,h+.047,lid);
  }
  B(-.218,-y-.024,h-.612,.205,-y+.034,h-.363,snow);
  panel(-.161,.145,-y-.028,h-.553,h-.493,sign);
}
function hydro(w,d,h){
  const x=w/2,y=d/2;
  B(-x-.074,-y-.104,.169,x+.064,y+.098,.344,foot);
  B(-x,-y,.336,x,y,h-.074,panelGrey);
  B(-x-.034,-y-.038,h-.105,x+.033,y+.038,h,sides);
  for(let s of [-1,1]){
    const u=s*x/2;
    B(u-x*.5+.033,-y-.043,.401,u+x*.5-.031,-y+.033,h-.141,zinc);
    B(s*.073-.014,-y-.071,h*.54,s*.073+.018,-y-.039,h*.54+.194,hinges);
    for(let j=0;j<7;j++){
      const z=.477+j*.035;
      B(u-x*.341,-y-.062,z,u+x*.341,-y-.043,z+.014,sides);
    }
  }
  B(x*.291,-y-.061,h-.583,x*.582,-y-.044,h-.383,cream);
  tri(v(x*.304,-y-.068,h-.564),v(x*.561,-y-.068,h-.564),v(x*.431,-y-.068,h-.415),sign);
}
function alley(){
  for(const [x,y,a,w,d,h,id]of boxes50)place(v(x,y),v(Math.cos(a),Math.sin(a)),()=>{
    if(id===3)hydro(w,d,h);
    else container(w,d,h,[binRed,binBlue,green][id],id===1);
  });
}


// There are two separate open screens, with different spans and head
// clearances. The north one covers the small bins along the drive, the
// deeper cross beams of the southern one span the large skip.
function pergola(x,y,u,t,z){
  const pale=new M(0xaa865c,.0218),board=new M(0x825c43,.0218);
  B(x-.163,y-.157,.121,u+.158,t+.154,.228,sill);
  for(let a of [x,u]){
    for(let b of [y,t]){
      B(a-.087,b-.086,.193,a+.091,b+.083,z-.091,pale);
      B(a-.114,b-.104,.187,a+.109,b+.109,.316,hinges);
      B(a-.108,b-.109,.311,a+.104,b+.104,.446,iron);
      B(a-.097,b-.098,z-.459,a+.094,b+.099,z-.318,lid);
      const c=v(a,b,z-.971);
      beam(c,v(a,b+(b===y?.668:-.676),z-.336),.117,.146,pale,X);
      beam(c,v(a+(a===x?.648:-.649),b,z-.331),.102,.147,pale,Y);
    }
    B(a-.119,y-.176,z-.394,a+.116,t+.162,z-.192,board);
  }
  const beams=y< -1282?9:11;
  for(let j=0;j<beams;j++){
    const b=div(j,beams-1,y,t);
    B(x-.235,b-.081,z-.218,u+.214,b+.083,z-.043,pale);
  }
  for(let j=0,n=y< -1282?22:17;j<n;j++){
    const a=div(j,n-1,x-.063,u+.074);
    B(a-.043,y-.286,z-.056,a+.043,t+.276,z+.039,j%5?board:pale);
  }
  for(let b of [y,t]){
    B(x-.164,b-.112,z-.319,u+.149,b+.115,z-.16,wood);
  }
}
// Stone landing and three risers recorded at the side access on Beverley.
// A separate narrow covered air well is set against the west wall.
function returnWalk(){
  const berm=new M(0x748346,.0217);
  for(const [a,b,c]of shoulderTriangles){
    const p=v(...a),u=v(...b),t=v(...c);
    if(u.sub(p).cross(t.sub(p)).z>0)tri(p,u,t,berm);
    else tri(p,t,u,berm);
  }
  // The two short retaining cheeks close the joint between the plinth
  // and the upper tread without projecting into the clear width.
  for(const s of [-1,1]){
    const l=511.765,r=512.264,d=s*.927;
    beam(v(l,westCentre(l)+d,.477),v(r,westCentre(r)+d,.477),.479,.133,stucco,Z);
    beam(v(l-.021,westCentre(l-.021)+d,.707),v(r+.021,westCentre(r+.021)+d,.707),.056,.143,salt,Z);
  }
  for(const [x,u,z] of westStairs){
    const lo=westCentre(x),hi=westCentre(u),r=.872;
    const p=[[x,lo-r],[u,hi-r],[u,hi+r],[x,lo+r]];
    slab(p,.144,z,foot,sill);
    beam(v(x,lo-r,z-.021),v(x,lo+r,z-.021),.057,.075,salt,Z);
    beam(v(u-.017,hi-r,z+.003),v(u-.017,hi+r,z+.003),.007,.013,foot,Z);
  }
  for(let i=0;i<westLanding.length-1;i++){
    const [a,b,z]=westLanding[i],[q,r,h]=westLanding[i+1];
    const p=v(...a,z),u=v(...b,z),t=v(...r,h),s=v(...q,h);
    tri(p,u,t,sill);tri(p,t,s,sill);
    for(const [m,n]of [[s,p],[u,t]]){
      quad(v(m.x,m.y,.156),v(n.x,n.y,.156),n,m,foot);
      beam(m,n,.028,.059,salt,Z);
    }
    beam(s.add(Z.scale(.003)),t.add(Z.scale(.003)),.007,.014,foot,Z);
  }
  const x=516.054,u=519.677,y=-1249.735,t=-1247.241;
  B(x,y,.164,u,t,.407,sill);
  B(x+.094,y+.093,.391,u-.083,t-.076,.442,onyx);
  for(let i=0;i<29;i++){
    const p=div(i,28,x+.117,u-.114);
    B(p-.019,y+.073,.433,p+.018,t-.064,.484,hinges);
  }
  for(let j=0;j<12;j++){
    const b=div(j,11,y+.094,t-.107);
    B(x+.074,b-.014,.455,u-.067,b+.014,.487,iron);
  }
  for(const [a,b]of [[[u,y],[x,y]],[[x,y],[x,t]],[[x,t],[u,t]]]){
    span(a,b,w=>{
      for(let z of [.501,1.328])B(0,-.032,z,w,.033,z+.051,dark);
      for(let i=0,n=Math.round(w/.137);i<=n;i++){
        const p=div(i,n,0,w);
        const r=i===0||i===n?.031:.011;
        B(p-r,-r,.399,p+r,r,1.344,picket);
      }
    });
  }
  // The small gate marked as an exit is set across the end of the path.
  span([519.67,-1244.637],[519.672,-1246.063],w=>{
    frame(0,w,-.041,.261,1.661,.062,.072,dark);
    for(let i=1;i<12;i++){
      const x=div(i,12,.022,w-.026);
      B(x-.012,-.021,.319,x+.012,.027,1.612,picket);
    }
    B(.061,-.035,.953,w-.048,.037,1.003,iron);
    notice(w*.49,1.33);
  });
}
export function yard50(){
  for(const b of boundary50)lotEdge(...b);
  for(const b of gates50)doubleGate(...b);
  for(const b of screens50)lattice(...b);
  for(const b of trellis50)pergola(...b);
  alley();
  returnWalk();
  // The east path is asphalt, with a short apron under the containers.
  B(556.66,-1239.865,.172,573.767,-1234.014,.223,foot);
  B(572.094,-1243.599,.179,576.879,-1235.671,.231,sill);
  B(545.742,-1243.452,.168,555.011,-1239.363,.226,sill);
  for(let i=0;i<5;i++){
    const x=546.026+1.821*i;
    B(x,-1243.378,.218,x+.015,-1239.372,.232,foot);
  }
}

