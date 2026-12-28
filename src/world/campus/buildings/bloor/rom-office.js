// 1933/37 office building. By-law 380-2003, Schedule A, and the March
// walk at 00:20–22. Warm brick over a rock-faced plinth. The south end
// of the west wall is blind except for a basement window and the camera.
// The rear service glazing is inferred from the spacing on the walk.
import { B,M,v,face,quad,rod,X,Y,Z,span,panel,glazing,lead,zinc,pair } from './detail.js';
import { faceBrick, splitFace } from '../../../../engine/materials/masonry.js';
import { fit } from '../quad/core/fittings.js';
import { boxSection } from '../quad/core/sport.js';

const field=new M(0xc3a16a,faceBrick), heads=new M(0xaa895c,faceBrick),
    honey=new M(0xd3b880,.0212), end=new M(0x937451,.0214),
    bronze=new M(0x453b32,.451), iron=new M(0x29282a,.349), light=new M(0xd5bd91,.0212),
    buff=new M(0xb69f83,splitFace), limestone=new M(0xc4b19b,.0216),
    sand=new M(0xb19881,.0212), pink=new M(0xa47c68,.0216), stone=new M(0x978574,splitFace),
    dark=new M(0x504439,.0212), graphite=new M(0x62584c,.411),
    lamp=new M(0xffe9c9,1.26), papers=new M(0xbcb198,.027),
    walnut=new M(0x7b5b41,.0218), archive=new M(0x595852,.28),
    putty=new M(0xcab99d,.0218), shade=new M(0x675f55,.28),
    bronzeGlass=glazing(-7), shadow=new M(0x252627,.28);
