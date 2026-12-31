// The survey is a set of solid parts. On one common wall plane only
// transitions from occupied to empty space are visible. Split at the
// actual endpoints, then at both the roof and bottom of each part.
// All input lengths and heights below are world metres.
export function exposedWalls(walls, emit) {
  const lines = new Map();
  for (const edge of walls) {
    const { x, y, u, v } = edge;
    const east = Math.abs(u - x) + 1e-8 >= Math.abs(v - y);
    const a = east ? x : y, b = east ? u : v;
    const slope = (east ? v - y : u - x) / (b - a);
    const intercept = (east ? y : x) - slope * a;
    // Decimetre survey endpoints are exact. Cut rings can also have
    // non-integer coordinates. Tolerate only floating-point round-off.
    const key = Number(east) + '/' + Math.round(slope * 1e10) + '/' + Math.round(intercept * 1e7);
    const side = edge.winding * Math.sign(b - a);
    const piece = { edge, a, b, lo: Math.min(a,b), hi: Math.max(a,b), side };
    if (!lines.has(key)) lines.set(key, []);
    lines.get(key).push(piece);
  }
  const sorted = values => [...new Set(values)].sort((a,b) => a-b);
  for (const line of lines.values()) {
    if (line.length === 1) {
      const { edge } = line[0];
      emit(edge, 0, 1, edge.base, edge.z);
      continue;
    }
    const cuts = sorted(line.flatMap(p => [p.lo,p.hi]));
    // A higher portion carries the visible facade on its own side.
    // Break ties by municipal ID, never by the order of the inputs.
    line.sort((p,q) => q.edge.z - p.edge.z || p.edge.id - q.edge.id);
    for (let i = 1; i < cuts.length; i++) {
      const left = cuts[i-1], right = cuts[i];
      if (right - left < 1e-8) continue;
      const active = line.filter(p => p.lo < right && p.hi > left);
      if (!active.length) continue;
      const levels = sorted(active.flatMap(p => [p.edge.base,p.edge.z]));
      let last = null, start;
      for (let j = 1; j <= levels.length; j++) {
        const low = levels[j-1], high = levels[j];
        let owner = null;
        if (j < levels.length) {
          for (const p of active) {
            if (p.edge.base >= high || p.edge.z <= low) continue;
            if (!owner) owner = p;
            else if (p.side !== owner.side) {
              owner = null;
              break;
            }
          }
        }
        if (owner === last) continue;
        if (last && low - start > 1e-8) {
          const { edge, a, b } = last;
          const l = (left - a) / (b - a), r = (right - a) / (b - a);
          emit(edge, Math.min(l,r), Math.max(l,r), start, low);
        }
        last = owner;
        start = low;
      }
    }
  }
}
