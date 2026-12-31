// Individual street windows in the surveyed ground-floor openings. These
// are illustrative inhabited-room fittings, not a record of occupants.
// All units below are in metres, independent of the door collision mask.
import {B,v,rod,pipe,quad,ellipse,paint,wall,panel,zinc,brass,glow,cream,
  ash,iron,fir,maple,limestone,lead} from './detail.js';

const stations={
  '141052/3':['D41','D41pot','D41curtain','D41table'],
  '141271/1':['D52','D50'],'140947/5':['D44'],
  '140911/8':['V163'],'140911/12':['V159'],'140911/14':['V159side'],
  '140967/4':['B82'],'140967/8':['B80'],'141227/5':['B70'],
  '141294/15':['D69','D71','D71side','D73'],
  '140966/1':['D37','D39'],'141107/5':['D35'],'140947/3':['D46'],
  '141274/15':['D42'],'141020/0':['V151','V149'],'141019/11':['V155','V153'],
  '140911/10':['V161'],'141034/10':['V178','V180'],'141037/0':['V182','V182side'],
  '141268/5':['B95','B97'],'141265/25':['B87','B89'],'141265/29':['B91'],
  '141265/33':['B93'],'141043/14':['B83','B85'],'141266/29':['B75'],
  '141266/31':['B77','B79','B81'],'141025/3':['B65','B67'],
  '140924/1':['B90','B88','B88side'],'140924/5':['B86'],
  '141226/3':['B78','B76'],'141228/5':['B74','B72'],
  '141233/3':['schoolBook','schoolDesk'],
  '141273/2':['churchNotice','churchSeats','churchShelves'],
  '141017/1':['V181'],'141017/11':['V183'],
};
export const parlour=(id,i,j)=>stations[id+'/'+i]?.[j];

