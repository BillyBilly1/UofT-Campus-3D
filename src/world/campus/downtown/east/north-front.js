// 2025 refit. The three differently inset frontages, the blades above
// Eataly and the occupied premises behind them share no geometry with
// the old continuous Sears block. References and uncertainties live in
// docs/downtown/east/1-dundas.md. All fittings here are original.
import {
  v,B,M,quad,tri,group,span,bay,pole,tube,TAU,strip,inset,plate,slab,sides,near,between,
  curtain,emitter,type,brass,nickel,steel,white,aluminium,led,teak,elm,gasket,concrete,
}from './construction.js';
import {corner,market,storefront,slope,frontageX,storeDoor,bankCorner}from './north-front-plan.js';
import {galleryHeight}from './eaton-plan.js';
const steelBlue=new M(0x5b6f79,.472),lead=new M(0x57534f,.432),pewter=new M(0x8f918b,.465),
  back=new M(0x31302d,.335),bronze=new M(0x98663a,.477),peach=new M(0xc89976,.0214),
  honey=new M(0xbe8d6b,.0216),cream=new M(0xf8edcf,.641),jade=new M(0x4b674a,.468),
  charcoal=new M(0x403b35,.455),lime=new M(0x5de571,1.26),glaze=new M(0x97a5ad,-8.196),
  darkGreen=new M(0x24523c,.398),thyme=new M(0x616942,.493),cove=new M(0xffdf97,1.635),
  lamp=new M(0xffefbd,1.57),olive=new M(0x3a522e,.494),tin=new M(0x9d8a7e,.468),
  dark=new M(0x312d28,.42),black=new M(0x211e1f,.358),powder=new M(0x6c5040,.457),
  mid=new M(0x534239,.48),beech=new M(0xa8704c,.0218),walnut=new M(0x905736,.0218),
  palo=new M(0x8e6b57,.0218),ceramic=new M(0xd7d5ca,.0215),salmon=new M(0xb96f5b,.0218),
  shadow=new M(0x473c32,.373),chrome=new M(0xb9baba,.543),sill=new M(0x938e88,.0216),
  terracotta=new M(0xa15c3e,.0216),yellow=new M(0xf1cb63,.412),terrine=new M(0xb7935a,.446),
  blade=new M(0x889d89,.483),oyster=new M(0xd5d3c8,.284),bright=new M(0xffd695,1.515),
  slate=new M(0x504a45,.488),bottle=new M(0x525935,.569),box=new M(0xa8734a,.0218),
  blue=new M(0x3276a3,.611),red=new M(0xcf2127,.782),orange=new M(0xf09034,.489),
  frame=new M(0x956e49,.438),cerulean=new M(0x305970,.458),ice=new M(0x9db8c7,-7.581),
  warm=new M(0xffdfb3,1.451),creamGlass=new M(0xadc0b5,-7.431),fleece=new M(0xa7795c,.338),
  chalk=new M(0xedece2,.329),glass=new M(0x617878,-7.315),green=new M(0x314f35,.463);
