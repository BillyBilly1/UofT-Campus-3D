import { redeemer as porch } from '../../../../simulation/campus/bloor.js';
import {
  B,
  M,
  X,
  Y,
  v,
  rod,
  face,
  place,
  group,
  tri,
  pair,
  lead,
  zinc,
  brass,
  cream,
  ash,
  emitter,
  quad,
  panel,
} from '../bloor/detail.js';
import { paving } from './avenue.js';
import { typeLine } from '../bloor-annex/shop-type.js';

// The three portals, rose within the central lancet and open bellcote follow
// ERA's photographs. Local -Y is toward Bloor. See docs/bloor-redeemer.md.
const rubble = new M(0x756c60, 0.0216), sill = new M(0xb09c81, 0.0212),
  slate = new M(0x65676b, 0.29), joint = new M(0x584f47, 0.0212),
  door = new M(0x913d2d, 0.0218), raised = new M(0xb25940, 0.0218),
  endgrain = new M(0x54251d, 0.0218), glass = new M(0x29323e, 0.38),
  iron = new M(0x252727, 0.42), granite = new M(0xaaa5a2, 0.0214),
  basalt = new M(0x393b40, 0.34), rail = new M(0xa7a9ac, 0.53), globe = new M(0xfff4e0, 1.16);
const stone = [0x9a8b76,0x968672,0xaa9b86,0x887764,0x978672,0xae9a83].map(c=>new M(c,0.0216));
const dressed = [0xbda98d,0xc1aa8a,0xcab899,0xb8a187,0xd1c1aa].map(c=>new M(c,0.0212));
const panes = [0x334151,0x3d4f5c,0x323944,0x525967,0x33494a,0x493b42].map(c=>new M(c,0.38));
const landing=1.628, pi=Math.PI;
function bead(x,y,z,r,m,n=10) {
  for(let j=0;j<6;j++){
    const a=j*pi/6,b=a+pi/6;
    rod(v(x,y,z-r*Math.cos(a)),v(x,y,z-r*Math.cos(b)),Math.max(.002,r*Math.sin(a)),m,n,Math.max(.002,r*Math.sin(b)));
  }
}
// Projected stone joints, a split-face relief and an occasional chipped corner.
function courses(w,z,top,peak=0,offset=0) {
  const h=top-z,rows=Math.ceil(h/.268);
  let code=71+rows;
  const vary=()=>((code=code*48271%2147483647)/2147483647);
  for(let j=0;j<rows;j++){
    const low=z+h*j/rows,high=z+h*(j+1)/rows-.013;
    const half=peak?w*(top-high)/h/2:w/2;
    let a=-half;
    while(a<half-.05){
      let b=Math.min(half,a+.277+.57*vary());
      if(half-b<.159)b=half;
      const c=Math.floor(vary()*6),y=offset-.013-.031*vary(),chip=.003+vary()*.034;
      const l=v(a,y,low),r=v(b-.013,y,low+chip*.165),u=v(b-.013,y,high-chip),t=v(a,y,high);
      const q=v(b-.019-chip,y,high),p=v((a+b)*.5,y-.015,(low+high)*.5);
      if(c===0||c===3){
        tri(l,r,p,stone[c]);tri(r,u,p,stone[c]);tri(u,t,p,stone[c]);tri(t,l,p,stone[c?1:2]);
      }else{
        quad(l,r,u,t,stone[c]);tri(t,u,q,stone[c]);
      }
      if(y<offset-.028){
        quad(l,t,v(a,offset,high),v(a,offset,low),rubble);
        quad(t,u,v(u.x,offset,high),v(a,offset,high),stone[1]);
      }
      a=b;
    }
  }
}
function stonework(w,h){
  B(-w/2,0,.114,w/2,.58,h,rubble);
  courses(w,.181,h);
}
function gable(w,z,h) {
  tri(v(-w/2,0,z),v(w/2,0,z),v(0,0,h),rubble);
  courses(w,z,h,1);
  for(const s of pair){
    const a=v(s*(w/2+.071),-.066,z-.053),d=v(-s*(w/2+.071),0,h-z+.143);
    const n=Math.ceil(d.len()/.83);
    for(let i=0;i<n;i++)rod(a.add(d.scale(i/n)),a.add(d.scale((i+.988)/n)),.116,dressed[i%4],6);
  }
}
// The arch point, mouldings and glass are evaluated against one spring line.
// Every half-fan faces the viewer, including the mirrored left hand fan.
const at=(x,y,z,r,h,s,t)=>v(x+s*r*(1-t*t),y,z+h*t);
function fan(x,y,z,r,h,m,n=14) {
  for(const s of pair)for(let i=0;i<n;i++){
    const a=at(x,y,z,r,h,s,i/n),b=at(x,y,z,r,h,s,(i+1)/n);
    tri(v(x,y,z),s<0?b:a,s<0?a:b,m);
  }
}
function band(x,y,z,r,rise,start,end,dp,dq,m,n,blocks=false){
  for(const s of pair)for(let j=0;j<n;j++){
    const p=(t,w,d)=>at(x,y-d,z,r+w,rise+1.14*w,s,t);
    const t=j/n,u=(j+(blocks?.977:1))/n;
    const a=p(t,start,dp),b=p(t,end,dq),c=p(u,end,dq),d=p(u,start,dp);
    const shade=blocks?dressed[(j*3+(s+2))%5]:m;
    if(s>0)quad(a,b,c,d,shade);else quad(d,c,b,a,shade);
    if(blocks){
      const y0=y-.007;
      const ap=v(a.x,y0,a.z),bp=v(b.x,y0,b.z);
      if(s>0)quad(ap,bp,b,a,rubble);else quad(a,b,bp,ap,rubble);
    }
  }
}
function surround(x,y,z,r,h,rise,large){
  // A cut stone roll, fillet, hollow and hood mould. The soffits extend
  // from each projecting roll back to the edge of the glazed opening.
  const profile=large?
    [[0,.012],[.008,.194],[.092,.238],[.125,.207],[.175,.329],[.265,.383],[.312,.355],[.369,.488],[.455,.534],[.509,.488],[.574,.594],[.698,.624],[.755,.542],[.793,.023]]:
    [[0,.008],[.023,.11],[.13,.143],[.151,.103],[.206,.19],[.323,.207],[.345,.013]];
  for(let i=1;i<profile.length;i++){
    const [a,p]=profile[i-1],[b,q]=profile[i];
    const raisedEdge=b-a>.058;
    const color=q<p?sill:i%2?dressed[1]:dressed[3];
    band(x,y,z+h,r,rise,a,b,p,q,color,large?16:10,raisedEdge);
    for(const s of pair){
      const pt=(w,d,t)=>v(x+s*(r+w),y-d,t);
      const n=raisedEdge?Math.ceil(h/.437):1;
      for(let k=0;k<n;k++){
        const low=z+k*h/n,high=z+(k+1)*h/n-(k<n-1?.009:0);
        const l=pt(a,p,low),u=pt(b,q,low),f=pt(b,q,high),t=pt(a,p,high);
        const m=raisedEdge?dressed[(i+k+(s+2))%5]:color;
        if(s>0)quad(l,u,f,t,m);else quad(t,f,u,l,m);
      }
    }
  }
  const a=large?.793:.345;
  for(const s of pair){
    const x0=x+s*(r+.014),x1=x+s*(r+a);
    B(x0,y-(large?.638:.213),z-.04,x1,y,z+.094,sill);
    B(x0,y-(large?.656:.241),z+.094,x1,y,z+.146,dressed[2]);
  }
}
function leadwork(x,y,z,w,h,n,rows){
  const dx=w/n,dz=h/rows;
  for(let i=0;i<n;i++)for(let j=0;j<rows;j++){
    const u=x-w/2+(i+.5)*dx,t=z+(j+.5)*dz;
    const p=(a,b)=>v(u+a*dx,y,t+b*dz);
    quad(p(-.483,0),p(0,-.486),p(.483,0),p(0,.486),panes[(i*11+j*13+i*j)%6]);
  }
}
function pointed(x,y,z,r,h,large=false){
  const rise=r*1.336;
  panel(x-r,x+r,y,z,z+h,glass);
  fan(x,y,z+h,r,rise,glass);
  surround(x,y,z,r,h,rise,false);
  const n=large?14:Math.ceil(r*7),rows=Math.round(h/.19);
  leadwork(x,y-.009,z,2*r,h,n,rows);
  for(const i of [-1,1]){
    const u=x+i*r;
    B(u-.035,y-.051,z,u+.035,y+.023,z+h,lead);
  }
  for(let j=.061;j<h;j+=.631)B(x-r,y-.019,z+j,x+r,y-.011,z+j+.021,lead);
  for(const s of pair)for(let i=0;i<10;i++){
    const p=t=>at(x,y-.039,z+h,r-.014,rise-.027,s,t);
    rod(p(i/10),p((i+1)/10),.027,lead,4);
  }
  B(x-r-.344,y-.249,z-.139,x+r+.344,.01,z-.024,sill);
}
// Vertical foils, narrow shoulders and a stop in each light.
function cusp(x,y,z,w,h,m,t){
  for(const s of pair){
    const p=k=>v(x+s*w*(1-k*k),y,z+h*k);
    for(let j=0;j<5;j++)rod(p(j*.2),p((j+1)*.2),t,m,5);
  }
}
function redDoor(x,r,h,z=landing){
  const y=-.144,head=z+h,rise=r*1.37,mid=r>.91;
  surround(x,y,z,r,h,rise,z===landing);
  panel(x-r,x+r,y,z,head,glass);
  fan(x,y,head,r,rise,glass);
  const leaves=mid?2:1;
  for(let i=0;i<leaves;i++){
    const a=x-r+2*r*i/leaves,b=x-r+2*r*(i+1)/leaves;
    for(const q of [a+.048,b-.048]){
      B(q-.045,y-.094,z,q+.045,y,head,door);
      B(q-.012,y-.104,z+.058,q+.013,y-.083,head-.086,raised);
    }
    for(const [t,dh]of [[z,.126],[z+.727,.153],[head-.118,.117],[head-.986,.052]]){
      B(a,y-.094,t,b,y,t+dh,door);
      B(a+.032,y-.105,t+.011,b-.033,y-.084,t+.029,raised);
    }
    const width=(b-a-.19)/4;
    for(let j=0;j<4;j++){
      const u=a+.095+j*width;
      if(j)B(u-.018,y-.074,z+.098,u+.018,y,head-.094,raised);
      for(const [low,high]of [[z+.144,z+.702],[z+.889,head-.99],[head-.923,head-.131]]){
        const q=u+width*.5;
        panel(u+.012,u+width-.012,y-.009,low,high,j%2?panes[2]:glass);
        if(low===z+.144)continue;
        const t=high-Math.min(.186,width*.587);
        cusp(q,y-.084,t,width*.468,high-t,raised,.016);
        for(const side of pair){
          const l=q+side*width*.411;
          rod(v(l,y-.072,t-.038),v(l-side*.049,y-.089,t+.021),.014,door,5);
        }
      }
    }
    const sign=i===1?-1:1,hinge=i===1?b:a,edge=i===1?a:b;
    for(const t of [z+.214,z+1.014,head-.197]){
      B(hinge,y-.122,t-.032,hinge+sign*.219,y-.084,t+.032,iron);
      rod(v(hinge,y-.119,t-.073),v(hinge,y-.119,t+.073),.019,lead,7);
      for(const d of [.08,.174])rod(v(hinge+sign*d,y-.14,t),v(hinge+sign*d,y-.115,t),.011,brass,6);
    }
    const u=edge-sign*.068;
    B(u-.037,y-.121,z+.749,u+.037,y-.101,z+1.184,iron);
    for(const t of [.824,1.13])rod(v(u,y-.108,z+t),v(u,y-.217,z+t),.018,iron,8);
    rod(v(u,y-.219,z+.817),v(u,y-.219,z+1.14),.021,brass,9);
  }
  B(x-r-.008,y-.128,head-.034,x+r+.008,y+.008,head+.078,door);
  B(x-r,y-.146,head+.028,x+r,y-.122,head+.063,raised);
  // Ironwork in the upper lights follows the pointed timber lattice.
  for(const s of pair){
    const u=x+.57*r*s,t=head+.431*rise;
    for(let i=0;i<12;i++){
      const pt=k=>v(u+.124*r*Math.cos(k*pi/6),y-.041,t+.162*r*Math.sin(k*pi/6));
      rod(pt(i),pt(i+1),.011,brass,4);
    }
    for(let j=0;j<3;j++){
      const a=x+s*j*.135;
      const cap=head+rise*Math.sqrt(1-Math.abs(a-x)/r);
      rod(v(a,y-.046,head+rise*.462),v(a,y-.046,cap),.011,lead,4);
    }
  }
  const n=mid?8:6;
  for(let i=0;i<n;i++){
    const l=x-r+2*r*i/n,u=x-r+2*r*(i+1)/n;
    const stop=t=>head+rise*Math.sqrt(Math.max(0,1-Math.abs(t-x)/r));
    if(i)B(l-.017,y-.077,head+.039,l+.017,y,stop(l),door);
    const high=Math.min(stop(l),stop(u))-.03;
    if(high>head+.232){
      const mid=(l+u)*.5;
      cusp(mid,y-.069,head+.061,(u-l)*.492,(high-head)*.539,raised,.019);
      for(let j=head+.179;j<high;j+=.165)B(l,y-.03,j,u,y-.012,j+.012,lead);
    }
  }
  band(x,y,head,r,rise,-.071,-.029,.064,.081,door,16);
  band(x,y,head,r,rise,-.029,0,.081,.086,raised,16);
}
function rosette(x,y,z,r,m){
  const p=(t,d)=>v(x+r*d*Math.cos(t),y,z+r*d*Math.sin(t));
  for(let i=0;i<40;i++)rod(p(i*pi/20,1),p((i+1)*pi/20,1),r*.044,m,5);
  for(let j=0;j<8;j++){
    const theta=j*pi/4;
    for(const s of pair)for(let k=0;k<7;k++){
      const q=t=>p(theta+s*.336*Math.sin(t*pi*.83),.058+t*.936);
      rod(q(k/7),q((k+1)/7),r*.032,m,5);
    }
  }
  bead(x,y-.027,z,r*.109,m,8);
}
function wallLamp(x){
  const y=-.846;
  B(x-.068,y,landing+1.731,x+.068,-.611,landing+2.422,iron);
  B(x-.104,y+.079,landing+.852,x+.104,y+.127,landing+.963,oxide);
  for(const k of [-1,1])rod(v(x+k*.078,y+.067,landing+.907),v(x+k*.078,y+.081,landing+.907),.011,brass,7);
  rod(v(x,y,3.891),v(x,y-.441,4.027),.032,iron,7);
  rod(v(x,y-.441,4.027),v(x,y-.501,3.821),.035,iron,7);
  rod(v(x,y-.506,3.806),v(x,y-.506,3.862),.128,lead,10,.047);
  bead(x,y-.506,3.638,.186,globe,12);
  for(let j=0;j<3;j++){
    const a=4.346+j*.156;
    rod(v(x,-.835,a),v(x,-.986,a+.088),.033,sill,6,.072);
    for(const s of pair)rod(v(x,-.912,a),v(x+s*.097,-.963,a+.127),.049,dressed[j],6,.011);
  }
}
function buttress(x,y,h,w){
  B(x-w*.5,y,.162,x+w*.5,.023,h,rubble);
  const n=Math.floor(h/.365);
  for(let j=0;j<n;j++){
    const t=j*h/n;
    B(x-w*.5+.009,y-.033-.004*(j%3),t+.008,x+w*.5-.007,y+.017,t+h/n-.005,stone[(j*7)%5]);
  }
  for(const z of [1.219,h*.61,h-.126]){
    B(x-w*.56,y-.126,z,x+w*.56,.032,z+.118,sill);
    const a=v(x-w*.548,y-.117,z+.118),d=v(0,-y*.881,.286),edge=X.scale(w*1.096);
    quad(a,a.add(edge),a.add(edge).add(d),a.add(d),dressed[2]);
    for(const s of pair){
      const q=s>0?a.add(edge):a;
      tri(q,s>0?q.add(Y.scale(-y*.881)):q.add(d),s>0?q.add(d):q.add(Y.scale(-y*.881)),sill);
    }
  }
}
function belfry(){
  const z=18.903,r=.724,h=2.071;
  B(-1.488,-.294,16.291,1.488,.89,z,rubble);
  courses(2.966,16.314,18.783,0,-.311);
  for(const s of pair){
    for(let j=0;j<12;j++){
      const a=16.274+j*.47;
      B(s*1.452,-.331,a,s*1.516,.891,a+.439,stone[(j+1)%6]);
    }
  }
  for(const s of pair){
    B(s*r,-.295,z,s*1.466,.89,22.164,rubble);
    for(let j=0;j<11;j++){
      const t=z+j*.292;
      B(s*(r+.025),-.327,t,s*1.477,.074,t+.277,stone[(j+1)%5]);
    }
    const p=t=>at(0,-.296,z+h,r,.959,s,t);
    for(let j=0;j<12;j++){
      const a=p(j/12),b=p((j+1)/12),d=Y.scale(1.186);
      const u=v(a.x,a.y,22.164),t=v(b.x,b.y,22.164);
      if(s>0){
        quad(b,a,u,t,rubble);quad(a,b,b.add(d),a.add(d),sill);
        quad(a.add(d),b.add(d),t.add(d),u.add(d),stone[3]);
      }else{
        quad(a,b,t,u,rubble);quad(b,a,a.add(d),b.add(d),sill);
        quad(b.add(d),a.add(d),u.add(d),t.add(d),stone[3]);
      }
    }
  }
  surround(0,-.352,z,r,h,.959,false);
  for(const k of [16.225,18.791,22.105])B(-1.554,-.482,k,1.554,1.013,k+.145,sill);
  B(-.746,-.094,20.795,.746,.266,20.931,iron);
  rod(v(0,.092,20.087),v(0,.092,20.807),.074,lead,8);
  // Cast bell with an open lip, shoulder and suspended clapper.
  for(const [t,b,c,a]of [[19.443,.516,.507,.08],[19.523,.494,.337,.178],[19.701,.337,.263,.427],[20.128,.261,.139,.101]])
    rod(v(0,-.001,t),v(0,-.001,t+a),b,iron,18,c);
  rod(v(0,-.001,19.417),v(0,-.001,19.467),.529,lead,18);
  bead(0,-.011,19.373,.106,oxide);
  place(v(0,-.306),X,()=>gable(3.226,22.163,24.721));
  for(const s of pair){
    const a=v(s*1.62,-.306,22.114),b=v(0,-.306,24.74),d=Y.scale(1.295);
    if(s>0)quad(a,a.add(d),b.add(d),b,lead);else quad(a,b,b.add(d),a.add(d),lead);
  }
  rod(v(0,.001,24.688),v(0,.001,25.62),.032,iron,7);
  rod(v(-.315,.001,25.184),v(.315,.001,25.184),.033,iron,7);
}
const oxide=new M(0x514034,.41);
function facade(){
  stonework(16.77,9.5);
  gable(16.77,9.49,18.6);
  redDoor(0,1.028,2.774);
  for(const s of pair){
    redDoor(s*3.149,.727,2.291);
    buttress(7.971*s,-.646,8.17,.859);
    B(s*1.637,-.713,landing,s*1.872,-.028,4.383,dressed[1]);
    wallLamp(s*1.735);
    const x=2.969*s;
    pointed(x,-.121,7.381,.451,2.698);
    surround(x,-.076,7.204,.804,2.979,1.079,false);
    for(const k of [-1,1])B(x+.534*k-.056,-.301,7.196,x+.534*k+.056,-.046,10.136,dressed[2]);
    B(s*1.473,-.316,6.987,s*4.596,-.037,7.116,sill);
    B(s*4.098,-.204,10.022,s*4.783,-.004,10.151,sill);
    B(s*1.318,-.202,10.016,s*1.892,-.003,10.143,sill);
    rod(v(s*4.632,-.314,7.034),v(s*4.632,-.154,7.034),.133,joint,8);
    B(s*1.458,-.234,6.899,s*1.799,-.052,7.115,dressed[2]);
  }
  pointed(0,-.153,7.279,1.091,4.112,true);
  for(const s of pair){
    B(.695*s-.043,-.251,7.221,.695*s+.043,-.116,10.119,dressed[3]);
    for(let j=0;j<4;j++){
      const z=7.419+j*.621;
      cusp(.891*s,-.196,z,.159,.31,sill,.014);
    }
  }
  cusp(0,-.219,10.046,.69,.754,dressed[3],.049);
  rosette(0,-.246,11.361,.842,dressed[4]);
  for(const s of pair){
    rod(v(.699*s,-.216,9.766),v(.984*s,-.216,10.946),.033,dressed[2],6);
    rod(v(.929*s,-.219,11.169),v(.022*s,-.219,12.671),.022,sill,5);
    rod(v(s*2.084,-.094,14.221),v(s*3.072,-.094,11.694),.066,sill,5);
  }
  B(-1.327,-.245,13.634,1.331,-.014,13.812,sill);
  B(-1.199,-.113,13.794,1.199,.058,16.181,rubble);
  courses(2.393,13.799,16.185,0,-.116);
  pointed(0,-.177,14.623,.507,.462);
  for(let j=0;j<4;j++){
    const r=.457-j*.049;
    B(-r,-.243,14.706+j*.164,r,-.119,14.773+j*.164,dressed[0]);
  }
  belfry();
}
function stair(){
  const steps=porch.treads;
  for(let i=0;i<steps.length;i++){
    const y=steps[i],z=porch.base+(i+1)*porch.rise,d=steps[i+1]??-.039;
    B(-porch.half,y,z-.168,porch.half,d,z-.006,granite);
    B(-5.673,y-.012,z-.034,5.673,d,z,granite);
    B(-5.673,y-.016,z-.044,5.673,y+.018,z-.035,ash);
    for(let x=-5.2+.747*(i%2);x<5.52;x+=1.411){
      B(x,y-.016,z-.158,x+.008,y+.003,z,ash);
      B(x,y,z,x+.008,d,z+.002,ash);
    }
  }
  for(const s of pair){
    B(5.676*s,-5.971,.157,7.972*s,-.011,1.51,basalt);
    B(5.639*s,-6.023,1.491,7.997*s,-.023,1.609,granite);
    for(const x of [1.729*s,5.441*s]){
      const stops=[[-6.122,1.051],[-5.941,1.051],[-4.262,1.851],[-3.477,1.851],[-2.071,2.494],[-1.812,2.494]];
      for(let j=0;j<stops.length;j++){
        const [y,z]=stops[j];
        if(j===1||j===2||j===4){
          const t=j===1?.348:j===2?.988:landing;
          rod(v(x,y,t),v(x,y,z),.029,rail,8);
          rod(v(x,y,t),v(x,y,t+.044),.076,rail,8);
        }
        if(j){
          const [u,h]=stops[j-1];
          rod(v(x,u,h),v(x,y,z),.036,rail,9);
          bead(x,y,z,.036,rail,6);
        }
      }
    }
  }
  // Dark name wall and independent framed parish notice to the west.
  B(7.916,-5.527,.167,9.414,-2.385,1.61,basalt);
  B(5.813,-5.519,1.59,9.42,-2.377,2.311,basalt);
  B(5.791,-5.561,2.307,9.451,-2.368,2.412,granite);
  for(const [j,label]of ['CHURCH OF THE','REDEEMER'].entries())
    typeLine(label,6.856,-5.556,2.087-j*.229,j?1.376:1.651,.156,cream,3,.036);
  for(const x of [8.311,8.907]){
    B(x-.236,-5.55,1.689,x+.236,-5.503,2.239,cream);
    for(let k=0;k<6;k++)panel(x-.178,x+.163,-5.556,1.762+k*.071,1.781+k*.071,k?lead:door);
  }
  const x=-5.961;
  B(x-.771,-.223,2.042,x+.771,-.072,4.031,iron);
  tri(v(x-.79,-.232,4.016),v(x+.79,-.232,4.016),v(x,-.232,4.308),iron);
  panel(x-.68,x+.68,-.232,2.132,3.969,new M(0x7d2632,.31));
  for(const s of pair)rod(v(x+s*.82,-.251,4.007),v(x,-.251,4.333),.041,lead,5);
  typeLine('REDEEMER',x,-.249,3.749,1.093,.151,cream,3,.018);
  for(let i=0;i<10;i++){
    const w=[.45,.317,.478,.297,.368][i%5];
    panel(x-w,x+w,-.246,2.348+i*.127,2.381+i*.127,i%3?cream:sill);
  }
}
function side(west){
  stonework(37.7,9.5);
  B(-18.852,-.085,.145,18.852,.032,1.312,stone[1]);
  B(-18.864,-.167,1.32,18.864,.079,1.48,sill);
  for(let j=0;j<8;j++){
    const x=-16.48+j*4.71;
    if(Math.abs(x)<5.481||west&&j===5)continue;
    if(j===0||j===7)pointed(x,-.086,3.796,.737,3.652);
    else for(const s of pair)pointed(x+.837*s,-.086,3.387,.477,3.814);
    if(j%2===0){
      B(x-.342,-.117,.25,x+.342,.035,1.211,cream);
      panel(x-.29,x+.29,-.128,.317,1.148,glass);
      for(const h of [.579,.868])B(x-.312,-.146,h,x+.312,-.123,h+.027,cream);
      B(x-.016,-.151,.304,x+.016,-.117,1.147,cream);
    }
    buttress(x-2.266,-.738,7.97,.656);
  }
  B(-18.834,-.206,8.997,18.839,.134,9.204,oxide);
  for(let j=0;j<52;j++){
    const x=-18.669+.724*j;
    B(x-.062,-.366,8.816,x+.062,-.019,9.293,stone[4]);
  }
  for(const x of [-13.94,12.63]){
    rod(v(x,-.392,.318),v(x,-.392,9.152),.067,lead,7);
    for(let j=0;j<5;j++)B(x-.079,-.414,.589+j*1.861,x+.079,-.06,.668+j*1.861,zinc);
  }
  place(v(0,-3.87),X,()=>{
    stonework(10.97,7.77);
    gable(10.97,7.74,13.74);
    for(const x of [-2.26,0,2.26])pointed(x,-.092,3.064,x?.594:.817,x?4.391:6.236);
    for(const t of pair){
      B(t*5.45,0,.06,t*5.48,4.21,7.74,rubble);
      const a=v(t*5.63,-.21,7.64),d=v(-t*5.63,0,6.26);
      face(a,t>0?Y.scale(8):d,t>0?d:Y.scale(8),slate);
      for(let i=0;i<30;i++){
        const p=a.add(d.scale(i/30));
        rod(p,p.add(Y.scale(8)),.013,lead,4);
      }
      buttress(t*4.963,-.484,6.74,.677);
    }
  });
  if(west)place(v(7.156,-2.314),X,()=>{
    stonework(3.099,4.294);
    redDoor(0,.716,2.116,.598);
    B(-1.603,-.149,4.267,1.601,.093,4.39,lead);
    const eave=v(-1.619,-.067,4.333),line=v(0,2.663,2.966);
    face(eave,X.scale(3.238),line,slate);
    for(let j=0;j<16;j++){
      const u=eave.add(line.scale(j/16));
      rod(u,u.add(X.scale(3.241)),.021,lead,5);
    }
    for(const s of pair){
      B(s*1.508,-.079,.141,s*1.562,2.364,4.311,stone[0]);
      const a=v(s*1.538,-.037,4.311),b=a.add(Y.scale(2.492)),c=a.add(line);
      tri(a,s>0?b:c,s>0?c:b,rubble);
      rod(a,c,.068,sill,6);
    }
    for(let j=0;j<3;j++)B(-1.179,-1.564+j*.267,.162,1.179,.086,.324+j*.137,granite);
  });
}
export function redeemer(){
  group('救赎主教堂与钟墙 · Church of the Redeemer and bellcote');
  place(v(porch.x,porch.y),X,()=>{facade();stair();});
  place(v(961.08,683.87),X.scale(-1),()=>{
    stonework(16.77,9.5);
    gable(16.77,9.49,18.6);
  });
  for(const s of pair){
    const a=v(961.08+s*8.73,645.89,9.31),d=v(-s*8.73,0,9.31);
    face(a,s>0?Y.scale(38.31):d,s>0?d:Y.scale(38.31),slate);
    for(let j=0;j<54;j++){
      const p=a.add(d.scale(j/54));
      rod(p,p.add(Y.scale(38.31)),.013,lead,4);
    }
    for(let k=0;k<13;k++){
      const p=a.add(Y.scale(k*3.15));
      rod(p,p.add(d),.029,lead,6);
    }
    place(v(961.08+s*8.39,665.01),Y.scale(s),()=>side(s<0));
  }
  paving(946.56,639.2,977,685.2,.188,new M(0xa69887,.0214));
  for(const s of pair){
    emitter(v(961.08+s*1.735,644.86,3.621),4.9,12,0xffdeb6);
    const x=961.08+s*8.956;
    B(x-.812,640.258,.184,x+.812,640.631,.527,basalt);
    B(x-.785,640.273,.524,x+.785,640.623,.56,lead);
    for(let j=0;j<18;j++){
      const u=x-.727+j*.084,y=640.419+.081*Math.cos(j*2.67);
      rod(v(u,y,.559),v(u+.044*Math.sin(j),y,.818+.098*Math.sin(j*1.67)),.091,
        new M([0x737747,0xa87649,0x826342][j%3],.0217),6,.028);
    }
  }
}
