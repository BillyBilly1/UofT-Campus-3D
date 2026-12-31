// Grange Park / west water run. The rim profile, seven receiving cups
// and separate gutter are visible in William Pye's installation photos.
import {
  M,B,X,Y,Z,v,pi,tau,quad,tri,span,group,face,place,emitter,
  rod,rodZ,beam,plate,slab,rim,frame,rect,div,mix,text,tube,
  onyx,highGlass,black,clear,zinc,lead,alloy,ash,stone,shell,cream,sill,
  iron,brass,snow,ivory,lamp,rubber,oak,cedar,walnut,pine,
} from './craft.js';
import {inscription} from './letter.js';
import {basin,bearing,cups,rill,poolRim,ribbon} from './rill-plan.js';
const nickel=new M(0xc2c4c3,.589),mirror=new M(0x999c9e,.614),shade=new M(0x424648,.491),
  polished=new M(0xb4b6b3,.579),wet=new M(0x636865,.485),grate=new M(0x4e4b44,.449),
  sky=new M(0x90acbc,-6),glare=new M(0xd2e1e2,-7),flow=new M(0x8baeba,.445),
  knee=new M(0xbcb9af,.0214),rimStone=new M(0xc7c4bc,.0212),light=new M(0xbdc0bc,.0212),
  salt=new M(0xabaeac,.0212),mortar=new M(0x858788,.0212),grey=new M(0x797975,.0212),
  panelStone=new M(0xacabaa,.0212),lamps=[0x82d2ff,0xb2ffdc,0xe1d1ff].map(h=>new M(h,1.73));
function horizontal(t,r,z){return v(Math.cos(t)*r,Math.sin(t)*r,z);}
function spun(profile,count){
  for(let i=0;i<count;i++){
    const a=i*tau/count,b=(i+1)*tau/count;
    for(let j=1;j<profile.length;j++){
      const [r,z]=profile[j-1],[s,h,m]=profile[j];
      const p=horizontal(a,r,z),q=horizontal(b,r,z),u=horizontal(b,s,h),t=horizontal(a,s,h);
      if(!r)tri(p,u,t,m);else if(!s)tri(p,q,t,m);
      else quad(p,q,u,t,m);
    }
  }
}
function stream(t,s){
  const start=horizontal(t,.662,1.347),end=horizontal(t,1.139,.504);
  const at=f=>mix(start,end,f).add(Z.scale(1.147*f*(1-f)));
  rod(horizontal(t,.593,1.339),start,.046,alloy,10,.034);
  for(let j=0;j<14;j++){
    const a=at(j/14),b=at((j+1)/14);
    rod(a,b,.022-j*.00058,j<10?sky:glare,7);
    rod(a.add(horizontal(t+.664,.016,.004)),b.add(horizontal(t+.664,.016,.004)),.004,alloy,4);
  }
  for(let j=0;j<7;j++){
    const theta=t+tau*j/7+.23*Math.sin(j+2.376*s),r=.206+.077*Math.sin(j*3.72+s);
    const z=.135+.035*Math.cos(3*s+j*2.78);
    const jet=f=>end.add(horizontal(theta,.103+.127*f,z*f*(1-f)*4-.258*f*f));
    for(let k=0;k<5;k++){
      const p=jet(k/5),q=jet((k+.948-.036*k)/5);
      rod(p,q,.012-k*.001,(s+j+k)%3?glare:flow,5);
    }
    rod(end.add(horizontal(theta,r,.011)),end.add(horizontal(theta,r+.01,-.024)),.013,glare,5,.007);
  }
}
function station(i){
  // The rim flares outwards. The clear water spills over the whole lip.
  spun([[0,.226],[.088,.226,nickel],[.075,.343,mirror],[.084,.397,polished],
    [.129,.426,shade],[.166,.472,nickel],[.174,.498,polished],
    [.163,.503,alloy],[.12,.463,mirror],[.081,.436,shade],[0,.423,mirror]],18);
  rodZ(0,0,.486,.501,.163,glare,15);
  rodZ(0,0,.23,.252,.108,lamps[i%3],13);
  rodZ(0,0,.368,.38,.081,lamps[i%3],14);
}
function connectingFlume(){
  place(v(...basin),v(Math.cos(bearing),Math.sin(bearing)),()=>{
    B(.559,-.158,1.173,2.254,.158,1.202,mirror);
    for(let side of [-1,1]){
      const y=.149*side;
      B(.562,y-.014,1.177,2.263,y+.014,1.438,polished);
      B(.577,y-.017,1.413,2.268,y+.017,1.445,nickel);
    }
    B(.598,-.135,1.242,2.344,.136,1.367,sky);
    for(let k=0;k<21;k++){
      const x=.642+k*.075;
      const z=1.37+.004*Math.sin(k*.723);
      face(v(x,-.126,z),X.scale(.012),Y.scale(.243),glare);
    }
  });
}
export function aquaverde(){
  place(v(...basin),X,()=>{
    // Four quadrants of dark paving terminate at the steel slotted drain.
    rodZ(0,0,.204,.228,2.097,wet,56);
    rodZ(0,0,.22,.232,2.214,grate,56);
    rodZ(0,0,.227,.239,2.068,mirror,56);
    rodZ(0,0,.233,.244,1.977,wet,56);
    for(let i=0;i<138;i++){
      const t=i*tau/138;
      beam(horizontal(t,2.067,.238),horizontal(t,2.211,.238),.009,.014,zinc,Z);
    }
    for(let i=0;i<8;i++){
      const t=i*tau/8+bearing+.384;
      beam(horizontal(t,.182,.246),horizontal(t,1.986,.246),.007,.012,grate,Z);
    }
    spun([[0,.241],[.193,.241,mirror],[.202,.272,nickel],[.184,.301,mirror],
      [.181,.701,polished],[.253,.737,shade],[.338,.781,mirror],[.418,.841,polished],
      [.503,.927,nickel],[.573,1.022,mirror],[.628,1.129,mirror],
      [.664,1.262,nickel],[.677,1.407,polished],[.646,1.411,nickel],
      [.631,1.291,mirror],[.594,1.143,shade],[.518,1.029,nickel],
      [.411,.942,mirror],[.279,.892,glare],[0,.811,shade]],42);
    rodZ(0,0,1.354,1.368,.642,sky,40);
    for(let i=0;i<7;i++){
      const t=cups[i][2];
      stream(t,i);
      place(horizontal(t,1.139,0),X,()=>station(i));
    }
    emitter(v(0,.186,.531),2.727,.654,0x83cbea);
  });
  connectingFlume();
  bank(rill,[[-.409,.167],[-.409,1.526],[-.147,1.526],[-.147,1.203],
    [.147,1.203],[.147,1.526],[.409,1.526],[.409,.167]],
    [salt,rimStone,mortar,wet,mortar,rimStone,salt],.052);
  bank(rill,[[-.146,1.317],[-.146,1.372],[.146,1.372],[.146,1.317]],
    [sky,flow,sky],.052,false);
  for(let i=1;i<rill.length;i++){
    const a=rill[i-1],b=rill[i];
    span(a,b,w=>{
      const z=.986+.052*i/(rill.length-1);
      B(-.02,-.421,z,w+.02,-.407,z+.013,mortar);
      if(i%3>0){
        for(let j=0;j<2;j++){
          const l=.043+.11*((i*7+3*j)%4);
          for(let k=0;k<9;k++){
            const a=div(k,9,l,w-.104);
            B(a,.408,1.154+j*.064,a+.031,.418,1.184+j*.064,grey);
          }
        }
      }
    });
  }
}