const local=y=>-market[1]+y;
const t=.218,can=5.029,up=6.234,lintel=10.862,greenTop=17.861;
function signGlow(f,l,r,y,h,k=1){
  for(let i=0;i<k;i++){
    const p=f.p(l+(i+.5)*(r-l)/k,y,h);
    emitter(p,(r-l)/k*.697,2.216,0xffe3ae,4);
  }
}
// Simons' curved leaf has raised veins, a tapered end and an independent
// frame. The long wordmark is lower-case on the east wall and the corner.
export function simonsMark(a,b,d,z,h,day=lime){
 span(a,b,w=>{
    const e=h/w,L=h*1.135,t=z-.46*h;
    const light=day===lime?lime:day;
    const p=(x,k)=>v(L*(x+.016),d-.047,t+h*k);
    const segments=[[.053,.009,.064,.537],[.052,.007,.595,.013]];
    const curve=(A,B,C,D,n)=>{
      function sample(f){
        const v=(i)=>A[i]*(1-f)**3+3*B[i]*f*(1-f)**2+3*C[i]*f**2*(1-f)+D[i]*f**3;
        return [v(0),v(1)];
      }
      for(let j=0;j<n;j++)segments.push([...sample(j/n),...sample((j+1)/n)]);
    };
    curve([.064,.537],[.077,.868],[.44,1.037],[.855,.963],8);
    curve([.855,.963],[1.019,.526],[.902,.023],[.595,.013],8);
    for(const [x,y,u,r]of [[.038,.023,.845,.956],[.264,.018,.44,.515],[.478,.018,.608,.681],
       [.661,.041,.731,.822],[.051,.215,.423,.485],[.059,.431,.619,.701],[.09,.622,.791,.876]])
      segments.push([x,y,u,r]);
    for(const [x,y,u,r]of segments)tube(p(x,y),p(u,r),.026*h,light,7);
    const x=L*1.257;
    type('simons',(x+w)*.5,d-.079,z+.014*h,w-x,h,light,2,.189,darkGreen,0,.055);
    for(const x of [.13*L,.669*L])B(x-.022,d-.038,t+.103*h,x+.037,d+.249,t+.764*h,darkGreen);
 });
}
function word(f,l,r,y,z,h){
 const a=f.p(l,y,0),b=f.p(r,y,0);
 span([a.x,a.y],[b.x,b.y],w=>{
   type('EATALY',w*.5,-.038,z,w,h,lamp,3,.139,bronze,0,.153);
 });
}
function framed(f,l,r,y,z,h,n,bar=.049,m=lead,film=glaze){
 for(let k=0;k<n;k++){
   const x=l+(r-l)*k/n,b=l+(r-l)*(k+1)/n;
   f.front(x+.016,b-.016,y+.001,z,h,film);
   f.front(b-.016,x+.016,y+.014,z,h,film);
   f.box(x-bar/2,y-.048,z-.016,x+bar/2,y+.102,h+.011,m);
 }
 f.box(r-bar/2,y-.048,z-.016,r+bar/2,y+.102,h+.011,m);
 f.box(l,y-.044,z-.057,r,y+.096,z+.036,m);
 f.box(l,y-.043,h-.038,r,y+.109,h+.042,m);
}
function doors(f,l,r,y,z,h,n,mm=chrome,split=false){
  const d=(r-l)/n;
  f.box(l,y-.102,z-.003,r,y+.15,z+.048,mm);
  for(let k=0;k<n;k++){
    const u=l+k*d,t=u+d;
    f.box(u-.034,y-.076,z,u+.038,y+.085,h,mm);
    f.box(t-.038,y-.076,z,t+.028,y+.085,h,mm);
    f.box(u+.014,y-.049,z+.021,t-.021,y+.076,z+.183,mm);
    f.box(u+.016,y-.049,h-.128,t-.018,y+.071,h,mm);
    f.front(u+.021,t-.022,y+.013,z+.169,h-.123,glaze);
    f.front(t-.023,u+.026,y+.019,z+.176,h-.132,glaze);
    const x=k%2===0?t-.187:u+.187;
    tube(f.p(x,y-.148,z+.776),f.p(x,y-.148,z+1.397),.016,mm,7);
    for(const p of [.789,1.384])tube(f.p(x,y-.148,z+p),f.p(x,y-.009,z+p),.018,mm,6);
    f.box(u+.087,y-.036,z+1.17,t-.09,y+.018,z+1.223,split?chrome:cream);
    if(k===0)f.box(u+.118,y-.053,z+1.324,u+.249,y+.036,z+1.458,blue);
    f.box(u+.081,y+.027,h-.227,u+.391,y+.159,h-.095,mm);
  }
}
function soffit(f,l,r,d,y,b,n,shade=lead){
 f.box(l,d,b,r,d+.228,b+.214,shade);
 f.box(l,y-.142,b+.066,r,y,b+.196,shade);
 f.bed(l,r,y,d,b+.182,creamGlass);
 for(let j=0;j<=n;j++){
   const x=l+(r-l)*j/n;
   f.box(x-.066,d+.053,b+.017,x+.061,y,b+.196,shade);
   f.box(x-.046,d+.195,b-.087,x+.044,y,b+.031,pewter);
   const p=f.p(x,d+.48,b+.112);
   pole(p.x,p.y,b-.091,b-.081,.031,lamp,7);
 }
}
function wallPanel(f,l,r,y,z,h,n,m=honey){
 const row=[z,z+.731,z+2.373,z+3.716,h];
 for(let i=0;i<n;i++)for(let j=0;j<4;j++){
   const x=l+(r-l)*i/n,d=l+(r-l)*(i+1)/n;
   f.box(x+.005,y-.058,row[j]+.007,d-.005,y+.324,row[j+1]-.003,j===0?sill:m);
 }
 f.box(l-.029,y+.041,z-.029,r+.039,y+.455,h,mid);
}
function pendant(f,x,y,b,h,k){
 const u=f.p(x,y,b),r=k?.298:.191;
 tube(u,f.p(x,y,h),.012,brass,6);
 pole(u.x,u.y,b-.098,b+.079,r,bright,13);
 pole(u.x,u.y,b+.054,b+.111,r*.832,bronze,12);
 pole(u.x,u.y,b-.127,b-.091,r*.694,lamp,14);
}
function bin(f,l,y,z,n,colour){
  const w=n*.194+.124;
  f.box(l,y,z,l+w,y+.67,z+.561,box);
  for(let i=0;i<4;i++)f.box(l+.017,y-.015,z+.108*i+.041,l+w-.018,y+.022,z+.091+.108*i,teak);
  f.box(l+.026,y+.009,z+.554,l+w-.032,y+.655,z+.565,shadow);
  for(let q=0;q<2;q++)for(let j=0;j<n;j++){
    const c=f.p(l+.135+j*.192+.03*q,y+.158+q*.22,z+.591),tr=(n*j+q)%9;
    pole(c.x,c.y,c.z-.018,c.z+.067+tr*.004,.083,colour,8);
    pole(c.x+.007,c.y-.009,c.z+.049+tr*.003,c.z+.094+tr*.004,.049,colour,7);
    if(q>0)tube(v(c.x,c.y,c.z+.076),v(c.x+.027,c.y+.012,c.z+.143),.011,green,4);
  }
}
function coldCase(f,l,r,y,z,p){
  const h=2.217;
  f.box(l-.021,y+.721,z,r+.024,y+.816,z+h,slate);
  for(const x of [l,r])f.box(x-.081,y,z,x+.076,y+.832,z+h,beech);
  f.box(l,y,z,r,y+.791,z+.328,steel);
  f.box(l,y,z+h-.156,r,y+.819,z+h,lead);
  const slices=p?3:4;
  for(let i=0;i<slices;i++){
    const b=z+.329+i*.43;
    f.box(l-.078,y+.037,b,r+.075,y+.744,b+.034,chrome);
    f.box(l+.044,y+.024,b+.018,r-.032,y+.148,b+.056,bright);
    if(!p){
      for(let j=0;j<7;j++){
        const x=l+.181+(r-l-.317)*j/6,q=f.p(x,y+.236,b+.036);
        const col=[terrine,green,palo,bottle][(i+Math.floor(j/3))%4];
        pole(q.x,q.y,b+.028,b+.176,.088,col,9);
        pole(q.x,q.y,b+.169,b+.182,.093,chrome,8);
      }
    }else{
      for(let j=0;j<5;j++){
        const x=l+.117+(r-l-.212)*j/5,m=[cream,terracotta,orange,walnut][(i+(j<2?1:0))%4];
        f.box(x,y+.226,b+.031,x+.183,y+.516,b+.214,m);
        f.box(x+.017,y+.219,b+.09,x+.17,y+.25,b+.117,peach);
      }
    }
  }
}


