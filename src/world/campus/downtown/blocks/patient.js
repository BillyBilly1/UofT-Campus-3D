// 175 Elizabeth. Projection and setback levels from 2499@50H_SOUTH_3#47.
// B+H, the hospital's inauguration and bridge photos, and the 2025 aerial
// establish the yellow soffits, north stair, planters and shifting west folds.
// Transparent panels have a separate floor edge, occupied depth and blind.
import { v,M,B,group,quad,plate,sides,rod,pole,basis,frame,two,iron,steel,zinc,ink,white,dark,emitter } from '../geometry.js';
import { vision,clear,safety,lettering,light,door,satin,ivory,led,wire,louvre,fan,ceramic } from './parts.js';
import { raised } from '../architecture/sign.js';
import { terrace,topStorey } from './psc-garden.js';
import { publicDoor } from './patient-plan.js';

const yellow=new M(0xf4ba13,.32), honey=new M(0xec9902,.315),main=new M(0x29405b,.393),
  joint=new M(0x202d36,.421),blue=new M(0x1a76bd,.385),shadow=new M(0x475569,.41),
  frosted=new M(0x92a9b3,.353),soft=new M(0xecf2ee,.409),sill=new M(0x606369,.403),
  wall=new M(0x435562,.33),lit=new M(0xd4e2dd,.75),lintel=new M(0x2a3c50,.38),
  oak=new M(0xaa8853,.0218),cloud=new M(0xe3e1d9,.0214);
const steps=[0x2189ce,0x4957c4,0x804ebb,0xbe3f83,0xce3a64,0xc73844,0xd34328,0xe55a1e,
  0xf48819,0xf69818,0xf3b30d,0xeac623,0xc7c72d,0x94ba3f,0x79b457,
  0x43a38b,0x0ba4a6,0x0084ae,0x3073b2,0x3654b1,0x534cb1,0x6845a5].map(c=>new M(c,.642));
