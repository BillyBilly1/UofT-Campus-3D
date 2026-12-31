
// Grange Park play zones. Bent steel decks, angled roofs, separate
// climbing ropes, child-sized slides, ropes and web seats. No figures.
import {
  M,B,v,X,Y,Z,pi,tau,quad,face,panel,tri,rod,rodZ,beam,rim,slab,plate,
  span,group,place,frame,div,mix,tube,swept,corner,rect,
  snow,ash,stone,lead,brass,iron,onyx,clear,highGlass,warmWall,lamp,
  ivory,oak,zinc,sill,shell,black,rubber,tile,cream,alloy,cedar,walnut,pine,
} from './craft.js';
import {swings,huts,stage,tub,climbing} from './play-plan.js';
const blue=new M(0x1761a0,.362),deep=new M(0x1f4b82,.396),light=new M(0x4596c7,.431),
  green=new M(0x38815c,.355),lime=new M(0x9cb546,.34),yellow=new M(0xe1b13a,.341),
  graphite=new M(0x50493c,.412),oldTimber=new M(0xad7748,.0218),timber=new M(0xd5ab7a,.0218),
  darkwood=new M(0x79573b,.0218),slat=new M(0xc79a68,.0218),stainless=new M(0xc6ced1,.603),
  wire=new M(0x3e4144,.447),vinyl=new M(0x1d2128,.33),orange=new M(0xd8732b,.412);
