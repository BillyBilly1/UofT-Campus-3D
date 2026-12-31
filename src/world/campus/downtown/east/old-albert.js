// Albert Street: two distinct thresholds. The City 2018 option study
// shows a group entry at the west return and a double central door.
// 2025 orthophoto shows the glass canopy and the two paved aprons.
import {
  M,v,B,span,group,tube,pole,strip,quad,rod,TAU,aluminium,concrete,steel,led,
  brass,bronze,nickel,white,warm,gasket,pane,guard,emitter,
} from './construction.js';
import { albertEntries,albertSupport,level } from './old-plan.js';
import {
  ashlar,front,lip,slant,bed,end,molded,order,tawny,pinkRed,rust,ash,
  cherry,coal,sash,walnut,dark,pale,lead,bright,registerRow,line,
} from './old-stone.js';

const sill=new M(0x90847b,.0213),paver=new M(0xa7a097,.0212),mat=new M(0x59544c,.331),
  rails=new M(0x4e585d,.412),blue=new M(0x215580,.441),inside=new M(0x594a38,.0217),
  grille=new M(0x3d403e,.367),outer=new M(0x646e71,.456);
function sign(x,d,z) {
  B(x-.179,d,z-.181,x+.179,d+.038,z+.184,blue);
  const P=(u,h)=>v(x+u,d-.017,z+h);
  rod(P(-.035,.121),P(-.035,.121).add(v(0,-.017,0)),.036,white,10);
  const path=[[-.034,.078],[-.004,-.029],[.073,-.027],[.106,-.11],[.133,-.092]];
  for(let j=0;j+1<path.length;j++)tube(P(...path[j]),P(...path[j+1]),.012,white,5);
  tube(P(-.021,.029),P(.058,.036),.012,white,6);
  for(let j=0;j<15;j++){
    const q=k=>P(-.047-.083*Math.sin(k*.278),-.053+.087*Math.cos(k*.278));
    tube(q(j),q(j+1),.01,white,5);
  }
}
function recessed(n,x,w,z,h,west) {
  const l=x-w*.5,r=x+w*.5,y=west?.526:.672;
  // Recessed masonry and an unoccupied glazed vestibule beyond.
  for(const s of [-1,1]){
    const t=x+s*w*.5;
    end(t,s>0?y+.029:-.025,s>0?-.025:y+.029,z,h,ash);
    lip(t-.115,t+.116,z,h,.182,pinkRed);
    lip(t-.167,t+.169,h-.219,h+.012,.274,tawny);
    lip(t-.208,t+.196,z,z+.193,.254,ash);
    for(let j=0;j<6;j++){
      const H=z+(j+1)*(h-z)/7;
      front(t-.116,t+.115,-.186,H,H+.022,dark);
      end(t-s*.009,-.168,y,H,H+.024,dark);
    }
    B(t-.064,y-.068,z,t+.066,y+.21,h,west?grille:sash);
  }
  bed(l,r,y+.076,-.031,h,rust);
  bed(l,r,-.173,y+.221,z,sill);
  lip(l-.351,r+.363,h,h+.309,.241,rust);
  molded(l-.381,r+.397,h+.272,.737,-.092);
  front(l-.04,r+.038,y+1.22,z,h,inside);
  bed(l,r,y,y+1.227,z+.014,inside);
  bed(l,r,y+1.247,y,h-.142,dark);
  for(const u of [l,r])end(u,y,y+1.244,z,h,dark);
  bed(x-.39,x+.39,y+.925,y+.674,h-.16,warm);
  const width=west?.933:1.065,doorFrame=west?grille:walnut,top=z+2.276;
  for(const s of [-1,1]){
    const a=x+(s===-1?-width:-.004),b=a+width;
    for(const u of [a,b])B(u-.037,y-.063,z,u+.038,y+.039,top,doorFrame);
    B(a+.01,y-.054,z,b-.009,y+.026,z+.342,doorFrame);
    B(a+.046,y-.062,z+.036,b-.048,y-.046,z+.202,west?nickel:bronze);
    B(a,y-.061,z+.941,b,y+.036,z+1.044,doorFrame);
    front(a+.019,b-.014,y+.006,z+.334,top,pane);
    B(a,y-.056,top-.153,b,y+.041,top,doorFrame);
    const u=x+s*.148;
    for(const z0 of [z+.861,z+1.267])tube(v(u,y-.089,z0),v(u,y-.172,z0),.021,nickel,7);
    tube(v(u,y-.178,z+.819),v(u,y-.178,z+1.314),.021,west?nickel:bright,7);
    front(u-.055,u+.051,y-.078,z+.787,z+1.334,bronze);
    if(!west){
      const l=x+s*width,r=x+s*(w*.5);
      const a=Math.min(l,r),b=Math.max(l,r);
      B(a,y-.058,z,b,y+.063,z+.333,walnut);
      front(a,b,y+.006,z+.333,top,pane);
      B(a,y-.051,z+.912,b,y+.018,z+1.055,walnut);
    }
  }
  B(l,y-.071,top-.008,r,y+.214,top+.131,doorFrame);
  front(l,r,y+.019,top+.124,h,pane);
  for(let i=1;i<(west?3:5);i++){
    const u=l+w*i/(west?3:5);
    B(u-.028,y-.058,top+.12,u+.029,y+.04,h,doorFrame);
  }
  B(x-.369,.035,h-.173,x+.351,.24,h-.103,steel);
  B(x-.319,.058,h-.203,x+.29,.203,h-.162,led);
  B(x-width,-.776,z-.004,x+width,.474,z+.016,mat);
  if(west){
    sign(x-w*.5-.309,-.171,z+1.443);
    B(x+w*.5+.224,-.14,z+.932,x+w*.5+.429,.03,z+1.128,steel);
    rod(v(x+w*.5+.323,-.132,z+1.037),v(x+w*.5+.323,-.177,z+1.037),.083,aluminium,12);
  }
}
function lowWall(l,r,z=.729) {
  ashlar(l,r,level-.108,z,0,'base');
  lip(l,r,level-.107,.307,.154,dark);
  slant(l,r,0,.574,.772,.204,.03,tawny);
}

