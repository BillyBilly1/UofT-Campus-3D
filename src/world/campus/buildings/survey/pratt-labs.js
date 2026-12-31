// Page & Steele's narrow ground-floor lights survive under the 1991
// addition. Neither the curved ribbon nor the limestone head repeats below.
import { M, B, v, rod, pole, quad, reveal, segment, letters, courses, ash, metal, aluminium, zinc, pale, lamp, bronze } from '../park-east/common.js';
import { glazing, upperPane } from '../interiors.js';
import { opening, labLight, hallDoor, vent, membrane, condenser, duct, porcelain } from './lab-fittings.js';

const clay=new M(0x805943,0.0215), pink=new M(0xac846b,0.0215), stone=new M(0xc8b9a7,0.0216);
const sash=new M(0x294345,0.41), revealStone=new M(0xb19c85,0.0216), seal=new M(0x424348,0.27);
const lightBands=[[6.149,8.356],[10.171,12.344],[14.117,16.108]];

function sashHead(f,x,u,a,b,frame=sash){
  f.ledge(x-0.063,u+0.063,b,b+0.139,-0.085,0.055,stone);
  f.ledge(x-0.04,u+0.04,a-0.071,a,-0.193,0.105,frame);
}

// Each bay of the former metallurgy hall contains THREE narrow openings,
// a sloping hopper strip above, and basement glazing below the plinth.
function metallurgy(f,a,b,solid=false){
  const w=b-a,c=(a+b)/2;
  f.panel(a,b,-0.14,0.31,0,revealStone);
  opening(f,a,b,0.31,1.07,a+0.18,b-0.18,0.327,0.937,revealStone);
  labLight(f,a+0.18,b-0.18,0.327,0.937,3,1,sash,0.77);
  f.ledge(a,b,0.947,1.357,-0.11,0.072,stone);
  if(solid) f.panel(a,b,1.356,4.312,0,clay);
  else for(let i=0;i<3;i++){
    const x=c+(i-1)*w*0.219;
    opening(f,i===0?a:x-w*0.1095,i===2?b:x+w*0.1095,1.356,4.312,x-0.183,x+0.183,2.453,3.785,clay);
    labLight(f,x-0.183,x+0.183,2.453,3.785,1,1,sash,1.02);
    for(const z of [2.085,3.785]) f.ledge(x-0.198,x+0.198,z,z+0.367,-0.173,0.062,revealStone);
  }
  f.panel(a,b,4.312,4.738,-0.441,seal);
  quad(f.at(b,4.312,0.041),f.at(a,4.312,0.041),f.at(a,4.738,-0.146),f.at(b,4.738,-0.146),glazing(upperPane));
  for(let j=0;j<5;j++){
    const x=a+j*w/5;
    rod(f.at(x,4.319,0.054),f.at(x,4.743,-0.127),0.021,sash,4);
  }
  f.ledge(a,b,4.283,4.336,-0.118,0.11,aluminium);
  f.ledge(a,b,4.724,5.384,-0.183,0.124,clay);
  f.ledge(a,b,5.384,5.458,-0.14,0.162,revealStone);
}

