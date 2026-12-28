// Roof positions estimated from Toronto's orthophoto, correcting the
// apparent offset of each tower separately against its surveyed edge.
import { B, M, v, rod, pole, quad, segment, aluminium, metal } from './common.js';
const dark=new M(0x292b30,.371),cap=new M(0xc2bfb9,.37),duct=new M(0x9c9b96,.42),
  tile=new M(0xbcb8ae,.0216),glass=new M(0x608388,-6),lamp=new M(0xfce8bb,1.11);
function vent(x,y,z,r){
  pole(x,y,z,z+.452,r*.76,metal,10);
  pole(x,y,z+.44,z+.543,r,cap,10);
}
function fan(x,y,z,r){
  pole(x,y,z,z+.314,r,aluminium,32);
  pole(x,y,z+.311,z+.346,r*.938,dark,32);
  for(let j=0;j<9;j++){
    const a=2*j*Math.PI/9;
    rod(v(x,y,z+.408),v(x+r*.87*Math.cos(a),y+r*.87*Math.sin(a),z+.408),r*.074,duct,5);
  }
  pole(x,y,z+.393,z+.571,r*.216,aluminium,12);
}
function unit(x,y,z,w,h,t){
  B(x,y,z,x+w,y+h,z+.118,dark);
  B(x+.038,y+.034,z+.105,x+w-.036,y+h-.051,z+t,duct);
  B(x-.018,y-.018,z+t-.041,x+w+.018,y+h+.031,z+t+.068,cap);
  for(let dz=.179;dz<t-.08;dz+=.126){
    B(x+.153,y+.013,z+dz,x+w-.16,y+.048,z+dz+.069,metal);
    B(x+w-.047,y+.154,z+dz,x+w-.019,y+h-.16,z+dz+.071,metal);
  }
}
export function towerRoofs(){
  // 55 Charles, Bay side. The tall fan well sits on the lower north
  // roof and is separate from the narrow white 93.34 m plant cap.
  B(1308.487,394.836,90.86,1313.42,399.88,91.113,dark);
  unit(1308.82,395.161,91.094,4.098,4.287,2.891);
  fan(1310.872,397.292,94.054,1.921);
  for(let i=0;i<3;i++){
    const x=1305.136+1.188*i;
    unit(x,395.212,90.91,1.03,1.731,.741);
    fan(x+.52,396.201,91.711,.422);
  }
  B(1306.345,397.161,91.117,1309.206,397.753,91.764,aluminium);
  B(1305.578,392.839,90.896,1306.166,395.455,91.556,aluminium);
  unit(1302.791,399.678,90.884,2.331,2.674,1.797);
  unit(1313.513,402.879,90.892,2.428,2.933,1.446);
  for(const x of [1301.18,1304.328,1312.107])vent(x,391.247,93.324,.197);
  for(const y of [386.086,387.77,389.927])vent(1302.211,y,93.311,.236);
  // T139278 is a narrow projecting bay of the same building. The
  // spring photograph shows pale glass over its lower 82.58 m return.
  B(1317.63,398.606,82.565,1319.244,401.567,82.824,dark);
  B(1317.711,398.692,82.817,1319.166,401.475,82.87,new M(0x95bac2,.53));
  for(const x of [1317.658,1318.409,1319.186])
    B(x,398.674,82.807,x+.043,401.497,82.941,aluminium);
  for(const y of [398.669,400.063,401.424])
    B(1317.635,y,82.847,1319.23,y+.051,82.946,aluminium);
  // 57 Charles. Separate high and low penthouse lids and the exhausts
  // lining the western edge, with a secondary chamber over the south wing.
  unit(1261.077,421.556,64.378,4.581,4.851,1.371);
  fan(1263.359,423.982,65.812,1.816);
  B(1263.126,426.193,64.376,1263.813,429.727,65.157,duct);
  B(1263.132,429.08,64.38,1266.113,429.734,65.15,duct);
  for(let i=0;i<7;i++)vent(1261.763,428.999+1.571*i,64.372,.205);
  unit(1266.618,431.542,64.37,1.593,2.026,1.028);
  unit(1271.286,423.267,62.601,1.119,4.717,1.134);
  B(1264.072,401.982,56.664,1269.752,404.294,56.867,cap);
  for(const x of [1264.514,1266.368,1268.239])vent(x,402.836,56.844,.316);
  for(const y of [407.033,414.821,419.437])for(const x of [1260.54,1275.17])vent(x,y,54.761,.216);
}
export function canopy(){
  // Top of the pedestrian passage. Leave the walk open between the two
  // rows of edge columns. The central panes admit light to the passage.
  for(const [x,u] of [[1276.836,1278.118],[1286.981,1290.032]])
    B(x,383.228,3.549,u,395.984,3.926,metal);
  for(const [y,t] of [[383.226,384.986],[394.123,395.988]])
    B(1278.116,y,3.554,1286.986,t,3.922,dark);
  const slope=x=>4.061+.28*Math.min(x-1278.119,1286.974-x);
  for(let i=0;i<5;i++){
    const y=384.977+i*1.83;
    for(const [x,u] of [[1278.12,1282.552],[1282.552,1286.972]]){
      const a=v(x,y,slope(x)),b=v(u,y,slope(u)),c=v(u,y+1.827,slope(u)),d=v(x,y+1.827,slope(x));
      quad(a,b,c,d,glass);
      quad(a,d,c,b,glass);
      rod(a,b,.063,metal,6);
      if(i===4)rod(c,d,.068,metal,6);
    }
  }
  for(const x of [1278.12,1280.336,1282.551,1284.764,1286.972]){
    const z=slope(x);
    B(x-.044,384.937,z-.074,x+.042,394.166,z+.051,aluminium);
    if(z>4.1)for(const y of [384.964,394.138])pole(x,y,3.904,z,.046,metal,6);
  }
  for(const y of [384.959,394.115]){
    const f=segment([1278.129,y],[1286.962,y]);
    f.wedge(0,8.833,3.886,5.302,0,glass);
    segment([1286.962,y],[1278.129,y]).wedge(0,8.833,3.886,5.302,.029,glass);
  }
  for(const x of [1278.125,1286.978]){
    B(x-.062,384.967,3.864,x+.066,394.139,4.128,dark);
    for(const y of [383.298,390.108,395.869])
      B(x-.131,y-.128,3.428,x+.137,y+.121,3.983,metal);
  }
  for(const x of [1277.391,1288.15]){
    for(let i=0;i<6;i++)B(x-.087,384.024+1.926*i,3.517,x+.084,385.157+1.926*i,3.566,lamp);
  }
}
export function vestibule57(f){
  const w=f.width;
  for(const t of [w/2-.908,w/2,w/2+.908])f.ledge(t-.034,t+.034,.179,2.514,-1.742,-1.595,aluminium);
  f.ledge(w/2-.967,w/2+.964,2.395,2.476,-1.786,-1.609,aluminium);
  for(const t of [w/2-.173,w/2+.173]){
    f.ledge(t-.028,t+.028,.782,1.349,-1.652,-1.434,metal);
    f.ledge(t-.033,t+.033,.685,1.413,-1.476,-1.407,cap);
  }
  f.ledge(.263,w-.246,.147,.209,-2.42,1.462,tile);
  f.ledge(.919,w-.931,.193,.218,-1.597,-.306,dark);
  for(const t of [.716,2.205,3.618])f.ledge(t-.084,t+.076,2.726,2.769,-1.154,-.941,lamp);
  for(const t of [.362,w-.394])f.ledge(t-.037,t+.037,.194,2.76,-.127,.087,dark);
}