export function fitParlour(key,l,r,z,t,back){
  const w=r-l,c=(r+l)/2,h=t-z;
  const {bottle,indigo,maroon,ivory,spruce}=paint;
  function tallCase(a,b,m,levels,bindings){
    B(a,back-.133,z,b,back-.026,t-.207,m);
    for(const x of [a,b-.052])B(x,back-.448,z,x+.052,back-.098,t-.201,m);
    const width=b-a-.153;
    for(let j=0;j<levels;j++){
      const height=z+.159+j*.35;
      B(a,back-.448,height,b,back-.119,height+.046,m);
      let x=a+.074;
      for(let k=0;k<bindings.length;k++){
        const d=[.082,.064,.043,.073,.041,.094,.083][k%7];
        if(x+d>a+.074+width)break;
        const u=back-.421+.035*(k%2);
        B(x,u,height+.045,x+d,back-.137,height+[.246,.319,.291,.253][(j+k)%4],bindings[(k+j)%bindings.length]);
        if(k%3===1)panel(x,x+d,u-.003,height+.092,height+.103,cream);
        x+=d+.009;
      }
    }
  }
  function desk(a,b,d,k,m){
    B(a,d,z+k-.074,b,d+.419,z+k,m);
    for(const x of [a+.039,b-.093])B(x,d+.053,z,x+.053,d+.361,z+k-.061,m);
  }
  function lamp(x,d,k,m,base=brass){
    if(k>z+.04)pipe(x,d,z,k,.029,base,6);
    pipe(x,d,k,k+.048,.119,base,10);
    pipe(x,d,k,k+.427,.017,base,6);
    rod(v(x,d,k+.336),v(x,d,k+.588),.186,m,11,.106);
    pipe(x,d,k+.319,k+.342,.158,glow,9);
  }
  function plant(x,d,k,scale,m){
    rod(v(x,d,k),v(x,d,k+.184*scale),.082*scale,m,9,.128*scale);
    pipe(x,d,k+.165*scale,k+.204*scale,.136*scale,m,9);
    for(const [dx,dy,rise] of [[-.183,.121,.53],[.094,-.037,.764],[.219,.099,.42],
      [-.073,-.114,.439],[-.141,.044,.647],[.182,-.081,.569]]){
      const a=v(x,d,k+.174*scale),b=v(x+dx*scale,d+dy*scale,k+rise*scale);
      rod(a,b,.039*scale,dx>0?paint.green:spruce,6,.009);
      // Turn long leaves toward the room where a reveal is close.
      const tip=Math.min(r-.024,Math.max(l+.024,b.x+.94*dx*scale));
      const p=b.add(v((tip-b.x)*.39,0,.041*scale)),q=b.add(v(tip-b.x,.051,.044));
      quad(b,p.add(v(0,-.03,.053)),q,p.add(v(0,.023,-.023)),bottle);
    }
  }
  function shade(a,b,depth,n,m){
    for(let j=0;j<n;j++){
      const y=t-.052-j*.085;
      B(a,depth,y-.026,b,depth+.059,y+.011,m);
    }
    for(const x of [a+.055,b-.055])pipe(x,depth+.035,t-n*.085,t,.007,iron,4);
  }
  function drape(a,b,drop,m){
    const n=9;
    for(let i=0;i<n;i++){
      const x=a+(b-a)*i/n,x1=a+(b-a)*(i+1)/n;
      const d=i%2?.278:.344,e=i%2?.344:.278;
      quad(v(x,d,t-drop+.026*Math.sin(i)),v(x1,e,t-drop+.021*Math.sin(i+1)),
        v(x1,e,t),v(x,d,t),m);
    }
  }
  function print(x,y,k,width,height,frame,lining){
    B(x-width/2,y,k,x+width/2,y+.029,k+height,frame);
    panel(x-width/2+.04,x+width/2-.04,y-.004,k+.044,k+height-.04,cream);
    panel(x-width*.33,x+width*.33,y-.013,k+.103,k+height-.131,lining);
  }
  function pane(divisions,high,m){
    const f=t-high;
    B(l,.054,f,r,.149,f+.039,m);
    for(let i=1;i<divisions;i++){
      const u=l+w*i/divisions;
      B(u-.014,.055,f,u+.014,.119,t,m);
    }
  }
  function bench(a,b,m,pad){
    B(a,.917,z,b,1.324,z+.456,m);
    B(a+.065,.66,z,b-.046,1.16,z+.169,pad);
    for(const x of [a+.095,b-.417])B(x,.789,z+.161,x+.314,1.041,z+.429,pad);
  }
  function taskLamp(x,m){
    const a=v(x,.747,z+.493),b=v(x-.131,.812,z+.942),d=v(x+.162,.796,z+1.116);
    pipe(x,.747,z+.449,z+.51,.086,m);rod(a,b,.017,m,5);rod(b,d,.017,m,5);
    rod(d,d.add(v(.042,-.038,-.158)),.037,m,8,.114);
  }
  function boxSill(a,b,m){
    B(a,-.191,z-.275,b,.008,z-.119,m);
    B(a-.034,-.227,z-.136,b+.033,.018,z-.087,limestone);
    for(const x of [a+.091,b-.172]){
      B(x,-.173,z-.384,x+.088,-.009,z-.262,m);
      B(x-.041,-.18,z-.312,x+.129,.022,z-.249,cream);
    }
  }
  function clock(x,y,k){
    B(x-.164,y,z,x+.164,y+.141,k+.844,fir);
    ellipse(x,y-.011,k+.639,.273,.273,cream,10);
    rod(v(x,y-.022,k+.641),v(x-.043,y-.023,k+.711),.01,iron,4);
    rod(v(x,y-.023,k+.641),v(x+.074,y-.023,k+.667),.008,iron,4);
    ellipse(x,y-.012,k+.197,.125,.154,brass,8);
    pipe(x,y-.013,k+.206,k+.484,.009,brass,5);
  }
  // Each part stays in its respective opening. The order is the order
  // along its own survey edge and may be right-to-left in street view.
  // Inset the frame in the plaster and set its hanging wire against
  // the back face. Both sizes fit the real room width and ceiling.
  function hanging(a,k,w,h,finish){
    const by=back-.054;
    print(a,by,z+k,w,h,fir,finish);
    for(const s of [-1,1])rod(v(a+s*w*.361,by+.021,z+k+h*.807),
      v(a,back-.009,z+k+h+.051),.006,brass,4);
  }
  function folded(a,b,d,k,m){
    B(a,d,z+k,b,d+.211,z+k+.036,m);
    B(a+.041,d-.004,z+k+.036,b-.018,d+.21,z+k+.092,ivory);
    B(a+.016,d-.014,z+k+.093,b-.061,d+.183,z+k+.122,m);
  }
  switch(key){
    case 'D41':
      tallCase(l+.062,c-.183,maple,4,[wall.gold,wall.warm,spruce,ivory,lead,iron]);
      desk(c-.101,r-.051,.628,.45,fir);taskLamp(c+.168,iron);
      folded(c+.552,r-.158,.736,.45,maroon);break;
    case 'D41pot':
      plant(c,.631,z,1.54,bottle);shade(l,r,.304,3,cream);break;
    case 'D41curtain':
      drape(l,l+.39,h-.052,wall.sand);drape(r-.238,r,h-.032,ivory);
      hanging(c+.035,.521,.54,.69,indigo);break;
    case 'D41table':
      desk(l+.092,r-.099,.563,.373,fir);lamp(c,.782,z+.373,ivory);break;
    case 'D52':
      drape(r-.358,r,h-.104,ivory);
      desk(l+.059,r-.212,.487,.211,lead);
      plant(l+.413,.703,z+.211,1.343,spruce);
      plant(c+.238,.728,z+.211,.81,maroon);
      hanging(c+.087,.662,.633,.58,wall.honey);break;
    case 'D50':
      tallCase(c-.229,r-.072,fir,3,[maroon,ivory,brass,iron,bottle,wall.rose]);
      bench(l+.086,c-.285,wall.red,wall.honey);
      shade(c,r,.352,6,ivory);break;
    case 'D44':
      desk(l+.125,c+.331,.554,.451,maple);taskLamp(l+.574,bottle);
      folded(l+.877,c+.206,.653,.451,ash);
      drape(r-.344,r,h-.082,maroon);plant(r-.525,1.144,z,1.44,ivory);break;
    case 'V163':
      hanging(c-.314,.781,.821,.562,spruce);
      bench(l+.171,c+.283,indigo,ivory);
      drape(l,l+.366,h-.098,wall.sand);
      lamp(r-.383,.712,z+.418,ivory);break;
    case 'V159':
      shade(l,r,.317,5,maple);
      desk(l+.071,r-.054,.638,.45,iron);taskLamp(c-.049,maroon);break;
    case 'V159side':
      drape(r-.389,r,h-.061,wall.honey);
      tallCase(l+.197,c+.391,maple,4,[wall.rose,lead,spruce,brass,cream,ivory,indigo]);break;
    case 'B77':
      bench(c-.09,r-.161,fir,wall.gold);
      hanging(c+.289,.668,.563,.484,wall.rose);
      plant(l+.456,.567,z,1.732,lead);shade(l,c,.296,5,zinc);break;
    case 'B82':
      drape(l,l+.241,h-.034,wall.rose);
      desk(l+.287,r-.088,.584,.45,fir);taskLamp(c+.09,brass);break;
    case 'B80':
      shade(l,c,.34,11,ivory);shade(c,r,.34,5,ivory);
      bench(l+.095,c-.093,wall.honey,maroon);clock(c+.311,.962,z+.072);
      plant(r-.417,.718,z,1.03,bottle);break;
    case 'B74':
      tallCase(l+.061,c-.087,fir,3,[lead,bottle,wall.warm,maroon,ivory]);
      desk(c+.013,r-.058,.723,.381,ash);
      folded(c+.186,r-.209,.884,.381,indigo);drape(r-.214,r,h-.017,cream);break;
    case 'B70':
      drape(l,l+.358,h-.027,ivory);drape(r-.491,r,h-.117,wall.sand);
      bench(c-.687,c+.551,spruce,ivory);lamp(l+.416,.802,z+.519,wall.gold);
      hanging(c+.191,.608,.731,.483,maroon);break;
    case 'D69':
      tallCase(l+.053,c+.068,fir,4,[maroon,ash,cream,maple,indigo,bottle,wall.red,cream,lead]);
      bench(c+.132,r-.086,indigo,cream);pane(6,.366,cream);
      boxSill(l+.064,r-.063,wall.rust);break;
    case 'D71':
      drape(l,l+.317,h-.042,ivory);drape(r-.319,r,h-.081,ivory);
      desk(l+.321,r-.392,.647,.512,fir);lamp(c+.35,.83,z+.511,wall.sand);
      print(c-.291,back-.096,z+.938,.818,.691,fir,wall.rose);break;
    case 'D71side': shade(l,r,.329,6,cream);plant(c,.481,z,1.298,wall.ox);break;
    case 'D73':
      tallCase(l+.18,r-.13,maple,4,[ivory,bottle,wall.rose,lead,maroon,ash,wall.gold]);
      shade(l,r,.318,4,wall.honey);pane(3,.29,cream);break;
    case 'D37':
      shade(l,c-.423,.364,8,ash);desk(l+.142,r-.331,.439,.453,iron);
      taskLamp(l+.406,indigo);print(c+.309,.666,z+.459,.632,.477,lead,ash);
      plant(r-.312,.871,z,.947,wall.warm);pane(3,.31,indigo);break;
    case 'D39':
      tallCase(c-.305,r-.061,maple,4,[wall.red,lead,ash,cream,maroon,bottle,indigo,fir]);
      plant(l+.44,.541,z,1.543,cream);lamp(c-.419,.826,z,maroon);
      boxSill(l+.081,c-.061,limestone);break;
    case 'D35':
      shade(l,r,.327,11,wall.sand);bench(l+.147,r-.126,wall.ox,ivory);
      plant(r-.309,.497,z,.866,spruce);break;
    case 'D46':
      drape(r-.479,r,h-.112,wall.plum);desk(l+.116,r-.387,.681,.446,maple);
      lamp(l+.498,.863,z+.442,cream);clock(c+.281,.804,z+.446);
      pane(5,.347,spruce);boxSill(l+.049,r-.051,wall.grey);break;
    case 'D42':
      tallCase(l+.047,l+.943,lead,3,[iron,indigo,lead,ash,cream]);
      desk(c-.306,r-.162,.597,.607,ash);print(c+.371,.787,z+.606,.871,.586,iron,zinc);
      shade(l,r,.33,4,cream);break;
    case 'V151':
      pane(4,.381,bottle);drape(l,l+.318,h-.057,spruce);
      desk(c-.529,r-.079,.616,.395,maple);plant(c-.28,.756,z+.393,1.433,wall.rust);
      plant(r-.319,.791,z+.393,.843,ivory);break;
    case 'V149':
      bench(l+.059,c+.134,cream,wall.honey);lamp(r-.464,.936,z+.076,maroon);
      print(c,back-.09,z+.701,.961,.785,brass,indigo);
      drape(r-.265,r,h-.03,ivory);boxSill(l+.044,r-.067,wall.rose);break;
    case 'V155':
      desk(l+.125,r-.15,.698,.454,fir);taskLamp(c+.201,iron);
      tallCase(l+.082,l+.563,iron,4,[cream,lead,ash,indigo]);
      pane(2,.422,wall.brown);break;
    case 'V153':
      drape(l,l+.217,h-.122,ivory);drape(r-.224,r,h-.111,ivory);
      desk(l+.167,r-.147,.571,.176,maple);lamp(l+.468,.754,z+.172,wall.honey);
      print(c+.229,.797,z+.176,.519,.622,maroon,bottle);break;
    case 'V161':
      tallCase(r-.996,r-.099,fir,4,[cream,maple,wall.red,maroon,lead,spruce]);
      plant(l+.486,.449,z,1.623,wall.rose);plant(c-.255,.712,z,.891,ash);
      shade(l,r,.31,3,cream);boxSill(c,r-.041,wall.grey);break;
    case 'V178':
      pane(6,.396,iron);bench(l+.102,r-.154,indigo,wall.rose);
      print(c-.198,back-.11,z+.869,.559,.561,cream,maroon);
      drape(r-.354,r,h-.059,wall.sand);break;
    case 'V180':
      desk(l+.149,r-.121,.719,.347,maple);clock(c-.387,.81,z+.347);
      lamp(c+.42,.924,z+.347,ivory);shade(l,c,.318,7,cream);break;
    case 'V182': shade(l,r,.352,8,lead);lamp(c,.619,z+.211,wall.honey);break;
    case 'V182side':drape(r-.306,r,h,cream);plant(c-.079,.597,z,1.432,maroon);break;
    case 'B95':
      tallCase(l+.074,r-.362,spruce,4,[maple,lead,wall.red,ash,indigo,ivory,cream,fir]);
      drape(r-.317,r,h-.018,ivory);pane(4,.343,cream);break;
    case 'B97':
      desk(l+.067,r-.092,.738,.457,lead);taskLamp(c-.419,maroon);
      print(c+.213,.975,z+.461,.614,.556,fir,ash);
      boxSill(l+.062,r-.087,wall.warm);break;
    case 'B87':
      drape(l,l+.287,h-.044,cream);drape(r-.278,r,h-.037,cream);
      bench(l+.239,c+.343,wall.honey,maroon);
      plant(r-.399,.721,z,1.317,spruce);pane(3,.278,iron);break;
    case 'B89':
      shade(l,c,.287,12,wall.gold);shade(c,r,.298,7,wall.gold);
      lamp(c+.318,1.017,z+.236,ivory);desk(l+.133,c-.04,.543,.251,ash);break;
    case 'B91':
      desk(l+.141,r-.17,.636,.282,maple);
      for(const [u,k,m] of [[l+.359,1.334,ivory],[c,.861,wall.ox],[r-.466,1.089,indigo]])plant(u,.821,z+.28,k,m);
      pane(6,.371,iron);boxSill(l+.067,r-.072,wall.honey);break;
    case 'B93': clock(c+.171,.817,z+.053);drape(l,l+.203,h-.146,maroon);pane(2,.325,cream);break;
    case 'B83':
      shade(l,r,.296,5,cream);desk(l+.084,r-.107,.471,.45,fir);
      print(c-.254,.658,z+.458,.614,.414,lead,ash);taskLamp(c+.311,bottle);break;
    case 'B85':
      tallCase(l+.736,r-.053,fir,4,[wall.sand,bottle,ash,maroon,lead,cream,ivory]);
      lamp(l+.456,.78,z,paint.rose);pane(4,.415,cream);break;
    case 'B75':
      desk(l+.149,c+.652,.688,.34,maple);
      print(c,.787,z+.341,.769,.598,iron,wall.rose);
      drape(l,l+.421,h-.026,ivory);lamp(r-.36,.792,z+.074,indigo);break;
    case 'B79':
      tallCase(l+.105,c+.037,maple,3,[wall.honey,cream,ash,lead,maroon]);
      bench(c+.127,r-.079,spruce,wall.gold);shade(l,c,.317,4,ivory);
      boxSill(l+.036,c,wall.red);break;
    case 'B81':
      drape(l,l+.412,h-.107,wall.rose);drape(r-.358,r,h-.075,wall.rose);
      desk(l+.472,r-.453,.841,.265,fir);clock(c,.938,z+.266);pane(6,.312,cream);break;
    case 'B65':
      drape(l,l+.384,h-.057,maroon);
      print(c,back-.104,z+.721,.946,.762,fir,ash);
      bench(l+.211,r-.526,spruce,ivory);lamp(r-.327,.741,z+.093,wall.sand);break;
    case 'B67':
      pane(3,.312,ivory);shade(c,r,.331,9,ivory);
      desk(l+.141,r-.104,.658,.446,fir);plant(c-.289,.89,z+.446,1.303,bottle);
      plant(r-.377,.811,z+.446,.674,wall.ox);break;
    case 'B90':
      tallCase(l+.381,c+.251,maple,4,[paint.rose,lead,cream,wall.honey,maroon,indigo]);
      lamp(r-.464,.521,z+.157,indigo);shade(l,r,.324,3,zinc);break;
    case 'B88':
      shade(l,l+.762,.34,12,limestone);shade(c+.48,r,.34,9,limestone);
      desk(l+.413,r-.244,.706,.459,fir);taskLamp(c-.244,brass);
      print(c+.286,back-.186,z+.839,.357,.481,cream,spruce);break;
    case 'B88side':plant(c,.564,z,1.281,wall.rose);pane(2,.293,iron);break;
    case 'B86':
      drape(l,l+.32,h-.091,ivory);drape(r-.522,r,h-.058,ivory);
      desk(l+.366,r-.492,.696,.283,maple);plant(c-.332,.809,z+.281,1.278,maroon);
      lamp(c+.473,.881,z+.286,wall.honey);pane(3,.385,bottle);break;
    case 'B78':
      drape(r-.315,r,h-.035,cream);clock(l+.449,.812,z+.178);
      print(c+.181,back-.094,z+.708,.573,.714,maple,wall.honey);pane(5,.313,bottle);break;
    case 'B76':
      desk(l+.072,r-.133,.64,.452,fir);taskLamp(c-.471,zinc);
      tallCase(c+.426,r-.078,lead,3,[ivory,wall.red,maroon,fir]);
      print(c+.065,.897,z+.451,.529,.471,iron,ash);break;
    case 'B72':
      pane(4,.348,cream);bench(l+.158,c+.263,maroon,wall.honey);
      plant(r-.389,.559,z,1.317,ivory);shade(l,r,.288,4,cream);
      boxSill(c-.187,r-.038,wall.red);break;
    case 'churchNotice':
      // Brass-bound notice case above an inclined rack of leaflets.
      print(c,back-.091,z+.912,w-.177,1.294,maple,spruce);
      for(const [x,k,b,h,m]of [[l+.319,1.168,.284,.43,ivory],[l+.686,1.491,.311,.45,ash],[r-.58,1.109,.277,.297,cream]])
        panel(x,x+b,back-.109,z+k,z+k+h,m);
      B(l+.149,.724,z,r-.148,1.31,z+.479,fir);
      for(const x of [l+.142,r-.19])B(x,.455,z+.219,x+.044,.938,z+.647,maple);
      for(let i=0;i<3;i++){
        const y=.463+.139*i,u=z+.317+i*.163;
        B(l+.119,y,u,r-.113,y+.174,u+.089,maple);
        for(let j=0;j<4;j++){
          const x=l+.19+.304*j;
          B(x,y+.08,u+.086,x+.233,y+.112,u+.301,[bottle,cream,indigo,ash][(i+j)%4]);
        }
      }
      break;
    case 'churchSeats':
      shade(l,r,.357,6,ash);
      for(const x of [l+.482,c-.122,r-.627]){
        B(x-.321,.547,z+.326,x+.321,1.093,z+.402,maple);
        B(x-.304,.552,z+.396,x+.302,1.024,z+.461,spruce);
        B(x-.305,1.071,z+.523,x+.301,1.148,z+.931,fir);
        for(const u of [x-.292,x+.246]){
          B(u,.562,z,u+.046,.612,z+.357,brass);
          B(u,1.031,z,u+.046,1.088,z+.933,brass);
        }
      }
      print(c,back-.048,z+1.09,1.602,.691,fir,wall.sand);
      break;
    case 'churchShelves':
      tallCase(l+.137,c+.106,maple,5,[indigo,maroon,cream,fir,ash,bottle]);
      desk(c+.313,r-.137,.784,.711,maple);
      print(c+.873,back-.066,z+1.394,.844,.939,brass,wall.rose);
      pane(4,.468,lead);
      break;
    case 'schoolBook':
      // Room beyond the sheltered school entrance. Contents are
      // interpreted from the use, no student or identifying text.
      tallCase(l+.121,r-.516,maple,5,[iron,lead,cream,spruce,wall.red,indigo,wall.sand,maroon,ash]);
      bench(c-.334,r-.132,fir,wall.gold);
      plant(l+.432,.679,z,1.46,bottle);
      pane(6,.471,iron);break;
    case 'schoolDesk':
      shade(c,r,.324,7,cream);shade(l,c,.347,3,cream);
      desk(l+.067,c+.433,.606,.572,ash);
      taskLamp(l+.652,iron);
      print(c-.323,back-.077,z+.818,.967,.597,fir,spruce);
      print(c+.404,back-.136,z+.602,.382,.747,maple,wall.sand);
      tallCase(r-.386,r-.047,fir,3,[maroon,spruce,cream]);break;
    case 'V181':lamp(c-.214,.748,z+.266,ivory);plant(r-.324,.531,z,.851,maroon);break;
    case 'V183':tallCase(l+.119,c+.342,maple,4,[wall.red,wall.gold,lead,indigo,ash]);drape(r-.294,r,h-.018,ivory);break;
    default: throw Error('Missing room at '+key);
  }
}
