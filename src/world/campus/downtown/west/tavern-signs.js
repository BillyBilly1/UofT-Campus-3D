// Score on Queen. Survey footage #184 at 77.8–87.4 s. Graphics are
// geometric studies of the lettering, fixtures and colours in the walk.
// No photographic texture, scanned trademark or menu artwork is packed.
import {M,B,X,Y,Z,v,pi,tau,rod,rodZ,quad,tri,face,panel,span,place,
  beam,tube,div,frame,text,lead,zinc,iron,alloy,lamp,snow,black,brass} from './craft.js';
import {inscription} from './letter.js';
import {charcoal,ink,whiteMetal,tin,cable,glassLight} from './queen-joinery.js';
const backing=new M(0x29252b,.27),chalk=new M(0xe5e6e5,.394),
  pewter=new M(0xa59fa2,.371),midnight=new M(0x161419,.26),
  punch=new M(0x9a2136,.328),red=new M(0xc12c3f,.277),
  claret=new M(0x62202a,.321),copper=new M(0x9b462b,.347),
  apricot=new M(0xd48543,.381),gold=new M(0xe4af52,.378),
  green=new M(0x78852d,.304),basil=new M(0x446024,.3),crumb=new M(0xecbb81,.341),
  denim=new M(0x1e6ba2,.317),blue=new M(0x2b60a3,.351),
  banner=new M(0x211d25,.294),milk=new M(0xc9c3b9,.34),shade=new M(0x342123,.289),
  moss=new M(0x21432c,-.76),ivy=new M(0x294f35,-.76);
const bingo=[0xdb327c,0x3f7dd3,0xe3672b,0x49a64c,0xe5be36].map(c=>new M(c,.324));

