// The east projecting entrance and the print-room sash are separate from
// the west loading bay. See the U of T Press plate and 2018 photo in docs.
import { M, B, v, rod, pole, group, segment, faces, plate, letters, bronze, zinc, metal, ash, pale, aluminium } from '../park-east/common.js';
import { opening, labLight, hallDoor, vent, membrane, condenser, porcelain } from './lab-fittings.js';

const umber=new M(0x785443,0.0215), ochre=new M(0x936548,0.0215), soot=new M(0x634635,0.0215);
const terra=new M(0x9c6e50,0.0216), stone=new M(0xb7906d,0.0216), copper=new M(0x437867,0.38);
const plaque=new M(0x1d436a,0.16);

function dogtooth(f,a,b,z) {
  f.ledge(a,b,z,z+0.081,-0.018,0.086,soot);
  const n=Math.max(2,Math.round((b-a)/0.31));
  for(let i=0;i<n;i++){
    const x=a+(i+0.5)*(b-a)/n;
    f.ledge(x-0.083,x+0.083,z-0.089,z,-0.01,0.065,i%3 ? ochre : terra);
  }
}

function parapet(f,h) {
  const w=f.width;
  f.ledge(0,w,h-0.411,h-0.216,-0.014,0.074,soot);
  f.ledge(-0.026,w+0.026,h-0.213,h-0.048,-0.33,0.133,terra);
  f.ledge(-0.052,w+0.052,h-0.048,h+0.029,-0.351,0.157,copper);
  for(let i=0;i<w;i+=1.12) f.ledge(i-0.013,i+0.013,h-0.071,h+0.038,-0.33,0.171,copper);
}

function pressPier(f,x,w) {
  const a=x-w/2, b=x+w/2;
  f.ledge(a,b,0.16,10.83,-0.026,0.102,umber);
  f.ledge(a-0.024,b+0.024,0.17,0.576,0.087,0.167,stone);
  f.ledge(a,b,8.29,8.712,0.078,0.134,terra);
  for(let i=0;i<4;i++){
    const u=a+(w-0.104)*i/3;
    f.ledge(u,u+0.104,8.719,10.83,0.084,0.176,i%2?ochre:umber);
  }
  f.ledge(a-0.028,b+0.028,10.824,11.018,-0.35,0.184,stone);
  f.ledge(a-0.054,b+0.054,11.018,11.073,-0.39,0.218,copper);
}

// On the short front each upper nine-light group spans three lower sashes.
function pressBay(f,a,b,short,door=false) {
  const w=b-a, c=(a+b)/2, pad=short?0.36:0.56;
  if(door)opening(f,a,b,-0.14,0.55,c-1.38,c+1.38,0.12,0.55,stone);
  else f.panel(a,b,-0.14,0.55,0,stone);
  f.panel(a,b,4.63,5.12,0,umber);
  f.panel(a,b,8.35,10.88,0,umber);
  if(door){
    opening(f,a,b,0.55,4.63,c-1.38,c+1.38,0.12,3.94,umber);
    f.panel(c-1.38,c+1.38,0.15,3.95,-0.098,metal);
    for(let i=0;i<21;i++){
      const h=0.185+i*0.179;
      f.ledge(c-1.377,c+1.377,h,h+0.166,-0.095,-0.044,zinc);
    }
    f.ledge(c-1.527,c+1.527,3.948,4.15,-0.085,0.21,terra);
  }else if(short) {
    for(let i=0;i<3;i++){
      const l=a+i*w/3, r=l+w/3;
      opening(f,l,r,0.55,4.63,l+0.198,r-0.198,1.25,3.87,umber);
      labLight(f,l+0.198,r-0.198,1.25,3.87,3,4,bronze);
    }
  }else{
    opening(f,a,b,0.55,4.63,a+pad,b-pad,1.23,3.98,umber);
    labLight(f,a+pad,b-pad,1.23,3.98,7,4,bronze);
  }
  opening(f,a,b,5.12,8.35,a+pad,b-pad,5.68,8.32,umber);
  labLight(f,a+pad,b-pad,5.68,8.32,short?9:7,4,bronze);
  for(const z of [1.15,5.58]){
    if(z<2 && door)continue;
    f.ledge(a+0.08,b-0.08,z-0.127,z+0.042,-0.021,0.129,terra);
    dogtooth(f,a+0.08,b-0.08,z-0.244);
  }
  for(const z of [4.028,8.38]){
    const count=Math.round(w/0.122);
    for(let j=0;j<count;j++){
      f.panel(a+w*j/count+0.005,a+w*(j+1)/count-0.005,z,z+0.246,0.014,[ochre,umber,soot,ochre,terra][j%5]);
    }
    dogtooth(f,a,b,z+0.298);
  }
  dogtooth(f,a,b,10.168);
  dogtooth(f,a,b,10.412);
}

