// Components for a single surveyed elevation at a time. In the street
// drawings the centres are absolute world Y ordinates. This keeps the
// transoms, door lintels and roof valleys in register with every setback.
import {B,V,M,quad,turn,stroke,line,red,place} from '../robarts/sussex-detail.js';
import {cut,entry,sign,iron,ivory,stone,zinc,flue,sill,guard} from '../robarts/huron-detail.js';
import {cellar,drip,houseWall as wall,segment,sash,pipe,jack,triangle,vent,pilaster,grey,fir} from '../quad/west/fabric.js';
import {linedGable} from '../quad/west/george-houses.js';
import {level,wallHead} from './major-section.js';

export const brick=red(0x924632), pressed=red(0x854234), russet=red(0x713329), orange=red(0xa9583b),
  buff=red(0xad8859), soot=red(0x593732), wine=red(0x6e2922),
  offwhite=new M(0xd9d3c5,.0214), cream=new M(0xd6bb90,.0216), greyWash=new M(0x918986,.0215),
  timber=new M(0x392c2a,.0218), creamTrim=new M(0xeeeadb,.0218), navy=new M(0x253743,.0218),
  bottle=fir, oxblood=new M(0x612c24,.0218), gold=new M(0xd2af60,.31);
const both=[-1,1];

function overdoor(x,z,w,trim,no,mode){
  const r=w*.5+.16;
  if(mode==='fan') {
    for(let j=1;j<=7;j++){
      const a=j*Math.PI/8;
      line(x,-.028,z-.016,x+.436*w*Math.cos(a),-.028,z+.426*Math.sin(a),.018,trim);
    }
    name(x,z+.658,no,trim);
    return;
  }
  if(mode==='recess'){
    name(x,z+.104,no,trim);
    return;
  }
  const deep=mode==='porch'||mode==='fret',d=deep?.94:.387;
  B(x-r,-d,z+.226,x+r,.063,z+.44,trim);
  drip(x-r-.047,x+r+.047,-d,z+.406,.082,.078,zinc);
  name(x,z+.254,no,trim,-d);
  for(const k of both){
    const u=x+k*(r-.097);
    if(deep)pilaster(u,-d+.154,.076,z+.227,.109,trim);
    else line(u,-.05,z-.097,u,-d+.04,z+.246,.05,trim,5);
  }
  if(mode!=='fret')return;
  // Edward Johnson's white sawn brackets and pierced portico frieze.
  const y=-d+.087;
  for(let j=-6;j<=6;j++){
    const u=x+j*(r-.11)/6;
    line(u,y,z-.058,u,y,z+.219,.019,trim);
    line(u,y,z+.023,u,y,z+.095,.041,trim,7);
    if(j!==6){
      const m=u+(r-.11)/12;
      line(u,y,z+.381,m,y,z+.552,.024,trim,5);
      line(m,y,z+.552,u+(r-.11)/6,y,z+.381,.024,trim,5);
    }
  }
  drip(x-r,x+r,y,z-.068,.083,.075,trim);
  for(const k of both)for(let j=0;j<8;j++){
    const t=j*.19635,u=t+.19635;
    line(x+k*(r-.437+.31*Math.cos(t)),y,z-.381+.319*Math.sin(t),
      x+k*(r-.437+.31*Math.cos(u)),y,z-.381+.319*Math.sin(u),.041,trim);
  }
}
function name(x,z,no,m,y=0){
  if(!no)return;
  const ink=m===ivory||m===creamTrim?iron:creamTrim;
  B(x-.214,y-.045,z-.024,x+.214,y+.021,z+.141,m);
  sign(String(no),x,y-.052,z,.302,.116,ink);
}

// A framed canted bay is a void in the main wall and three separately
// recessed walls. The cheeks carry glass too, including at first floor.
function bay(x,w,h,trim,m,depth,upper){
  const r=w*.5,d=depth;
  const pts=[[x-r,0],[x-r*.62,-d],[x+r*.62,-d],[x+r,0]];
  for(let i=0;i<3;i++)segment(...pts[i],...pts[i+1],l=>{
    const centre=l*.5,wide=i===1;
    const glass=wide?l*.792:l*.632,n=wide&&l>1.32?2:1;
    const holes=[sash(centre,glass,1.046,2.097,n,trim,{grid:3,room:wide?.883:.423,drape:wide?'parted':null})];
    if(upper)holes.push(sash(centre,glass,h-2.449,1.917,n,trim,{room:wide?.912:.411,grid:2}));
    if(wide)holes.push(cellar(centre,glass,.302,.411));
    wall(0,l,.039,h,m,holes,159+i);
    for(const t of [.842,3.364,h-.216])drip(-.008,l+.008,0,t,.111,.119,t<1?sill:trim);
    B(0,-.071,h-.405,.073,.031,h-.117,trim);
  });
  B(x-r-.048,-d-.162,h-.093,x+r+.048,.07,h+.011,trim);
}