// Convex front-facing decals. Each layer has a small physical separation
// so the outline and the print remain distinct after packet quantization.
function plaque(y,pts,mat){
  const [u,t]=pts[0],p=v(u,y,t);
  for(let j=1;j<pts.length-1;j++){
    const [x,z]=pts[j],[a,h]=pts[j+1];
    const k=(x-u)*(h-t)-(z-t)*(a-u);
    if(Math.abs(k)<.000005)continue;
    const q=v(x,y,z),s=v(a,y,h);
    if(k>0)tri(p,q,s,mat);else tri(p,s,q,mat);
  }
}
function oval(x,z,y,r,h,mat,n=9,angle=0){
  const c=Math.cos(angle),s=Math.sin(angle);
  plaque(y,Array.from({length:n},(_,i)=>{
    const t=tau*i/n,u=r*Math.cos(t),v=h*Math.sin(t);
    return [x+c*u-s*v,z+s*u+c*v];
  }),mat);
}
function curl(word,p,s,angle,sign,radius,w,h,paint){
  for(let j=0;j<word.length;j++){
    if(word[j]===' ')continue;
    const a=div(j,word.length-1,-angle,angle);
    const u=v(0,s*Math.sin(a),sign*Math.cos(a)),t=v(0,s*Math.cos(a),-sign*Math.sin(a));
    const centre=p.add(u.scale(radius));
    inscription(word[j],centre.sub(t.scale(.004)),t,u.scale(sign),w,h,paint);
    inscription(word[j],centre.add(t.scale(.004)).add(X.scale(.0032*s)),t,u.scale(sign),w,h,paint);
  }
}
export function saloonBlade(x,y,z){
  // Shield with clipped corners and a separate circular pendant. The
  // two faces read correctly from both directions along Queen.
  for(let sign of [-1,1]){
    const p=v(x+sign*.079,y,z-.705);
    const at=(u,t,d=0)=>p.add(v(sign*d,sign*u,t));
    const stroke=(u,t,a,b,w,m=chalk,l=.012)=>beam(at(u,t,l),at(a,b,l),.006,w,m,X);
    const disc=(u,t,r,m,d=.006,n=12)=>rod(at(u,t,d),at(u,t,d+.0046),r,m,n);
    const crest=(points,m,d,w=.012)=>{
      for(let j=1;j<points.length;j++)stroke(...points[j-1],...points[j],w,m,d);
    };
    curl('SCORE ON QUEEN',p,sign,1.517,1,.384,.072,.14,chalk);
    curl('TORONTO. ON',p,sign,1.214,-1,.384,.089,.144,chalk);
    inscription('SCORE ON QUEEN',at(0,-.566,.012),Y.scale(sign),Z,.376,.047,whiteMetal);
    // Symmetric brow and cheek bones. The crown and rosettes follow the
    // visible crest profile, rendered as simplified enamel relief.
    disc(0,.052,.183,pewter,.003,19);
    disc(0,.033,.172,midnight,.009,19);
    disc(0,-.106,.123,chalk,.014,17);
    disc(0,-.093,.117,midnight,.018,17);
    for(let s of [-1,1]){
      crest([[0,.119],[s*.061,.168],[s*.12,.163],[s*.177,.077],[s*.159,-.019],[s*.123,-.063],
        [s*.116,-.149],[s*.064,-.207],[0,-.222]],chalk,.029,.013);
      disc(.081*s,.04,.061,whiteMetal,.021);
      disc(.081*s,.04,.047,backing,.028);
      for(let j=0;j<6;j++){
        const a=tau*j/6;
        disc(.081*s+.025*Math.cos(a),.04+.024*Math.sin(a),.0119,chalk,.034,6);
      }
      stroke(.119*s,-.043,.059*s,-.072,.021,pewter,.035);
      stroke(.015*s,-.007,.032*s,-.055,.014,chalk,.033);
      crest([[0,.17],[s*.08,.194],[s*.171,.165],[s*.219,.256],
             [s*.126,.222],[s*.113,.291],[s*.051,.229],[0,.31]],chalk,.041,.014);
      for(let j=0;j<3;j++){
        const a=s*(.031+j*.051);
        disc(a,.206-.156*a*a,.017,pewter,.04,7);
      }
      stroke(.146*s,-.089,.189*s,-.078,.015);
      stroke(.133*s,-.128,.192*s,-.153,.016);
    }
    for(let j=-3;j<=3;j++){
      const u=j*.025;
      stroke(u,-.133+u*u*2.1,u,-.097+u*u*2,.014,chalk,.035);
    }
  }
}
function pint(x,y,kind){
  const at=(z,l,r,m,dy)=>{
    plaque(y-dy,[[x-l,z],[x+l,z],[x+r,z+.245],[x-r,z+.245]],m);
  };
  const l=kind?.077:.111;
  plaque(y,[[x,.904],[x-l,.957],[x-l-.049,1.235],[x+l+.049,1.235],[x+l,.957]],milk);
  at(.945,l-.012,l+.037,claret,.002);
  at(.96,l-.025,l+.019,punch,.005);
  plaque(y-.009,[[x-l+.012,.976],[x-.015,.93],[x+.017,1.199],[x-l-.021,1.2]],claret);
  oval(x,1.187,y-.013,l+.048,.035,red);
  plaque(y-.017,[[x+.031,.974],[x+.041,.977],[x+.097,1.138],[x+.072,1.141]],red);
}
function lunch(x,y,z,r){
  oval(x,z+.008,y,r,.064,shade,11);
  oval(x,z+.019,y-.003,r-.008,.048,apricot,11);
  oval(x,z+.071,y-.005,r+.012,.043,copper);
  plaque(y-.007,[[x-r-.024,z+.087],[x+.024,z+.039],[x+r+.021,z+.088],[x+.017,z+.116]],gold);
  oval(x,z+.102,y-.011,r+.008,.022,shade);
  oval(x,z+.127,y-.013,r-.012,.025,red);
  oval(x,z+.145,y-.015,r+.003,.029,basil);
  oval(x,z+.181,y-.017,r,.063,copper);
  oval(x,z+.192,y-.026,r-.011,.054,apricot);
  for(let j=0;j<7;j++){
    oval(x+r*.209*(j-3),z+.216+.012*Math.sin(2*j),y-.024,.009,.005,crumb,5);
  }
}
export function windowPosters(a,b){
  const w=b-a;
  for(let k=0;k<2;k++){
    const x=a+(k?.749:.251)*w;
    B(x-.637,.079,.852,x+.634,.091,1.903,midnight);
    const y=.067;
    pint(x,y,k);
    beam(v(x-.377,y-.008,1.587),v(x+.369,y-.008,1.129),.004,.011,copper,Y);
    if(!k){
      lunch(x-.002,.044,1.251,.217);
      for(let j=0;j<4;j++){
        oval(x-.412+j*.103,1.289+.074*Math.cos(j),.036,.063,.083,copper,9,.22*j);
        oval(x-.389+j*.103,1.295+.074*Math.cos(j),.032,.037,.046,apricot,7);
      }
      oval(x+.312,1.358,.043,.157,.071,crumb,12,.28);
      oval(x+.312,1.357,.036,.136,.066,shade,12,.28);
      for(let j=0;j<7;j++)oval(x+.23+.023*j,1.331+.036*Math.sin(5*j),.032,.013,.011,red,6);
    }else{
      for(let j=0;j<6;j++){
        const a=j*pi/3,x0=x+.273*Math.cos(a),z=1.359+.088*Math.sin(a);
        oval(x0,z,.053,.095,.074,copper,8,.48*j);
        oval(x0-.009,z+.016,.047,.079,.048,apricot,7,.48*j);
      }
      oval(x+.338,1.401,.043,.094,.074,basil);
      oval(x+.335,1.429,.035,.067,.043,milk);
      lunch(x,.041,1.285,.174);
    }
    lunch(x,.023,1.494,k?.122:.169);
    oval(x,1.763,-.004,k?.186:.145,.037,basil,11,k?.038:-.061);
    oval(x-.012,1.776,-.007,k?.152:.112,.024,green);
    B(x-.005,.011,1.696,x+.006,.022,1.842,brass);
  }
}


