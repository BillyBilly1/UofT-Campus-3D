// Preserve the outside envelope and the door leaf. These secondary
// vestibules and blind positions are inferred, as are the desk fittings.
import { B, v, panel, rod, quad, glazing, cream, lamp, iron, oak, bronze, lead, navy, white, zinc, moss, bark } from './parts.js';

function mail(a, b, y, rows) {
  const count=Math.max(2,Math.floor((b-a)/.245)), dx=(b-a)/count;
  B(a,y,.263,b,y+.172,.852+rows*.186,oak);
  for(let i=0;i<count;i++)for(let j=0;j<rows;j++){
    const u=a+i*dx, z=.781+j*.186;
    B(u+.011,y-.027,z,u+dx-.009,y,z+.172,zinc);
    panel(u+.029,u+dx-.041,y-.031,z+.105,z+.131,iron);
    B(u+dx-.051,y-.046,z+.038,u+dx-.024,y-.025,z+.071,bronze);
  }
}
function bench(l,r,y,seat) {
  B(l,y,.504,r,y+.44,.58,oak);
  for(const x of [l+.112,r-.112]) B(x-.022,y+.087,.196,x+.022,y+.372,.528,iron);
  for(const s of [l,(l+r)*.5]) {
    B(s+.012,y,.578,s+(r-l)*.5-.01,y+.423,.664,seat);
    B(s+.012,y+.387,.648,s+(r-l)*.5-.01,y+.462,1.091,seat);
  }
}
export function vestibule(a,b,top,style) {
  const x=(a+b)/2, width=b-a;
  if(width<2.47)return;
  const arrival = style==='podium'||style==='wigwamen';
  const y = arrival ? 1.916 : 2.757;
  const frame=style==='kendal'?bronze:iron;
  const half=Math.min(.993,width*.238), z=Math.min(top-.19,2.561);
  if(arrival) {
    // Split reception, rather than a solid desk across the doors.
    for(const s of [-1,1]) {
      const u=x+s*half;
      B(u-.031,y-.081,.21,u+.031,y+.13,z,frame);
      B(u-.037,y-.09,.183,u+.037,y+.13,.361,zinc);
      panel(Math.min(x,u),Math.max(x,u),y+.031,.198,z,glazing(-7));
      for(const h of [.263,.976,z-.078])
        B(Math.min(x,u),y-.053,h,Math.max(x,u),y+.089,h+.055,frame);
      const k=x+s*.109;
      rod(v(k,y-.153,.93),v(k,y-.153,1.583),.017,zinc,7);
      for(const h of [1.013,1.536])rod(v(k,y-.154,h),v(k,y+.028,h),.018,zinc,5);
    }
    B(x-.032,y-.033,.221,x+.032,y+.085,z,frame);
  }
  B(x-half-.11,y-.119,z,x+half+.11,y+.189,z+.084,frame);
  B(x-half+.06,y-.128,z-.018,x+half-.06,y+.061,z,lamp);
  B(x-half,.584,.186,x+half,y-.079,.204,style==='terrace'?navy:bark);
  // Wall returns, bronze edging and kick plates on a second bank.
  for(const s of [-1,1]){
    const u=x+s*.535;
    B(u-.513,3.524,.2,u+.513,3.681,z,lead);
    panel(u-.458,u+.458,3.514,.28,z-.069,arrival?navy:oak);
    B(u-.413,3.497,.301,u+.413,3.527,.433,zinc);
    B(u-s*.31-.019,3.442,.869,u-s*.31+.019,3.514,1.277,bronze);
  }
  B(x-1.047,3.459,z,x+1.047,3.678,z+.092,iron);
  B(x-.201,3.447,z+.016,x+.201,3.455,z+.078,lamp);
  const l=x-half-.117, r=x+half+.117;
  if(l-a>.54)mail(a+.119,l,arrival?2.177:2.934,style==='terrace'?3:5);
  if(b-r>.68){
    if(arrival){
      B(r,1.713,.194,b-.125,2.411,1.042,oak);
      B(r-.046,1.658,1.034,b-.097,2.437,1.139,cream);
      const u=(r+b)*.5;
      B(u-.098,1.86,1.132,u+.094,2.011,1.31,zinc);
      B(u-.224,1.842,1.267,u+.212,1.943,1.54,iron);
      panel(u-.194,u+.189,1.838,1.29,1.513,navy);
    }else bench(r,b-.09,2.823,style==='kendal'?bark:navy);
  }
  for(const u of [x-half*.646,x+half*.646])
    B(u-.069,.489,top-.105,u+.069,y-.146,top-.063,lamp);
}
export function lowRoom(a,b,z,t,d,style,j,edge) {
  if(b-a<.85||t-z<.889)return;
  const x=(a+b)*.5, width=b-a, y=d-.099;
  const office=style==='podium', tall=style==='kendal';
  const trim=office?zinc:tall?oak:lead;
  const side=j%2?1:-1;
  const u=x+side*width*.187;
  B(u-.039,.29,z,u+.039,y,t,trim);
  B(a+.028,y-.01,z,b-.028,y+.04,z+.182,trim);
  const shade=office?.145+(j%4)*.05:style==='terrace'?.177+(j%3)*.149:.08+(j%4)*.125;
  const low=t-(t-z)*shade;
  const left=side<0?a:u+.044, right=side<0?u-.044:b;
  const rest=side<0?u+.052:a, end=side<0?b:u-.053;
  // Angled slats catch light in profile, with depth behind the outside sash.
  for(let h=t-.043;h>low+.041;h-=.087)
    quad(v(left,.39,h-.066),v(right,.39,h-.066),v(right,.453,h+.01),v(left,.453,h+.01),cream);
  B(left,.381,low,right,.446,low+.034,trim);
  if(tall&&d>1.237&&width>1.298&&[6,7,17,20].includes(edge)){
    const q=rest+.04,s=end-.04;
    if(edge===20||j===1){
      B(q,.797,z,s,y,z+.104,lead);
      B(q,.847,z+.1,s,y,z+.382,oak);
      for(let i=0;i<4;i++){
        const u=q+(s-q)*i/4;
        B(u+.01,.828,z+.146,u+(s-q)*.25-.01,.849,z+.341,i===2?white:zinc);
      }
      B(q,.781,z+.379,s,y,z+.433,white);
      B(q+.05,.898,z+.433,q+.246,1.061,z+.651,bark);
    }else{
      B(q,y-.189,z,s,y,t,oak);
      for(const h of [.204,.524,.849])if(t-z>h+.17)B(q,y-.409,z+h,s,y-.184,z+h+.041,white);
      for(let k=0;k<4;k++)B(q+.039+k*.091,y-.377,z+.245,q+.114+k*.091,y-.19,z+.467-.023*(k%3),k===2?navy:moss);
    }
    return;
  }
  if(office){
    B(rest+.058,.692,z+.266,end-.068,y-.141,z+.323,oak);
    for(const q of [rest+.09,end-.1])B(q-.025,.81,z,q+.025,1.124,z+.268,iron);
    if(j===3||j===7) mail(rest+.133,end-.127,y-.186,3);
    else {
      const q=rest+(end-rest)*(j%3===0?.363:.602);
      B(q-.079,.953,z+.313,q+.079,1.065,z+.514,zinc);
      B(q-.263,.902,z+.48,q+.263,.981,z+.797,iron);
      panel(q-.233,q+.232,.891,z+.498,z+.779,navy);
      for(let k=0;k<3;k++)B(q-.118,1.144,z+.331+.04*k,q+.224,1.363,z+.368+.04*k,k===1?bark:white);
      B(rest+.113,.721,t-.128,end-.148,.836,t-.087,lamp);
    }
  } else {
    const book=style==='wigwamen' || (j%3===1);
    if(book){
      const q=(rest+end)*.5;
      B(q-.34,.561,z+.016,q+.34,y,z+.103,oak);
      for(let k=0;k<6;k++){
        const pos=q-.318+k*.104;
        B(pos,.591+.021*(k%3),z+.101,pos+.096,y-.012,z+.329+.061*((j+k)%4),[bark,moss,navy,cream][(k+j)%4]);
      }
      B(q-.34,.557,z+.601,q+.34,y,z+.639,oak);
    }else{
      const q=(rest+end)*.5;
      B(rest+.014,.582,z+.027,end-.014,y,z+.21,oak);
      B(rest+.127,y-.164,z+.201,end-.127,y,z+.472,style==='kendal'?navy:bark);
      rod(v(q,.719,z+.208),v(q,.719,z+.585),.013,bronze,5);
      rod(v(q,.719,z+.577),v(q,.719,z+.804),.151,cream,8,.094);
    }
  }
}