// One roof crossing, with an actual opening in the end triangle. The
// main slope and its rear flashing remain part of the surveyed section.
function peak(w,h,H,depth,m,tile,trim,lights,lace){
  const r=w*.5,t=(H-h)*.518+h,u=r*.482;
  if(lights){
    for(const k of both){
      const a=new V(k*u,0,h),b=new V(k*r,0,h),c=new V(k*u,0,t);
      if(k>0)quad(a,b,c,c,m);else quad(b,a,c,c,m);
    }
    wall(-u,u,h,t,m,[sash(0,1.437*u,h+.142,t-h-.267,lights,trim,{room:.814,grid:3})],173);
    triangle(0,0,t,u,H-t,m);
  }else triangle(0,0,h,r,H-h,m);
  linedGable(0,-.337,depth,h,H,w+.237,tile,trim);
  turn(0,depth,2,()=>triangle(0,0,h,r+.118,H-h,m));
  for(const k of both){
    B(k*r-.067,-.164,h-.195,k*r+.069,depth,h+.025,trim);
    stroke(k*(r+.087),-.319,h-.11,0,H-.037,.138,trim,.118);
    if(lace){
      stroke(k*(r-.021),-.204,h-.138,0,H-.417,.064,trim,.067);
      for(let j=1;j<=10;j++){
        const x=k*r*j/11,z=H-(H-h)*j/11;
        line(x,-.219,z-.245,x,-.219,z-.037,.027,trim,5);
      }
    }
  }
  if(lace)line(0,-.335,H-.609,0,-.335,H+.219,.048,trim,6);
}

function frontX(p,y,dir){
  let high=-Infinity;
  for(let i=0;i<p.p.length;i++){
    const a=p.p[i],b=p.p[(i+1)%p.p.length];
    if((a.y>y)===(b.y>y))continue;
    high=Math.max(high,dir*(a.x+(b.x-a.x)*(y-a.y)/(b.y-a.y)));
  }
  if(!Number.isFinite(high))throw Error('Major roof outside footprint '+p.id+' '+y);
  return dir*high;
}

