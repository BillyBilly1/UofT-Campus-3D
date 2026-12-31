// Four exposed wings and the glazed vertical circulation drum. The stair
// of the north end is in plan, the two steps of the Bay end in elevation.
import {
 v,M,B,tri,quad,span,group,pole,tube,plate,slab,strip,bay,brass,steel,concrete,
 aluminium,bronze,led,gasket,white,warm,nickel,type,between,near,TAU,emitter,
 teak,elm,rod,disk,sides,curtain,inset,ccw,stations,
} from './construction.js';
import {
 parcel,forecourt,westFace,poolEnd,hotelBase,cuts,rampOutline,rampLedges,driveHeight as drive,
 drivewayLights,yardTrees,piers,shelters,gates,signs,grassHeight as z,
} from './marriott-plan.js';
import {ring} from './navigation.js';
import {
  tile,polished,shell,warmGrey,darkSand,cap,plaster,joint,
  lighter,slate,brassTrim,blueTrim,glass,recess,film,clear,
  curtainSheer,greyLining,sun,warmLamp,trim,light,interior,shade,
  red,ruby,cherry,pink,pine,sage,globe,emblem,
} from './marriott-stone.js';
import {
  upperEast,northWest,southWest,southElbow,northElbow,terraceOne,terraceTwo,terraceThree,
  incline,tall,pent,northOrients,southOrients,risers,roofPlan,roofWest,roofEast,
} from './marriott-survey.js';

const pale=new M(0xd0bfb3,.0214),greige=new M(0xb3a194,.0213),
  frame=new M(0x738989,.47),sill=new M(0x756e65,.47),
  rib=new M(0x627778,.457),screen=new M(0x607774,-7.607),
  open=new M(0x736d60,.361),dim=new M(0xd4ac6f,1.213),lamp=new M(0xffc267,1.718);
