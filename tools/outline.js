import {joinStrips} from "./outline-strips.js";
import { joinFans } from './outline-fans.js';
import { rectangularMates } from './outline-mates.js';
import { joinStacks } from './outline-stacks.js';
import { joinPanels } from './outline-joins.js';
import { exteriorCoverage } from './outline-exterior.js';
import { exposedBays } from './outline-bays.js';
import { roofCoverage } from './outline-roofs.js';
import { wallSegments, wallCoverage } from './outline-walls.js';
// Extend the local silhouette into the city pass. The near model remains
// intact. Extract large architectural faces directly from the same world,
// including short buildings and curved roof profiles missing from city GIS.
// 2.5cm coordinates, one 5:5:5 tint and a glass bit per face.
// Campus version 2 stores a 1024 m grid origin per face. One extra
// word covers all four extensions without reducing spatial resolution.
const scale = 40;
export function outline(mesh, zone) {
  const campus = zone === 'Campus';
  const roofs = campus && roofCoverage();
  // Interleave a second grid a quarter metre away on each axis. A single
  // sample lattice misses alternate facets of narrow, curved roof courses.
  const staggered = campus && roofCoverage(0);
  const walls = campus && wallCoverage();
  const exterior = campus && exteriorCoverage();
  let projection, casa=false;

  const onWall = campus && wallSegments();
  const result = campus ? [-32768, 2] : [];
  const caps = mesh.roofRuns ?? [];
  let capIndex = 0;
  const { pages, words, length, size } = mesh.core.raw;
  const counts = { facade: 0, roof: 0, glass: 0 };
  let index = 0,
    threshold = 0, curtain = false, retainAtrium = false, terraces = false, municipal = false;
  const architecture = /Galbraith Building|Physical Geography|Sandford Fleming|Wallberg|D. L. Pratt Building|Engineering Annex|Electro-Metallurgy|Jackman Law|Bora Laskin|Flavelle House|SRIC West|Trinity \/ inner|Macdonald-Mowat|Daniels \/|One Spadina|Sidney Smith|Wetmore Hall|Wilson Hall|Gluskin|Ernescliff|Medical Sciences|Orde Street Public|McCaul Street|Communications House|Old Administration/;
  // Distinct planes can round to the same 2.5 cm silhouette triangle.
  // Drop them here, before building the flight index and the shadow draws.
  // Authoring-only table for the unjoined bands. The resident packet
  // still has both its face cap and the indexed-buffer budget.
  const slots = new Uint32Array(1 << (campus ? 23 : 22));
  let duplicates = 0, backings = 0;
  let elevation = 0, context = false, returnFace = null, hospitalVault = false, hospitalBase = false;
  const pairedGlass = [-1,-1];
  // Curtain walls, deep reveals and narrow stone piers in these groups
  // divide entire storeys into panels smaller than the general cutoff.
  // Keep vertical faces separately from interior floors and soffits.
  const towers = /Astronomy and Astrophysics \/ east light court|Canada Life • (330 University|south and north returns|centre stack)|Pears on the Avenue|Davenport west shops|Prince Arthur courtyard and Lowther terraces/;
  const annex = /Mosaic, 736 Spadina|Annex (?:return )?\/ (?:59|66|68-72|74|100) Spadina Road|Annex (?:return )?\/ (?:35|44) Walmer Road/;
  const returns = /Yonge 931 |RamsdenPlace 35652[34]|50 Prince Arthur 356899|145 St George 356906|side street return 359944|The Allegro|The Florian Residences|Residences at RCMI|North Yonge 359148|• (?:142118|172848|177394|170769|170768|141840|359162|142205|170407)-/;
  // reveal() emits a room back followed by identically sized glazing.
  // Glass is opaque ONLY in the distant pass. Do not spend two faces on
  // this opening there. Require a rigid translation outwards along the
  // wall normal, same group, matching vertices, height, area and winding.
  // All the near-field interior geometry remains in the cell packets.
  function behindGlass(i, nx, ny, nz) {
    if(nz!==0 || i+8 >= length || i+8 >= (mesh.groups[index]?.[1] ?? length))return false;
    const page=Math.floor((i+6)/size), slot=((i+6)%size)*12;
    if(pages[page][slot+10]>=-5 || words[page][slot+11])return false;
    let dx,dy;
    for(let j=0;j<3;j++){
      const f=pages[Math.floor((i+j)/size)], a=((i+j)%size)*12;
      const g=pages[Math.floor((i+j+6)/size)], b=((i+j+6)%size)*12;
      if(f[a+2]!==g[b+2])return false;
      const x=g[b]-f[a],y=g[b+1]-f[a+1];
      if(!j){
        dx=x; dy=y;
        const d=dx*dx+dy*dy;
        if(d<.0025 || d>16 || nx*x+ny*y<=0 || Math.abs(nx*y-ny*x)>.001*Math.hypot(nx,ny))return false;
      } else if(Math.abs(dx-x)>.001 || Math.abs(dy-y)>.001)return false;
    }
    return true;
  }
  function repeated(k) {
    // Quantization can collapse three distinct points onto a line.
    const x=result[k+3]-result[k],y=result[k+4]-result[k+1],z=result[k+5]-result[k+2];
    const u=result[k+6]-result[k],v=result[k+7]-result[k+1],w=result[k+8]-result[k+2];
    if(x*v===y*u && x*w===z*u && y*w===z*v)return true;
    // Compare cyclic/reversed vertex orders. Coplanar neighbours with
    // different diagonals or heights must never share a hash entry.
    const a = (result[k] * 971 + result[k+1] * 911 + result[k+2] * 31) | 0;
    const b = (result[k+3] * 971 + result[k+4] * 911 + result[k+5] * 31) | 0;
    const c = (result[k+6] * 971 + result[k+7] * 911 + result[k+8] * 31) | 0;
    let hash = Math.imul(a ^ b ^ c, 0x9e3779b1) ^ Math.imul(a+b+c, 0x85ebca77) ^ result[k+10];
    let i = (hash ^ (hash >>> 16)) & (slots.length-1);
    const same = (l,r) => result[l]===result[r] && result[l+1]===result[r+1] && result[l+2]===result[r+2];
    if (same(k,k+3) || same(k,k+6) || same(k+3,k+6)) return true;
    while(slots[i]) {
      const j=slots[i];
      if (result[j+10]===result[k+10] &&
        (same(j,k)||same(j,k+3)||same(j,k+6)) &&
        (same(j+3,k)||same(j+3,k+3)||same(j+3,k+6)) &&
        (same(j+6,k)||same(j+6,k+3)||same(j+6,k+6))) return true;
      i=(i+1)&(slots.length-1);
    }
    if(k / 11 > slots.length * .7) throw Error('Silhouette exceeds hash capacity');
    slots[i]=k;
    return false;
  }
  const byte5 = (x) => Math.min(31, Math.round((x * 31) / 255));
  let repair;
  for (let cursor = 0; ;cursor+=3) {
    if(cursor===length){
      if (!campus) break;
      const caps=[...new Set([...roofs.missing(),...staggered.missing()])], elevations=walls.missing();
      const outer=exterior.missing();
      console.log('Side elevations',outer.length,'original triangles selected');
      const retained=new Set([...caps,...elevations,...outer]);
      const mates=rectangularMates(mesh.core.raw,mesh.groups,outer,retained,32000);
      console.log('Matching halves of surveyed wall panels',mates.length);
      repair=[...retained,...mates].sort((a,b)=>a-b);
      console.log('Surveyed silhouette infill',caps.length,'roof faces,', elevations.length,'wall faces');
    }
    const i=repair ? repair[(cursor-length)/3] : cursor;
    if(i===undefined)break;
    if (!repair && i === (mesh.groups[index]?.[1] ?? length)) {
      let name;
      while (i === mesh.groups[index]?.[1]) name = mesh.groups[index++][0];
      // At 77 Charles the double-height projection is visible from
      // behind as well as in front. Keep the back of the projecting bay.
      terraces = /The Penrose|Conservatory Tower and granite|Lumiere, retail podium|Residences of College Park/.test(name);
      retainAtrium = name.startsWith('77 Charles West /');
      hospitalVault = campus && name.includes('SickKids / Elizabeth atrium');
      hospitalBase = hospitalVault || (campus && (name.includes('SickKids / Gerrard returns') || name.includes('Hospital for Sick Children / 555')));
      // The cantilever fascia along 50 Charles is only 203 mm deep.
      // Keep its actual edge strips, shallow vestibule beam and lower
      // slab face where the podium terminates under the shaft.
      casa=campus && name.includes('Casa III • 170118-');
      returnFace = campus && exposedBays(name);
      // Chinatown has no Campus survey. Use the same missing-group value
      // as an unsurveyed Campus facade so optional edge lookups are safe.
      projection = campus ? exterior.groups.get(name) : undefined;
      elevation = !campus ? 0 : towers.test(name) ? .32 : annex.test(name) ? .43 : returns.test(name) ? 1.54 : 0;
      context = campus && name === 'Horizon / Toronto municipal massing';
      municipal = name === 'Horizon / Toronto 2025 context massing';
      const curved = /copper dome|round arches|rotunda|Soldiers.? Tower|pinnacles|Church.*steeple|spire|Royal Ontario Museum|Bata Shoe Museum|Varsity Arena/i.test(name);
      // A jib has far less area per face than its counterweight. Keep the
      // narrow structural members together with the cab in the skyline.
      const crane = name.startsWith('Yonge crane / ') || name.endsWith('Academic Wood Tower red crane');
      // Keep the exposed timber columns, chevrons and lift overrun with
      // the floor plates after the detailed cells leave the camera range.
      const timber = name.includes('Academic Wood Tower ');
      curtain = /Lumiere, retail podium|Residences of College Park|Conservatory Tower and granite|The Penrose|MaRS \/ South Tower|Kelly Library|Opera Place|The Liberties on Bay|Village Green 2|Gloucester St \/ flats|Charles St W \/ flats|St Mary St \/ flats|Walmer Place|U Condominiums|Murano North|Murano South|Burano folded|Wellesley on the Park residential|IMMIX |The Britt |Polo Club II|One Thousand Bay|TeaHouse|The Clover on Yonge|The Cumberland|155 Yorkville|22 Elm Street|Bloor \/ side street return|The Bay Club|Uptown Residences|424 Yonge|415 Yonge|George Drew hearing|Toronto General|Wellesley Dundonald|Wellesley W/.test(name);
      const narrow = /MaRS \/ South Tower|Continental Can Building|Toronto General|Robert and College|Opera Place|The College \/|Sussex Avenue paired|Walmer Place|Osler Hall|Lillian H Smith Library|Loretto College|One St Thomas|Rosebrugh Building|Galbraith Building|Myhal \/|CampusOne \/|Orde Street Public|Old Administration|Gage Building/.test(name);
      // Precast hoods, masonry around the oriels and the sloping faces
      // of SRIC split exterior sheets into narrow strips.
      threshold = campus && /The Penrose|Conservatory Tower and granite/.test(name) ? .24 :
        campus && name.includes('SickKids / Gerrard returns') ? .128 :
        campus && /市场邻里 · |市场西缘 · |622–626 Dundas W|奥古斯塔大道邻地 · |皇后西街东段 · |Queen Street West \/ 365 · |比弗利街邻地 · /.test(name) ? .51 :
        campus && name.includes('Kensington Market Lofts') ? 1.03 :
        campus && /Victoria Hospital for Sick Children|SRIC West faceted/.test(name) ? .034 :
        campus && /Kelly Library|Sorbara Hall/.test(name) ? .077 : campus && narrow ? 0.386 : crane ? 0.044 : curved ? 0.325 : timber ? 0.417 : campus && architecture.test(name) ? 1.04 : campus ? 3.8 : 1.28;
    }
    const page = Math.floor(i / size),
      a = (i % size) * 12,
      f = pages[page],
      w = words[page];
    // Chinatown uses -1 on complete, solid high-rise faces. These are
    // not emissive trims. Dropping the face retained just its floor lips.
    const material = f[a + 10];
    if (w[a + 11]) continue;
    const specialised = material > 1.2 ||
      (material < -.59 && material > -5 && !(municipal && material === -1));
    // Rotman South uses a timber finish on its auditorium wall and
    // Whitney Hall uses a brick shader on structural masonry. Permit
    // those materials at surveyed exterior contacts only. On replay
    // the group cursor is exhausted, so use the original selection.
    if (!repair && specialised && !projection?.edges.length) continue;
    const b = ((i + 1) % size) * 12,
      c = ((i + 2) % size) * 12;
    const g = a < b ? f : pages[page + 1],
      h = a < c ? f : pages[page + 1];
    const z0 = f[a + 2],
      z1 = g[b + 2],
      z2 = h[c + 2];
    const low = Math.max(z0, z1, z2) < (campus ? 3.16 : 2.84);
    const lowDetail = low && !repair && projection?.lowEdges.length;
    if (low && !hospitalBase && !lowDetail && !repair) continue;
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
    // The low plinths, recessed doors and glazing along Elizabeth,
    // Gerrard and Elm must remain in the indexed wall surface. Keep
    // their original faces for both the skyline and low flight, never
    // close an open court or a shared party boundary with a proxy.
    // A single sheet may run from the sill through the first floor,
    // including the Elm wing glazing and the metal returns in the court.
    const streetFace = hospitalBase && Math.min(z0,z1,z2)<3.16 &&
        nz*nz<area2*.01 && area2>=.01;
    if (low && !streetFace && !repair) {
      // A measured equipment enclosure can be lower than 3.16 m.
      // Add only its contacted facets to the normal source replay.
      if(lowDetail)exterior.touch(projection.lowEdges,i,x0,y0,z0,u,v,j,l,m,n);
      continue;
    }
    // Retain the actual glass of campus buildings that would otherwise
    // dissolve into their interior after the fine cells leave the frustum.
    while (capIndex < caps.length && i >= caps[capIndex][1]) capIndex++;
    const onCap = capIndex < caps.length && i >= caps[capIndex][0];
    // Long, thin triangles close the gaps at hips and dormers. Apply
    // this exception only to the upward surfaces of actual roof caps.
    let cutoff = onCap && nz > 0 && nz*nz > .08*area2 ? .003 : threshold;
    // Narrow panes and exposed returns can be smaller than the common
    // area cutoff by two orders of magnitude. Keep intersecting source
    // triangles, including the sloped glazing at the roof line.
    const exposed = returnFace && area2>=.01 && nz*nz<area2*.93 &&
        returnFace(x0,y0,z0,x1,y1,z1,x2,y2,z2);
    if (exposed || streetFace) cutoff=Math.min(cutoff,.05);
    if(casa && nz*nz<area2*.0001) cutoff=Math.min(cutoff,.262);
    if (nz*nz<area2*.025) {
      if (elevation) cutoff = Math.min(cutoff,material < -5 ? .29 : elevation);
      if (context && x0>91 && x0<116 && y0>291 && y0<357) cutoff=Math.min(cutoff,.31);
      // Bahen on St George, the interlocking wings of 664 and 666
      // Spadina and the lower rear elevation of 139601 share one group
      // with several hundred other buildings. Select their actual faces.
      if (context && ((x0>353 && x0<451 && y0> -321 && y0< -246) ||
          (x0>84 && x0<128 && y0>249 && y0<285) ||
          (x0>164 && x0<194 && y0>590 && y0<614))) cutoff=Math.min(cutoff,.19);
    }
    // These setback profiles are triangulated with the next tier as a
    // hole. Long tapered strips still close part of the roof.
    if(terraces && nz>0 && nx===0 && ny===0)cutoff=Math.min(cutoff,.084);
    // Both end plates of the twin barrel vaults taper to zero at
    // the eaves. Keep the small triangles at the west and east ends.
    if(terraces && z0>138.8 && x0>1357 && x0<1387 && y0> -570 && y0< -480 && nz===0)
      cutoff=Math.min(cutoff,.14);
    // Cielo shares a group with Bloor Street United Church. The 139 mm
    // mast posts above the last slab carry the cab at 119.94 m. Keep the
    // actual mast, lattice jib and hoist cable together at skyline scale.
    if (campus && z0>105 && y0>675.9 && y0<677.66 &&
        ((x0>295.08 && x0<296.69) || (z0>115 && x0>295 && x0<334.2)))
      cutoff = Math.min(cutoff,.044);
    // The Orde / Elm return has no independent group label. Its thin
    // curtain leaves sit between wide floor slabs. Test the actual faces
    // of this tower, including the projecting side returns.
    if (campus && x0>689 && x0<753 && y0> -721 && y0< -664 && z0>17)
      cutoff = Math.min(cutoff,.261);
    if (campus && f[a+10] < -5) {
      if (curtain) cutoff = Math.min(cutoff, .31);
      else if (x0>90 && x0<1340 && y0> -405 && y0<633) cutoff = Math.min(cutoff,.62);
    }
    const pane = material < -5, roof = nz*nz > area2*.12;
    const rgb = w[a + 8];
    const luma = ((rgb >> 16) & 255)*.27 + ((rgb >> 8) & 255)*.57 + (rgb & 255)*.16;
    if (!repair) {
      if (projection) exterior.cover(projection, i, x0, y0, z0, u, v, j, l, m, n, pane);
      if (specialised) continue;
      // The base detail pass excludes undersides and horizontal glazing.
      // A pitched glass wall, the underside of a folded facade or a
      // transparent atrium can still be the only skin at that location.
      // Large inclined panels include the downward-facing facets of
      // the ROM Crystal. A horizontal soffit is still interior detail.
      // Sloped glazing at the SickKids atrium is visible from below.
      // The exterior survey distinguishes it from a room soffit.
      // The two 32.6 m barrel lights have nearly horizontal glazing
      // at the crown. It is the exterior roof above w8023 and w8024.
      const vault = hospitalVault && material === -6 && Math.min(z0,z1,z2)>=42.39 &&
        Math.min(x0,x1,x2)>1149 && Math.max(x0,x1,x2)<1185 && area2>400;
      // The same roof sheet may face down (western courts, 66 Avenue)
      // or up (Simcoe Hall, ROM, Equinox and the 777 Bay crown). Keep
      // large panes in either winding. Pool water uses the glass pass
      // too, but the bottom of a pool remains distinct from its surface.
      const roofGlass = campus && pane && material > -10.99 &&
        area2>=100 && nz*nz>=area2*.0004;
      const foldedGlass = (exposed && pane) || vault || roofGlass;
      const terraceSoffit=casa && Math.abs(z0-38.62)<.001 && z1===z0 && z2===z0 && nz<0;
      const fold = terraceSoffit || foldedGlass || (campus && area2>4*36*36 && nz*nz<area2*.96);
      const filtered = (nz<0 && nz*nz>area2*.26 && !fold) || (pane && !foldedGlass && nz*nz>area2*.72) ||
        (!pane && luma<15);
      const keep = terraceSoffit || i===pairedGlass[i&1] || !filtered && (area2>=4*cutoff*cutoff || (onWall && area2>=.16 &&
        nz*nz<=area2*.01 && onWall((x0+x1+x2)/3,(y0+y1+y2)/3,(z0+z1+z2)/3,nx,ny)));
      if(roofs && nz>.0001 && nz*nz>area2*.0004){
        roofs.cover(i,x0,y0,z0,u,v,j,l,m,n,nz,keep);
        staggered.cover(i,x0,y0,z0,u,v,j,l,m,n,nz,keep);
      }
      if(walls && area2>.000001 && nz*nz<area2*.988)
        walls.cover(i,x0,y0,z0,u,v,j,l,m,n,keep);
      if(!keep)continue;
      // The north face of the Bahen light court can be approached
      // from inside the open court. Its back is 2.607 m behind the
      // southern windows and is a second exposed elevation.
      const lightCourt=context && x0>409 && x0<440 && y0> -270 && y0< -268;
      if(campus && !retainAtrium && !lightCourt && !pane && behindGlass(i,nx,ny,nz)){
        // If a small pane itself misses a material-specific threshold,
        // it must still replace the backing counted in wall coverage.
        pairedGlass[i&1]=i+6;
        backings++;
        continue;
      }
    }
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
    if (campus && repeated(result.length - 11)) {
      result.length -= 11;
      duplicates++;
      continue;
    }
    counts[pane ? 'glass' : roof ? 'roof' : 'facade']++;
  }
  console.log(zone, 'campus and street silhouettes', counts, result.length * 2, 'coincident', duplicates, 'covered room backs', backings);
  if(campus){
    // Second and later passes see the longer intervals created by the
    // previous pass. Each operation keeps its two source boundaries.
    let saved=0;
    for(let pass=0;pass<6;pass++){
      const n=joinPanels(result);
      saved+=n;
      if(!n) break;
    }
    // Removing a stack can expose a second pair across a chunk edge.
    for (let pass=0; pass<3; pass++) {
      const n=joinStacks(result);
      saved+=n;
      if(!n) break;
    }
    for (let pass=0; pass<3; pass++) {
      const n=joinFans(result);
      saved+=n;
      if(!n) break;
    }
    // Sloping roof strips can cross a terrain grid at any heading.
    // Require two exact source parallelograms with matching endpoints.
    for(let pass=0;pass<3;pass++){
      const n=joinStrips(result);
      saved+=n;
      if(!n) break;
    }
    // Two previously split panels may now coincide with an existing
    // panel. Replay the same exact vertex test after the joins.
    slots.fill(0);
    let w=2;
    for(let i=2;i<result.length;i+=11){
      if(i!==w)for(let j=0;j<11;j++)result[w+j]=result[i+j];
      if(!repeated(w))w+=11;
    }
    console.log('Coplanar joins',saved,'coincident after joins',(result.length-w)/11,'final faces',(w-2)/11);
    result.length=w;
  }
  // The extended Yonge skyline uses 11 words per triangle in v2.
  // Allow roof infill in the merged packet. The stricter limit applies
  // to the actual indexed vertex and draw buffers in resolveSkyline().
  // Page-local positions and indices keep the masonry below the old 1.46 M
  // unindexed GPU byte budget (tests/utsg-ownership.mjs). Keep a separate
  // hard face limit below the hash load limit.
  // Bound the expanded city by both a half-full authoring table and the
  // same 105.12 MB ceiling for its serialized Int16 packet. resolveSkyline
  // independently measures the full indexed buffer footprint at load time.
  const cityLimit = Math.min(slots.length >>> 1, Math.floor((1_460_000 * 3 * 24 / 2 - 2) / 11));
  const budget = campus ? 2 + 11 * (mesh.cityModels ? cityLimit : 1_250_000) : 10 * 500_000;
  if (result.length < 4000 || result.length > budget) throw Error('Architectural silhouette count out of range');
  return new Int16Array(result);
}
