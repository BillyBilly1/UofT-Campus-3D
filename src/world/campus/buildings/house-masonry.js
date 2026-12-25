import { scene } from '../../../engine/geometry/context.js';
import { duplicate, clamp } from '../../../engine/geometry/math.js';
import { tile, quad } from '../core/geometry.js';
import { housesTone, Random } from './house-joinery.js';

// Measured edges of individual stretchers and headers. The sample points
// follow the mineral grain out to the arris, including chips and stains.
// Coordinates in the two original 2048px scans, left and right bed joints
// at both ends of the brick. Units are laid in the wall independently.
export class Mineral {
  constructor(l = 0, r = 0, tl = 0, tr = 0, br = 0, bl = 0) {
    this.l = l;
    this.r = r;
    this.tl = tl;
    this.tr = tr;
    this.br = br;
    this.bl = bl;
  }
}

export const firedClay = [
  [
    new Mineral(1440 & 65535, 1634 & 65535, 209 & 65535, 205 & 65535, 261 & 65535, 263 & 65535),
    new Mineral(1383 & 65535, 1572 & 65535, 1780 & 65535, 1782 & 65535, 1834 & 65535, 1837 & 65535),
    new Mineral(604 & 65535, 796 & 65535, 837 & 65535, 837 & 65535, 888 & 65535, 889 & 65535),
    new Mineral(617 & 65535, 812 & 65535, 1780 & 65535, 1779 & 65535, 1832 & 65535, 1831 & 65535),
    new Mineral(421 & 65535, 606 & 65535, 106 & 65535, 107 & 65535, 162 & 65535, 160 & 65535),
    new Mineral(1383 & 65535, 1578 & 65535, 1578 & 65535, 1577 & 65535, 1627 & 65535, 1626 & 65535),
    new Mineral(987 & 65535, 1174 & 65535, 103 & 65535, 104 & 65535, 157 & 65535, 157 & 65535),
    new Mineral(420 & 65535, 614 & 65535, 1258 & 65535, 1260 & 65535, 1313 & 65535, 1312 & 65535),
    new Mineral(1356 & 65535, 1545 & 65535, 102 & 65535, 101 & 65535, 156 & 65535, 156 & 65535),
    new Mineral(517 & 65535, 709 & 65535, 211 & 65535, 212 & 65535, 268 & 65535, 266 & 65535),
    new Mineral(416 & 65535, 607 & 65535, 315 & 65535, 315 & 65535, 368 & 65535, 369 & 65535),
    new Mineral(1768 & 65535, 1965 & 65535, 1363 & 65535, 1364 & 65535, 1420 & 65535, 1421 & 65535),
    new Mineral(422 & 65535, 617 & 65535, 1782 & 65535, 1781 & 65535, 1832 & 65535, 1831 & 65535),
    new Mineral(231 & 65535, 424 & 65535, 1159 & 65535, 1158 & 65535, 1211 & 65535, 1211 & 65535),
    new Mineral(1664 & 65535, 1851 & 65535, 416 & 65535, 418 & 65535, 475 & 65535, 474 & 65535),
    new Mineral(74 & 65535, 231 & 65535, 1573 & 65535, 1572 & 65535, 1626 & 65535, 1625 & 65535),
    new Mineral(71 & 65535, 168 & 65535, 680 & 65535, 677 & 65535, 733 & 65535, 731 & 65535),
    new Mineral(748 & 65535, 842 & 65535, 160 & 65535, 161 & 65535, 213 & 65535, 213 & 65535),
    new Mineral(1137 & 65535, 1231 & 65535, 365 & 65535, 364 & 65535, 420 & 65535, 419 & 65535),
    new Mineral(808 & 65535, 904 & 65535, 1366 & 65535, 1367 & 65535, 1420 & 65535, 1419 & 65535),
    new Mineral(1540 & 65535, 1634 & 65535, 1731 & 65535, 1730 & 65535, 1781 & 65535, 1781 & 65535),
    new Mineral(165 & 65535, 262 & 65535, 884 & 65535, 886 & 65535, 941 & 65535, 943 & 65535),
    new Mineral(835 & 65535, 928 & 65535, 1421 & 65535, 1419 & 65535, 1472 & 65535, 1470 & 65535),
    new Mineral(272 & 65535, 363 & 65535, 268 & 65535, 266 & 65535, 316 & 65535, 317 & 65535),
    new Mineral(1035 & 65535, 1138 & 65535, 1311 & 65535, 1310 & 65535, 1367 & 65535, 1366 & 65535),
    new Mineral(1707 & 65535, 1802 & 65535, 476 & 65535, 480 & 65535, 519 & 65535, 520 & 65535),
    new Mineral(1040 & 65535, 1135 & 65535, 1629 & 65535, 1629 & 65535, 1687 & 65535, 1684 & 65535),
    new Mineral(1437 & 65535, 1541 & 65535, 1416 & 65535, 1416 & 65535, 1467 & 65535, 1469 & 65535),
    new Mineral(1837 & 65535, 1931 & 65535, 1421 & 65535, 1419 & 65535, 1467 & 65535, 1467 & 65535),
    new Mineral(5 & 65535, 93 & 65535, 264 & 65535, 265 & 65535, 323 & 65535, 322 & 65535),
    new Mineral(161 & 65535, 255 & 65535, 1733 & 65535, 1733 & 65535, 1785 & 65535, 1784 & 65535),
    new Mineral(1640 & 65535, 1741 & 65535, 993 & 65535, 992 & 65535, 1040 & 65535, 1040 & 65535),
  ],
  [
    new Mineral(754 & 65535, 934 & 65535, 1559 & 65535, 1560 & 65535, 1607 & 65535, 1606 & 65535),
    new Mineral(1866 & 65535, 2040 & 65535, 437 & 65535, 437 & 65535, 485 & 65535, 488 & 65535),
    new Mineral(192 & 65535, 369 & 65535, 103 & 65535, 104 & 65535, 152 & 65535, 151 & 65535),
    new Mineral(659 & 65535, 836 & 65535, 1859 & 65535, 1858 & 65535, 1910 & 65535, 1908 & 65535),
    new Mineral(1455 & 65535, 1636 & 65535, 1856 & 65535, 1855 & 65535, 1901 & 65535, 1906 & 65535),
    new Mineral(89 & 65535, 269 & 65535, 1906 & 65535, 1910 & 65535, 1955 & 65535, 1953 & 65535),
    new Mineral(548 & 65535, 724 & 65535, 101 & 65535, 103 & 65535, 153 & 65535, 153 & 65535),
    new Mineral(406 & 65535, 589 & 65535, 1167 & 65535, 1166 & 65535, 1214 & 65535, 1214 & 65535),
    new Mineral(406 & 65535, 585 & 65535, 1364 & 65535, 1364 & 65535, 1411 & 65535, 1411 & 65535),
    new Mineral(1012 & 65535, 1192 & 65535, 1659 & 65535, 1660 & 65535, 1714 & 65535, 1712 & 65535),
    new Mineral(1359 & 65535, 1540 & 65535, 1558 & 65535, 1559 & 65535, 1608 & 65535, 1609 & 65535),
    new Mineral(1705 & 65535, 1887 & 65535, 101 & 65535, 101 & 65535, 151 & 65535, 150 & 65535),
    new Mineral(1638 & 65535, 1813 & 65535, 198 & 65535, 198 & 65535, 246 & 65535, 242 & 65535),
    new Mineral(389 & 65535, 566 & 65535, 295 & 65535, 297 & 65535, 345 & 65535, 344 & 65535),
    new Mineral(223 & 65535, 403 & 65535, 486 & 65535, 488 & 65535, 538 & 65535, 535 & 65535),
    new Mineral(578 & 65535, 753 & 65535, 487 & 65535, 487 & 65535, 534 & 65535, 536 & 65535),
    new Mineral(432 & 65535, 519 & 65535, 1806 & 65535, 1806 & 65535, 1858 & 65535, 1858 & 65535),
    new Mineral(1411 & 65535, 1499 & 65535, 822 & 65535, 821 & 65535, 868 & 65535, 870 & 65535),
    new Mineral(1504 & 65535, 1595 & 65535, 1213 & 65535, 1212 & 65535, 1262 & 65535, 1262 & 65535),
    new Mineral(1402 & 65535, 1494 & 65535, 919 & 65535, 918 & 65535, 968 & 65535, 966 & 65535),
    new Mineral(75 & 65535, 160 & 65535, 821 & 65535, 821 & 65535, 870 & 65535, 870 & 65535),
    new Mineral(73 & 65535, 163 & 65535, 52 & 65535, 55 & 65535, 103 & 65535, 104 & 65535),
    new Mineral(1414 & 65535, 1506 & 65535, 1409 & 65535, 1411 & 65535, 1461 & 65535, 1464 & 65535),
    new Mineral(697 & 65535, 784 & 65535, 154 & 65535, 155 & 65535, 202 & 65535, 202 & 65535),
    new Mineral(1672 & 65535, 1760 & 65535, 627 & 65535, 626 & 65535, 678 & 65535, 677 & 65535),
    new Mineral(1432 & 65535, 1520 & 65535, 1012 & 65535, 1015 & 65535, 1066 & 65535, 1067 & 65535),
    new Mineral(262 & 65535, 351 & 65535, 247 & 65535, 247 & 65535, 296 & 65535, 295 & 65535),
    new Mineral(1223 & 65535, 1315 & 65535, 55 & 65535, 54 & 65535, 104 & 65535, 105 & 65535),
    new Mineral(1417 & 65535, 1507 & 65535, 532 & 65535, 531 & 65535, 578 & 65535, 583 & 65535),
    new Mineral(1141 & 65535, 1230 & 65535, 345 & 65535, 346 & 65535, 394 & 65535, 393 & 65535),
    new Mineral(1679 & 65535, 1770 & 65535, 534 & 65535, 533 & 65535, 578 & 65535, 583 & 65535),
    new Mineral(1143 & 65535, 1228 & 65535, 440 & 65535, 440 & 65535, 490 & 65535, 491 & 65535),
  ],
];

