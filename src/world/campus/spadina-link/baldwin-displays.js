// Shop identities from Toronto DineSafe and licensing, menu and trades
// from the merchants. Furniture and stock arrangements are interpretations.
// All shelving starts behind the real sash; a customer can see past the
// first case to the back rail and the preparation area.
import {bag,bun,turned,jar,squeeze,scale,lamps} from './baldwin-stock.js';
import {v,B,rod,pipe,panel,rail,stile,under,line,ellipse,arc,glass,shadow,
  paint,iron,ink,lead,satin,cream,maple,fir,oak,brass,lit,wall} from './market-joinery.js';

function bottle(x,y,z,m,lid){
  pipe(x,y,z,z+.174,.046,m,7);
  rod(v(x,y,z+.168),v(x,y,z+.197),.046,m,7,.019);
  pipe(x,y,z+.196,z+.234,.019,m,6);
  pipe(x,y,z+.226,z+.248,.023,lid,6);
  pipe(x,y,z+.044,z+.123,.047,cream,7);
}
function sandwich(x,y,z){
  pipe(x,y,z,z+.032,.122,cream,10);
  pipe(x,y,z+.032,z+.069,.095,paint.mango,10);
  pipe(x,y,z+.067,z+.118,.103,wall.honey,9);
  for(const [dx,dy,k]of [[.046,.033,.056],[-.033,-.027,.042],[.052,-.042,.05]])
    pipe(x+dx,y+dy,z+.079,z+.13,k,wall.gold,7);
  pipe(x,y,z+.131,z+.137,.107,paint.lime,9);
  rod(v(x,y,z+.135),v(x,y,z+.194),.097,paint.mango,11,.058);
  pipe(x,y,z+.192,z+.196,.063,paint.mango,9);
  pipe(x,y,z+.176,z+.257,.004,maple,4);
}
function fries(x,y,z){
  B(x-.046,y-.035,z,x+.046,y+.036,z+.119,paint.red);
  for(const [a,b,t] of [[-.022,0,.165],[.013,.006,.157],[.024,-.017,.187],[-.008,-.016,.18]])
    rod(v(x+a,y+b,z+.108),v(x+1.72*a,y+1.7*b,z+t),.009,paint.gold,4);
}
export function chef(l,r,z,t){
  const w=r-l,c=(r+l)*.5;
  if(w<1.2){
    // Pickup pass and the lighted order number strip to the right of the door.
    B(l,.542,z,r,1.187,.993,wall.ox);
    B(l,.488,.988,r,1.241,1.057,satin);
    B(l+.028,.426,1.644,r-.023,.493,1.961,ink);
    line('PICK UP',c,.417,1.802,w-.12,.081,lit.gold);
    for(const x of [c-.149,c+.127]){
      B(x-.092,.562,1.057,x+.089,.726,1.346,maple);
      B(x-.091,.56,1.304,x+.091,.609,1.348,oak);
      ellipse(x,.55,1.195,.084,.081,paint.red,9);
    }
    B(l+.029,1.291,z,r-.029,2.564,1.061,satin);
    for(const h of [1.078,1.521,2.006,2.472]){
      B(l+.016,1.421,h-.039,r-.012,2.567,h,paint.red);
      under(l+.061,r-.067,1.451,1.511,h-.043,lit.white,true);
      if(h>2.4)continue;
      for(const d of [-.146,.128]){
        if(h===1.521&&d<0)continue;
        bag(c+d,1.734,h,.218,d<0?.322:.261,wall.sand,paint.red);
      }
    }
    return;
  }
  // Shallow two-seat window rail with matching baskets, drink and hot sauce.
  B(l+.071,.337,.921,c-.131,.947,.983,maple);
  for(const x of [l+.239,c-.247]){
    B(x-.027,.411,z,x+.028,.883,.921,ink);
    // Two chrome-back stools on the narrow customer side of the rail.
    // The backrest connects to the seat, not the counter frame.
    const i=x<c-.252, u=i?x+.092:x-.072, y=i?1.065:1.037;
    pipe(u,y,z,z+.041,.137,iron,10);
    pipe(u,y,z+.037,.76,.033,satin,8);
    pipe(u,y,.726,.801,.157,paint.red,12);
    for(const hand of [-1,1]){
      const k=u+hand*.119;
      rod(v(k,y+.076,.78),v(k,1.122,1.209),.015,satin,6);
      rod(v(k,1.122,1.209),v(u,1.122,1.272),.016,satin,6);
    }
    B(u-.123,1.082,1.121,u+.123,1.146,1.223,paint.red);
    B(u-.082,1.076,1.152,u+.082,1.088,1.189,cream);
  }
  const x=l+.591;
  B(x-.291,.411,.983,x+.264,.82,1.017,paint.red);
  sandwich(x-.096,.601,1.017);
  fries(x+.108,.531,1.017);
  bottle(x+.424,.726,.986,paint.scarlet,paint.yellow);
  pipe(l+.249,.652,.983,1.181,.061,cream,8);
  pipe(l+.249,.652,1.18,1.195,.066,paint.red,9);
  // Two doors on the stainless fryer, wire baskets and sloping exhaust hood.
  const a=c-.046,b=r-.092;
  B(a,1.069,z,b,1.863,1.042,satin);
  for(let k=0;k<2;k++){
    const u=a+(.5+k)*(b-a)/2;
    panel(u-.317,u+.317,1.066,z+.024,.943,lead);
    B(u-.214,1.017,.851,u+.214,1.074,.885,ink);
    B(u-.26,1.148,1.042,u+.26,1.771,1.083,iron);
    for(let i=-3;i<=3;i++)B(u+.064*i-.005,1.181,1.071,u+.064*i+.005,1.715,1.119,satin);
    rod(v(u,1.213,1.099),v(u,.944,1.331),.031,paint.red,6);
    ellipse(u,.995,.997,.089,.089,iron,10);
  }
  // Plate rail between the fryers and the hood.
  B(a+.074,1.498,1.464,b-.089,2.027,1.511,iron);
  for(const x of [a+.106,b-.112])B(x-.023,1.724,1.041,x+.029,1.814,1.989,satin);
  for(const [j,m]of [paint.red,paint.mango,cream].entries())squeeze(a+.237+j*.147,1.619,1.511,m);
  for(let i=0;i<5;i++)pipe(b-.318,1.721,1.511+.044*i,1.547+.044*i,.167,cream,10);
  lamps([l+.47,c-.381],.784,t,2.082,paint.red);
  B(l+.073,1.274,z,c-.114,1.584,.862,wall.red);
  B(l+.082,1.513,.857,c-.125,1.579,1.293,paint.scarlet);
  for(let x=l+.156;x<c-.169;x+=.147)B(x,1.498,.924,x+.029,1.536,1.278,wall.ox);
  B(a-.049,.954,1.982,b+.036,2.014,2.19,satin);
  for(let x=a+.041;x<b-.092;x+=.087)B(x,.945,2.033,x+.029,.954,2.146,lead);
  under(a,b,1.081,1.192,1.979,lit.white,true);
  B(a+.244,1.441,2.154,b-.259,1.991,t,lead);
  // Condiment and paper service tray beside the short end of the pass.
  B(b-.423,.453,z,b-.029,1.008,.935,wall.ox);
  B(b-.451,.448,.928,b-.022,1.023,.986,satin);
  B(b-.382,.541,.985,b-.112,.742,1.169,ink);
  for(let i=0;i<9;i++){
    const h=1.125+i*.013;
    B(b-.349,.572+i*.008,h,b-.146,.723,h+.014,paint.ivory);
  }
  squeeze(b-.257,.876,.986,paint.yellow);
  for(const k of [1.352,1.732]){
    B(r-.062,.522,k,r-.026,1.41,k+.048,iron);
    for(let i=0;i<5;i++){
      const y=.611+i*.171;
      B(r-.071,y,k+.049,r-.033,y+.021,k+.133,satin);
    }
  }
  const u=l+.053,p=c-.097;
  B(u,1.622,1.312,p,1.717,2.218,ink);
  for(const [j,name]of ['FRIED CHICKEN','SANDWICHES','MAC & CHEESE','FRIES'].entries()){
    const h=2.067-j*.191;
    line(name,(u+p)*.5,1.605,h,p-u-.231,.092,j===0?lit.gold:cream,1,.007);
    panel(u+.059,p-.071,1.612,h-.081,h-.074,paint.red);
  }
}
// 174 is fitted as a deli, 176 with fresh cuts and a rotisserie.
// No rail or case bridges the two entrance recesses.
function link(x,y,z,m){
  turned(x,y,z,.053,.052,[[0,.36],[.03,.91],[.141,1],[.189,.38]],m,7);
}
function joint(x,y,t,h,w,m){
  const base=t-h;
  turned(x,y,base,w,w,[[0,.36],[h*.12,.83],[h*.43,1],[h*.67,.827],[h*.937,.345],[h,.284,cream]],m,10);
  for(const [a,k]of [[.15,.878],[.453,1],[.762,.675]])
    pipe(x,y,base+h*a,base+h*a+.014,w*k,paint.ivory,10);
  rod(v(x-w*.39,y-w*.782,base+h*.174),v(x-w*.243,y-w*.999,base+h*.418),.008,cream,4);
  rod(v(x-w*.243,y-w*.999,base+h*.418),v(x,y-w*.46,base+h*.899),.009,cream,4);
}
function plate(x,y,h,j){
  B(x-.19,y-.15,h,x+.19,y+.151,h+.039,paint.ivory);
  const z=h+.039;
  if(j===0){
    for(let i=-2;i<3;i++)rod(v(x+.057*i-.017,y-.126,z+.029),v(x+.057*i+.022,y+.132,z+.043),.031,i%2?wall.rose:wall.red,7);
  }else if(j===1){
    for(const s of [-1,1]){
      const a=x+s*.086;
      turned(a,y,z,.075,.119,[[0,.873],[.014,1],[.062,.989,wall.rose],[.073,.917,paint.wine]],paint.wine,8);
      rod(v(a-.036,y-.077,z+.074),v(a+.028,y+.076,z+.076),.009,paint.ivory,4);
    }
  }else if(j===2){
    bun(x,y,z,.157,.123,.145,wall.ox);
    for(const a of [-.064,.021,.088])rod(v(x+a,y-.11,z+.045),v(x+a,y+.102,z+.126),.011,cream,5);
  }else{
    for(const [i,m]of [paint.wine,wall.rose,wall.red].entries()){
      B(x-.137,y-.113+i*.073,z,x+.13,y-.046+i*.073,z+.101,m);
      B(x-.138,y-.109+i*.073,z+.099,x+.126,y-.083+i*.073,z+.108,paint.ivory);
    }
  }
}
function coldCase(l,r,z,stock){
  const c=(l+r)*.5;
  B(l+.029,.38,z,r-.03,1.314,.942,paint.ivory);
  for(let i=0;i<6;i++)B(l+.105,.366,z+.043+.033*i,r-.123,.384,z+.058+.033*i,iron);
  B(l+.059,.352,.911,r-.046,1.336,.964,satin);
  for(const [i,row]of stock.entries()){
    const y=.582+.402*i,h=.964+i*.172;
    if(i)B(l+.068,y-.167,.96,r-.064,1.318,h,satin);
    for(const [j,k]of row.entries()){
      const x=c+(j-(row.length-1)*.5)*.441;
      plate(x,y,h,k);
      if(!((j+i)%3)){
        B(x-.063,y-.159,h+.03,x+.062,y-.15,h+.127,cream);
        panel(x-.044,x+.023,y-.161,h+.079,h+.091,paint.ink);
      }
    }
  }
  panel(l+.046,r-.051,.33,.887,1.482,glass);
  for(const x of [l+.074,c,r-.069])B(x-.018,.301,.952,x+.021,.365,1.511,satin);
  B(l+.035,.294,1.46,r-.039,1.296,1.521,cream);
  under(l+.098,r-.072,.333,.479,1.456,lit.white,true);
}
export function locker(l,r,z,t){
  if(r-l<1.09){
    B(l+.012,.422,z,r-.012,.991,1.129,wall.cream);
    line('DELI',(l+r)/2,.408,1.018,r-l-.11,.127,paint.wine,1,.009);
    scale((l+r)*.5,.641,1.129);
    for(const h of [1.211,1.527,1.829,2.201]){
      B(l+.011,1.246,h-.041,r-.014,2.121,h,maple);
      if(h<2.2)for(const d of [.128,.318,.489])
        jar(l+d,1.411,h,.072,d===.318?.221:.174,h>1.8?paint.bottle:wall.red);
    }
    for(const x of [l+.032,r-.041])B(x-.02,1.825,z,x+.02,2.161,2.224,fir);
    return;
  }
  coldCase(l,r,z,[[3,3,2,0,0,1,1],[1,2,0,3,2,1,2]]);
  const x=l+2.217;
  B(l+.05,1.919,.602,r-.068,2.543,2.401,wall.ox);
  B(l+.058,1.861,.608,r-.076,1.916,2.354,paint.ivory);
  B(l+.092,1.491,2.263,x,1.534,2.304,iron);
  for(const p of [l+.121,x-.048])pipe(p,1.517,2.286,t,.017,iron);
  for(const [a,h,w,m]of [[.292,.655,.14,wall.ox],[.702,.49,.173,wall.rose],[1.681,.706,.139,paint.wine],[1.984,.507,.097,wall.red]]){
    arc(l+a,1.507,2.223,.046,.078,.011,satin,8);
    pipe(l+a,1.511,2.172,2.303,.012,satin,5);
    if(a===.702){
      // Wrapped string-tied parcel and a narrow smoked cut at the
      // other end of the rack, instead of four like-shaped hams.
      const z=2.191-h;
      turned(l+a,1.511,z,w,.133,[[0,.69],[.031,.912],[.384,1],[h,.138]],cream,8);
      for(const k of [.096,.267,.356])turned(l+a,1.511,z+k,w,.133,[[0,.934+k*.25],[.012,.937+k*.25]],fir,8);
      rod(v(l+a,1.384,z+.024),v(l+a,1.372,z+.389),.01,fir,5);
    }else if(a===1.984){
      rod(v(l+a-.077,1.506,2.191-h),v(l+a,1.511,2.191),.093,m,9,.052);
    }else joint(l+a,1.511,2.191,h,w,m);
  }
  // A loose loop on one peg, a bent strand folded over another
  // and a short tied salami. Each hangs directly from the iron rail.
  const string=(points,m)=>{
    for(let i=1;i<points.length;i++){
      const p=points[i-1],q=points[i],d=q.sub(p);
      const a=p.add(d.scale(.13)),b=p.add(d.scale(.87));
      rod(p,a,.013,m,6,.036);
      rod(a,b,.036,m,8,.032);
      rod(b,q,.032,m,6,.013);
      rod(q.add(v(0,0,-.009)),q.add(v(0,0,.009)),.014,cream,5);
    }
  };
  for(const [dx,h] of [[1.041,2.166],[1.333,2.113],[1.491,2.156]]){
    rod(v(l+dx,1.511,2.277),v(l+dx,1.509,h),.008,cream,6);
  }
  string([[1.041,1.509,2.166],[.962,1.486,1.985],[.986,1.435,1.811],[1.094,1.448,1.767],
    [1.153,1.482,1.946],[1.041,1.509,2.166]].map(([u,d,h])=>v(l+u,d,h)),wall.ox);
  string([[1.201,1.417,1.634],[1.241,1.407,1.794],[1.313,1.446,1.948],[1.333,1.509,2.113],
    [1.404,1.596,1.926],[1.407,1.623,1.764]].map(([u,d,h])=>v(l+u,d,h)),wall.warm);
  turned(l+1.491,1.509,1.783,.061,.064,[[0,.247],[.059,1],[.311,.867],[.379,.193]],paint.wine,8);
  pipe(l+1.491,1.509,1.926,2.013,.066,cream,8);
  // Round guard, inclined carriage and hand wheel on the deli slicer.
  const u=r-.548;
  B(u-.386,.691,1.521,u+.347,1.202,1.597,satin);
  B(u-.084,.837,1.557,u+.211,1.066,1.964,lead);
  rod(v(u+.044,.903,1.866),v(u+.044,.701,1.866),.258,paint.red,16);
  rod(v(u+.044,.702,1.866),v(u+.044,.674,1.866),.201,satin,16);
  rod(v(u+.044,.671,1.866),v(u+.044,.589,1.866),.052,ink,9);
  rod(v(u-.274,.604,1.634),v(u-.17,.603,1.938),.036,iron,7);
  B(u-.312,.54,1.604,u+.022,.754,1.647,cream);
}
export function freshMeat(l,r,z,t){
  const c=(l+r)/2;
  if(r-l<2){
    B(l+.103,.497,z,r-.086,1.641,1.034,iron);
    B(l+.043,.483,.937,r-.064,1.537,2.231,satin);
    B(l+.123,.446,1.078,r-.294,.477,2.118,wall.ox);
    for(const a of [.152,.472,.797])rod(v(r-.198,.445,1.201+a),v(r-.198,.501,1.201+a),.052,ink,8);
    for(const [j,h]of [1.266,1.608,1.964].entries()){
      rod(v(l+.156,.346,h),v(r-.303,.346,h),.019,iron,6);
      const trays=[
        [[.383,-.045,.165,.192],[1.032,.036,.137,.235]],
        [[.303,.059,.103,.189],[.677,-.053,.161,.231],[1.151,.04,.108,.132]],
        [[.672,-.085,.181,.227]]
      ];
      for(const [dx,tilt,w,k]of trays[j]){
        const a=l+dx,y=.346+tilt*.449;
        if(a+w+.054>r-.309)continue;
        // The spit goes through the carcass at h. Two tines on
        // opposite sides of each hub prevent it turning on the spit.
        const m=j===2?wall.rust:dx<.5?wall.honey:wall.warm;
        const sign=tilt<0?-1:1,base=h-k*(j===2?.57:.49);
        turned(a,y,base,w,.084,[[0,.106],[k*.103,.563],[k*.26,.849],
          [k*(.57+tilt),1],[k*.856,.676],[k*.963,.349],[k,.081]],m,10);
        for(const d of [-1,1]){
          const u=a+d*(w+.021),t=h+d*tilt*.513;
          rod(v(u-d*.031,.346,h),v(u,.346,h),.028,lead,7);
          rod(v(u,.346,h),v(a+d*w*.721,y+.029,t),.009,satin,5);
          const turn=j===1?-1:1,leg=v(a+d*w*.58,y-.036,h+sign*k*.133+d*.012);
          const knee=leg.add(v(d*w*(turn<0?.071:.233),turn<0?.043:-.022,-sign*k*(turn<0?.178:.348)+d*tilt*.326));
          rod(leg,knee,j?.038:.047,wall.sand,7,.032);
          const tip=knee.add(v(-d*.027,.007,-sign*.039));
          rod(knee,tip,.023,m,7,.013);
          rod(tip,tip.add(v(d*.014,-.003,-sign*.014)),.009,cream,6,.014);
          const wing=v(a+d*w*.793,y-.034,h+sign*.013+d*tilt*.241);
          rod(wing,v(a+d*w*.473,y-.056,h+sign*k*.308),.024,wall.rust,7,.012);
        }
        if(j===1&&dx===.677){
          // Side-on roast: trussed legs across the front and a folded wing.
          rod(v(a-.071,y-.069,h+.042),v(a+.049,y-.083,h-.049),.025,m,7,.036);
          rod(v(a+.086,y-.051,h+.039),v(a+.042,y-.07,h-.066),.028,wall.honey,7,.016);
          rod(v(a-.096,y-.052,h-.057),v(a+.066,y-.079,h+.061),.006,cream,5);
        }
        if(j===2)for(const q of [-.081,.059])rod(v(a+q,y-.074,h-.061),v(a+q+.034,y-.082,h+.059),.007,cream,5);
      }
    }
    B(l+.151,.217,1.077,r-.337,.461,1.131,satin);
    B(l+.186,.228,1.131,r-.359,.439,1.138,wall.rust);
    for(const x of [l+.178,r-.359])for(const h of [1.266,1.608,1.964])
      rod(v(x,.31,h),v(x,.458,h),.039,lead,7);
    panel(l+.136,r-.318,.197,1.089,2.109,glass);
    for(const a of [l+.133,r-.316])B(a-.014,.184,1.072,a+.014,.454,2.117,iron);
    under(l+.167,r-.367,.217,.41,2.117,lit.gold,true);
    B(l+.121,.583,2.224,r-.131,1.761,2.376,lead);
    B(c-.318,.825,2.371,c+.327,1.571,t,iron);
    return;
  }
  coldCase(l,r,z,[[1,1,2,2,3,3,0,0],[2,3,3,1,1,0,2,3]]);
  B(l+.061,1.711,z,r-.056,2.478,1.204,wall.cream);
  B(l+.043,1.647,1.167,r-.039,2.519,1.264,maple);
  for(const p of [l+.222,r-1.316])B(p-.021,1.981,1.259,p+.021,2.145,2.366,iron);
  B(l+.139,1.794,2.271,r-1.214,2.237,2.346,satin);
  // Scalloped cuts suspended at different heights, with a lower block and
  // small knife rack beside the station.
  for(const [a,h,width,m]of [[.442,.651,.169,paint.wine],[1.267,.564,.219,wall.red],[1.934,.752,.14,wall.ox]]){
    arc(l+a,1.819,2.213,.059,.09,.012,iron,9);
    pipe(l+a,1.816,2.191,2.314,.013,iron,6);
    if(a===1.267){
      // Rib section hanging from the middle hook.
      B(l+a-.186,1.711,1.677,l+a+.182,1.885,2.205,m);
      for(const d of [-.124,-.035,.031,.116])
        rod(v(l+a+d,1.713,1.719+d*.44),v(l+a+d-.036,1.697,2.134),.021,cream,6);
    }else joint(l+a,1.816,2.203,h,width,m);
  }
  B(r-1.023,1.724,1.262,r-.164,2.246,1.703,wall.sand);
  B(r-.961,1.827,1.697,r-.227,2.149,1.792,fir);
  for(let j=0;j<4;j++){
    const a=r-.865+j*.166;
    B(a,1.97,1.789,a+.073,1.992,1.903+.041*j,satin);
    B(a+.014,1.963,1.895+j*.041,a+.058,1.998,2.069+.041*j,ink);
  }
  lamps([l+.511,c+.327,r-.438],.895,t,2.098,paint.ivory);
}
export function grocer(l,r,z,t){
  const c=(l+r)*.5;
  if(r-l<1.714){
    B(l+.03,.388,z,r-.043,1.051,1.082,paint.green);
    B(l,.337,1.052,r,1.088,1.126,maple);
    line('REFILL',c,.379,.817,r-l-.143,.128,cream);
    for(const [i,m]of [cream,paint.sky,paint.ivory].entries()){
      const x=l+.233+i*.412,top=1.593+(i===1?.154:0);
      pipe(x,.657,1.126,top,.144,m,11);
      pipe(x,.657,top-.01,top+.038,.149,lead,9);
      B(x-.025,.411,1.174,x+.028,.526,1.248,iron);
      B(x-.074,.499,1.318,x+.074,.528,1.476,paint.bottle);
    }
    for(const x of [l+.064,r-.062])B(x-.022,1.427,z,x+.024,1.82,2.4,paint.bottle);
    for(const h of [1.275,1.776,2.206]){
      B(l+.075,1.307,h-.036,r-.05,1.816,h,maple);
      for(let i=0;i<(h>2?3:4);i++)
        jar(l+.222+i*.271,1.464,h,.093,h>2?.21:.284,i%3?wall.warm:paint.bottle);
    }
    return;
  }
  B(l+.071,.471,z,c,1.251,.916,maple);
  for(const [dx,h,y,m] of [[.477,.971,.355,paint.mango],[1.296,1.142,.41,paint.lime]]){
    const x=l+dx;
    B(x-.389,y,.916,x+.391,y+.728,h,fir);
    for(const a of [h+.012,h+.106])B(x-.39,y-.013,a,x+.391,y+.034,a+.065,maple);
    for(const i of [-.365,.365])B(x+i-.022,y,h-.021,x+i+.023,y+.049,h+.185,maple);
    for(let j=0;j<3;j++)for(let i=-2;i<=2;i++){
      const u=x+.139*i+(j===1?.024:0),v=y+.132+j*.151;
      if(m===paint.lime&&j===1&&i<0)continue;
      bun(u,v,h,.068,.076,.143+.016*((i+j)%3),m);
      if(j===1&&i<1)bun(u+.035,v+.018,h+.109,.069,.072,.139,m);
    }
  }
  const k=c+.089;
  for(const x of [k,r-.094])B(x-.029,.431,z,x+.033,1.412,2.236,fir);
  for(const h of [.571,1.024,1.47,2.091])B(k,.422,h,r-.081,1.306,h+.052,maple);
  for(const [i,m]of [wall.ox,paint.bottle,paint.bottle].entries())bottle(k+.127+i*.147,.656,1.076,m,paint.gold);
  for(let i=0;i<4;i++){

    jar(k+.688+i*.243,.644,1.076,.088,.193+.052*(i%3),i===1?paint.yellow:paint.maroon);
  }
  // Reusable glass dispensers, a handled crate and folded paper sacks.
  bag(k+.201,.701,.623,.233,.344,wall.sand,paint.green);
  B(k+.378,.485,.623,k+1.021,.98,.686,fir);
  for(const y of [.476,.947])for(const z of [.689,.765])
    B(k+.381,y,z,k+1.016,y+.027,z+.046,maple);
  for(const u of [k+.382,k+.983])B(u,.478,.68,u+.033,.964,.858,maple);
  for(const [x,y,h,c] of [[.535,.648,.226,paint.wine],[.775,.746,.293,paint.bottle],[.894,.586,.197,paint.mango]])
    jar(k+x,y,.685,.091,h,c);
  for(const [x,w,h,d] of [[1.209,.192,.253,.661],[1.443,.176,.322,.874]])
    bag(k+x,d,.623,w,h,cream,wall.rust);
  for(const [x,w,h,m,s] of [[.189,.205,.473,paint.bottle,cream],[.421,.214,.391,paint.green,paint.ivory],[1.377,.261,.406,wall.sand,wall.ox]])
    bag(k+x,.705,1.522,w,h,m,s);
  for(const [x,y,h] of [[.723,.642,.193],[.957,.834,.221],[1.092,.599,.182]]){
    jar(k+x,y,1.522,.102,h,wall.honey);
    if(x<.75)jar(k+x,y,1.522+h,.083,.169,paint.wine);
  }
  // Smaller tins and preserves reach back to the rear uprights.
  for(const x of [l+.111,c-.091])B(x-.027,1.942,z,x+.031,2.451,2.376,paint.bottle);
  for(const h of [1.304,1.712,2.096]){
    B(l+.056,1.757,h-.033,c-.011,2.542,h,cream);
    if(h===1.712){
      bag(l+.337,1.914,h,.283,.302,wall.honey,paint.bottle);
      bag(l+.677,1.935,h,.284,.261,cream,paint.red);
      jar(l+1.214,1.947,h,.105,.21,paint.green);
    }else if(h>2){
      for(const d of [.23,.45,.736])jar(l+d,1.994,h,.074,.132+.038*d,paint.green);
      B(l+.972,1.897,h,c-.041,2.347,h+.141,maple);
    }else{
      for(const d of [.251,.469,1.012,1.265])jar(l+d,1.971,h,.088,.178+.037*d,wall.warm);
      jar(l+.729,1.882,h,.122,.233,paint.wine);
    }
  }
  lamps([l+.344,c-.264],.875,t,2.147,paint.green);
}