const site=([x,y,t,...args],fn)=>place(v(x,y),v(Math.cos(t),Math.sin(t)),()=>fn(...args));
function swing(w,h,n,tall){
  const t=h+.228;
  rod(v(-w*.5-.143,0,t),v(w*.5+.143,0,t),.071,tall?blue:alloy,10);
  for(let x of [-w*.5,w*.5]){
    for(let r of [-1,1]){
      const a=v(x,r*1.161,.168),b=v(x,-r*.018,t-.01);
      rod(a,b,.056,tall?post:alloy,8);
      rod(a,mix(a,b,.113),.073,tall?deep:lead,8);
      rod(mix(a,b,.861),b,.061,tall?blue:zinc,8);
    }
    rod(v(x,-.618,t*.557),v(x,.618,t*.557),.041,post,8);
    rod(v(x-.101,0,t),v(x+.098,0,t),.094,tall?blue:lead,8);
  }
  for(let j=0;j<n;j++){
    const x=(j+.5)*w/n-w*.5;
    for(let s of [-1,1]){
      const a=x+s*(tall?.754:.421),p=v(a,0,t-.084);
      rod(v(a-.047,0,t),v(a+.047,0,t),.096,zinc,8);
      rod(p,v(a,0,t-.219),.026,wire,7);
      const q=v(x+s*(tall?.489:.286),0,.79);
      if(tall){
        const c=mix(p,q,.587);
        rod(p,c,.021,vinyl,7);
        for(let d of [-1,1])rod(c,v(q.x,d*.329,q.z),.018,wire,7);
      }else rod(p,q,.013,wire,6);
    }
    if(tall){
      const ring=a=>v(x+.613*Math.cos(a),.613*Math.sin(a),.751);
      for(let k=0;k<21;k++){
        const a=k*tau/21,b=(k+1)*tau/21;
        rod(ring(a),ring(b),.051,vinyl,7);
        rod(ring(a),v(x,0,.581),.014,wire,5);
        rod(mix(ring(a),v(x,0,.581),.41),mix(ring(b),v(x,0,.581),.41),.011,wire,4);
      }
    }else{
      B(x-.304,-.138,.696,x+.304,.123,.761,vinyl);
      for(let u of [x-.282,x+.281])rodZ(u,0,.708,.831,.031,lead,6);
      if(j===0){
        B(x-.275,.109,.725,x+.271,.151,.977,rubber);
        for(let u of [x-.261,x+.261])B(u-.022,-.11,.72,u+.022,.114,.987,rubber);
        B(x-.254,-.128,.933,x+.257,-.078,.988,rubber);
      }
    }
  }
}
const post=new M(0x66686a,.406);
function slide(x,y,z,len,w,m=stainless){
  const at=(a,t)=>{
    const f=Math.max(0,Math.min(1,(t-.07)/.79));
    return v(x+a,y-len*t,.429+(z-.429)*(1-f*f*(3-2*f)));
  };
  for(let i=0;i<17;i++){
    const p=i/17,q=(i+1)/17;
    const a=at(-w*.5,p),b=at(w*.5,p),c=at(w*.5,q),d=at(-w*.5,q);
    quad(a,d,c,b,m);
    for(let [l,r] of [[a,d],[b,c]]){
      const u=l.add(Z.scale(.114)),t=r.add(Z.scale(.114));
      quad(l,r,t,u,m);rod(u,t,.022,alloy,6);
    }
  }
  for(let s of [-1,1]){
    const v=at(s*w*.422,.918);
    rodZ(v.x,v.y,.195,v.z,.037,zinc,7);
  }
}
function hut(z){
  const h=z+1.021;
  for(let x of [-.916,.914])for(let y of [-1.107,1.071]){
    B(x-.064,y-.059,.146,x+.059,y+.062,h+.137,timber);
    B(x-.071,y-.078,.37,x+.064,y+.072,.513,zinc);
  }
  for(let i=0;i<13;i++)B(-1.023,-1.166+i*.179,z-.086,1.019,-1.002+i*.179,z,slat);
  for(let s of [-1,1]){
    for(let i=0;i<7;i++){
      const a=div(i,7,0,1.221),b=a+.167;
      const v0=v(s*a,-1.346,h+.851-a*.647),v1=v(s*a,1.396,h+.851-a*.647);
      const v2=v(s*b,1.396,h+.851-b*.647),v3=v(s*b,-1.346,h+.851-b*.647);
      quad(v0,v1,v2,v3,i%3===0?timber:pine);
      beam(v0,v3,.092,.086,timber,Y);
      beam(v1,v2,.093,.089,slat,Y);
    }
    for(let y of [-1.125,1.082])beam(v(0,y,h+.796),v(1.024*s,y,h+.069),.138,.123,slat,Y);
    for(let j=0;j<9;j++){
      const y=div(j+.5,9,-1.041,1.021);
      B(s*.912-.039,y-.061,z,s*.912+.039,y+.061,z+.677,slat);
    }
    B(.918*s-.062,-1.127,z+.652,.918*s+.062,1.123,z+.751,oldTimber);
  }
  for(let y of [-1.041,1.113])tri(v(-.893,y,h+.132),v(.9,y,h+.132),v(0,y,h+.737),z>1.3?green:blue);
  B(-.408,1.059,z,.409,1.132,z+.841,z>1.3?blue:yellow);
  for(let x of [-.652,.65])rodZ(x,-1.136,z,z+.63,.029,alloy,7);
  slide(0,-1.047,z,2.335,.722);
}
function barrel(){
  // Tunnel open at each end, with an inside skin and two painted rims.
  const at=(x,t,r)=>v(x,Math.cos(t)*r,1.161+Math.sin(t)*r);
  for(let i=0;i<30;i++){
    const a=div(i,30,0,tau),b=div(i+1,30,0,tau);
    const t=a+.012,u=b-.012;
    quad(at(-1.167,t,.922),at(-1.167,u,.922),at(1.174,u,.922),at(1.174,t,.922),i%3?timber:oldTimber);
    quad(at(-1.168,t,.851),at(1.167,t,.851),at(1.167,u,.851),at(-1.168,u,.851),green);
    for(let x of [-1.126,1.129]){
      const a0=x-.167,b0=x+.168;
      quad(at(a0,a,.981),at(a0,b,.981),at(b0,b,.981),at(b0,a,.981),blue);
      quad(at(a0,a,.813),at(b0,a,.813),at(b0,b,.813),at(a0,b,.813),light);
      for(let d of [a0,b0])quad(at(d,a,.813),at(d,a,.981),at(d,b,.981),at(d,b,.813),blue);
      if(i%3===0)rod(at(x,a,.977),at(x,a,1.011),.027,zinc,6);
    }
  }
  for(let x of [-.733,.671])B(x-.087,-.468,.154,x+.084,.461,.372,graphite);
}
function decks(){
  const z=2.473;
  for(let x of [-1.92,1.872])for(let y of [-1.148,1.138]){
    rodZ(x,y,.143,3.591,.109,blue,9);
    rodZ(x,y,3.552,3.666,.133,yellow,10);
  }
  for(let i=0;i<24;i++)B(-2.027+i*.17,-1.271,z-.146,-1.87+i*.17,1.283,z,i%3?slat:timber);
  for(let [x,a,b] of [[1.906,-1.170,1.167],[-1.919,-1.173,-.544],[-1.919,.763,1.157]]){
    for(let z0 of [z+.064,z+.921])rod(v(x,a,z0),v(x,b,z0),.033,alloy,7);
    const n=Math.ceil((b-a)/.123);
    for(let i=0;i<n;i++)rodZ(x,div(i+.5,n,a,b),z+.082,z+.914,.015,lead,6);
  }
  for(let [y,a,b] of [[1.131,-.193,1.889],[-1.158,-1.929,-.129],[-1.162,1.014,1.889]]){
    const n=Math.ceil((b-a)/.128);
    for(let i=0;i<n;i++)rodZ(div(i+.5,n,a,b),y,z+.012,z+.916,.015,stainless,6);
    rod(v(a,y,z+.918),v(b,y,z+.918),.04,alloy,7);
  }
  slide(.447,-1.098,z,4.789,.903);
  for(let i=0;i<12;i++){
    const y=1.249+i*.301,h=z-(i+1)*.184;
    B(-1.601,y,h-.103,-.297,y+.321,h,slat);
    for(let x of [-1.583,-.32]){
      rodZ(x,y+.123,h,h+.743,.018,lead,5);
      rod(v(x,y,h+.817),v(x,y+.301,h+.633),.027,alloy,6);
      beam(v(x,y,h-.018),v(x,y+.31,h-.202),.057,.083,blue,X);
    }
  }
  for(let y of [-.529,.621])rod(v(-1.948,y,z),v(-4.702,y,.183),.066,blue,8);
  for(let j=0;j<11;j++){
    const x=div(j,11,-1.938,-4.726),h=div(j,11,z,.193);
    rod(v(x,-.536,h),v(x,.624,h),.039,timber,8);
  }
  for(let x of [-1.193,.172])rodZ(x,1.03,2.456,6.113,.091,blue,8);
  tri(v(-1.267,1.006,6.11),v(.179,1.006,4.963),v(.179,1.006,4.281),yellow);
}
function timberTrack(){
  for(let i=0;i<12;i++){
    const y=-3.097+i*.532,x=Math.sin(i*.682)*.438,h=.547+.244*Math.sin(i*.244);
    rodZ(x,y,.153,h,.214,i%2?timber:slat,10);
    rodZ(x,y,h-.02,h+.013,.217,oldTimber,10);
    if(i===0||i===4||i===8||i===11)rodZ(.83,y,.213,1.553,.051,blue,7);
  }
  for(let [a,b] of [[0,4],[4,8],[8,11]])for(let j=0;j<7;j++){
    const pt=t=>v(.831,-3.097+(a+(b-a)*t)*.532,1.465-.571*t*(1-t));
    rod(pt(j/7),pt((j+1)/7),.018,wire,6);
  }
}
export function playAreas(){
  group('Grange Park / swings, web seat and north play houses');
  for(let p of swings)site(p,swing);
  for(let p of huts)site(p,hut);
  site(tub,barrel);
  group('Grange Park / open slide, steps and climbing ropes');
  site(stage,decks);
  site(climbing,timberTrack);
  place(v(609.451,-1197.643),v(.986,.166),()=>{
    for(let x of [-1.539,-.62,.588,1.563])for(let y of [-.807,.797])rodZ(x,y,.171,1.424,.052,post,8);
    B(-1.751,-1.068,.696,1.744,1.036,.791,timber);
    for(let y of [-.812,.786]){
      const n=20;
      for(let j=0;j<n;j++)rodZ(div(j,n,-1.553,1.564),y,.759,1.383,.025,j%3===1?yellow:blue,7);
      rod(v(-1.563,y,1.411),v(1.563,y,1.411),.05,green,7);
    }
    place(v(1.563,0),v(0,1),()=>slide(0,.012,.795,2.112,.881,green));
  });
}
