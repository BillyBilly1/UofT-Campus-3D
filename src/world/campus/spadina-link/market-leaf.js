// Local horizontal profiles shared by the panelled door and its stop.
// The upper horizontal edge of every moulding lies within reach.
export function leaves(a, b, d, solid) {
  const count = b - a > 1.59 ? 2 : 1;
  const y = d - 0.082;
  return Array.from({ length: count }, (_, i) => {
    const l = a + 0.046 + (i * (b - a - 0.099)) / count;
    const r = a + 0.046 + ((i + 1) * (b - a - 0.099)) / count;
    const edge = [l + 0.033, r - 0.033, y - 0.008];
    const mouldings = solid
      ? [l + 0.082, (l + r) * 0.5 + 0.018].map((u) => [u, u + (r - l) * 0.5 - 0.112, y - 0.014])
      : [];
    return { l, r, y, edge, mouldings };
  });
}

// Clear face of the three closed scissor grilles, including their end
// channels. Distances are measured behind the stone edge, not the glass.
export function doorGrille({a,b,d,no}){
  if(no==='38')return [a+.12,b-.111,d-.212];
  if(no==='40')return [a+.098,b-.099,d-.213];
  if(no==='42')return [a+.131,b-.107,d-.176];
}

// Same positions on both the drawable leaves and the movement outline.
export function entryPulls(a,b,no){
  const x=(a+b)*.5;
  if(no==='172')return [x-.149,x+.149];
  if(b-a>1.59&&['2','70','3'].includes(no)){
    const inset=no==='70'?.183:no==='2'?.211:.157;
    return [x-inset,x+inset];
  }
  return [a+.343];
}