export function northLobby(n,west) {
  const q=albertEntries[west?1:0],x=west?n-2.247:n*.5;
  const w=west?2.167:3.557,d=x-w*.5,g=x+w*.5;
  const z=albertSupport(q.landing,q),h=west?3.391:3.553;
  recessed(n,x,w,z,h,west);
  ashlar(d,g,h,3.842,0,'base');
  for(const [l,r]of [[0,d],[g,n]]){
    lowWall(l,r);
    if(west&&l>0){ashlar(l,r,.721,3.857,0,'base');continue}
    registerRow(l,r,.721,3.859,line(l+.207,r-.267,west?4:2,west?1.24:1.331,1.071,3.067,
      {trim:false,grille:west?5:0,sill:tawny,lights:2}),{tone:'base',seed:107});
  }
}
function entrance(p,i){
  const {x,y,half:w,run:a,landing:b}=p,z=albertSupport(a,p),h=albertSupport(b,p);
  const inner=y+.139;
  strip([[x,a],[x,b],[x,y-.344]],w,-w,level-.058,[z,h,h],paver,sill);
  const n=i?4:2;
  for(let j=0;j<n;j++){
    const t=b+(a-b)*j/n,Z=albertSupport(t,p);
    bed(x-w,x+w,t,t+.029,Z+.009,sill);
  }
  for(let k=-2;k<=2;k++)strip([[x+k*.947,a],[x+k*.947,b]],.011,-.011,level,[z+.007,h+.007],sill,sill,null);
  if(!i){
    B(x-2.548,b-.209,h,x+2.552,b+.027,h+.02,rails);
    for(let j=0;j<25;j++){
      const u=x-2.485+j*.201;
      B(u,b-.19,h+.018,u+.064,b+.02,h+.026,nickel);
    }
    return;
  }
  for(const s of [-1,1]){
    const u=x+s*(w-.139);
    strip([[u,a],[u,b],[u,inner]],.137,-.137,level-.027,[z+.111,h+.111,h+.111],paver,sill);
    const rail=u-s*.052,U=v(rail,a,z+.952),V=v(rail,b,h+.952),W=v(rail,inner,h+.952);
    tube(U,V,.034,rails,8);tube(V,W,.034,rails,8);
    tube(U,U.add(v(0,0,-.257)),.034,rails,7);
    for(let j=0;j<6;j++){
      const t=a+(b-a)*j/5,Z=albertSupport(t,p);
      pole(rail,t,Z+.085,Z+.952,.024,rails,8);
      pole(rail,t,Z+.098,Z+.143,.063,nickel,8);
    }
    for(const t of [-1320.153,-1323.074]){
      const Z=albertSupport(t,p);
      B(u-.048,t-.048,Z+.087,u+.051,t+.05,3.695,outer);
      B(u-.095,t-.086,Z+.109,u+.091,t+.082,Z+.248,steel);
      tube(v(u,t,3.042),v(u-s*.612,t,3.818),.036,outer,6);
    }
    B(u-.073,y,3.664,u+.066,-1319.801,3.799,outer);
    for(let j=0;j<4;j++){
      const l=x+j*.477*s,r=x+(j+1)*.477*s,Y=-1319.795;
      const z0=4.112-j*.094,Z=z0-.094;
      if(s>0)quad(v(l,y,z0),v(r,y,Z),v(r,Y,Z),v(l,Y,z0),guard);
      else quad(v(r,y,Z),v(l,y,z0),v(l,Y,z0),v(r,Y,Z),guard);
      tube(v(r,y,Z),v(r,Y,Z),.041,outer,7);
    }
    for(let j=0;j<4;j++){
      const t=-1319.796-j*1.184;
      tube(v(x,t,4.12),v(x+1.908*s,t,3.742),.038,outer,7);
    }
  }
  tube(v(x,y,4.117),v(x,-1319.793,4.117),.073,nickel,8);
  for(const t of [-1322.493,-1320.761]){
    B(x-.495,t-.112,3.872,x+.492,t+.116,3.991,outer);
    B(x-.429,t-.084,3.843,x+.433,t+.096,3.875,led);
  }
  emitter(v(x,-1321.37,3.367),4.2,1.352,0xffecd7);
}
export function northApproaches(){
  group('Old City Hall • Albert thresholds and covered group ramp');
  albertEntries.forEach(entrance);
}
