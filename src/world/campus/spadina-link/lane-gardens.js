import {yards} from './back-lanes.js';
import {B,M,v,quad,tri,under,panel,pipe,rod,lead,iron,stone,cream,zinc,oak,wall} from './detail.js';
import {raisedPlanting} from './garden-beds.js';

const lawn=new M(0x73794b,.0217),earth=new M(0x6d5346,.0213),
  faded=new M(0x8f8476,.0214),concrete=new M(0xb7ac97,.0214),
  asphalt=new M(0x686460,.0214),shadow=new M(0x403937,.0218);
function garage(l,b,r,t,h,j){
  const x=(l+r)*.5,y=(b+t)*.5,w=r-l;
  const m=[wall.grey,wall.ox,wall.sand,wall.clay][j],c=[cream,lead,stone,zinc][j];
  const a=l+.308+j*.071,e=r-.337,z=h-.302;
  // Clear width is a single or double sliding leaf. Each has its own
  // metal returns, bottom seal, grab, head flashing and louvre band.
  B(l,b,.133,r,t,h,m);
  B(a-.071,b-.021,.162,e+.078,b+.017,z+.063,iron);
  const count=w>5.6?2:1;
  for(let f=0;f<count;f++){
    const p=a+(e-a)*f/count+.019,q=a+(e-a)*(f+1)/count-.019;
    const mid=(p+q)*.5;
    B(p,b-.044,.181,q,b-.017,z,c);
    for(let k=1;k<6;k++){
      const u=.181+(z-.181)*k/6;
      panel(p,q,b-.049,u,u+.016,lead);
    }
    if(j!==1){
      for(let k=0;k<3;k++){
        const u=p+.109+k*(q-p-.14)/3;
        panel(u,u+(q-p-.489)/3,b-.052,z-.261,z-.132,shadow);
        panel(u+.027,u+(q-p-.558)/3,b-.054,z-.194,z-.161,zinc);
      }
    }
    B(mid-.14,b-.089,.639,mid+.14,b-.044,.678,iron);
    panel(p,q,b-.047,.179,.229,iron);
  }
  B(l-.061,b-.135,h-.037,r+.061,t+.091,h+.077,lead);
  const rise=j===1?.411:j===3?.64:.088;
  if(j===1||j===3){
    for(const f of [-1,1]){
      const u=y+f*((t-b)*.5+.147);
      const strip=(p,q)=>{
        const g=v(p,u,h+.078),a=v(q,u,h+.078),b=v(q,y,h+rise),c=v(p,y,h+rise);
        if(f===1)quad(a,g,c,b,asphalt);else quad(g,a,b,c,asphalt);
      };
      strip(l-.12,r+.12);
      rod(v(l-.134,u,h+.091),v(r+.134,u,h+.091),.044,iron,6);
    }
    for(const [p,sign] of [[l,-1],[r,1]]){
      const a=v(p,y,h+rise),s=v(p,b-.132,h+.076),e=v(p,t+.132,h+.076);
      if(sign<0)tri(a,e,s,m);else tri(a,s,e,m);
    }
  }else{
    under(l+.032,r-.036,b+.033,t-.036,h+rise,j?asphalt:faded);
    for(const u of [l,r])B(u-.054,b-.06,h+.051,u+.052,t+.066,h+.162,c);
    for(let u=l+.47;u<r-.2;u+=.981)under(u,u+.021,b+.036,t-.033,h+rise+.005,lead);
  }
  if(j!==2){
    pipe(l+.129,b-.071,.31,h+.039,.041,zinc,6);
    B(l+.066,b-.131,.183,l+.197,b-.011,.312,stone);
  }
  const u=l+.233*w;
  B(u-.246,t-.064,1.5,u+.253,t+.044,1.944,lead);
  for(let k=0;k<6;k++)B(u-.211,t+.046,1.533+k*.063,u+.211,t+.079,1.574+k*.063,zinc);
}
function fence(x,b,t,i){
  const h=1.29+.127*(i%4),panels=Math.ceil((t-b)/2.117);
  const c=i%3===1?lead:i%3===2?faded:oak;
  for(let j=0;j<=panels;j++){
    const y=b+.046+(t-b-.092)*j/panels;
    B(x-.048,y-.044,.147,x+.048,y+.044,h+.146,c);
  }
  for(const z of [.288,h-.112])B(x-.036,b,z,x+.031,t,z+.083,c);
  if(i%4===0){
    const n=Math.ceil((t-b)/.177);
    for(let j=0;j<n;j++){
      const y=b+(j+.5)*(t-b)/n;
      B(x-.014,y-.016,.211,x+.013,y+.016,h+.032,lead);
    }
    return;
  }
  for(let k=0;k<7;k++){
    const z=.189+(h-.177)*k/7;
    B(x-.023,b+.03,z,x+.024,t-.031,z+(h-.177)/7-.015,k===3&&i%2===1?oak:c);
  }
}
export function laneGardens(id){
  const y=yards[id];
  if(!y)return;
  for(const [j,[l,r,b,t]] of y.lawns.entries()){
    under(l,r,b,t,.16,j===1||j===4?earth:lawn);
    const a=j%2===1?l+.089:r-.931;
    const n=Math.ceil((t-b)/.683);
    for(let k=0;k<n;k++){
      const p=b+.013+(t-b)*k/n;
      under(a,a+.816,p,p+(t-b)/n-.024,.166,k%5?concrete:faded);
    }
  }
  for(const [j,[l,r,b,t]] of y.paving.entries()){
    under(l,r,b,t,.168,j?concrete:asphalt);
    const n=Math.ceil((r-l)/(j?2.21:3.943));
    for(let k=0;k<n;k++){
      const x=l+.031+(r-l)*k/n;
      under(x,x+.023,b+.046,t-.025,.173,j?faded:lead);
    }
    if(j===0){
      for(let x=l+3.65;x<r-1;x+=11.154){
        under(x-.226,x+.231,b+.336,b+.844,.183,iron);
        for(let p=0;p<8;p++)under(x-.191,x+.198,b+.35+p*.061,b+.384+p*.061,.188,lead);
      }
    }
  }
  y.sheds.forEach(s=>garage(...s));
  y.fences.forEach((p,i)=>fence(...p,i));
  y.beds.forEach(([l,r,b],j)=>{
    under(l,r,b-.296,b+.289,.183,earth);
    raisedPlanting(l,r,.183,j%4,b+.84);
  });
}