function cornerShop(){
 group('Eataly • cut corner entrance, awning and two occupied window levels');
 const f=bay(corner,market);
 // Public doors sit on the chamfer, framed by wider side panes. The
 // poster and produce are geometric fittings, never licensed campaign art.
 const l=f.n*.326,r=f.n*.689;
 doors(f,l,r,-.024,.289,2.816,4);
 framed(f,l,r,.001,2.807,can,2,.049,aluminium);
 for(const [a,b]of [[0,l],[r,f.n]]){
   framed(f,a,b,.018,.251,can,2,.068,aluminium);
   f.box(a,-.056,2.837,b,.123,2.903,chrome);
 }
 f.box(.017,-.128,can-.086,f.n-.006,.351,can+.049,charcoal);
 f.box(.009,.196,can,f.n,4.032,up,mid);
 f.box(.003,-1.112,can+.178,f.n-.01,.331,up+.041,shadow);
 f.box(.003,-1.124,can+.159,f.n-.01,-1.076,can+.258,back);
 word(f,.379,f.n-.431,-2.19,5.764,.914);
 f.box(.067,-2.183,5.221,f.n-.072,-2.117,5.279,lead);
 for(const u of [.55,1.09,2.929,4.325,5.671,7.535,8.874,9.731]){
    f.box(u-.027,-2.177,5.18,u+.023,-1.086,5.277,charcoal);
    tube(f.p(u,-2.121,5.613),f.p(u,-1.09,5.236),.028,lead,6);
 }
 soffit(f,0,f.n,-2.184,.239,can-.022,6);
 const wing=bay([corner[0],-1163.51],corner);
 wing.box(-.018,-.028,.162,wing.n+.052,.394,can,peach);
 for(const [x,k]of [[1.091,1],[2.774,0],[4.57,1],[6.532,1],[8.137,0],[9.954,1]]){
   pendant(f,x,2.023,3.392,can+.084,k);
 }
 // Full-width returns on L4 where the restaurant looks over Yonge.
 f.box(0,-1.075,up,f.n,.165,up+.123,aluminium);
 framed(f,0,f.n,-1.018,up+.143,lintel,6,.052,tin);
 for(let i=0;i<4;i++)f.box(.019,-.895,up+.315+i*.196,f.n,-.836,up+.339+i*.196,satin);
 for(const x of [1.114,9.795]){
   const q=f.p(x,.313,0);
   pole(q.x,q.y,up+.07,lintel,.427,ceramic,18);
   for(let k=0;k<26;k++)pole(q.x,q.y,up+.141+k*.169,up+.153+k*.169,.431,sill,16);
 }
 for(let j=0;j<6;j++)pendant(f,1.122+j*1.624,j%2?1.555:.896,8.381+(j%3)*.465,lintel,j%2);
 f.box(.001,-1.19,lintel-.178,f.n,4.688,lintel+.088,walnut);
 for(let j=0;j<10;j++)f.box(.021,-.903+j*.44,lintel-.225,f.n-.039,-.723+j*.44,lintel-.156,beech);
 // The facade above the entry projects over the outside of the angle.
 const nose=[[1558.824,-1163.52],[1568.241,-1163.52],[1568.254,-1154.676],market,corner];
 slab(nose,lintel-.184,lintel+.138,steelBlue,satin,powder);
 strip(nose.slice(0,3),.197,-.039,lintel-.228,lintel-.091,chrome);
 const q=[corner,market],rim=inset(q,-1.149);
 for(const [a,b]of [[nose[0],rim[0]],[rim[1],nose[2]]]){
   const p=bay(a,b);
   p.box(0,.011,can+.049,p.n,.125,up+.121,mid);
   framed(p,0,p.n,.021,up+.107,lintel-.085,1,.055,tin);
 }
 // Readable through the pivot doors, with the taller entrance counter
 // behind and the central display far enough back for open circulation.
 f.box(.321,6.291,.121,f.n+.211,6.738,can+.027,walnut);
 f.box(.421,6.214,2.415,f.n+.184,6.669,3.372,slate);
 const a=f.p(1.516,6.129,0),b=f.p(9.673,6.129,0);
 span([a.x,a.y],[b.x,b.y],w=>type('PANE E PIZZA',w*.5,-.018,2.955,w*.676,.336,lamp,3,.056,bronze));
 for(let j=0;j<5;j++){
    const l=.498+j*1.897;
    coldCase(f,l,l+1.703,5.326,.431,j%3);
 }
 for(const [l,y,k,m]of [[.146,2.799,6,yellow],[1.833,3.206,7,bottle],[7.612,3.884,5,orange],[8.912,2.671,7,red]])
    bin(f,l,y,.408,k,m);
 signGlow(f,.143,f.n,3.312,2.914,3);
}
const satin=new M(0xa8aca7,.478),frost=new M(0xc9d3ce,.421);
function eatalyStreet(){
 const f=bay(...storefront);
 group('Yonge Street • Eataly food market windows and recessed north door');
 for(const [l,r,n]of [[0,3.317,2],[27.918,31.051,2],[35.653,38.427,2],[46.657,50.007,2]])
   wallPanel(f,l,r,.112,.212,can,n,peach);
 framed(f,3.317,27.918,.284,.883,can-.128,13,.061,tin);
 for(let i=0;i<13;i++){
   const l=3.317+i*24.601/13;
   f.box(l+.007,.193,t-.05,l+1.875,.61,.901,sill);
 }
 for(let j=0;j<5;j++)f.box(3.41+j*4.91,.093,can-.116,3.512+j*4.91,.174,can+.057,nickel);
 for(const [l,r]of [[31.051,35.653],[38.427,46.657]]){
   for(const x of [l,r-.201])f.box(x,.144,.194,x+.211,2.078,can,honey);
   if(l===31.051) {
     doors(f,l+.558,r-.558,1.841,.24,2.977,4);
     f.box(l,1.93,.21,l+.579,2.157,2.981,mid);
     f.box(r-.579,1.93,.215,r,2.157,2.984,mid);
   }else{
     f.front(l+.027,r-.027,1.496,.319,3.012,glaze);
     f.box(l,1.819,.263,r,2.071,3.074,shadow);
     for(let j=1;j<6;j++){
       const x=l+(r-l)*j/6;
       f.box(x-.027,1.409,.216,x+.034,1.603,3.117,tin);
     }
   }
   f.box(l,1.595,3.018,r,2.101,can,peach);
   f.box(l,.113,can-.219,r,2.112,can+.095,honey);
   for(const x of [l+.736,r-.744]){
     const p=f.p(x,.777,can-.232);
     pole(p.x,p.y,p.z,p.z+.032,.121,lamp,12);
   }
 }
 // Grey stone continuous sill under the tables, with pale upholstered
 // curves and little round bronze-and-cream café tables in the west bay.
 f.box(1.091,.375,can-.159,49.983,6.614,can+.041,back);
 f.box(4.299,6.487,.113,51.134,6.697,can,beech);
 f.box(4.263,6.291,2.846,51.093,6.492,3.053,bright);
 f.box(3.736,2.411,.221,18.791,3.164,.803,bronze);
 f.box(3.719,2.292,.747,18.813,3.288,.883,cerulean);
 f.box(3.709,2.977,.862,18.813,3.22,1.564,jade);
 for(const [j,x]of [4.742,6.893,9.148,11.216,13.443,15.537,17.249].entries()){
    const a=f.p(x,1.627,.267),b=f.p(x,1.023,.252);
    pole(a.x,a.y,a.z,a.z+.043,.217,brass,10);
    pole(a.x,a.y,a.z,a.z+.832,.068,bronze,9);
    pole(a.x,a.y,a.z+.767,a.z+.841,.457,ceramic,17);
    pole(b.x,b.y,b.z,b.z+.46,.278,j%2?terrine:box,12);
    pole(b.x,b.y,b.z+.401,b.z+.516,.29,peach,13);
    pendant(f,x,1.744,2.95-(j%2)*.48,can-.112,j%3);
 }
 for(const x of [3.893,8.227,18.699,24.298]){
   const a=f.p(x,3.211,.181);
   pole(a.x,a.y,.164,can+.066,.426,ceramic,23);
   for(let j=0;j<9;j++)pole(a.x,a.y,t+.518*j,t+.518*j+.018,.429,honey,17);
 }
 for(const [x,m]of [[20.852,red],[22.181,orange],[23.248,bottle],[24.875,terrine],[26.018,yellow]]){
   bin(f,x,1.618,.243,4,m);
   bin(f,x,2.894,.282,4,m);
 }
 for(let i=0;i<7;i++){
   const l=4.36+i*3.38;
   coldCase(f,l,l+3.228,5.612,.342,i%3);
 }
 // Canopy and over-window EATALY channels, independently of the corner.
 soffit(f,.001,50.053,-2.341,.259,can-.049,31);
 for(let j=0;j<=31;j++){
   const x=50.053*j/31;
   f.box(x-.082,.113,can-.514,x+.072,.264,can+.069,lead);
   tube(f.p(x,.184,can-.376),f.p(x,-.781,can-.012),.055,tin,6);
   for(const s of [.141,.346])tube(f.p(x,.088,can-s),f.p(x,.162,can-s),.034,chrome,7);
 }
 const v1=f.p(.018,-2.325,can+.11),v2=bay(corner,market).p(bay(corner,market).n,-2.184,can+.11);
 const ff=bay([v1.x,v1.y],[v2.x,v2.y]);
 ff.box(0,-.038,can-.097,ff.n,.064,can+.121,lead);
 tube(v1,f.p(-.086,.054,can+.009),.063,chrome,8);
 tube(v2,f.p(-.082,.028,can+.014),.063,chrome,8);
 const apex=f.p(.014,.012,can+.099);
 tri(v1,v2,apex,glass);tri(v2,v1,apex,glass);
 f.box(-.047,-1.282,can+.146,50.078,1.082,up,mid);
 f.box(.002,-1.301,can+.194,50.007,-1.263,can+.287,lead);
 f.box(.002,-1.277,up-.043,50.007,-1.154,up+.037,chrome);
 f.box(.003,-1.112,up,53.081,5.782,up+.112,slate);
 framed(f,.013,17.896,-1.116,up+.115,lintel-.196,9,.042,tin);
 for(const x of [1.041,6.963,12.616]){
    const u=f.p(x,1.139,up);
    pole(u.x,u.y,up+.114,lintel,.389,peach,18);
 }
 for(let j=0;j<5;j++)f.box(.009,-.921,up+.204+j*.194,17.931,-.873,up+.218+j*.194,aluminium);
 for(let j=0;j<10;j++){
    const d=f.p(.812+1.735*j,1.527,up+.117);
    pole(d.x,d.y,d.z,d.z+.873,.081,brass,8);
    pole(d.x,d.y,d.z+.838,d.z+.911,.524,ceramic,14);
    pendant(f,.864+j*1.738,1.548,8.146+j%3*.113,lintel,j%2);
 }
 f.box(0,5.016,up,19.467,5.372,lintel,beech);
 f.box(17.872,-1.073,up,50.141,.241,lintel,shadow);
 for(let i=0;i<167;i++){
   const x=17.913+(50.031-17.913)*i/167;
   f.box(x-.043,-1.218,up+.056,x+.033,-1.009,lintel-.118,i%5===1?walnut:terracotta);
 }
 word(f,19.047,31.123,-1.322,8.493,1.791);
 signGlow(f,1.369,27.831,1.118,3.824,5);
 signGlow(f,18.983,31.228,-1.673,8.311,2);
}