export function brickwork(w, l, r, z, h, clay, detailed = true) {
  if (r <= l || h <= z) {
    return;
  }
  let dark = clay.tex == scene.ids['wine'];
  if (!detailed || (!dark && clay.tex != scene.ids['terracotta'])) {
    w.flat(l, r, 0, z, h, duplicate(clay));
    return;
  }
  let mortar = dark ? 0xe7bebd : 0xffe6d7;
  let gain = (clay.col >>> 16) / 255;
  w.flat(l, r, 0, z, h, tile('grit', 2.2, housesTone(mortar, gain)));
  let ch = 3.1 / (dark ? 42 : 39),
    cw = dark ? 0.266 : 0.279;
  let key = Math.trunc(223 * (w.root.x + w.root.y + 180)) >>> 0;
  for (let j = Math.trunc(Math.floor(z / ch)); j * ch < h; j++) {
    let headers = (j & 1) != 0;
    let width = headers ? 0.5 * cw : cw;
    let offset = (headers ? 0.25 * cw : 0) + (j & 2) * cw * 0.25;
    for (let i = Math.trunc(Math.floor((l + offset) / width)); i * width - offset < r; i++) {
      let rng = new Random(
        (((key ^ (Math.imul(i >>> 0, 317791) >>> 0)) >>> 0) ^ (Math.imul(j >>> 0, 790123) >>> 0)) >>> 0,
      );
      let x = i * width - offset,
        y = j * ch;
      let skew = dark ? 0.005 : 0.009;
      let dev = (slot) => {
        return new Random((key + ((j * 227 + slot) >>> 0)) >>> 0).sample(-skew, skew);
      };
      let a = Math.max(l, x + dev(i) + rng.sample(0.0005, 0.0021)),
        b = Math.min(r, x + width + dev(i + 1) - rng.sample(0.0005, 0.0021));
      let lo = Math.max(z, y + rng.sample(0.0003, 0.0021)),
        hi = Math.min(h, y + ch - rng.sample(0.0003, 0.0021));
      if (b - a < 0.006 || hi - lo < 0.005) {
        continue;
      }
      let d = rng.sample(0.0025, 0.0077);
      let nick = rng.sample() < 0.27 ? rng.sample(0.003, 0.014) : 0;
      let edge = Math.min(dark ? 0.0037 : 0.0044, 0.152 * (hi - lo), 0.098 * (b - a));
      let p = w.at(a, 0, lo),
        q = w.at(b, 0, lo),
        s = w.at(b, 0, hi),
        t = w.at(a, 0, hi);
      let A = w.at(a + edge * rng.sample(0.4, 1.4), d, lo + edge * rng.sample(0.4, 1.55)),
        B = w.at(b - edge * rng.sample(0.51, 1.3), d, lo + edge * rng.sample(0.3, 1.66));
      let C = w.at(b - edge * rng.sample(0.36, 1.36), d, hi - edge * rng.sample(0.28, 1.55)),
        D = w.at(a + edge + Math.min(nick, (b - a) * 0.28), d, hi - edge * rng.sample(0.55, 1.65));
      let first = scene.v.length;
      quad(A.clone(), B.clone(), C.clone(), D.clone(), duplicate(clay));
      quad(p.clone(), q.clone(), B.clone(), A.clone(), duplicate(clay));
      quad(q.clone(), s.clone(), C.clone(), B.clone(), duplicate(clay));
      quad(s.clone(), t.clone(), D.clone(), C.clone(), duplicate(clay));
      quad(t.clone(), p.clone(), A.clone(), D.clone(), duplicate(clay));
      let sample = firedClay[+dark][rng.index(16) + 16 * Math.trunc(headers)];
      for (let k = first; k < scene.v.length; k++) {
        let pt = scene.v[k];
        let delta = pt.p.sub(w.root.clone());
        let along = clamp((delta.x * w.u.x + delta.y * w.u.y - x) / width, 0.0, 1);
        let top = sample.tl + (sample.tr - sample.tl) * along;
        let bottom = sample.bl + (sample.br - sample.bl) * along;
        pt.u = (sample.l + (sample.r - sample.l) * along) / 2048;
        pt.v = 1 - (bottom - ((bottom - top) * (pt.p.z - y)) / ch) / 2048;
      }
    }
  }
}
