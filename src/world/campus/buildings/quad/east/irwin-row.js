// The 40 Irwin listing shows a low brick planting wall, turned porch
// column, bevelled front windows and adjacent 44/42, 40, 38/36 doors.
import { M,B,v,Z,rod,span,panel,plate,glazing,oak,zinc,quad,brass,cream } from '../../axis-north/fabric.js';
import { faceBrick } from '../../../../../engine/materials/masonry.js';
import { label } from '../../yonge-mid/finishes.js';
import { northIrwin,northStep,northPorch } from './irwin-site.js';
const brick=new M(0xa65640,faceBrick),red=new M(0x974c39,faceBrick),sill=new M(0xd3c1a7,.0216);
const fascia=new M(0xd2d4cd,.414),frame=new M(0xbec0af,.442),granite=new M(0xa2907b,.0214);
const navy=new M(0x27303c,.402),ink=new M(0x1d2227,.436),glow=new M(0xfdd893,1.37);
const wall=new M(0x756454,.37943),smoke=new M(0x596268,.37918),steel=new M(0x575e62,.46);
const grass=new M(0x446337,.414),yew=new M(0x37502e,.412),soil=new M(0x493428,.0214);
const pitch=new M(0x545257,.19),glass=glazing(-7),warm=glazing(-8);
const {base,top,start,going}=northStep;
function panes(l,r,d,z,t,n,finish=frame){
  panel(l,r,d+.071,z,t,glass);
  for(let i=0;i<=n;i++){
    const x=l+(r-l)*i/n;
    B(x-.037,d-.013,z,x+.035,d+.114,t,finish);
    if(i<n)B(x+.046,d+.001,z+.079,x+.062,d+.027,t-.082,steel);
  }
  for(const u of [z+.038,z+(t-z)*.533,t-.039]){
    B(l-.016,d-.022,u-.031,r+.013,d+.121,u+.039,finish);
  }
}
function room(l,r,z,t,back,kind){
  const x=(l+r)*.5,d=2.27;
  panel(l,r,d,z,t,back);
  for(const u of [l,r])B(u-.053,.071,z,u+.053,d+.043,t,sill);
  B(l,.028,z-.071,r,d+.02,z+.03,granite);
  B(l,.028,t-.053,r,d+.012,t+.062,cream);
  B(x-.284,1.423,t-.084,x+.285,1.761,t-.028,kind%3===0?glow:fascia);
  if(kind%3===0){
    for(let j=0;j<7;j++){
      const p=l+.043+j*(r-l-.081)/7;
      B(p,.452,z+.076,p+.069,.512,t-.115,frame);
    }
  }else{
    B(l+.112,1.306,z+.036,r-.104,1.857,z+.676,oak);
    B(l+.083,1.264,z+.633,r-.072,1.922,z+.743,sill);
    if(kind%2){
      rod(v(x,1.611,z+.745),v(x,1.611,z+1.014),.039,brass,8);
      rod(v(x,1.611,z+.996),v(x,1.611,z+1.21),.167,cream,11,.095);
    }else for(let j=0;j<4;j++){
      const a=x-.139+j*.076;
      B(a,1.519,z+.743,a+.061,1.732,z+.931+.024*j,j%2?navy:red);
    }
  }
}
function cut(a,b,z,t,l,r,bottom,head,n,kind,paint){
  B(a,.014,z,l,.308,t,paint);B(r,.014,z,b,.309,t,paint);
  B(l,.014,z,r,.314,bottom,paint);B(l,.014,head,r,.314,t,paint);
  room(l,r,bottom,head,kind%2?wall:smoke,kind);
  panes(l,r,.111,bottom,head,n);
  B(l-.099,-.071,head-.019,r+.097,.161,head+.173,sill);
  B(l-.073,-.092,bottom-.091,r+.071,.213,bottom+.021,sill);
}
function bayWindow(l,r,kind,paint){
  const bevel=Math.min(.448,(r-l)*.23);
  const line=[[l,.016],[l+bevel,-.581],[r-bevel,-.581],[r,.016]];
  const plan=[...line,[r,.244],[l,.244]];
  for(const [z,t] of [[1.003,2.869],[3.812,5.724]]){
    room(l,r,z,t,wall,kind+(z>3?1:0));
    plate(plan,z,granite);plate(plan,t,sill,true);
  }
  for(let j=0;j<3;j++)span(line[j],line[j+1],w=>{
    for(const [a,b] of [[.119,1.023],[2.855,3.848],[5.698,6.008]]){
      B(-.042,.018,a,w+.049,.248,b,paint);
      B(-.067,-.055,b-.128,w+.068,.249,b+.022,sill);
    }
    for(const [z,t] of [[1.007,2.878],[3.828,5.716]])panes(.054,w-.061,.089,z,t,j===1?2:1);
    B(-.038,-.021,5.994,w+.043,.124,6.512,frame);
    for(const z of [6.036,6.478])B(-.058,-.062,z,w+.061,.146,z+.081,fascia);
    for(const x of [0,w])B(x-.047,-.017,.142,x+.051,.103,5.931,paint);
  });
  plate(plan,6.527,steel);
  B(l,.018,5.836,r,.256,6.563,paint);
}
function lantern(x){
  B(x-.089,-.164,2.109,x+.083,.022,2.312,ink);
  B(x-.061,-.238,2.132,x+.062,-.138,2.285,glow);
  B(x-.111,-.279,2.281,x+.114,.008,2.329,steel);
  for(const p of [x-.065,x+.069])B(p-.011,-.243,2.104,p+.012,-.193,2.312,ink);
}
function door(x,no,d){
  B(x-.503,d+.054,top,x+.503,d+.287,2.797,navy);
  for(const dx of [-.213,.213]){
    const c=x+dx;
    for(const [z,t] of [[.862,1.514],[1.804,2.392],[2.476,2.669]]){
      B(c-.178,d+.011,z,c+.176,d+.062,t,ink);
      B(c-.146,d-.014,z+.042,c+.144,d+.026,t-.044,navy);
      B(c-.142,d-.022,z+.036,c+.143,d-.011,z+.059,steel);
    }
  }
  for(const dx of [-.518,.518])B(x+dx-.041,d-.034,top,x+dx+.044,d+.193,3.118,fascia);
  for(const z of [top,2.753,3.038])B(x-.55,d-.058,z,x+.556,d+.199,z+.077,frame);
  panel(x-.482,x+.474,d+.096,2.826,3.042,warm);
  panel(x-.489,x+.468,d+.565,2.803,3.152,smoke);
  B(x-.419,d-.023,.712,x+.414,d+.073,.839,brass);
  B(x-.222,d-.047,1.584,x+.228,d+.078,1.696,brass);
  B(x-.171,d-.058,1.625,x+.177,d-.046,1.665,ink);
  rod(v(x+.386,d-.012,1.623),v(x+.386,d-.113,1.623),.047,brass,9,.059);
  label(String(no),x,d-.071,2.411,.246,.13,brass);
}
function porch(l,r,doors,numbers,pair){
  const recess=pair?.213:.354;
  B(l,-1.145,.084,r,recess+.36,top,granite);
  for(const x of doors){
    B(x-.442,-.638,top,x+.438,-.108,top+.017,steel);
    for(let i=0;i<6;i++)B(x-.403,-.583+i*.079,top+.016,x+.398,-.566+i*.079,top+.024,ink);
  }
  for(let i=0;i<3;i++){
    const y=start+i*going,z=base+(top-base)*(i+1)/3;
    B(l,y,.121,r,y+going+.025,z,granite);
    B(l-.012,y-.018,z-.056,r+.013,y+going+.006,z+.008,sill);
  }
  for(const u of [l,r])B(u-.059,.006,top,u+.062,recess+.196,3.291,brick);
  if(pair)B(doors[0]+.548,.017,top,doors[1]-.546,recess+.332,3.232,brick);
  for(let i=0;i<doors.length;i++)door(doors[i],numbers[i],recess);
  const col=pair?r+.097:l-.094;
  B(col-.209,-1.619,.183,col+.204,-1.204,.776,brick);
  B(col-.237,-1.645,.735,col+.231,-1.179,.829,sill);
  rod(v(col,-1.413,.811),v(col,-1.413,3.091),.145,sill,15,.111);
  for(let j=0;j<12;j++){
    const x=col+.127*Math.cos(j*Math.PI/6),y=-1.413+.127*Math.sin(j*Math.PI/6);
    rod(v(x,y,.927),v(x,y,2.934),.014,fascia,5);
  }
  for(const [h,radius] of [[.849,.186],[.909,.159],[2.974,.152],[3.026,.186]]){
    rod(v(col,-1.413,h),v(col,-1.413,h+.066),radius,sill,15,radius+.019);
  }
  B(l-.378,-1.792,3.092,r+.339,.36,3.179,frame);
  B(l-.417,-1.834,3.172,r+.382,.409,3.297,fascia);
  B(l-.448,-1.859,3.289,r+.417,.421,3.357,frame);
  quad(v(l-.403,-1.828,3.341),v(r+.397,-1.828,3.341),v(r+.141,.072,3.752),v(l-.174,.072,3.752),pitch);
  // Both short faces of the lean-to close the dark edge above the trim.
  for(const [a,b] of [[l-.403,l-.174],[r+.397,r+.141]]){
    const p=v(a,-1.828,3.341),q=v(b,.072,3.752);
    quad(p,v(b,.072,3.341),q,p,fascia);
    const end=v(b,.072,3.335),low=v(a,-1.828,3.338);
    rod(low,end,.039,fascia,6);
  }
  B(l,-.009,3.116,r,.335,3.803,brick);
  lantern(pair?r+.037:l-.068);
}
function planter(a,b,d,kind){
  B(a,d,.117,b,d+.728,.556,brick);
  B(a-.022,d-.035,.527,b+.026,d+.765,.626,sill);
  B(a+.091,d+.072,.621,b-.079,d+.659,.648,soil);
  const n=Math.ceil((b-a)/.528);
  for(let i=0;i<n;i++){
    const p=v(a+(i+.5)*(b-a)/n,d+.385,.651);
    rod(p,p.add(Z.scale(.242+.062*((i+kind)%4))),.313,i%3?grass:yew,7,.239);
  }
}
function front(line,j){
  const [a,b,,,nums]=line,{left:l,right:r,doors,pair,bay}=northPorch(line);
  span(a,b,w=>{
    const paint=j%3===2?red:brick;
    const left=pair?r:0,right=pair?w:l;
    const half=Math.min(1.092,(right-left)*.436),p=bay-half,q=bay+half;
    B(left,.004,.119,p,.303,6.53,paint);
    B(q,.004,.119,right,.311,6.53,paint);
    if(pair)B(.002,.006,.119,l,.296,6.533,paint);
    else B(r,.006,.119,w,.288,6.533,paint);
    bayWindow(p,q,j,paint);
    porch(l,r,doors,nums,pair);
    const c=(l+r)/2;
    cut(l,r,3.722,6.53,c-.401,c+.408,3.933,5.756,1,j,paint);
    cut(pair?0:l,pair?r:w,6.53,9.333,c-.408,c+.406,6.962,8.774,1,j+1,paint);
    cut(left,right,6.53,9.333,bay-half*.877,bay+half*.877,6.954,8.828,3,j+2,paint);
    B(-.037,-.44,9.289,w+.054,.517,9.483,frame);
    B(-.055,-.487,9.471,w+.071,.227,9.624,fascia);
    for(let x=.112;x<w;x+=.177)B(x-.012,-.437,9.267,x+.016,.061,9.296,steel);
    if(right-left>1.621)planter(left+.241,right-.224,-1.914,j);
    for(const x of [pair?r-.095:l+.067]){
      B(x-.119,-.046,5.912,x+.114,.057,6.173,steel);
      B(x-.091,-.056,5.938,x+.09,-.039,6.147,ink);
    }
  });
}
function back([,,a,b],j){
  span(a,b,w=>{
    for(let i=0;i<3;i++){
      const z=.133+i*3.064;
      cut(0,w*.388,z,z+3.071,.435,w*.388-.313,z+.876,z+2.593,1,i+j,brick);
      cut(w*.388,w,z,z+3.071,w*.388+.266,w-.349,z+.234,z+2.688,3,i+j+2,red);
      B(w*.361,-1.187,z,w-.129,.112,z+.167,granite);
      for(let k=0;k<3;k++){
        const p=v(w*.361,0,z+.212),q=v(w*.361,-1.175,z+.212),s=v(w-.137,-1.175,z+.212),t=v(w-.137,0,z+.212);
        const l=[p,q,s][k],r=[q,s,t][k];
        const n=Math.ceil(l.sub(r).len()/.138);
        for(let a=0;a<=n;a++){
          const x=l.add(r.sub(l).scale(a/n));B(x.x-.016,x.y-.016,x.z,x.x+.016,x.y+.016,x.z+.924,steel);
        }
        rod(l.add(Z.scale(.921)),r.add(Z.scale(.921)),.036,ink,7);
      }
    }
    B(0,-.128,9.233,w,.339,9.61,fascia);
  });
}
function roof([a,b,c,d],j){

  span(a,b,w=>{
    // The rear membrane is continuous. Each front half has its own
    // short sloping cap, gutter, step flashing and skylight.
    const x=w*.573,y=6.28+.276*(j%3);
    const p=v(-.023,-.377,9.61),r=v(w+.027,-.378,9.61);
    const u=v(.117,3.482,10.198),t=v(w-.141,3.482,10.198);
    quad(p,r,t,u,pitch);
    quad(u,t,v(w-.172,4.607,9.72),v(.159,4.607,9.72),pitch);
    for(const [l,h] of [[p,u],[r,t]]){
      quad(l,h,v(h.x,4.601,9.704),v(h.x,.018,9.599),steel);
      rod(l,h,.031,steel,6);
    }
    rod(u,t,.054,steel,8);
    rod(v(-.034,-.512,9.541),v(w+.071,-.512,9.541),.064,frame,10);
    const corner=j%2?w-.037:.039;
    rod(v(corner,-.093,.192),v(corner,-.093,9.296),.051,frame,8);
    for(const z of [.788,3.742,6.718,8.941])B(corner-.078,-.155,z,corner+.079,.043,z+.041,steel);
    B(x-.631,y-.474,9.649,x+.631,y+.474,9.867,frame);
    B(x-.564,y-.415,9.871,x+.564,y+.415,9.909,smoke);
    B(x-.548,y-.392,9.912,x+.548,y+.391,9.924,warm);
    for(const u of [x-.543,x,x+.542])B(u-.019,y-.414,9.907,u+.019,y+.426,9.941,steel);
    B(w-.881,8.631,9.624,w-.314,9.249,10.533,brick);
    B(w-.916,8.589,10.523,w-.289,9.284,10.651,sill);
    for(const p of [w-.746,w-.487])rod(v(p,8.922,10.643),v(p,8.922,10.841),.098,steel,8);
  });
}
// Only the vertical returns have no windows. The two stepped long
// elevations are assembled by door group, independent of edge splits.
export function irwinReturns(f,z,h){
  if(Math.abs(f.n.x)>.94){
    f.ledge(-.018,f.width+.014,z,h,-.166,.009,brick);
    if(f.width>5)for(let i=0;i<3;i++){
      const p=f.width*(i+1)/4;
      f.ledge(p-.104,p+.122,.316,h-.2,-.037,.077,red);
    }
    f.ledge(-.03,f.width+.032,h-.191,h+.058,-.228,.117,frame);
  }
}
export function irwinCourt(){
  const frontEdge=northIrwin.flatMap(([a,b])=>[a,b]);
  const rear=northIrwin.slice().reverse().flatMap(([,,c,d])=>[c,d]);
  plate([...frontEdge,...rear],9.714,pitch);
  northIrwin.forEach((line,j)=>{front(line,j);back(line,j);roof(line,j);});
}