const beige=new M(0xd8c8b7,.0214),khaki=new M(0xb0a798,.481),
  navy=new M(0x223852,.444),maroon=new M(0x6d3e47,.348),rose=new M(0xd09d91,.357),
  sweater=new M(0x738394,.317),lamb=new M(0xecd9c3,.329);
function tunic(f,x,y,z,length,m,k){
  const shape=[[0,-.076],[.099,0],[.198,-.034],[.379,-.264],[.29,-.337],[.171,-.189],[.19,-length],
    [-.19,-length],[-.171,-.197],[-.293,-.373],[-.387,-.286],[-.228,-.041],[-.1,0]];
  const p=(q,d)=>f.p(x+q[0],y+d,z+q[1]);
  for(const d of [0,.104]){
   const t=p([0,-.177],d);
   for(let i=0;i<shape.length;i++){
     const q=shape[i],r=shape[(i+1)%shape.length];
     if(d)tri(t,p(q,d),p(r,d),m);
     else tri(t,p(r,d),p(q,d),m);
   }
  }
  for(let i=0;i<shape.length;i++){
   const q=shape[i],r=shape[(i+1)%shape.length];
   quad(p(q,0),p(r,0),p(r,.104),p(q,.104),m);
  }
  for(const v of [1,-1])tube(f.p(x,y+.053,z+.082),f.p(x+.206*v,y+.053,z-.081),.015,brass,6);
  tube(f.p(x,y+.053,z+.064),f.p(x,y+.053,z+.207),.009,teak,5);
  if(k%3===1){
    for(let j=0;j<6;j++){
      const b=z-.261-.058*j;
      f.box(x-.173,y-.009,b,x+.173,y+.011,b+.021,white);
    }
  }else if(k%2){
   f.box(x-.012,y-.012,z-length,x+.013,y+.023,z-.091,brass);
  }
}
function simonsStore(){
 group('Simons • street doors, folded metal soffit and individually supported fashion cases');
 const f=bay(...storefront);
 f.box(50.039,-1.121,can+.084,f.n,.534,lintel,khaki);
 // High horizontal louvers to the north of the wood slats.
 for(let i=0;i<22;i++)f.box(50.116,-1.223,can+.189+.244*i,f.n,-1.087,can+.237+.244*i,pewter);
 f.box(50.027,-1.481,can-.024,f.n,.331,can+.092,chrome);
 soffit(f,50.056,f.n-.061,-2.113,.104,can-.128,26,pewter);
 for(const [l,r,y]of [[50.132,59.736,1.023],[66.103,77.549,.161],[78.791,90.772,.201]]){
   f.box(l,y+.052,3.794,r,y+.344,can-.093,creamGlass);
   const n=Math.round((r-l)/1.618);
   framed(f,l,r,y,.334,3.844,n,.052,lead,glaze);
   f.box(l,y+.766,.128,r,y+4.326,.329,ceramic);
   f.box(l,y+.128,.199,r,y+.248,.377,sill);
   f.box(l,y+.121,3.791,r,y+3.447,3.917,white);
   f.box(l,y+3.041,.319,r,y+3.257,3.869,l>77?rose:l>65?cerulean:jade);
   for(const x of [l+.109,r-.074])f.box(x-.081,y-.086,t-.019,x+.081,y+3.209,4.972,back);
   for(let i=0;i<n;i++){
     const x=l+(i+.5)*(r-l)/n,H=2.63-(i%4)*.074;
     if((i+Math.floor(l))%4!==1){
       const m=[rose,navy,maroon,beige,slate,sweater,lamb][(i+Math.round(l))%7];
       f.box(x-.511,y+.798,.338,x+.463,y+1.659,.719,white);
       for(const q of [-.378,.386])f.box(x+q-.009,y+.963,.693,x+q+.009,y+1.021,H+.206,brass);
       f.box(x-.388,y+.951,H+.166,x+.397,y+1.06,H+.203,brass);
       tunic(f,x,y+.963,H,.641+.117*(i%3),m,i);
       for(let k=0;k<3;k++)f.box(x-.238,y+.931,.718+k*.083,x+.225,y+1.299,.785+k*.083,k===1?white:m);
     }else{
       f.box(x-.433,y+.828,.33,x+.51,y+1.051,2.835,darkGreen);
       for(let k=0;k<5;k++){
         const b=1.411+k*.225;
         f.box(x-.311,y+.711,b,x+.248,y+.931,b+.029,jade);
       }
     }
     const p=f.p(x,y+.49,3.79);
     pole(p.x,p.y,3.765,3.842,.094,lamp,9);
   }
 }
 for(const [l,r]of [[59.68,60.234],[65.961,66.207],[77.549,78.791],[90.732,f.n]]){
   f.box(l,.046,.178,r,2.717,can,ceramic);
   f.box(l,.011,.18,r,.127,.428,sill);
 }
 doors(f,60.264,65.96,2.081,t,2.998,6,lead,true);
 framed(f,60.217,65.948,2.154,2.992,3.838,6,.049);
 for(const x of [60.242,65.936]){
   f.box(x-.069,.089,.178,x+.081,2.098,3.817,lead);
   for(let j=0;j<8;j++)f.box(x-.084,.093+j*.242,.177,x+.098,.193+j*.242,3.863,bronze);
 }
 f.box(59.611,-.848,3.718,66.771,2.377,5.011,lightJade);
 f.box(60.104,6.401,.089,67.129,6.518,can,navy);
 f.box(59.611,.318,3.683,66.729,2.341,3.759,back);
 const mark=(l,r,y,z,h,m)=>{
   const a=f.p(l,y,z),b=f.p(r,y,z);
   simonsMark([a.x,a.y],[b.x,b.y],0,z,h,m);
 };
 mark(60.353,65.494,-.902,4.303,.713,darkGreen);
 for(let i=0;i<6;i++){
    const a=f.p(60.492+.884*i,.612,3.669);
    pole(a.x,a.y,a.z,a.z+.038,.094,cove,9);
 }
 // One long clerestory and a green checker of angled ceramic fins.
 fins(f,0,f.n,-1.261,lintel-.049,greenTop,5.567,34.916);
 mark(37.99,55.56,-1.488,14.087,2.111,lime);
 const a=bay([1537.453,-1163.52],[1568.24,-1163.52]);
 fins(a,0,a.n,-.057,lintel+.055,greenTop,0,8.021);
 simonsMark([1557.239,-1163.878],[1567.692,-1163.878],0,14.46,1.447,lime);
 for(const [frm,l,r,y]of [[f,0,f.n,-1.277],[a,0,a.n,-.058]]){
   frm.box(l,y-.919,greenTop-.054,r,y+1.786,greenTop+.661,satin);
   frm.box(l,y-.689,greenTop-.122,r,y+.214,greenTop-.044,shadow);
   frm.box(l,y-.619,greenTop-.137,r,y-.501,greenTop-.09,cove);
 }
}
const lightJade=new M(0xb7c4ad,.479);
function fins(f,l,r,d,b,h,u,v){
 for(const [i,[x,y,z,t]]of [[l,u,b,h],[v,r,b,h],[u,v,b,b+2.619],[u,v,h-1.044,h]].entries()){
   if(y<x+.063)continue;
   f.box(x,d+.111,z,y,d+.36,t,olive);
   const n=Math.ceil((y-x)/.201);
   const rows=i<2?4:1;
   for(let j=0;j<n;j++)for(let k=0;k<rows;k++){
     const p=x+(y-x)*j/n,s=x+(y-x)*(j+1)/n;
     const lo=z+(t-z)*k/rows+.009,hi=z+(t-z)*(k+1)/rows-.008;
     const m=[olive,jade,thyme,darkGreen][(j*13+k*7)%4];
     const a=f.p(p+.009,d+.119,lo),c=f.p(s-.052,d-.029,lo);
     const A=f.p(p+.009,d+.119,hi),C=f.p(s-.052,d-.029,hi);
     quad(a,c,C,A,m);
     const b=f.p(s-.017,d+.117,lo),B=f.p(s-.017,d+.117,hi);
     quad(c,b,B,C,j%2?thyme:jade);
   }
 }
 framed(f,u,v,d+.026,b+2.621,h-1.043,Math.ceil((v-u)/1.911),.059,steel,creamGlass);
 f.box(u,d+.18,b+2.568,v,d+3.393,b+2.717,satin);
 f.box(u,d+3.207,b+2.608,v,d+3.382,h-.809,beige);
 for(let i=0;i<Math.floor((v-u)/1.814);i++){
   const x=u+.374+1.814*i;
   f.box(x,d+.499,b+2.687,x+.276,d+.784,h-.888,white);
   f.box(x+.141,d+.478,h-1.235,x+1.386,d+.731,h-1.147,bright);
 }
}
function bank(){
 group('Yonge • BMO corner office, glazing return, bank machine recess');
 const BMO=new M(0x19547f,.496);
 for(let j=1;j<bankCorner.length;j++){
   const a=bankCorner[j-1],b=bankCorner[j],f=bay(a,b);
   if(j===3){
     f.box(.049,.241,3.812,f.n-.119,2.937,4.023,plaster);
     f.box(-.026,-.105,t-.113,.263,1.116,4.161,pearl);
     f.box(f.n-.288,-.091,t-.116,f.n+.031,1.116,4.137,pearl);
     doors(f,.561,f.n-.615,.052,.226,2.77,6,chrome);
     framed(f,.448,f.n-.49,.105,2.764,4.093,4,.043);
     f.box(.009,-.261,4.111,f.n,.318,4.498,cream);
     framed(f,0,f.n,.125,4.506,10.86,4,.089,steelBlue,ice);
     f.box(.003,.229,4.526,f.n,.631,10.727,navy);
     for(let i=0;i<32;i++)f.box(.011,.071,4.627+i*.188,f.n-.009,.108,4.646+i*.188,screenBlue);
     span(a,b,n=>bankSeal(n*.5,-.038,7.788,4.871,1.109));
   }else if(j===7){
     framed(f,0,f.n,.364,.309,3.436,6,.056,pewter,glaze);
     f.box(-.055,.16,.188,f.n+.023,.469,.34,sill);
     f.box(0,.271,3.441,f.n,.419,4.367,aluminium);
     f.box(.006,.111,4.381,f.n,.369,10.621,navy);
     for(let n=0;n<6;n++)for(const h of [4.434,7.462]){
       const x=f.n*n/6;
       f.box(x+.018,.055,h,x+f.n/6-.019,.158,h+2.996,creamGlass);
       f.box(x-.021,.017,h,x+.011,.214,h+3.039,chrome);
     }
     for(const x of [2.021,3.21]){
       f.box(x-.508,2.298,.192,x+.524,3.457,2.619,BMO);
       f.box(x-.392,2.118,.314,x+.403,2.531,1.817,ceramic);
       f.box(x-.334,2.056,1.072,x+.311,2.117,1.671,back);
       f.box(x-.286,2.032,1.153,x+.272,2.082,1.589,ice);
       f.box(x-.211,2.041,.814,x+.236,2.155,.849,black);
     }
     f.box(.113,3.21,.136,f.n,3.463,4.376,pale);
     f.box(f.n-.057,.364,.096,f.n+.024,3.453,10.647,chrome);
     f.box(.041,.23,3.112,f.n,3.619,3.192,satin);
     span(a,b,n=>{
       type('BMO',n*.52,-.014,3.809,2.158,.571,BMO,3,.091,blue);
       const x=n*.52+1.529;
       tube(v(x,.166,3.805),v(x,-.007,3.805),.353,red,20);
       disc(x,-.007,3.805,.353,red,20);
       for(const [i,j]of [[-.268,.074],[.074,-.073],[-.071,.279]])
          tube(v(x+i,-.019,3.8+i*.132),v(x+j,-.019,3.91-j*.143),.043,white,6);
     });
   }else{
     f.box(0,.001,.118,f.n,.389,10.813,pearl);
     for(let j=0;j<7;j++)f.box(.006,-.015,.361+1.451*j,f.n,.159,.38+1.451*j,pewter);
   }
 }
}
const plaster=new M(0xd2ccc3,.0214),pearl=new M(0xdce0d8,.454),pale=new M(0xdad0bc,.0215);