const officeWest=[[807.3,476.18],[807.43,460.26]];
const south=[[807.43,460.26],[828.32,460.43]];
const north=[[813.08,476.18],[807.3,476.18]];
// The upper diamonds are made up of headers laid diagonally around
// the stretcher field. Broken into actual projecting courses close by.
function diamond(fine){
  const pt=(i,k,d)=>v(Math.cos(i*Math.PI/2)*k*.622,-d,Math.sin(i*Math.PI/2)*k*.46);
  for(let i=0;i<4;i++){
    const n=fine?6:1;
    for(let j=0;j<n;j++){
      const t=(a,b)=>pt(i,a,.034).scale(1-b).add(pt(i+1,a,.034).scale(b));
      const p=t(1,j/n),q=t(1,(j+.948)/n),u=t(.818,j/n),r=t(.818,(j+.948)/n);
      quad(p,q,r,u,end);
      quad(p,p.add(Y.scale(.032)),q.add(Y.scale(.032)),q,honey);
      quad(u,r,r.add(Y.scale(.034)),u.add(Y.scale(.034)),heads);
    }
    if(fine){
      quad(pt(i,.706,.028),pt(i+1,.706,.028),pt(i+1,.632,.028),pt(i,.632,.028),honey);
      boxSection(pt(i,.21,.048),pt(i+1,.21,.048),.061,.082,honey);
    }
  }
}
function basementVent(fine){
  for(const i of pair)B(i*.61-.035,-.067,0,i*.61+.036,.018,1.936,graphite);
  const count=fine?17:9;
  for(let i=0;i<count;i++){
    const z=.055+i*1.861/count;
    const p=v(-.584,-.096,z),q=p.add(X.scale(1.168)),d=v(0,.118,.074);
    quad(p,q,q.add(d),p.add(d),graphite);
    B(-.583,-.112,z-.02,.583,-.074,z+.012,zinc);
  }
}
function fanLight(fine){
  B(-.057,-.042,-.089,.056,.072,.107,iron);
  B(-.034,-.134,-.024,.032,.034,.054,zinc);
  B(-.159,-.225,.021,.153,-.066,.13,putty);
  B(-.127,-.233,.043,.132,-.191,.103,shadow);
  if(fine)for(let j=0;j<5;j++)B(-.11+.047*j,-.242,.052,-.092+.047*j,-.232,.092,light);
}
function chamber(x,w,z,t,base,mode){
  const l=x-w/2,r=x+w/2,d=base?.327:.278,b=base?1.46:2.547;
  face(v(l,.001,z),Y.scale(b),Z.scale(t-z),end);
  face(v(r,.001,z),Z.scale(t-z),Y.scale(b),honey);
  face(v(l,.002,z),X.scale(w),Y.scale(b),stone);
  face(v(l,.001,t),Y.scale(b),X.scale(w),dark);
  if(mode==='vent'){
    panel(l,r,.232,z,t,shadow);
    B(l-.058,-.032,z-.083,r+.058,.166,z+.032,sand);
    return;
  }
  panel(l,r,d,z,t,bronzeGlass);
  panel(l,r,b,z,t,base?archive:shade);
  for(const u of [l,r]){
    B(u-.044,d-.126,z,u+.044,d+.074,t,bronze);
    B(u-.015,d-.151,z,u+.017,d-.061,t,iron);
  }
  B(l,d-.15,z,r,d+.08,z+.112,iron);
  B(l,d-.139,t-.083,r,d+.054,t,bronze);
  B(l-.093,-.116,z-.123,r+.094,d+.082,z+.045,base?stone:limestone);
  B(l-.074,-.089,z-.157,r+.079,-.018,z-.095,dark);
  const bar=base?z+.91:z+1.052;
  B(l,d-.118,bar,r,d+.051,bar+.082,bronze);
  if(base)return;
  B(l-.044,-.063,t-.024,r+.044,.146,t+.087,sand);
  B(l,d-.081,t-.618,r,d+.027,t-.569,bronze);
  B(x-.023,d-.054,t-.596,x+.023,d+.044,t,bronze);
  for(const s of pair){
    B(x+s*w*.381-.022,d-.056,z,x+s*w*.381+.021,d+.017,bar,iron);
    B(x+s*.065-.024,d-.083,bar+.091,x+s*.065+.024,d-.047,bar+.167,zinc);
  }
  if(mode==='shade'||mode==='blind'){
    const a=mode==='shade'?t-.83:z+.174;
    B(l+.041,d+.11,a,r-.041,d+.141,t-.11,putty);
    B(l+.042,d+.093,a-.046,r-.041,d+.158,a+.031,graphite);
  }
  B(l+.167,1.483,t-.187,r-.141,1.703,t-.071,lamp);
  if(mode==='store'){
    for(let i=0;i<4;i++){
      const a=z+.311+i*.548;
      B(l+.078,1.673,a,r-.097,2.276,a+.067,archive);
      for(const s of pair){
        const u=x+s*.26;
        B(u-.234,1.759,a+.067,u+.224,2.161,a+.475,walnut);
        B(u-.091,1.741,a+.202,u+.091,1.762,a+.31,papers);
      }
    }
  }else if(mode!=='blind'){
    B(l+.141,1.163,z+.114,r-.13,1.803,z+.201,walnut);
    B(l+.224,1.317,z+.206,l+.612,1.703,z+.316,papers);
    B(x+.199,1.435,z+.184,x+.291,1.542,z+.496,bronze);
    B(x-.081,1.436,z+.337,x+.538,1.534,z+.795,iron);
  }
}
function ground(w,openings){
  B(0,-.063,-.246,w,.399,1.066,dark);
  for(let k=0;k<4;k++){
    const a=-.226+k*.327;
    for(let l=k%2?-.742:0;l<w;l+=1.441){
      const left=Math.max(l,0),right=Math.min(l+1.431,w);
      if(right-left>.009)B(left,-.128-(k===0?.039:0),a,right,.008,a+.316,k===2?buff:stone);
    }
  }
  let x=0;
  for(const [u,m] of openings){
    const r=m==='vent'?.614:.643;
    panel(x,u-r,0,1.055,3.751,field);
    panel(u-r,u+r,0,1.055,1.277,field);
    panel(u-r,u+r,0,3.213,3.751,field);
    chamber(u,r*2,1.277,3.213,true,m);
    x=u+r;
  }
  panel(x,w,0,1.055,3.751,field);
  B(0,-.045,3.747,w,.291,4.241,stone);
  for(let a=0;a<w-.013;a+=1.726)B(a,-.119,3.77,Math.min(w,a+1.703),.013,4.219,buff);
  B(0,-.287,4.209,w,.369,4.406,pink);
  B(0,-.313,4.401,w,.39,4.467,sand);
  B(0,-.244,4.462,w,.213,4.596,limestone);
  B(0,-.114,4.584,w,.162,4.707,dark);
}
function brickOffice(line,basement,lights){
  const [a,b]=line,yaw=Math.atan2(b[1]-a[1],b[0]-a[0]);
  const pt=(x,d,z)=>v(a[0]+x*Math.cos(yaw)+d*Math.sin(yaw),a[1]+x*Math.sin(yaw)-d*Math.cos(yaw),z);
  span(a,b,w=>{
    ground(w,basement);
    for(const [x,m] of basement)if(m==='vent')fit(basementVent,pt(x,-.159,1.277),yaw,1,1,71);
    for(let j=0;j<4;j++){
      const z=[4.698,9.354,14.017,18.579][j],s=z+.424,t=z+(j===3?3.199:3.336);
      const hi=[9.354,14.017,18.579,22.362][j];
      let q=0;
      for(const [x,usage] of lights){
        const r=.776;
        const mode={b:'blind',a:'store',s:'shade',o:'office'}[usage[j]];
        panel(q,x-r,0,z,hi,field);panel(x-r,x+r,0,z,s,field);
        panel(x-r,x+r,0,t,hi,field);
        chamber(x,2*r,s,t,false,mode);
        if(j<3)fit(diamond,pt(x,.019,t+.76),yaw,1,1,87);
        for(let i=-6;i<=6;i++){
          const p=x+i*.124;
          B(p-.054,-.048,t+.086,p+.055,.024,t+.279,heads);
        }
        q=x+r;
      }
      panel(q,w,0,z,hi,field);
    }
    // Slim projecting brick piers at the sides of the window bays.
    for(const x of [0.219,w-.222])for(const sign of pair){
      const u=x+sign*.079;
      B(u-.046,-.094,4.672,u+.046,.013,22.481,heads);
    }
    for(const [z,d,m,h] of [[22.35,.105,honey,.268],[22.606,.054,heads,.184],[22.782,.169,buff,.252],
      [23.023,.031,field,.871],[23.889,.164,stone,.208],[24.081,.201,limestone,.186],[24.229,.11,heads,.223],
      [24.44,.144,lead,.089]])B(0,-d,z,w,.324,z+h,m);
    for(let x=.238;x<w-.156;x+=.276)B(x-.088,-.073,23.184,x+.09,.018,23.793,heads);
    if(line===officeWest){
      fit(fanLight,pt(15.193,.05,5.43),yaw,1,1,47);
      B(15.358,-.053,4.628,15.39,.006,5.437,zinc);
      B(15.202,-.058,5.367,15.392,.009,5.411,zinc);
    }
  });
}
export function officeBuilding(){
  brickOffice(officeWest,[[1.247,'vent'],[3.713,'vent'],[6.104],[8.512],[10.934],[13.32]],
    [[1.569,'baaa'],[4.013,'aosa'],[6.424,'osbo'],[8.85,'bosa'],[11.331,'ssos']]);
  brickOffice(north,[[1.549],[4.238,'vent']],[[1.618,'aoas'],[4.064,'saoa']]);
  brickOffice(south,[[1.876],[4.378],[6.882],[9.353],[11.854],[14.328],[16.758,'vent'],[19.043,'vent']],
    [[1.934,'aoos'],[4.428,'sbao'],[6.916,'oass'],[9.405,'bosa'],[11.888,'aaoo'],
      [14.376,'oosa'],[16.863,'absa'],[19.337,'bosa']]);
}

