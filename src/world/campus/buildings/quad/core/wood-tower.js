// Academic Wood Tower. Site condition of 17 May 2026, seen from the
// south on Devonshire. No glazed ballroom or architectural roof yet.
// The six-bay frames pass over the north end of the completed sports hall.
import { B, M, v, Z, quad, rod, letters, faces, rectangle, segment, mix, group, emitter, reveal } from '../../park-east/common.js';
import { iron, lead, zinc, sides, cutWall } from './joinery.js';
import { fit } from './fittings.js';
import { graphite, black, nickel, blade, silver, enamel, darkJoint, glass, vision,
  active, cool, ivory, track, stone, floor, grip, ash, rubber, boxSection, shade } from './sport.js';
const lumber=new M(0xc09873,.0218), endgrain=new M(0xb9885a,.0218),
  edge=new M(0xd1b592,.0218), fir=new M(0xb7855a,.0218),
  deck=new M(0xae8864,.0218), shutter=new M(0x393a3c,.39),
  shroud=new M(0x303134,.25), liner=new M(0x4e4f51,.32),
  guard=new M(0xe4a92a,.29), safety=new M(0xdb5c32,.28),
  wrap=new M(0xc34332,.27), fold=new M(0xa33928,.27), red=new M(0xb63637,.4),
  warm=new M(0xffc987,1.34), cold=new M(0xe2efec,1.4), metal=new M(0x6d777a,.42),
  slab=new M(0x95918a,.0214),cement=new M(0xb1ab9e,.0214),limestone=new M(0xc0b49e,.0216);
const xAxis=[538.618,543.854,549.118,554.432,559.703,564.987,570.258],
  yAxis=[553.861,558.671,563.41,568.362,573.218,578.042],
  levels=[20.747,25.204,29.664,34.121,38.587,43.061,47.527,51.991,56.431,61.183,65.986];
