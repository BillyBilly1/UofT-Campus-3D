// Teahouse leasing memorandum, tenant photographs pp. 10-16. Visible retail
// interiors run to the shop horizon only. The gym on B1/B2 is not at grade.
import {B,v,face,X,Y,Z,rod,quad,pair,panel,label,zinc,lead,brass,bronze,iron,black,
  snow,cream,pale,ivory,warm,oak,glazing,glowing,enamel,ash,walls,saffron,ruby,M} from './finishes.js';
const aqua=new M(0x44959a,-7),edge=new M(0x69aaac,.311);
function canopy(w,f){
  const n=Math.max(2,Math.round(w/1.92)),dx=w/n;
  for(let i=0;i<n;i++){
    const x=i*dx;
    face(v(x+.022,-1.937,3.281),X.scale(dx-.041),v(0,1.842,.121),aqua);
    B(x-.035,-1.981,3.231,x+.035,.084,3.274,iron);
    rod(v(x,-.069,3.427),v(x,-1.885,3.269),.043,iron,4);
    if(i%2===0){
      rod(v(x,-1.861,3.286),v(x,-.079,3.768),.021,zinc,6);
      B(x-.129,-1.953,3.212,x+.132,-1.742,3.281,zinc);
    }
    B(x+.084,-.486,3.287,x+dx-.082,-.426,3.31,ivory);
    B(x,-1.972,3.208,x+dx,-1.916,3.305,edge);
    B(x,-1.981,3.186,x+dx,-1.89,3.218,zinc);
  }
  B(0,-.143,3.221,w,.082,3.451,iron);
  for(const x of [.159,w-.159]){
    B(x-.163,-.116,.211,x+.163,.188,5.244,walls.russet);
    B(x-.173,-.146,.168,x+.174,.201,.643,lead);
    for(const z of [.635,3.25,4.891])B(x-.16,-.138,z,x+.16,.116,z+.041,bronze);
  }
}
export function teaMark(f,w,h,cut) {
  const {id,name}=f;
  canopy(w,f);
  const x=w*.5,z=3.443;
  B(.289,.023,z,w-.289,.284,h,iron);
  panel(.302,w-.303,.01,z+.079,h-.111,glazing());
  for(const {l} of cut.sections.slice(1))B(l-.038,-.067,z,l+.038,.053,h,iron);
  B(.092,-.127,h-.13,w-.093,.178,h,bronze);
  if(id===503){
    B(x-2.812,-.186,3.694,x+2.811,.045,4.88,black);
    panel(x-2.752,x+2.753,-.193,3.749,4.825,cream);
    B(x-2.661,-.206,3.81,x-.784,-.195,4.766,enamel.red);
    label('INS',x-1.717,-.227,3.946,1.592,.677,ivory,.138);
    for(let i=0;i<2;i++)label('MARKET',x+.877,-.216-i*.012,4.036+i*.022,2.987,.486,ruby);
    // Red vinyl, white outlined shopping symbols. Only on the two end lights.
    const ends=[cut.sections[0],cut.sections.at(-1)];
    for(let j=0;j<2;j++){
      const {l,r,m}=ends[j];
      panel(l+.034,r-.034,.112,.317,2.48,enamel.red);
      for(const a of [1.548,1.857])label(j? a>1.6?'BEER':'WINE':a>1.6?'GROCERIES':'AND MORE',m+(j?0:.13),.088,a,r-l-(j?.211:.51),.225,ivory);
      if(j){
        for(const s of pair){
          const x=m+s*.197;
          rod(v(x,.081,.613),v(x,.081,1.152),.121,cream,8);
          rod(v(x,.081,1.152),v(x,.081,1.297),.119,cream,8,.051);
          rod(v(x,.081,1.297),v(x,.081,1.383),.046,cream,8);
        }
      }else{
        B(m-.389,.05,.661,m+.389,.082,1.178,cream);
        for(const s of pair)rod(v(m+s*.224,.058,1.174),v(m+s*.163,.058,1.361),.031,cream,5);
        rod(v(m-.163,.058,1.361),v(m+.163,.058,1.361),.033,cream,5);
      }
    }
  }else if(id===515){
    B(.143,-.227,3.653,w-.146,.087,4.811,enamel.gold);
    for(let i=0;i<2;i++)label(name,x+i*.016,-.249-i*.011,3.922+i*.016,w-.48,.625,black,.132);
    const left=cut.sections[0];
    B(left.l+.113,.038,.521,left.r-.08,.114,2.443,black);
    for(const [line,z,h] of [['OPEN',1.94,.273],['24',1.193,.635],['HOURS',.826,.221]])
      label(line,left.m,.012,z,left.r-left.l-.557,h,enamel.gold);
    for(const k of [0,1,2])B(left.l+.207+k*.517,.016,.69,left.l+.628+k*.517,.034,.733,enamel.gold);
  }else if(id===513){
    B(x-3.144,-.229,3.681,x+3.142,.122,4.794,enamel.gold);
    B(x-3.096,-.246,3.731,x+3.097,-.168,4.741,black);
    B(x-3.012,-.259,3.81,x+3.016,-.244,4.661,enamel.red);
    label('FIREHOUSE',x-.794,-.282,3.951,3.763,.534,ivory);
    label('SUBS',x+2.014,-.283,4.013,1.526,.417,saffron);
    for(const a of [cut.sections[0],cut.sections.at(-1)]){
      panel(a.l+.034,a.r-.034,.144,.421,.691,enamel.red);
      for(const z of [.742,.823])panel(a.l+.034,a.r-.034,.137,z,z+.027,snow);
      const r=(a.r-a.l)*.163;
      rod(v(a.m,.127,1.636),v(a.m,.093,1.636),r,enamel.red,20);
      rod(v(a.m,.093,1.636),v(a.m,.078,1.636),r*.847,cream,20);
      label('SUBS',a.m,.055,1.561,1.364*r,.129,ruby);
    }
  }else if(id===509){
    label('JAPADOG',x,-.173,4.063,w*.709,.626,enamel.orange);
    B(x-2.252,-.171,3.583,x+2.259,.125,3.981,enamel.red);
    label('JAPANESE STYLE HOTDOGS',x,-.193,3.657,4.111,.231,ivory);
    for(const {m,entry} of cut.sections)if(!entry){
      B(m-.526,.081,1.022,m+.526,.137,1.837,enamel.red);
      rod(v(m-.339,.057,1.376),v(m+.338,.057,1.261),.129,enamel.amber,8);
      rod(v(m-.354,-.054,1.387),v(m+.344,-.054,1.273),.069,bronze,7);
      label('JAPADOG',m,.037,1.562,.843,.151,ivory);
    }
  }else{
    const width=Math.min(7.121,w*.821);
    const paint=id===505?cream:id===501?enamel.wine:black;
    B(x-width*.594,-.14,3.743,x+width*.594,.068,4.793,paint);
    label(name,x,-.163,3.947,width,.625,id===505?black:ivory);
    if(id===517) {
      for(const u of [x-width*.464,x+width*.462]){
        rod(v(u,-.147,4.268),v(u,-.198,4.268),.387,enamel.red,16);
        label('HI',u,-.213,4.152,.443,.241,ivory);
      }
    }
  }
}
function cabinet(x,y,width,drink){
  B(x,y+.334,.213,x+width,y+.586,2.49,lead);
  B(x,y,2.331,x+width,y+.528,2.552,drink?enamel.red:iron);
  const n=drink?8:6;
  for(let k=0;k<5;k++){
    const z=.345+k*.399;
    B(x,y,z,x+width,y+.478,z+.04,drink?pale:iron);
    B(x,y-.017,z+.028,x+width,y+.017,z+.051,drink?ivory:enamel.red);
    for(let j=0;j<n;j++){
      const a=x+width*(j+.5)/n,r=width/n*.407;
      const col=[enamel.red,enamel.amber,enamel.navy,enamel.green,enamel.orange,cream][(k+Math.floor(j*.5))%6];
      if(drink){
        rod(v(a,y+.123,z+.04),v(a,y+.123,z+.261),.071,col,6);
        rod(v(a,y+.123,z+.261),v(a,y+.123,z+.307),.068,col,6,.032);
        rod(v(a,y+.123,z+.307),v(a,y+.123,z+.337),.036,snow,6);
        panel(a-.044,a+.044,y+.051,z+.114,z+.17,cream);
      }else{
        const h=z+.318-(j%2)*.044;
        quad(v(a-r,y+.038,z+.043),v(a+r,y+.038,z+.043),v(a+r*.91,y+.082,h),v(a-r*.91,y+.082,h),col);
        panel(a-r*.65,a+r*.65,y+.021,h-.148,h-.073,cream);
      }
    }
  }
  for(const a of [x,x+width])B(a-.033,y-.031,.212,a+.033,y+.523,2.501,black);
  if(drink){
    panel(x,x+width,y-.054,.269,2.33,glazing());
    B(x+width*.5-.021,y-.077,.261,x+width*.5+.024,y+.019,2.382,iron);
    label('COLD DRINKS',x+width*.5,y-.019,2.376,width*.753,.116,ivory);
  }
}
function dinette(x,y,tone){
  B(x-.398,y-.349,.96,x+.399,y+.352,1.022,oak);
  rod(v(x,y,.193),v(x,y,.96),.046,iron,6);
  rod(v(x,y,.194),v(x,y,.239),.239,iron,8);
  for(const s of pair){
    const u=x+s*.63;
    B(u-.193,y-.213,.581,u+.199,y+.21,.667,tone);
    for(const q of pair){
      rod(v(u+s*.14,y+q*.166,.214),v(u+s*.19,y+q*.166,1.022),.018,iron,5);
      rod(v(u-s*.143,y+q*.166,.214),v(u-s*.143,y+q*.166,.615),.018,iron,5);
    }
    B(u+s*.18-.034,y-.201,.868,u+s*.18+.034,y+.207,1.057,tone);
  }
  B(x-.089,y-.067,1.024,x+.091,y-.016,1.274,cream);
  panel(x-.067,x+.067,y-.071,1.193,1.231,tone);
}
export function teaRoom(f,w,h,d,cut,{counter,menu,table,shelves}){
  const {id}=f;
  if(id===503){
    const sill=2.851;
    B(.093,d-.326,sill,w-.071,d+.056,h-.144,enamel.red);
    for(const a of [.118,w-.118])B(a-.05,.456,sill,a+.05,d,h-.132,enamel.red);
    for(let k=0;k<3;k++)cabinet(.151+k*1.621,d-.934,1.586,true);
    cabinet(.455,1.174,1.879,false);
    cabinet(2.857,2.644,1.613,false);
    counter(w-2.312,d-2.463,1.818,enamel.red);
    // Grouped water multipacks on the approach to the glazed pair.
    for(let j=0;j<3;j++)for(let k=0;k<2;k++){
      const x=w-1.523+k*.671,z=.218+j*.271;
      B(x,.433,z,x+.634,.958,z+.248,aqua);
      panel(x+.031,x+.602,.429,z+.096,z+.172,enamel.navy);
      for(let n=0;n<4;n++){
        const u=x+.093+.14*n;
        rod(v(u,.517,z),v(u,.517,z+.212),.067,ivory,6);
        rod(v(u,.517,z+.21),v(u,.517,z+.249),.032,enamel.navy,6);
      }
    }
    B(2.644,.56,.217,3.702,1.192,.862,enamel.red);
    for(let j=0;j<4;j++){
      const z=.862+.286*j;
      B(2.638,.548,z,3.698,1.209,z+.053,enamel.red);
      for(let i=j;i<6;i++){
        const u=2.682+i*.161;
        B(u,.571,z+.05,u+.131,.787,z+.281,[enamel.gold,enamel.navy,enamel.orange,enamel.green][j]);
        panel(u+.014,u+.108,.563,z+.147,z+.207,cream);
      }
    }
    return;
  }
  if(id===515){
    const t=w*.673;
    // A descending handrail vanishes behind the lower lobby partition.
    B(.16,1.326,.205,w*.397,d-.21,2.988,iron);
    B(.154,1.212,.196,w*.409,1.331,.982,enamel.gold);
    B(.162,d-.329,.221,w-.163,d,3.451,black);
    label('FIT4LESS',w*.576,d-.344,2.43,w*.539,.341,enamel.gold);
    for(let i=0;i<4;i++){
      const x=t+(i-1.5)*.108;
      rod(v(x,d-.372,2.143),v(x,d-.372,1.421),.024,enamel.gold,5);
    }
    for(const s of pair){
      const x=t+s*.831;
      rod(v(x,1.182,.217),v(x,1.182,1.265),.047,zinc,6);
      rod(v(x,1.183,1.264),v(x,3.133,.264),.047,enamel.gold,6);
      rod(v(t,d-.382,1.307),v(t+s*.368,d-.382,1.654),.043,enamel.gold,5);
    }
    return;
  }
  if(id===513){
    counter(.493,d-2.066,w*.533,oak);
    cabinet(w-1.907,d-1.17,1.586,true);
    for(const [x,y] of [[1.22,1.081],[3.527,1.164],[w-1.255,1.174],[1.324,2.866]])dinette(x,y,enamel.red);
    for(let j=0;j<4;j++)menu(.414+j*1.456,d-.831,1.736,1.329,1.043,j%2?iron:enamel.red,enamel.gold);
    B(.123,.297,h-.231,w-.143,d-.085,h-.168,black);
    for(let x=1.071;x<w;x+=1.881){
      B(x-.043,.493,h-.302,x+.033,d-.083,h-.215,iron);
      for(let y=.81;y<d-.481;y+=1.534)rod(v(x,y,h-.481),v(x,y,h-.276),.116,warm,7,.079);
    }
    return;
  }
  if(id===517){
    for(let i=0;i<3;i++)for(let j=0;j<2;j++)dinette(1.19+2.065*i,1.122+j*1.725,bronze);
    counter(1.067,d-1.887,w*.527,oak);
    label('MALATANG',w*.41,d-.513,2.355,3.459,.433,ivory);
    menu(w*.581,d-.633,1.765,2.17,1.232,enamel.red,warm);
    const a=w-5.331;
    B(a,.951,.209,w-.423,1.873,.906,oak);
    B(a-.063,.93,.896,w-.368,1.934,.972,zinc);
    for(let j=0;j<2;j++)for(let i=0;i<11;i++){
      const u=a+.081+i*.431,y=1.063+j*.409,z=.97+j*.153;
      B(u,y,.961,u+.406,y+.387,z+.123,zinc);
      B(u+.023,y+.021,z+.107,u+.381,y+.359,z+.146,[enamel.orange,enamel.pine,cream,walls.oxide,enamel.green][(i+j*3)%5]);
      for(let p=0;p<3;p++)B(u+.057+p*.091,y+.077,z+.144,u+.109+p*.091,y+.213,z+.209,cream);
    }
    panel(a,w-.425,.921,.918,1.829,glazing());
    for(const u of [a,a+2.413,w-.432])B(u-.026,.911,.923,u+.026,.967,1.897,iron);
    B(a-.043,.889,1.833,w-.398,1.622,1.934,ivory);
    return;
  }
  if(id===505){
    const reach=w*.363;
    B(.171,.621,1.124,reach,1.252,1.215,oak);
    for(let x=.656;x<reach;x+=.899){
      rod(v(x,1.558,.187),v(x,1.558,.863),.053,zinc,7);
      rod(v(x,1.558,.803),v(x,1.558,.936),.241,cream,11);
    }
    const a=w*.614;
    counter(a,1.451,w*.352,paleTea);
    panel(a,a+w*.352,1.407,1.104,1.522,glazing());
    B(a,1.375,1.52,a+w*.352,2.055,1.578,zinc);
    for(let j=0;j<9;j++){
      const x=a+.307+j*w*.037;
      rod(v(x,1.721,1.577),v(x,1.721,2.076),.146,j%2?bronze:lead,10);
      rod(v(x,1.721,1.578),v(x,1.721,2.133),.159,glazing(),10);
      rod(v(x,1.721,2.121),v(x,1.721,2.174),.171,oak,10);
    }
    for(let j=0;j<4;j++){
      const x=w*.419+j*.866;
      rod(v(x,2.913,.206),v(x,2.913,1.196),.041,zinc,6);
      rod(v(x,2.913,.206),v(x,2.913,.248),.172,zinc,7);
      if(j)B(x-.866,2.897,1.061,x,2.93,1.163,black);
    }
    B(w*.19,1.696,h-.286,w*.801,d-.383,h-.196,glowing);
    for(let j=0;j<=8;j++)B(w*(.19+j*.076),1.692,h-.322,w*(.19+j*.076)+.037,d-.384,h-.265,iron);
    label('HEYTEA',w*.5,d-.281,1.883,w*.193,.421,lead);
    return;
  }
  if(id===509){
    for(let j=0;j<2;j++)dinette(1.254+j*2.123,1.517,enamel.orange);
    for(let i=0;i<3;i++)menu(.437+i*1.453,d-.463,1.76,1.221,1.05,enamel.red,warm);
    counter(.379,d-1.652,w*.597,bronze);
    cabinet(w-1.906,d-.993,1.573,true);
    B(w-2.153,.89,.206,w-.244,1.673,1.112,zinc);
    for(let j=0;j<7;j++){
      const x=w-1.99+j*.231;
      rod(v(x,.931,1.121),v(x,1.615,1.121),.07,bronze,7);
    }
    return;
  }
  if(id===511){
    counter(w*.277,d-1.671,w*.511,lead);
    for(let j=0;j<3;j++)shelves(.114+j*w*.287,d-.577,w*.269,'shelf',id+j);
    for(let x=.577;x<w-.777;x+=1.733){
      B(x,.44,.234,x+1.429,.926,.746,black);
      B(x,.442,.746,x+1.428,.919,1.297,glazing());
      for(let j=0;j<8;j++)B(x+.077+j*.159,.56,.751,x+.148+j*.159,.675,1.071,[enamel.purple,enamel.green,cream,brass][j%4]);
      B(x,.412,1.294,x+1.441,.937,1.337,ivory);
    }
    return;
  }
  counter(w*.184,d-1.614,w*.663,oak);
  for(let i=0;i<5;i++) {
    if(i!==2)dinette(1.327+i*2.743,1.38,i%2?enamel.wine:bronze);
    menu(.526+i*w*.19,d-.244,1.768,w*.161,1.047,iron,warm);
  }
}
const paleTea=new M(0xc8b9a7,.362);
