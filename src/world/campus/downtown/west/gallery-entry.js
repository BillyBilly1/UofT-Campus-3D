// Dundas frontage. The projecting initials, timber soffit, stair and rail
// runs and shop lights are independent of the upper steel and wood facade.
// Portico, main landing and east ramp heights come from gallery-plan.js.
import {
  M,B, X,Y,Z,v,face,panel,quad,place,group,emitter,rod,rodZ,span,beam,
  tau,pi,div,mix, tube,frame,fittedDoor,rainpipe,rect,slab, label,text,
  maple,cedar,oak,walnut,woodLight,pine,snow,shell,stone,zinc,ash,
  lead,ice,alloy,black,iron,onyx,rubber,brass,clear,highGlass,shield,
  ivory,cream,sill,granite,tile,lamp,soot,warmWall,lumen,
} from './craft.js';
import {
  porticoZ, landing, lobbyX, museumFront, walkEdge, gallerySteps, galleryRails,
  bays, portal,
} from './gallery-plan.js';
const petrolBlue=new M(0x2c5676,.438),crimson=new M(0xc81a26,.34), red=new M(0xe8222a,.375), arctic=new M(0xc6c9c3,.0214),
  powder=new M(0xe3ddd5,.0214), scarlet=new M(0xce2326,.0219), chrome=new M(0xb6bdc0,.559),
  soffit=new M(0x995430,.0218), calyx=new M(0x56494b,.0213), sand=new M(0xbfbcb2,.0214),
  shale=new M(0x6f6c65,.0214), fog=new M(0xa4a39e,.0214);
