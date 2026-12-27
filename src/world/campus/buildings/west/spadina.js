import { M,V,B,rod,wall,sub,frame,mortar,stone,steel,chalk,slate,sign,parapet,
  cornice,quad,reveal,pole,group,block,grille } from './details.js';
import { stair } from './stairs.js';

const sand=new M(0x8c603e,0.0215),brown=new M(0x684636,0.0215),
  stucco=new M(0xc6c3bb,0.0215), painted=new M(0xe3dfd2,0.0218),
  timber=new M(0x955534,0.0218), grey=new M(0x66615b,0.0216);

// 455 Spadina, video 188, 1497 s. Six groups of three sashes on the
// College frontage. corner.js keeps the independently made stores.
export function market(f,i,z,h){
  const w=f.width,street=i===7||i===8;
  if(w<1.2){f.panel(0,w,z,h,0,brown);return}
  if(!street){
    if(w>5 && (i===0||i===1||i===3)){
      const x=w*0.61;
      f.panel(0,x-1.34,z,4.13,0,brown);
      f.panel(x+1.34,w,z,4.13,0,brown);
      f.ledge(x-1.34,x+1.34,z,3.15,-0.085,0.041,frame);
      f.panel(x-1.34,x+1.34,3.15,4.13,0,brown);
      for(let u=0.24;u<3.06;u+=0.268)f.panel(x-1.34,x+1.34,u,u+0.031,0.06,steel);
      f.ledge(x-1.51,x+1.51,3.24,3.42,0,0.511,grey);
      for(const t of [0.46,w-0.46])rod(f.at(t,0.05,0.122),f.at(t,h,0.122),0.073,steel);
    }else f.panel(0,w,z,4.13,0,brown);
  }
  const bays=street?6:Math.max(1,Math.round(w/4.29)), step=w/bays;
  for(let j=0;j<3;j++){
    const a=4.086+j*3.018,l=a+0.24,b=a+2.28;
    f.panel(0,w,a,l,0,sand);
    f.panel(0,w,b,a+3.028,0,sand);
    for(let k=0;k<bays;k++){
      const center=(k+0.5)*step, span=street?step*0.779:step*0.414, count=street?3:2;
      const side=span/count;
      f.panel(k*step,center-span/2,l,b,0,sand);
      f.panel(center+span/2,(k+1)*step,l,b,0,sand);
      for(let t=0;t<count;t++){
        const x=center-span/2+side*t;
        reveal(f,x,x+side,l,b,{frame,plane:-0.143,depth:1.81,transom:j===0?0.43:0.31,blind:true,sill:false});
        f.ledge(x,x+side,l-0.067,l+0.038,-0.23,0.083,grey);
        if(!t)continue;
        f.ledge(x-0.181,x+0.181,l-0.18,b+0.144,-0.21,0.091,sand);
        if(j===2)f.ledge(x-0.191,x+0.191,b,b+0.521,0.06,0.114,stone);
        if(j<2)f.ledge(x-0.18,x+0.18,b,a+3.11,-0.11,0.091,sand);
      }
    }
  }
  if(street){
    for(let j=0;j<=bays;j++){
      const x=j*step;
      f.ledge(x-0.298,x+0.298,4.107,h+0.38,-0.16,0.152,sand);
      f.ledge(x-0.369,x+0.369,h-0.24,h+0.744,-0.18,0.202,stone);
      for(let v=-0.29;v<=0.33;v+=0.132)f.panel(x+v-0.019,x+v+0.019,h-0.21,h+0.683,0.215,grey);
      f.ledge(x-0.391,x+0.391,h+0.702,h+0.804,-0.19,0.223,chalk);
    }
    f.ledge(0,w,4.098,4.197,-0.128,0.216,stone);
    for(let t=0;t<w-0.143;t+=0.216)
      f.ledge(t,t+0.117,h-0.051,h+0.16,-0.065,0.162,sand);
  }
  parapet(f,h,sand);
}

