// City of Toronto MASSING, and Kensington Market HCD vol. 2, inventory
// pp. 24–37, 177–180. Context viewed from the ends of three streets.
// Projected woodwork, colour, room depths and roof slopes are estimates.
import {denisonFront} from './denison-houses.js';
import {augustaOutline} from './augusta-survey.js';
import {M,B,group,v,glass,under,side,quad,tri,pipe,rod,roofPlate,perimeter,span,
  panel,ledge,door,display,line,sash,wall,paint,cream,ash,iron,limestone,tar,lead,zinc,
  maple,brass,glow,shade,gable,stack} from './market-joinery.js';
const slate=new M(0x596078,.021),chalk=new M(0xcfd2c7,.021),slip=new M(0xa29c88,.021);
const red=wall.rust, dark=paint.charcoal;
const quarters={
  140158:['291–293 Augusta',slate,6.416],140320:['64–66 Oxford',red,6.302],
  140208:['71–75 Oxford',wall.brick,6.796],140392:['67 Oxford',wall.brown,5.763],
  140487:['285 Augusta · 69 Oxford',wall.rose,6.639],
  140490:['257–263 Augusta',wall.grey,5.706],140150:['234 Augusta',wall.clay,6.421],
  140564:['230 Augusta',wall.pale,5.228],140543:['255 Augusta',slate,5.684],
  140155:['192–198 Augusta',wall.scarlet,6.803],
  140552:['182–190 Augusta · 6 Denison',wall.brown,4.04],
  140553:['12–14 Denison',wall.brick,5.881],
  140555:['16–18 Denison',wall.rust,5.83],
  140551:['20 Denison',wall.brick,5.917],
  140538:['235 Augusta · Baldwin',wall.ox,6.59],140549:['204–214 Augusta',dark,5.49],
};
function rail(l,r,y,z,m){
  B(l,y,z+.857,r,y+.093,z+.932,m);
  B(l,y,z+.092,r,y+.093,z+.148,m);
  const n=Math.ceil((r-l)/.161);
  for(let i=0;i<=n;i++){
    const x=l+i*(r-l)/n;
    B(x-.019,y+.017,z,x+.019,y+.072,z+.876,m);
  }
}
function room(a,b,z,t,frame){
  B(a+.086,.431,z,b-.127,1.004,z+.454,maple);
  B(a+.057,.382,z+.451,b-.097,1.072,z+.501,cream);
  if(frame===paint.bottle||frame===paint.blue){
    for(let x=a+.273;x<b-.19;x+=1.219){
      pipe(x,.672,z+.502,z+.532,.121,brass);
      pipe(x,.672,z+.531,z+1.018,.022,iron);
      rod(v(x,.672,z+.926),v(x,.672,z+1.192),.176,glow,10,.088);
    }
    return;
  }
  if(frame===cream||frame===chalk){
    for(const y of [.496,.775]){
      let x=a+.173;
      for(const [d,h,m]of [[.319,.248,paint.wine],[.371,.319,maple],[.267,.146,paint.gold],[.631,.214,wall.red]]){
        if(x+d>b-.167)break;
        B(x,y,z+.497,x+d,y+.242,z+h+.5,m);
        B(x+.036,y-.014,z+.578,x+d-.032,y+.012,z+.616,cream);
        x+=d+.113;
      }
    }
    return;
  }
  for(let x=a+.257,j=0;x<b-.236;x+=j%2?.311:.574,j++){
    const t=z+.654+[.127,.041,.213][j%3];
    pipe(x,.636,z+.502,t,j%3?.092:.117,j%2?limestone:wall.honey,8);
    pipe(x,.636,t,t+.026,j%3?.093:.121,brass,8);
    if(j%3===0)pipe(x,.636,t+.021,t+.163,.035,paint.bottle);
  }
}
function shop(a,b,t,frame,no,hand=1){
  const x=hand===1?b-1.327:a+.21;
  panel(a,no&&hand<0?x:a+.17,0,0,t,frame);
  panel(no&&hand>0?x+1.117:b-.17,b,0,0,t,frame);
  if(no){
    door({a:x,b:x+1.117,d:.348,no:String(no)},t,frame);
    const [l,r]=hand===1?[a+.17,x]:[x+1.117,b-.17];
    display(l,r,.555,t,frame,(l,r,z,top)=>room(l,r,z,top,frame),Math.ceil((r-l)/1.26),1.834);
  }else display(a+.17,b-.17,.826,t,frame,(l,r,z,top)=>room(l,r,z,top,frame),Math.ceil((b-a)/1.49),1.529);
}
function porch(l,r,t,m,depth,trim){
  B(l,-depth,.088,r,.061,.314,limestone);
  B(l-.039,-depth-.076,t-.193,r+.039,.124,t,trim);
  for(const x of [l+.136,r-.136]){
    B(x-.118,-depth,.314,x+.118,-depth+.247,1.029,m);
    B(x-.14,-depth-.028,.939,x+.14,-depth+.266,1.046,trim);
    B(x-.063,-depth+.064,1.044,x+.063,-depth+.19,t-.183,trim);
  }
  rail(l+.163,r-1.613,-depth+.036,.316,trim);
}
function lights(w,h,m,pattern,trim,z=3.14){
  let a=0;
  for(const [end,form] of pattern){
    const b=end||w;
    sash(a,b,z,h,m,form,trim,limestone);
    a=b;
  }
}
// 291, 293. The pointed roof and faceted timber bay sit between two
// open balconies. The tower is transparent through three panes.
function turret(w,h){
  const c=w*.504, a=c-1.321,b=c+1.321;
  for(const [l,r,no] of [[0,a,293],[b,w,291]]){
    shop(l,r,2.87,paint.blue,no,no===291?-1:1);
    sash(l,r,2.87,h,slate,'t',cream);
    B(l,-1.326,2.91,r,.031,3.12,slate);
    rail(l,r,-1.299,3.12,cream);
    for(const x of [l+.075,r-.075])B(x-.041,-1.28,.145,x+.041,-1.183,h,cream);
    B(l,-1.404,h-.159,r,.141,h,lead);
    quad(v(l,-1.415,h),v(r,-1.415,h),v(r,2.826,h+.963),v(l,2.826,h+.963),tar);
  }
  const plan=[[a,0],[a,-.93],[c-.614,-1.649],[c+.614,-1.649],[b,-.93],[b,0],[c,1.261]];
  roofPlate(plan,3.12,slate);
  const tip=v(c,-.413,h+2.144);
  for(let i=0;i<plan.length;i++){
    const p=plan[i],q=plan[(i+1)%plan.length];
    tri(v(...p,h),v(...q,h),tip,i%2?slate:lead);
    rod(v(...p,h),tip,.031,zinc,5);
    if(i>4)continue;
    span(p,q,d=>{
      if(i===2){
        panel(0,.064,0,0,2.689,slate);
        panel(d-.064,d,0,0,2.689,slate);
        panel(0,d,0,2.689,3.12,slate);
        door({a:.064,b:d-.064,d:.18,no:''},2.689,slate,true);
      }else if(i===1||i===3){
        panel(0,.125,0,0,2.418,slate);panel(d-.125,d,0,0,2.418,slate);
        display(.125,d-.125,.959,2.418,chalk,()=>{},1,.488);
        panel(0,d,0,2.418,3.12,slate);
      }else panel(0,d,0,0,3.12,slate);
      sash(0,d,3.12,h,slate,i===0||i===4?'i':'a',chalk);
      ledge(0,d,.066,3.187,.093,chalk);
      ledge(0,d,.071,h-.147,.151,chalk);
    });
  }
  pipe(c,-.413,h+2.113,h+2.383,.048,brass);
}
function oxford(id,i,w,h,m,top){
  if(id===140158&&i===4){turret(w,h);return true}
  if(id===140320&&i===1){
    shop(0,4.23,2.927,dark,66,-1);shop(4.23,w,2.927,chalk,64);
    lights(w,h,m,[[2.84,'t'],[4.23,'w'],[5.93,'w'],[8.264,'a'],[0,'i']],cream,2.927);
    gable(.01,3.59,h,1.589,m,dark,'round',7.711);
    gable(5.219,w,h,top-h,m,cream,'loft',6.408);
    B(0,-1.151,2.821,w,.117,3.066,dark);
    for(const x of [.014,2.118,4.207])B(x,-1.063,.113,x+.09,-.946,2.821,maple);
    for(let k=0;k<24;k++)B(k*.173,-1.139,.173,k*.173+.151,-1.027,1.157,maple);
    B(0,-1.17,1.121,4.233,-1.007,1.19,brass);
    return true;
  }
  if(id===140320&&i===2){
    shop(0,3.674,2.719,chalk,0);
    B(0,-.584,2.718,3.692,.02,3.171,chalk);
    sash(3.674,9.463,0,3.171,m,'w',cream);
    panel(9.463,w,0,0,3.171,m);
    lights(w,h,m,[[3.17,'w'],[5.43,'i'],[7.35,'w'],[11.76,'i'],[0,'t']],cream,3.171);
    return true;
  }
  if((id===140208&&(i===2||i===4))||(id===140392&&i===5)){
    const edge=id===140392, cuts=i===4?[0,4.574,w]:[0,w];
    for(let j=1;j<cuts.length;j++){
      const l=cuts[j-1],r=cuts[j],t=3.182,trim=edge?paint.bottle:j===1?cream:paint.wine;
      const no=edge?67:i===2?71:j===1?73:75;
      sash(l,r-1.561,0,t,m,'t',trim);
      door({a:r-1.561,b:r-.396,d:.379,no:String(no)},t,trim);
      panel(r-.396,r,0,0,t,m);
      sash(l,r-1.729,t,h,no===73?chalk:m,'t',cream);
      sash(r-1.729,r,t,h,m,'w',cream);
      porch(l,r,t,m,no===71?1.362:1.754,trim);
      const d=no===71?1.362:1.754;
      B(r-1.607,-d-.329,.11,r-.164,-d,.229,ash);
      gable(l+.091,r-.113,h,no===73?1.822:top-h,m,trim,no===73?'round':edge?'plain':'loft',5.372);
      if(no===73)rail(l+.074,r-.078,-1.689,t,cream);
    }
    return true;
  }
  if(id===140487&&[6,12,14].includes(i)){
    if(i===14)shop(0,w,2.899,dark,285);
    else if(i===6){shop(0,4.74,2.899,dark,0);shop(4.74,w,2.899,cream,0)}
    else {shop(0,5.3,2.899,cream,69,-1);shop(5.3,9.737,2.899,cream,0);shop(9.737,w,2.899,dark,0)}
    lights(w,h,m,i===6?[[2.252,'a'],[4.834,'a'],[0,'t']]:i===14?[[0,'t']]:
      [[3.947,'w'],[6.321,'a'],[8.628,'a'],[11.113,'a'],[0,'w']],cream,2.899);
    shade(0,w,-.124,3.474,1.111,.409,dark,cream);
    if(i===12){
      B(5.163,-.29,3.303,10.216,.012,4.218,cream);
      line('Cevicheria',7.689,-.296,3.787,4.542,.452,paint.blue,2);
    }
    quad(v(0,-.216,h),v(w,-.216,h),v(w,.94,top),v(0,.94,top),lead);
    ledge(0,w,.237,h-.104,.159,chalk);
    for(const x of i===6?[1.617,5.618]:i===12?[3.818,6.494,11.617]:[w/2]){
      B(x-.663,-.108,h,x+.663,.973,top-.454,cream);
      panel(x-.488,x+.488,-.117,h+.212,top-.597,glass);
      B(x-.057,-.16,h+.174,x+.057,-.093,top-.572,cream);
      B(x-.798,-.219,top-.479,x+.798,1.017,top-.332,tar);
    }
    return true;
  }
  return false;
}
function nassau(id,i,w,h,m,top){
  if(id===140490&&[0,2,4,5,7,8,9].includes(i)){
    const bird=i===8||i===9;
    if(i===0){
      shop(0,5.647,2.891,paint.bottle,0);
      shop(5.647,11.92,2.891,paint.wine,263);
      shop(11.92,w,2.891,cream,0);
      lights(w,h,red,[[2.691,'t'],[5.69,'w'],[8.72,'a'],[11.46,'a'],[14.88,'t'],[0,'i']],cream,2.891);
      ledge(5.411,12.068,.554,2.812,.342,paint.wine);
      gable(.32,5.67,h,1.219,red,cream,'round');
      return true;
    }
    if(i===8){shop(0,w,2.88,dark,257);gable(0,w,h,top-h,dark,lead,'round',5.089)}
    else if(i===9){shop(0,3.193,2.88,dark,0);shop(3.193,w,2.88,paint.bottle,0)}
    else shop(0,w,2.88,i<6?paint.bottle:dark,i===2?261:i===4?259:0);
    lights(w,h,bird?dark:i===2?red:wall.cream,i===8?[[1.378,'a'],[2.53,'i'],[0,'a']]:
       i===9?[[2.015,'i'],[3.637,'w'],[5.847,'i'],[0,'w']]:[[2.345,'t'],[0,'w']],chalk,2.88);
    if(bird){
      // Painted silhouettes remain on masonry, outside the glazing.
      for(const [x,z,s] of i===9?[[1.037,4.135,.913],[4.764,4.755,.819],[5.151,3.947,.467]]:
        [[1.919,4.435,.522],[1.671,3.727,.222]]){
        const p=(a,b)=>v(x+s*a,-.019,z+s*b);
        for(const sign of [-1,1]){
          const a=p(sign*.101,-.136),b=p(sign*.941,sign===1?.594:.398);
          tri(a,b,p(sign*.24,.326),chalk);
          tri(a,p(sign*.24,.326),p(-sign*.128,-.313),chalk);
        }
      }
    }
    shade(0,w,-.018,3.027,i>=7?1.581:.657,.331,i>=7?dark:i===2?paint.wine:paint.bottle,paint.gold);
    if(i>=7)for(const x of [.151,w-.151])pipe(x,-1.448,.128,2.713,.042,dark);
    return true;
  }
  if(id===140150&&i>=4&&i<=6){
    if(i===5){
      shop(0,w,2.833,dark,234);
      lights(w,h,m,[[1.492,'a'],[3.427,'i'],[0,'w']],lead,2.833);
      gable(-.031,w+.032,h,top-h+.531,m,paint.bottle,'loft',5.395);
    }else if(i===4){
      shop(0,4.798,2.833,paint.blue,0);shop(4.798,w,2.833,dark,0);
      lights(w,h,m,[[3.11,'i'],[5.95,'w'],[0,'a']],cream,2.833);
    }else{
      shop(0,5.472,2.833,dark,0);shop(5.472,w,2.833,paint.blue,0,-1);
      lights(5.472,h,m,[[2.423,'a'],[0,'w']],lead,2.833);
      for(const z of [2.833,5.577])sash(5.472,w,z,z===2.833?5.577:top,wall.honey,'g',cream);
      B(5.451,.063,h,w,4.952,top,wall.honey);
      ledge(5.472,w,.116,top-.193,.239,cream);
    }
    shade(0,w,-.081,3.488,1.081,.623,paint.blue,paint.aqua,.319);
    if(i===5)line('DOLCE',w/2,-1.17,2.721,2.53,.21,chalk,1);
    return true;
  }
  if(id===140564&&(i===4||i===5)){
    const front=i===4;
    if(front){shop(0,4.784,2.694,dark,230);shop(4.784,w,2.694,paint.bottle,0)}
    else shop(0,w,2.694,paint.bottle,0);
    lights(w,h,chalk,front?[[2.897,'w'],[5.231,'w'],[0,'i']]:[[2.85,'w'],[0,'w']],lead,2.694);
    if(front){
      gable(.137,w-.091,h,top-h+.665,chalk,dark,'plain',5.191);
      for(let x=.152;x<w;x+=.224)panel(x,x+.019,-.011,2.731,3.161,slip);
      B(5.587,-.223,2.785,w,.027,3.666,paint.bottle);
      line('FILM CAFE',7.014,-.231,3.206,2.568,.263,cream);
    }else shade(0,w,-.08,3.081,1.005,.467,paint.bottle,chalk);
    return true;
  }
  if(id===140543&&(i===0||i===5)){
    const avenue=i===0;
    if(avenue){shop(0,w,2.671,paint.ink,255);gable(.094,w-.094,h,top-h+.52,m,lead,'loft',8.614)}
    else {
      shop(0,6.244,2.671,paint.indigo,0);shop(6.244,w,2.671,dark,0);
      B(7.538,-.171,3.282,13.927,.017,5.398,cream);
      B(7.617,-.183,3.546,13.829,-.166,3.934,paint.violet);
      for(let k=0;k<4;k++)B(7.734+1.397*k,-.195,4.216,8.961+1.397*k,-.164,5.181,k%2?slate:paint.indigo);
    }
    lights(w,h,slate,avenue?[[2.18,'w'],[4.414,'i'],[0,'w']]:[[3.372,'t'],[6.662,'w'],[0,'i']],chalk,2.671);
    shade(0,w,-.076,3.157,.806,.449,paint.ink,paint.violet);
    return true;
  }
  return false;
}
function shutter(a,b,t,paintwork){
  panel(a,b,0,0,t,dark);
  panel(a+.191,b-.212,-.034,.161,t-.123,paintwork);
  for(let z=.222;z<t-.14;z+=.109)panel(a+.191,b-.212,-.041,z,z+.014,lead);
  B(a,-.096,.084,a+.173,.046,t,iron);
  B(b-.192,-.096,.084,b,.046,t,iron);
}
// HCD 23–25: the two pairs of closed shutters have different hardware
// and overlapping bands of paint. Marks below are original brush strokes.
// They do not reproduce the lettering of any individual artist.
function paintedDoor(a,b,t,cool){
  const w=b-a,base=cool?paint.ink:paint.maroon,outline=cool?paint.blue:paint.red;
  for(const x of [a+.223,b-.251]){
    B(x-.073,-.17,.092,x+.071,.012,t-.13,iron);
    for(let k=0;k<5;k++)pipe(x,-.152,.354+k*.499,.427+k*.499,.037,brass,6);
  }
  B(a+.081,-.209,t-.182,b-.084,.016,t+.029,lead);
  B(a+.271,-.173,.119,b-.249,.015,.187,iron);
  const at=(u,z,d)=>v(a+u*w,d,z);
  for(let i=0;i<5;i++){
    const x=.179+i*.162,y=1.412+.264*Math.cos(i*1.654);
    const path=cool?[[x-.088,y-.6],[x+.061,y+.365],[x+.047,y+.652],[x-.071,y+.633],
      [x-.096,y+.328],[x+.079,y-.186],[x+.048,y-.56],[x-.056,y-.336]]:
      [[x-.067,y+.372],[x+.006,y+.541],[x+.073,y+.309],[x-.029,y-.361],
       [x+.062,y-.206],[x+.048,y+.068],[x-.08,y-.086],[x-.065,y-.446]];
    for(let j=1;j<path.length;j++){
      for(const [d,r,m]of [[-.073,.069,outline],[-.115,.035,i%3?cream:ash]]){
        const u=path[j-1],p=path[j];
        rod(at(...u,d),at(...p,d),r,m,5);
      }
    }
    if(cool)for(let k=0;k<6;k++){
      const l=x-.068+k*.024,z=.357+.326*Math.abs(Math.sin(4*k+i));
      tri(at(l,.188,-.061),at(l+.025,.188,-.061),at(l-.012,z,-.061),k%2?paint.red:wall.honey);
    }
  }
  const c=(a+b)*.5;
  B(c-.197,-.18,.184,c+.197,-.09,.235,zinc);
  B(c-.035,-.21,.21,c+.035,-.152,.31,brass);
}
function denison(id,i,w,h,m){
  if(id===140155){
    if(i===5){
      shop(0,w,3.132,paint.wine,192,-1);
      sash(0,w*.47,3.132,h,m,'t',cream);
      sash(w*.47,w,3.132,h,m,'a',cream);
      shade(.017,w-.019,-.056,3.221,1.241,.568,paint.wine,paint.wine);
      ledge(.042,w-.031,.251,h-.166,.216,cream);
      return true;
    }
    if(i===8){
      shop(0,w,2.938,paint.bottle,194);
      sash(0,w,2.938,h,wall.plum,'t',cream);
      ledge(.007,w-.012,.229,2.901,.493,maple);return true;
    }
    if(i===10){
      // 196 Augusta: projecting upper bay, ochre peak and black fascia
      // above two low hedges. Railings and service entrance inferred.
      shop(0,w,3.109,paint.ink,196);
      B(0,-.567,2.853,w,.051,3.345,paint.ink);
      B(0,-.604,3.338,w,.02,3.424,lead);
      sash(0,1.727,3.424,h,m,'w',cream);
      const l=1.727,b=w-.016;
      B(l,-.413,3.381,b,-.017,3.758,wall.red);
      B(l,-.413,h-.563,b,-.017,h,wall.red);
      side(l,-.413,0,3.389,h,m,true);side(b,-.413,0,3.389,h,m);
      const x=(l+b)*.5;
      for(const [a,t]of [[l,x-.613],[x+.613,b]])panel(a,t,-.413,3.753,h-.562,m);
      panel(x-.613,x+.613,-.243,3.753,h-.562,glass);
      for(const k of [x-.612,x+.612]){
        side(k,-.417,.071,3.751,h-.541,cream,k>x);
        B(k-.036,-.444,3.738,k+.035,-.173,h-.536,cream);
      }
      panel(x-.812,x+.812,.617,3.753,h-.562,wall.cream);
      B(x-.692,.018,3.745,x+.668,.413,4.241,maple);
      B(x-.628,-.324,5.175,x+.628,-.157,5.241,cream);
      for(let k=0;k<13;k++){
        const at=j=>v(x+.698*Math.cos(Math.PI*j/13),-.443,h-.577+.427*Math.sin(Math.PI*j/13));
        rod(at(k),at(k+1),.089,wall.scarlet,6);
      }
      gable(l-.102,b+.039,h,2.716,wall.sand,cream,'loft',6.661);
      for(const [a,t]of [[.074,1.341],[3.406,w-.086]]){
        B(a,-2.051,.078,t,-1.272,.572,iron);
        for(let k=0;k<5;k++)B(a-.02,-2.091,.114+.088*k,t+.017,-2.043,.195+.088*k,ash);
        for(let k=0;k<6;k++)pipe(a+.102+(t-a-.213)*k/5,-1.647,.559,.991+.091*Math.cos(k),.21,k%2?paint.bottle:paint.leaf,7,.151);
      }
      return true;
    }
  }
  if(id===140552&&(i===13||i===15)){
    const fronts=i===13?[[0,5.673,182,paint.blue],[5.673,w,184,dark]]:
      [[0,5.16,186,paint.wine],[5.16,10.25,188,paint.bottle],[10.25,w,190,maple]];
    for(const [a,b,no,trim]of fronts){
      shop(a,b,2.832,trim,no,no===184||no===188?1:-1);
      panel(a,b,0,2.832,h,m);
      ledge(a+.027,b-.025,.212,2.825,.411,trim);
      if(no===182||no===188)shade(a+.04,b-.045,-.074,3.354,.944,.413,trim,cream);
      else for(let x=a+.211;x<b-.142;x+=.357)B(x-.052,-.183,3.559,x+.053,.023,3.877,limestone);
    }
    return true;
  }
  if(denisonFront(id,i,w,h))return true;
  // Narrow wing returns facing the next house have brick faces.
  // Keep the cuts and upper lights on the lane and rear wings only.
  if(id===140551||id===140555){
    const hasRooms=id===140551?[0,11].includes(i):[2,13,15,17].includes(i);
    const bay=i===9||id===140555&&i>=8&&i<=13;
    const skin=bay?wall.pale:id===140551?wall.brick:wall.rust;
    if(!hasRooms||w<2.445)panel(0,w,0,0,h,skin);
    else{
      const div=w>7.3?2:1;
      for(let j=0;j<div;j++){
        const a=w*j/div,b=w*(j+1)/div;
        if(i===11||i===15){
          const x=(a+b)*.5;
          panel(a,x-.524,0,0,2.681,skin);
          door({a:x-.524,b:x+.524,d:.265,no:''},2.681,lead,true);
          panel(x+.524,b,0,0,2.681,skin);
        }else sash(a,b,0,2.681,skin,i===2?'a':'w',lead);
        sash(a,b,2.681,h,skin,i===17?'i':'w',bay?cream:lead);
      }
    }
    if(w>2.3)ledge(.017,w-.017,.092,h-.121,.142,lead);
    return true;
  }
  return false;
}
function baldwin(id,i,w,h,m){
  if(id===140538&&(i===0||i===1)){
    if(i===0){
      shop(0,w,2.86,dark,235,-1);
      lights(w,h,m,[[1.725,'w'],[3.585,'w'],[0,'w']],lead,2.86);
      ledge(0,w,.102,5.589,.559,slip);
      line('CHURROS',w*.534,-.112,5.843,2.815,.328,paint.red);
      ledge(0,w,.268,3.221,.158,paint.red);
      shade(0,w,-.082,3.157,1.201,.748,dark,lead);
    }else{
      shop(0,6.518,2.86,dark,206);
      shop(6.518,13.644,2.86,paint.scarlet,204,-1);
      shop(13.644,w,2.86,paint.ink,202);
      lights(w,h,m,[[3.627,'i'],[6.542,'w'],[9.671,'t'],[13.623,'i'],[16.271,'a'],[19.218,'w'],[0,'w']],cream,2.86);
      shade(0,6.518,-.082,3.157,1.201,.748,dark,lead);
      ledge(6.518,13.644,.163,2.855,.537,paint.scarlet);
      B(13.644,-.716,2.834,w,.018,3.113,paint.ink);
    }
    ledge(0,w,.178,h-.171,.204,dark);
    return true;
  }
  if(id===140549&&i===14){
    shutter(0,7.793,2.89,paint.ink);
    door({a:7.793,b:8.931,d:.443,no:'206'},2.89,dark);
    shutter(8.931,w,2.89,paint.charcoal);
    paintedDoor(0,7.793,2.89,false);paintedDoor(8.931,w,2.89,true);
    for(const x of [7.615,9.145,w-1.174]){
      B(x-.306,-.196,2.091,x+.306,-.172,2.691,cream);
      for(let k=0;k<5;k++)panel(x-.267,x+.247,-.2,2.167+k*.097,2.198+k*.097,k===4?paint.wine:iron);
    }
    lights(w,h,m,[[3.936,'a'],[7.451,'w'],[11.875,'a'],[0,'w']],lead,2.89);
    shade(0,w,-.036,3.168,1.431,.333,slip,cream);
    ledge(0,w,.091,h-.128,.154,tar);
    return true;
  }
  if(id===140549&&i===16){
    shutter(0,5.281,2.782,ash);shutter(5.281,10.914,2.782,lead);
    paintedDoor(0,5.281,2.782,true);paintedDoor(5.281,10.914,2.782,false);
    lights(10.914,h,cream,[[2.623,'a'],[5.2,'i'],[8.427,'w'],[0,'w']],lead,2.782);
    gable(.219,10.515,h,2.722,cream,lead,'round',7.591);
    shade(0,10.914,-.07,3.473,1.086,.601,dark,paint.red);
    for(const [a,b,f]of [[0,3.906,paint.ink],[3.906,7.216,paint.gold],[7.216,10.913,paint.scarlet]])
      B(a,-.637,3.112,b,-.178,3.963,f);
    B(4.956,-.652,3.974,10.703,-.143,4.706,paint.red);
    for(const x of [5.264,9.287]){
      B(x,-.316,3.851,x+.074,.027,4.72,iron);
      rod(v(x,-.128,4.702),v(x,.049,4.914),.031,lead,6);
    }
    for(const x of [1.751,6.183,9.814])B(x,-.192,3.462,x+.087,.012,3.891,lead);
    // Legible in the HCD plate. Current tenancies need a fresh survey.
    line('BIRRIA CATRINA',7.967,-.672,4.316,4.738,.377,cream);
    line('Churros',1.886,-.665,3.539,2.867,.427,cream);
    line('TAQUERIA',5.476,-.668,3.438,2.769,.363,iron);
    for(const [a,b,c,finish]of [[10.914,17.184,wall.red,paint.spruce],[17.184,26.743,wall.grey,cream],[26.743,w,wall.plum,dark]]){
      shop(a,b,2.692,finish,0);sash(a,b,2.692,h,c,'t',finish);
      ledge(a+.002,b-.002,.241,2.693,.407,finish);
    }
    return true;
  }
  return false;
}
export function augustaCorners(only){
  for(const [id,top,r]of augustaOutline){
    if(only&&id!==only)continue;
    const [name,m,h]=quarters[id];
    group('Augusta · '+name+' / '+id);
    roofPlate(r,h,tar);
    perimeter(r,(w,i)=>{
      if(denison(id,i,w,h,m)||oxford(id,i,w,h,m,top)||nassau(id,i,w,h,m,top)||baldwin(id,i,w,h,m))return;
      if(w<3.312){panel(0,w,0,0,h,m);return}
      const n=Math.ceil(w/5.457);
      for(let j=0;j<n;j++){
        const a=j*w/n,b=(j+1)*w/n;
        if(j===0&&w>9.231){
          door({a:.482,b:1.651,d:.164,no:''},2.416,lead,true);
          panel(0,.482,0,0,2.416,m);panel(1.651,b,0,0,2.416,m);
        }else if(j%2===1&&w>7.239)sash(a,b,0,2.416,m,'w',lead);
        else panel(a,b,0,0,2.416,m);
        sash(a,b,2.416,h,m,j%3===1?'i':'w',j%3===2?lead:cream);
      }
      ledge(0,w,.121,h-.124,.155,lead);
      pipe(w-.116,-.057,.077,h,.042,zinc,6);
    });
    if(id===140551)stack(-180.043,-761.386,h,1.201);
    if(id===140555){
      stack(-177.341,-765.874,h,1.418);
      B(-174.184,-758.149,h,-172.995,-756.02,h+.257,lead);
      B(-174.087,-758.011,h+.251,-173.086,-756.132,h+.282,glass);
    }
    if(id===140487)B(-102.21,-544.897,h,-94.917,-538.401,top-.016,lead);
    if(id===140158)stack(-97.61,-510.428,h,1.904);
    if(id===140208)stack(-130.016,-540.721,h,2.404);
    if(id===140490)stack(-98.519,-590.143,h,1.546);
    if(id===140538||id===140549){
      const x=id===140538?-92.435:-129.432,y=id===140538?-702.781:-697.721;
      B(x,y,h,x+2.016,y+1.517,h+.81,zinc);
      for(let k=0;k<7;k++)B(x+.091,y-.027,h+.118+.074*k,x+1.937,y+.021,h+.153+.074*k,lead);
      pipe(x+3.941,y+.306,h,h+1.115,.184,lead);
    }
  }
}

export {shop,porch,rail};
