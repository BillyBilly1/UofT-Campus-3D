// Extend the local silhouette into the city pass. The near model remains
// intact. Extract large architectural faces directly from the same world,
// including short buildings and curved roof profiles missing from city GIS.
// 2.5cm coordinates, one 5:5:5 tint and a glass bit per face.
const offset = 600;
const scale = 40;
export function outline(mesh, zone) {
  const campus = zone === 'Campus';
  const result = [];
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
      threshold = curved ? 0.325 : campus ? 3.8 : 1.28;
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
    if (
      Math.max(x0, x1, x2) > 1418 ||
      Math.min(x0, x1, x2) < -218 ||
      Math.max(y0, y1, y2) > 818 ||
      Math.min(y0, y1, y2) < -818
    )
      continue;
    const colour =
      (byte5((rgb >> 16) & 255) << 10) | (byte5((rgb >> 8) & 255) << 5) | byte5(rgb & 255) | (pane ? 32768 : 0);
    result.push(
      Math.round((x0 - offset) * scale),
      Math.round(y0 * scale),
      Math.round(z0 * scale),
      Math.round((x1 - offset) * scale),
      Math.round(y1 * scale),
      Math.round(z1 * scale),
      Math.round((x2 - offset) * scale),
      Math.round(y2 * scale),
      Math.round(z2 * scale),
      colour,
    );
    counts[pane ? 'glass' : roof ? 'roof' : 'facade']++;
  }
  console.log(zone, 'campus and street silhouettes', counts, result.length * 2);
  if (result.length < 4000 || result.length > 5000000) throw Error('Architectural silhouette count out of range');
  return new Int16Array(result);
}