function hoursLine(str,x,z,w,h,material=chalk,y=-.073){
  text(str,x,y,z,w,h,material);
}
export function cornerHours(x,w){
  B(x,-.057,.253,x+w,-.039,1.35,banner);
  const p=x+w*.269,q=x+w*.764;
  hoursLine('HAPPY HOUR',p,1.176,w*.362,.105);
  hoursLine('LATE NIGHT',p,.706,w*.351,.103);
  // Visible headings and proportions only. No unrecoverable price,
  // schedule or off-camera promotion is invented here.
  for(let f of [0,-.465]){
    hoursLine('FOOD AND DRINK',p-.139,1.001+f,w*.249,.053,milk);
    for(let j=0;j<3;j++){
      const a=p-w*.165+(j===0?.13:0);
      const z=.872+f+(j===0?.191:j*.026);
      panel(a,a+.482+.121*j,-.076,z,z+.012,pewter);
    }
  }
  hoursLine('WEDNESDAY NIGHT',q,1.194,w*.387,.079);
  for(let i=0;i<5;i++){
    const z=.893+.005*Math.cos(i),a=q+(i-2)*w*.067;
    // Broad coloured outline and a face offset by two millimetres.
    for(let j=-1;j<=1;j++){
      hoursLine('BINGO'[i],a+j*.012,z,w*.051,.307,bingo[i],-.082-j*.003);
    }
  }
  for(let i=0;i<3;i++){
    const r=w*[.088,.116,.168][i];
    for(let j=0;j<4;j++){
      const t=q-r+j*r*.518;
      panel(t,t+r*.477,-.072,.424+.061*i,.44+.061*i,pewter);
    }
  }
  for(let a of [x+.062,x+w-.049])for(let h of [.296,1.307])
    rod(v(a,-.051,h),v(a,-.072,h),.021,iron,6);
}
export function menuFrames(w){
  for(let x of [.398,1.192]){
    frame(x-.342,x+.347,-.128,.769,1.306,.021,.145,cable);
    B(x-.32,-.094,.786,x+.325,-.054,1.287,ink);
    B(x-.295,-.115,.839,x+.117,-.101,1.269,snow);
    for(let j=0;j<2;j++)for(let i=0;i<11;i++){
      const a=x-.278+j*.201,z=.919+i*.029;
      panel(a,a+.145+.017*Math.cos(i*5),-.121,z,z+.009,tin);
    }
    for(let j=0;j<3;j++){
      const t=.917+j*.126;
      oval(x+.224,t,-.117,.073,.051,j===1?copper:green);
      oval(x+.224,t,-.122,.058,.042,j===1?apricot:gold);
    }
  }
  const x=2.623;
  B(1.65,-.081,.762,3.621,-.044,1.32,backing);
  hoursLine('WE',x-.59,1.05,.526,.147,denim,-.094);
  hoursLine('BJ S',x+.522,1.05,.531,.151,denim,-.095);
  oval(x,1.057,-.092,.206,.211,blue,18);
  oval(x,1.052,-.097,.165,.173,midnight,16);
  plaque(-.102,[[x-.146,1.099],[x-.03,1.141],[x+.131,1.154],[x+.065,.964],[x+.014,.957]],blue);
  plaque(-.105,[[x-.207,1.088],[x-.049,1.099],[x-.021,1.051]],chalk);
  oval(x-.033,1.105,-.108,.017,.011,ink);
  for(const s of [-1,1]){
    oval(x+.112+.024*s,1.206,-.113,.043,.042,red);
  }
  plaque(-.117,[[x+.049,1.197],[x+.113,1.088],[x+.181,1.197]],red);
  for(let t of [1.724,3.55])for(let h of [.808,1.27])
    rod(v(t,-.081,h),v(t,-.098,h),.017,iron,6);
  for(let t of [.217,w-.492]){
    const d=t<1?-.074:.121;
    const a=v(t,.097,2.992),b=v(t+d,-.217,2.937),e=b.add(v(d*.362,-.104,-.024));
    rod(a,b,.068,alloy,11,.105);rod(b,e,.13,zinc,13,.139);
    rod(e,e.add(v(.004,-.019,-.003)),.111,lamp,13,.105);
    rod(a,a.add(v(d*.042,-.097,.004)),.103,tin,11);
    for(let j=0;j<3;j++){
      const f=.111+.239*j;
      const q=b.add(e.sub(b).scale(f));
      rod(q,q.add(v(0,-.014,-.003)),.137,whiteMetal,10);
    }
  }
}
export function hedgePanel(w,z,h){
  const n=Math.max(2,Math.ceil(w/.071)),m=Math.max(1,Math.ceil((h-z)/.11));
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const p=v(div(i+.5,n,0,w),-.009,div(j+.5,m,z,h));
    const a=p.add(v(.076*Math.sin(3*i+j),-.053,.101));
    const s=v(.052,-.018,.021*Math.sin(i*3.5+j));
    quad(p.sub(Z.scale(.059)),p.add(s),a,p.sub(s),(i+j)%4?moss:ivy);
  }
}
// Four small ball-game pennants attach to the inside of the enclosure.
// Sample both the cloth folds and the printed fields at the same points.
// The bird, roundel and red accent suggest the team colours.
export function fanFlags(){
  for(const [x,y,d,k]of [[401.146,-1427.168,-pi*.43,1],[401.152,-1431.713,-pi*.427,0],
                          [403.725,-1433.328,.181,0],[408.513,-1433.264,-.075,1]]){
    place(v(x,y),v(Math.cos(d),Math.sin(d)),()=>{
      const l=v(0,0,1.357),r=v(.11,-.229,2.663);
      rod(l,r,.014,alloy,6);rod(r,r.add(Z.scale(.042)),.022,whiteMetal,6);
      const at=(u,f)=>r.add(v(.687*u-.037*f,.096*Math.sin(6.18*u+f)+.092*f,-.413*f-.054*u-.017*Math.cos(f*u*4)));
      const artwork=(t,f)=>{
        const a=t-.534,b=f-.475;
        const r=Math.hypot(a*1.617,b);
        if(a>.046&&a<.168&&b>.042&&b<.191&&Math.abs(.111-a)<.089-.087*Math.abs(b-.111))return red;
        if(a<-.05&&a>-.219&&Math.abs(b+.037)<.076+(a+.057)*.356)return chalk;
        if(a*a*2.68+(b+.087)**2<.023)return denim;
        if(Math.abs(a+.063)<.127&&Math.abs(b)<.212)return blue;
        if(k&&r<.418)return r>.362||r<.215?chalk:milk;
        if(!k&&r>.141&&r<.283)return chalk;
        return blue;
      };
      for(let j=0;j<19;j++)for(let i=0;i<13;i++){
        const a=j/19,b=(j+1)/19,u=i/13,l=(i+1)/13;
        const m=artwork((a+b)/2,(u+l)/2);
        quad(at(a,l),at(b,l),at(b,u),at(a,u),m);
        quad(at(a,u),at(b,u),at(b,l),at(a,l),m);
      }
      rod(at(0,0),at(0,1),.009,snow,5);
    });
  }
}
// The high, square post is inside the planter, not on the sidewalk.
export function gardenSign(){
  const x=401.007,y=-1428.734,z=3.336,width=.534,depth=.849;
  place(v(x,y),X,()=>{
    B(-.06,-.06,.063,.06,.06,z+.176,midnight);
    B(-.072,-.072,z-.173,.072,.072,z,ink);
    B(-width/2,-depth/2,z,width/2,depth/2,z+1.802,backing);
    B(-width/2-.015,-depth/2-.018,z+1.778,width/2+.016,depth/2+.017,z+1.837,midnight);
    for(let [c,d,w]of [[v(-width*.5-.004,0),Y.scale(-1),depth],[v(width*.5+.004,0),Y,depth],
      [v(0,-depth*.5-.004),X,width],[v(0,depth*.5+.004),X.scale(-1),width]]){
      place(c,d,()=>{
        frame(-w/2,w/2,-.021,z,z+1.802,.031,.033,ink);
        const r=w*.18;
        for(let j=0;j<3;j++){
          const h=z+1.463-j*.424;
          for(let t of [-1,0,1]){
            text('BAR'[j],t*.019,-.024+t*.003,h,2*r,.328,chalk);
          }
        }
        B(-r,-.018,z+.139,r,.008,z+.346,milk);
        for(let s of [-1,1])rod(v(s*r,-.004,z+.244),v(s*r,-.021,z+.244),.099,milk,11);
        B(-.028,-.024,z+.233,.027,-.02,z+.301,punch);
        B(-r*.81,-.023,z+.186,r*.81,-.019,z+.211,basil);
        for(let a of [-.371,.366])if(Math.abs(a)<w*.5)for(let h of [z+.042,z+1.752])
          rod(v(a,.003,h),v(a,-.021,h),.011,alloy,6);
      });
    }
  });
}
// Large monochrome pavement print inside the gate. Fine typography
// and the exact internal artwork cannot be identified in the footage.
export function patioThreshold(){
  const x=405.512,y=-1432.281;
  B(x-.762,y-1.125,.251,x+.765,y+1.145,.261,pewter);
  for(let k of [-1,1]){
    for(let t of [.681,.709])B(x+t*k-.009,y-1.113,.26,x+t*k+.011,y+1.109,.265,backing);
    for(let t of [.928,.953])B(x-.695,y+t*k-.014,.26,x+.694,y+t*k+.014,.266,backing);
    for(let j=0;j<8;j++){
      const b=.511-.054*j;
      const q=v(x+k*b,y+.869,.266),l=v(x+k*(b+.039),y+.804,.266),r=v(x+k*(b+.008),y+.797,.266);
      if(k>0)tri(q,r,l,backing);else tri(q,l,r,backing);
    }
  }
  const at=(a,r)=>v(x+r*Math.cos(a),y+r*Math.sin(a),.268);
  for(let j=0;j<24;j++){
    const a=tau*j/24,b=tau*(j+.92)/24;
    quad(at(a,.424),at(a,.559),at(b,.559),at(b,.424),ink);
    quad(at(a,.602),at(a,.634),at(b,.634),at(b,.602),ink);
  }
  for(let k of [-1,1]){
    const c=v(x+.146*k,y+.074,.269);
    rod(c,c.add(Z.scale(.006)),.116,ink,8);
    rod(c.add(Z.scale(.006)),c.add(Z.scale(.01)),.066,pewter,7);
    const a=v(x+.062*k,y-.276,.269),b=v(x+.283*k,y-.013,.269);
    beam(a,b,.006,.046,ink,Z);
  }
  inscription('SCORE',v(x,y-.767,.271),X,Y,.949,.157,ink);
  B(x-.138,y-.214,.267,x+.126,y-.128,.271,backing);
}

