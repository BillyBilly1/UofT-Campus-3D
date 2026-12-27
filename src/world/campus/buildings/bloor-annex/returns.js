// End units on the north side have a west return running from the
// lane back to Bloor. On the south side the west return runs the
// other way. These panels replace the corresponding rectangle.
import { B,X,Y,Z,v,place,rod,panel,quad,glazing,lead,zinc,cream,brass,ash,oak,opening,curtain,emitter } from '../bloor/detail.js';
import { mat,title,ink,white,lit,roundel,wine,cafe,shopfront } from './counter.js';
import { Wall } from '../design.js';
const pearl=mat(0xdfd8c4,.0214),copper=mat(0x6f6049,.43),jade=mat(0x154336,.0219),navy=mat(0x263042,.0219);
export function service(a,b,m,entry,sign){
  panel(a,b,.001,.137,3.826,m);
  B(a,-.096,.174,b,.093,.493,ash);
  if(b-a<2.4)return;
  const c=a+1.34;
  B(c-.687,-.106,.139,c+.687,.022,2.675,lead);
  B(c-.589,-.153,.177,c+.589,-.095,2.573,entry?navy:ink);
  B(c-.434,-.173,1.443,c+.434,-.141,2.356,mat(0x525454,.3));
  panel(c-.399,c+.392,-.182,1.5,2.298,glazing(-7));
  B(c+.372,-.211,.967,c+.538,-.143,1.029,brass);
  B(c-.802,-.478,2.701,c+.802,.183,2.815,zinc);
  B(c-.224,-.317,2.664,c+.223,-.162,2.723,lit);
  if(sign)title(sign,c,-.207,2.472,.496,.108,white);
  if(b-a<4.6)return;
  const x=b-1.13;
  B(x-.697,-.179,1.362,x+.696,.041,2.224,lead);
  for(let i=0;i<8;i++)B(x-.661,-.216,1.429+i*.095,x+.66,-.16,1.457+i*.095,zinc);
  if(b-a>5.8){
    B(c+1.17,-.242,.724,c+1.691,.02,1.49,ash);
    roundel(c+1.43,-.257,1.18,.139,lead);
    rod(v(c+1.394,-.135,.14),v(c+1.394,-.135,3.671),.041,zinc,6);
  }
}
import { typeLine as cafeText } from './shop-type.js';
const brick440=mat(0x97553d,.0215),cedar440=mat(0x704431,.0218),satin440=mat(0x29483d,.0218);
function mosaic440(x,y,z,r){
  // Circular ceramic field and an original arrangement of irregular colour chips.
  const tile=[0x9bc7bd,0xb4caaa,0xedcbd1,0xc7e7df,0x90b6c6,0xe4dbba].map(c=>mat(c,.35));
  roundel(x,y,z,r,pearl,36);
  for(let j=0;j<3;j++){
    const n=[7,13,21][j];
    const p=(i,t)=>v(x+r*t*Math.cos((i+j*.339)*Math.PI*2/n),y-.009,z+r*t*Math.sin((i+j*.339)*Math.PI*2/n));
    for(let i=0;i<n;i++){
      const a=[.051,.349,.682][j],b=[.324,.648,.951][j];
      quad(p(i,a),p(i,b),p(i+.923,b),p(i+.923,a),tile[(i*3+j+i%5)%tile.length]);
    }
  }
  for(const sign of [-1,1]){
    const q=(u,t)=>v(x+sign*r*u,y-.026,z+t*r);
    rod(q(.689,-.57),q(.406,.68),r*.071,white,6);
    rod(q(.406,.68),q(0,-.391),r*.079,white,6);
  }
  cafeText('mosaic',x,y-.039,z-r*1.634,r*2.978,r*.593,white,1,.041);
  cafeText('yoga  toronto',x,y-.039,z-r*2.221,r*2.986,r*.286,white,1,.036);
}
function west440(d){
  const c=d-1.272;
  mosaic440(c,-.099,5.887,.542);
  // A recessed joint between each projecting header at the corner.
  for(let j=0;j<24;j++){
    const z=3.882+j*.248,len=j%3===1?.521:.322;
    B(d-len,-.083,z,d+.023,.059,z+.226,brick440);
    B(d-len,-.078,z+.226,d,.013,z+.24,copper);
    B(d-len+.018,-.094,z+.112,d+.017,-.082,z+.118,copper);
  }
  B(8.667,-.127,9.666,d,-.014,9.79,lead);
  for(let x=8.746;x<d-.161;x+=.226)B(x,-.131,9.511,x+.12,.026,9.669,brick440);
  // Existing side window openings use these masonry weights.
  const bands=[1.22,.98,.98,.98,1.22,.57,.98,1.22,1.22,.57];
  const pitch=d/bands.reduce((u,v)=>u+v,0);
  let l=0;
  for(const f of bands){
    const len=f*pitch,x=l+len/2;
    l+=len;
    if(f<.8)continue;
    const span=len*(f>1?.762:.571),a=x-span/2,b=x+span/2;
    for(const z of [3.83,6.88]){
      B(a-.074,-.121,z+2.626,b+.074,.028,z+2.826,pearl);
      B(a-.096,-.155,z+.415,b+.096,.003,z+.516,baseStone);
      for(const u of [a+.054,x,b-.054])B(u-.024,-.032,z+.578,u+.024,.115,z+2.608,cream);
      B(a,-.033,z+1.684,b,.103,z+1.732,cream);
      for(const u of [a-.061,b+.013])for(let i=0;i<8;i++)
        B(u,-.032,z+.628+i*.237,u+.051,.011,z+.731+i*.237,brick440);
    }
  }
}
function terrace440(d){
  // Looking south along the west return, local +Y points east. Rotate
  // ninety degrees so the two gate leaves and banner face Bloor (-world Y).
  const end=d-4.18,w=3.063;
  const pine=mat(0x174536,.0218),rail=mat(0x23272a,.44),green=mat(0x246048,.0218),
    nut=mat(0x96704a,.0218),cloth=mat(0x3d322b,.35);
  place(v(end,-w),Y,()=>{
    const posts=[.111,1.153,w-.132];
    for(const x of posts){
      B(x-.096,-.091,.167,x+.096,.114,2.659,cedar440);
      B(x-.115,-.119,.176,x+.115,.125,.244,rail);
      B(x-.109,-.109,.242,x+.109,.118,.357,lead);
      B(x-.096,-.145,2.174,x+.096,-.087,2.665,rail);
      B(Math.max(.01,x-.289),-.147,2.469,Math.min(w-.01,x+.289),-.103,2.652,rail);
      for(const z of [2.229,2.391,2.526,2.608])roundel(x,-.154,z,.019,zinc,8);
    }
    B(.012,-.097,2.481,w,.151,2.661,cedar440);
    B(.014,-.062,2.347,w,.098,2.469,nut);
    for(const [j,[l,r]]of [[.208,1.062],[1.251,2.041],[2.053,w-.224]].entries()){
      B(l,.042,.195,r,.127,1.111,pine);
      B(l,.042,2.043,r,.127,2.352,pine);
      for(const x of [l,r-.073])B(x,.042,1.087,x+.073,.127,2.066,pine);
      panel(l+.072,r-.071,.083,1.104,2.044,glazing(-7));
      for(const z of [1.124,2.034])B(l+.029,.017,z-.022,r-.031,.079,z+.015,green);
      if(j){
        const x=j===1?r-.037:l+.037;
        for(const z of [.347,1.162,2.146])B(x-.018,-.017,z,x+.026,.071,z+.086,rail);
        B(l+.082,.022,1.833,r-.081,.076,1.866,rail);
        for(let i=1;i<3;i++)B(l+i*(r-l)/3-.013,.028,1.113,l+i*(r-l)/3+.012,.082,2.043,rail);
      }
    }
    // Bolted rail, taut fabric attached with four metal eyes.
    for(const x of [1.228,2.041,2.869]){
      B(x-.046,-.541,.175,x+.048,-.404,.227,rail);
      B(x-.014,-.483,.217,x+.014,-.459,1.214,rail);
    }
    for(let i=0;i<15;i++){
      const x=1.24+i*.115;
      B(x-.008,-.478,.281,x+.008,-.461,1.179,rail);
    }
    for(const z of [.257,1.191])B(1.202,-.495,z,2.901,-.448,z+.027,rail);
    B(1.279,-.522,.387,2.763,-.473,1.114,cloth);
    for(const x of [1.279,2.586])panel(x,x+.177,-.525,.387,1.114,white);
    for(const x of [1.301,2.741])for(const z of [.409,1.091])roundel(x,-.531,z,.011,rail,7);
    cafeText('TRUE THEORY',2.025,-.536,.886,.961,.109,white,1,.009);
    cafeText('SIMPLY THE BEST',2.025,-.537,.665,.674,.059,white,0,.009);
    roundel(2.364,-.534,.487,.174,brass,15,.378);
    for(let i=0;i<4;i++)rod(v(2.274+i*.054,-.539,.451),v(2.313+i*.054,-.539,.541),.005,cloth,4);
    B(.01,.113,.149,w,16.36,.181,ash);
    for(let j=0;j<5;j++){
      const x=.29+.536*j;
      B(x-.034,.066,2.617,x+.035,16.329,2.742,cedar440);
    }
    const roof=[v(-.072,-.107,2.738),v(1.847,-.107,2.874),v(w,-.107,3.258)];
    for(let j=0;j<2;j++){
      const a=roof[j],b=roof[j+1],e=Y.scale(16.491);
      quad(a,b,b.add(e),a.add(e),satin440);
      quad(b,a,a.add(e),b.add(e),dark);
      quad(v(a.x,a.y,2.657),v(b.x,b.y,2.657),b,a,lead);
      for(let i=0;i<15;i++){
        const t=Y.scale(i*1.162);
        rod(a.add(t),b.add(t),.017,lead,5);
      }
    }
    B(-.087,-.118,2.666,.127,16.373,2.772,satin440);
    B(w-.162,-.157,3.192,w+.026,16.331,3.286,lead);
  });
}
function vict(d,m){
  const f=new Wall(0,1);
  service(0,8.87,m,false,'440');
  const end=d-4.18;
  panel(8.87,end,0,.176,3.838,m);
  for(let i=0;i<6;i++){
    const a=8.87+i*(end-8.87)/6,b=8.87+(i+1)*(end-8.87)/6;
    B(a,-3.111,.167,a+.159,-2.938,2.751,cedar440);
    B(a,-3.126,.174,a+.178,-2.903,.294,lead);
    B(a,-3.141,2.314,a+.157,-3.068,2.707,ink);
    for(const t of [2.367,2.531,2.618])roundel(a+.079,-3.152,t,.018,zinc,7);
    B(a+.158,-3.073,.169,b,-2.992,.964,jade);
    B(a+.158,-3.077,2.299,b,-2.973,2.678,jade);
    for(const u of [a+.164,b-.104])B(u,-3.077,.954,u+.083,-2.973,2.336,jade);
    f.glass(a+.214,b-.069,-2.993,.972,2.324,i%2?2:1,.043,0x1d433e);
    for(const z of [.957,2.318])B(a+.159,-3.103,z,b,-2.939,z+.043,jade);
    for(const z of [.278,.837])B(a+.174,-3.097,z,b-.023,-3.056,z+.049,satin440);
    for(let j=0;j<4;j++){
      const x=a+.214+j*.592;
      B(x,-3.091,.293,x+.034,-3.062,.858,satin440);
    }
    B(a+.167,-.227,.232,b-.052,.003,.92,cedar440);
    panel(a+.284,b-.156,-.036,1.008,2.497,i%2?navy:copper);
    for(const z of [1.083,1.432,1.856,2.297])B(a+.249,-.208,z,b-.104,-.039,z+.056,oak);
    for(let k=0;k<9;k++){
      const x=a+.353+k*.225;
      rod(v(x,-.112,1.488),v(x,-.112,1.72),.051,[jade,brass,wine][k%3],6,.042);
      rod(v(x,-.112,1.72),v(x,-.112,1.811),.019,lead,5);
    }
    cafe((a+b)/2,-1.589,.18,true);
    rod(v((a+b)/2,-1.557,2.353),v((a+b)/2,-1.557,2.677),.009,ink,5);
    rod(v((a+b)/2,-1.557,2.282),v((a+b)/2,-1.557,2.41),.144,brass,9,.059);
    B((a+b)/2-.079,-1.628,2.266,(a+b)/2+.079,-1.478,2.284,lit);
  }
  B(8.878,-3.054,.192,8.981,.093,.977,jade);
  B(8.875,-3.041,.967,8.97,.02,2.665,glazing(-7));
  for(const y of [-2.89,-1.543,-.177])B(8.824,y,.171,8.994,y+.11,2.718,cedar440);
  terrace440(d);
  west440(d);
  // One narrow side entrance and the return window share the front bar.
  // Stop the fascia at the stone pier where the patio enclosure begins.
  f.doors(end+.773,.152,.182,1.071,2.52,0x242127,1);
  B(end+.189,-.079,2.694,end+1.385,.222,3.526,dark);
  B(d-2.464,-.076,.175,d-.358,.192,.48,baseStone);
  f.glass(d-2.464,d-.358,.064,.48,2.996,2,.07,0x393133);
  for(const x of [end+.073,d-2.644,d-.184])rosePier(x-.186,x+.186);
  B(end-.072,-.204,2.97,d-.043,.164,3.828,rose);
  B(d-2.61,-.306,2.964,d+.292,.33,3.847,dark);
  B(end-.134,-.365,3.776,d+.354,.33,3.859,lead);
  victoryLettering(d-1.159,-.347);
  B(end-2.12,-1.317,.185,end-1.05,-.67,.803,oak);
  for(let i=0;i<7;i++)rod(v(end-2+i*.139,-1,.77),v(end-2.3+i*.241,-.89,1.217+(i%3)*.118),.102,jade,6,.035);
}
export function cafeWindow(a,b,shade,label){
  const f=new Wall(0,1);
  B(a,-.12,.137,b,.31,.667,shade);
  f.glass(a+.057,b-.057,.049,.672,2.968,Math.max(2,Math.round((b-a)/1.75)),.074,0x393336);
  B(a,-.111,2.966,b,.49,3.842,shade);
  for(const x of [a,b])B(x-.075,-.132,.167,x+.074,.33,3.866,shade);
  title(label,(a+b)/2,-.126,3.359,Math.min((b-a)*.773,label.length*.394),.356,shade===white?lead:lit);
  panel(a,b,1.124,.546,3.097,mat(0x836454,.37917));
  B(a,.074,.717,b,.964,.789,oak);
  for(let x=a+.39;x<b-.35;x+=.617){
    B(x-.19,.259,.79,x+.19,.559,.891,cream);
    rod(v(x,.42,.893),v(x,.42,1.023),.113,mat(0xd4944e),8,.083);
  }
}
export function returnGround(d,no,turn,m){
  if(turn<0&&no===440){vict(d,m);return true}
  if(turn===1&&no===509){
    cafeWindow(.056,8.37,navy,'MEZCALERO');
    service(8.37,17.951,m,true,'509');
    shopfront(18.016,d-.019,{name:'WILDHEARTS CAFE',kind:'coffee',colour:0x42604c,accent:0xffefe2,door:.274,detail:'awning'},509,3.839);
    return true;
  }
  if(turn===1&&no===481){
    curtain(.046,10.517,.074,.174,3.844,5,1,[3],1.56);
    B(.015,-.211,2.849,10.601,.332,3.814,wine);
    title('VALUE VILLAGE BOUTIQUE',5.19,-.236,3.327,8.66,.39,lit);
    service(10.617,d,m,true,'481');
    return true;
  }
  if(no===398&&turn<0){
    service(0,6.41,m,true,'398');
    curtain(6.41,d,0,.179,3.822,5,1,[1],1.034);
    for(let i=0;i<4;i++)B(6.44+i*2.816,-.192,.16,6.598+i*2.816,.37,3.853,pearl);
    return true;
  }
  return false;
}