function platform(){
  const xs=[515.72,524,531.15,540.28,550.9,555.86,575.28,590.22,602.22,605.73,614.98,620.35,622,631,642,647.75];
  for(let j=1;j<xs.length;j++){
    const left=xs[j-1],right=xs[j],n=Math.ceil((right-left)/1.83);
    const stair=gallerySteps.some(([a,b])=>left>=a-.01&&right<=b+.01);
    for(let i=0;i<n;i++){
      const a=div(i,n,left,right),b=div(i+1,n,left,right),
        A=walkEdge(a),D=walkEdge(b),z=landing(a),h=landing(b);
      const p=v(a,A,z),q=v(b,D,h),u=v(a,museumFront(a)-.305,z),t=v(b,museumFront(b)-.305,h);
      quad(u,t,q,p,(i+2*j)%5?fog:arctic);
      quad(p,q,v(b,D,.124),v(a,A,.124),ash);
      beam(p.add(v(0,0,.004)),u,.011,.027,shale,Z);
      for(let k=1;k<3;k++)beam(mix(p,u,k/3),mix(q,t,k/3),.009,.019,shale,Z);
      if(stair){
        for(let k=0;k<4;k++){
          const l=A+.365*k,r=D+.365*k,s=z-.151*k;
          quad(v(a,l,s),v(b,r,s),v(b,r+.365,s),v(a,l+.365,s),sand);
          quad(v(a,l+.365,s),v(b,r+.365,s),v(b,r+.365,s-.151),v(a,l+.365,s-.151),stone);
          beam(v(a,l+.31,s+.006),v(b,r+.31,s+.006),.012,.048,granite,Z);
          beam(v(a,l+.365,s-.031),v(b,r+.365,s-.031),.051,.04,cream,Z);
          if(i===0||i===n-1){
            const x=i?b:a,y=i?r:l;
            face(v(x,y,.174),Y.scale(.366),Z.scale(s-.174),stone);
          }
        }
      }else if(a>=524&&b<=642){
        const height=z>.42?.93:.72;
        for(const [rise,r] of [[.16,.009],[.36,.013],[.57,.012],[.75,.011],[height,.027]]){
          rod(v(a,A-.059,z+rise),v(b,D-.059,h+rise),r,zinc,r>.02?8:4);
        }
        const posts=i===n-1?[a,b]:[a];
        for(const x of posts){
          const c=landing(x),y=walkEdge(x)-.059;
          B(x-.03,y-.037,c-.084,x+.03,y+.037,c+height,lead);
          B(x-.107,y-.098,c,x+.107,y+.098,c+.035,zinc);
        }
      }
    }
  }
  for (const x of galleryRails) {
    const y=walkEdge(x);
    if(x===585.88){
      B(x-.125,y-.228,1.558,x+.136,y-.125,1.851,zinc);
      rod(v(x,y-.129,1.701),v(x,y-.097,1.701),.087,petrolBlue,12);
      rod(v(x,y-.099,1.701),v(x,y-.084,1.701),.058,ice,12);
    }
    for(const [t,a] of [[-.42,porticoZ],[1.47,.218]]){
      rodZ(x,y+t,a,a+.87,.034,chrome,9);
      rodZ(x,y+t,a,a+.049,.084,zinc,10);
    }
    for(const h of [.564,.921]){
      tube([v(x,y-.63,porticoZ+h-.15),v(x,y-.63,porticoZ+h),v(x,y-.135,porticoZ+h),
        v(x,y+1.38,.226+h),v(x,y+1.6,.226+h),v(x,y+1.6,.226+h-.148)],.034,chrome,8);
    }
  }
}
function post(x,i){
  const y=walkEdge(x)-1.13, z=landing(x);
  B(x-.34,y-.48,z-.086,x+.34,y+.48,4.74,shell);
  B(x-.38,y-.51,z-.013,x+.38,y+.51,z+.14,ash);
  for(const z0 of [1.42,2.72,4.11]){
    if(z0>z)B(x-.347,y-.488,z0,x+.347,y+.488,z0+.014,granite);
  }
  B(x-.41,y-.56,4.261,x+.41,y+.56,4.49,sand);
  if(i>0&&i<9&&i!==3){
    B(x-.354,y+.487,z+.26,x+.354,y+.53,3.93,crimson);
    for(const h of [z+.36,3.91])B(x-.404,y+.476,h,x+.404,y+.576,h+.044,alloy);
    place(v(x,y+.542),X.scale(-1),()=>{
      text('AGO',0,-.01,3.45,.611,.299,snow);
      for(const h of [2.15,2.254,2.354])B(-.227,-.019,h,.161,-.013,h+.041,cream);
    });
  }else{
    B(x-.23,y+.479,1.141,x+.23,y+.498,2.072,iron);
    B(x-.174,y+.487,1.391,x+.174,y+.509,1.925,ivory);
  }
}
// Closed extrusion of a letter stroke in the plane of the wall.
function letterBand(ring,depth,material) {
  for(let i=1;i<ring.length;i++){
    const [p,q]=ring[i-1],[r,s]=ring[i];
    quad(p,q,s,r,material);
    const shift=Y.scale(depth);
    quad(p.add(shift),r.add(shift),s.add(shift),q.add(shift),material);
    quad(p,r,r.add(shift),p.add(shift),crimson);
    quad(q,q.add(shift),s.add(shift),s,crimson);
  }
  for(const [p,q] of [ring[0],ring.at(-1)])quad(p,p.add(Y.scale(depth)),q.add(Y.scale(depth)),q,crimson);
}
function initials(){
  // Viewer on the north sidewalk reads east to west.
  place(v(593.16,-983.183,porticoZ),X.scale(-1),()=>{
    const at=(x,h)=>v(x,0,h);
    letterBand([[at(0,0),at(.43,0)],[at(.768,2.25),at(1.066,2.25)]],.58,red);
    letterBand([[at(1.461,0),at(1.922,0)],[at(.906,2.25),at(1.137,2.25)]],.58,red);
    B(.452,.006,.442,1.431,.581,.809,red);
    for(const [x,start,end] of [[2.99,pi*.212,pi*1.991],[5.116,0,tau]]){
      const ring=[];
      for(let i=0;i<=43;i++){
        const a=div(i,43,start,end);
        ring.push([at(x+.966*Math.cos(a),1.128+1.118*Math.sin(a)),at(x+.566*Math.cos(a),1.128+.699*Math.sin(a))]);
      }
      letterBand(ring,.58,red);
    }
    B(3.116,-.003,.936,3.938,.577,1.299,red);
    B(3.531,-.001,.425,3.938,.576,1.131,red);
    B(-.081,.047,.006,6.166,.551,.039,lead);
  });
}
function entry(){
  const [a,b]=portal;
  place(v(b,museumFront(b),porticoZ),X.scale(-1),()=>{
    const w=b-a;
    for(let j=0;j<2;j++){
      const y=.046+j*5.863;
      for(let i=0;i<=3;i++){
        const x=i*w/3;
        B(x-.081,y-.032,0,x+.081,y+.145,3.524,black);
        if(i===3)break;
        const l=x+.081,r=x+w/3-.081;
        frame(l,r,y-.01,2.453,3.496,.069,.101,zinc);
        panel(l+.06,r-.06,y+.049,2.516,3.435,clear);
        if(j===0){
          B(l,y-.051,2.313,r,y+.186,2.499,lead);
          const left=l-.014,right=r+.015;
          for(const t of [left,right-.21]){
            frame(t,t+.21,y+.067,.022,2.322,.049,.072,black);
            panel(t+.043,t+.168,y+.076,.061,2.248,clear);
          }
          B(l+.077,y+.226,.021,r-.078,y+.258,.056,alloy);
        }else fittedDoor(l,r,y,.012,2.449,alloy,clear,true,i===0);
      }
    }
    B(-.08,-.064,-.021,w+.08,6.067,.002,granite);
    B(.113,.892,.002,w-.113,5.66,.011,calyx);
    for(let j=0;j<23;j++)B(.125,.965+j*.185,.011,w-.125,.987+j*.185,.015,lead);
    for(const x of [0,w]){
      face(v(x===0?.026:x-.026,.062,0),Y.scale(5.837),Z.scale(3.519),clear);
      for(let i=1;i<4;i++)B(x-.035,i*1.461-.035,0,x+.035,i*1.461+.035,3.516,zinc);
    }
    B(-.63,0,3.462,w+.63,6.413,3.53,soffit);
    for(let j=0;j<5;j++)B(.39,.541+j*1.14,3.426,w-.39,.603+j*1.14,3.46,lamp);
    B(-.29,6.014,-.044,w+.29,14.15,.014,oak);
    for(const x of [-.794,w+.694])B(x,.01,-.046,x+.1,14.054,4.267,warmWall);
    B(-.28,6.203,3.523,w+.71,14.171,3.664,ivory);
    for(let t=7;t<13;t+=1.42)B(1.11,t,3.453,w-.49,t+.089,3.523,lamp);
    for(let x=1.358;x<4.34;x+=1.377)B(x-.11,12.551,.011,x+.158,13.96,3.52,walnut);
    B(-2.26,13.92,.006,w+2.26,14.17,4.28,warmWall);
    for(let i=0;i<9;i++)B(.27,8.54+i*.36,.004,w*.49,8.91+i*.36,.158+i*.161,cedar);
    B(4.71,9.15,.003,w+.81,10.788,1.013,maple);
    B(4.625,9.071,1.005,w+.84,10.868,1.091,ivory);
    for(let j=0;j<3;j++)B(5.22+j*.934,9.71,1.09,5.647+j*.934,9.866,1.41,black);
    text('TICKETS',6.48,13.86,2.83,3.179,.34,crimson);
    emitter(v(w*.48,2.6,3.224),5.17,1.06,0xffdab3);
  });
}
function book(x,y,z,i,j){
  const c=[red,cream,maple,black,ice,zinc][(i*3+j)%6];
  const h=.183+.029*((i+j*4)%5);
  B(x,y,z,x+.049+(j%2)*.021,y+.188,z+h,c);
  B(x+.013,y-.007,z+.031,x+.041,y,z+.058,ivory);
}
function display(a,b,index,role){
  const ya=museumFront(a),yb=b===542.25?-985.15:museumFront(b);
  const z=Math.max(landing(a),landing(b)),h=4.465;
  span([b,yb],[a,ya],w=>{
    const pale=role==='wall';
    const count=Math.round(w/1.49),deep=role==='shop'?4.87:3.47;
    if(pale) {
      B(0,0,.148,w,.53,h,sand);
      for(let k=1;k<count;k++)B(k*w/count-.009,-.009,.23,k*w/count+.009,.042,h,ash);
      for(const v of [1.562,2.942])B(0,-.013,v,w,.02,v+.02,zinc);
      return;
    }
    B(0,.112,z-.065,w,deep+.081,z+.021,sill);
    B(0,.108,h-.116,w,deep,h,shell);
    panel(0,w,deep,z,h,role==='bistro'?cedar:warmWall);
    for(let x of [0,w])face(v(x,0,z),Y.scale(deep),Z.scale(h-z),shell);
    B(0,.026,.123,w,.28,z+.047,ash);
    B(0,-.043,h-.237,w,.194,h-.024,lead);
    if(role==='school'||role==='bistro'){
      const midpoint=w/2,r=1.31;
      const tint=role==='school'?black:crimson;
      for(const [l,u] of [[0,midpoint-r],[midpoint+r,w]]){
        panel(l,u,.141,z+.052,h-.217,clear);
        frame(l,u,-.054,z+.019,h-.179,.087,.19,tint);
      }
      fittedDoor(midpoint-r,midpoint+r,-.071,z+.042,z+2.469,tint,clear,true,true);
      B(midpoint-r,-.079,z+2.46,midpoint+r,.085,h-.227,tint);
      text(role==='school'?'SCHOOL GROUPS':'BISTRO',midpoint,-.096,h-.632,r*1.91,.323,ice);
      for(let i=0;i<3;i++)B(.424+i*.67,1.57,z,.581+i*.67,2.243,z+.68,alloy);
      if(role==='bistro'){
        B(w-1.297,1.14,z,w-.638,2.49,z+.804,oak);
        B(w-1.379,1.076,z+.786,w-.595,2.553,z+.842,cream);
      }
      return;
    }
    for(let i=0;i<count;i++){
      const l=div(i,count,0,w),r=div(i+1,count,0,w);
      panel(l+.052,r-.052,.129,z+.119,h-.174,clear);
      B(l-.051,.023,z+.022,l+.053,.214,h-.127,black);
      B(l+.051,.031,z+.06,r-.051,.19,z+.16,alloy);
      B(l+.039,.067,h-.996,r-.039,.19,h-.92,lead);
      if(i===count-1)B(r-.052,.023,z+.028,r+.017,.214,h-.127,black);
      if(role==='shop'){
        for(let j=0;j<4;j++){
          const k=z+.486+j*.48;
          B(l+.041,deep-.482,k,r-.048,deep,k+.057,oak);
          for(let g=0;g<10;g++)book(l+.098+g*.091,deep-.413,k+.058,i+j,g);
        }
        if(i%3!==1){
          B(l+.186,.851,z+.044,r-.174,1.49,z+.574,i%2===1?maple:snow);
          B(l+.112,.78,z+.57,r-.12,1.59,z+.629,ivory);
          for(let j=0;j<3;j++)B(l+.277+j*.237,.977,z+.622,l+.485+j*.237,1.308,z+.656+.034*j,j===1?red:maple);
        }
      } else if(role==='gallery'){
        B(l+.139,deep-.262,z+.472,r-.138,deep-.136,h-.693,black);
        B(l+.217,deep-.281,z+.565,r-.211,deep-.25,h-.791,i%2===0?ivory:pine);
        if(i%3===1){
          B(l+.299,.873,z+.017,r-.324,1.652,z+.781,snow);
          rod(v((l+r)*.5,1.27,z+.78),v((l+r)*.5,1.27,z+1.221),.11,brass,13,.33);
        }
      } else {
        B(l+.138,.672,z+.368,r-.131,1.412,z+.482,walnut);
        B(l+.146,1.317,z+.33,r-.145,1.407,z+.918,cedar);
        B(l+.171,1.918,z+.75,r-.196,2.46,z+.799,ivory);
        rodZ((l+r)/2,2.18,z+.01,z+.779,.04,lead);
      }
    }
    B(.258,1.04,h-.188,w-.258,1.24,h-.12,lamp);
    if(index%3===1)emitter(v(w*.49,2.37,h-.348),5.81,.765,0xffd7a5);
  });
}
export function galleryEntry(){
  group('AGO / Dundas portico · ramp, colonnade and sunken stair nosings');
  platform();
  bays.forEach(post);
  for(let i=1;i<bays.length;i+=2)emitter(v(bays[i],walkEdge(bays[i])-2.56,3.981),6.34,.762,0xffd09b);
  group('AGO / 317 Dundas · vermilion initials and recessed vestibule');
  entry();
  initials();
  group('AGO / school entrance, bookshop and Bistro');
  [
    [515.72,524.72,'wall'],[524.72,535.17,'gallery'],[535.17,542.25,'wall'],
    [542.25,549.25,'gallery'],[549.25,555.63,'school'],[555.63,561.07,'wall'],
    [561.07,568.36,'shop'],[568.36,575.02,'shop'],[575.02,578.68,'wall'],
    [586.42,594.19,'wall'],[594.19,598.75,'gallery'],[598.75,608.67,'gallery'],
    [608.67,618.83,'gallery'],[618.83,623.5,'wall'],[623.5,629.51,'hall'],
    [629.51,636.91,'bistro'],[636.91,645.17,'hall'],[645.17,656.02,'wall'],
    [656.02,667.88,'wall'],[667.88,678.29,'wall'],
  ].forEach(([a,b,role],i)=>display(a,b,i,role));
}