function printRoom(f,n,short=false,loading=-1) {
  const w=f.width,jamb=short?1.02:0.845,step=(w-jamb)/n;
  f.panel(0,jamb/2,-0.14,10.88,0,umber);
  f.panel(w-jamb/2,w,-0.14,10.88,0,umber);
  for(let i=0;i<=n;i++){
    const x=jamb/2+i*step;
    pressPier(f,x,jamb);
    if(i<n)pressBay(f,x,x+step,short,i===loading);
  }
  parapet(f,10.88);
  for(const x of [0.122,w-0.122]){
    rod(f.at(x,0.27,0.246),f.at(x,10.42,0.246),0.063,copper,7);
    for(let j=0;j<5;j++)f.ledge(x-0.106,x+0.106,0.76+j*2,0.826+j*2,0.012,0.311,bronze);
  }
}

function pressDoor(f,main) {
  const w=f.width,c=w/2;
  f.panel(0,w,-0.13,0.154,0,stone);
  opening(f,0,w,0.154,4.235,0.21,w-0.21,0.154,3.074,terra);
  if(main)hallDoor(f,c,0.154,3.074,c-0.21);
  else labLight(f,0.21,w-0.21,0.154,3.074,1,2,bronze,0.78);
  opening(f,0,w,4.235,9.032,0.228,w-0.228,4.243,7.06,umber);
  labLight(f,0.228,w-0.228,4.243,7.06,main?6:3,5,bronze,main?1.56:0.69);
  for (const [z,h,d,m] of [
    [2.947,3.044,0.074,stone],[3.052,3.148,0.129,terra],
    [3.859,3.924,0.112,soot],[3.924,4.047,0.161,terra],[4.047,4.147,0.234,stone],
    [4.147,4.186,0.268,copper],[7.076,7.34,0.086,terra],[8.68,8.88,0.086,stone],
  ])f.ledge(-0.031,w+0.031,z,h,-0.073,d,m);
  for(const x of [0.121,w-0.121]){
    f.ledge(x-0.119,x+0.119,0.14,3.101,-0.261,0.112,stone);
    for(let i=0;i<7;i++){
      const h=3.132+0.104*i;
      f.ledge(x-0.141,x+0.141,h,h+0.105,0.044,0.097+0.116*(i/6)**2,terra);
    }
    for(const z of [0.233,2.932,3.055,3.16,3.811])f.ledge(x-0.153,x+0.153,z,z+0.067,-0.036,0.162,stone);
  }
  if(main) {
    f.ledge(0.275,w-0.275,3.175,3.839,0.023,0.084,plaque);
    letters(f,'ENGINEERING ANNEX',c,3.608,w-0.748,0.139,0.095,pale);
    letters(f,'11 KING\'S COLLEGE ROAD',c,3.254,w-0.776,0.105,0.095,pale);
    f.ledge(c-0.382,c+0.382,7.317,9.298,-0.227,0.122,terra);
    f.ledge(c-0.413,c+0.413,9.285,9.36,-0.262,0.158,copper);
  }
  parapet(f,9.032);
}

