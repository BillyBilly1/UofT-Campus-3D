// Surrey Place turning circle, entrance sign, fenced play yard and the
// parking aisles behind the west ward. May 17 survey at 1054–1072 s.
import {
  M,B,v,group,rod,segment,faces,rectangle,plate,quad,tri,letters,
  light,ash,zinc,aluminium,metal,charcoal,bronze,brass,ring,
} from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { oval } from '../../../core/shapes.js';
import { southParked } from '../../assets.js';

const mortar=new M(0x73634f,.0216),wall=new M(0x896c55,.0216),
  concrete=new M(0xb6aa99,.0214),cement=new M(0x9c9080,.0214),
  soil=new M(0x523926,.0217),grass=new M(0x6f814a,.0217),road=new M(0x5e5b5b,.0222),
  white=new M(0xedeadf,.0214),blue=new M(0x294680,.321),
  lime=new M(0x619232,.297),stalk=new M(0x704c25,.0218),
  lettering=new M(0xf5f5e8,-1.27),navy=new M(0x24365e,.272),
  cobble=new M(0xae967e,.0215),yellow=new M(0xefbe57,.0235);
function topiary(x,y,z,r,h) {
  const shades=[0x345a20,0x47752a,0x638638].map(c=>new M(c,.0217));
  const root=v(x,y,z);
  rod(root,root.add(v(0,0,h*.52)),r*.106,stalk,6,r*.048);
  oval(v(x,y,z+h*.581),v(r,r,h*.45),shades[0],10,6,.814);
  // Stagger the two rows of lobes, keeping the top trimmed flat.
  for(let j=0;j<2;j++) {
    const d=j?.49:.642;
    for(let i=0;i<9;i++) {
      const a=(i+j*.5)*Math.PI*2/9;
      oval(v(x+Math.cos(a)*d*r,y+Math.sin(a)*d*r,z+h*(j?.748:.452)),
        v(r*.406,r*.407,h*(j?.296:.308)),shades[j+1],6,4,.927);
    }
  }
}
function sign() {
  const x=1150.292,y=-308.846,r=.427;
  B(x-r,y-r,.137,x+r,y+r,2.434,charcoal);
  B(x-r-.034,y-r-.031,2.424,x+r+.036,y+r+.039,2.477,metal);
  B(x-r-.035,y-r-.032,.107,x+r+.037,y+r+.042,.25,bronze);
  faces(rectangle(x-r,y-r,x+r,y+r),(f,i)=>{
    f.ledge(.023,.831,1.085,2.396,-.021,.038,lettering);
    f.ledge(.027,.828,.742,1.021,-.024,.042,white);
    letters(f,'SURREY',r,1.646,.715,.142,.055,navy);
    letters(f,'PLACE',r,1.463,.661,.149,.055,navy);
    const centre=f.at(r,2.036,.049);
    rod(centre,centre.add(f.n.scale(.009)),.121,lime,15);
    f.line(r,1.934,r,2.115,.064,-.014,white);
    for(let k=0;k<3;k++)for(const s of [-1,1]) {
      const a=1.957+k*.044;
      f.line(r,a,r+s*(.098-.01*k),a+.056,.065,-.014,white);
    }
    f.panel(.096,.468,.876,.987,.051,lime);
    tri(f.at(.45,.887,.061),f.at(.099,.887,.061),f.at(.099,.984,.061),blue);
    letters(f,'DSO',.627,.888,.2,.082,.061,blue);
    letters(f,'DEVELOPMENTAL SERVICES ONTARIO',r,.793,.732,.032,.057,blue);
    letters(f,'2',.669,.431,.157,.191,.023,white);
    letters(f,'SURREY',.354,.526,.397,.079,.021,white);
    letters(f,'PLACE',.354,.415,.349,.082,.021,white);
    f.ledge(.008,.844,1.046,1.081,-.024,.061,metal);
  });
  block(x-r,y-r,x+r,y+r);
}
function stonePlanter() {
  const outline=[[1148.601,-308.611],[1149.36,-308.611],[1150.104,-308.368],
    [1150.733,-307.921],[1151.096,-307.327],[1151.178,-306.635],[1151.212,-299.184],
    [1150.891,-298.5],[1150.35,-298.077],[1149.427,-297.979],[1148.766,-298.069]];
  plate(outline,.557,soil);
  // Exposed edge runs clockwise as seen from outside the bed.
  for(let j=1;j<outline.length;j++) {
    const f=segment(outline[j],outline[j-1]),w=f.width;
    f.ledge(-.023,w+.024,.15,.546,-.189,.052,wall);
    f.ledge(-.035,w+.033,.544,.627,-.249,.088,ash);
    for(let k=0;k<3;k++) {
      const z=.164+k*.13;
      f.panel(0,w,z,z+.016,.063,mortar);
      for(let t=.419+(k%2)*.34;t<w;t+=.684)f.panel(t,t+.014,z,z+.118,.063,mortar);
    }
  }
  for(const [y,r,h] of [[-306.979,.844,1.318],[-305.37,.822,1.401],[-303.476,.905,1.349],
    [-301.486,.941,1.582],[-299.484,.979,1.611]])topiary(1150.205,y,.576,r,h);
  block(1149.386,-308.472,1151.166,-298.155);
  for(const [x,y] of [[1148.762,-309.428],[1145.456,-311.539]]) {
    B(x-.307,y-.312,.137,x+.312,y+.313,.637,charcoal);
    B(x-.269,y-.267,.639,x+.266,y+.265,.672,soil);
    topiary(x,y,.651,.297,.642);
    block(x-.293,y-.298,x+.297,y+.312);
  }
}
function kerb(p,top,m,thick=.172) {
  for(let i=1;i<p.length;i++) {
    const f=segment(p[i-1],p[i]);
    f.ledge(-.039,f.width+.041,.102,top,-thick*.5,thick*.5,m);
  }
}
function manhole(x,y,z) {
  rod(v(x,y,z),v(x,y,z+.017),.415,metal,16);
  ring(v(x,y,z+.015),v(1,0),v(0,1),.399,.019,zinc,16);
  for(let i=-4;i<=4;i++) {
    const a=Math.sqrt(.146-(i*.079)**2);
    B(x+i*.079,y-a,z+.018,x+i*.079+.018,y+a,z+.028,bronze);
    B(x-a,y+i*.079,z+.018,x+a,y+i*.079+.015,z+.027,bronze);
  }
}
function bend() {
  const west=[[1152.333,-274.87],[1152.333,-304.22],[1152.583,-307.361],
    [1153.257,-309.285],[1154.432,-311.933],[1156.076,-314.324],[1158.973,-316.874],
    [1162.077,-318.778],[1165.973,-320.021],[1174.216,-320.495]];
  const east=[[1161.545,-274.882],[1161.545,-303.125],[1162.067,-306.389],
    [1163.393,-308.672],[1166.367,-310.189],[1170.861,-310.489],[1174.244,-310.507]];
  B(1125.232,-335.594,.034,1152.269,-273.448,.136,grass);
  B(1131.943,-295.229,.101,1151.234,-273.456,.152,cement);
  B(1150.064,-313.534,.106,1152.364,-273.966,.175,concrete);
  B(1161.52,-307.976,.119,1164.345,-274.973,.181,concrete);
  B(1133.019,-314.267,.071,1158.591,-307.286,.174,concrete);
  B(1144.591,-309.823,.106,1152.463,-294.748,.176,concrete);
  B(1152.323,-322.717,.116,1174.318,-309.123,.169,cobble);
  plate([...west,...east.slice().reverse()],.182,road);
  plate([...east.slice(1),[1174.24,-305.21],[1163.651,-303.111]],.185,concrete);
  plate([...west.slice(1),[1174.22,-323.327],[1152.189,-323.327],[1151.918,-304.196]],.18,concrete);
  kerb(west,.207,light);kerb(east,.206,ash);
  const line=[[1156.822,-291.345],[1156.824,-303.917],[1157.267,-306.987],[1158.368,-309.926],
    [1160.053,-311.846],[1162.317,-313.707],[1165.19,-314.961],[1168.054,-315.438],[1173.567,-315.53]];
  kerb(line,.191,yellow,.077);
  for(let j=0;j<8;j++)B(1156.782,-290.139+j*2.071,.179,1156.865,-288.755+j*2.071,.19,yellow);
  for(let j=0;j<12;j++) {
    const y=-307.228+2.633*j;
    B(1150.377,y,.174,1152.274,y+.024,.184,cement);
  }
  manhole(1155.811,-309.479,.182);manhole(1167.647,-319.034,.185);
  // Unit pavers, parking meter and steel protective posts beside the
  // Sound Post. Keep the door and the walking line to the bend clear.
  B(1159.017,-330.581,.116,1171.43,-323.32,.183,cobble);
  B(1160.393,-330.572,.153,1161.264,-323.301,.194,light);
  B(1161.848,-325.422,.153,1171.05,-324.656,.192,concrete);
  for(const [x,y,d] of [[1161.279,-324.361,.159],[1161.222,-325.841,.166]]) {
    const a=v(x,y,d),b=v(x+.083,y,.991);
    rod(a,b,.055,metal,8);
    rod(v(x+.081,y,.895),b,.058,yellow,8);
  }
  const meter=segment([1156.568,-327.619],[1156.568,-328.648]);
  meter.ledge(.303,.738,.162,1.783,-.147,.209,metal);
  meter.ledge(.237,.807,1.732,1.964,-.212,.262,charcoal);
  meter.ledge(.271,.746,1.219,1.665,.178,.267,white);
  letters(meter,'PAY',.509,1.477,.329,.117,.28,navy);
  meter.ledge(.379,.642,.921,1.213,.205,.242,aluminium);
  meter.panel(.398,.62,1.041,1.152,.255,metal);
  block(1156.378,-328.405,1156.782,-327.833);
  rod(v(1163.073,-322.614,.169),v(1163.073,-322.614,7.278),.133,zinc,9,.094);
  const p=v(1163.073,-322.614,6.437),q=v(1162.187,-320.226,7.36);
  rod(p,q,.052,zinc,7);
  rod(q,v(1161.576,-318.883,7.43),.053,zinc,7);
  B(1161.357,-319.262,7.296,1161.793,-318.516,7.435,metal);
  B(1161.409,-319.21,7.253,1161.748,-318.559,7.311,new M(0xffecc8,-1.83));
}
function playYard() {
  const play=new M(0x336151,.0222), rubber=new M(0x945849,.0222),
    sail=new M(0xe0be61,.0218),red=new M(0x954033,.39);
  const corners=rectangle(1132.829,-340.343,1149.566,-313.786);
  plate(corners,.191,play);
  rod(v(1139.578,-320.477,.183),v(1139.578,-320.477,.214),3.546,sail,23);
  for(const arc of [[1137.45,-319.833,1141.439,-315.247],[1136.413,-330.994,1142.713,-324.915],[1138.128,-333.141,1141.596,-337.983]]) {
    const f=segment(arc.slice(0,2),arc.slice(2));
    f.ledge(.02,f.width,.188,.21,-.811,.809,rubber);
  }
  // Both the blue and yellow triangular sails survive in the aerial.
  const p=v(1134.328,-329.319,2.941),q=v(1139.276,-331.135,3.68),
    r=v(1136.562,-321.647,4.219),s=v(1133.329,-325.019,2.886);
  tri(p,q,r,blue);tri(r,q,p,blue);tri(s,p,r,sail);tri(r,p,s,sail);
  for(const t of [p,q,r,s])rod(v(t.x,t.y,.161),t,.061,metal,7);
  // Wire mesh on the gate. Most of the temporary fence carries fabric,
  // with only the top and bottom rows of mesh exposed at the street.
  faces(corners,(f,i)=>{
    if(!i)return;
    const n=Math.ceil(f.width/2.631);
    for(let j=0;j<=n;j++){
      const x=f.width*j/n;
      rod(f.at(x,.145),f.at(x,2.322),.038,zinc,7);
      f.ledge(x-.131,x+.131,.119,.223,-.117,.119,metal);
    }
    for(const z of [.395,2.189])rod(f.at(0,z),f.at(f.width,z),.024,zinc,6);
    for(let j=0;j<n;j++) {
      const l=f.width*j/n,u=f.width*(j+1)/n;
      if(i===1&&(j===1||j===4)) {
        for(let k=0;k<18;k++) {
          const a=l+k*.134,b=a+.693;
          if(b<u) {
            f.line(a,.412,b,2.191,.009,-.015,metal);
            f.line(a,2.191,b,.412,.011,-.018,metal);
          }
        }
      } else f.ledge(l+.061,u-.064,.527,2.012,-.038,.039,red);
    }
    if(i===1) {
      f.ledge(5.183,8.745,.851,1.799,.033,.082,blue);
      for(let j=0;j<5;j++)f.panel(5.453,8.26,1.576-.143*j,1.621-.143*j,.096,white);
      f.ledge(12.51,15.009,.773,1.832,.041,.093,sail);
      f.panel(12.708,14.292,1.481,1.637,.097,navy);
    }
  });
  // Low work barrier and the isolated cones visible alongside the lamp
  // in the May walk. Never enclose the public sidewalk.
  for(let j=0;j<3;j++) {
    const y=-338.396+j*3.404;
    B(1149.601,y,.123,1149.958,y+3.317,.362,light);
    B(1149.689,y,.337,1149.891,y+3.318,.779,concrete);
    for(const k of [.36,2.54])B(1149.89,y+k,.663,1149.912,y+k+.124,.736,white);
  }
  for(const [x,y] of [[1162.169,-322.831],[1162.709,-323.359],[1162.101,-323.581]]) {
    B(x-.175,y-.17,.172,x+.175,y+.172,.242,charcoal);
    rod(v(x,y,.231),v(x,y,.89),.152,new M(0xc34023,.315),7,.035);
    rod(v(x,y,.588),v(x,y,.693),.096,white,7,.078);
  }
  const c=v(1135.912,-315.983,3.337);
  faces(rectangle(1134.274,-317.631,1137.546,-314.338),f=>{
    rod(f.at(0,.192),f.at(0,2.319),.038,aluminium,6);
    f.ledge(0,f.width,2.26,2.472,-.062,.042,white);
    tri(f.at(f.width,2.47),f.at(0,2.47),c,white);
  });
  block(1132.82,-340.318,1149.611,-313.791);
  B(1137.112,-287.332,.151,1142.819,-280.543,.222,ash);
  B(1138.021,-286.814,.221,1142.109,-284.858,1.753,play);
  B(1137.851,-286.918,1.73,1142.221,-284.744,1.829,metal);
  for(let j=0;j<14;j++)B(1142.108,-286.643+j*.115,.552,1142.149,-286.58+j*.115,1.557,slateLouvre);
  for(const x of [1137.648,1142.434])for(const y of [-287.066,-280.891])
    rod(v(x,y,.163),v(x,y,1.019),.069,yellow,7);
  block(1137.543,-287.233,1142.518,-280.779);
}
const slateLouvre=new M(0x4f5950,.318);
function parking() {
  B(1085.274,-333.349,.073,1125.361,-273.642,.151,road);
  B(1092.388,-310.764,.105,1120.114,-308.684,.179,concrete);
  B(1116.52,-330.676,.106,1117.616,-322.29,.182,concrete);
  B(1107.731,-295.43,.117,1120.269,-287.336,.168,concrete);
  for(const [a,y,n] of [[1094.479,-313.132,6],[1097.486,-322.766,7]]) {
    for(let j=0;j<=n;j++) {
      const x=a+2.714*j;
      B(x,y-2.49,.143,x+.076,y+2.49,.161,white);
      if(j===n)continue;
      if(y<-320)B(x+.418,y-2.121,.149,x+2.287,y-1.969,.283,ash);
      else B(x+.418,y+2.114,.148,x+2.284,y+2.272,.285,ash);
    }
  }
  for(const [x,y,colour] of [
    [1095.864,-313.131,0x6e6964],[1098.517,-313.225,0x24252b],[1101.271,-313.16,0xdee2dc],[1106.681,-313.24,0x3d3938],
    [1098.865,-322.741,0xd3d0cb],[1101.586,-322.661,0x30425d],[1104.236,-322.674,0x353b32],
    [1106.979,-322.766,0xb0a9a0],[1109.689,-322.759,0x32323a],[1112.454,-322.654,0xe3e1dc],
  ]) {
    southParked(v(x,y,.154),y<-320?-Math.PI*.5:Math.PI*.5,colour);
    block(x-.926,y-2.227,x+.926,y+2.228);
  }
  for(const x of [1104.922,1115.721])manhole(x,-318.256,.151);
  for(const y of [-284.344,-292.766])manhole(1091.677,y,.151);
}
export function surreySite() {
  group('萨里中心导视牌、街角步道与庭院 · Surrey Place sign, footway, playground and parking');
  parking();bend();stonePlanter();sign();playYard();
}
