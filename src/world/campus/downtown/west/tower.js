
// Remnant of St George the Martyr. Four elevations, separate returns of
// each arch and diagonal weathering of the buttresses. The original nave
// was destroyed. Keep the view from John Street through the churchyard.
import {
  M,B,X,Y,Z,v,pi,tau,quad,tri,face,panel,place,group,span,emitter,
  rod,rodZ,beam,plate,slab,rim,frame,rect,div,mix,text,flasher,rainpipe,
  tube,onyx,highGlass,black,clear,zinc,lead,alloy,ash,stone,shell,cream,sill,
  iron,brass,snow,ivory,warmWall,lamp,rubber,oak,cedar,walnut,pine,
} from './craft.js';
import {ruin} from './george-plan.js';
const ochre=new M(0x82775f,.0215),buff=new M(0x897757,.0215),dark=new M(0x756853,.0215),
  tan=new M(0x776b56,.0215),lime=new M(0xb3a592,.0212),brick=new M(0x726850,.0215),
  eroded=new M(0x756448,.0215),warm=new M(0x8a784e,.0215),door=new M(0x7a8085,.0218),
  corner=new M(0x73654b,.0215),weather=new M(0x574f42,.0212),cap=new M(0x91836c,.0212),
  glass=new M(0x697c86,-8),dusk=new M(0x313232,.37926),leadBlue=new M(0x6f7378,.49),
  vent=new M(0x433e34,.38),hood=new M(0x7d7056,.0215);
const chapelBlue=new M(0x589cb7,.0218), sky=new M(0x59a2bd,.0218),
  blueRecess=new M(0x447e9c,.0218),glassBlack=new M(0x141a1f,.393),
  paleBlue=new M(0x638597,-7);