function pedestal(fine){
  B(-.269,-.269,-.208,.269,.269,.232,metal);
  if(!fine)return;
  for(const i of sides){
    B(-.277,.241*i-.037,-.142,.273,.241*i+.036,.432,lead);
    B(.241*i-.038,-.271,-.138,.241*i+.036,.271,.331,nickel);
    for(const j of sides)rod(v(.169*j,.254*i,.169),v(.169*j,.299*i,.169),.039,zinc,6);
  }
  B(-.312,-.311,-.189,.312,.312,-.102,zinc);
}
function glulam(fine){
  B(-.237,-.226,4.016,.239,.223,4.221,metal);
  if(!fine)return;
  for(const s of sides){
    for(const u of [-.119,.001,.119]){
      B(u-.003,.221*s-.004,.206,u+.004,.221*s+.004,4.291,fir);
      B(.233*s-.003,u-.003,.208,.233*s+.005,u+.004,4.287,endgrain);
    }
    B(-.241,.224*s-.011,4.029,.243,.224*s+.012,4.237,metal);
    for(const i of sides)rod(v(i*.159,.228*s,4.109),v(i*.159,.257*s,4.109),.028,lead,6);
  }
}
// Square brackets join the chevrons to the exposed top and bottom
// beams. Keep the fasteners inside the timber section on approach.
function brace(a,b,w=.462){
  const t=b.sub(a).unit();
  boxSection(a,b,w,.411,edge);
  for(const [p,sgn] of [[a,1],[b,-1]]){
    const q=p.add(t.scale(.27*sgn));
    boxSection(p,q,w+.044,.443,metal);
    const k=mix(p,q,.655);
    if(Math.abs(t.y)<.012)rod(k.add(v(0,-.255,0)),k.add(v(0,.255,0)),.052,lead,7);
    else rod(k.add(v(-.26,0,0)),k.add(v(.26,0,0)),.052,lead,7);
  }
}
// The north and south elevations have paired chevrons, meeting on
// the mid-line. Sidewall diagonal ties are contained inside the cores.
function superFrame(){
  for(const y of [553.914,578.018]) {
    for(const [a,b] of [[0,1],[1,4],[4,7],[7,10]]){
      for(const s of sides)for(let j=a;j<b;j++){
        const l=xAxis[3]+s*(b-j)/3*15.675,r=xAxis[3]+s*(b-j-1)/3*15.675;
        brace(v(l,y,levels[j]+.106),v(r,y,levels[j+1]-.183),.492);
      }
    }
  }
  for(const x of [543.863,564.996])for(let k=0;k<8;k++){
    const a=yAxis[k%2?3:1],b=yAxis[k%2?1:3];
    boxSection(v(x,a,levels[k]+.052),v(x,b,levels[k+1]-.162),.264,.299,lead);
  }
}
function joist(fine){
  B(0,-.102,-.42,5.279,.106,-.016,fir);
  if(fine){
    B(.022,-.112,-.429,5.26,.113,-.392,edge);
    for(const x of [.068,5.211]){
      B(x-.069,-.129,-.446,x+.07,.126,-.067,metal);
      rod(v(x,-.154,-.241),v(x,.156,-.241),.036,iron,6);
    }
  }
}
function floors(){
  for(const [j,z] of levels.entries()){
    const high=levels[j+1];
    const top=j===10;
    // Two real openings in each CLT floor at the lift and escape cores.
    for(const [a,b,c,d] of [[538.131,553.264,570.768,558.965],[538.131,558.965,540.084,565.461],
      [544.591,558.965,564.24,565.461],[568.752,558.965,570.768,565.461],
      [538.131,565.461,570.768,578.548]]){
      B(a,b,z-.24,c,d,z,deck);
      if(top)B(a,b,z-.008,c,d,z+.029,cement);
    }
    if(top){
      for(let i=0;i<26;i++){
        const x=538.493+1.242*i;
        const spans=x>540.084&&x<544.591||x>564.24&&x<568.752?[[553.272,558.957],[565.474,578.538]]:[[553.272,578.538]];
        for(const [a,b] of spans)B(x,a,z+.022,x+.018,b,z+.041,ash);
      }
    }
    for(const [i,x] of xAxis.entries()){
      if(high) {
        const h=(high-z)/4.419;
        for(const [k,y] of yAxis.entries()){
          if(i===1&&k===2||i===5&&k===2)continue;
          const w=i===0||i===6||k===0||k===5?1:.864;
          // The deck is visible beyond the detailed cell radius. Retain
          // its load-bearing column in the distant outline as well.
          B(x-.232*w,y-.219*w,z,x+.231*w,y+.218*w,high,lumber);
          fit(glulam,v(x,y,z),0,w,h,61);
          fit(pedestal,v(x,y,z+.131),0,1,1,56);
        }
      }
      if(i===6)continue;
      for(const y of yAxis)fit(joist,v(x,y,z-.194),0,(xAxis[i+1]-x)/5.279,1,73);
    }
    for(const x of xAxis)B(x-.146,553.494,z-.72,x+.151,578.352,z-.235,lumber);
    for(const y of [553.407,578.393]){
      B(538.186,y-.103,z-.431,570.671,y+.112,z-.036,edge);
      B(538.137,y-.13,z-.129,570.735,y+.134,z+.051,ivory);
    }
    for(const x of [538.225,570.629])B(x-.098,553.306,z-.528,x+.102,578.521,z+.027,edge);
    if(top)continue;
    // The service spine is still open, with exposed lift shafts. It is
    // not a glazed or occupied floor in this construction phase.
    for(const x of [540.084,564.238]){
      for(const u of [x-.137,x+4.593])B(u-.115,558.97,z-.06,u+.107,565.455,high,endgrain);
      B(x-.184,558.679,z-.021,x+4.647,558.971,high,deck);
      for(const [a,b] of [[-.162,.366],[1.992,2.507],[4.12,4.554]])
        B(x+a,565.459,z-.029,x+b,565.676,high,lumber);
      B(x-.125,565.461,z+2.654,x+4.587,565.682,high,edge);
      for(const s of [.498,1.891,2.629,3.997]){
        B(x+s-.071,565.512,z+.033,x+s+.067,565.711,z+2.714,lead);
      }
      for(const h of [.304,.718,1.146])B(x+.19,565.71,z+h,x+4.346,565.793,z+h+.117,guard);
    }
    if(j%2===0||j===9)for(const x of [546.157,561.673]){
      B(x-.491,555.876,high-.973,x+.486,556.219,high-.859,warm);
      emitter(v(x,556.072,high-1.442),4.941,34,0xffca85);
    }
  }
  superFrame();
}
// Eight lower levels have charcoal edge protection. The two upper ones
// on the May view are completely exposed, down to their pale beam ends.
function screens(){
  const faceA=segment([570.913,553.135],[537.957,553.135]);
  const east=segment([570.943,578.659],[570.943,553.202]);
  const west=segment([537.937,553.202],[537.937,578.659]);
  for(let i=0;i<9;i++){
    const z=levels[i];
    for(const [f,a,b] of [[faceA,0,faceA.width],[east,21.327,east.width],[west,0,5.767],[west,18.188,west.width]]){
      f.ledge(a,b,z-.626,z+1.492,-.307,.132,shutter);
      f.ledge(a,b,z-.64,z-.536,-.384,.201,lead);
      f.ledge(a,b,z+1.426,z+1.523,-.211,.17,liner);
      const n=Math.round((b-a)/2.718);
      for(let k=0;k<n;k++){
        const x=a+(b-a)*k/n;
        f.ledge(x-.012,x+.021,z-.561,z+1.467,.127,.149,shroud);
        f.ledge(x+.093,x+.159,z-.396,z-.349,.132,.161,nickel);
      }
    }
  }
  // Dark thermo-mechanical bay at the middle of the short elevations.
  for(const [f,a,b] of [[east,8.941,21.359],[west,5.751,18.191]]){
    shade(f,a,b,20.12,57.95,.135,shutter);
    for(let i=0;i<=4;i++){
      const x=a+(b-a)*i/4;
      f.ledge(x-.051,x+.061,20.087,57.942,-.37,.289,graphite);
      f.ledge(x-.032,x+.027,20.102,57.933,.282,.299,nickel);
    }
    f.panel(a,b,57.89,61.177,.048,shroud);
    f.ledge(a-.012,b+.021,57.832,57.985,-.299,.227,iron);
  }
}

