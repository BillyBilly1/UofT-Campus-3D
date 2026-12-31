// 172 has a red brick interior and white shelving. The 187 window holds
// a bread rack beside a patty warmer. Exact arrangement and stock vary.
import {B,v,tri,quad,rod,pipe,panel,under,paint,lit,iron,wall,cream,brass,
  satin,zinc,maple,fir,glass} from './detail.js';
import {bag,bun,turned,jar,scale,lamps} from './baldwin-stock.js';

// A cut sector with its own rind and two exposed faces. Pitch the trays
// forward on the lower shelves so both the crumb and crust are visible.
function portion(x,y,z,r,h,angle,spread,tilt,skin,core,fluted=false){
  const n=fluted?14:Math.ceil(spread*2.8);
  const centre=v(x,y,z+tilt*r);
  const p=(i,t,k=1)=>{
    const a=angle+spread*(i/n-.5),d=Math.sin(a)*r*k;
    return v(x+Math.cos(a)*r*k,y+d,centre.z+d*tilt+t);
  };
  const top=centre.add(v(0,0,h));
  for(let i=0;i<n;i++){
    const b=fluted?.91:1;tri(centre,p(i+1,0,b),p(i,0,b),core);
    if(fluted){
      const crimp=j=>p(j,h*.48,j%2?.946:1.017);
      quad(p(i,0,.91),p(i+1,0,.91),crimp(i+1),crimp(i),skin);
      quad(crimp(i),crimp(i+1),p(i+1,h,.85),p(i,h,.85),skin);
      tri(top,p(i,h,.85),p(i+1,h,.85),core);
    }else{
      quad(p(i,0),p(i+1,0),p(i+1,h),p(i,h),skin);
      tri(top,p(i,h),p(i+1,h),core);
    }
  }
  for(const i of [0,n]){
    const a=p(i,0,fluted?.91:1),b=p(i,h,fluted?.85:1);
    if(i)quad(a,centre,top,b,core);else quad(centre,a,b,top,core);
    if(fluted){
      const c=p(i,h*.48,1.017);
      if(i)tri(a,b,c,skin);else tri(a,c,b,skin);
    }
  }
}
function wheel(x,y,z,r,h,m,c){
  turned(x,y,z,r,r,[[0,.91],[.018,1],[h*.4,1,m],[h*.57,1],[h-.012,1],[h,.94,c]],c,12);
}
export function cheeseCase(l,r,z){
  const c=(l+r)/2;
  B(l+.044,.292,z,r-.041,1.153,.994,paint.wine);
  for(const [h,y]of [[1.017,.271],[1.427,.413],[1.918,.615]]){
    B(l+.064,y,h-.036,r-.058,1.106,h,cream);
    B(l+.061,y-.018,h-.061,r-.059,y+.011,h-.033,brass);
    under(l+.128,r-.126,y+.024,y+.11,h-.037,lit.white,true);
  }
  for(const a of [l+.077,c-.043,r-.074])B(a-.018,.961,.984,a+.018,1.064,2.042,fir);
  for(const [dx,y,h,radius,direction,spread,skin,core]of [
    [.32,.55,1.017,.207,-2.11,1.14,paint.red,paint.ivory],
    [.582,.57,1.017,.223,-1.402,2.739,paint.wine,paint.yellow],
    [.913,.58,1.017,.201,-.815,1.26,wall.brown,paint.cream],
    [1.996,.443,1.017,.226,1.847,4.882,paint.orange,paint.cream],
    [.325,.746,1.427,.224,-1.735,3.598,paint.ink,paint.gold],
    [1.782,.764,1.427,.213,-1.013,2.428,paint.red,cream],
    [1.118,.827,1.918,.185,-1.894,2.8,paint.bottle,cream],
    [2.052,.884,1.918,.222,-1.391,1.285,wall.ox,paint.yellow],
  ]) portion(l+dx,y,h,radius,.148,direction,spread,.162,skin,core);
  for(const [dx,y,z,radius,h,col,m]of [
    [1.421,.562,1.017,.187,.159,paint.red,cream],[1.407,.558,1.176,.136,.128,paint.blue,cream],
    [.816,.672,1.427,.201,.184,paint.ink,paint.gold],[.84,.673,1.611,.159,.133,paint.bottle,paint.ivory],
    [2.154,.743,1.427,.148,.217,paint.red,paint.gold],
    [.395,.857,1.918,.184,.187,paint.wine,cream],[1.548,.864,1.918,.164,.121,paint.red,paint.mango]
  ]) wheel(l+dx,y,z,radius,h,col,m);
  // Rind curls on a low marker board below the price sheet.
  B(l+.996,.329,1.426,l+1.554,.898,1.469,maple);
  portion(l+1.146,.658,1.469,.139,.192,-1.623,2.341,.111,paint.red,cream);
  portion(l+1.401,.609,1.469,.099,.134,-.921,1.447,.069,paint.blue,paint.ivory);
  B(l+1.242,.346,1.46,l+1.49,.369,1.561,paint.ink);
  panel(l+1.272,l+1.462,.34,1.495,1.529,cream);
  // Carving board, scale and stored rounds behind the stepped display.
  B(l+.112,1.762,z,r-.063,2.581,1.584,maple);
  B(l+.065,1.696,1.554,r-.056,2.592,1.656,wall.sand);
  scale(r-.451,2.007,1.656);
  B(l+.104,2.289,2.125,c+.475,2.626,2.171,fir);
  for(const [i,m]of [paint.bottle,paint.wine,paint.orange,paint.maroon].entries())
    jar(l+.243+.183*i,2.451,2.171,.079,.183+.033*(i%3),m);
  wheel(c+.158,2.391,2.171,.145,.11,paint.blue,cream);
}
function baguette(x,y,z,dx,h){
  const axis=(u)=>v(x+dx*u,y+.218*u,z+h*u);
  rod(axis(0),axis(.93),.053,wall.honey,7,.065);
  rod(axis(.93),axis(1),.065,paint.gold,7,.027);
  for(const k of [.44,.618,.802])rod(axis(k).add(v(-.033,-.058,-.022)),axis(k).add(v(.034,-.062,.021)),.012,paint.ivory,4);
}
function loaf(x,y,z,m,h=.128){
  bun(x,y,z,.157,.109,h,m);
  for(const d of [-1,1])rod(v(x-.066,y-.064*d,z+h*.866),v(x+.067,y+.064*d,z+h*.866),.014,paint.ivory,4);
}
function tart(x,y,z,m){
  turned(x,y,z,.087,.087,[[0,.76],[.058,1],[.072,.98]],wall.honey,9);
  pipe(x,y,z+.069,z+.078,.068,cream,9);
  for(const [a,b]of [[-.026,0],[.027,.023],[.015,-.025]])bun(x+a,y+b,z+.078,.022,.023,.032,m);
}
export function blackbird(l,r,z,t){
  const left=l<1,c=(l+r)/2;
  for(let i=0;i<13;i++){
    const h=.976+i*.14;
    for(let x=l+(i%2?-.209:0);x<r-.023;x+=.423)
      B(Math.max(l,x),2.634,h,Math.min(x+.411,r),2.662,h+.131,i%4?wall.brick:wall.rust);
  }
  // The high white bakery rack, partial on the pastry side.
  const limit=left?r-.065:r-.533;
  for(const x of [l+.086,limit])B(x-.031,1.847,z,x+.031,2.596,2.443,cream);
  for(const h of [1.24,1.655,2.068,2.412]){
    B(l+.065,1.831,h-.041,limit,2.621,h,paint.white);
    under(l+.112,limit-.066,1.851,1.911,h-.043,lit.white,true);
    if(h>2.4)continue;
    const n=left?4:3;
    for(let j=0;j<n;j++){
      const x=l+.276+j*.349;
      if(!left&&h===1.655)bag(x,2.055,h,.242,.28+.043*j,wall.sand,j?paint.ink:paint.wine);
      else{
        loaf(x,2.049+.025*(j%3),h,(h>2||j===1)?wall.honey:wall.brown);
        if(j===2||h===1.24)loaf(x+.014,2.062,h+.124,wall.sand,.101);
      }
    }
  }
  if(left){
    B(l+.054,.337,z,r-.066,1.341,.786,maple);
    for(let x=l+.096;x<r-.078;x+=.151)B(x-.022,.323,z+.032,x+.017,.351,.779,fir);
    B(l+.046,.287,.78,r-.058,1.367,.846,wall.sand);
    for(const [dx,h,y,f]of [[.199,.813,.529,-.045],[.317,.948,.74,-.116],[.429,.842,.501,.061],
      [.557,1.021,.642,.146],[.618,.736,.496,.163],[.296,.785,.506,.028]]){
      baguette(l+dx,y,.846,f,h);
    }
    for(const x of [l+.119,l+.643])B(x-.018,.364,.844,x+.018,1.014,1.247,fir);
    for(const h of [.882,1.016,1.149])B(l+.093,.359,h,l+.67,.427,h+.074,maple);
    for(const [dx,y,h]of [[.912,.574,.846],[1.293,.486,.846],[1.127,.886,.846],[1.335,.819,.96]]){
      loaf(l+dx,y,h,h>.9?wall.honey:wall.brown,.145);
    }
    B(c+.074,1.104,.846,r-.092,1.292,1.064,fir);
    for(const [j,m]of [wall.ox,paint.mango,paint.maroon].entries())jar(c+.194+j*.174,1.192,1.064,.077,.197,m);
  }else{
    B(l+.099,.416,z,r-.133,1.251,.759,cream);
    B(l+.078,.318,.751,r-.084,1.339,.814,maple);
    for(const x of [l+.107,r-.117])B(x-.019,.372,.802,x+.019,1.284,1.613,cream);
    for(const [h,y] of [[.84,.36],[1.168,.476],[1.561,.629]]){
      B(l+.085,y,h-.037,r-.101,1.247,h,satin);
      B(l+.085,y-.019,h-.058,r-.104,y,h-.011,cream);
      under(l+.129,r-.149,y+.018,y+.07,h-.04,lit.white,true);
    }
    for(const [i,m]of [paint.maroon,paint.red,paint.mango,wall.brown,paint.wine,paint.maroon].entries())
      tart(l+.242+i*.236,.561+(i%2)*.059,.84,m);
    for(const [dx,y] of [[.324,.677],[.718,.727],[.536,.966]])bun(l+dx,y,1.168,.164,.094,.115,wall.honey);
    for(const [dx,m]of [[1.097,wall.brown],[1.395,paint.ivory]]){
      turned(l+dx,.81,1.168,.136,.136,[[0,.91],[.071,1,cream],[.099,1],[.188,.992],[.201,.939,cream]],m,10);
      bun(l+dx,.793,1.369,.04,.042,.043,paint.red);
    }
    panel(l+.106,r-.109,.344,.811,1.553,glass);
    lamps([r-.32],1.431,t,1.982,paint.black);
  }
}
export function goldenPatty(l,r,z,t){
  const k=l+1.184;
  // Narrow loaves on wooden slats. The other side contains semicircular
  // pies, stamped along the curved edge and held above the heat tray.
  for(const x of [l+.089,k-.067])B(x-.032,.48,z,x+.026,1.392,2.216,fir);
  for(const [s,h]of [.781,1.133,1.512,1.915,2.203].entries()){
    B(l+.073,.323,h-.057,k-.069,1.437,h,maple);
    if(s===4)break;
    for(let i=0;i<3;i++){
      const x=l+.265+i*.305;
      if(s===3&&i===1)continue;
      bun(x,.614+.089*(i%2),h,.132,.237,.158,s%2?wall.sand:wall.honey);
      if(i===0&&s<3)bun(x,.655,h+.149,.113,.215,.135,wall.honey);
    }
    B(l+.105,.349,h+.024,k-.108,.377,h+.066,brass);
  }
  B(k+.069,.423,z,r-.082,1.463,.852,paint.bottle);
  B(k+.039,.278,.84,r-.064,1.495,.933,satin);
  for(const x of [k+.095,r-.119])B(x-.034,.329,.91,x+.033,1.33,1.961,zinc);
  B(k+.057,.313,1.872,r-.085,1.366,2.011,paint.green);
  for(const h of [.953,1.242,1.551,1.883]){
    B(k+.083,.334,h-.041,r-.114,1.269,h,satin);
    under(k+.147,r-.174,.359,.579,h-.043,lit.gold,true);
    if(h>1.8)break;
    const line=h<1?0:h<1.5?1:2;
    const samples=[
      [[.321,.612,.161,-1.434],[.637,.641,.146,-1.947],[1.159,.598,.114,-1.19],[1.498,.697,.176,-2.17]],
      [[.331,.713,.149,-1.774],[.648,.647,.15,-1.54],[1.609,.639,.114,-.963]],
      [[.619,.715,.169,-2.002],[.988,.579,.142,-1.071],[1.559,.654,.163,-1.324]]
    ][line];
    for(const [i,[d,y,v,a]] of samples.entries()){
      portion(k+d,y,h,v,.067,a,Math.PI,.425,wall.honey,[paint.mango,paint.yellow,wall.gold][(line+i)%3],true);
      if(i%2===0)portion(k+d+.023,.989,h,v*.901,.059,-a+Math.PI,Math.PI,.308,wall.honey,paint.mango,true);
    }
    if(line===1){
      B(k+.927,.441,h,k+1.364,.892,h+.036,cream);
      for(const d of [.983,1.138,1.287])bun(k+d,.712,h+.036,.073,.134,.109,wall.honey);
      B(k+.963,.392,h+.018,k+1.172,.449,h+.087,maple);
      panel(k+.977,k+1.161,.389,h+.031,h+.072,cream);
    }else{
      const d=line?.216:.852;
      B(k+d,.41,h,k+d+.12,.582,h+.069,paint.ivory);
      panel(k+d+.027,k+d+.096,.404,h+.011,h+.058,line?paint.green:paint.red);
    }
  }
  panel(k+.109,r-.116,.32,.93,1.873,glass);
  B(k+.147,.306,1.929,k+.171,.316,1.965,lit.red);
  B(l+.047,1.873,z,r-.055,2.587,1.324,wall.cream);
  B(l+.067,2.254,2.11,r-.139,2.611,2.177,wall.brown);
  for(const [x,w,h,m]of [[.294,.23,.294,paint.green],[.624,.254,.373,paint.red],
      [1.797,.215,.266,paint.mango],[2.149,.224,.359,paint.green],[2.421,.244,.336,paint.yellow]])
    bag(l+x,2.432,2.177,w,h,wall.sand,m);
  lamps([k+.147,r-.421],1.253,t,2.214,paint.yellow);
}
