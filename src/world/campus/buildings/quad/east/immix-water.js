// The open pool sits in a cut-out of the 12.45 m deck. The level of
// the adjacent Fire Hall pavilion differs by more than five metres.
import { B,M,v,X,Y,Z,rod,tri,quad,plate,face,panel,span,rect,group,lead,ash,zinc,cream,iron,glazing } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { exhaust } from './assembly.js';
import { officeRoof,marugame,merchant,southLine,upperStreet,flyingBase } from './immix-site.js';
const z=flyingBase;
const ashlar=new M(0xaaa29b,.0214),coping=new M(0xb0aaa1,.0216),pewter=new M(0x6d6d6e,.437);
const joint=new M(0x807b73,.0214),sill=new M(0x787979,.0216),steel=new M(0xbfc7c3,.47);
const sheet=new M(0x575656,.0224),black=new M(0x26262a,.417),stone=new M(0xbfb8ac,.0216);
const canvas=new M(0x646264,.0218),metal=new M(0x383739,.415),frit=new M(0xacc9cf,-8);
const tile=new M(0x7ebec8,.413),glaze=new M(0xc8e3db,.398),grout=new M(0x92bcbf,.396);
const water=new M(0x62b6c4,-11.5),blue=new M(0x1b3438,.422),red=new M(0xb52b17,.413);
const u=1547.68,v0=1551.17,a=-237.478,b=-223.393;
function orders(){
  // The underside of the deep end remains visible from the shop's
  // upper floor. The podium ceiling stops at the old east walls.
  plate(officeRoof,z-1.319,sheet);
  plate(officeRoof,z-1.327,joint,true);
  const west=officeRoof.slice(0,5);
  const y=-239.28;
  const p=[...west,[u,y],[u,-220.884],...upperStreet.slice(3)];
  const e=[...marugame,...upperStreet.slice(1,3),[v0,-220.826],[v0,y]];
  for(const ring of [p,e,rect(u,y,v0,a),rect(u,b,v0,-220.841)]){
    plate(ring,z-.027,ashlar);plate(ring,z-.231,joint,true);
  }
  // Joint runs follow the pool curb. No paint or plaster across
  // the water, even at distant LOD.
  for(let j=0;j<17;j++){
    const s=a+j*.817;
    B(1545.016,s,z-.034,u-.23,s+.015,z-.022,joint);
    B(v0+.287,s,z-.032,1552.69,s+.015,z-.021,joint);
  }
  for(const r of [1545.853,1546.665,1547.472,1551.969])
    B(r,a-.239,z-.035,r+.013,b+.392,z-.019,joint);
  for(const x of [u-.211,v0]){
    B(x,a-.204,z-.097,x+.211,b+.21,z+.007,coping);
    for(let j=0;j<18;j++){
      const y=a-.19+(b-a+.41)*j/18;
      B(x,y,z-.019,x+.21,y+.012,z+.011,joint);
    }
  }
  for(const y of [a-.203,b])B(u,y,z-.083,v0,y+.204,z+.009,coping);
}
function railing(A,D,n){
  elevation(A,D,w=>{
    B(0,-.04,z-.061,w,.037,z+.09,sill);
    B(0,-.029,z+1.138,w,.033,z+1.188,black);
    for(let i=0;i<n;i++){
      const x=i*w/n,r=x+w/n;
      panel(x+.009,r-.008,.001,z+.059,z+1.142,frit);
      B(x-.012,-.025,z+.071,x+.011,.026,z+1.158,pewter);
      for(const c of [x+.16,r-.164]){
        B(c-.031,-.03,z+.011,c+.032,.032,z+.115,steel);
        B(c-.022,-.034,z+1.087,c+.024,.035,z+1.148,pewter);
      }
    }
  });
}
function basin(){
  B(u-.136,a-.124,z-1.286,v0+.124,b+.146,z-1.131,tile);
  B(u-.125,a-.059,z-1.147,u+.013,b+.033,z-.029,glaze);
  B(v0-.021,a-.066,z-1.152,v0+.143,b+.067,z-.032,tile);
  B(u,a-.047,z-1.127,v0,a+.023,z-.017,tile);
  B(u,b-.021,z-1.126,v0,b+.043,z-.012,glaze);
  for(let i=1;i<18;i++){
    const x=u+(v0-u)*i/18;
    B(x,a,z-1.133,x+.009,b,z-1.126,grout);
  }
  for(let j=1;j<72;j++){
    const y=a+(b-a)*j/72;
    B(u,y,z-1.132,v0,y+.009,z-1.124,grout);
  }
  B(v0-.91,a+.123,z-1.129,v0-.791,b-.02,z-1.113,blue);
  for(const s of [a+.226,b-.233])B(v0-1.347,s,z-1.126,v0-.371,s+.133,z-1.108,blue);
  for(let k=0;k<5;k++){
    const h=z-.23-.18*k, y=a+.27*k;
    B(u+.01,y,z-1.113,v0-1.293,y+.279,h,tile);
    B(u+.023,y+.244,h-.032,v0-1.291,y+.282,h+.012,glaze);
  }
  plate(rect(u+.005,a+.011,v0-.012,b-.009),z-.091,water);
  for(const x of [u+.23,v0-1.265]){
    const path=[[a-.103,z+.018],[a-.103,z+.627],[a-.068,z+.716],[a+.008,z+.779],[a+.157,z+.792],
      [a+.319,z+.753],[a+1.368,z+.154],[a+1.403,z+.076],[a+1.406,z-1.124]];
    for(let i=1;i<path.length;i++)
      rod(v(x,...path[i-1]),v(x,...path[i]),.031,steel,9);
    rod(v(x,a-.103,z+.009),v(x,a-.103,z+.071),.071,metal,10);
  }
}
function recliner(fine){
  for(const x of [-.339,.338]){
    for(const y of [-.693,.243])B(x-.018,y-.024,0,x+.021,y+.022,.268,black);
    rod(v(x,-.927,.249),v(x,.269,.249),.034,metal,4);
    rod(v(x,.243,.247),v(x,.931,.742),.032,metal,4);
    if(fine){
      rod(v(x,.649,.538),v(x,.247,.119),.018,black,5);
      B(x-.021,-.699,.032,x+.022,.263,.068,black);
      rod(v(x,.241,.119),v(x,.402,.531),.018,lead,4);
    }
  }
  B(-.332,-.939,.228,.331,.276,.294,canvas);
  quad(v(-.332,.256,.291),v(.333,.256,.291),v(.333,.94,.771),v(-.332,.94,.771),canvas);
  if(fine)for(let j=0;j<10;j++){
    const y=-.91+j*.113;
    B(-.338,y,.291,.337,y+.024,.301,ash);
  }
}
function terrace(){
  const p=[1552.38,-238.689],n=[1552.226,-221.732];
  railing(p,n,13);railing(n,[1546.742,-221.817],5);railing([1545.235,-238.747],p,6);
  span(n,p,w=>{
    for(const m of [5.87,14.171]){
      B(m-.63,-.043,z+.583,m+.621,.011,z+1.073,cream);
      label('SHALLOW WATER',m,-.051,z+.922,1.079,.137,black);
      label('NO DIVING',m,-.051,z+.719,.761,.141,black);
    }
  });
  span([1552.273,-238.68],[1545.317,-238.741],()=>{
    const x=1.076;
    B(x-.418,-.087,z+.041,x+.403,.024,z+1.877,stone);
    label('NO DIVING',x,-.098,z+1.141,.696,.131,black);
    for(const h of [1.041,.951,.807,.711,.597,.468])B(x-.312,-.098,z+h,x+.308,-.086,z+h+.014,pewter);
    for(let j=0;j<18;j++){
      const pt=i=>v(x-.701+Math.sin(i*Math.PI/9)*.334,-.066,z+1.35+Math.cos(i*Math.PI/9)*.334);
      rod(pt(j),pt(j+1),.071,j%5===0?cream:red,8);
    }
  });
  elevation([1545.176,-237.546],[1545.055,-231.873],(_,fit)=>{
    for(const pos of [.779,1.78,2.764,3.741])fit(recliner,pos,-1.039,z-.023,1,1,47);
  });
  B(1545.036,-239.104,z-.026,1552.756,-238.887,z+.092,pewter);
}
function southernWing(){
  const p=[1546.99,-267.837],q=[1554.932,-267.761],r=[1554.852,-259.488],s=[1546.934,-259.584];
  plate([p,q,r,s],z+.013,sheet);
  for(const [a,b] of [[p,q],[q,r],[r,s]]){
    span(a,b,w=>{
      B(0,-.049,z-.037,w,.132,z+.302,joint);
      B(-.036,-.076,z+.279,w+.034,.158,z+.338,pewter);
    });
  }
  for(let i=0;i<9;i++){
    const x=1547.504+i*.837;
    B(x,-267.634,z+.008,x+.021,-259.861,z+.032,pewter);
  }
  B(1551.17,-265.017,z+.008,1552.76,-263.31,z+.18,metal);
  B(1551.264,-264.936,z+.167,1552.653,-263.399,z+.229,joint);
  exhaust(1551.98,-264.16,z+.221,.437,.883);
  B(1548.943,-263.03,z+.017,1549.454,-262.501,z+.197,pewter);
  exhaust(1549.19,-262.764,z+.182,.141,.418);
  for(const y of [-266.88,-261.851]){
    B(1552.314,y,z+.009,1553.208,y+.873,z+.144,metal);
    B(1552.396,y+.073,z+.127,1553.143,y+.794,z+.206,sill);
  }
}
export function immixWater(){
  group('北露台泳池和南侧低翼 · IMMIX pool and merchant roof');
  orders();
  basin();
  terrace();
  southernWing();
}