export function pressBuilding() {
  group('Engineering Annex / former University Press, copper entrance and typesetting hall');
  // OID 138640 is the lower survey of the same press. Only its protruding
  // vestibule survives outside 138641 and the west lean-to 138642.
  const hall=[[540.6,-304.86],[572.5,-304.64],[572.46,-310.98],[572.56,-324.24],[540.58,-324.46]];
  printRoom(segment(hall[0],hall[1]),5);
  printRoom(segment(hall[2],hall[3]),2,true);
  printRoom(segment(hall[3],hall[4]),5,false,4);
  const east=segment(hall[1],hall[2]);
  east.panel(0,east.width,-0.14,10.88,0,umber);
  for(const x of [0.56,5.84])pressPier(east,x,1.02);
  dogtooth(east,0,east.width,10.358);
  parapet(east,10.88);
  const porch=[[572.501,-306.51],[574.15,-307.4],[574.07,-310.05],[572.46,-310.98]];
  for(let j=0;j<3;j++)pressDoor(segment(porch[j],porch[j+1]),j===1);
  plate(porch,9.032,membrane);
  plate(hall,10.88,membrane);
  const west=[[534.63,-304.9],hall[0],hall[4],[534.77,-324.5]];
  faces(west,(f,i)=>{
    if(i===1){
      f.panel(0,f.width,5.72,10.88,0,umber);
      for(let j=0;j<5;j++)vent(f,0.693+j*3.82,3.419+j*3.82,7.388,8.641);
      parapet(f,10.88);
      return;
    }
    f.panel(0,f.width,-0.14,5.72,0,soot);
    if(i===3)for(let j=0;j<3;j++)vent(f,0.931+j*6.189,5.491+j*6.189,3.06,4.639);
    parapet(f,5.72);
  });
  plate(west,5.72,membrane);
  for(let x=541.44;x<572.1;x+=1.352)B(x,-323.85,10.886,x+0.024,-305.34,10.912,zinc);
  for(const [x,y] of [[542.83,-322.71],[567.09,-322.04],[566.88,-307.71],[547.24,-309.29]]){
    B(x-0.21,y-0.19,10.878,x+2.24,y+1.89,11.085,ash);
    B(x,y,11.083,x+2.04,y+1.7,11.313,porcelain);
    pole(x+0.792,y+0.83,11.308,11.72,0.32,metal,9);
    pole(x+0.792,y+0.83,11.719,11.827,0.39,aluminium,9);
  }
  condenser(547.68,-309.18,11.313,1,1);
  // Pair of overhead services to the north end of Wallberg. Keep the
  // drive under the rack unobstructed. Elevation inferred from both roofs.
  for(const y of [-317.12,-315.04]){
    rod(v(572.26,y,9.523),v(579.02,y,9.523),0.154,porcelain,9);
    for(let x=572.64;x<578.81;x+=1.19){
      rod(v(x,y,9.523),v(x+0.081,y,9.523),0.192,zinc,9);
    }
  }
  for(const x of [572.61,575.582,578.67])B(x,-317.32,9.251,x+0.118,-314.83,9.389,metal);
  for(const [x,y,u,b] of [[545.2,-322.1,548.9,-321.54],[548.36,-321.8,548.9,-307.68],[548.4,-318.03,555.9,-317.53],[555.4,-318,555.9,-313.2],[555.4,-313.73,567.91,-313.21],[567.37,-313.73,567.91,-307.6]]){
    B(x,y,10.885,u,b,10.942,ash);
  }
}

export function electroLab(f,z,h) {
  const w=f.width;
  if(f.n.x>0.97){
    opening(f,0,w,z,h,1.18,5.13,0.151,4.312,ash);
    for(let i=0;i<18;i++) {
      const v=0.153+i*0.231;
      f.ledge(1.18,5.13,v,v+0.218,-0.167,-0.089,zinc);
    }
    f.panel(1.18,5.13,0.151,4.319,-0.195,metal);
    for(const x of [1.068,5.234])f.ledge(x-0.114,x+0.114,0.16,4.564,-0.03,0.197,metal);
    vent(f,1.329,5.013,5.02,5.919);
  }else if(f.n.y< -0.98){
    opening(f,0,w,z,h,0.951,2.221,0.136,2.632,ash);
    hallDoor(f,1.586,0.136,2.632,0.635);
    for(let i=0;i<3;i++)vent(f,3.6+i*3.97,6.95+i*3.97,4.732,5.966);
  }else{
    f.panel(0,w,z,h,0,ash);
    if(f.n.x< -0.97)vent(f,0.65,w-0.65,2.186,4.482);
  }
  for(let j=0;j<w;j+=1.62){
    if(f.n.x>0.97&&j<5.4 || f.n.y< -0.97&&j<2.56)continue;
    f.ledge(j,j+0.052,0.23,h-0.243,-0.052,0.073,zinc);
  }
  f.ledge(0,w,h-0.118,h+0.133,-0.268,0.168,pale);
}

export function electroRoof() {
  for(const x of [553.2,554.03]){
    pole(x,-329.24,6.887,8.82,0.078,metal,8);
    rod(v(x,-329.24,8.69),v(x,-331.55,6.927),0.046,zinc,6);
  }
  rod(v(553.2,-329.24,8.73),v(554.03,-329.24,8.73),0.049,metal,6);
  for(const x of [558.06,564.85]){
    B(x-0.33,-331.04,6.886,x+0.33,-330.38,7.052,metal);
    pole(x,-330.71,7.024,7.426,0.147,zinc,8);
    pole(x,-330.71,7.421,7.514,0.211,pale,8);
  }
}