const slab=[.207,5.39,10.179,15.579,20.07,25.049,...Array.from({length:17},(_,i)=>25.049+(topStorey-25.049)*(i+1)/17)];
const front=[1226.632,-725.246],end=[1227.536,-796.148];
const east=[[1259.393,-797.119],[1259.286,-773.35],[1256.98,-773.36],[1256.426,-725.11]];
// Entrance lettering, kickplates and outlets after the Forge Media
// close-ups and opening-day view. The yellow returns sit inside glass
// shoulders rather than extending over the pavement around the corner.
function entrance(){
  const f=frame(...publicDoor),w=f.width;
  const charcoal=new M(0x1b2428,.348),glint=new M(0xd0d3cf,.423),
    red=new M(0xb93c30,.618),bronze=new M(0x9e7126,.289);
  const left=1.236,right=8.878,rear=1.52,base=.225;
  f.cap(.75,9.26,-2.254,1.68,base,cloud);
  for(const [a,b,side,k] of [[0,1.035,1.035,1],[9.111,w,9.111,-1]]){
    f.wall(a,b,0,.196,5.401,clear);
    f.box(a,-.039,.139,b,.063,.341,charcoal);
    f.rail(a,b,-.036,.088,2.625,2.672,charcoal);
    const x=side-k*.026;
    const p=(d,z)=>f.p(x,d,z);
    quad(p(-1.158,.216),p(.017,.216),p(.017,4.082),p(-1.158,4.082),clear);
    f.box(x-.029,-1.197,.18,x+.037,.053,.311,charcoal);
    f.box(x-.029,-.053,.198,x+.029,.071,5.394,joint);
    f.box(x-.035,-1.244,.197,x+.035,-1.161,4.245,joint);
    f.box(x-.056,-1.227,.155,x+.054,-1.166,4.239,ivory);
    f.box(x-.024,-1.19,2.61,x+.021,.078,2.666,joint);
  }
  for(const [u,k] of [[left,-1],[right,1]]){
    const a=u+k*.034,b=u+k*.138;
    f.box(Math.min(a,b),-1.156,.193,Math.max(a,b),rear+.011,4.122,bronze);
    for(const [d,e] of [[-1.156,-.596],[-.579,.875],[.892,1.498]]){
      for(const [z,t] of [[.37,2.061],[2.078,4.111]]){
        const p=u+k*.04;
        f.box(Math.min(u,p),d,z,Math.max(u,p),e,t,yellow);
      }
    }
    f.box(u-.044,-1.175,.18,u+.052,1.531,.362,charcoal);
    f.box(u-.05,-1.227,.338,u+.051,-1.134,4.151,yellow);
    f.box(u-.033,1.459,.174,u+.033,1.588,4.156,joint);
    f.box(u-.047,-1.256,.158,u+.051,-1.184,4.197,ivory);
  }
  // Recessed duplex outlet with its hinged cover.
  f.box(right-.049,-.953,.493,right+.015,-.673,.675,wire);
  f.box(right-.068,-.929,.508,right-.033,-.813,.663,ivory);
  f.box(right-.092,-.8,.528,right-.049,-.691,.656,steel);
  for(const h of [.551,.621]){
    rod(f.p(right-.071,-.871,h),f.p(right-.076,-.871,h),.028,ink,9);
    for(const a of [-.882,-.86])f.box(right-.082,a-.003,h-.009,right-.076,a+.003,h+.009,satin);
  }
  const d=rear-.001;
  const pane=(a,b,leaf)=>{
    f.wall(a,b,d,base,3.154,clear);
    for(const t of [0,.054,.108,.162]){
      for(let x=a+.041;x<b-.031;x+=.072){
        const side=.011;
        f.wall(x-side,x+side,d-.009,1.363+t-side,1.363+t+side,ceramic);
      }
    }
    if(!leaf){
      const u=(a+b)/2;
      for(let i=0;i<14;i++){
        const v=k=>f.p(u+.071*Math.cos(k*Math.PI/7),d-.016,1.793+.071*Math.sin(k*Math.PI/7));
        rod(v(i),v(i+1),.006,white,5);
      }
      rod(f.p(u-.052,d-.016,1.84),f.p(u+.048,d-.016,1.746),.008,white,5);
      for(let i=0;i<3;i++)f.wall(u-.129,u+.129,d-.013,1.65-i*.027,1.662-i*.027,ceramic);
    }
  };
  f.wall(left,right,1.512,3.142,4.203,clear);
  pane(left+.029,1.76,false);pane(8.339,right-.028,false);
  for(const [k,centre] of [2.873,5.049,7.225].entries()){
    const l=centre-1.052,r=centre+1.052;
    for(const u of [l,r]){
      f.box(u-.022,d-.038,.219,u+.022,d+.046,4.139,joint);
      f.box(u-.036,d-.073,3.033,u+.033,d+.085,3.241,satin);
    }
    f.box(l,d-.059,3.048,r,d+.039,3.171,glint);
    f.box(l,d-.062,.221,r,d+.058,.257,satin);
    for(const s of two){
      const center=centre+s*.518;
      const u=centre+s*.058;
      pane(center-.49,center+.49,true);
      f.box(centre+s*.022-.012,d-.021,base,centre+s*.022+.012,d+.022,3.054,satin);
      for(const z of [.293,1.369,2.916])
        rod(f.p(u,d-.099,z),f.p(u,d+.101,z),.016,satin,8);
      for(const h of [d-.098,d+.096]){
        rod(f.p(u,h,.271),f.p(u,h,3.024),.016,glint,8);
        rod(f.p(u+s*.033,h,1.218),f.p(centre+s*.973,h,1.218),.014,glint,8);
      }
      f.box(center-.068,d-.064,2.99,center+.183,d+.014,3.044,satin);
      raised(f,'SickKids',center,d-.017,1.683,.492,.122,white,'bold',.004);
      if(k===1)f.box(u-.016,d-.117,1.449,u+.016,d-.093,1.523,red);
    }
  }
  f.box(1.034,1.471,3.131,8.996,1.59,3.202,joint);
  f.box(.999,-1.217,4.095,9.147,1.666,4.244,yellow);
  f.box(.961,-1.287,4.079,9.191,-1.204,4.838,soft);
  for(const a of [1,9.145])f.box(a-.039,-1.269,4.091,a+.04,1.642,4.838,soft);
  f.box(.967,-1.186,4.789,9.17,1.711,4.871,satin);
  for(let i=1;i<7;i++){
    const x=1.01+1.17*i;
    f.box(x,-1.209,4.087,x+.009,1.446,4.109,bronze);
    if(i%2===1)f.wall(x,x+.007,-1.293,4.08,4.821,ivory);
  }
  for(const d of [-1.083,.786])light(f,1.372,8.779,d,4.073);
  f.wall(1.056,8.983,.008,4.189,5.359,clear);
  for(let a=1.076;a<9;a+=1.58)f.box(a-.017,-.039,4.192,a+.017,.053,5.401,joint);
  f.box(5.761,-1.193,4.84,8.622,-1.084,4.906,sill);
  raised(f,'SickKids',7.211,-1.238,4.885,2.754,.783,wire,'bold',.171);
  raised(f,'SickKids',7.211,-1.256,4.885,2.754,.783,glint,'bold',.02);
  raised(f,'175 ELIZABETH ST',7.204,-1.357,4.426,2.756,.206,sill,'medium',.077);
  raised(f,'175 ELIZABETH ST',7.204,-1.369,4.426,2.756,.206,steel,'medium',.016);
  f.box(8.362,-.433,.19,8.549,-.264,1.449,steel);
  f.box(8.375,-.446,.193,8.528,-.432,1.449,satin);
  f.box(8.534,-.397,1.017,8.581,-.302,1.391,ink);
  f.box(8.531,-.435,1.127,8.591,-.354,1.223,red);
  f.wall(8.513,8.557,-.455,1.152,1.196,red);
  f.box(8.344,-.447,1.443,8.551,-.247,1.473,zinc);
  for(const [l,r,d] of [[1.467,8.624,1.266],[7.153,8.947,-.59]]){
    f.cap(l,r,d,d+.253,base+.006,wire);
    for(let a=l+.019;a<r-.027;a+=.041)f.cap(a,a+.026,d,d+.253,base+.011,glint);
    for(const offset of [.006,.127,.241])f.cap(l,r,d+offset,d+offset+.012,base+.014,steel);
  }
  // Vestibule, two pairs of yellow fire doors and a blue accent stair.
  f.cap(-1,w+1,1.483,8.314,.203,cloud);
  f.wall(-.85,w+.75,8.3,.192,5.61,ivory);
  f.box(1.7,7.54,.175,5.28,7.79,3.322,yellow);
  for(const a of [2.013,3.461,4.934])f.box(a-.035,7.46,.206,a+.035,7.589,3.244,satin);
  for(const s of [3.304,3.602])f.box(s,7.409,.497,s+.025,7.51,2.629,steel);
  f.box(6.039,5.238,.191,9.107,6.128,1.119,cloud);
  f.box(5.978,5.143,1.036,9.195,6.184,1.193,oak);
  for(const a of [1.483,8.761])rod(f.p(a,3.137,.175),f.p(a,3.137,5.422),.324,cloud,20);
  for(const d of [3.62,5.39,7.14])light(f,.019,9.924,d,5.207);
  emitter(f.p(4.98,-.618,3.989),6,51,0xffe8c1);
}
function lobby(a,b,n,glass,second=false){
  const f=frame(a,b),w=f.width;
  const base=second?5.359:.127;
  f.wall(0,w,0,base,10.179,glass?clear:frosted);
  if(glass){
    f.wall(-.02,w+.02,4.24,base,10.108,wall);
    f.cap(0,w,0,4.322,base+.051,ivory);
    f.cap(w,0,0,4.305,10.15,ceramic);
    for(let i=0;i<n;i++){
      const x=w*(i+.5)/n;
      if(i%3===1)light(f,x-1.268,x+1.278,2.96,9.835);
      if(i%5===1)rod(f.p(x,2.213,base),f.p(x,2.213,10.19),.321,cloud,18);
      if(i%5===2&&!second){
        f.box(x-1.708,2.68,.213,x+1.456,3.293,.567,ink);
        f.box(x-1.74,2.632,.535,x+1.479,3.293,.625,oak);
      }
    }
  }
  for(let i=0;i<=n;i++){
    const x=w*i/n;
    f.box(x-.028,-.061,base,x+.028,.118,10.201,joint);
    if(glass)f.box(x-.034,.134,base,x+.035,.29,10.112,satin);
  }
  for(const z of [2.589,5.381,7.781,9.814])if(z>base+.1)
    f.box(0,-.044,z,w,.107,z+.058,joint);
  if(glass)f.rail(0,w,-.813,.042,9.995,10.213,yellow);
}
function colourStair(f,i,x,t,offset){
  const h=slab[i+1]-slab[i],l=x+.126,r=t-.126,z=slab[i];
  const d=offset+.897;
  const hue=steps[i];
  f.wall(x,t,d+2.94,z-.051,z+h+.028,hue);
  for(const k of [0,1]){
    const g=z+h*.5*k,u=k?r:l,b=k?l:r,back=d+1.38*k;
    const p=(a,e,s)=>f.p(u+(b-u)*a,back+e,g+h*.5*a+s);
    for(let j=0;j<13;j++){
      const a=j/13,c=a+1/13;
      const top=h/26;
      quad(p(a,0,0),p(a,1.29,0),p(a,1.29,top),p(a,0,top),hue);
      quad(p(a,0,top),p(a,1.29,top),p(c,1.29,0),p(c,0,0),ceramic);
    }
    quad(p(0,-.082,-.2),p(1,-.082,-.2),p(1,-.082,.52),p(0,-.082,.52),hue);
    rod(p(0,-.058,1.074),p(1,-.058,1.074),.029,satin,7);
    rod(p(0,-.081,-.132),p(1,-.081,-.132),.029,led,7);
    for(let j=0;j<=16;j++)rod(p(j/16,-.061,.347),p(j/16,-.061,1.074),.014,satin,5);
    f.box(b-.731,back-.074,g+h*.5-.154,b+.743,back+1.404,g+h*.5,hue);
  }
}
function wallRun(a,b,k,n,type,slices){
  const f=frame(a,b),w=f.width,z=slab[k],t=slab[k+1],h=t-z;
  const frontWest=type==='west',shaft=type==='stair',spine=type==='north'||type==='east';
  const lightline=frontWest||type==='fold';
  const pitch=w/n;
  const ledge=shaft?.119:frontWest||spine?.858:.712;
  f.wall(0,w,.022,z+ledge,t,vision);
  f.box(0,-.059,z,w,.173,z+ledge,spine?shadow:lintel);
  f.rail(0,w,-.112,.041,z+ledge-.019,z+ledge+.054,joint);
  if(shaft){
    colourStair(f,k,.31,w-.61,0);
    for(const r of [.08,.924])f.box(.12,r,z-1.14,.48,r+.42,z+h,satin);
    f.box(w-.39,-.19,z,w-.075,.157,t,steps[k]);
  }else{
    const depth=Math.min(3.82,1.682+.155*w);
    f.cap(0,w,-.051,depth,z+ledge-.012,ivory);
    f.cap(w,0,.034,depth,t-.15,ceramic);
    f.wall(0,w,depth,z+.1,t,main);
    for(let j=0;j<n;j+=3){
      const l=j*pitch,r=Math.min(w,l+pitch*3);
      const c=(l+r)/2;
      f.box(l-.042,.198,z+.03,l+.018,depth+.014,t-.031,spine?frosted:ivory);
      f.wall(l+.04,r-.04,depth-.044,z+ledge+.02,t-.335,(j+k)%8<2?lit:wall);
      if((j+k)%5!==1 && r-l>1.32)light(f,l+.281,r-.182,depth*.72,t-.22);
      if(k<=8 && r-l>2.57){
        f.box(c-.972,.967,z+.824,c+.885,1.586,z+.894,oak);
        for(const u of [c-.846,c+.741])f.box(u-.041,1.079,z+.13,u+.041,1.446,z+.834,steel);
        f.box(c-.481,1.213,z+.908,c+.236,1.29,z+1.346,ink);
        f.box(c+.452,1.151,z+.88,c+.623,1.366,z+1.298,steps[k+5]);
      }
      if((j+2*k)%11===3){
        for(let a=l+.115;a<r-.138;a+=.114)f.wall(a,a+.072,.181,z+ledge+h*.11,t-.04,ivory);
      }
    }
  }
  for(let j=0;j<=n;j++){
    const u=pitch*j;
    f.box(u-.025,-.065,z,u+.025,.176,t,joint);
    if(!shaft && j>0 && j<n){
      const pier=spine?j%2===1:j%3===0||lightline&&j%4===1;
      if(pier){
        const col=!spine && k<8 && (j===1||type==='fold')?yellow:soft;
        const w0=spine?.222:.132;
        f.box(u-w0,-.267,z,u+w0,-.041,t,col);
        f.box(u-w0+.012,-.282,z+.084,u+w0-.011,-.244,t-.076,spine&&((k+j)%5<2)?frosted:col);
      }
    }
  }
  if(shaft||k===2||type==='fold'&&k<6)f.box(0,-.072,z+h*.561,w,.071,z+h*.561+.045,joint);
}


