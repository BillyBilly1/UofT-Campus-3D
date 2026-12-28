// Extend the local silhouette into the city pass. The near model remains
// intact. Extract large architectural faces directly from the same world,
// including short buildings and curved roof profiles missing from city GIS.
// 2.5cm coordinates, one 5:5:5 tint and a glass bit per face.
// Campus version 2 stores a 1024 m grid origin per face. One extra
// word covers all four extensions without reducing spatial resolution.
const scale = 40;
export function outline(mesh, zone) {
  const campus = zone === 'Campus';
  const result = campus ? [-32768, 2] : [];
  const { pages, words, length, size } = mesh.core.raw;
  const counts = { facade: 0, roof: 0, glass: 0 };
  let index = 0,
    threshold = 0;
  const byte5 = (x) => Math.min(31, Math.round((x * 31) / 255));
  for (let i = 0; i < length; i += 3) {
    if (i === (mesh.groups[index]?.[1] ?? length)) {
      let name;
      while (i === mesh.groups[index]?.[1]) name = mesh.groups[index++][0];
      const curved = /copper dome|round arches|rotunda|Soldiers.? Tower|pinnacles|Church.*steeple|spire|Royal Ontario Museum|Bata Shoe Museum|Varsity Arena/i.test(name);
      // A jib has far less area per face than its counterweight. Keep the
      // narrow structural members together with the cab in the skyline.
      const crane = name.startsWith('Yonge crane / ') || name.endsWith('Academic Wood Tower red crane');
      // Keep the exposed timber columns, chevrons and lift overrun with
      // the floor plates after the detailed cells leave the camera range.
      const timber = name.includes('Academic Wood Tower ');
      threshold = crane ? 0.044 : curved ? 0.325 : timber ? 0.417 : campus ? 3.8 : 1.28;
    }
    const page = Math.floor(i / size),
      a = (i % size) * 12,
      f = pages[page],
      w = words[page];
    if (w[a + 11] || (f[a + 10] < -0.59 && f[a + 10] > -5)) continue;
    const b = ((i + 1) % size) * 12,
      c = ((i + 2) % size) * 12;
    const g = a < b ? f : pages[page + 1],
      h = a < c ? f : pages[page + 1];
    const z0 = f[a + 2],
      z1 = g[b + 2],
      z2 = h[c + 2];
    if (Math.max(z0, z1, z2) < (campus ? 3.16 : 2.84)) continue;
    const x0 = f[a],
      y0 = f[a + 1],
      x1 = g[b],
      y1 = g[b + 1],
      x2 = h[c],
      y2 = h[c + 1];
    const u = x1 - x0,
      v = y1 - y0,
      j = z1 - z0,
      l = x2 - x0,
      m = y2 - y0,
      n = z2 - z0;
    const nx = v * n - j * m,
      ny = j * l - u * n,
      nz = u * m - v * l;
    const area2 = nx * nx + ny * ny + nz * nz;
    if (area2 < 4 * threshold * threshold || (nz < 0 && nz * nz > area2 * 0.26)) continue;
    const pane = f[a + 10] < -5,
      roof = nz * nz > area2 * 0.12;
    if (pane && nz * nz > area2 * 0.72) continue;
    const rgb = w[a + 8],
      luma = ((rgb >> 16) & 255) * 0.27 + ((rgb >> 8) & 255) * 0.57 + (rgb & 255) * 0.16;
    if (f[a + 10] > 1.2 || (!pane && luma < 15)) continue;
    // Preserve the original single-origin Chinatown format. Context
    // outside this rectangle already has its own procedural skyline.
    if(!campus && (Math.max(x0,x1,x2)>1418 || Math.min(x0,x1,x2)<-218 ||
       Math.max(y0,y1,y2)>818 || Math.min(y0,y1,y2)<-818)) continue;
    const cx=campus?Math.round((x0+x1+x2)/3072):0;
    const cy=campus?Math.round((y0+y1+y2)/3072):0;
    const offset=campus?cx*1024:600, north=cy*1024;
    if(Math.max(Math.abs(x0-offset),Math.abs(x1-offset),Math.abs(x2-offset),
                Math.abs(y0-north),Math.abs(y1-north),Math.abs(y2-north))>819)
      throw Error('Silhouette exceeds cell '+mesh.groups[index-1]?.[0]);
    const colour =
      (byte5((rgb >> 16) & 255) << 10) | (byte5((rgb >> 8) & 255) << 5) | byte5(rgb & 255) | (pane ? 32768 : 0);
    result.push(
      Math.round((x0 - offset) * scale),
      Math.round((y0-north) * scale),
      Math.round(z0 * scale),
      Math.round((x1 - offset) * scale),
      Math.round((y1-north) * scale),
      Math.round(z1 * scale),
      Math.round((x2 - offset) * scale),
      Math.round((y2-north) * scale),
      Math.round(z2 * scale),
      colour,
    );
    if(campus) result.push((cx & 255) | ((cy & 255) << 8));
    counts[pane ? 'glass' : roof ? 'roof' : 'facade']++;
  }
  console.log(zone, 'campus and street silhouettes', counts, result.length * 2);
  // The extended Yonge skyline uses 11 words per triangle in v2.
  // Cap the uncompressed district at 26.3 MiB without decimating facades.
  const budget = campus ? 2 + 11 * 1_250_000 : 10 * 500_000;
  if (result.length < 4000 || result.length > budget) throw Error('Architectural silhouette count out of range');
  return new Int16Array(result);
}
