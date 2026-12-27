// Shared party walls stay closed. Exposed returns, loading doors, brick piers
// and rear service windows are generated only where they face a lane or street.
import {B,rod,v,place,X,Y,Z,span,opening,glazing,ribbon,plate,door,lead,zinc,
  brass,slate,pair,bronze,cream,pale,iron,ivory,walls,smoke,panel,enamel,
  sign,label,subway,ash,stone,curtain,arch,snow,lights,quad,tri,condenser} from './finishes.js';
import {plant,lane} from './utilities.js';
import {head} from './storefronts.js';
import {spring} from './heritage.js';
import {modern,podium} from './highrise.js';

function roof(f) {
  const {ring,style,d}=f;
  const stepped=style==='carlton'?22.03:spring(f);
  const gable=['hip','green','gable'].includes(style);
  const mansard=['mansard','twin','shed'].includes(style);
  const roofH=mansard?f.h:stepped;
  const t=roofH-.071;
  const clip=mansard?1.03:gable?Math.min(d*.84,11.84):0;
  const cut=ring.map(([x,y],i)=>[x+(i<2?f.s*clip:0),y]);
  plate(cut,t,ash);
  for(let i=1;i<cut.length;i++) {
    const a=cut[i],b=cut[(i+1)%cut.length];
    span(a,b,w=>{
      B(0,-.031,t-.07,w,.112,t+.171,lead);
      B(0,-.057,t+.17,w,.144,t+.215,zinc);
    });
  }
  const rear=cut.length-2;
  span(cut[rear],cut[rear+1],w=>plant(f,w,t,clip));
}

function roadFace(f,w,h) {
  const m=walls[f.wall],style=f.style;
  const height=head(f);
  if(style==='odd'||style==='masonic'||style==='postal'||style==='barron'){
    const n=Math.max(1,Math.round(w/(style==='postal'?3.81:3.56)));
    const count=style==='odd'||style==='masonic'?3:2;
    const pitch=(h-height)/count;
    for(let k=0;k<n;k++){
      const dx=w/n,u=dx*(k+.5);
      if(style==='postal'){
        B(u-dx*.5,0,.139,u+dx*.5,.48,height,m);
        arch(u,-.039,3.03,dx*.289,.248,.12,stone,13);
        B(u-dx*.29,-.061,.974,u+dx*.29,.037,3.03,lead);
      }else if(k<2||style==='odd'){
        const odd=style==='odd';
        const entries=odd?(k===2||k===5||k===8?[0]:[]):[1];
        curtain(u-dx*.5,u+dx*.5,0,.135,height,odd&&k<3?3:2,1,entries,1.86);
        if(odd){
          const p=u-dx*.5;
          B(p-.086,-.131,.14,p+.111,.221,height,bronze);
          B(p-.111,-.169,.133,p+.147,.239,.81,stone);
          if(!entries.length)B(p,-.079,.13,p+dx,.169,.61,iron);
          if(k===0||k===3||k===6){
            B(p-.141,-.147,height,p+.173,.269,h,m);
            for(const z of [height,height+pitch,height+pitch*2])
              B(p-.191,-.226,z,p+.213,.212,z+.16,cream);
          }
          for(let a=0;a<6;a++)B(p+a*dx/6,-.103,2.687,p+a*dx/6+.037,.092,3.27,bronze);
          B(p,-.12,2.633,p+dx,.082,2.698,bronze);
        }
        B(u-dx*.51,-.174,height-.754,u+dx*.51,.16,height,bronze);
      }else{
        B(u-dx*.5,.006,.17,u+dx*.5,.276,height,m);
        B(u-.64,-.026,.98,u+.64,.055,3.02,lead);
        panel(u-.56,u+.56,-.041,1.079,2.947,glazing());
      }
      for(let j=0;j<count;j++){
        const z=height+j*pitch,r=Math.min(.79,dx*.26);
        panel(u-dx*.5,u-r,0,z,z+pitch,m);panel(u+r,u+dx*.5,0,z,z+pitch,m);
        panel(u-r,u+r,0,z,z+.794,m);
        opening(u,0,z+.794,z+pitch-.592,r*2,z+pitch,m,cream,j===count-1,2,k+j*19);
      }
      B(u-dx*.5-.087,-.058,height,u-dx*.5+.086,.12,h,m);
    }
    for(const z of [height,h-.21])B(0,-.21,z-.147,w,.118,z+.05,style==='masonic'?m:cream);
    return;
  }
  if(modern(f)){
    if(style==='carlton'&&f.tail) {
      curtain(0,w,.019,.106,height,Math.ceil(w/2.44),1,[2,3,7,8],3.1);
      B(.05,-.201,height-.964,w-.05,.039,height,enamel.red);
      label('Shoppers Drug Mart',w*.767,-.242,height-.761,w*.33,.557,snow);
      label('Bulk Barn',w*.291,-.239,height-.814,w*.236,.625,snow);
      subway(w*.514,-.88,3.464);
    }else if(style==='eight'&&f.tail) {
      // Clip 25 @1210–1223, rose granite dado and concrete pier below #8.
      curtain(0,w,.09,.116,height,Math.round(w/2.29),1,[2,5,9,13],3.48);
      for(let a=0;a<w;a+=4.88){
        B(a-.181,-.136,.141,a+.192,.315,height,stone);
        B(a-.193,-.154,.144,a+.212,.327,1.834,walls.pink);
      }
      B(9.34,-.248,3.44,13.72,.187,4.288,slate);
      label('8',11.54,-.261,3.577,.586,.517,snow);
      B(.093,-.369,height-.174,w-.107,.041,height+.063,cream);
    }else {
      curtain(0,w,0,.143,height,Math.round(w/2.445),1,[1,4,10],2.42);
    }
    podium(f,w,height,true);
    return;
  }
  const count=Math.max(1,Math.round(w/3.89)),dx=w/count;
  for(let i=0;i<count;i++){
    const a=i*dx,u=a+dx*.5;
    if(i%4===1||f.id===570) {
      B(a,0,.126,a+dx,.326,height,m);
      if(f.id===570&&i===3) {
        B(a,-.081,height-.96,a+dx,.041,height,iron);
        for(let k=0;k<4;k++)B(a+.123,-.088,1.35+k*.285,a+dx-.121,.039,1.387+k*.285,lead);
      }
    }else {
      curtain(a,a+dx,.031,.153,height,2,1,i===2?[1]:[],1.42);
      B(a,-.184,height-.64,a+dx,.11,height,bronze);

    }
    B(a-.131,-.113,.175,a+.103,.186,height,m);
    if(h-height>1.814){
      const floors=Math.max(1,Math.round((h-height)/3.645)),dy=(h-height)/floors;
      for(let j=0;j<floors;j++) {
        const z=height+j*dy,r=.55;
        panel(a,u-r,0,z,z+dy,m);panel(u+r,a+dx,0,z,z+dy,m);
        panel(u-r,u+r,0,z,z+.68,m);
        opening(u,0,z+.68,z+dy-.595,2*r,z+dy,m,stone,false,1,i+j*7);
      }
    }else panel(a,a+dx,0,height,h,m);
  }
}