// R. Gilmour House. The cross gable and wraparound timber veranda use
// the 1883 house footprint, not the taller neighbouring party wall.
export function gilmour(f,i,z,h){
  const w=f.width,south=i===5;
  f.ledge(0,w,z-0.04,1.096,-0.36,0.082,grey);
  if(w<1.795){f.panel(0,w,1.096,h,0,stucco);return}
  for(let j=0;j<2;j++){
    const l=j?4.756:1.514,b=j?6.57:3.841;
    f.panel(0,w,j?4.21:1.095,l,0,stucco);
    f.panel(0,w,b,j?h:4.21,0,stucco);
    if(south){
      const x=2.073;
      if(j){
        f.panel(0,1.32,l,b,0,stucco);
        reveal(f,1.32,2.75,l,b,{frame:painted,divisions:2,transom:0.52});
        f.panel(2.75,4.153,l,b,0,stucco);
      }else{
        f.panel(0,x-0.934,l,b,0,stucco);
        f.panel(x+0.934,4.153,l,b,0,stucco);
        f.ledge(x-0.952,x+0.952,1.096,l+0.003,-0.18,0.036,timber);
        reveal(f,x-0.934,x+0.934,l,b,{frame:painted,divisions:3,transom:0.791,depth:1.97,blind:false});
        for(const s of [-1,1]){
          const t=x+s*0.63;
          f.ledge(t-0.057,t+0.057,1.096,b,-0.21,0.071,painted);
        }
        f.ledge(x-0.58,x+0.58,1.122,1.91,-0.074,0.018,painted);
        f.ledge(x-0.46,x-0.407,2.061,2.319,-0.074,0.092,frame);
      }
      f.panel(4.153,4.361,l,b,0,stucco);
      f.panel(6.941,w,l,b,0,stucco);
      // Three separate glass faces with a shallow canted return.
      for(const [a,c] of [[[4.361,0],[4.92,0.457]],[[4.92,0.457],[6.384,0.457]],[[6.384,0.457],[6.941,0]]]){
        const p=f.at(a[0],0,a[1]),q=f.at(c[0],0,c[1]);
        const g=wall(p.x,p.y,q.x,q.y);
        reveal(g,0,g.width,l,b,{frame:painted,divisions:g.width>1?2:1,transom:0.56,plane:-0.052});
        g.ledge(0,g.width,l-0.31,l,-0.53,0.067,stucco);
        g.ledge(0,g.width,b,b+0.241,-0.53,0.087,painted);
      }
    }else{
      const n=Math.max(1,Math.floor(w/2.99));
      for(let k=0;k<n;k++){
        const x=w*(k+0.5)/n,m=Math.min(w/n*0.299,0.571);
        f.panel(w*k/n,x-m,l,b,0,stucco);
        f.panel(x+m,w*(k+1)/n,l,b,0,stucco);
        reveal(f,x-m,x+m,l,b,{frame:painted,transom:0.508});
        f.ledge(x-m-0.09,x+m+0.09,b,b+0.157,0,0.079,painted);
      }
    }
  }
  cornice(f,h-0.02,painted,0.495);
}

export function gilmourRoof(){
  // The survey height is an average. Wall plate 7.21 m and the two
  // ridges are estimated independently from the archive street views.
  const ridge=(x,x2,y,y2,h,z,m)=>{
    const mid=(x+x2)/2;
    quad(new V(x,y,z),new V(mid,y,h),new V(mid,y2,h),new V(x,y2,z),m);
    quad(new V(mid,y,h),new V(x2,y,z),new V(x2,y2,z),new V(mid,y2,h),m);
    rod(new V(mid,y,h),new V(mid,y2,h),0.087,frame);
    for(const f of [wall(x2,y,x,y),wall(x,y2,x2,y2)]){
      f.wedge(0,f.width,z-0.1,h,0,stucco);
      for(const u of [0,f.width]){
        rod(f.at(u,z,0.046),f.at(f.width/2,h,0.046),0.127,painted,5);
        rod(f.at(u,z-0.146,0.065),f.at(f.width/2,h-0.347,0.065),0.047,grey,5);
      }
    }
  };
  ridge(201.57,209.67,-366.66,-355.57,10.88,7.191,slate);
  ridge(199.79,207.02,-372.82,-360.57,11.27,7.191,slate);
  const gable=wall(210.79,-375.636,203.04,-375.636);
  quad(gable.at(7.75,7.21),gable.at(5.84,10.757),gable.at(5.84,10.757,-7.96),gable.at(7.75,7.21,-7.96),slate);
  quad(gable.at(5.84,10.757),gable.at(3.93,7.21),gable.at(3.93,7.21,-7.96),gable.at(5.84,10.757,-7.96),slate);
  gable.wedge(3.93,7.75,7.15,10.757,0,stucco);
  for(const u of [3.93,7.75]){
    rod(gable.at(u,7.122,0.072),gable.at(5.84,10.757,0.072),0.104,painted,6);
    rod(gable.at(u,6.986,0.072),gable.at(5.84,10.493,0.072),0.053,grey,6);
  }
  for(let t=0;t<9;t++){
    const u=4.47+t*0.342;
    gable.ledge(u,u+0.052,7.211,10.27-Math.abs(u-5.84)*1.779,0.01,0.069,painted);
  }
  gable.ledge(5.354,6.327,7.454,8.776,0,0.102,painted);
  gable.panel(5.473,6.193,7.576,8.687,0.115,frame);
  gable.ledge(5.816,5.856,7.54,8.696,0.106,0.13,painted);
  gable.ledge(5.427,6.237,8.126,8.164,0.11,0.14,painted);
  const eave=wall(210.69,-365.58,210.69,-375.61);
  const hip=eave.at(6.93,10.369,-4.92);
  quad(eave.at(0,7.2),eave.at(0,10.369,-4.92),hip,eave.at(10.03,7.2),slate);
  quad(eave.at(0,10.369,-4.92),eave.at(0,7.2,-7.619),eave.at(10.03,7.2,-7.619),hip,slate);
  quad(eave.at(10.03,7.2,-7.619),eave.at(10.03,7.2),hip,hip,slate);
  for(const [x,y,h] of [[208.355,-369.81,11.794],[202.32,-362.73,11.279]]){
    B(x-0.356,y-0.49,7.23,x+0.362,y+0.49,h,stucco);
    B(x-0.433,y-0.562,h-0.25,x+0.433,y+0.563,h-0.106,painted);
    for(const t of [-0.237,0.237])pole(x,y+t,h-0.051,h+0.287,0.177,brown);
  }
}