function bank(path,profile,materials,rise=0,solid=true){
  const frames=profile.map(([d,z])=>ribbon(path,d).map(([x,y],i)=>
    v(x,y,z+rise*i/(path.length-1))));
  for(let j=0;j<frames.length-1;j++)for(let i=1;i<path.length;i++){
    const [a,b,c,d]=[frames[j][i-1],frames[j][i],frames[j+1][i],frames[j+1][i-1]];
    quad(a,b,c,d,materials[j]);
    if(solid&&i<path.length-1){
      const s=b.sub(a).unit().cross(c.sub(b).unit()).scale(.003);
      beam(b.add(s),c.add(s),.009,.008,mortar,b.sub(a).unit());
    }
  }
  if(solid){
    for(let offset of [0,-1]){
      const p=frames.map(f=>f.at(offset));
      function end(a,b,c,d){
        if(offset)quad(d,c,b,a,knee);else quad(a,b,c,d,knee);
      }
      if(path===rill){
        const a=v(p[1].x,p[1].y,p[3].z),b=v(p[6].x,p[6].y,p[3].z);
        end(p[0],a,b,p[7]);end(a,p[1],p[2],p[3]);end(p[4],p[5],p[6],b);
      }else{
        end(p[0],p[1],p[6],p[7]);
        end(p[2],p[3],p[4],p[5]);
      }
    }
  }
}
export function poolEdge(){
  bank(poolRim,[[-.357,.169],[-.357,.518],[-.406,.518],[-.406,.605],
    [.389,.605],[.389,.518],[.363,.518],[.363,.169]],
    [knee,mortar,knee,rimStone,light,mortar,knee]);
  const outer=ribbon(poolRim,-.385);
  for(let i=1;i<outer.length;i++){
    const a=v(...outer[i-1],.537),b=v(...outer[i],.537);
    beam(a,b,.031,.039,grey,Z);
  }
}


// Fourteen granite inlays. Only author attributions are lettered.
// Short strokes stand for the layout of the longer copyrighted text.
export const authors=['MILTON ACORN','MARGARET ATWOOD','ROBERTA BONDAR','JOSEPH BOYDEN',
  'DIONNE BRAND','EMMA GOLDMAN','TOMSON HIGHWAY','JANE JACOBS','VINCENT LAM',
  'GWENDOLYN MACEWEN','SHIMEN NEPOM','DAVID SUZUKI   WAYNE GRADY','GILLES VIGNEAULT','JOYCE WIELAND'];
export function pavementInlays(){
  for(const [i,name]of authors.entries()){
    const y=-1287.447+7.863*i,x=588.56+(y+1292)*.00852;
    place(v(x,y),v(.999964,-.00852),()=>{
      const n=[3,2,2,1,2,2,1,2,3,3,2,3,1,1][i],width=1.951;
      const h=.178+n*.065;
      for(let s of [-1,1]){
        B((s-1)*width*.25,.0,.21,(s+1)*width*.25-.005,h,.232,s<0?light:rimStone);
      }
      const l=name.length*.025;
      inscription(name,v(.861-l*.5,.061,.236),X,Y,l,.042,shade);
      for(let j=0;j<n;j++){
        let u=.837-(i+j)%3*.056;
        const y=.129+j*.067;
        for(let k=0;k<12;k++){
          let w=.038+((j*5+i+k*3)%7)*.023;
          if(u-w<-.849)break;
          face(v(u-w,y,.2339),X.scale(w),Y.scale(.0037),mortar);
          for(let b=0;b<4;b++){
            const a=u-w+.21*b*w;
            face(v(a,y+.004,.2341),X.scale(w*.18),Y.scale(.009+(b+k)%4*.003),grey);
          }
          u-=w+.028;
        }
      }
    });
  }
}