const orbit=new M(0x7c9fad,-7.369),lake=new M(0x657e86,-7.331),room=new M(0x485866,.456),
  steelFrame=new M(0x9caeaf,.483),paint=new M(0xc9d7d3,.437),bayGlass=new M(0x708e9b,-7.581);
// Independently orient each facet at the two glass projecting stairs and
// each side of the former Nordstrom return. Coordinates are from MP2562.
export const officeGlazing=[
 [1537.463,-1163.519],[1568.294,-1163.519],[1568.363,-1156.861],
 [1568.096,-1136.666],[1566.736,-1136.662],[1558.845,-1128.818],
 [1563.365,-1128.751],[1563.347,-1122.687],[1567.886,-1122.623],
 [1567.487,-1093.973],[1566.599,-1093.986],[1558.713,-1086.146],
 [1563.233,-1086.08],[1563.214,-1079.985],[1567.286,-1079.971],
 [1567.127,-1068.858],[1566.53,-1068.866],[1563.953,-1066.304],
 [1563.938,-1061.101],[1567.016,-1061.056],[1567,-1059.514],
 [1565.686,-1058.242],[1560.067,-1052.798],[1558.753,-1051.526],
 [1557.219,-1051.66],
];
function upper(){
 group('CF Yonge • office curtain wall and a pair of angular glass returns');
 const paneCount=[17,3,11,1,6,3,4,2,16,1,6,3,4,2,6,1,2,3,2,1,1,4,1,1];
 const floorZ=[17.874,21.173,24.651,28.096,31.493];
 for(let n=0;n<officeGlazing.length-1;n++){
   const a=officeGlazing[n],b=officeGlazing[n+1],f=bay(a,b),num=paneCount[n];
   const stairs=n===5||n===6||n===11||n===12;
   const showBlades=n!==3&&n!==4&&n!==9&&n!==10&&n!==15&&n!==16;
   f.box(-.016,-.194,greenTop,.101,.203,31.925,paint);
   for(let j=0;j<num;j++){
     const x=j*f.n/num,y=(j+1)*f.n/num;
     f.box(x-.037,-.049,greenTop,x+.043,.211,31.853,steelBlue);
     if(showBlades){
       const c=(x+y)*.5;
       f.box(c-.039,-.471,greenTop,c+.041,.064,31.719,paint);
       f.box(c-.059,-.479,greenTop,c+.066,-.408,31.757,steelFrame);
     }
     for(let k=0;k<4;k++){
       const u=floorZ[k],h=floorZ[k+1],t=k===0?u+.436:u;
       f.front(x+.004,y-.006,.036,t,h,stairs?lake:(j+n)%4?orbit:bayGlass);
       f.box(x+.006,-.038,t,y-.005,.162,t+.036,nickel);
       f.box(x+.004,.163,t,y-.003,.244,t+.547,j%3===0?blade:steelFrame);
       if(stairs){
         f.box(x,.081,u+.018,y,.976,u+.128,aluminium);
         for(let q=0;q<4;q++){
           const a=x+(y-x)*q/4,b=x+(y-x)*(q+1)/4,z=u+.152+.131*(q+j*4);
           f.box(a,.319,z-.171,b,.978,z,warm);
         }
       }
       const lit=k===1&&n===3||k===2&&n===9||n===5&&k===3||k===0&&(j===4||j===7);
       f.front(x-.012,y+.019,1.037,u-.012,h+.041,lit?cream:room);
       if(lit)f.box(x+.017,.332,h-.338,y-.118,1.058,h-.242,cove);
     }
   }
   f.box(-.012,-.113,31.603,f.n,.258,31.729,tin);
 }
 const q=[[1537.46,-1163.54],[1568.321,-1163.54],[1568.013,-1136.498],
    [1567.547,-1105.178],[1566.987,-1060.016],[1566.201,-1059.224],[1557.062,-1051.623]];
 strip(q,4.511,-.011,greenTop+.059,greenTop+.207,steelFrame,nickel,shadow);
 // The current low storefront extends beneath the two earlier doglegs.
 // Bridge the return to the dark underplate, keeping the setback above.
 for(const [x,y]of [[1558.713,-1086.146],[1558.845,-1128.818]]){
   slab([[x-.215,y+.082],[x-.08,y-5.471],[x+5.531,y-7.886],[x+5.649,y+.247]],greenTop+.23,greenTop+.39,steelFrame,steelBlue,room);
 }
}
function vertical(){
 // Projecting two-sided branded blade beside the northeastern stair.
 const x=1566.994,y=-1059.872;
 for(const h of [12.396,18.335])B(x-1.341,y-.123,h,x+.882,y+.181,h+.221,pewter);
 B(x+.089,y-.157,11.572,x+1.266,y+.181,19.623,lead);
 for(const s of [-1,1])for(const [i,ch]of [...'simons'].entries()){
   const a=[x+.673-s*.352,y-s*.199],b=[x+.673+s*.352,y-s*.199];
   span(a,b,w=>type(ch,w*.5,-.024,18.599-i*.969,ch==='i'?.207:.584,.714,lime,1,.089,green));
 }
}
export function northFront(){
 cornerShop();
 eatalyStreet();
 simonsStore();
 bank();
 bankLobby();
 upper();
 vertical();
}