// Eight foot scaffolding bays. A near prototype includes intermediate
// rungs, aluminium boards, swivel clamps and the turned-in kick strip.
function scaffold(fine){
  for(const y of [0,.912]){
    rod(v(0,y,0),v(0,y,2.158),.034,metal,6);
    rod(v(0,y,.164),v(2.507,y,.164),.026,nickel,6);
    rod(v(0,y,1.292),v(2.507,y,1.292),.024,silver,6);
    rod(v(0,y,.222),v(2.507,y,2.116),.024,nickel,6);
    if(!fine)continue;
    for(const h of [.167,.706,1.291,2.085]){
      rod(v(0,y,h-.041),v(0,y,h+.042),.056,zinc,7);
      rod(v(0,y,h),v(2.505,y,h),.016,zinc,6);
    }
  }
  rod(v(0,-.092,.153),v(0,1.186,.153),.028,metal,6);
  if(fine){
    for(let i=0;i<4;i++)B(.019,i*.228+.015,.193,2.494,i*.228+.216,.253,silver);
    B(0,.019,.251,2.471,.057,.416,nickel);
    for(const x of [.278,2.195])B(x,.039,.161,x+.067,.855,.208,lead);
  }else B(.029,.023,.141,2.473,.873,.253,silver);
}
function hoist(fine){
  for(const i of sides)for(const j of sides) {
    const x=.353*i,y=.341*j;
    B(x-.047,y-.046,0,x+.046,y+.044,1.981,red);
    B(Math.min(x,-x),y-.024,.019,Math.max(x,-x),y+.024,.085,red);
    if(i===1)rod(v(x,y,.075),v(-x,y,1.946),.033,red,5);
    if(j===1)rod(v(x,y,.075),v(x,-y,1.946),.033,red,5);
  }
  if(fine){
    B(.349,-.059,.003,.455,.06,1.982,lead);
    for(let j=0;j<12;j++)B(.448,-.045,.036+.164*j,.478,.051,.116+.164*j,nickel);
  }
}
function sheet(f,a,b,z,t,d,m){
  // Five edges model the folded overlaps, with the high corners
  // pulled onto the scaffolding. The folds follow the actual tie bars.
  const mid=(a+b)/2,p=f.at(a,z,d),q=f.at(b,z+.06,d),
    r=f.at(b,t,d-.08),s=f.at(a,t-.07,d-.068),u=f.at(mid,z+.191,d+.071),v0=f.at(mid,t-.08,d+.143);
  quad(u,p,s,v0,m);quad(q,u,v0,r,m);
  f.ledge(a-.012,b+.015,z-.057,z+.057,d-.087,d+.112,m===wrap?fold:shutter);
  for(const x of [a+.08,b-.08]){
    rod(f.at(x,z+.077,d-.137),f.at(x,z+.077,d+.097),.037,metal,6);
    rod(f.at(x,t-.177,d-.228),f.at(x,t-.177,d+.036),.04,lead,6);
  }
}
function temporary(){
  const north=segment([538.073,578.579],[570.692,578.579]);
  // North safety net. The centre ties into a pair of lift openings,
  // with the bare upper panels inboard of the edge-protection rails.
  for(let k=0;k<6;k++){
    const a=xAxis[k]-538.075,b=xAxis[k+1]-538.078;
    for(let i=0;i<9;i++){
      const l=levels[i],h=levels[i+1];
      if(k===0&&i>=6||k===4&&i===8||k===5&&i>5)continue;
      sheet(north,a,b,l-.074,h+.013,.118,(k===5&&i===5)?wrap:shroud);
      if(k===2||k===3)north.ledge(a,b,l+1.431,l+1.513,.207,.268,liner);
    }
    north.ledge(a-.046,a+.059,20.33,k===0?47.641:61.351,.012,.242,lead);
  }
  const east=segment([570.978,578.567],[570.978,553.129]);
  for(let i=0;i<9;i++){
    for(const [a,b] of [[.01,4.53],[4.534,8.957]]){
      const orange=i===8||i===7&&a>4||i===4&&a>4;
      sheet(east,a,b,levels[i]-.202,levels[i+1]+.037,.072,orange?wrap:shroud);
    }
  }
  // The western hoist terminates in the narrow rear yard. Its platforms
  // and the independent eastern construction lift stand clear of Goldring.
  for(const [x,y,j,n,s] of [[571.939,567.462,2,30,1],[536.694,573.647,2,28,-1],
    [571.996,556.816,3,9,1]]){
    for(let i=0;i<j;i++)for(let k=0;k<n;k++)fit(scaffold,v(x,y+s*2.507*i,.186+2.158*k),s*Math.PI*.5,1,1,75);
    for(const x0 of [x,x-.912*s])rod(v(x0,y+s*2.507*j,.172),v(x0,y+s*2.507*j,.19+2.158*n),.037,nickel,6);
    for(let i=0;i<n;i+=2)
      boxSection(v(x,y+.331*s,.344+2.158*i),v(x-1.713*s,y+.331*s,.344+2.158*i),.08,.08,zinc);
  }
  for(let k=0;k<34;k++)fit(hoist,v(572.381,566.542,.134+1.98*k),0,1,1,85);
  for(const [k,z] of levels.entries()){
    B(570.76,565.927,z-.217,572.847,567.092,z-.041,lead);
    B(570.809,565.627,z-.049,573.198,567.643,z+.063,silver);
    for(const y of [565.72,567.534]){
      B(570.851,y,z+.057,573.182,y+.081,z+.204,guard);
      for(const x of [570.964,573.06])B(x-.048,y,z+.204,x+.037,y+.084,z+1.13,metal);
      B(570.93,y,z+1.109,573.102,y+.078,z+1.192,guard);
    }
    if(k===10)continue;
    if(k===3||k===6||k===9){
      B(571.341,568.11,z+1.351,572.034,568.226,z+1.723,cold);
      emitter(v(572.173,568.381,z+1.433),7.681,39,0xe5f2ff);
    }
  }
  const cage=segment([573.324,566.091],[573.324,563.766]);
  cage.ledge(0,cage.width,33.872,34.234,-1.381,.029,guard);
  cage.panel(.046,cage.width-.048,34.194,36.396,-.031,graphite);
  cage.ledge(0,cage.width,36.376,36.629,-1.377,.029,guard);
  for(let k=0;k<=10;k++)cage.ledge(k*.232-.019,k*.232+.022,34.169,36.558,-.053,.013,guard);
  cage.ledge(.022,cage.width-.032,34.376,34.791,-.193,.048,guard);
  letters(cage,'POMERLEAU',1.166,34.666,1.977,.194,.059,graphite);
}
function topWorks(){
  const z=levels[10]+.03;
  for(const x of [540.076,564.204]){
    for(const u of [x,x+4.533])for(const y of [558.944,565.444]){
      B(u-.093,y-.101,z-.191,u+.109,y+.115,z+5.624,lead);
      for(const h of [.017,2.778,5.392])B(u-.194,y-.189,z+h,u+.172,y+.21,z+h+.212,metal);
    }
    for(const y of [558.948,565.431]){
      for(const h of [.153,2.918,5.482])B(x-.132,y-.119,z+h,x+4.704,y+.122,z+h+.153,lead);
      boxSection(v(x,y,z+.27),v(x+4.53,y,z+5.433),.154,.141,iron);
      boxSection(v(x+4.53,y,z+.27),v(x,y,z+5.433),.154,.141,iron);
    }
    for(const u of [x,x+4.534])for(const h of [2.837,5.466])B(u-.149,558.954,z+h,u+.147,565.503,z+h+.162,lead);
    B(x-.063,559.032,z+2.761,x+4.57,565.411,z+2.999,shutter);
    for(const s of [x-.069,x+.341])rod(v(s,565.728,z),v(s,565.728,z+3.923),.028,silver,7);
    for(let j=0;j<13;j++)rod(v(x-.077,565.735,z+.253+j*.296),v(x+.346,565.735,z+.253+j*.296),.024,nickel,6);
  }
  for(const [a,b,y] of [[545.379,551.193,575.691],[557.434,562.812,566.299],[557.919,561.622,569.013]]){
    for(let k=0;k<4;k++)B(a,y,z+k*.183,b,y+1.482,z+.167+k*.183,lumber);
    for(const x of [a+.409,b-.495]){
      B(x,y-.021,z,x+.089,y+1.511,z+.797,graphite);
    }
  }
  faces(rectangle(538.283,553.467,570.575,578.356),f=>{
    const n=Math.ceil(f.width/1.919);
    for(let j=0;j<n;j++)rod(f.at(j*f.width/n,z-.102),f.at(j*f.width/n,z+1.213),.031,nickel,6);
    for(const h of [.467,1.158])rod(f.at(0,z+h),f.at(f.width,z+h),.029,metal,6);
    f.ledge(.002,f.width-.002,z,z+.158,-.04,.038,endgrain);
  });
}

