// McCaul-facing glazed gallery and the residential entrance apron.
// The public photograph shows a dark blue and green framed work. Use
// an abstract colour study, not a reproduction of the artwork.
import {M,v,B,X,Y,frame,panel,quad,tri,rodZ,place,group,emitter,div} from './craft.js';
import * as c from './form-materials.js';
import {formAxis,formOrigin,eastBoxes} from './form-plan.js';
import {clipping} from './shrubs.js';

const pear=new M(0x889d4f,.37922),leaf=new M(0x52713b,.37921),
  green=new M(0x294441,.37915),indigo=new M(0x27405b,.37917),
  mist=new M(0x618388,.37923),paper=new M(0xe1dcd3,.0219),
  screen=new M(0x303a43,-7.43),curtain=new M(0x656d72,.0219),
  iron=new M(0x605c5b,.394),ivory=new M(0xbcb9af,.0214),
  steel=new M(0x747676,.489);
function painting(x,y,z,w,h,k){
  B(x-.037,y-.062,z-.044,x+w+.04,y+.017,z+h+.048,c.black);
  B(x-.008,y-.075,z,x+w+.008,y-.054,z+h,green);
  const p=(i,j,d)=>v(x+w*i,y-.076-.001*d,z+h*j);
  const colors=[green,indigo,mist,leaf,pear,green,leaf];
  for(let i=0;i<15;i++){
    const x0=i/15,x1=(i+1)/15;
    const curve=x=>.517+.143*Math.cos(x*4.51+k)+.046*Math.cos(x*19.8);
    const a=curve(x0),b=curve(x1);
    quad(p(x0,.018,1),p(x1,.018,1),p(x1,b,1),p(x0,a,1),indigo);
    tri(p(x0,a-.072,3),p(x1,b-.039,3),p(x1,b+.189+.044*Math.sin(i*7.78),3),colors[(i+3*k)%7]);
    tri(p(x0,a-.047,4),p(x1,b+.164,4),p(x0,a+.238,4),colors[(i*3+4)%7]);
  }
}
function wall(w,n,k){
  B(0,.106,.186,w,2.925,.239,c.cream);
  B(.055,2.799,.227,w-.003,2.961,3.116,paper);
  B(.036,2.681,.241,w-.014,2.809,.37,c.edge);
  B(.009,2.693,2.717,w-.02,2.869,3.103,c.concrete);
  B(.027,.055,2.997,w-.009,2.912,3.109,c.soffit);
  for(let x of [.01,w-.146])B(x,.021,.192,x+.121,2.839,3.086,c.room);
  B(.017,-.089,.197,w,.162,.361,c.graphite);
  B(.017,-.103,.327,w-.013,.173,.381,c.bead);
  B(.013,-.081,2.883,w,.158,3.099,c.graphite);
  B(.025,-.107,2.909,w-.037,.163,2.952,c.metal);
  for(let i=0;i<=n;i++){
    const x=div(i,n,0,w);
    B(x-.029,-.061,.242,x+.03,.113,2.93,c.graphite);
    B(x-.016,-.073,.363,x+.014,-.053,2.88,c.metal);
    if(i===n)continue;
    const r=x+w/n;
    panel(x+.012,r-.012,.023,.374,2.908,i%3?c.tint:screen);
    if(i%3===1){
      B(x+.063,.891,2.971,r-.077,1.004,3.031,c.edge);
      B(x+.087,.903,2.963,r-.109,.982,2.983,c.lamp);
    }
    if(k===1&&i>=5){
      const z=i===6?1.013:.376;
      for(let j=0;j<7;j++){
        const a=div(j,7,x,r);
        B(a,.266,z,a+(r-x)/7,.332,2.92,j%2?curtain:c.edge);
      }
    }
    if(i%4===3&&i+1<n)B(x-.114,.245,.207,x+.194,1.941,3.114,c.concrete);
  }
  if(!k){
    painting(w-2.387,2.781,1.103,1.657,1.051,2);
    painting(7.364,2.777,1.133,1.872,.992,1);
    B(.776,1.563,.224,5.289,2.391,.597,c.concrete);
    B(.681,1.499,.586,5.315,2.417,.672,c.cedar);
    emitter(v(w-1.386,1.892,2.34),2.867,.723,0xffebbe);
  }else{
    painting(1.372,2.784,1.142,1.981,.973,4);
    B(2.167,.996,.237,3.267,2.027,1.008,c.paver);
    B(2.304,1.118,.986,3.095,1.891,1.061,ivory);
    B(2.502,1.346,1.029,2.916,1.659,1.742,c.bead);
    B(2.311,1.423,1.663,3.063,1.784,1.864,c.cut);
    B(2.701,1.313,1.806,2.825,1.824,2.247,c.amber);
  }
}
function flank(l,x,u,t,k){
  place(v(l,x),Y,()=>wall(t-x,k?18:13,k));
  // The horizontal metal reveals are continuous as far as the planted
  // verge. The *vertical* stainless piers sit at the gallery glass.
  // A return at either end connects the glazing to the entrance.
  const n=k?6:4;
  B(l-.113,x,3.026,u+.075,t,3.082,c.soffit);
  for(let i=0;i<=n;i++){
    const y=div(i,n,x,t);
    const d=i&&i<n?.336:.122;
    B(l-.426,y-d,.187,l+.094,y+d,3.064,iron);
    B(l+.072,y-d-.004,.224,l+.131,y+d+.004,3.061,steel);
    B(l+.128,y-d+.021,.369,l+.142,y+d-.021,2.997,c.metal);
    B(l+.091,y-d+.009,.335,l+.153,y+d-.009,.373,c.graphite);
    for(let s of [y-d+.026,y+d-.039])B(l+.137,s,.424,l+.149,s+.013,2.964,c.edge);
    B(l+.083,y-.009,3.011,u+.025,y+.009,3.033,c.edge);
  }
  for(let i=0;i<n;i++){
    const y=div(i+.5,n,x,t);
    rodZ(u-.12,y,2.999,3.079,.096,c.graphite,10);
    rodZ(u-.12,y,2.994,3.006,.077,c.lamp,10);
  }
  if(!k){
    // Clear the corner of the retail unit's display and retain a low
    // solid wall below the graphic panels visible on McCaul.
    B(l+.109,x-.156,.186,u+.118,x+.025,3.058,c.soffit);
    for(let j=0;j<5;j++)for(let i=0;i<3;i++){
      const xx=l+.471+i*.619-.097*(j%2),zz=.64+.473*j;
      const p=(a,h)=>v(xx+a,x+.043,zz+h);
      const col=(i+2*j)%3?c.leaf:green;
      quad(p(-.267,-.051),p(-.125,.209),p(.19,.211),p(.269,-.102),col);
      quad(p(-.267,-.051),p(.269,-.102),p(.097,-.194),p(-.142,-.197),col);
    }
  }
}
function boxes(){
  for(let [i,[l,t,r,n]]of eastBoxes.entries()){
    B(l,t,.172,r,n,.467,iron);
    B(l+.056,t+.073,.421,r-.054,n-.061,.478,c.loam);
    for(let x of [l+.012,r-.037])B(x,t+.024,.452,x+.027,n-.023,.524,steel);
    for(let y of [t,n-.033])B(l+.013,y,.456,r-.023,y+.034,.513,steel);
    for(let y=t+.157;y<n;y+=1.217)B(r-.047,y,.235,r+.007,y+.016,.496,c.edge);
    for(let [x,y,w]of (i?[[l+.252,t+.573,6.792],[l+.347,t+10.182,8.611],[r-.224,t+3.61,5.716]]:[[l+.286,t+.216,5.818],[l+.321,t+7.093,4.811],[r-.192,t+2.487,6.872]]))
      place(v(x,y,.469),Y,()=>clipping(w,0,.022,.36,i?32:114));
  }
}
export function eastGallery(){
  group('FORM · McCaul gallery glass, planted beds and door approach');
  place(v(...formOrigin),v(...formAxis),()=>{
    flank(18.734,12.734,21.031,28.31,0);
    flank(19.453,34.139,21.05,57.557,1);
    boxes();
    for(let y of [28.31,34.139]){
      const d=y===28.31?.143:-.139;
      B(17.863,Math.min(y,y+d),.185,20.832,Math.max(y,y+d),3.103,c.concrete);
    }
    for(let i=0;i<6;i++){
      const y=27.436+1.237*i;
      B(20.623,y,.21,22.904,y+.014,.219,steel);
    }
    for(let x of [21.789,22.913])B(x,27.403,.209,x+.016,34.96,.221,c.paver);
  });
}