function prattBay(f,a,b,z,h){
  const c=(a+b)/2,w=b-a;
  if(z<1)metallurgy(f,a,b);
  let base=Math.max(z,5.458);
  for(const [i,[lo,hi]] of lightBands.entries()){
    if(lo<base || hi>h)continue;
    const crown=i===2, top=crown?h:([9.447,13.439][i]);
    if(crown){
      const r=w*0.373;
      opening(f,a,b,base,top,c-r,c+r,lo,hi,revealStone);
      courses(f,a,b,base,lo,stone,0.012,1.04,0.43);
      courses(f,a,b,hi,top,stone,0.012,1.04,0.43);
      for(const [u,v] of [[a,c-r],[c+r,b]])courses(f,u,v,lo,hi,stone,0.012,0.69,0.426);
      labLight(f,c-r,c+r,lo,hi,4,1,sash);
      sashHead(f,c-r,c+r,lo,hi);
    } else {
      for(const j of [-1,1]){
        const mid=c+j*w*0.172,r=w*0.105;
        opening(f,j<0?a:c,j<0?c:b,base,top,mid-r,mid+r,lo,hi,pink);
        labLight(f,mid-r,mid+r,lo,hi,1,1,sash);
        sashHead(f,mid-r,mid+r,lo,hi);
      }
      f.ledge(c-w*0.067,c+w*0.067,lo,hi+0.14,-0.084,0.031,stone);
      for(let j=1;j<5;j++) f.panel(c-w*0.067,c+w*0.067,lo+j*0.43,lo+j*0.43+0.013,0.034,revealStone);
      f.ledge(c-w*0.304,c+w*0.304,hi,hi+0.173,-0.091,0.071,stone);
    }
    base=top;
  }
  if(base<h)f.panel(a,b,base,h,0,pink);
  f.ledge(a,a+0.037,5.458,13.439,-0.013,0.018,stone);
  f.ledge(a,b,13.4,13.504,-0.105,0.115,stone);
}

function head(f,h){
  f.ledge(-0.012,f.width+0.012,h-0.13,h+0.072,-0.34,0.105,aluminium);
  f.ledge(-0.018,f.width+0.018,h+0.072,h+0.125,-0.389,0.128,porcelain);
}

function courtLobby(f,pt,h){
  const w=f.width;
  f.panel(0,w,-0.14,0.17,0,ash);
  opening(f,0,w,0.17,3.411,pt-1.027,pt+1.027,0.17,2.679,sash);
  hallDoor(f,pt,0.17,2.679,1.027);
  f.ledge(0,w,2.73,3.411,-0.12,0.076,sash);
  letters(f,'D L PRATT BUILDING',w/2,2.978,2.26,0.168,0.091,pale);
  for(let j=0;j<7;j++){
    const z=3.411+j*1.783;
    labLight(f,0,w,z,z+1.783,2,1,sash,2.91);
  }
  f.panel(0,w,15.892,h,0,stone);
  head(f,h);
}

function roundCorner() {
  // Fit the six glass bays of the rounded facade within survey endpoints.
  // Continuous horizontal returns close each curved recess. Independent
  // rectangular rooms here would make the reveals fan out across the glass.
  const pt=(t,z,d=0)=>{
    // Circumcircle through the first, third and last survey stations.
    const angle=1.246434797+(0.096777516-1.246434797)*t;
    return v(627.02584+(4.123455+d)*Math.cos(angle),-322.578435+(4.123455+d)*Math.sin(angle),z);
  };
  const layer=(t,u,lo,hi,d,m)=>quad(pt(u,lo,d),pt(t,lo,d),pt(t,hi,d),pt(u,hi,d),m);
  for(let j=0;j<24;j++){
    const t=j/24,u=(j+1)/24;
    let base=5.458;
    for(const [i,[a,b]] of lightBands.entries()){
      const h=i===2?17.2:[9.447,13.439][i],skin=i===2?stone:pink;
      layer(t,u,base,a,0,skin);
      layer(t,u,b,h,0,skin);
      layer(t,u,a,b,-1.671,seal);
      layer(t,u,a,b,-0.154,glazing(upperPane));
      quad(pt(t,a,0.035),pt(u,a,0.035),pt(u,a,-1.671),pt(t,a,-1.671),ash);
      quad(pt(t,b,-1.671),pt(u,b,-1.671),pt(u,b,0.035),pt(t,b,0.035),revealStone);
      for(const z of [a,b])layer(t,u,z-0.056,z+0.056,-0.082,sash);
      if(j%4===0 || j===23) {
        const edge=j===23?1:t;
        rod(pt(edge,a,-0.118),pt(edge,b,-0.118),0.044,sash,6);
      }
      if(j===0||j===23){
        const edge=j===0?0:1;
        quad(pt(edge,a,0),pt(edge,a,-1.671),pt(edge,b,-1.671),pt(edge,b,0),stone);
      }
      base=h;
    }
    layer(t,u,13.4,13.504,0.115,stone);
    layer(t,u,17.066,17.305,0.103,aluminium);
    quad(pt(t,17.305,0.103),pt(u,17.305,0.103),pt(u,17.305,-0.352),pt(t,17.305,-0.352),porcelain);
  }
  // The old brick plinth turns square below the new curved lights.
  for(const f of [segment([628.34,-318.67],[631.13,-318.67]),segment([631.13,-318.67],[631.13,-322.18])]) {
    metallurgy(f,0,f.width,true);
    f.ledge(0,f.width,5.371,5.458,-0.186,0.175,porcelain);
  }
  B(628.34,-322.18,5.309,631.13,-318.67,5.455,stone);
}