const apron=9.582;
const placeX=(a,b,x)=>between(a,b,(x-a[0])/(b[0]-a[0]));
const notch=(south,x)=>placeX(...(south?[southWest,poolEnd[0]]:[northWest,northElbow]),x);
const atTop=(x,a,b)=>x<a?terraceOne:x<b?terraceTwo:terraceThree;
const bands=[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0];
function guest(f,l,r,z,t,id,project=false){
  // Fitted dark return, room-depth landing, two curtains, sill,
  // inner glazing and independent thermally broken exterior sash.
  // Curtain positions and occupied lights are interpretation.
  const w=r-l,mid=(l+r)*.5;
  const n=Math.abs(Math.floor(1307*Math.sin(id*23.745+.071)));
  const bright=n%13===0||n%7===3||n%17===4;
  const depth=Math.min(1.648,.619+w*.463);
  f.front(l,r,depth,z,t,bright?sun:n%2?shade:open);
  f.bed(l,r,.096,depth,z+.003,bright?warmGrey:interior);
  f.bed(l,r,depth,.09,t-.004,greyLining);
  f.jamb(l,.034,depth,z,t,bright?curtainSheer:greyLining);
  f.jamb(r,depth,.034,z,t,bright?curtainSheer:greyLining);
  const frac=[.033,.08,.218,.339,.478,.481,.151];
  for(const s of [-1,1]){
    const u=s===-1?l:r,d=frac[(s===-1?n:Math.floor(n/8))%frac.length]*w;
    const a=s===-1?u:u-d,b=a+d;
    const m=bright?sun:n%3?curtainSheer:greyLining;
    f.front(a,b,.356,z+.035,t-.016,m);
    if(d>.164){
      const folds=d>.581?4:2;
      for(let j=0;j<folds;j++){
        const c=a+d*(j+.5)/folds;
        const p=f.p(c-.031,.357,z+.042),q=f.p(c+.033,.316,z+.034);
        quad(p,q,f.p(c+.041,.317,t-.03),f.p(c-.032,.357,t-.03),bright?curtainSheer:greyLining);
      }
    }
    const c=s===-1?l-.016:r-.036;
    f.box(c,.045,z,c+.053,.256,t,frame);
  }
  if(bright){
    const u=mid+.161*Math.cos(n);
    f.box(u-w*.164,.718,t-.311,u+w*.164,.981,t-.225,lamp);
    f.front(l+.065,r-.062,.664,z+.1,t-.471,dim);
  }
  if(project)return;
  f.front(l+.007,r-.008,.131,z+.026,t-.02,n%11===0?recess:glass);
  f.box(l-.015,.014,z-.021,r+.016,.163,z+.061,sill);
  f.box(l+.027,.053,t-.057,r-.034,.159,t+.013,rib);
  if(w>1.39)f.box(mid-.019,.062,z+.049,mid+.019,.176,t-.041,light);
  if(w>2.46)for(const k of [l+.239,r-.247])f.box(k-.019,.067,z+.043,k+.017,.173,t-.046,blueTrim);
}
// Two glass storeys are bound together at each of the twenty-one
// measured centres. The oblique return is visible from Bay and from
// across the park. It is independent of the spandrel behind.
function oriel(f,c,w,k,z0,z1,id){
  const t=risers[5],h=risers[6]-.697;
  const path=[[-w/2,.039],[-w*.313,-.571],[-.015,-.671],[w*.32,-.568],[w/2,.039]]
    .map(([l,d])=>{const p=f.p(c+l,d,0);return[p.x,p.y]});
  const whole=[...path,[...between(path[4],path[0],.497)]];
  slab(whole,z0-.113,z0+.036,frame,sill,shade);
  slab(whole,t-.372,t+.194,frame,rib,shade);
  slab(whole,h-.036,h+.192,frame,blueTrim,shade);
  strip(path,.022,-.034,z0+.011,z0+.091,rib);
  strip(path,.028,-.032,t-.395,t-.34,sill);
  strip(path,.029,-.026,t+.103,t+.195,frame);
  strip(path,.033,-.026,h-.091,h-.024,rib);
  strip(path,.065,-.026,t-.284,t+.008,film);
  for(let j=0;j<path.length-1;j++){
    const g=bay(path[j],path[j+1]);
    for(const [a,b]of [[z0+.046,t-.366],[t+.172,h-.043]]){
      g.front(0,g.n,0,a,b,j===1?recess:glass);
      g.box(.005,-.044,a-.023,.036,.055,b+.015,frame);
    }
    pole(...path[j],z0-.119,h+.072,j===2?.031:.042,frame,5);
  }
  pole(...path.at(-1),z0-.119,h+.047,.046,rib,5);
  for(const x of [c-w*.316,c+w*.306]){
    f.box(x-.054,-.328,z0-.271,x+.054,.274,z0-.086,brassTrim);
    f.box(x-.045,-.507,z0-.161,x+.044,.187,z0-.082,frame);
  }
}
function frameRoom(f,l,r,c,k,h,id,options={}){
  const z=risers[k],top=(risers[k+1]??tall)-.735,t=Math.min(h-.117,top);
  const wid=options.width??(k===4||k===5?2.392:k<4?2.589:2.371);
  const a=c-wid*.5,b=c+wid*.5;
  const grey=bands[k]||options.west&&k<4;
  const mat=grey?greige:options.high&&k>12?warmGrey:shell;
  const ledge=options.oriel&&(k===4||k===5);
  const start=k?(risers[k-1]+(risers[k]-risers[k-1])-.735):apron;
  const head=Math.min(h,top);
  // Open each reveal. The header is one uninterrupted stone course.
  f.box(l,.003,start,r,.428,z,grey&&k?tile:k>11?pale:tile);
  f.front(l,r,.001,start+.047,start+.061,grey?warmGrey:joint);
  if(options.high&&k===14)f.box(l,-.086,start-.071,r,.128,start+.059,light);
  if(a-l>.005)f.box(l,-.005,z,a,.461,head,mat);
  if(r-b>.005)f.box(b,-.006,z,r,.468,head,mat);
  if(!options.thin){
    const seam=(l+a)*.5;
    f.front(seam-.006,seam+.006,-.009,z+.003,head-.003,joint);
    f.front(a-.046,a-.011,-.01,z+.023,head-.023,grey?warmGrey:pale);
    f.front(b+.014,b+.045,-.011,z+.029,head-.024,grey?warmGrey:pale);
  }
  guest(f,a,b,z,t,id+k*681,ledge);
  if(ledge){
    if(k===4)oriel(f,c,wid,k,z,t,id);
  }else{
    f.box(a-.032,-.047,z-.069,b+.028,.216,z+.014,darkSand);
    f.front(a+.008,b-.008,.028,t-.053,t,sill);
    f.box(a-.023,-.018,t-.019,b+.027,.087,head+.015,grey?darkSand:tile);
  }
  if(h<=(risers[k+1]??tall)+.191&&h>head){
    f.box(l,.001,head,r,.476,h,options.high||k>11?warmGrey:tile);
    f.box(l,-.024,h-.082,r,.475,h+.037,cap);
  }
}
function longSide(south){
  const a=south?southWest:northElbow,b=south?poolEnd[0]:northWest;
  const f=bay(a,b),points=south?southOrients:northOrients;
  const breaks=[south?1361.85:1361.769,south?1366.35:1366.27,south?1370.25:1370.17];
  for(let j=2;j<points.length-1;j++)breaks.push((points[j]+points[j+1])*.5);
  breaks.push(south?poolEnd[0][0]:northElbow[0]);
  const to=x=>f.n*(x-a[0])/(b[0]-a[0]);
  for(let i=0;i<points.length;i++){
    const p=to(breaks[i]),q=to(breaks[i+1]),l=Math.min(p,q),r=Math.max(p,q);
    const c=to(points[i]),h=south&&i>=10?tall:atTop(points[i],1366.27,1370.17);
    // 10 / 12 / 14 rows above the entrance band and 16 in the short
    // southeast return. The top floor has deeper opaque end piers.
    const n=i===0?10:i===1?12:south&&i>=10?16:14;
    for(let k=0;k<n;k++)frameRoom(f,l,r,c,k,h,(south?537:733)+i*37,
      {oriel:true,high:south&&i>=10,width:k>=12?2.275:undefined});
    f.front(l-.007,l+.012,-.013,apron,h,joint);
    if(i===0||i===1||i===2){
      const e=south?l:r-.363;
      f.box(e,-.066,h-2.721,e+.359,.574,h+.123,tile);
      f.box(e-.012,-.089,h+.113,e+.381,.591,h+.158,cap);
    }
    if(!south&&i===8){
      // The end splay is blind where it meets the recessed room tower.
      f.front(.003,.019,-.011,apron,h,pale);
      f.front(.776,.79,-.013,apron,h,joint);
    }
  }
}
function returnEnd(q,x,first,last,south){
  const a=notch(false,x),b=notch(true,x+.08),yy=south?-1133.487:-1128.81;
  const c=first===0?westFace[south?12:1]:between(a,b,(yy-a[1])/(b[1]-a[1]));
  const f=south?bay(c,b):bay(a,c),h=last===10?terraceOne:last===12?terraceTwo:terraceThree;
  for(let k=first;k<last;k++){
    
    const centre=f.n*(first===0?(south?.478:.522):(south?.629:.371));
    frameRoom(f,0,f.n,centre,k,h,q*71+k,{west:true,oriel:first===0,width:first===0?2.421:2.186});
    if(k===first){
      const b=first?first===10?terraceOne:terraceTwo:apron;
      if(risers[first]-.735>b)f.box(0,.002,b,f.n,.43,risers[first]-.734,tile);
    }
    const u=south?f.n-.277:.056;
    f.box(u,-.036,risers[k]-.512,u+.216,.124,risers[k]+1.733,pale);
  }
}
function stairBays(){
  const p=poolEnd;
  for(let i=14;i<29;i++){
    const f=bay(p[i],p[i+1]),n=f.n;
    const wide=i===14||i===15, count=i===28?0:14;
    if(!count){
      f.box(0,.007,apron,n,.419,incline,tile);
      for(let j=0;j<14;j++)f.box(0,-.014,risers[j]-.787,n,.166,risers[j]-.697,pale);
      for(const x of [.833,2.655,3.719])f.front(x,x+.013,-.001,apron,incline,joint);
      continue;
    }
    const window=(i%2===0?i%4===0:i%4===3)||i===14;
    for(let k=0;k<count;k++){
      const b=k?risers[k]-.735:apron,t=risers[k+1]-.735;
      if(!window){
        f.box(0,-.002,b,n,.391,t,k<4?greige:shell);
        f.box(0,-.009,b,n,.331,risers[k],k<4?tile:pale);
      }else{
        const c=wide?n*.516:n*(i%2?.58:.419);
        frameRoom(f,0,n,c,k,incline,i*811+k,{thin:true,width:wide?1.414:1.042});
      }
      f.front(.023,.038,-.017,b+.018,t-.017,joint);
    }
    const b=risers[count]-.735;
    f.box(0,-.008,b,n,.418,incline,i%4===0?warmGrey:tile);
    f.box(0,-.046,incline-.094,n,.432,incline+.052,cap);
    if(i%4===0||i===14){
      f.box(.009,-.054,b-.113,.143,.299,incline+.067,shell);
      for(let j=0;j<3;j++)f.front(.173,n-.028,-.009,b+.338+j*.563,b+.353+j*.563,joint);
    }
  }
  // The central vertical white edges wrap the alternating L-shaped
  // returns. Their projecting stone fins run across the cornice.
  for(const j of [15,19,23,27]){
    const a=p[j],b=p[j+1];
    const f=bay(a,b);
    f.box(-.062,-.088,apron,.122,.188,incline+.133,shell);
  }
}
function drum(){
  const arc=westFace.slice(1,13);
  const H=39.196;
  for(let j=0;j<arc.length-1;j++){
    const a=arc[j],b=arc[j+1],f=bay(a,b),n=f.n;
    if(j<3||j>=8){
      for(let i=0;i<11;i++){
        const z=i?risers[i]-.735:apron,h=risers[i+1]-.735;
        f.front(0,n,0,z,h,i<5?greige:pale);
        if(i<5)f.front(0,n,-.009,z,risers[i],tile);
        else f.front(0,n,-.012,z+.022,z+.041,warmGrey);
      }
      f.front(0,n,0,risers[11]-.736,H,cap);
      f.front(.002,.013,-.016,apron,H,joint);
    }else{
      // Full-height green band on the centre line, separate from rooms.
      for(let k=0;k<11;k++){
        const z=k?risers[k]-.735:apron,t=risers[k+1]-.735;
        f.front(0,n,0,z,t,film);
        f.front(-.107,n+.102,.382,z-.005,t+.014,k%3===1?sun:greyLining);
        f.box(0,-.042,z,n,.098,z+.057,light);
        f.box(0,-.027,z+.876,n,.083,z+.919,frame);
        f.box(0,.122,z+.079,n,.269,z+.354,k%7===0?warmLamp:sun);
      }
      pole(...a,apron,H-.122,.064,blueTrim,6);
      f.front(0,n,0,risers[11]-.735,H,tile);
    }
  }
  pole(...arc[8],apron,H-.111,.074,light,7);
  strip(arc,.442,-.031,H-.299,H+.462,cap,pale,joint);
  strip(arc,.489,-.082,H+.428,H+.513,light);
  for(const [a,b]of [[arc[0],arc[3]],[arc[8],arc[11]]]){
    span(a,b,n=>{
      const c=n*.5;
      for(let k=0;k<8;k++){
        const u=37.318-k*2.163;
        B(c-.133,-.428,u-.392,c+.121,.328,u+.451,brassTrim);
        for(const d of [-1,1]){
          B(c-.476,-.383,u+d*.438-.021,c+.471,.211,u+d*.438+.019,ruby);
        }
        if(!k)emblem(c,-.722,u,n*.928,.338);
        else{
          const label='Marriott'[k],w=[1,1.404,1.229,1.229,.574,1.423,1.087,1.115][k];
          type(label,c,-.712,u,w,k===4?1.785:1.658,pink,2,.347,ruby);
        }
      }
    });
  }
  const foot=arc.concat([[1366.329,-1135.647],[1366.295,-1126.616]]);
  slab(foot,H-.116,H,plaster,pale,null);
}
function serviceWing(){
  const p=poolEnd;
  // The podium edge itself is the 9.5 m terrace adjoining Trios.
  // Floor 3 onward steps back from both ends of the conservatory.
  const court=upperEast;
  slab([...p.slice(0,9),...court.slice(1,6).reverse()],9.429,9.582,plaster,light,null);
  slab([p[8],...court.slice(5,8),p[10],p[9]],9.439,9.583,plaster,light,slate);
  for(let i=0;i<court.length-1;i++){
    const a=court[i],b=court[i+1],f=bay(a,b),w=f.n;
    const narrow=i===2||i===5||i===9;
    const at=i===0||i===4?tall:i<4||i===6?incline:tall;
    const cols=i===0?3:i===1?2:i===3?2:i===7?3:i===8?3:i===10?2:1;
    for(let c=0;c<cols;c++){
      const l=c*w/cols,r=l+w/cols;
      if(narrow){
        f.box(l,.007,9.416,r,.411,at,tile);
        continue;
      }
      const width=i===10&&c===0?1.514:i===10?1.184:i===8?1.478:Math.min(2.345,(r-l)*.631);
      const num=at===tall?16:14;
      for(let k=0;k<num;k++){
        if(k===0)f.box(l,.012,9.411,r,.46,apron,tile);
        if(i===10&&c===0&&k>10){
          f.box(l,.007,risers[k]-.735,r,.384,(risers[k+1]??tall)-.735,pale);
          if(k===num-1)f.box(l,.007,tall-.736,r,.394,tall,greige);
        }else frameRoom(f,l,r,(l+r)/2,k,at,983*i+c*32,
          {thin:i===10,width,high:at===tall});
      }
      if(at===incline)f.box(l,.012,risers[14]-.736,r,.421,incline,warmGrey);
      if(i===10&&c===0){
        f.box(l+.214,.022,49.812,r-.118,.156,51.109,shade);
        for(let j=0;j<7;j++)f.box(l+.213,-.076,49.843+j*.17,r-.117,.112,49.923+j*.17,blueTrim);
      }
      f.front(l+.014,l+.027,-.019,9.531,at,joint);
    }
  }

}
export function marriottTower(){
  group('525 Bay • two-storey folded oriels and stepped guest wings');
  longSide(false);longSide(true);
  for(const side of [false,true]){
    returnEnd(side?0:1,1361.769,0,10,side);
    returnEnd(side?2:3,1366.27,10,12,side);
    returnEnd(side?4:5,1370.17,12,14,side);
  }
  group('525 Bay • curved circulation drum and two raised Marriott signs');
  drum();
  group('525 Bay • splayed rooms facing the porte cochère and Trios');
  stairBays();serviceWing();
}

