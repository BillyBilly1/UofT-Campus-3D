// East and west flanks frame a separate, lower glass gable above Walker
// Court. The interior spiral continues up through that roof on the north
// side of the blue gallery. Gable and stair are not plain painted roofs.
import {
  M,B,X,Y,Z,v,quad,tri,face,panel,group,place,span,emitter,rod,rodZ,
  plate,slab,rect,rim,beam,tube,edges,mix,div,airUnit,flasher,frame,
  maple,walnut,pine,alloy,iron,shell,zinc,ash,lead,soot,tau,pi,
  ice,snow,sill,black,onyx,rubber,stone,granite,ivory,lamp,cream,cedar,
  clear,highGlass,shield,blueGlass,brass,oldRed,warmWall,tile,oak,
} from './craft.js';
const plaster=new M(0xe1ded5,.0214), bone=new M(0xdbd7cb,.39),
  warm=new M(0xa86238,.0218),roof=new M(0xbebbb2,.0213),
  screen=new M(0x909594,.48),lowE=new M(0x9abdd2,-7),
  back=new M(0x7f684f,.37916);
function mylar(a,b,z,t,n) {
  B(a,-.066,z,b,.317,t,screen);
  for(let i=0;i<n;i++){
    const x=div(i,n,a,b);
    B(x,-.102,z,x+.048,.094,t,alloy);
  }
}
function flanks(){
  // Both shallow pitched returns remain visible from FPV.
  const left=[[558.294,-1040.895],[568.65,-1040.832],[568.397,-1014.398],[558.736,-1014.553]],
    right=[[596.219,-1040.441],[607.938,-1040.288],[607.861,-1020.193],[609.874,-1020.18],
      [609.768,-1014.117],[595.982,-1014.496]];
  for(let side of [0,1]){
    const p=side?right:left;
    slab(p,.067,17.79,plaster,roof);
    rim(p,17.769,18.146,.27,bone);rim(p,18.132,18.221,.326,ice);
    const a=side?597.19:559.22, u=side?605.194:567.896;
    const j=side?-1040.385:-1040.946,k=side?-1014.9:-1015.251;
    const s=side?u-1.559:a+1.597;
    const at=(x,i,z)=>v(x-.319*i,div(i,1,j,k),z);
    for(let i=0;i<16;i++){
      const b=i/16,t=(i+1)/16;
      const w=18.404+.31*(1-b),h=18.404+.31*(1-t);
      const x=at(s,b,21.335),y=at(s,t,21.335);
      quad(at(a,b,w),x,y,at(a,t,h),side?ice:snow);
      quad(x,at(u,b,w),at(u,t,h),y,side?snow:ice);
      beam(at(a,b,w),x,.076,.078,alloy,Y);beam(x,at(u,b,w),.076,.078,alloy,Y);
      if(i===0||i===15)tri(at(a,b,w),at(u,b,w),x,bone);
    }
    for(let x of [a,u]){
      quad(at(x,0,17.677),at(x,0,18.796),at(x,1,18.49),at(x,1,17.691),alloy);
      beam(at(x,0,18.719),at(x,1,18.404),.113,.105,ice,Z);
    }
    beam(at(s,0,21.345),at(s,1,21.345),.172,.237,ice,Z);
  }
}
function atrium(){
  B(568.3,-1041.1,.049,596.301,-1013.555,6.026,stone);
  B(568.513,-1040.728,6.004,596.276,-1014.919,6.181,ivory);
  for(const [a,b] of [[[568.438,-1014.847],[568.649,-1040.777]],[[596.251,-1040.405],[596.037,-1014.728]],
      [[596.074,-1014.809],[568.351,-1014.935]]]){
    span(a,b,w=>{
      B(0,0,6.02,w,.306,12.497,plaster);
      for(let i=0;i<7;i++){
        const x=div(i+.5,7,0,w);
        B(x-1.193,-.088,6.214,x+1.194,.024,10.417,back);
        for(const u of [x-1.37,x+1.37]){
          B(u-.144,-.302,6.131,u+.144,.062,11.667,ivory);
          B(u-.24,-.427,10.967,u+.24,.066,11.784,cream);
        }
      }
      B(0,-.476,11.738,w,.086,12.086,sill);
    });
  }
  const at=(f,t,z=0)=>v(568.657+f*27.561-.339*t,-1040.776+25.719*t+.368*f,12.606+5.428*(1-Math.abs(2*f-1))+z);
  for (let j=0;j<=13;j++){
    const y=j/13,b=(j+1)/13;
    for(let i=0;i<14;i++){
      const x=i/14,r=(i+1)/14;
      const p=at(x,y),q=at(r,y),m=at(x,b),n=at(r,b);
      if(i>=5&&i<9&&j<4) {
        if(j===0||j===3){
          const y=j===0?0:4/13;
          beam(at(x,y),at(r,y),.246,.283,ice,Z);
        }
        if(i===5||i===8) {
          const k=i===5?x:r;
          beam(at(k,y),at(k,b),.262,.319,silver,Z);
        }
        continue;
      }
      if(j<13) {
        quad(p,q,n,m,lowE);
        beam(p,m,.097,.141,alloy,Z);
        if(i===13)beam(q,n,.119,.177,bone,Z);
      }
      beam(p,q,.117,.146,snow,Z);
      if(j%3===1){
        beam(at(x,y,-.241),at(r,y,-.241),.18,.216,pine,Z);
        const g=at(x,y,-.339),t=at(r,y,-.329);
        const rise=12.44;
        const h=v(g.x,g.y,rise),k=v(t.x,t.y,rise);
        beam(h,k,.143,.135,zinc,Z);
        if(i>=1&&i<13)beam(h,i<7?t:g,.089,.102,alloy,Y);
        if(i>1&&i<12)rod(h,g,.046,iron,6);
      }
    }
  }
  tri(at(0,1),at(.5,1),at(1,1),shield);
  tri(at(1,0),at(.5,0),at(0,0),plaster);
  beam(at(.5,4/13),at(.5,1),.198,.184,snow,Z);
  // Split the eight-metre bay along its ridge and clip to the helix.
  // Each radial glazing bar and its kerb start at an actual gable point.
  const centre=v(582.468,-1036.932,18.034),outer=[],inner=[];
  const nodes=[[5/14,0],[.5,0],[9/14,0],[9/14,4/13],[.5,4/13],[5/14,4/13]];
  edges(nodes,([u,w],[a,b])=>{
    const n=u===a?22:11;
    for(let j=0;j<n;j++){
      const p=at(div(j,n,u,a),div(j,n,w,b));
      const dx=p.x-centre.x,dy=p.y-centre.y;
      const sc=3.493/Math.hypot(dx,dy);
      outer.push(p);
      inner.push(v(centre.x+dx*sc,centre.y+dy*sc,18.034-Math.abs(dx*sc)*.394));
    }
  });
  for(let i=0;i<inner.length;i++){
    const n=(i+1)%inner.length,p=inner[i],q=inner[n];
    quad(p,outer[i],outer[n],q,lowE);
    if(i%3===0)beam(p,outer[i],.069,.083,silver,Z);
    beam(p,q,.146,.169,bone,Z);
  }
  // Two-sided folded flashing spans from the inclined kerb to the
  // changing soffit and upper coping, leaving the risers unobstructed.
  for(let j=0;j<44;j++){
    const atEdge=(i,r,offset=0)=>{
      const p=edgeAt(i/44,r,0);
      const roof=18.034-Math.abs(p.x-582.468)*.394;
      const floor=div(i,44,12.948,19.631);
      return v(p.x,p.y,offset===0?roof:Math.max(floor-.38,Math.min(roof,floor+3.462)));
    };
    for(let r of [1.308,3.524]){
      const a=atEdge(j,r),b=atEdge(j+1,r),c=atEdge(j+1,r,1),d=atEdge(j,r,1);
      if(Math.abs(a.z-d.z)>.005||Math.abs(b.z-c.z)>.005)quad(a,b,c,d,shield);
      if(r<2){
        tri(centre,a,b,lowE);
        beam(a,b,.12,.139,bone,Z);
      }
    }
  }
  const point=(t,r)=>{const p=edgeAt(t,r,0);return v(p.x,p.y,18.034-Math.abs(p.x-centre.x)*.394);};
  tri(centre,point(1,1.308),point(0,1.308),lowE);
  for(let j=0;j<2;j++){
    const p=point(j,1.308),q=point(j,3.526),a=v(582.468,-1038.16,18.034),b=v(582.468,-1040.44,18.034);
    quad(a,p,q,b,silver);
    beam(p,q,.132,.151,snow,Z);
  }
}
// Three separate, closed flights. Every flight begins and ends against
// a surveyed court landing. The same end samples form the landing edges.
// No helical interpolation bridges a discontinuity between floors.
const rise=[6.185,12.948,19.631,27.161],steps=[44,44,50],aperture=.339;
// 138 risers per AGO. Vary the clear going and the timber skirt
// together. Endpoints are fixed by the four horizontal transfer slabs.
function edgeAt(t,r,z){
  const f=Math.max(0,Math.min(1,(3.526-r)/2.219));
  r+=f*Math.sin(pi*t)*(.287*Math.sin(tau*t+.319)-.156);
  const a=-pi*.5+aperture+t*(tau-2*aperture);
  return v(582.468+Math.cos(a)*r,-1036.932+Math.sin(a)*r,z);
}
function flight(k){
  const n=steps[k],dh=(rise[k+1]-rise[k])/n;
  const heated=k>0;
  for(let i=0;i<n;i++) {
    const f=i/n,g=(i+1)/n,z=rise[k]+i*dh,h=z+dh;
    const p=edgeAt(f,1.307,h),q=edgeAt(f,3.526,h),r=edgeAt(g,3.526,h),s=edgeAt(g,1.307,h);
    quad(p,q,r,s,i%4===0?oak:maple);
    quad(p.sub(Z.scale(dh)),q.sub(Z.scale(dh)),q,p,cedar);
    beam(p,q,.028,.031,pine,Z);
    const u=edgeAt(f,1.309,z-.466),t=edgeAt(f,3.521,z-.466);
    quad(u,edgeAt(g,1.309,h-.466),edgeAt(g,3.521,h-.466),t,heated?alloy:maple);
    for(let side of [-1,1]){
      const rad=side>0?3.527:1.303;
      const mark=(v,b)=>edgeAt(v,rad,(v===f?z:h)+b);
      const band=(lo,hi,m)=>{
        const a=mark(f,lo),b=mark(g,lo),c=mark(g,hi),d=mark(f,hi);
        if(side===1)quad(a,b,c,d,m);else quad(a,d,c,b,m);
      };
      band(-.469,1.138,heated?silver:cedar);
      const a=mark(f,1.139),b=mark(g,1.139);
      beam(a,b,.079,.107,heated?zinc:walnut,Z);
      rod(a.sub(v((a.x-582.468)*.052,(a.y+1036.932)*.052,.107)),b.sub(v((b.x-582.468)*.052,(b.y+1036.932)*.052,.107)),.04,maple,7);
      if(heated){
        band(1.139,3.29,highGlass);
        band(3.29,3.512,snow);
        if(!(i%2))beam(mark(f,1.094),mark(f,3.349),.054,.051,alloy,X);
        beam(mark(f,3.445),mark(g,3.445),.132,.124,silver,Z);
      }
    }
    if(heated){
      quad(edgeAt(f,1.311,z+3.484),edgeAt(f,3.517,z+3.484),
        edgeAt(g,3.517,h+3.484),edgeAt(g,1.311,h+3.484),snow);
      if(i%3===1)beam(edgeAt(f,1.304,z+3.497),edgeAt(f,3.524,z+3.497),.046,.083,zinc,Z);
      if(i%6===1)beam(edgeAt(f,1.642,z+3.296),edgeAt(f,3.169,z+3.296),.084,.119,lamp,Z);
    }
  }
}
function stage(k){
  const z=rise[k],point=(t,r)=>{const a=edgeAt(t,r,z);return [a.x,a.y];};
  const plan=[[581.266,-1041.291],[583.681,-1041.291],point(0,3.526),point(0,1.307),point(1,1.307),point(1,3.526)];
  slab(plan,z-.468,z,silver,pine);
  B(581.248,-1040.675,z-.177,583.712,-1040.383,z+3.421,lead);
  B(581.409,-1040.458,z+.063,583.531,-1040.332,z+2.641,back);
  frame(581.301,583.616,-1040.468,z,z+2.854,.069,.193,alloy);
  for(let j=0;j<2;j++){
    const x=581.424+1.035*j;
    panel(x,x+.993,-1040.292,z+.117,z+2.55,clear);
    B(x,-1040.351,z+.03,x+.052,-1040.217,z+2.647,alloy);
  }
  const a=edgeAt(1,1.304,z+1.094),b=edgeAt(0,1.304,z+1.094);
  beam(a,b,.144,.136,silver,Z);
  quad(a.sub(Z.scale(1.132)),a,b,b.sub(Z.scale(1.132)),silver);
  if(k===0)return;
  slab(plan,z+3.314,z+3.493,snow);
  quad(a,a.add(Z.scale(2.24)),b.add(Z.scale(2.24)),b,clear);
  const close=k===3?0:-1;
  if(close===0){
    const c=edgeAt(close,3.527,z+.033),d=edgeAt(close,1.304,z+.033);
    quad(c,d,d.add(Z.scale(3.357)),c.add(Z.scale(3.357)),shield);
    beam(c.add(Z.scale(1.069)),d.add(Z.scale(1.069)),.141,.137,silver,Z);
    beam(c,c.add(Z.scale(3.39)),.099,.102,alloy,X);
  }
}
function timberStair(){
  for(let i=0;i<3;i++)flight(i);
  for(let i=0;i<4;i++)stage(i);
}
const silver=new M(0xbac1c3,.531);
export function walkerCourt(){
  group('AGO / Walker Court · gable lights and exposed trusses');
  flanks();
  atrium();
  group('AGO / Walker Court stair through glass roof');
  timberStair();
}
