// Galleria Italia. Registered to municipal 2025 OID 141369 and selected
// sections of Planning ID 459 (2026). All positions in the Campus frame.
// Slabs slope towards both ends. The entrance is above the sidewalk.
export const lobbyX = 582.52;
export const porticoZ = .815;
export const bays = [516.52, 529.39, 543.25, 556.33, 570.18, 594.44, 608.86, 623.32, 637.33, 650.37];
export const curbX = [515.73,525.3,542.25,573.15,591.3,623.5,638.9,656.02,678.29];
export const museumFront = x => x<542.25 ? -985.795+(x-515.72)*.0241
     :x<623.5 ? -984.32+(x-542.25)*.0021
     :x<656 ? -984.149-(x-623.5)*.0377:-985.38;
export const walkEdge = x => -978.81 - .00064*(x-585)*(x-585);
export const landing = x => x<524 ? .211+Math.max(0,x-515.72)*.604/8.28 :
  x<622 ? porticoZ : .211+Math.max(0,647.75-x)*.604/25.75;
export const gallerySteps = [[531.15,540.28],[550.9,555.86],[575.28,590.22],[602.22,605.73],[614.98,620.35]];
export const galleryRails = [575.48,579.36,585.88,590.04];
export const portal = [578.68,586.42];
// Retracted door leaves at the vestibule. The lobby has been modelled to
// the inner glass line. Exterior doors stay open for the short threshold.
export function galleryGrade(x,y) {
  if(x<515.62||x>648.1||y< -990.37||y> -977.1)return;
  if(y<museumFront(x)-.04)return x>=578.68&&x<=586.42 ? porticoZ : undefined;
  const z=landing(x), d=y-walkEdge(x);
  if(d<=0) return z;
  for(const [a,b] of gallerySteps)if(x>=a-.02&&x<=b+.02&&d<=1.46)
    return z-.151*Math.min(4,Math.floor(d/.365));
}
export const rect=(x,y,u,v)=>[[x,y],[u,y],[u,v],[x,v]];
// Loading bumpers project beyond the slip sheets, with passable ground
// between them. Tie the two apron stops to each actual shutter jamb.
export const receiving=[
  [[690.953,-1010.509],[690.953,-1004.298],[[.613,4.071,true],[4.91,1.129,false]]],
  [[664.08,-1010.54],[690.953,-1010.51],[[1.288,3.938,true],[8.587,1.237,false],[13.42,3.369,true]]],
];
const dockStops=receiving.flatMap(([[x,y],[a,b],openings])=>{
  const d=Math.hypot(a-x,b-y),c=(a-x)/d,s=(b-y)/d;
  const footprint=(u,t,l,r)=>rect(u,t,l,r).map(([i,j])=>[x+i*c-j*s,y+i*s+j*c]);
  return openings.flatMap(([u,w,tall])=>[
    footprint(u-.042,tall?-.211:-.234,u+w+.063,.046),
    ...tall?[u+.067,u+w-.088].map(i=>footprint(i-.186,-.593,i+.164,-.123)):[],
  ]);
});
export const gallerySolids=[
  ...dockStops,
  // Entrance setback and open south-side courts. Preserve service alleys.
  [[515.71,-985.797],[542.25,-985.15],[542.25,-984.32],[578.68,-984.247],
    [578.68,-990.18],[586.42,-990.18],[586.42,-984.23],[623.5,-984.15],
    [656.31,-985.38],[678.36,-985.38],[678.29,-1004.3],[690.95,-1004.3],
    [690.95,-1010.5],[664.05,-1010.53],[664.05,-1014.17],[635,-1014.44],
    [635,-1015.14],[635.65,-1015.14],[635.65,-1021.49],[631.67,-1021.5],
    [631.71,-1040.55],[635.63,-1040.55],[635.63,-1046.49],[631.56,-1046.49],
    [631.61,-1066.98],[555.12,-1066.98],[555.12,-1073.68],[514.46,-1073.61],
    [514.5,-1046.65],[519.75,-1046.65],[519.75,-1045.33],[521.54,-1045.33],
    [521.58,-1040.68],[519.81,-1040.68],[519.83,-1020.88],[523.31,-1020.86],
    [523.36,-1014.89],[515.74,-1014.96]],
  rect(678.25,-995.23,682.7,-989.16),
  // The Grange and its west wing.
  [[562.8,-1066.9],[562.8,-1073.69],[571.77,-1073.69],[571.77,-1076.02],
   [578.79,-1076.02],[578.81,-1081.61],[599.191,-1081.44],[599.052,-1066.9]],
  // Curved fire escapes and the garden-door activator.
  ...[[558.946,-1071.021],[603.081,-1069.514]].map(([x,y])=>
    Array.from({length:15},(_,i)=>[x+2.917*Math.cos(i*Math.PI*2/15),y+2.917*Math.sin(i*Math.PI*2/15)])),
  rect(552.501,-1075.977,552.733,-1075.746),
  ...Array.from({length:8},(_,i)=>{
    const pt=(j,d)=>[555.282+.794*Math.sin(j*Math.PI/8)+d,-1074.166-j*4.971/8];
    return [pt(i,-.079),pt(i,.079),pt(i+1,.079),pt(i+1,-.079)];
  }),
  rect(678.25,-989.16,678.687,-985.526),
  // AGO lettering and concrete pilotis.
  rect(586.93,-983.79,593.24,-983.19),
  ...[578.68,581.26,583.84,586.42].map(x=>rect(x-.29,-984.56,x+.29,-984.24)),
  ...bays.map(x=>rect(x-.34,walkEdge(x)-1.61,x+.34,walkEdge(x)-.65)),
  ...galleryRails.map(x=>rect(x-.044,walkEdge(x)-.64,x+.044,walkEdge(x)+1.68)),
  ...[[524,531.15],[540.28,550.9],[555.86,575.28],[590.22,602.22],
      [605.73,614.98],[620.35,622],[622,631],[631,642]].flatMap(([a,b])=>{
        const n=Math.ceil((b-a)/3);
        return Array.from({length:n},(_,i)=>{
          const l=a+(b-a)*i/n,r=a+(b-a)*(i+1)/n;
          return [[l,walkEdge(l)],[r,walkEdge(r)],[r,walkEdge(r)-.12],[l,walkEdge(l)-.12]];
        });
      }),
];