export function prattEast(f,z,h,points,id){
  const w=f.width,p=f.at(w/2,0);
  if(id===138655) {
    if(p.x>620.28 && w<0.5)return; // 138645 owns the same short bevel
    f.panel(0,w,z,h,0,clay);
    if(w>3.6)for(const y of [2.8,7.16])vent(f,0.46,w-0.46,y,y+1.61);
    head(f,h);
    return;
  }
  if(p.x>628 && p.y> -322.2)return; // replaced with the continuous arc above
  if(p.x>625 && p.y> -319 && w>2){
    metallurgy(f,0,w,true);
    f.panel(0,w,5.458,13.439,0,pink);
    f.panel(0,w,13.439,h,0,stone);
    head(f,h);
    return;
  }
  if(f.n.y>0.99 && p.y< -319 && p.x>621 && points.length) return courtLobby(f,points[0],h);
  if(p.x<604 && p.y< -319.64 && p.y> -334.68){
    // The survey merged the short exposed end and the party wall.
    if(w>14){
      const end=segment([603.53,-335.54],[603.53,-334.68]);
      end.panel(0,end.width,z,5.458,0,clay);
      end.panel(0,end.width,5.458,13.439,0,pink);
      end.panel(0,end.width,13.439,h,0,stone);
      head(end,h);
    }
    return;
  }
  if(f.n.x>0.99 && w>15 || f.n.y>0.99 && w>18) {
    const n=f.n.x>0.99?3:4;
    for(let i=0;i<n;i++)prattBay(f,w*i/n,w*(i+1)/n,z,h);
    if(f.n.x>0.99) letters(f,'1965',1.232,1.083,0.419,0.139,0.085,bronze);
  } else if(points.length) {
    const c=Math.min(w-0.716,Math.max(0.716,points[0]));
    opening(f,0,w,z,h,c-0.687,c+0.687,0.16,2.829,pink);
    hallDoor(f,c,0.16,2.829,0.687);
    vent(f,0.651,w-0.651,7.191,8.502);
  } else if(w>3.7 && z<1) {
    const n=w>6?2:1;
    for(let i=0;i<n;i++) prattBay(f,w*i/n,w*(i+1)/n,z,h);
  }else{
    f.panel(0,w,z,Math.min(5.458,h),0,clay);
    f.panel(0,w,Math.max(z,5.458),13.439,0,pink);
    f.panel(0,w,Math.max(z,13.439),h,0,stone);
  }
  head(f,h);
}

