// Physical Area of Sidewalks 12400 and Park Trail TCL 30104538. The
// soft edge follows the survey rather than running parallel to Madison.
// At the north end the historical west house already owns its vestibule.
// Toronto orthophoto 2025 shows the outer paved strip beside the bike dock.
const west=[[677,210.13028],[692.20883,210.17049],[719.36896,210.282],
  [731.68472,210.37999],[746,210.33614]];
const east=[[677,211.92482],[689.30314,211.95584],[718.88077,212.11446],
  [739.06872,212.15361],[746,212.18192]];
const row=(q,y)=>{
  const k=q.findIndex(([t])=>t>=y),[b,v]=q[k],[a,u]=q[k-1];
  return u+(v-u)*(y-a)/(b-a);
};
const start=688.377,porch=729.849,limit=745.76;
const stamps=[start,porch,limit,727.544,729.13,...west.slice(1,-1).map(q=>q[0]),...east.slice(1,-1).map(q=>q[0])];
for(let y=690.52;y<limit;y+=1.918)stamps.push(y);
stamps.sort((a,b)=>a-b);
export const martelCrossings=[
  [[210.89,722.03],[208.26,721.41],1.526],
  [[210.47,721.79],[214.166,721.911],1.504],
  [[204.51,694.68],[214.14,694.5],1.526],
];
export function martelFootprints(){
  return [[[209.57,start],[214.11,start],[214.11,limit],[211.662,limit],
    [211.662,porch],[209.57,porch]]];
}
export function martelPanels(emit){
  for(let i=1;i<stamps.length;i++){
    const a=stamps[i-1],b=stamps[i],older=a>=porch;
    const section=y=>[
      [209.57,y,.153],
      [older?211.662:row(west,y),y,older ? .152 : .153],
      [row(east,y),y,.183],
      [214.11,y,.198]
    ];
    const s=section(a),t=section(b);
    if(!older)emit([s[0],s[1],t[1],t[0]],'soil');
    if(b===porch)emit([t[1],[211.662,b,.152],[211.662,b,.173],
                        [t[1][0],b,.182]],'sill');
    for(const k of [1,2]){
      // Retain the low existing Madison slab above the garden gate.
      const p=q=>k===1&&!older?[q[0],q[1],.182]:q;
      const A=p(s[k]),B=s[k+1],C=t[k+1],D=p(t[k]);
      emit([A,B,C,D],k===1?'walk':'apron');
      if(k===1&&!older)emit([s[1],A,D,t[1]],'sill');
    }
  }
}
