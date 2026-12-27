// Looking north from Loretto Lane. The four single-bay houses have one
// segmental head each. The late infill at 524 leaves a blind arch over a
// rectangular replacement sash. See docs/bloor-loretto.md.
import {B,v,quad,rod,panel,glazing,cream,zinc,lead,brass} from '../bloor/detail.js';
import {mat} from './counter.js';
const blue=mat(0x526a83,.0215),warm=mat(0xd2cbbb,.0215),oat=mat(0xab9b86,.0214),
  ochre=mat(0xb3a16c,.0215),ash=mat(0x695f55,.0214),white=mat(0xe0dfd8,.32),
  old=mat(0xbcb3a2,.0218),sash=mat(0x938976,.0218),stone=mat(0xbdb29d,.0214),
  wood=mat(0x594742,.0218),dust=mat(0x75685b,.37),sheet=mat(0xb5b7b2,.31),
  enamel=mat(0xedeade,.32),copper=mat(0x624b36,.4);
const fronts={
  // brick colour, frame finish, opening edges, lower sill/head, upper
  // sill, spring below the coping, rise, side-light widths.
  520:[blue,white,.936,3.669,4.248,6.341,7.084,.982,.341,.306,.282],
  522:[warm,old,1.008,3.815,4.402,6.267,7.023,1.016,.356,.291,.288],
  524:[oat,white,.980,3.776,4.594,6.294,7.126,1.085,.338,.102,.119],
  526:[ochre,enamel,1.203,3.899,4.379,6.268,7.005,1.068,.336,.224,.227]
};
const grit=[mat(0xb8a997,.0214),mat(0x968572,.0214),mat(0xc4b7a5,.0214),mat(0x857768,.0214)];
const spall=[mat(0x924d3f,.0215),mat(0xb6816a,.0215),mat(0x947461,.0215),stone];
function finish(no,w,z,h,l,r,lo,lintel,up){
  if(no===524){
    // Pebbledash wraps around the returns, unlike the painted neighbours.
    for(let j=0;j<77;j++)for(let i=0;i<49;i++){
      const x=.045+i*.098+.018*Math.sin(j*6.97+i),a=z+.029+j*.078+.018*Math.sin(i*4.64+j);
      if(x>=l-.03&&x<=r+.03&&((a>lo-.04&&a<lintel+.04)||(a>up-.04&&a<h-.66)))continue;
      if((j>9&&(i+j*3)%4===1)||x>w-.03||a>h-.035)continue;
      const g=(i+j*5+i*j)%4;
      B(x-.013,-.102-g*.001,a,x+.013+.007*g,-.087,a+.012+.004*(i%3),grit[g]);
    }
  }
  if(no===522){
    // Exposed red courses at the upper right and at the pipe straps.
    for(const [x,t,n]of [[3.69,h-.212,6],[.415,h-.279,4],[4.18,7.208,4],[.672,5.317,3],[3.942,4.445,3]]){
      for(let j=0;j<n;j++)for(let i=0;i<=n-j;i++){
        const a=x+.115*i+.053*(j%2),b=t-.068*j;
        if(a>w-.166||(a>l-.14&&a<r&&b<h-.57))continue;
        B(a,-.018-.002*(i%3),b,a+.092-.019*(j%3),.006,b+.057,spall[(i+j*j)%4]);
      }
    }
  }
}
function chambers(no,l,r,z,head,upper){
  const back=upper?mat(0x5b504c,.3792):mat(0x433e3d,.37915),d=no===524?1.43:2.23;
  B(l,.219,z-.035,r,d,z,wood);B(l,.22,head,r,d,head+.041,stone);
  for(const x of [l,r-.027])B(x,.194,z,x+.027,d,head,ash);
  panel(l,r,d,z,head,back);
  if(no===524||no===522&&!upper){
    const drop=no===524?(upper?.41:1.013):1.256;
    for(let i=0;i<drop/.067;i++){
      const t=head-.096-i*.067;
      quad(v(l+.057,.291,t),v(r-.063,.291,t),v(r-.063,.336,t+.062),v(l+.057,.336,t+.062),i%3?sheet:old);
    }
    for(const a of [l+.324,r-.352])B(a,.275,head-drop-.081,a+.009,.311,head-.051,cream);
  }else{
    const cloth=no===520?mat(0x858799,.35):mat(0x968476,.38);
    for(const sign of [-1,1])for(let i=0;i<12;i++){
      const t=sign<0?l+.031:r-.031,pitch=(r-l)*(upper?.293:sign<0?.169:.35)/12;
      const x=t-sign*i*pitch;
      quad(v(x,.37+i%2*.08,z+.02),v(x-sign*pitch,.45-i%2*.08,z+.02),
        v(x-sign*pitch,.45-i%2*.08,head-.04),v(x,.37+i%2*.08,head-.04),i%2?cloth:dust);
    }
  }
  B(l+.137,d-.502,z+.022,r-.127,d-.146,z+.112,ash);
  if(no===520&&upper)B(l+.35,d-.61,head-.42,r-.41,d-.42,head-.37,white);
}
function arch(no,l,r,spring,rise,h,m,f,y){
  const n=28;
  const arc=(q,d,t=0)=>v(l+(r-l)*q,d,spring+4*rise*q*(1-q)+t);
  const infill=no===524;
  for(let j=0;j<n;j++){
    const a=j/n,b=(j+1)/n,c=(j+.95)/n,top=h-.015;
    const p=arc(a,y),q=arc(b,y);
    quad(p,q,v(q.x,y,top),v(p.x,y,top),m);
    quad(q,p,arc(a,.178),arc(b,.178),infill?ash:m);
    // Arched brick ring, splayed outer bed and thin formed drip edge.
    const d=y-(infill?.026:.044);
    const shoe=(t,e)=>v(l+(r-l)*t+(t-.5)*.18,e,spring+4*rise*t*(1-t)+.184);
    quad(arc(a,d),arc(c,d),shoe(c,d),shoe(a,d),j%8===0&&no===522?stone:m);
    quad(shoe(a,d),shoe(c,d),shoe(c,y),shoe(a,y),m);
    quad(arc(b,d),arc(a,d),p,q,m);
    const depth=infill?.12:.084;
    // A continuous solid strip above the transom closes the centre and
    // both tapering ends even from a grazing street-level view.
    quad(v(p.x,depth,spring-.056),v(q.x,depth,spring-.056),arc(b,depth),arc(a,depth),infill?oat:glazing(-7));
    if(!infill){
      rod(arc(a,.047,-.026),arc(b,.047,-.026),.039,f,6);
      rod(arc(a,.028,-.068),arc(b,.028,-.068),.013,stone,5);
    }
  }
}
function frames(no,l,r,z,t,upper,rise,f,lRatio,rRatio){
  const u=l+(r-l)*lRatio,vv=r-(r-l)*rRatio;
  const y=no===524?.082:.158,edge=y-.116;
  const transom=no===524?z+.295:no===526?t-.337:upper?t-.235:t-.523;
  for(const [a,b] of [[l,u],[u,vv],[vv,r]]){
    panel(a,b,y,z,t,glazing(no===524?-6:-7));
    if(no!==524||a===u){
      B(a,edge+.021,transom-.036,b,y+.028,transom+.041,f);
      B(a,edge+.011,transom-.045,b,y+.012,transom-.027,no===522?sash:old);
    }
    if(no===526){
      // The outer ochre bay has gridded panes and a narrower central pair.
      const n=a===u?4:2;
      for(let i=1;i<n;i++){
        const x=a+(b-a)*i/n;
        B(x-.009,edge+.034,z,x+.009,y+.016,transom,white);
      }
      for(let j=1;j<=4;j++){
        const k=z+(transom-z)*j/5;
        B(a,edge+.042,k-.011,b,y+.012,k+.011,white);
      }
    }else if(no===524&&a===u){
      for(const x of [a+(b-a)*.333,a+(b-a)*.667])B(x-.027,edge+.013,z,x+.027,y+.01,transom,white);
    }else if(no===520&&a===u||no===522&&a!==u){
      const k=z+(t-z)*(upper?.334:.389);
      B(a,edge+.036,k,b,y+.017,k+.047,f);
    }
  }
  for(const x of [l+.03,u,vv,r-.03]){
    const q=(x-l)/(r-l),top=t+rise*4*q*(1-q);
    B(x-.036,edge,z,x+.036,y+.04,top,f);
    B(x-.024,edge-.011,z+.015,x-.006,edge+.002,top-.018,no===522?sash:cream);
  }
  B(l,edge,z,r,y+.046,z+.064,f);
  B(l,edge,t-.072,r,y+.038,t+.003,f);
  B(l-.058,edge-.124,z-.082,r+.066,.229,z+.019,no===524?cream:stone);
  B(l-.045,edge-.143,z-.067,r+.052,edge-.084,z-.041,no===522?sash:f);
  B(u+.11,edge-.021,z+.058,u+.211,edge+.022,z+.082,no===522?brass:zinc);
}
export function lorettoUpper(no,w,z,h){
  const [m,f,l,r,lo,lintel,up,margin,rise,left,right]=fronts[no];
  const spring=h-margin,y=no===524?-.094:0;
  for(const [a,b]of [[0,l],[r,w]])B(a,y,z,b,.211,h,m);
  for(const [a,b]of [[z,lo],[lintel,up]])B(l,y,a,r,.212,b,m);
  finish(no,w,z,h,l,r,lo,lintel,up);
  arch(no,l,r,spring,rise,h,m,f,y);
  frames(no,l,r,lo,lintel,false,0,f,left,right);
  frames(no,l,r,up,spring,true,no===524?0:rise,f,left,right);
  chambers(no,l,r,lo,lintel,false);
  chambers(no,l,r,up,spring+(no===524?0:rise),true);
  B(0,y-.058,h-.078,w,.231,h+.025,m);
  B(.002,y-.077,h+.019,w-.002,.247,h+.071,no===524?ash:zinc);
  const edge=no===520?.062:.039;
  for(const x of [0,w-.168]){
    B(x,y-edge,z,x+.168,.074,h+.097,m);
    B(x,y-edge-.022,h-.139,x+.168,.092,h+.057,m);
  }
  if(no===520||no===522){
    for(const t of [6.315,7.113])for(const [a,b]of [[0,l],[r,w]])
      B(a,-.048,t,b,.035,t+.052,m);
    if(no===520){
      for(let j=0;j<8;j++)B(l,-.024,lintel+j*.087,r,.078,lintel+j*.087+.081,j%3?white:sheet);
      for(const x of [l-.053,r-.026])B(x,-.039,lo,x+.083,.054,spring,white);
    }else{
      for(let j=0;j<9;j++)for(let i=0;i<13;i++){
        const x=l+.209*i+(j%2)*.041,t=lintel+.071*j;
        B(x,-.015,t,x+.179,.006,t+.056,(i+j)%5?warm:stone);
      }
    }
    const x=no===520?.114:w-.136;
    for(let i=0;i<3;i++)rod(v(x,-.129,z+i*1.99),v(x,-.129,z+(i+1)*1.99),.034,lead,8);
    for(let i=0;i<6;i++)B(x-.056,-.176,z+.58+i*.977,x+.054,.022,z+.612+i*.977,copper);
  }
}
