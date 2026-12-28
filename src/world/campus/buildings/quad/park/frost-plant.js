import { M,B,v,quad,rod,faces,plate,segment,metal,zinc,aluminium,light } from '../../park-east/common.js';
import { stone,ivory,ashlar,face,green,granite,frame,bronzeTrim,low,top } from './frost-sills.js';
import { joints } from './frost-entries.js';
import { block } from '../../../../../engine/geometry/context.js';
const glass=new M(0x76838a,-7),high=new M(0x98a4a8,.417),black=new M(0x30343a,.364),
  fan=new M(0x696e73,.37931),bronze=new M(0x58483e,.37),lower=new M(0x6e8e95,-6),
  cap=new M(0xc2bdad,.0219),tar=new M(0xa89f92,.0219),room=new M(0x454445,.37928),
  seal=new M(0x445650,.35),screen=new M(0x557d71,-7);
export function endFace(f,south) {
  const c=f.width*(south?.492:.487),a=c-2.113,b=c+2.113;
  for(const [x,u] of [[0,a],[b,f.width]]) {
    f.panel(x,u,4.463,top,.005,stone);
    joints(f,x,u,4.463,top,1.478,.711,.019);
    f.ledge(x,x+.169,4.487,top,-.079,.047,ivory);
  }
  f.ledge(a,b,4.506,5.044,-1.891,.044,frame);
  f.panel(a,b,29.059,top,.006,face);
  for(let i=0;i<6;i++) {
    const z=5.064+i*3.991,h=z+3.987;
    for(const x of [a,b]) {
      quad(f.at(x,z,.044),f.at(x,h,.044),f.at(x,h,-3.928),f.at(x,z,-3.928),ashlar);
      f.ledge(x-.095,x+.092,z,h,-.174,.06,ivory);
    }
    f.ledge(a,b,z-.182,z+.204,-3.107,.018,face);
    f.ledge(a,b,h-.024,h+.057,-3.272,.02,stone);
    f.panel(a,b,z+.136,h,-3.734,room);
    f.panel(a,b,z+.222,h,-1.913,glass);
    for(const x of [a,c-1.061,c,c+1.053,b])f.ledge(x-.044,x+.032,z+.217,h,-1.984,-1.841,frame);
    for(const y of [z+.244,h-.867])f.ledge(a,b,y,y+.075,-1.962,-1.829,frame);
    if(south){
      const y=z+1.338;
      for(const x of [a+.088,c,b-.076])f.ledge(x-.034,x+.038,z+.186,y,-.333,-.216,metal);
      for(const y0 of [z+.354,y])rod(f.at(a,y0,-.279),f.at(b,y0,-.279),.028,metal,6);
      for(let k=0;k<26;k++) {
        const x=a+.113+k*.157;
        f.panel(x-.015,x+.016,z+.348,y,-.241,metal);
      }
    }
  }
  // North is set back along the five elevated gallery floors. The end
  // screens on the south are visible behind the sidewalk staging.
  f.ledge(-.118,f.width+.111,29.45,29.661,-.291,.126,metal);
  f.panel(0,f.width,.12,4.42,-2.547,room);
  f.ledge(0,f.width,.119,.892,-.68,-.144,granite);
  f.panel(0,f.width,.869,4.46,-.206,lower);
  f.ledge(0,f.width,3.116,4.461,-.401,.034,green);
  const n=south?9:8;
  for(let j=0;j<=n;j++){
    const x=j*f.width/n;
    f.ledge(x-.037,x+.038,.838,4.423,-.324,-.123,frame);
    f.panel(x-.036,x+.037,3.103,4.402,.051,bronzeTrim);
  }
  f.ledge(0,f.width,3.063,3.169,-.311,.052,metal);
  for(const x of [a+.131,b-.123])f.ledge(x-.487,x+.482,.161,3.119,-.431,.067,granite);
}
const outline=[
  [1030.55, -313.04],[1033.51, -310.82],[1036.41, -308.53],[1039.25, -306.16],
  [1042.03, -303.71],[1044.73, -301.19],[1047.37, -298.59],[1049.94, -295.93],
  [1052.43, -293.19],[1054.85, -290.4],[1055.52, -289.59],[1057.8, -286.81],
  [1060.0, -283.97],[1062.13, -281.06],[1064.17, -278.1],[1066.12, -275.08],
  [1068.0, -272.02],[1069.49, -269.43],[1070.9, -267.29],[1078.69, -271.56],
  [1077.1, -274.49],[1075.44, -277.37],[1073.69, -280.2],[1071.86, -282.99],
  [1069.96, -285.72],[1067.98, -288.39],[1065.92, -291.01],[1064.97, -292.17],
  [1068.64, -294.79],[1072.86, -298.04],[1061.39, -310.57],[1057.74, -307.12],
  [1054.61, -304.01],[1052.28, -306.49],[1049.88, -308.9],[1047.41, -311.24],
  [1044.88, -313.51],[1042.28, -315.7],[1039.61, -317.81],[1036.89, -319.84],
  [1036.08, -320.42]
];
export function frostPlant() {
  plate(outline,34.68,cap);
  faces(outline,(f,i)=>{
    const w=f.width;
    const n=Math.max(1,Math.round(w/(i<18?.329:.476)));
    f.panel(0,w,29.422,34.708,0,fan);
    for(let j=0;j<=n;j++){
      const x=w*j/n;
      f.ledge(x-.047,x+.043,29.517,34.719,-.031,.236,high);
      if(i<18)f.panel(x-.028,x+.032,29.573,34.704,.255,light);
    }
    for(const z of [29.718,31.986,34.414])f.ledge(-.017,w+.017,z,z+.102,-.136,.104,frame);
    if(i===18||i===21||i===25||i===29) {
      for(let k=0;k<21;k++){
        const z=29.913+k*.203;
        quad(f.at(0,z,.181),f.at(w,z,.181),f.at(w,z+.097,.036),f.at(0,z+.097,.036),ashlar);
      }
    }
    f.ledge(-.032,w+.036,34.579,34.799,-.333,.207,aluminium);
  });
  // The rear spur shares the upper storey's roof but is a full-height
  // extension. Its true outline goes 5 m beyond the office-wall baseline.
  for(const [x,y,r] of [[1045.842,-309.422,.317],[1051.046,-303.059,.479],
    [1056.088,-297.927,.296],[1064.512,-286.933,.426],[1072.204,-274.624,.211]]){
    B(x-r,y-r,34.628,x+r,y+r,34.792,tar);
    rod(v(x,y,34.79),v(x,y,35.049),r*.551,zinc,9);
    rod(v(x,y,35.018),v(x,y,35.121),r*.722,aluminium,10);
  }
  const f=segment([1061.39,-310.57],[1072.86,-298.04]);
  for(const x of [2.034,4.57,7.116,9.626,12.133,14.876]) {
    f.ledge(x-.331,x+.335,34.674,34.798,4.109,4.778,zinc);
    const p=f.at(x,34.798,4.46);
    rod(p,p.add(v(0,0,.336)),.236,aluminium,8);
    rod(p.add(v(0,0,.321)),p.add(v(0,0,.451)),.289,high,9);
  }
  for(let i=1;i<17;i++) {
    const f=segment(outline[i],outline[i+1]);
    // Short seams across the curved part. Clip to the two surveyed
    // faces by projecting along the station's inward normal.
    f.ledge(.026,.044,34.66,34.711,-8.566,-.196,tar);
  }
  for(const [x,y,z] of [[1018.113,-317.448,31.617],[1023.466,-326.141,31.103],
    [1077.819,-257.217,30.797],[1084.912,-259.097,30.676]]){
    B(x-.218,y-.219,29.465,x+.216,y+.226,29.845,stone);
    rod(v(x,y,29.799),v(x,y,z),.044,zinc,7);
    rod(v(x,y,z-.348),v(x,y,z+.016),.064,aluminium,8);
  }
}
// The spring photography shows protective scaffolding on the southern
// return, the rear projection and the upper band near the main doorway.
// Mesh strips are open between working decks to retain the office detail.
export function scaffold(f,ranges,shroud=false) {
  const w=f.width,n=Math.max(1,Math.round(w/2.426)),[z,h]=ranges;
  const count=Math.max(2,Math.round((h-z)/2.138));
  if(z>1){
    // Beam feet sit behind the roof coping and the two uprights take
    // the load to the lintel. Keep the pedestrian path underneath.
    for(const x of [.131,w*.5,w-.131]){
      f.ledge(x-.123,x+.139,29.514,29.721,-2.536,-.918,bronzeTrim);
      f.ledge(x-.094,x+.096,29.698,29.831,-2.41,1.921,frame);
      rod(f.at(x,29.733,-1.812),f.at(x,30.761,-.168),.054,zinc,6);
      rod(f.at(x,30.755,-.168),f.at(x,29.747,1.778),.053,zinc,6);
      rod(f.at(x,29.788,1.76),f.at(x,z,1.763),.026,metal,5);
      f.ledge(x-.121,x+.122,4.595,4.827,-.245,1.822,frame);
      rod(f.at(x,5.382,.001),f.at(x,4.773,1.61),.043,zinc,5);
    }
  }
  for(let j=0;j<=n;j++) {
    const x=w*j/n;
    for(const d of [.494,1.632]){
      rod(f.at(x,z,d),f.at(x,h,d),.033,zinc,6);
      rod(f.at(x,z,d),f.at(x,z+.042,d),.113,frame,7);
      if(z<1) {
        const p=f.at(x,0,d);
        block(p.x-.062,p.y-.071,p.x+.065,p.y+.066);
      }
    }
    for(let i=0;i<=count;i+=2){
      const y=z+(h-z)*i/count;
      rod(f.at(x,y,.418),f.at(x,y,1.72),.028,aluminium,5);
    }
  }
  for(let i=0;i<=count;i++){
    const y=z+(h-z)*i/count;
    rod(f.at(0,y,1.651),f.at(w,y,1.651),.026,zinc,5);
    if(i===0)continue;
    if(i%2===1||i===count){
      f.ledge(.019,w-.016,y-.112,y-.028,.369,1.667,bronzeTrim);
      f.ledge(.014,w-.019,y-.113,y+.048,1.639,1.71,seal);
    }
    for(let k=0;k<n;k+=3){
      const a=k*w/n,b=(k+1)*w/n;
      rod(f.at(i%2?a:b,y,1.654),f.at(i%2?b:a,y-(h-z)/count,1.654),.021,metal,5);
    }
    if(shroud&&i>1) {
      f.panel(0,w,y-(h-z)/count,y-.076,1.788,screen);
      // Perforated mesh is kept transparent between its reinforcing tapes.
      for(let t=0;t<12;t++){
        const along=y-(h-z)*t/(count*12);
        f.panel(.016,w-.016,along-.047,along,1.807,green);
      }
      f.panel(0,w,y-.109,y+.039,1.802,green);
    }
  }
}