export class Elevation {
  constructor(p){
    this.p=p;
    this.dir=p.left < -80?1:-1;
    this.lights=[];
    this.rearLights=[];
    this.sideLights=[];
    this.up=[];
    this.cladding=[];
    this.band=null;
    this.trim=creamTrim;
    this.dado=stone;
  }
  finish(s,m=brick,trim=creamTrim,accent=stone){
    this.s=s;this.m=m;this.trim=trim;this.dado=accent;
  }
  // Change the facing at a party line without introducing a second skin.
  face(a,b,m){this.cladding.push({a,b,m});}
  door(y,no,trim=timber,mode='hood',w=1.112,z=2.798){
    this.lights.push({y,no,trim,mode,w,z,kind:'door'});
  }
  sash(y,w=1.161,trim=this.trim,n=1,base=1.059,h=2.053){
    this.lights.push({y,w,trim,n,base,h,kind:'sash'});
  }
  high(y,w=1.09,n=1,trim=this.trim,base=4.424,h=1.901){
    this.sash(y,w,trim,n,base,h);
  }
  bay(y,w,trim=this.trim,depth=.481,m=this.m,floors=2){
    this.lights.push({y,w,trim,depth,m,kind:'bay',floors});
  }
  basement(y,w){this.lights.push({y,w,kind:'cellar'});}
  side(...xs){this.sideLights.push(...xs);}
  rear(y,w,door=false){this.rearLights.push({y,w,door});}
  gable(y,w,top,depth,m=this.m,trim=this.trim,n=1,lace=false,paint=this.s.paint){
    this.up.push(()=>{
      const x=frontX(this.p,y,this.dir),h=level(this.s,x,y)-.096;
      turn(x+this.dir*.092,y,this.dir>0?1:3,()=>peak(w,h,top,depth,m,paint,trim,n,lace));
    });
  }
  stack(x,y,top,m=this.m){
    this.up.push(()=>flue(x,y,level(this.s,x,y)-.711,top,m));
  }
  // Cut a continuous curb into the slate even on a steep rear slope.
  curb(x,y,w,d){
    const left=level(this.s,x-w/2,y),right=level(this.s,x+w/2,y);
    const z=Math.max(left,right,level(this.s,x,y))+.024;
    B(x-w/2,y-d/2,Math.min(left,right)-.073,x+w/2,y+d/2,z,zinc);
    return z;
  }
  fan(x,y){this.up.push(()=>vent(x,y,this.curb(x,y,.563,.563),.313,.147));}
  skylight(x,y,w=1.148,d=.89){
    this.up.push(()=>{
      const z=this.curb(x,y,w,d);
      B(x-w/2,y-d/2,z-.187,x+w/2,y+d/2,z+.177,zinc);
      B(x-w/2+.067,y-d/2+.067,z+.169,x+w/2-.067,y+d/2-.067,z+.231,navy);
      B(x-.025,y-d/2,z+.222,x+.025,y+d/2,z+.248,sill);
    });
  }
  // Measured openings are assigned to the actual visible interval. An
  // inset return is never given an extra generic door or row of windows.
  draw(f,i,z){
    const p=this.p,w=f.width,dir=this.dir,start=f.at(w,0),end=f.o;
    const mid=(start.y+end.y)/2;
    const front=f.n.x*dir>.711&&(dir>0?start.x>p.right-4.7:start.x<p.left+4.7);
    const rear=f.n.x*dir<-.716&&(dir>0?start.x<p.left+10.4:start.x>p.right-10.4);
    const side=Math.abs(f.n.y)>.769;
    const m=this.cladding.find(e=>mid>=e.a&&mid<e.b)?.m??this.m;
    const top=wallHead(f,this.s,z,m);
    if(top<z+.01)return;
    if(w<.34||top<z+.57){
      f.panel(0,w,z-.047,top,0,m);
      return;
    }
    place(start,f.u.scale(-1),()=>{
      const holes=[],details=[];
      const project=(t,a='y')=>w*(t-start[a])/(end[a]-start[a]);
      const fit=(u,width)=>Math.min(width,2*Math.min(u,w-u)-(width<.78?.11:.193));
      function admit(c){
        if(c.r<.137||c.low<=z||c.z+c.rise>=top-.079||c.z<c.low+.207)return false;
        for(const j of holes)if(Math.abs(j.x-c.x)<j.r+c.r+.056&&
            j.low<c.z+c.rise&&c.low<j.z+j.rise)return false;
        holes.push(c);
        return true;
      }
      if(front)for(const t of this.lights){
        const u=project(t.y),width=fit(u,t.w);
        if(width<.37)continue;
        const frame=t.trim;
        if(t.kind==='door'){
          const rise=t.mode==='fan'?.452:.086;
          if(width>.65&&admit(entry(u,width,.18,t.z,{trim:frame,rise,wood:true,split:t.z-.511,depth:.285})))
            details.push(()=>overdoor(u,t.z,width,frame,t.no,t.mode));
        }else if(t.kind==='bay'){
          const upper=t.floors===2&&top>6.129;
          const h=upper?Math.min(top-.137,7.983):3.673;
          if(width>1.202&&admit(cut(u,width,.043,h,{empty:true})))
            details.push(()=>bay(u,width,h,frame,t.m,t.depth,upper));
        }else if(t.kind==='cellar')admit(cellar(u,width));
        else {
          const h=Math.min(t.h,top-t.base-.372);
          if(admit(sash(u,width,t.base,h,t.n,frame,{grid:3,rise:.099,drape:t.base<3?'parted':null})))
            details.push(()=>jack(u,0,t.base+h+.103,width,this.dado,stone,.157));
        }
      }
      if(rear)for(const t of this.rearLights){
        const u=project(t.y),width=fit(u,t.w);
        if(width<.64)continue;
        admit(t.door?entry(u,width,.19,2.591,{wood:true,trim:this.trim}):sash(u,width,1.24,1.674,1,this.trim));
        if(top>6.123)admit(sash(u,width*.91,4.253,1.539,1,this.trim,{grid:2}));
      }
      if(side)for(const tx of this.sideLights){
        const u=project(tx,'x'),width=fit(u,1.075);
        if(width<.511)continue;
        admit(sash(u,width,1.394,1.704,1,this.trim,{grid:2,room:.957}));
        if(top>6.223)admit(sash(u,width,4.348,1.657,1,this.trim,{room:.94}));
      }
      wall(0,w,z-.029,top,m,holes,p.id%777+i);
      for(const detail of details)detail();
      if(front&&w>.91){
        drip(-.01,w+.01,0,top-.231,.152,.09,this.trim);
        if(this.band&&top>this.band+.39&&!holes.some(o=>o.low<this.band+.132&&o.z+o.rise>this.band))
          drip(0,w,0,this.band,.092,.107,this.dado);
        for(const t of this.cladding){
          const x=project(t.a);
          if(x>.219&&x<w-.219&&!holes.some(o=>Math.abs(o.x-x)<o.r+.084))
            B(x-.072,-.067,.13,x+.072,.016,top-.099,t.m);
        }
      }
      if((rear||front)&&w>3.652&&!holes.some(o=>o.x-o.r<.284))pipe(.133,0,z+.141,top-.114);
    });
  }
}
