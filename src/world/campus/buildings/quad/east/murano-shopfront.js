// PROP photographs show both bays of N15. One holds the reception
// diamond screen, the other the wash and styling chairs. The sports
// shop wraps around the square projection toward Grenville.
import { B,M,v,X,Y,Z,rod,face,quad,panel,group,iron,ash,lead,cream,zinc,emitter } from '../../axis-north/fabric.js';
import { label,ivory } from '../../yonge-mid/finishes.js';
import { trace,mounted } from './grenville-letters.js';
import { elevation } from './assembly.js';
import { cashier,pendant } from './bay-interiors.js';
import { bayStreet,shopDoors,doorway38 } from './murano-site.js';
import { pearl,stone,steel,silver,white,black,dark,lit,glass,glassLine,glassArt,awning } from './murano-skin.js';
import { glazing } from './murano-cases.js';
const charcoal=new M(0x363538,.427),sand=new M(0xd6c7ab,.0212),tile=new M(0xccc4b3,.0216);
const timber=new M(0x856345,.0218),oak=new M(0xb79364,.0218),paper=new M(0xe5dac2,.0212);
const gilt=new M(0xba935b,.459),mirror=new M(0x818c8b,.487),nameplate=new M(0x373845,.408);
const cool=new M(0xd6e8ff,1.705),warm=new M(0xffe4a9,1.203),hairline=new M(0xc8c6bb,.447);
const leaf=new M(0x4a704b,.421),ruby=new M(0xd02c33,.409),red=new M(0xb91c27,1.21);
const field=new M(0x745840,.0218),blue=new M(0x475579,.425),ink=new M(0x25292a,.421);
const moss=new M(0x484f3a,.417),asphalt=new M(0x777773,.0214),sunset=new M(0xdd9c69,.427);
function salonStation(fine){
  rod(v(0,0,.018),v(0,0,.092),.267,steel,10);
  rod(v(0,0,.093),v(0,0,.42),.058,pearl,8);
  B(-.338,-.247,.399,.339,.296,.53,black);
  B(-.329,.221,.464,.332,.398,1.029,black);
  if(!fine)return;
  B(-.328,.211,.937,.321,.412,1.053,dark);
  for(const x of [-.319,.321]){
    B(x-.041,-.229,.458,x+.053,.23,.687,pearl);
    B(x-.047,-.245,.681,x+.047,.251,.736,charcoal);
  }
  B(-.292,-.608,.177,.292,-.566,.237,steel);
  for(const x of [-.248,.246])B(x-.022,-.6,.216,x+.019,-.225,.483,steel);
}
function fold(fine){
  const a=v(0,-.078,.354),b=v(-.161,0,.026),c=v(0,-.066,-.315),d=v(.161,0,.026);
  const e=v(0,-.139,.024);
  quad(a,b,c,e,paper);
  quad(a,e,c,d,white);
  if(fine){
    const depth=Y.scale(.043);
    quad(a,a.add(depth),d.add(depth),d,gilt);
    quad(d,d.add(depth),c.add(depth),c,oak);
  }
}
function salon(fit){
  const a=55.289,b=66.364;
  glazing(a,b,shopDoors.salon,4,2,'831',true,black);
  awning(61.694,65.817,3.899,1.324,[63.081,64.455]);
  B(a,.072,.119,b,10.936,.221,tile);
  B(a,.081,5.243,b,10.942,5.818,white);
  B(a,10.866,.187,b,11.061,5.291,white);
  B(b-.088,.067,.156,b+.061,10.937,5.222,white);
  B(56.079,4.887,.186,61.722,5.216,5.271,sand);
  B(61.61,4.748,.219,61.829,10.93,5.219,white);
  B(61.812,-.127,2.934,65.959,-.016,3.815,nameplate);
  mounted('N15 HAIR SALON',63.882,-.179,3.344,3.743,.352,cool,.094,.316,.028,steel);
  const kana=['04374792','089865 46433210','2924 79756240 0797','0801 089891 0292','0836 01316397'];
  for(const [j,ch]of kana.entries())trace(63.23+j*.267,-.183,3.025,.222,.214,ch,cool,.018,.016,steel);
  for(const x of [62.182,63.237,64.332,65.456]){
    rod(v(x,-.079,3.86),v(x,-.342,3.917),.017,flint,7);
    B(x-.124,-.413,3.821,x+.141,-.303,3.909,pearl);
    B(x-.104,-.398,3.802,x+.121,-.313,3.829,cool);
  }
  for(let j=0;j<5;j++){
    const x=56.423+.179*(j%2),z=4.682-j*.399;
    for(let i=0;i<14;i++)fit(fold,x+i*.371,4.571,z,1.101,1.159,33);
  }
  rod(v(59.086,4.839,2.027),v(59.086,4.778,2.027),.776,warm,24);
  rod(v(59.086,4.781,2.027),v(59.086,4.688,2.027),.67,gilt,24);
  rod(v(59.086,4.693,2.027),v(59.086,4.664,2.027),.625,charcoal,24);
  for(let i=0;i<14;i++){
    const angle=2*Math.PI*i/14;
    const r=.402;
    const x=59.086+Math.sin(angle)*r,z=2.027+Math.cos(angle)*r;
    rod(v(x,4.664,z),v(x,4.639,z),.114,oak,7);
    rod(v(x,4.639,z),v(x,4.622,z),.048,charcoal,7);
  }
  mounted('N15',59.086,4.596,1.934,.426,.176,lit,.096,.253,.019);
  label('N15 HAIR SALON',59.084,4.813,1.101,2.159,.168,ink);
  B(56.371,.984,.214,58.902,1.681,.662,oak);
  B(56.312,.94,.622,58.94,1.782,.714,white);
  B(56.223,1.608,.642,58.929,1.822,1.244,sand);
  B(59.628,1.678,.147,61.096,2.501,1.154,oak);
  B(59.519,1.591,1.098,61.163,2.553,1.202,white);
  cashier(60.17,1.908,1.203);
  for(const x of [56.718,63.872,65.27]){
    const y=x<60?2.321:2.778;
    if(x<60){
      rod(v(x,y,.207),v(x,y,.732),.217,white,10,.287);
      for(const a of [-.427,-.183,.133,.294]){
        rod(v(x,y,.72),v(x+a,y+.093,1.496),.029,moss,7);
        rod(v(x+a*.6,y+.06,1.148),v(x+a,y+.092,1.586),.144,leaf,7,.036);
      }
    }else fit(salonStation,x,y,.219,1,1,32);
  }
  for(const x of [63.896,65.28]){
    B(x-.491,3.641,.281,x+.494,3.886,2.615,white);
    B(x-.401,3.617,1.097,x+.4,3.669,2.448,mirror);
    for(const u of [x-.438,x+.441])B(u-.024,3.596,1.083,u+.021,3.649,2.459,warm);
    B(x-.532,3.273,.932,x+.53,3.722,1.026,oak);
    for(const u of [x+.209,x+.33])rod(v(u,3.401,1.027),v(u,3.402,1.287),.044,white,6);
    fit(salonStation,x,7.041,.22,1,1,28);
  }
  B(61.531,.393,.226,61.884,.917,3.221,white);
  for(let k=0;k<5;k++){
    const z=.451+k*.411;
    B(61.107,.478,z,61.811,.957,z+.043,oak);
    for(let j=0;j<4;j++)rod(v(61.216+j*.152,.651,z+.037),v(61.216+j*.152,.651,z+.316),.043,amber,7);
  }
  for(const x of [57.746,60.304,62.181,63.374,64.688,65.921]){
    const y=x<61?3.216:1.247;
    rod(v(x,y,3.368),v(x,y,5.295),.009,flint,5);
    rod(v(x,y,3.287),v(x,y,3.399),.091,lit,9,.071);
  }
  emitter(v(58.231,1.313,3.38),6.71,41,0xffe7c2,2);
  emitter(v(63.913,1.526,3.659),6.17,53,0xfff4e5,2);
}
const flint=new M(0x414248,.415),amber=new M(0xa16831,.418);
function sportsRack(fine){
  B(-.812,.619,.028,.813,.709,2.087,ink);
  for(const h of [.088,.554,1.037,1.529,2.009]){
    B(-.838,.037,h,.838,.698,h+.046,pearl);
    if(h>1.94)continue;
    for(const x of [-.582,-.193,.186,.574]){
      B(x-.157,.128,h+.046,x+.17,.61,h+.228,field);
      B(x-.168,.121,h+.214,x+.173,.619,h+.263,scarlet);
      if(!fine)continue;
      B(x-.119,.116,h+.081,x+.021,.133,h+.189,white);
      panel(x-.111,x-.017,.111,h+.142,h+.163,black);
    }
  }
  for(const x of [-.836,.833])B(x-.034,.081,.054,x+.032,.663,2.106,steel);
}
const scarlet=new M(0x91463e,.433);
function running(w,fit){
  const a=66.364;
  glazing(a,w,shopDoors.sport,4,5,'825',false,silver);
  awning(72.692,77.919,3.893,1.589,[73.949,75.255,76.596]);
  B(a,.14,.134,w,7.428,.216,asphalt);
  B(a,.135,5.03,w,7.441,5.298,cream);
  B(a,7.279,.194,w,7.486,5.151,ash);
  B(a,7.222,2.627,w,7.289,3.439,ink);
  B(73.417,-.174,2.964,76.914,-.033,3.864,red);
  mounted('Running',75.127,-.229,3.413,2.529,.401,white,.132,.224,.053,ink);
  mounted('Room',75.082,-.238,3.05,2.364,.39,white,.143,.274,.044,ink);
  for(const [l,r]of [[66.734,68.896],[69.623,71.842],[79.246,82.714]]){
    B(l,.101,2.067,r,.171,2.953,ruby);
    B(l,.148,.385,r,.341,2.066,blue);
    panel(l+.011,r-.013,.142,1.547,2.056,silverblue);
    panel(l+.019,r-.027,.143,.478,.674,moss);
    const c=(l+r)/2;
    quad(v(l+.295,.124,.484),v(r-.239,.124,.484),v(c+.265,.124,1.347),v(c-.131,.124,1.347),asphalt);
    quad(v(c+.055,.12,.574),v(c+.094,.12,.571),v(c+.138,.12,1.339),v(c+.12,.12,1.339),white);
    for(const x of [l+.134,r-.151]){
      rod(v(x,.121,.573),v(x,.116,1.378),.047,timber,6);
      rod(v(x,.115,.885),v(x,.115,1.913),.258,moss,7,.026);
    }
    label('RUN',c,.068,1.846,.563,.17,white);
  }
  B(76.619,2.411,.183,79.738,3.071,1.101,field);
  B(76.502,2.341,1.069,79.813,3.161,1.147,white);
  cashier(77.597,2.753,1.163);
  for(const x of [67.959,69.714,71.473,74.681,76.414,78.222,80.013,81.792])fit(sportsRack,x,6.211,.211,1,1,28);
  fit(sportsRack,69.198,1.843,.226,1,1,32);
  fit(sportsRack,70.941,1.842,.226,1,1,32);
  for(const y of [1.681,3.833,5.752]){
    B(67.002,y,4.353,82.693,y+.186,4.433,dark);
    B(67.133,y+.026,4.339,82.488,y+.151,4.361,lit);
    for(const x of [67.476,72.131,77.127,81.821])rod(v(x,y,4.427),v(x,y,5.038),.026,iron,5);
  }
  label('Running Room',74.268,7.169,2.748,5.711,.52,lit);
  emitter(v(74.98,1.286,3.209),7.311,39,0xffe6cb,2);
}
const silverblue=new M(0x82a7ba,.418);
function projection(){
  const c=[1372.2,-305.66];
  elevation(bayStreet[1],c,(w,fit)=>{
    glassLine(0,w,4,.219,3.917,.011);
    glassLine(0,w,4,3.914,6.382,.036);
    glassArt(fit,0,w,'2105','01-2');
    B(.019,-.032,11.622,w+.017,.218,12.303,steel);
    B(.033,-.071,.143,w,.369,.289,stone);
    for(const x of [1.21,3.757,6.225]){
      B(x-.838,.311,.181,x+.84,.881,.563,ink);
      B(x-.844,.298,.523,x+.853,.942,.638,white);
    }
  });
  elevation(c,doorway38[0],(w,fit)=>{
    glassLine(0,w,3,.217,3.901,.02);
    glassLine(0,w,3,3.908,6.391,.032);
    glassArt(fit,0,w,'231','210');
    B(.021,-.027,11.648,w,.282,12.302,steel);
  });
}
export function muranoShopfront(){
  group('海湾街一五号发廊 · N15 Salon on Bay');
  elevation(...bayStreet,(w,fit)=>salon(fit));
  group('格伦维尔街运动用品转角 · Running Room at Bay and Grenville');
  elevation(...bayStreet,running);
  projection();
}