// Recessed fire stair between the offices and the narrow service roof.
// T139762 has two re-entrant corners here. Preserve the 0.9 m recess
// around the stack and the taller return on the east.
export function serviceStair(){
  for(const [x,y,u,t] of [[828.32,460.43,828.3,463.04],[828.3,463.04,829.19,463.04],
    [829.19,463.04,829.2,461.11],[834.58,466.75,833.83,466.75],[833.83,466.75,833.77,482.12]]){
    span([x,y],[u,t],w=>{
      panel(0,w,0,-.166,1.172,stone);
      panel(0,w,0,1.171,24.542,heads);
      for(const z of [4.273,8.451,13.164,17.951,22.503,24.393])B(0,-.061,z,w,.195,z+.117,sand);
    });
  }
  // Drain in the small south notch.
  rod(v(828.7,462.84,.157),v(828.7,462.84,24.739),.129,zinc,10);
  rod(v(828.7,462.84,.437),v(828.694,462.47,.168),.142,lead,9);
  for(let i=0;i<9;i++)B(828.528,462.762,.795+i*2.82,828.864,463.163,.853+i*2.82,lead);
  span([829.2,461.11],[834.62,461.15],w=>{
    // A service leaf and a transom under a folded aluminium hood.
    B(0,-.075,-.153,1.342,.482,4.451,buff);
    B(3.267,-.075,-.153,w,.482,4.451,buff);
    B(1.3,.017,3.516,3.331,.49,4.451,brickKey);
    B(1.33,-.216,-.152,3.292,.61,.208,stone);
    B(1.32,.292,.206,3.288,.418,3.531,iron);
    for(const x of [1.84,2.771]){
      B(x-.434,.234,.264,x+.426,.292,2.573,graphite);
      B(x-.367,.207,1.167,x+.367,.244,2.33,shadow);
      panel(x-.32,x+.32,.182,1.198,2.287,bronzeGlass);
      const u=x+(x<2?.251:-.262);
      rod(v(u,.146,.941),v(u,.146,1.241),.025,zinc,6);
      for(const h of [.945,1.22])rod(v(u,.146,h),v(u,.239,h),.026,zinc,6);
    }
    for(let j=0;j<7;j++)B(1.423,.151,2.713+j*.111,3.16,.247,2.763+j*.111,graphite);
    B(1.033,-1.064,3.642,3.61,.241,3.748,lead);
    B(1.019,-1.113,3.704,3.618,-.988,3.838,zinc);
    for(const u of [1.117,3.523])boxSection(v(u,-.994,3.784),v(u,-.03,4.212),.038,.046,iron);
    B(3.834,-.168,1.17,4.133,.028,1.649,lead);
    for(let i=0;i<6;i++)B(3.884,-.194,1.277+i*.044,4.083,-.162,1.293+i*.044,zinc);
    let z=4.435;
    for(const f of [5.79,10.184,14.659,19.072]){
      panel(0,w,0,z,f,field);panel(0,1.801,0,f,f+2.32,field);panel(3.219,w,0,f,f+2.32,field);
      chamber(2.51,1.418,f,f+2.32,false,'shade');
      B(1.361,-.109,f-.301,3.634,.271,f-.122,limestone);
      z=f+2.32;
    }
    panel(0,w,0,z,24.56,heads);
    B(0,-.13,22.54,w,.131,22.729,sand);
    B(0,-.127,24.399,w,.21,24.571,lead);
  });
  span([834.62,461.15],[834.58,466.75],w=>{
    ground(w,[[1.548,'vent'],[3.661]]);
    fit(basementVent,v(834.45,462.702,1.278),1.578,1,1,57);
    for(let i=0;i<4;i++){
      const z=4.681+i*4.729;
      panel(0,1.231,0,z,z+4.73,field);
      panel(3.992,w,0,z,z+4.73,field);
      panel(1.231,3.992,0,z,z+.939,field);
      panel(1.231,3.992,0,z+3.341,z+4.735,field);
      panel(1.231,3.992,.223,z+.939,z+3.341,iron);
      for(let k=0;k<18;k++){
        const h=z+1.01+k*.126;
        B(1.249,-.039,h,3.976,.156,h+.044,graphite);
      }
      B(2.557,-.069,z+.907,2.678,.204,z+3.391,zinc);
      B(1.076,-.137,z+.78,4.139,.362,z+.951,sand);
    }
    B(0,-.11,23.576,w,.237,24.586,heads);
  });
  // Link below the narrow skylights. Allow the 1937 walls to continue
  // behind the 1980s centre exactly up to the deep eastern recess.
  span([833.824,466.745],[840.06,466.77],w=>{
    panel(0,w,0,-.171,21.378,field);
    for(let i=0;i<4;i++){
      const z=1.539+i*4.506;
      B(.94,-.104,z,5.01,.01,z+2.498,iron);
      for(let j=0;j<19;j++)B(1.044,-.161,z+.105+j*.123,4.935,-.08,z+.146+j*.123,graphite);
      B(2.96,-.243,z,3.11,.014,z+2.51,zinc);
      B(.87,-.296,z-.163,5.112,.092,z+.024,buff);
    }
    B(0,-.175,21.193,w,.207,21.421,limestone);
  });
  span([840.06,466.77],[840.13,460.53],w=>{
    panel(0,w,0,-.147,30.076,sand);
    for(let k=0;k<7;k++){
      const z=1.371+k*4.16;
      B(0,-.102,z,w,.196,z+.143,dark);
      B(0,-.196,z+.151,w,.149,z+.369,limestone);
      if(k>=2){
        B(.013,-.092,z+.371,w,.068,z+2.204,iron);
        for(let j=0;j<4;j++){
          const x=j*w/4+.062;
          panel(x,x+w/4-.125,-.118,z+.573,z+2.01,bronzeGlass);
          B(x,-.101,z+.52,x+w/4-.127,-.085,z+1.968,archive);
        }
      }
    }
    B(0,-.171,29.916,w,.274,30.123,lead);
  });
}
const brickKey=new M(0xac895d,.0215);
