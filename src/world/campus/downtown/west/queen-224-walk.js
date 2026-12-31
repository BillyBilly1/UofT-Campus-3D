// Temporary-state street details on #184 280.5–304.6s, eastbound.
// Pole hardware attaches to the rods registered in the city layer.
// The public advertising column PO-00012 is absent from that layer.
import {M,B,v,X,Y,Z,place,pi,tau,rodZ,rod,quad,tri,text,beam,panel,frame,span,
  ash,zinc,alloy,onyx,black,lead,cream,snow,brass,iron,walnut,ivory} from './craft.js';
import {boards,mccaulAxis,mccaulOrigin} from './queen-224-plan.js';
import {sideGlazing,whiteMetal,ink,tin,coke,smoked} from './queen-joinery.js';
const yellow=new M(0xffd832,.0218),maroon=new M(0x922234,.0218),pink=new M(0xbd255d,.0218),
  purple=new M(0x7b2747,.0218),blue=new M(0x166ab7,.0218),wine=new M(0xbd2933,.0218),
  orange=new M(0xca6d24,.0218),green=new M(0xacc339,.0218),plum=new M(0x453657,.0218),
  gold=new M(0xd5b270,.417),tinFace=new M(0x949a9c,.43),steel=new M(0x71797b,.391),
  linen=new M(0xe6e1d5,.0218),sticker=new M(0x258548,.0218);
