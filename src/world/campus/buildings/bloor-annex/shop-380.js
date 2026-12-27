// 380–382. C5476789 gives the fabric, not the May 2026 tenant at 380.
// The sign treatment and merchandising are estimates. See bloor-last-evidence.md.
import {B,v,quad,tri,rod,place,Y,panel,glazing,zinc,lead,ash,brass,cream} from '../bloor/detail.js';
import {colour,bone,ebony,metal,maple,leaf,jade,walnut,bar,disc,globe,frame,loop,millwork} from './shop-millwork.js';
import {shell,plant,counter,register,bottle} from './shop-room.js';
import {typeLine as type} from './shop-type.js';
const buff=colour(0xc8bca4,.0214),brown=colour(0x693f36,.0215),tin=colour(0xaaa89e,.46),aluminium=colour(0xcac8bb,.41),blue=colour(0x586872,.39);
const coal=colour(0x413d42,.0214),umber=colour(0x74473c,.0215),plaster=colour(0xded8cc,.0214);

function attic(x,h){
  // The shallow depth and concealed connection are inferred from the narrow
  // amount visible above the east coping. Keep the flat roof behind.
  const y=1.211,d=4.349,r=1.644,z=h+1.763;
  tri(v(x-r,y,h),v(x+r,y,h),v(x,y,z),brown);
  tri(v(x+r,d,h),v(x-r,d,h),v(x,d,z),umber);
  for(const s of [-1,1]){
    const l=v(x+s*(r+.167),y-.278,h-.038),t=v(x,y-.278,z+.181),dy=Y.scale(d-y+.473);
    const q=s<0?l:t,p=s<0?t:l;
    quad(q,p,p.add(dy),q.add(dy),coal);
    for(let i=0;i<14;i++){
      const a=l.add(t.sub(l).scale(i/14));
      rod(a,a.add(dy),.019,lead,4);
    }
    for(const [offset,thick,m]of [[.0,.112,ebony],[-.164,.091,aluminium],[-.288,.047,tin]]){
      const dv=v(0,-.024,offset);
      rod(l.add(dv),t.add(dv),thick,m,4);
    }
    rod(l,l.add(dy),.067,lead,7);
  }
  rod(v(x,y-.31,z+.19),v(x,d+.187,z+.19),.067,metal,8);
  for(let i=0;i<6;i++){
    const u=1.066-i*.077;
    B(x-u*.442,y-.036,h+.27+i*.098,x+u*.442,y+.019,h+.335+i*.098,metal);
  }
}
function window380(x,s,t,w,west){
  const l=x-w/2,r=x+w/2;
  B(l-.13,-.104,s-.133,r+.137,.381,s,cream);
  B(l-.087,-.139,s-.05,r+.093,.291,s+.03,tin);
  B(l-.065,.053,t,r+.071,.263,t+.077,metal);
  for(const u of [l,r-.089])B(u,.025,s,u+.089,.33,t,brown);
  frame(l+.049,r-.049,.093,s+.019,t,.063,aluminium);
  panel(l+.108,r-.108,.156,s+.084,t-.065,glazing(-7));
  B(l+.071,.076,s+.551,r-.071,.196,s+.598,aluminium);
  B(x-.013,.089,s+.088,x+.031,.187,s+.574,aluminium);
  for(let i=0;i<17;i++){
    const z=t-.144-i*.073;
    B(l+.137,.248,z,r-.139,.308,z+.059,west?buff:blue);
  }
  B(l,.14,s-.051,r,2.886,s+.028,walnut);
  B(l,2.801,s,r,2.923,t,west?blue:coal);
  B(l,.196,t-.008,r,2.872,t+.052,cream);
  for(const u of [l,r-.031])B(u,.274,s,u+.031,2.829,t,cream);
  const c=l+.394;
  B(c-.261,-.231,s+.043,c+.269,.394,s+.532,west?tin:ash);
  B(c-.226,-.242,s+.083,c+.227,-.22,s+.496,lead);
  for(let k=0;k<14;k++)B(c-.212,-.251,s+.107+k*.026,c+.213,-.231,s+.119+k*.026,west?tin:metal);
  for(const u of [c-.189,c+.19])rod(v(u,-.196,s+.052),v(u,-.034,s-.161),.015,lead,5);
}
export function healUpper(w,z,h,m){
  const s=4.394,t=6.345;
  B(0,-.008,z,w,.156,s,m);
  B(0,-.009,t,w,.19,h,m);
  let start=0;
  for(const [x,span,west] of [[2.215,2.05,true],[5.951,2.072,false]]){
    const l=x-span/2,r=x+span/2;
    B(start,-.008,s,l,.183,t,m);
    B(l-.071,-.064,t,r+.066,.074,t+.192,brown);
    for(let k=0;k<22;k++)B(l-.055+k*(span+.113)/22,-.076,t+.034,l+.031+k*(span+.113)/22,.042,t+.187,k%4?m:umber);
    window380(x,s,t,span,west);
    start=r;
  }
  B(start,-.008,s,w,.183,t,m);
  // Bed joints and worn headers on either side of the vertical seam.
  for(let j=0;j<Math.floor((h-z)/.097);j++){
    const u=z+.031+j*.097;
    for(const [a,b] of u>s-.016&&u<t+.205?[[0,1.109],[3.334,4.837],[7.109,w]]:[[0,w]]){
      panel(a,b,-.014,u,u+.005,umber);
      for(let x=a+(j%2?.104:.213);x+.214<b;x+=.228){
        const k=Math.floor((x+u)*43);
        if(k%7===1||k%17===0)panel(x,x+.22,-.016,u+.009,u+.093,k%7===1?umber:brown);
      }
    }
  }
  const seam=w*.461;
  for(const [a,b] of [[.464,seam-.079],[seam+.239,w-.552]]){
    B(a,-.04,h-.541,b,.044,h-.408,buff);
    for(let x=a+.174;x<b-.042;x+=.289)B(x,-.047,h-.542,x+.007,-.031,h-.402,ash);
  }
  B(0,-.086,h-.144,w,.258,h+.057,coal);
  B(0,-.102,h+.033,w,.249,h+.094,lead);
  rod(v(seam,-.084,3.919),v(seam,-.084,h+.109),.051,ebony,8);
  for(const u of [4.471,6.418,h-.236])B(seam-.088,-.145,u,seam+.086,.031,u+.042,metal);
  for(const z of [5.493,6.016,6.468])B(8.534,-.123,z,8.631,.045,z+.085,brown);
  attic(w*.692,h);
  // A shaded party wall faces the alley. Leave the first stretch blind.
  place(v(w,0),Y,()=>{
    for(const a of [.487,11.384]){
      rod(v(a,-.081,.396),v(a,-.081,h+.08),.056,lead,8);
      for(const u of [.867,3.428,6.742])B(a-.102,-.156,u,a+.091,.019,u+.064,metal);
      rod(v(a,-.08,.432),v(a,-.253,.235),.056,lead,8);
    }
    B(.127,-.041,.21,16.82,.079,.522,brown);
    B(12.684,-.086,.185,13.819,.153,2.559,lead);
    frame(12.633,13.862,-.116,.183,2.61,.079,metal);
    B(12.842,-.188,1.189,12.954,-.052,1.241,metal);
    B(12.451,-.557,2.645,14.031,.114,2.717,lead);
    for(let j=0;j<5;j++)B(12.899,-.104,.445+j*.057,13.584,-.081,.471+j*.057,metal);
  });
}
export function freshiiFront(p){
  const {a,b,head,h,l}=p,green=colour(0x0e9160);
  B(a,-.232,head,b,.34,h+.227,green);
  B(a,-.247,head-.023,b,.142,head+.038,aluminium);
  type('freshii',b-1.107,-.304,head+.422,1.429,.506,bone,1,.082,lead);
  for(let j=0;j<4;j++){
    const x=a+.483+j*(l-a-.503)/4;
    B(x-.196,.067,1.526,x+.196,.083,2.039,metal);
    disc(x,.059,1.785,.176,[maple,buff,jade,tin][j],11);
    for(let k=0;k<5;k++)disc(x+.085*Math.cos(1.24*k),.051,1.785+.08*Math.sin(1.24*k),.047,[leaf,berry,melon][(k+j)%3],6);
  }
  for(const x of [a+.516,a+1.322]){
    B(x-.198,.076,.708,x+.198,.097,1.184,green);
    for(let k=0;k<4;k++)panel(x-.114,x+.134-.019*k,.058,.841+k*.066,.855+k*.066,bone);
  }
}
function upstairs(a,b){
  const x=(a+b)/2;
  B(a,.088,.134,b,.252,4.019,brown);
  B(a-.034,-.158,.162,b+.02,.158,.236,ash);
  B(a+.016,-.112,.217,b-.021,.233,.331,cream);
  B(a+.033,-.036,.311,b-.06,.181,2.868,plaster);
  frame(a+.082,b-.094,-.063,.322,2.816,.046,bone);
  B(a+.15,-.074,.338,b-.162,.091,2.679,bone);
  for(const u of [a+.206,x+.043])frame(u,u+.299,-.084,.527,1.96,.017,plaster);
  disc(x,-.091,2.213,.305,blue,20,.851);
  B(x-.339,-.103,1.897,x+.339,-.059,2.208,bone);
  for(let j=0;j<=6;j++){
    const angle=j*Math.PI/6;
    rod(v(x,-.111,2.215),v(x+.312*Math.cos(angle),-.111,2.217+.267*Math.sin(angle)),.013,bone,5);
  }
  B(x-.156,-.112,1.463,x+.156,-.064,1.534,metal);
  disc(b-.26,-.119,1.136,.039,brass,10);
  B(a+.123,-.064,2.87,b-.151,.018,3.155,metal);
  panel(a+.159,b-.174,-.073,2.92,3.109,blue);
  // No conjectural apartment number.
}
const berry=colour(0xb24357),melon=colour(0xe9943b),acai=colour(0x67324f),pineapple=colour(0xeeca62),pulp=colour(0xc39670);
function bowl(x,y,z,base){
  bar(x,y,z,.126,.082,pulp,10,.132);
  bar(x,y,z+.119,.023,.138,bone,10);
  bar(x,y,z+.141,.009,.13,base,10);
  for(let j=0;j<7;j++){
    const u=x+.089*Math.cos(j*.898),t=y+.089*Math.sin(j*.898);
    if(j<3)bar(u,t,z+.15,.025,.031,pineapple);
    else globe(u,t,z+.158,.033,j<5?berry:acai,6);
  }
  disc(x,y-.123,z+.077,.036,bone,9);
}
export function healStore(p){
  const end=p.b;
  p.b=end-1.194;
  p.w=p.b-p.a;
  p.mid=(p.a+p.b)*.5;
  p.n=0;p.m=1;
  millwork(p);shell(p);
  const {a,b,mid,r,head,d,deep}=p;
  upstairs(b,end);
  const sand=colour(0xd0b699,.0218),spruce=colour(0x274939),sky=colour(0x559dba);
  B(a,-.164,head,b,.176,4.014,sand);
  B(a+.047,-.197,head+.051,b-.052,-.082,3.951,buff);
  type('HEAL',mid+.02,-.259,3.489,1.848,.53,metal,0,.072,metal,0,.062);
  type('HEAL',mid,-.301,3.509,1.822,.501,bone,0,.114,metal,0,.062);
  type('WELLNESS',mid,-.259,3.081,1.168,.135,spruce,1,.068,spruce,0,.194);
  for(const x of [r+.044,b-.169])B(x-.037,-.126,.526,x+.024,.066,head,metal);
  B(r,-.151,.202,b-.095,.202,.517,metal);
  B(r+.063,.169,.938,b-.126,.682,1.018,maple);
  for(const x of [r+.141,b-.267])B(x-.034,.267,.18,x+.027,.655,.943,walnut);
  for(let i=0;i<4;i++){
    const x=r+.301+.508*i;
    bowl(x,.413,1.021,[acai,melon,sky,berry][i]);
    B(x-.162,.186,1.012,x+.158,.238,1.103,cream);
    type(['ACAI','MANGO','BLUE MAGIC','DRAGON'][i],x,.179,1.057,.244,.046,metal,1,.008);
  }
  plant(b-.294,.566,1.019,.632,jade);
  B(b-.241,.771,.78,b-.109,4.912,.919,maple);
  for(let i=0;i<3;i++){
    const x=b-.644,y=1.49+i*.717;
    bar(x,y,.181,.429,.037,brass);
    bar(x,y,.181,.031,.151,brass);
    bar(x,y,.603,.079,.192,jade,10);
  }
  counter(a+.193,b-.192,3.73,1.108,maple,cream);
  register(a+.774,3.808,1.108);
  for(let i=0;i<3;i++){
    const x=b-.477-i*.525;
    B(x-.169,3.887,1.102,x+.153,4.171,1.319,metal);
    bar(x,4.022,1.316,.303,.104,[acai,melon,berry][i],8,.137);
    bar(x,4.022,1.619,.044,.156,ebony);
    disc(x,3.877,1.209,.034,coolMint,8);
  }
  panel(a+.087,b-.101,deep-.01,.187,head,plaster);
  for(let i=0;i<2;i++){
    const x=a+1.053+i*1.78;
    B(x-.783,deep-.237,1.605,x+.783,deep-.009,2.53,spruce);
    type(i?'SMOOTHIES':'BOWLS',x,deep-.266,2.346,1.043,.128,bone,0,.033);
    for(let j=0;j<4;j++){
      const u=x-.529+j*.351;
      disc(u,deep-.252,2.019,.144,[acai,melon,sky,berry][j],10);
      panel(u-.104,u+.104,deep-.246,1.771,1.803,bone);
    }
  }
  for(let j=0;j<2;j++){
    const z=.631+j*.496;
    B(a+.212,deep-.39,z,b-.201,deep-.079,z+.052,maple);
    for(let i=0;i<15;i++)bottle(a+.507+i*.2,deep-.31,z+.058,.282,[jade,melon,acai][(i+j)%3]);
  }
}
const coolMint=colour(0xc9f0da,1.361);
