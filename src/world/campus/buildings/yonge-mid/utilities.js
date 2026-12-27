// Service sides are inferred from the depth of the lot and the use of the
// ground floor. Internal loading equipment, ducts and skylights stay within
// the surveyed rear plane. Local positive y runs from lane to street.
import {B,rod,v,face,quad,X,Y,Z,pair,panel,brass,zinc,bronze,iron,black,lead,
  walls,cream,pale,ivory,glazing,slate,stone,condenser,label,enamel,ash} from './finishes.js';
import {drawing} from './refits.js';
import {modern} from './highrise.js';

function lightWell(x,y,t,r,d){
  B(x-r,y,t,x+r,y+d,t+.253,lead);
  for(const s of pair){
    const a=v(x+s*r,y,t+.25),b=v(x,y,t+.593);
    quad(a,b,b.add(Y.scale(d)),a.add(Y.scale(d)),glazing(-7));
    quad(a.add(Z.scale(-.051)),b.add(Z.scale(-.051)),b.add(v(0,d,-.051)),a.add(v(0,d,-.051)),slate);
    for(let k=0;k<4;k++)rod(a.add(Y.scale(d*k/3)),b.add(Y.scale(d*k/3)),.038,zinc,4);
  }
  B(x-.061,y-.047,t+.576,x+.061,y+d+.031,t+.633,iron);
}
function kitchenVent(x,y,t,d){
  const z=t+.573;
  B(x-.41,y-.34,t,x+.41,y+.413,z,iron);
  B(x-.209,y,z-.332,x+.211,y+d,z+.064,zinc);
  for(let k=0;k<d;k+=.753)B(x-.224,y+k,z-.341,x+.226,y+k+.032,z+.077,lead);
  B(x-.297,y+d-.193,t,x+.303,y+d+.182,z+.091,lead);
  rod(v(x,y+d,z+.083),v(x,y+d,z+.556),.144,zinc,8);
  rod(v(x,y+d,z+.556),v(x,y+d,z+.764),.318,iron,9,.257);
  rod(v(x,y+d,z+.764),v(x,y+d,z+.853),.248,zinc,9,.136);
}
function chimney(x,y,t,m,n){
  const r=.136*n+.075;
  B(x-r-.082,y-.245,t,x+r+.082,y+.246,t+.226,lead);
  B(x-r,y-.177,t+.189,x+r,y+.176,t+1.295,m);
  B(x-r-.045,y-.233,t+1.165,x+r+.046,y+.23,t+1.236,m);
  B(x-r-.063,y-.241,t+1.295,x+r+.062,y+.241,t+1.371,ash);
  for(let i=0;i<n;i++){
    const u=x+(i-(n-1)*.5)*.252;
    rod(v(u,y,t+1.367),v(u,y,t+1.677),.098,walls.oxide,8,.091);
    rod(v(u,y,t+1.628),v(u,y,t+1.697),.119,walls.umber,8);
    rod(v(u,y,t+1.697),v(u,y,t+1.702),.084,black,8);
  }
}
export function plant(f,w,t,clip){
  const spec=drawing(f),a=f.d-clip-.811;
  if(a<1.632)return;
  // Continuous metal cap flashings on the felt. Direction changes on gabled lots.
  if(clip>2){
    for(let y=1.192;y<a;y+=1.137)face(v(.132,y,t+.018),X.scale(w-.269),Y.scale(.028),lead);
  }else for(let x=.59;x<w-.24;x+=1.071)
    face(v(x,.203,t+.019),X.scale(.027),Y.scale(a-.123),lead);
  if(modern(f)){
    if(f.head||f.tail){
      const y=1.097+spec.reveal;
      condenser(.527,y,t,1.53);
      B(.298,y-.282,t+.018,2.379,y+1.804,t+.102,lead);
      if(w>8.871) {
        B(w-3.644,.519,t,w-.731,2.307,t+1.552,iron);
        for(let j=0;j<9;j++)B(w-3.694,.461,t+.113+j*.149,w-.674,2.383,t+.169+j*.149,zinc);
        B(w-3.735,.426,t+1.529,w-.623,2.396,t+1.658,pale);
      }
    }
    return;
  }
  const hot=['dining','bar','lounge','coffee','cake'].includes(f.display);
  const side=Number(f.entry[1])===0?w-.654:.654;
  const offset=Math.min(a-.585,1.095+spec.reveal*a*.65);
  if(f.head||f.tail||spec.mount==='edge'||spec.mount==='ribs')
    chimney(side,offset,t,walls[f.wall],spec.lights==='grid'?3:spec.mount==='ribs'?2:1);
  if(hot&&a>6.113)kitchenVent(w*.5,.818+spec.sill,t,2.153+spec.reveal*2.17);
  if(a>9.11){
    const x=w*.5+(side<w*.5?1:-1)*Math.min(.62,w*.097);
    if(spec.mount==='tray'||spec.mount==='edge'||f.style==='postal'||f.style==='caa'){
      lightWell(x,a*.676,t,Math.min(.823,w*.169),1.23+spec.reveal);
      if(w>8.844)lightWell(x-2.813,a*.676,t,.732,1.23+spec.reveal);
    }else if(spec.lights!=='frost'){
      const width=Math.min(w*.291,.832+spec.sill);
      condenser(x-width*.5,a*.65,t,width);
    }
  }
  if(a>13.15&&w>4.07){
    const x=side<w*.5?w-.963:.971,y=a*.844;
    B(x-.627,y-.568,t,x+.614,y+.572,t+.221,slate);
    B(x-.641,y-.592,t+.221,x+.648,y+.591,t+.289,zinc);
    for(let i=0;i<2;i++){
      const q=x+(i-.5)*.728;
      B(q-.073,y-.629,t+.173,q+.071,y-.576,t+.277,black);
    }
  }
}
function ladder(x,h){
  for(const s of pair){
    const a=x+s*.294;
    rod(v(a,-.243,2.314),v(a,-.243,h+.712),.033,lead,5);
    rod(v(a,-.243,h+.712),v(a,.155,h+.712),.033,lead,5);
    rod(v(a,.155,h+.712),v(a,.155,h+.073),.033,lead,5);
    for(let z=2.458;z<h;z+=1.969)B(a-.028,-.255,z,a+.027,.011,z+.046,iron);
  }
  for(let z=2.452;z<h+.591;z+=.334)B(x-.294,-.268,z,x+.294,-.228,z+.029,iron);
}
export function lane(f,w,h){
  const m=walls[f.wall],spec=drawing(f),industrial=modern(f)||w>7.311;
  const wide=industrial&&w>5.163&&spec.lights!=='reed';
  const r=wide?Math.min(1.769,w*.21):.547;
  const left=Number(f.entry[1])===0||spec.mount==='edge';
  const u=left?.586+r:w-r-.586;
  const d=wide?3.026+spec.sill*.472:2.186+spec.reveal*.296;
  const finish=spec.mount==='ribs'?bronze:spec.lights==='grid'?enamel.pine:spec.lights==='bar'?lead:iron;
  B(0,.011,.078,w,.193,h,m);
  B(.036,-.041,.142,w-.033,.067,.471,stone);
  B(u-r,-.101,.166,u+r,.159,d+.076,finish);
  B(u-r-.09,-.142,d,u+r+.084,.107,d+.097,ash);
  panel(u-r+.063,u+r-.064,-.115,.197,d-.042,wide?zinc:finish);
  if(wide){
    for(let z=.263;z<d-.057;z+=.124)panel(u-r+.073,u+r-.074,-.12,z,z+.019,lead);
    for(let i=0;i<3;i++){
      const x=u+(i-1)*r*.592;
      B(x-.29,-.137,1.546,x+.29,-.105,1.849,iron);
      panel(x-.25,x+.25,-.142,1.581,1.808,slate);
    }
    B(u-r-.064,-.3,d-.073,u+r+.064,.067,d+.187,lead);
  }else{
    if(spec.lights==='grid'||spec.lights==='reed'){
      B(u-.341,-.132,1.211,u+.341,-.109,1.986,black);
      panel(u-.291,u+.29,-.136,1.267,1.932,glazing(-6));
      for(let j=0;j<4;j++)B(u-.213+j*.141,-.171,1.217,u-.192+j*.141,-.132,1.948,lead);
    }
    B(u+.334,-.198,1.033,u+.419,-.107,1.139,brass);
    B(u-.449,-.14,.21,u+.45,-.115,.431,zinc);
    for(const z of [.456,1.191,1.931])B(u-.493,-.146,z,u-.412,-.108,z+.093,iron);
  }
  B(u-.316,-.314,d+.212,u+.316,-.021,d+.304,lead);
  B(u-.218,-.277,d+.175,u+.223,-.154,d+.216,ivory);
  if(!wide&&w>3.6)label(String(f.id),u,-.156,2.026,.362,.092,cream);
  const x=left?w-.217:.217;
  rod(v(x,-.104,.344),v(x,-.104,h),.057,zinc,6);
  rod(v(x,-.289,.213),v(x,-.104,.371),.06,zinc,6);
  for(let z=.51;z<h;z+=2.816)B(x-.076,-.171,z,x+.076,.018,z+.042,lead);
  const meter=left?w-.723:.723;
  B(meter-.181,-.204,.912,meter+.18,.028,1.453,lead);
  rod(v(meter,-.199,1.265),v(meter,-.283,1.265),.126,pale,9);
  rod(v(meter,-.281,1.265),v(meter,-.292,1.265),.081,slate,9);
  for(const s of pair){
    const a=meter+s*.118;
    rod(v(a,-.071,.2),v(a,-.071,2.657),.019,zinc,5);
  }
  if(h<5.641)return;
  const access=(f.tail||spec.mount==='ribs')&&w>4.4&&h<24.1;
  const c=access?.984:.098,l=left?0:c,right=left?w-c:w;
  if(access)ladder(left?w-.612:.612,h);
  const n=Math.max(1,Math.round((right-l)/(spec.lights==='grid'?2.197:3.074)));
  const levels=Math.max(1,Math.round((h-4.077)/(industrial?3.811:3.133)));
  for(let j=0;j<levels;j++)for(let i=0;i<n;i++){
    const a=l+(i+.5)*(right-l)/n,z=4.06+(h-4.159)*j/levels;
    const b=Math.min(h-.283,z+1.053+spec.sill),r=Math.min((right-l)/n*.31,spec.lights==='grid'?.478:.614);
    if(f.style==='blind'||f.style==='caa'||(spec.lights==='slat'&&i===0&&j>0)) {
      if(i===0&&j===0)for(let k=0;k<8;k++)B(a-.453,-.134,z+.072*k,a+.454,.047,z+.043+.072*k,ash);
      continue;
    }
    B(a-r,-.061,z,a+r,.041,b,finish);
    panel(a-r+.046,a+r-.047,-.067,z+.045,b-.044,glazing(-7));
    B(a-r-.048,-.156,z-.095,a+r+.047,.036,z,ash);
    B(a-r,-.094,z+(b-z)*.518,a+r,-.055,z+(b-z)*.518+.042,finish);
    if(spec.lights==='grid'||spec.lights==='bar')B(a-.021,-.094,z,a+.021,-.055,b,finish);
    if(!industrial)B(a-r-.068,-.091,b,a+r+.069,.042,b+.109,spec.mount==='edge'?cream:m);
  }
}