function poster(){
  const u=673.096,t=-1442.952,g=.215;
  rodZ(u,t,g-.011,g+.073,.169,steel,14);
  rodZ(u,t,g+.071,g+.111,.168,alloy,14,.071);
  rodZ(u,t,g+.094,.874,.064,alloy,12);
  rodZ(u,t,.814,2.179,.262,tinFace,26);
  for(const h of [.822,2.172])rodZ(u,t,h-.012,h+.011,.269,zinc,24);
  const papers=[cream,green,whiteMetal,blue,yellow,maroon,pink,linen,wine,plum];
  const sheet=(ang,z,w,h,r,m)=>{
    const at=(a,b)=>v(u+r*Math.cos(a),t+r*Math.sin(a),b);
    for(let j=0;j<5;j++){
      const a=ang+w*j/5,b=a+w/5;
      quad(at(a,z),at(b,z),at(b,z+h),at(a,z+h),m);
    }
  };
  for(let i=0;i<6;i++)for(let j=0;j<4;j++){
    const a=tau*i/6+j*.113+.015*i,z=.89+j*.284+.015*(i%2);
    const k=(j*3+i*7)%10;
    sheet(a,z,1.017,.269,.273,papers[k]);
    const words=k===0||k===1||k===4||k===7?ink:whiteMetal;
    for(let l=0;l<4;l++)sheet(a+.071,z+.169+.018*l,.73-.033*(l%4),.008,.277,words);
    sheet(a+.055,z+.018,.464,.125,.276,papers[(k+4)%10]);
    for(let l=0;l<5;l++)sheet(a+.576,z+.022+.023*l,.31,.006,.278,words);
  }
  for(const a of [.277,2.837,4.913])sheet(a,2.075,.636,.067,.277,blue);
}
function pay(){
  const x=666.419,y=-1443.729,z=.215;
  place(v(x,y),v(.008,-.999968),()=>{
    B(-.172,-.168,z,.179,.161,1.63,iron);
    B(-.201,-.197,z-.01,.195,.18,z+.037,lead);
    B(-.147,-.185,.862,.154,-.166,1.546,tinFace);
    B(-.126,-.191,1.184,.129,-.179,1.469,black);
    B(-.105,-.194,1.218,.112,-.185,1.451,smoked);
    B(-.142,-.217,1.04,.117,-.151,1.136,lead);
    B(-.107,-.224,1.073,.086,-.201,1.105,ink);
    B(-.162,-.184,1.533,.158,-.168,1.599,snow);
    text('PAY',.013,-.189,1.565,.162,.034,ink);
    for(let i=0;i<4;i++)B(-.138+i*.072,-.206,.91,-.099+i*.072,-.185,.943,i===0?sticker:cream);
    beam(v(0,-.196,1.689),v(0,.309,1.946),.408,.034,black,X);
    B(-.108,-.121,1.61,.126,.134,1.781,iron);
    rod(v(.176,-.034,1.292),v(.185,-.034,1.292),.098,sticker,15);
    B(.179,-.091,.664,.189,.081,.961,snow);B(.187,-.072,.702,.193,.062,.895,sticker);
  });
}
function boardFace(a,b,w,d,i){
  const point=[a,b],z=.215,h=i===1?1.096:1.231;
  place(v(...point),Y,()=>{
    const n=d*.5;
    for(let side of [-1,1])place(v(0,0),X.scale(side),()=>{
      const slope=(u,k,f=0)=>v(u,-w*.5*(1-k/h)-f,k+z);
      quad(slope(-n,.092),slope(n,.092),slope(n,h),slope(-n,h),i===2?ink:linen);
      for(const x of [-n,n])beam(slope(x,0),slope(x,h),.026,.025,iron,X);
      for(const t of [.073,h-.021])beam(slope(-n,t),slope(n,t),.032,.024,iron,Z);
      const strip=(x,u,y,k,m)=>{
        quad(slope(x,y,.004),slope(u,y,.004),slope(u,k,.004),slope(x,k,.004),m);
      };
      const mark=(s,t,a,b,m)=>{const r=slope(-a/2,t,.012),pitch=a/s.length;
        for(let j=0;j<s.length;j++)if(s[j]!==' ')text(s[j],r.x+(j+.5)*pitch,r.y-b*.16,z+t,pitch,b,m);
      };
      if(i===0){
        for(const [j,s]of ['GOOD','DRINKS','BETTER','PRICES'].entries())mark(s,.819-j*.154,.441,.117,ink);
        mark('WAREHOUSE',1.096,.463,.041,maroon);
      }else if(i===1){
        // The sloping face in 184 shows the word vertically on blue,
        // with remnants of a cartoon poster on either side.
        strip(-.247,.266,.228,1.044,blue);
        for(let j=0;j<9;j++){
          const x=j%2?.151:-.217,y=.236+j*.084;
          tri(slope(x,y,.008),slope(x+.113,y+.017,.008),slope(x+.086,y+.117,.008),[wine,orange,linen][j%3]);
          quad(slope(x+.012,y+.061,.01),slope(x+.103,y+.075,.01),slope(x+.129,y+.118,.01),slope(x+.062,y+.143,.01),[orange,wine,ink][j%3]);
        }
        strip(-.122,.073,.248,1.042,ink);
        for(const [j,c]of Array.from('TATTOO').entries()){
          const y=.969-.124*j,p=slope(-.022,y,.03);
          text(c,p.x,p.y,p.z,.102,.093,j%2?yellow:wine);
        }
        mark('WALK INS WELCOME',.144,.518,.034,iron);
      }else{
        mark('SKYVIEW',1.013,.451,.079,gold);
        mark('BARBERS',.923,.372,.046,gold);
        mark('10 OFF',.683,.429,.118,wine);
        mark('FIRST TIME',.529,.395,.041,gold);
        mark('UPSTAIRS',.334,.402,.046,gold);
        strip(-.121,.11,.219,.251,gold);
        tri(slope(-.186,.231,.007),slope(-.079,.161,.007),slope(-.079,.298,.007),gold);
      }
    });
    rod(v(-n-.019,0,z+h),v(n+.019,0,z+h),.018,iron,8);
  });
}
function banner(x,y,small){
  const lo=small?3.111:3.269,hi=small?5.161:5.339;
  for(let z of [lo,hi]){
    rodZ(x,y,z-.044,z+.047,.121,zinc,13);
    rod(v(x,y,z),v(x,y+1.041,z),.022,alloy,8);
    rod(v(x,y+.986,z),v(x,y+1.053,z),.029,lead,8);
  }
  for(const k of [-1,1])place(v(x+k*.013,y+.606),Y.scale(k),()=>{
    panel(-.385,.385,-.007,lo,hi,small?pink:maroon);
    panel(-.385,.385,-.013,lo,lo+.611,purple);
    const words=small?['LONG','LIVE','QUEEN','WEST']:['CHEERS','TO','QUEEN','WEST'];
    for(const [j,s] of words.entries())text(s,0,-.023,hi-.341-j*.297,
      [.549,.397,.619,.546][j],.169,whiteMetal);
    text('QUEEN ST WEST',0,-.023,hi-.091,.572,.051,snow);
    text('QUEEN STREET WEST',0,-.028,lo+.091,.634,.046,snow);
    for(let u of [-.154,.154]){
      rod(v(u,-.013,lo+.355),v(u,-.021,lo+.355),.099,whiteMetal,14);
      rod(v(u,-.02,lo+.355),v(u,-.026,lo+.355),.062,purple,12);
    }
  });
}
export function cornerWalk(){
  poster();pay();
  place(v(...mccaulOrigin),v(...mccaulAxis),()=>boards.forEach((p,i)=>boardFace(...p,i)));
  banner(687.482,-1443.516,true);
  banner(694.959,-1443.569,false);
}
