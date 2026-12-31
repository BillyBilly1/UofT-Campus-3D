// Front edge 1 of surveyed terrace 140264. The eastern porch spans
// the full half; the western roof stops just beyond its recessed door.
export const pairedDepth={'38':1.436,'40':1.381};
export function porchSpan({l,r,a,b,no}){
  const full=no==='34'||no==='36'||no==='39'||no==='42'||no==='38';
  return full?[l+.026,r-.026]:[Math.max(l+.012,a-.392),Math.min(r-.015,b+.473)];
}