export function collegeCorner(){
  group('252 College / R. Gilmour House veranda');
  const g=stair(1);
  B(202.903,-377.53,0.11,206.956,-375.3,g,grey);
  B(210.012,-377.53,0.11,212.652,-368.44,g,grey);
  B(202.802,-377.68,4.113,212.71,-375.245,4.34,stucco);
  B(210.46,-375.38,4.113,212.71,-368.44,4.34,stucco);
  const woodRail=(f,z,a,b)=>{
    for(let u=a;u<b;u+=0.141)f.ledge(u,u+0.027,z,z+0.965,-0.03,0.015,frame);
    f.ledge(a,b,z+0.09,z+0.147,-0.049,0.056,frame);
    f.ledge(a,b,z+0.932,z+0.984,-0.057,0.062,frame);
  };
  const front=wall(212.71,-377.68,202.8,-377.68),east=wall(212.71,-368.44,212.71,-377.68);
  for(const [f,us] of [[front,[0.604,6.188,9.23]],[east,[0.684,4.391]]]){
    f.ledge(-0.06,f.width+0.039,3.84,4.192,-0.37,0.064,painted);
    f.ledge(-0.11,f.width+0.104,4.156,4.28,-0.49,0.172,chalk);
    woodRail(f,4.298,0,f.width);
    for(const u of us){
      f.ledge(u-0.408,u+0.436,0,1.967,-0.829,-0.021,stone);
      f.ledge(u-0.449,u+0.481,1.967,2.079,-0.892,0.012,painted);
      for(const t of [u-0.201,u+0.201]){
        const p=f.at(t,0,-0.435);
        for(const [r,b,h] of [[0.166,2.078,2.191],[0.136,2.19,3.69],[0.19,3.69,3.82],[0.203,3.82,3.883]])
          pole(p.x,p.y,b,h,r,timber,10);
      }
      const p=f.at(u,0,-0.41);
      block(p.x-0.41,p.y-0.41,p.x+0.41,p.y+0.41);
    }
  }
  sign(front,'252',4.14,3.936,0.641,0.18,0.079,frame);
  woodRail(front,g,6.56,9.21);
  woodRail(east,g,0.57,8.729);
  // 455 roof: square light wells and condensers on the north wing.
  for(const [x,y,w,d,h] of [[174.46,-352.88,6.24,4.63,1.43],[177.3,-360.3,4.45,4.23,1.68],
    [181.5,-364.37,3.15,2.05,0.924],[182.74,-359.89,3.09,2.81,1.21]]){
    B(x,y,13.19,x+w,y+d,13.21+h,grey);
    B(x+0.13,y+0.13,13.2+h,x+w-0.13,y+d-0.13,13.33+h,stone);
    grille(wall(x+w,y,x,y),0.23,w-0.231,13.34,13.08+h,0.067,steel,0.116);
  }
}