const tones=[ochre,tan,dark,brick,eroded,buff,warm];
// Two tangent circular arcs meet at the crown.
function lancet(c,r,z,s,d,m,doorway=false,belfry=false) {
  const n=14,y=.127;
  const pt=(side,j,w,b)=>{const a=Math.acos(r/(2*r+w))*j/n;return v(c+side*((2*r+w)*Math.cos(a)-r),b,s+(2*r+w)*Math.sin(a));};
  for(let side of [-1,1]){
    const x=c+side*r;
    B(x-.039,y-.117,z,x+.041,d+.163,s,cap);
    for(let i=0;i<n;i++){
      const a=pt(side,i,0,y),b=pt(side,i+1,0,y);
      if(side>0)quad(a,b,b.add(Y.scale(d-.086)),a.add(Y.scale(d-.086)),cap);
      else quad(b,a,a.add(Y.scale(d-.086)),b.add(Y.scale(d-.086)),cap);
      const l=side>0?a:b,u=side>0?b:a;
      tri(v(c,d,s),v(l.x,d,l.z),v(u.x,d,u.z),doorway?m:belfry?vent:m);
      for(let k=0;k<3;k++){
        const r=k*(doorway?.123:.063),w=doorway?.121:.064,q=-.021-k*.059;
        const p=pt(side,i,r,q),t=pt(side,i+1,r,q),g=pt(side,i+1,r+w,q),h=pt(side,i,r+w,q);
        const tone=doorway?[ash,lime,leadBlue][k]:[cap,dark,hood][k];
        if(side>0)quad(p,h,g,t,tone);else quad(t,g,h,p,tone);
        quad(g,h,h.add(Y.scale(.096)),g.add(Y.scale(.096)),weather);
        quad(p,t,t.add(Y.scale(.096)),p.add(Y.scale(.096)),lime);
        if(k===2&&i%2===0)beam(p,h,.016,.018,eroded,Y);
      }
    }
    for(let j=0;j<3;j++){
      const dx=(doorway?.123:.063)*j,dx1=(doorway?.123:.063)*(j+1);
      const a=x+dx*side,b=x+dx1*side;
      B(Math.min(a,b),-.021-j*.059,z,Math.max(a,b),.156,s+.026,doorway?[ash,lime,leadBlue][j]:[lime,dark,hood][j]);
    }
    B(x-.137,-.172,s-.028,x+.142,.17,s+.046,cap);
    B(x-.114,-.179,s-.089,x+.115,.16,s-.026,weather);
  }
  if(m!==chapelBlue)panel(c-r,c+r,d,z,s+.013,m);
  if(doorway&&m===chapelBlue){
    const k=c+.017;
    for(let j=0;j<11;j++){
      const x=div(j+.5,11,c-r,c+r),w=r/11;
      const h=s+Math.sqrt(Math.max(0,4*r*r-(Math.abs(x-c)+r)**2));
      const l=x-w+.001,r0=x+w-.001;
      if(r0<=k-.153||l>=k+.153)B(l,d-.027,z,r0,d+.071,h,j%3?chapelBlue:sky);
      else {
        B(l,d-.027,z,r0,d+.071,z+1.794,chapelBlue);
        B(l,d-.027,z+2.753,r0,d+.071,h,chapelBlue);
      }
    }
    for(const [z0,z1]of [[z+.18,z+.628],[z+.764,z+1.111],[z+1.238,z+1.666]]){
      for(let j=0;j<3;j++){
        const x=div(j,3,c-r+.081,c+r-.076),w=(r*2-.157)/3;
        panel(x+.039,x+w-.042,d-.061,z0+.037,z1-.039,sky);
        frame(x+.017,x+w-.018,d-.082,z0,z1,.029,.064,blueRecess);
      }
    }
    for(let s of [-1,1]){
      const x=k+.191*s;
      B(x-.071,d-.049,z+1.774,x+.071,d+.039,z+2.819,chapelBlue);
    }
    frame(k-.17,k+.17,d-.103,z+1.757,z+2.806,.039,.174,sky);
    panel(k-.138,k+.137,d-.031,z+1.787,z+2.772,paleBlue);
    B(k-.142,d+.12,z+1.769,k+.14,d+.152,z+2.793,glassBlack);
    for(let h of [z+1.804,z+2.294])panel(k-.126,k+.126,d-.052,h,h+.431,glassBlack);
    B(k-.15,d-.115,z+2.236,k+.157,d-.045,z+2.291,sky);
    B(c+.521,d-.083,z+1.339,c+.601,d-.016,z+1.657,iron);
    rod(v(c+.566,d-.077,z+1.498),v(c+.566,d-.189,z+1.498),.044,brass,8);
  }else if(doorway){
    for(let j=0;j<16;j++){
      const x=div(j+.5,16,c-r,c+r),t=s+Math.sqrt(Math.max(0,4*r*r-(Math.abs(x-c)+r)**2));
      const w=r/16;
      B(x-w+.003,d-.069,z,x+w-.003,d+.063,t,j%4?door:leadBlue);
      if([0,1,7,8,14,15].includes(j)){
        for(let h=z+.144;h<t-.041;h+=.178)rod(v(x,d-.064,h),v(x,d-.102,h),.021,onyx,6);
      }
    }
    for(let x of [c-.073,c+.072])rodZ(x,d-.162,z+1.045,z+1.284,.021,bronze,8);
    B(c-.617,d-.128,z+1.418,c+.611,d-.059,z+1.474,iron);
    B(c-.044,d-.151,z+1.364,c+.044,d-.133,z+1.568,black);
    rod(v(c,d-.158,z+1.466),v(c,d-.187,z+1.466),.027,brass,6);
  }else if(belfry){
    for(let h=z+.071;h<s+r*1.698;h+=.151){
      const x=h<s?r:Math.sqrt(Math.max(r*r,4*r*r-(h-s)**2))-r;
      if(x<.041)continue;
      B(c-x,y+.066,h-.026,c+x,d+.02,h+.037,vent);
      quad(v(c-x,y+.03,h-.041),v(c+x,y+.03,h-.041),v(c+x,d,h+.076),v(c-x,d,h+.076),lead);
    }
  }else {
    panel(c-r,c+r,d+.161,z,s,dusk);
    B(c-.028,d-.066,z,c+.029,d+.038,s,leadBlue);
    for(let h=z+.149;h<s-.032;h+=.245)B(c-r,d-.029,h,c+r,d+.039,h+.013,alloy);
    B(c-r-.083,-.159,z-.156,c+r+.086,.223,z,cap);
  }
}
const bronze=new M(0x413830,.372);
function facade(w,id){
  const x=w*.5,east=id===2,entrance=id===0||east,arcH=east?4.885:5.982;
  if(id===1)B(x-.451,.076,9.209,x+.448,.372,9.384,leadBlue);
  // The two upper floors take a single lancet. The bell chamber has
  // paired apertures divided by a slender mullion.
  const slots=[[.211,arcH,entrance?(east?.665:.873):0],[east?5.056:6.662,11.928,east?.452:.444],[12.896,17.456,.427],[18.179,23.993,.526]];
  let last=.114;
  for(let i=0;i<slots.length;i++){
    const [z,h,r]=slots[i];
    B(.012,.017,last,w-.011,.522,z,tones[(i+id)%5]);
    if(!r)B(.012,.014,z,w-.014,.511,h,ochre);
    else{
      let a=.009;
      const centres=i===3?[x-.728,x+.728]:[x];
      for(let c of centres){
        B(a,.019,z,c-r,.523,h,id%2?buff:ochre);
        const t=i===0?(east?2.782:3.219):i===1?(east?7.725:10.583):i===2?16.217:22.657;
        const j=i===0?(east?.46:.607):i===1?(east?5.185:7.116):i===2?13.5:18.652;
        B(c-r,.024,z,c+r,.518,j,brick);
        B(c-r,.036,t+1.722*r,c+r,.532,h,ochre);
        for(let s of [-1,1]){
          const at=u=>v(c+s*r*(2*Math.cos(u*pi/3)-1),.043,t+2*r*Math.sin(u*pi/3));
          for(let k=0;k<12;k++){
            const p=at(k/12),q=at((k+1)/12);
            const l=s>0?q:p,b=s>0?p:q;
            quad(l,b,v(b.x,.043,t+1.745*r),v(l.x,.043,t+1.745*r),ochre);
          }
        }
        lancet(c,r,j,t,.364,i===0?(east?chapelBlue:door):i===3?vent:glass,!i,i===3);
        if(east&&i===1){
          B(c-r,.061,j,c+r,.199,t,leadBlue);
          tri(v(c-r,.064,t),v(c+r,.064,t),v(c,.064,t+1.72*r),leadBlue);
          B(c-.117,-.204,4.679,c+.125,-.076,4.868,stone);
          B(c-.097,-.217,4.721,c+.11,-.191,4.826,lamp);
        }
        a=c+r;
      }
      B(a,.017,z,w-.012,.517,h,tan);
    }
    if(i<3&&(!east||i)){
      B(-.03,-.102,h-.005,w+.031,.289,h+.103,weather);
      B(-.062,-.166,h+.082,w+.075,.197,h+.271,alloy);
      B(.193,-.184,h+.025,w-.178,.078,h+.094,onyx);
      B(-.019,-.094,h+.249,w+.024,.172,h+.314,cap);
    }
    last=h+(east&&!i?-.01:.308);
  }
  B(-.006,.026,23.972,w+.02,.547,24.928,brick);
  B(-.109,-.161,23.879,w+.074,.257,24.021,weather);
  B(-.088,-.131,23.983,w+.069,.224,24.089,lime);
  for(let j=0;j<21;j++){
    const r=div(j+.5,21,.011,w-.011);
    B(r-.063,-.084,23.799,r+.066,.063,23.911,cap);
  }
  for(let i=0;i<4;i++){
    const a=div(i,4,0,w),b=div(i+.592,4,0,w);
    B(a,.021,24.888,b,.533,25.339,tan);
    if(i===0){B(a-.039,-.029,25.199,b+.066,.56,25.622,corner);B(a-.053,-.041,25.594,b+.085,.612,25.678,weather);}
    B(a-.037,-.022,25.29,b+.035,.57,25.384,cap);
    B(b,-.028,24.866,div(i+1,4,0,w),.552,24.96,lime);
  }
  for(let s of [-1,1]){
    const x=s<0?.125:w-.127;
    let z=.092;
    for(let [t,d,r]of [[6.721,.518,.263],[13.144,.404,.234],[17.894,.308,.197],[23.731,.211,.162]]){
      B(x-r,-d,z,x+r,.188,t,corner);
      B(x-r-.029,-d-.037,t-.077,x+r+.026,.218,t+.037,weather);
      B(x-r-.053,-d-.078,t-.028,x+r+.079,.229,t+.054,onyx);
      const a=v(x-r-.026,-d-.056,t+.011),b=v(x+r+.027,-d-.056,t+.011);
      const c=v(x+r+.021,.094,t+.369),u=v(x-r-.025,.094,t+.369);
      quad(a,b,c,u,cap);
      tri(a,u,v(a.x,.086,t-.021),corner);
      tri(b,v(b.x,.087,t-.011),c,corner);
      for(let k=1;k<6;k++){
        const q=div(k,6,z,t);
        B(x-r,-d-.013,q,x+r,-d+.009,q+.063,tones[(k+id)%7]);
      }
      z=t+.04;
    }
  }
  if(east){
    B(x-1.013,-.804,.156,x+1.011,.375,.334,cap);
    B(x-.968,-.401,.313,x+.981,.39,.477,lime);
  }else if(entrance){
    for(let j=0;j<3;j++){
      const t=-1.189+j*.396;
      B(x-1.291,t,.111,x+1.293,j===2?.393:t+.407,.343+j*.132,cap);
      B(x-1.304,t-.028,.292+j*.132,x+1.306,t+.063,.346+j*.132,lime);
    }
  }
}
export function bellTower(){
  group('St George / detached west tower, buttresses and pointed bell openings');
  for(let i=0;i<4;i++)span(ruin[i],ruin[(i+1)%4],w=>facade(w,i));
  slab(ruin,23.491,23.78,weather,lead);
  slab(ruin.map(([x,y])=>[607.767+(x-607.767)*.758,-1270.761+(y+1270.761)*.758]),5.932,6.055,weather,lead);
  for(let i=1;i<3;i++)plate(ruin,i===1?11.89:17.421,weather);
  const grass=[new M(0x567035,.25),new M(0x819e53,.257),new M(0x738344,.248)];
  for(let i=0;i<142;i++){
    const x=605.422+((i*757)%137)/137*4.722,y=-1273.531-.916*(Math.sin(i*7.112)+1)*.52;
    for(let j=0;j<4;j++){
      const d=v(Math.sin(i+j*.722),Math.cos(i+j*.722),0),side=d.cross(Z),a=v(x,y,.211);
      const b=a.add(d.scale(.186)).add(Z.scale(.142+.068*(j%3)));
      const c=b.add(d.scale(.166)).add(Z.scale(.011));
      tri(a,b.add(side.scale(.057)),c,grass[(i+j)%3]);
      tri(c,b.sub(side.scale(.061)),a,grass[(i+j+1)%3]);
    }
  }
  // Low masonry fragments, all oriented about the old tower axis.
  place(v(609.947,-1272.801),v(.99856,.0536),()=>{
    for(let [x,w,h]of [[0,1.058,2.038],[2.488,1.496,1.952],[4.063,1.155,1.068]]){
      B(x,-.213,.171,x+w,.224,h,brick);
      B(x-.025,-.269,h-.059,x+w+.023,.269,h+.083,cap);
      B(x+w-.293,-.369,.133,x+w+.073,.338,h+.087,tan);
    }
    for(let x of [1.071,2.467]){
      B(x-.07,-.069,.215,x+.071,.081,2.068,iron);
      rodZ(x,.007,2.001,2.197,.091,lead,8,.028);
    }
    for(let z of [.363,1.547,1.888]){
      B(1.092,-.064,z,2.467,.036,z+.043,iron);
    }
    for(let i=0;i<12;i++){
      const x=div(i+.5,12,1.135,2.426);
      const z=1.921+.137*Math.sin(i*pi/11);
      B(x-.014,-.058,.346,x+.016,.006,z,iron);
      rodZ(x,-.038,z-.012,z+.092,.031,iron,6,.008);
    }
    B(1.984,-.134,1.074,2.449,-.048,1.176,lead);
    B(3.968,-.818,.163,4.409,-.136,1.167,cap);
    B(3.996,-1.325,.136,4.496,-.816,.803,tan);
    B(3.96,-1.38,.795,4.523,-.754,.841,lime);
    B(2.731,-.264,.829,3.371,-.204,1.481,weather);
    frame(2.761,3.348,-.278,.847,1.46,.027,.049,bronze);
    for(let k=0;k<7;k++)B(2.819,-.283,1.289-.051*k,3.287,-.269,1.311-.051*k,cap);
    B(5.071,-.091,.181,5.427,1.113,1.288,ochre);
    B(5.044,-.106,1.235,5.447,1.144,1.319,lime);
  });
}