export function prattWest(f,z,h,points){
  const w=f.width,p=f.at(w/2,0);
  if(f.n.y< -0.99 && p.y< -336) {
    // Common face with Wallberg and its 22.38 m stair tower.
    const stop=f.o.x-597.48;
    f.panel(0,stop,16.05,h,0,pink);
    f.panel(stop+4.39,w,16.05,h,0,pink);
    head(f,h);
    return;
  }
  if(f.n.y>0.99&&w>14){
    const x=points[0]??6.29;
    opening(f,0,w,z,5.458,x-1.014,x+1.014,0.16,2.851,clay);
    hallDoor(f,x,0.16,2.851,1.014);
    for(const a of [0.559,10.393])vent(f,a,a+3.19,2.111,4.017);
    for(const [a,b] of [[0,5.441],[9.003,w]])prattBay(f,a,b,5.458,17.2);
    // Upper entrance to the glazed link. The lower entrance stays at its
    // own survey station, immediately below the west edge of the bridge.
    opening(f,5.441,9.003,5.458,17.2,6.111,8.333,6.406,9.371,pink);
    reveal(f,6.111,8.333,6.406,9.371,{frame:sash,plane:-0.224,depth:3.23,blind:false,sill:false,divisions:2});
    f.ledge(6.053,8.394,8.807,8.902,-0.236,0.014,sash);
    for(const u of [7.098,7.346])rod(f.at(u,7.217,-0.107),f.at(u,7.916,-0.107),0.025,aluminium,7);
  }else if(z<1 && w>3.6){
    const n=w>7?2:1;
    for(let i=0;i<n;i++)prattBay(f,w*i/n,w*(i+1)/n,z,17.2);
  }else if(z<17.2) f.panel(0,w,z,17.2,0,pink);
  f.panel(0,w,Math.max(17.2,z),h,0,stone);
  if(w>4) {
    courses(f,0,w,Math.max(17.2,z),h,stone,0.013,1.38,0.541);
    for(let k=0;k<Math.floor(w/5.14);k++)vent(f,k*5.14+1.13,k*5.14+4.264,18.438,20.233);
  }
  head(f,h);
}

// Bridge clear of Galbraith Road with two edge girders and a suspended soffit.
function flemingLink(){
  const a=-311.442,b=-295.304;
  B(588.91,a,5.97,592.46,b,6.406,ash);
  B(588.83,a,9.912,592.52,b,10.173,membrane);
  for(const x of [588.91,592.46]){
    const f=x<590?segment([x,a],[x,b]):segment([x,b],[x,a]);
    f.ledge(0,f.width,5.982,6.734,-0.158,0.083,aluminium);
    f.ledge(0,f.width,9.471,10.209,-0.167,0.12,porcelain);
    f.panel(0,f.width,6.734,9.471,-0.077,glazing(upperPane));
    for(let j=0;j<=10;j++){
      const u=f.width*j/10;
      f.ledge(u-0.048,u+0.048,6.691,9.502,-0.148,0.063,sash);
      f.ledge(u-0.018,u+0.018,9.596,10.231,-0.068,0.146,zinc);
    }
    f.ledge(0,f.width,7.148,7.223,-0.111,0.104,metal);
    f.ledge(0,f.width,8.852,8.913,-0.118,0.087,sash);
    for(const u of [0.16,f.width-0.16])f.ledge(u-0.16,u+0.16,5.977,10.19,-0.384,0.168,zinc);
  }
  for(let y=-310.94;y< -295.54;y+=1.53){
    B(588.91,y,5.842,592.46,y+0.119,5.987,metal);
    B(589.95,y,9.816,591.32,y+0.184,9.912,lamp);
  }
}

export function prattRoof(){
  roundCorner();
  flemingLink();
  for(const [x,y,n,m] of [[585.91,-318.47,3,2],[590.519,-323,3,2],[587.51,-335.82,2,4],[590.37,-335.82,2,4]])condenser(x,y,21.69,n,m);
  for(const [x,y,u,b] of [[584.52,-328.09,594.3,-328.09],[593.59,-328.09,593.59,-320.4],[593.59,-325.62,601.74,-325.62],[589.45,-331.38,589.45,-328.1]])duct(x,y,u,b,21.94,0.49);
  for(let x=605;x<630.8;x+=1.216)B(x,-334.13,17.204,x+0.018,-320.02,17.227,membrane);
  B(604.182,-326.952,17.18,609.68,-318.993,17.591,pale);
  for(const x of [605.243,607.183,609.114]){
    pole(x,-321.56,17.578,18.184,0.174,metal,9);
    pole(x,-321.56,18.133,18.244,0.224,zinc,9);
  }
  condenser(610.313,-320.88,17.2,2,2);
  for(const x of [611.19,611.64])rod(v(x,-323.98,17.427),v(x,-320.16,17.427),0.088,aluminium,6);
}