// 440 at Howland. Keep the recessed pub door separate from the narrower
// stair to the studio. Rose piers and their battered bases continue round
// the corner, beneath the projecting wooden window boxes upstairs.
const rose=mat(0xac806e,.0212),baseStone=mat(0xc8a899,.0212),dark=mat(0x282932,.41);
function rosePier(a,b) {
  B(a,-.092,.168,b,.56,3.768,rose);
  B(a-.019,-.123,.164,b+.024,.601,.766,baseStone);
  for(const h of [.754,1.476,2.189,2.931])B(a,-.097,h,b,.42,h+.014,copper);
}
function victoryLettering(a,y){
  B(a-.788,y-.065,3.251,a+.788,y,3.599,dark);
  for(let i=0;i<4;i++){
    const w=.642-i*.121;
    B(a-w,y-.078,3.218-i*.049,a+w,y,3.255-i*.049,copper);
  }
  roundel(a,y-.081,3.412,.364,lead,24);
  roundel(a,y-.084,3.412,.349,dark,24);
  for(let i=0;i<18;i++)roundel(a+.313*Math.sin(i*Math.PI/9),y-.09,3.412+.313*Math.cos(i*Math.PI/9),.009,brass,6);
  cafeText('VICTORY',a,y-.134,3.463,1.426,.226,brass,3,.057,copper);
  cafeText('CAFE',a,y-.122,3.214,.494,.103,brass,3,.039);
  for(const u of [-.8,.8])rod(v(a+u,y-.052,3.388),v(a+u,y-.098,3.388),.043,brass,7);
}
export function victoryShop(w){
  const facade=new Wall(0,1);
  for(const [a,b]of [[.01,.386],[1.97,2.411],[4.998,5.333],[w-.31,w]])rosePier(a,b);
  B(.29,-.029,.065,5.187,6.212,.182,oak);
  B(.046,.136,2.98,5.282,6.211,3.108,cream);
  B(5.097,.476,.175,5.26,6.29,3.047,navy);
  B(.046,6.19,.18,5.12,6.27,3.07,navy);
  for(const [a,b]of [[.386,1.97],[5.333,w-.31]]){
    const c=(a+b)*.5;
    B(a,-.121,.154,b,1.266,.209,baseStone);
    B(a,.03,2.703,b,1.199,3.065,dark);
    for(const x of [a,b])B(x-.047,.091,.191,x+.038,1.196,2.78,dark);
    const entry=a>5;
    const depth=entry?1.09:.81;
    facade.doors(c,depth,.209,entry?b-a-.09:(b-a-.096)*.5,2.46,0x242127,entry?1:2);
    B(a+.078,depth-.067,2.518,b-.078,depth+.048,2.72,navy);
    if(entry){
      title('440',c,depth-.093,2.611,.348,.109,lit);
      for(let i=0;i<6;i++)B(a,1.28+i*.307,.18,b,1.594+i*.307,.342+i*.175,oak);
      B(a,3.102,.2,b,3.151,3.609,copper);
      B(a,-.129,2.974,b,.253,3.827,baseStone);
    } else {
      B(a+.352,.279,2.662,b-.352,.469,2.695,lit);
      B(a+.185,-.145,.19,b-.185,.613,.218,ink);
    }
  }
  B(2.406,-.117,.17,5.019,.331,.593,baseStone);
  facade.glass(2.401,5.014,.093,.59,2.998,3,.077,0x332f30);
  for(const z of [.632,2.491,2.937])B(2.396,-.019,z,5.011,.167,z+.074,dark);
  B(.029,-.292,2.968,5.223,.211,3.824,dark);
  B(-.372,-.372,3.758,w,.222,3.846,lead);
  B(-.411,-.407,3.833,w,.321,3.903,dark);
  victoryLettering(1.178,-.307);
  cafeText('PUB & CO.',3.594,-.371,3.393,1.974,.252,brass,3,.081,copper);
  for(const x of [.86,2.75,4.56]){
    rod(v(x,-.173,3.961),v(x,-.567,3.92),.019,zinc,5);
    rod(v(x,-.567,3.821),v(x,-.567,3.955),.096,lead,8,.041);
    B(x-.058,-.609,3.798,x+.058,-.51,3.827,lit);
  }
  for(const y of [1.623,3.393])cafe(3.66,y,.182);
  B(.36,4.74,.183,4.937,5.434,1.193,copper);
  B(.275,4.632,1.161,4.998,5.551,1.257,oak);
  for(let i=0;i<12;i++){
    const x=1.041+.264*i;
    rod(v(x,4.971,1.246),v(x,4.971,1.67),.036,brass,6);
    rod(v(x,4.971,1.609),v(x,4.971,1.816),.059,i%3?ink:cream,7);
  }
  emitter(v(3.745,1.807,2.494),5,12,0xffbd71,2);
  for(const x of [1.6295,w-1.6295]){
    for(const z of [4.062,4.352,6.622,6.747])B(x-1.431,-.604,z,x+1.431,.04,z+.091,dark);
    for(const u of [-.701,.701])B(x+u-.034,-.481,4.428,x+u+.034,-.396,6.492,cream);
  }
  mosaic440(w-1.63,-.523,5.826,.362);
  for(const [j,line]of ['YOGA','THERAPY'].entries())cafeText(line,1.63,-.557,5.657-j*.149,j?1.192:.728,j?.102:.129,white,1,.013);
  for(let j=0;j<24;j++){
    const z=3.882+j*.248,len=j%3===1?.459:.32;
    B(-.051,-.133,z,len,.038,z+.227,brick440);
    B(-.047,-.139,z+.112,len-.005,-.126,z+.118,copper);
    B(w-.265,-.124,z,w-.006,.037,z+.225,brick440);
  }
  for(const x of [1.63,w-1.63]){
    B(x-1.157,-.493,3.926,x+1.157,-.118,4.269,dark);
    for(let j=0;j<3;j++){
      const l=x-1.02+j*.692;
      B(l,-.516,3.974,l+.638,-.492,4.202,copper);
      B(l+.027,-.525,3.997,l+.609,-.51,4.177,dark);
    }
    for(const k of [-1,1]){
      B(x+k*1.112-.066,-.554,4.331,x+k*1.112+.062,-.46,6.353,pearl);
      B(x+k*.034,-.107,7.412,x+k*.034+.032,.029,9.354,cream);
    }
  }
}