const screenBlue=new M(0x1371ab,.893),ceruleanDark=new M(0x194066,.561),hotRed=new M(0xea3230,1.341);
function disc(x,y,z,r,c,n){
 const point=a=>v(x+r*Math.cos(a),y,z+r*Math.sin(a));
 for(let i=0;i<n;i++)tri(v(x,y,z),point(TAU*i/n),point(TAU*(i+1)/n),c);
}
function bankSeal(x,y,z,w,h){
 const cx=x+w*.366,r=h*.695;
 type('BMO',x-w*.163,y,z,w*.632,h,led,3,.075,shadow,0,.043);
 tube(v(cx,y+.022,z),v(cx,y-.117,z),r,hotRed,32);
 disc(cx,y-.117,z,r,hotRed,32);
 const p=(a,b)=>v(cx+a*r,y-.132,z+b*r);
 const pts=[[-.756,-.1],[-.594,.236],[-.307,.236],[0,-.043],[.284,.242],[.61,.242],[.741,-.131]];
 for(let i=1;i<pts.length;i++)tube(p(...pts[i-1]),p(...pts[i]),r*.121,led,8);
 tube(p(-.756,-.284),p(.736,-.284),r*.113,led,8);
}
function bankLobby(){
 group('C302 • interior entrance, clear display, desks and open light court');
 // 33 ft front on the internal mall, 7 ft angled return on the
 // 14 Dec plan. The ATM bay faces the short north part of Yonge.
 const a=[1557.943,-1048.971],b=[1547.812,-1048.971],f=bay(a,b);
 framed(f,.041,3.085,.112,.34,4.054,3,.042,chrome,creamGlass);
 doors(f,3.088,7.07,.142,.251,2.896,4,nickel,true);
 framed(f,3.09,7.063,.134,2.897,4.071,4,.046,pewter,ice);
 framed(f,7.071,f.n,.101,.334,4.051,3,.046,chrome,creamGlass);
 f.box(.004,-.093,4.133,f.n,.523,5.013,plaster);
 f.box(.049,-.146,4.202,f.n-.046,-.066,4.977,ceruleanDark);
 span(a,b,n=>bankSeal(n*.501,-.178,4.594,2.473,.456));
 for(let j=0;j<2;j++){
   const l=j?7.282:.23,r=l+2.671;
   for(let k=0;k<20;k++)f.box(l,.215,.559+.149*k,r,.242,.574+.149*k,k%5===1?screenBlue:blue);
 }
 const ri=[1559.688,-1050.176],short=bay(ri,a);
 doors(short,.015,short.n-.018,.02,.228,2.75,2,nickel);
 short.box(0,-.051,2.754,short.n,.211,5.039,pearl);
 const elbow=bay([1560.599,-1050.046],ri);
 elbow.box(-.045,-.047,.166,elbow.n+.036,.253,5.051,pearl);
 const side=bay([1560.604,-1040.602],[1557.064,-1040.608]);
 side.box(-.011,.004,.19,side.n+.021,.122,4.945,aluminium);
 side.box(.183,-.012,.293,side.n-.142,.028,3.77,ceruleanDark);
 span([1560.604,-1040.602],[1557.064,-1040.608],n=>bankSeal(n*.499,-.055,2.289,2.532,.603));
 // Timber feature wall, dark belted columns and small round seating
 // following the 2025 installation photography. Artwork is not copied.
 const room=[[1547.812,-1048.971],[1542.372,-1062.117],[1542.374,-1070.186],
    [1565.648,-1070.186],...bankCorner.slice(0,6),ri,a];
 const oval=(x,y,r)=>Array.from({length:52},(_,k)=>[x+r*Math.cos(TAU*k/52),y+r*Math.sin(TAU*k/52)]);
 const opening=oval(1551.829,-1054.42,2.283);
 slab(room,4.569,4.901,pale,oyster,cream,[opening]);
 plate(room,10.471,cream,true);
 B(1542.348,-1070.172,.125,1565.615,-1069.868,10.477,pearl);
 const sideWall=bay([1542.355,-1061.444],[1547.465,-1049.764]);
 sideWall.box(.096,.081,.106,sideWall.n,.159,4.65,walnut);
 for(let i=0;i<73;i++){
    const x=.166+i*(sideWall.n-.318)/72;
    sideWall.box(x-.043,-.013,.143,x+.042,.136,4.604,i%3?beech:peach);
 }
 span([1542.355,-1061.444],[1547.465,-1049.764],n=>bankSeal(n*.527,-.059,2.888,3.992,.829));
 for(const [x,y]of [[1548.217,-1052.762],[1555.723,-1056.396],[1550.433,-1062.343]]){
   pole(x,y,.24,4.488,.494,blue,22);
   pole(x,y,4.433,4.589,.523,lamp,22);
   pole(x,y,.172,.409,.511,nickel,22);
   for(let i=0;i<5;i++){
      const at=t=>v(x+.501*Math.cos(t),y+.501*Math.sin(t),.419+.398*i+.386*t);
      for(let j=0;j<22;j++)tube(at(TAU*j/22),at(TAU*(j+1)/22),.026,i%2?pewter:cerulean,5);
   }
 }
 // Daylight ring, guard and a deliberately non-figurative arrangement
 // of light pendants in the void, in place of the commissioned artwork.
 strip(opening,.031,-.021,4.874,5.857,creamGlass,glaze,chrome,true);
 strip(opening,.051,-.044,5.847,5.892,lead,steel,chrome,true);
 strip(opening,.031,-.089,4.474,4.538,cove,cove,lamp,true);
 for(let i=0;i<52;i+=4){
   const [x,y]=opening[i];pole(x,y,4.871,5.879,.025,lead,8);
 }
 for(let i=0;i<16;i++){
   const x=1551.829+Math.cos(TAU*i/16)*1.064,y=-1054.42+Math.sin(TAU*i/16)*1.064,h=3.391+.868*Math.cos(i*2.41);
   pole(x,y,h,10.485,.009,nickel,5);pole(x,y,h-.234,h+.123,.093,i%3?cove:creamGlass,8);
 }
 for(const [x,y]of [[1548.436,-1056.762],[1553.661,-1061.957],[1552.037,-1066.114]]){
   pole(x,y,.23,1.021,.088,lead,9);pole(x,y,1.012,1.081,.562,teak,24);
   for(const s of [-1,1]){
     const c=x+s*.962;
     pole(c,y,.272,.684,.089,steel,9);
     pole(c,y,.674,.861,.399,s>0?cerulean:peach,17);
     const p=oval(c,y,.387);
     strip(p.slice(s<0?17:0,s<0?35:10),.056,-.015,.758,1.275,s>0?cerulean:peach);
   }
 }
 for(let k=0;k<7;k++){
   const x=1553.668+.421*k,y=-1053.288-.766*k;
   pole(x,y,.248,.307,.134,lead,15);pole(x,y,.274,1.361,.031,steel,10);
   if(k<6)tube(v(x,y,1.327),v(x+.421,y-.766,1.327),.015,lead,6);
 }
}