function topPlan(k){
  const lo=k<5;
  const x=lo?front:[1230.564,-725.228];
  const q=lo?[1229.616,-745.858]:k<9?[1230.632,-740.502]:[1230.652,-745.042];
  const r=lo?[1227.364,-757.742]:k<9?[1227.364,-757.742]:[1227.38,-762.248];
  return [end,...east,x,q,r];
}
function lantern(){
  terrace(topPlan(20));
}
// The municipal section (2020, TE report p.12) gives seven truss bays and
// 1.65 m rise. The as-surveyed 2026 plan keeps its mid-street change of
// bearing and 15.4 m roof. The soffit therefore slopes under a level fascia.
// The returned edges meet the bridge at a kink. The old continuous
// L3 curtain cut through both door leaves. Carry the slab to the
// interior walls and wrap the two daylight reveals individually.
function eastOpening(plan,i){
  const a=plan[i],b=plan[i+1],u=i===5?-741.61:-747.692;
  const p=[a[0]+(b[0]-a[0])*(u-a[1])/(b[1]-a[1]),u];
  if(i===5)wallRun(a,p,2,10,'west');
  else wallRun(p,b,2,9,'fold');
  const f=i===5?frame(p,b):frame(a,p);
  f.box(0,-.044,10.161,f.width,.53,10.765,shadow);
  f.box(0,-.053,14.839,f.width,.48,15.585,main);
  const j=i===5?0:f.width;
  f.box(j-.077,-.153,10.168,j+.075,.362,15.59,satin);
}
function terminal(east) {
  const a=east?1229.336:1181.84,b=east?1229.003:1181.92;
  const l=east?-747.692:-745.062,r=east?-741.61:-739.044;
  const end=east?1234.223:1178.102,z=east?10.778:9.128;
  const g=[[a,l],[end,l],[end,r],[b,r]];
  plate([g],z,cloud);
  plate([g],14.873,ivory,true);
  for(const [i,y,x] of [[0,l,a],[1,r,b]]){
    const x0=Math.min(x,end),x1=Math.max(x,end);
    B(x0,y-.058,z-.621,x1,y+.064,15.559,soft);
    const side=i?-1:1;
    for(const h of [.183,1.081,3.237]){
      const q=h===1.081?blue:satin;
      B(x0,y+side*.071-.019,z+h,x1,y+side*.071+.019,z+h+.108,q);
    }
    rod(v(x,y+side*.098,z+.847),v(end,y+side*.098,z+.847),.034,satin);
  }
  const f=east?frame([end,l],[end,r]):frame([end,r],[end,l]),w=f.width;
  f.box(0,0,z-.079,w,.128,14.902,ceramic);
  f.wall(.479,w-.424,-.018,z+.263,z+3.282,wall);
  f.box(.469,-.248,z+.01,.575,.013,z+3.331,ivory);
  f.box(w-.511,-.248,z+.01,w-.412,.013,z+3.331,ivory);
  f.box(.466,-.248,z+3.25,w-.412,.013,z+3.447,ivory);
  light(f,1.102,w-1.14,-1.157,14.79);
}
function skywalk(){
  group('B2-19 • SickKids / level 3 Elizabeth bridge · TO2499');
  terminal(false);
  terminal(true);
  const plan=[[1181.84,-745.062],[1206.209,-745.406],[1229.336,-747.692],[1229.003,-741.61],[1206.392,-739.393],[1181.92,-739.044]];
  const curve=(s,side,z)=>{
    const j=s<.515?0:1,offset=j?(s-.515)/.485:s/.515;
    const [x,y]=plan[j],[a,b]=plan[j+1],[u,t]=plan[5-j],[c,d]=plan[4-j];
    return v((x+(a-x)*offset)*(1-side)+(u+(c-u)*offset)*side,
      (y+(b-y)*offset)*(1-side)+(t+(d-t)*offset)*side,z);
  };
  const bottom=s=>8.529+1.65*Math.min(1,Math.max(0,(s-.105)/.711));
  const levels=[0,.105,.515,.816,1];
  for(let i=1;i<levels.length;i++){
    const a=levels[i-1],b=levels[i],z=bottom(a),t=bottom(b);
    quad(curve(a,1,z),curve(b,1,t),curve(b,0,t),curve(a,0,z),yellow);
    quad(curve(a,0,z+.599),curve(b,0,t+.599),curve(b,1,t+.599),curve(a,1,z+.599),cloud);
    for(let k=0;k<=20;k++){
      const d=k/20;
      rod(curve(a,d,z-.009),curve(b,d,t-.009),.016,honey,5);
    }
  }
  plate([plan],14.873,ivory,true);
  plate([plan],15.579,satin);
  const panel=[0,...Array.from({length:31},(_,i)=>(i+1)/32),.105,.515,.816,1].sort((a,b)=>a-b);
  for(const sign of [0,1]){
    const side=d=>sign?(1-d):d;
    for(let k=1;k<panel.length;k++){
      const a=sign?panel[k]:panel[k-1],b=sign?panel[k-1]:panel[k];
      const z=bottom(a),t=bottom(b);
      const face=(lo,hi,add,m,d=0)=>{
        quad(curve(a,side(d),lo+(add?z:0)),curve(b,side(d),lo+(add?t:0)),
          curve(b,side(d),hi+(add?t:0)),curve(a,side(d),hi+(add?z:0)),m);
      };
      face(.005,.847,true,shadow);
      face(.018,.102,true,joint,-.009);
      face(14.663,15.571,false,shadow);
      face(15.46,15.588,false,ivory,-.008);
      quad(curve(a,sign,z+.839),curve(b,sign,t+.839),curve(b,sign,14.673),curve(a,sign,14.673),safety);
      if(k>1&&Math.abs(a-b)<.014)continue;
      rod(curve(a,sign,z-.023),curve(a,sign,15.586),.043,joint,6);
      for(let j=1;j<8;j++){
        const u=a+(b-a)*j/8,h=bottom(u);
        rod(curve(u,side(-.003),14.717),curve(u,side(-.003),15.447),.013,satin,4);
        rod(curve(u,side(-.003),h+.195),curve(u,side(-.003),h+.829),.013,satin,4);
      }
      rod(curve(a,side(.054),z+1.73),curve(b,side(.054),t+1.73),.028,satin,6);
      rod(curve(a,side(.169),14.827),curve(b,side(.169),14.827),.036,led,6);
    }
    const line=(u,z)=>curve(u,side(.072),z);
    for(let j=0;j<14;j++){
      const a=.022+.942*j/14,b=.022+.942*(j+1)/14;
      const z=j%2?bottom(a)+.848:14.831,t=j%2?14.831:bottom(b)+.848;
      rod(line(a,z),line(b,t),.131,satin,8);
      rod(line(a,z+.121),line(b,t+.121),.022,wire,6);
    }
  }
  for(let k=0;k<32;k++){
    const a=(k+.3)/32;
    rod(curve(a,.002,bottom(a)-.01),curve(a,.998,bottom(a)-.01),.039,honey,6);
  }
  for(let k=0;k<11;k++){
    const a=.01+k*.089;
    rod(curve(a,.321,14.774),curve(a+.082,.68,14.774),.057,led,6);
  }
  for(const s of [.263,.794])emitter(curve(s,.5,14.399),9.15,29,0xffefcc);
  for(const s of [.017,.979]){
    const a=curve(s,s>.5?1:0,0),b=curve(s,s>.5?0:1,0);
    const f=frame([a.x,a.y],[b.x,b.y]),w=f.width,z=bottom(s)+.603;
    for(const start of [.09,w/2+.104])door(f,start,start+w/2-.183,0,z,2.568,satin,'push');
    // The paired stiles stop 63 and 74 mm from the centre line.
    // Close that slot with a full post and return the head sign to the face.
    f.box(w/2-.063,-.067,z-.004,w/2+.074,.065,z+2.557,satin);
    f.box(w/2-.047,-.076,z+.011,w/2+.057,-.067,z+2.548,joint);
    for(const h of [1.07,1.4])f.box(w/2-.039,-.111,z+h,w/2+.052,-.065,z+h+.037,steel);
    f.wall(0,w,.023,z+2.568,14.88,clear);
    f.box(0,-.133,z+2.556,w,.133,z+2.812,ivory);
    f.box(w/2-.128,-.227,z+1.03,w/2+.117,-.094,z+1.477,blue);
  }
  // East hospital link is a short enclosed connection across the joint to
  // 686 Bay. Its access is internal. No additional street-level support.
  B(1259.033,-789.031,10.163,1260.184,-782.915,15.418,shadow);
  for(const y of [-789.045,-782.901]){
    const f=frame([1259.173,y],[1260.12,y]);
    f.wall(0,f.width,y< -786?-.02:.02,10.759,14.887,vision);
    for(const x of [.049,.491,.909])f.box(x-.035,-.046,10.295,x+.036,.044,15.444,satin);
  }
}
function elmEntry(){
  const f=frame(end,east[0]);
  const a=2.572,b=10.117;
  lobby(end,[f.p(a,0,0).x,f.p(a,0,0).y],2,true);
  lobby([f.p(b,0,0).x,f.p(b,0,0).y],east[0],14,true);
  f.wall(a,b,0,3.111,10.17,clear);
  f.wall(a,b,4.087,.197,10.159,wall);
  f.cap(a,b,-.126,4.116,.214,cloud);
  for(const x of [a,b]){
    f.box(x-.115,-.17,.167,x+.113,.211,10.187,soft);
    f.wall(x===a?x:x-1.07,x===a?x+1.074:x,.045,.207,3.111,clear);
  }
  for(const x of [3.653,6.375])door(f,x,x+2.585,.015,.215,2.912,joint,'push');
  f.box(6.192,-.236,.184,6.409,.198,3.625,ivory);
  f.box(6.211,-.296,1.149,6.393,-.232,1.599,blue);
  f.box(a-.544,-2.352,3.353,b+.552,.416,3.788,yellow);
  f.box(a-.598,-2.374,3.711,b+.641,.423,3.83,joint);
  for(const x of [3.348,6.456,9.321]){
    light(f,x-.861,x+.835,-1.519,3.339);
    f.box(x-.044,-.13,3.71,x+.044,.111,10.184,joint);
  }
  for(const z of [5.353,7.84,9.993])f.box(a,-.031,z,b,.052,z+.055,joint);
  lettering(f,'88 ELM',6.373,-2.391,3.383,1.6,.279,ink);
  f.box(a,-.811,9.994,b,.036,10.214,yellow);
  emitter(f.p(6.407,-1.518,3.241),5.1,17,0xffebc4);
}
export function patientSupport(){
  group('B2-19 • SickKids / 175 Elizabeth entrance · TO2499');
  const foot=topPlan(0);
  elmEntry();
  for(const i of [1,2,3,4,5]){
    const a=foot[i],b=foot[i+1],n=Math.max(2,Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])/1.61));
    lobby(a,b,n,i===0||i===5||i===4);
  }
  lobby(foot[6],publicDoor[0],2,true);
  lobby(...publicDoor,6,true,true);
  entrance();
  lobby(foot[7],foot[0],24,true);
  const west=frame(foot[7],foot[0]);
  for(let j=0;j<7;j++){
    west.box(1.6+j*5.83,-1.36,.152,1.6+j*5.83+.28,-1.059,10.36,ceramic);
  }
  west.box(0,-1.511,9.79,west.width,.034,10.215,yellow);
  for(let j=0;j<13;j++)light(west,.42+j*2.93,2.19+j*2.93,-.834,9.782);
  plate([foot],10.168,ivory);
  group('B2-19 • SickKids / folded curtain and colour stair · TO2499');
  for(let k=2;k<22;k++){
    const plan=topPlan(k);
    if(k===5 || k===9){
      plate([topPlan(k-1)],slab[k]-.003,yellow);
      plate([plan],slab[k],yellow,true);
    }
    for(let i=0;i<8;i++){
      const a=plan[i],b=plan[(i+1)%8];
      if(k===2&&(i===5||i===6))eastOpening(plan,i);
      else if(i===5 && k>=5){
        const q=[a[0]*.64+b[0]*.36,a[1]*.64+b[1]*.36];
        wallRun(a,q,k,4,'north');
        wallRun(q,b,k,7,'stair');
      }else{
        const bays=[20,15,2,30,17,13,11,22];
        wallRun(a,b,k,bays[i],['elm','east','east','east','north','west','fold','west'][i]);
      }
    }
  }
  group('B2-19 • SickKids / elevated gardens and screens · TO2499');
  lantern();
  skywalk();
}
