// 476 Yonge. Preserve the shop-specific raised logotype and Chinese
// strokes from yonge-mid/kitchens. The higher fascia projects beyond
// the ingredients counter and the black brick entry.
import { B,M,v,X,Y,Z,rod,quad,tri,place,face,panel,span,group,glazing,emitter,ash,cream,iron,lead,zinc,brass,oak } from '../../axis-north/fabric.js';
import { label,ivory,glowing,enamel,cooler,ruby,saffron } from '../../yonge-mid/finishes.js';
import { mounted } from './grenville-letters.js';
import { elevation } from './assembly.js';
import { souper,leases } from './grenville-site.js';
const black=new M(0x232427,.414),edge=new M(0x333337,.437),frame=new M(0x515258,.426);
const dark=new M(0x212023,.0231),russet=new M(0x895346,.0216),maple=new M(0xaf865d,.0218);
const salt=new M(0xccc2ae,.0216),light=new M(0xfcebc7,1.288),metal=new M(0xaaa897,.46);
const white=new M(0xd3cab9,.415),mat=new M(0x3b3835,.0217),tile=new M(0x55514c,.0216);
const honey=new M(0xc7aa68,.412),red=new M(0xa94d3a,.416),green=new M(0x60703f,.416);
const glass=glazing(-8),shield=glazing(-7),bronze=new M(0x6e614f,.451);
function shopName(w){
  const x = w * 0.494;
  mounted('SOUPER',x,-.289,4.108,4.463,.626,saffron,.154,.342,.071,bronze);
  mounted('HOT POT & TEA',x,-.274,3.369,2.073,.146,saffron,.112,.383,.019);
  label('HAVE A SOUPER DAY', x, -0.269, 3.137, 1.639, 0.103, glowing);
  for (const dir of [-1, 1]) {
    const p = (i) => v(x + dir * (0.887 + 0.931 * Math.sin(i * 0.161)), -0.264, 3.838 - 0.716 * Math.cos(i * 0.161));
    for (let k = 0; k < 10; k++) rod(p(k), p(k + 1), 0.025, saffron, 5);
    rod(p(10), v(x + dir * 2.261, -0.264, 3.862), 0.026, saffron, 5);
  }
  // Three separate raised Chinese characters on the black fascia.
  const strokes = [
    [
      [0, 5, 10, 5],
      [5, 9, 5, 5, 4, 3, 2, 1, 0, 0],
      [5, 5, 7, 2, 10, 0],
    ],
    [
      [2, 10, 0, 7],
      [1, 8, 4, 8],
      [1, 6, 4, 6],
      [0, 4, 4, 4],
      [2, 6, 2, 0, 4, 2],
      [5, 0, 5, 9, 10, 9, 10, 0, 9, 0],
      [6, 7, 9, 7],
      [6, 2, 6, 5, 9, 5, 9, 2, 6, 2],
    ],
    [
      [2, 10, 0, 7],
      [1, 8, 4, 8],
      [1, 6, 4, 6],
      [0, 4, 4, 4],
      [2, 6, 2, 0, 4, 2],
      [5, 7, 5, 9, 9, 9, 9, 7, 5, 7],
      [5, 0, 5, 5, 10, 5, 10, 0, 9, 0],
      [7, 7, 7, 4, 6, 2],
      [7, 4, 9, 2],
    ],
  ];
  for (const [i, set] of strokes.entries())
    for (const path of set) {
      const pt = (k) => v(x + (i - 1) * 0.852 + (path[k] - 5) * 0.0379, -0.281, 3.588 + 0.0381 * path[k + 1]);
      for (let j = 0; j + 3 < path.length; j += 2) rod(pt(j), pt(j + 2), 0.029, saffron, 5);
    }
}
function ingredientTray(fine){
  B(-.169,-.203,0,.171,.208,.072,metal);
  B(-.148,-.185,.063,.149,.193,.113,salt);
  if(!fine)return;
  for(const x of [-.174,.174])B(x-.012,-.2,.007,x+.011,.213,.103,white);
  B(-.168,-.223,.012,.174,-.202,.093,white);
  B(-.134,-.231,.024,.136,-.219,.077,black);
  B(-.107,-.239,.042,.077,-.231,.058,cream);
  for(const y of [-.126,0,.128]){
    rod(v(-.109,y,.141),v(.103,y,.141),.036,salt,7);
  }
}
function refrigerated(fit,w){
  // Counter along the left wall as seen from the entry, with its
  // first ingredient bay returned towards the street.
  B(1.928,1.772,.221,w-1.349,2.544,2.551,black);
  for(let m=0;m<2;m++){
    const x=1.956+m*1.629,w=1.582;
    B(x,1.626,2.159,x+w,1.796,2.496,enamel.pine);
    label('SOUPER',x+w*.5,1.615,2.329,w-.314,.121,saffron);
    B(x,1.289,.217,x+w,2.183,.586,black);
    for(let k=0;k<4;k++){
      const h=.593+k*.377;
      B(x,1.258,h,x+w,1.931,h+.052,zinc);
      B(x,1.293,h+.326,x+w,1.829,h+.359,cooler);
      B(x,1.228,h+.05,x+w,1.291,h+.139,edge);
      for(let j=0;j<4;j++){
        const a=x+.223+j*.379;
        fit(ingredientTray,a,1.511,h+.065,1,1,26);
        if(k===0||k===1){
          const food=k===0?[honey,red,green,green][j]:[red,salt,honey,ruby][j];
          for(const p of [-.081,.087])rod(v(a+p,1.436,h+.171),v(a+p,1.603,h+.231),.059,food,7);
        }
      }
    }
    panel(x+.019,x+w-.021,1.164,.483,2.177,glass);
    for(const a of [x,x+w])B(a-.03,1.112,.491,a+.031,1.873,2.524,edge);
  }
  for(const y of [3.118,5.224,7.33,9.437]){
    B(.114,y,.236,1.159,y+2.047,2.362,edge);
    B(1.02,y,.333,1.309,y+2.048,.646,black);
    B(.917,y,2.127,1.331,y+2.044,2.373,enamel.pine);
    for(let m=0;m<4;m++){
      const z=.617+m*.374;
      B(1.079,y,z,1.593,y+2.016,z+.066,metal);
      B(1.134,y,z+.334,1.498,y+2.028,z+.357,cooler);
      for(let k=0;k<5;k++){
        const a=y+.093+k*.391;
        B(1.189,a,z+.076,1.499,a+.341,z+.171,steel);
        B(1.21,a+.023,z+.154,1.48,a+.319,z+.208,[green,honey,ruby,salt][m]);
      }
    }
    B(1.066,y+.021,.651,1.617,y+.079,2.363,post);
    face(v(1.628,y+.002,.614),Y.scale(2.021),Z.scale(1.534),glass);
  }
  for(const y of [4.129,8.612]){
    B(.903,y-.272,2.632,1.044,y+.279,3.348,white);
    B(.885,y-.274,2.631,1.065,y+.281,2.686,bronze);
    for(let j=0;j<4;j++){
      const z=2.761+j*.129;
      B(1.041,y-.198,z,1.073,y+.203,z+.041,black);
    }
  }
}
const steel=new M(0xadb0ab,.45),post=new M(0x373534,.406);
function dining(fine){
  B(-.33,-.33,.684,.327,.328,.767,salt);
  B(-.06,-.08,.04,.062,.081,.703,post);
  B(-.23,-.171,0,.24,.179,.053,frame);
  for(const k of [-1,1]){
    const y=k*.657;
    B(-.208,y-.181,.391,.209,y+.188,.457,black);
    B(-.218,y+k*.175-.032,.401,.209,y+k*.174+.034,.878,black);
    for(const x of [-.165,.161])for(const s of [-.152,.143])
      rod(v(x,y+s,.43),v(x*1.11,y+s*1.104,.012),.023,edge,4);
    if(fine){
      B(-.174,y+k*.174-.051,.542,.169,y+k*.174+.051,.826,frame);
      B(-.169,y-.166,.44,.164,y+.157,.476,edge);
    }
  }
}
function soupHouse(w,fit){
  const [l,r,d]=leases.hotPot;
  B(0,.019,.107,w,12.341,.218,mat);
  B(.089,.073,3.322,w-.011,12.456,3.561,maple);
  B(.01,.049,.168,.182,12.211,4.547,dark);
  B(w-.169,.095,.167,w-.043,12.217,4.553,russet);
  B(.056,11.936,.157,w,12.365,3.587,black);
  B(.344,11.797,1.611,w-.217,12.017,2.889,enamel.pine);
  label('SOUPER',w*.5,11.741,2.399,3.394,.474,saffron);
  label('HOT POT AND TEA',w*.5,11.735,1.926,2.872,.211,saffron);
  for(let j=0;j<8;j++){
    const x=.372+j*.787;
    B(x,.124,.215,x+.013,11.871,.226,tile);
    B(x,.065,3.298,x+.021,11.927,3.346,oak);
  }
  for(let j=0;j<14;j++){
    const y=.349+j*.798;
    B(.218,y,.211,w-.217,y+.013,.228,tile);
  }
  for(const y of [2.391,5.102,7.941,10.706]){
    B(.237,y,3.219,w-.227,y+.079,3.358,oak);
    for(const x of [1.774,3.627,5.429]){
      rod(v(x,y,3.192),v(x,y,3.263),.088,post,8);
      rod(v(x,y,3.173),v(x,y,3.209),.076,light,8);
    }
    emitter(v(3.38,y,2.982),2.936,24,0xffcb81,2);
  }
  refrigerated(fit,w);
  for(const x of [3.212,4.024,5.286,6.02])for(const y of [3.871,6.08,8.257,10.371])
    fit(dining,x,y,.219,1,1,37);
  fit(dining,5.804,1.217,.219,1,1,33);
  B(.131,.071,.116,l,.657,3.194,black);
  B(r,.069,.109,r+.15,.816,3.121,black);
  B(l,.067,.191,r,d+.168,.239,edge);
  for(const x of [l+.033,r-.033]){
    B(x-.041,d-.049,.217,x+.039,d+.081,2.657,post);
    B(x-.034,.046,2.508,x+.038,d+.046,2.994,black);
  }
  panel(l,r,d,.237,2.976,glass);
  B(l,d-.047,.217,r,d+.061,.358,black);
  B(l,d-.066,2.483,r,d+.082,2.604,black);
  rod(v(r-.174,d-.168,.854),v(r-.174,d-.168,1.573),.027,metal,7);
  for(const z of [.873,1.554])rod(v(r-.174,d-.13,z),v(r-.174,d+.019,z),.023,metal,6);
  B(r-.288,d-.107,1.584,r-.063,d+.03,1.918,white);
  label('OPEN',r-.171,d-.117,1.803,.17,.066,post);
  B(l-.01,-.027,2.884,r+.12,.771,3.079,black);
  B(r+.059,.017,.172,w-.392,.541,.529,black);
  for(let j=0;j<3;j++){
    const x=r+.136+j*(w-r-.542)/3,t=x+(w-r-.542)/3;
    panel(x,t,.062,.523,3.088,glass);
    B(x-.009,.034,.487,x+.01,.098,3.035,edge);
  }
  B(w-.476,-.066,.151,w+.023,.392,3.011,russet);
  B(w-.214,-.087,.149,w+.013,.041,3.009,bronze);
  rod(v(w-.884,-.136,.174),v(w-.884,-.136,.67),.069,zinc,9);
  rod(v(w-.884,-.232,.672),v(w-.884,.029,.672),.11,metal,11);
  B(0,-.214,2.965,w,.492,4.998,edge);
  B(.031,-.232,2.986,w-.029,.013,4.939,black);
  B(-.017,-.252,4.929,w+.015,.682,5.044,frame);
  for(const a of [.091,w-.058])B(a-.014,-.246,3.038,a+.011,-.091,4.981,frame);
  shopName(w);
  emitter(v(3.362,.699,2.633),2.851,16,0xffdb8f,2);
}
export function grenvilleSouper(){
  group('大铜锅食材吧 · Souper Hot Pot and Tea 476');
  elevation(...souper,soupHouse);
}