// Only render the exposed portion of a contiguous fire separation. Prevent
// coincident quad pairs in narrow, shared rows. One side belongs to each lot.
export function rear(f) {
  const {style,ring}=f,m=walls[f.wall];
  const h=style==='carlton'?22.03:spring(f),total=ring.length;
  roof(f);
  for(let i=1;i<total;i++){
    const a=ring[i],b=ring[(i+1)%total];
    span(a,b,w=>{
      if(i===total-2)lane(f,w,h);
      else if(total===5&&i===1){
        curtain(0,w,.151,.174,4.73,1,1,[0],1.34);
        for(let j=0;j<2;j++){
          const z=4.73+j*4.326;
          panel(0,w,-.002,z,z+.8,m);
          panel(0,w*.205,0,z+.8,z+4.33,m);
          panel(w*.795,w,0,z+.8,z+4.33,m);
          opening(w*.5,0,z+.8,z+3.696,w*.59,z+4.33,m,stone,true,1,j+15);
        }
      }else if(i===total-1&&f.left||i===total-3&&f.right)roadFace(f,w,h);
      else {
        // One face looks into each lot. Offset the hidden inner wall.
        const t=i===total-1?.014:.023;
        panel(0,w,t,.119,h,m);
        if(f.id===617&&i===total-1||f.id===615&&i===total-3||f.id===623&&i===total-1){
          // Above 619 or behind the return at 625/613 the fire wall is
          // exposed. Blind brick panels on the lot line, not shop glazing.
          const y=f.id===617?0:f.id===615?16.18:26.62;
          const count=Math.ceil((w-y)/3.871);
          for(let j=0;j<count;j++){
            const x=i===total-1?w-y-(j+.5)*(w-y)/count:y+(j+.5)*(w-y)/count;
            const low=f.id===617?8.117:.329;
            const r=(w-y)/count*.391;
            B(x-r,-.086,low,x-r+.163,.077,h+.079,m);
            B(x-r-.041,-.103,h-.399,x-r+.205,.079,h-.328,stone);
            B(x-r-.016,-.118,h-.174,x-r+.179,.098,h+.114,lead);
            for(let z=low+.49;z<h-.9;z+=3.031){
              B(x-r,-.055,z,x+r+.293,.061,z+.12,m);
              B(x-.554,-.036,z+.187,x+.603,.038,z+.982,m);
              for(const s of pair)rod(v(x+s*.774,-.036,z+.302),v(x+s*.774,-.111,z+.302),.071,lead,7);
            }
            if(j===1||j===count-2)rod(v(x-r+.235,-.132,low),v(x-r+.235,-.132,h-.039),.055,zinc,6);
          }
        }
        if(h>23&&style!=='tea') {
          const count=Math.max(2,Math.round(w/4.91));
          for(let j=0;j<count;j++) {
            const x=(j+.5)*w/count;
            B(x-.063,-.046,12.32,x+.064,.093,h,pale);
            for(let k=12.32;k<h-1;k+=3.37)
              panel(x-.38,x+.38,-.069,k,k+.627,smoke);
          }
          for(let k=12.32;k<h-1;k+=3.37)B(.168,-.028,k,w-.168,.112,k+.083,stone);
        }
        if(style==='twin'||style==='mansard'||style==='shed')panel(1,w,t,h,f.h,m);
      }
    });
  }
}