// North of the original Goldring envelope, a deep transfer frame
// carries the deck. The screen does not cover the old Munk round tower.
function base(){
  const w=segment([538.021,564.859],[538.012,578.981]);
  const n=segment([538.012,578.981],[571.327,579.045]);
  const e=segment([571.327,579.045],[571.398,564.618]);
  for(const f of [w,n,e]){
    f.ledge(0,f.width,.109,.457,-.53,.083,slab);
    f.ledge(0,f.width,7.413,7.839,-.75,.073,lead);
    f.ledge(0,f.width,7.814,7.984,-.781,.096,nickel);
    f.ledge(0,f.width,19.813,20.181,-.911,.109,iron);
    f.panel(0,f.width,.185,19.816,-3.832,slab);
    const count=f===n?6:3;
    for(let i=0;i<=count;i++){
      const x=f.width*i/count;
      f.ledge(x-.182,x+.197,.334,19.974,-.661,.039,metal);
      for(const z of [.411,7.369,15.648,19.421])f.ledge(x-.222,x+.239,z,z+.157,-.712,.101,lead);
      if(i===count)continue;
      const a=x+.206,b=x+f.width/count-.185;
      if(f===e){
        sheet(e,a,b,.362,7.546,.079,shroud);
        sheet(e,a,b,7.811,15.753,.082,wrap);
        sheet(e,a,b,15.77,19.972,.084,i===1?shroud:wrap);
      } else if(f===n){
        shade(f,a,b,.403,7.53,.036);
        shade(f,a,b,7.828,15.692,.041);
        sheet(f,a,b,15.693,19.821,.074,shroud);
      }else{
        if(i===1){
          // Service gate with a recessed pair of metal leaves at lane level.
          const m=(a+b)/2;
          f.ledge(a,b,.168,3.291,-.413,-.059,black);
          for(const [l,r] of [[a+.112,m-.024],[m+.024,b-.121]]){
            f.ledge(l,r,.202,3.163,-.113,-.018,graphite);
            f.ledge(l+.109,r-.105,.319,.559,-.042,.009,metal);
            f.ledge(l+.166,r-.194,1.787,2.673,-.03,.016,vision);
            f.ledge(l+.419,r-.41,1.274,1.332,.011,.113,nickel);
          }
          f.ledge(a-.154,b+.158,3.253,3.391,-.331,.563,iron);
          f.ledge(a+.432,b-.453,3.222,3.26,.383,.478,cool);
          shade(f,a,b,3.371,7.421,.123);
        }else shade(f,a,b,.435,7.443,.116);
        f.panel(a,b,7.879,15.747,-.291,glass);
        for(let j=1;j<4;j++)f.ledge(a+(b-a)*j/4-.039,a+(b-a)*j/4+.039,7.879,15.747,-.344,.066,graphite);
        f.ledge(a,b,11.875,11.988,-.324,.064,graphite);
        shade(f,a,b,15.673,19.852,.119);
      }
      boxSection(f.at(a,8.013,-.477),f.at(b,19.973,-.477),.364,.351,nickel);
      boxSection(f.at(b,8.016,-.477),f.at(a,19.973,-.477),.341,.365,metal);
    }
  }
  for(const z of [7.42,15.465,19.667])B(538.121,564.664,z,571.272,578.951,z+.317,slab);
  for(const x of xAxis){
    B(x-.231,553.278,20.309,x+.233,578.385,20.521,lead);
    for(const y of [555.639,562.475,569.28,577.872]){
      B(x-.234,y-.226,y<565?17.631:15.461,x+.233,y+.227,20.315,iron);
      B(x-.442,y-.396,20.123,x+.453,y+.394,20.346,metal);
    }
  }
  // Construction waterproofing turns around onto the old north lobby.
  const turn=segment([571.574,564.984],[571.617,555.997]);
  for(let i=0;i<3;i++){
    const a=turn.width*i/3,b=a+turn.width/3;
    sheet(turn,a,b,12.066,16.084,.157,wrap);
    sheet(turn,a,b,16.108,20.124,.151,i===0?fold:wrap);
  }
}
// Existing 2012 service link at the back of the Munk School. Its three
// shallow steps are present in the city solid and the orthophoto. Preserve
// the original sandstone return, copper flashings and hipped tile roof.
function munkLink(){
  const press=new M(0x7b8080,.44);
  const stacks=[
    [540.826,578.754,549.368,583.879,15.711],
    [549.366,578.796,554.396,583.897,15.502],
    [554.394,579.121,561.684,584.732,8.796],
  ];
  for(const [i,[x,y,a,b,t]] of stacks.entries()){
    const r=rectangle(x,y,a,b);
    faces(r,(f,j)=>{
      const w=f.width;
      if(j===3)return;
      if(j===2&&i===0||j===0&&i>0)return;
      const low=(j===2&&i===1)?8.774:.124;
      if(j===1||i===2&&j===2){
        const top=t-.663;
        const openings=[[.228,w-.268,low+.472,top]];
        cutWall(f,0,w,low,t-.17,openings,press);
        reveal(f,.228,w-.268,low+.472,top,{frame:lead,divisions:Math.ceil(w/1.524),plane:-.121,depth:1.431,transom:.638,blind:false});
        for(const z of [3.671,7.387,11.591])if(z<top&&z>low) {
          f.ledge(.112,w-.116,z-.161,z+.184,-.146,.12,metal);
          f.ledge(.121,w-.118,z+.122,z+.227,-.183,.184,nickel);
        }
      }else{
        f.ledge(0,w,.111,.521,-.386,.038,limestone);
        shade(f,0,w,.497,3.683,.117);
        reveal(f,.107,w-.117,3.721,7.329,{frame:lead,divisions:3,plane:-.153,depth:2.461,transom:.725,blind:false});
        for(const x of [0,w-.127])f.ledge(x,x+.134,3.66,7.418,-.301,.11,lead);
        f.ledge(0,w,7.314,7.751,-.319,.122,metal);
        shade(f,0,w,7.698,11.279,.084);
        shade(f,0,w,11.276,15.46,.081);
        for(const z of [1.039,9.741,12.559])f.ledge(0,w,z,z+.084,-.168,.123,metal);
      }
      f.ledge(0,w,t-.431,t-.035,-.236,.124,lead);
      f.ledge(-.047,w+.048,t-.071,t+.018,-.321,.178,zinc);
    });
    B(x+.031,y+.024,t-.539,a-.028,b-.021,t-.178,ash);
    B(x+.271,y+.277,t-.203,a-.285,b-.281,t-.122,floor);
  }
  B(541.691,579.518,15.567,544.745,582.653,15.883,lead);
  B(541.892,579.729,15.819,544.548,582.402,16.641,press);
  B(541.82,579.675,16.621,544.628,582.47,16.767,silver);
  for(let k=0;k<2;k++){
    const x=542.57+k*1.297,p=v(x,581.027,16.711);
    rod(p,p.add(v(0,0,.12)),.53,graphite,16);
    for(let j=-5;j<=5;j++){
      const l=Math.sqrt(.51**2-(j*.092)**2);
      B(x-.012+j*.092,581.027-l,16.823,x+.014+j*.092,581.027+l,16.878,nickel);
    }
    rod(p.add(v(0,0,.116)),p.add(v(0,0,.165)),.179,silver,10);
  }
  for(const y of [579.789,580.283]){
    boxSection(v(544.401,y,16.084),v(550.681,y,16.084),.278,.288,zinc);
    boxSection(v(550.681,y,16.084),v(550.681,y,15.331),.278,.288,zinc);
  }
  // Short, glazed throat to the rear arch on the heritage side.
  B(554.372,584.557,.125,558.69,585.111,8.721,lead);
}
export function academicTower(){
  group('学术木塔北侧基座及蒙克学院连廊 · Academic Wood Tower transfer frame and Munk link');
  base();munkLink();
  group('学术木塔木构与楼板 · Academic Wood Tower glulam frame and decks');
  floors();screens();
  group('学术木塔楼顶与脚手架 · Academic Wood Tower roof steel and construction hoists');
  temporary();topWorks();
}
