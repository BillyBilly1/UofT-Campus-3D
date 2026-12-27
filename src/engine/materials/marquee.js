// Offline motion graphics. Displays share one solid batch and receive their
// own local coordinates via the existing colour interpolator. No video,
// additional render target or per-board CPU loop. One local lettering sheet.
import { CanvasTexture } from 'three/webgpu';
import {
  texture,
  Fn,
  If,
  float,
  vec2,
  vec3,
  abs,
  sin,
  cos,
  fract,
  floor,
  mix,
  smoothstep,
  step,
  dot,
} from 'three/tsl';

let type;
function lettering() {
  if (type) return type;
  const sheet = document.createElement('canvas');
  sheet.width = 1024;
  sheet.height = 1024;
  const g = sheet.getContext('2d');
  g.textAlign = 'center';
  const pages = [
    ['THE CITRUS SEASON', 'Freshly squeezed', 'italic bold 74px Georgia'],
    ['33 ⅓    /    STEREO', 'ON VINYL', '900 94px Arial'],
    ['LAKE ONTARIO', 'TORONTO', 'bold 82px Georgia'],
    ['H O U R S    /    M I N U T E S', 'Time in motion', 'italic 74px Georgia'],
    ['ONTARIO  •  CANADA', 'Head north', 'bold 83px Georgia'],
    ['B O T A N I C A L', 'In bloom', 'italic 90px Georgia'],
    ['M A D E   I N   T O R O N T O', 'FRAME BY FRAME', '900 74px Arial'],
    ['S I N G L E    O R I G I N', 'Slow roast', 'italic bold 89px Georgia'],
  ];
  for (const [i, [over, title, font]] of pages.entries()) {
    const x = 256 + (i % 2) * 512,
      y = 256 * Math.floor(i / 2);
    g.fillStyle = '#fff';
    g.shadowColor = '#0a1017';
    g.shadowBlur = 10;
    g.shadowOffsetY = 3;
    g.font = 'bold 21px Arial';
    g.fillText(over, x, y + 78, 442);
    g.font = font;
    g.fillText(title, x, y + 166, 461);
    g.fillRect(x - 37, y + 197, 74, 3);
  }
  type = new CanvasTexture(sheet);
  return type;
}
export function marquee(tag, tint, clock, night) {
  const typeface = lettering();
  const screen = step(3.996, tag).mul(step(4.31, tag).oneMinus());
  const rgb = Fn(() => {
    const pixel = vec3(0).toVar();
    If(screen.greaterThan(0.5), () => {
      const t = clock.mul(0.143).add(tag.sub(4).mul(26.667));
      const slide = fract(t.div(8)).mul(8),
        page = floor(slide);
      const phase = fract(t);
      const ratio = tint.z.mul(4).max(0.21);
      const p = tint.xy.sub(0.5).mul(vec2(ratio, 1)).div(ratio.clamp(0.59, 1));
      const disc = (q, r) => smoothstep(r, r + 0.005, q.length()).oneMinus();
      const outline = (q, r, w) => smoothstep(w, w + 0.005, abs(q.length().sub(r))).oneMinus();
      // Citrus fruit, cut surface and peel. A second tilted fruit passes
      // the foreground while the radial segments turn.
      const q = p.add(vec2(sin(t.mul(2.1)).mul(0.142), cos(t.mul(3.8)).mul(0.05)));
      const juice = vec3(1, 0.245, 0.013),
        pith = vec3(1, 0.903, 0.569);
      const stripe = sin(p.x.add(p.y.mul(0.61)).mul(27).add(t.mul(4))).mul(0.05);
      const citrus = mix(vec3(0.92, 0.078, 0.012).add(stripe), juice, disc(q, 0.417)).toVar();
      citrus.assign(mix(citrus, pith, disc(q, 0.382)));
      const wedges = float(1).toVar();
      for (let i = 0; i < 5; i++) {
        const a = t.mul(1.37).add((i * Math.PI) / 5);
        wedges.mulAssign(smoothstep(0.006, 0.011, abs(dot(q, vec2(cos(a), sin(a))))));
      }
      citrus.assign(mix(citrus, juice.add(q.y.mul(0.21)), disc(q, 0.341).mul(wedges)));
      for (let i = 0; i < 6; i++) {
        const c = vec2(sin(t.add(i * 75.1)).mul(0.44), fract(t.mul(0.66).add(i * 0.389)).sub(0.5));
        citrus.assign(mix(citrus, pith, outline(p.sub(c), 0.026 + i * 0.005, 0.003)));
      }
      // Concentric grooves, centre label and moving stylus.
      const b = p.sub(vec2(0.082, 0));
      const angle = t.mul(5);
      const sheen = abs(dot(b, vec2(cos(angle), sin(angle))));
      const vinyl = vec3(0.013, 0.019, 0.067)
        .add(vec3(0.031, 0.099, 0.129).mul(smoothstep(0.01, 0.09, sheen).oneMinus()))
        .add(sin(b.length().mul(344)).mul(0.013));
      const record = mix(vec3(0.015, 0.291, 0.494), vinyl, disc(b, 0.43)).toVar();
      record.assign(mix(record, vec3(0.98, 0.13, 0.22), disc(b, 0.168)));
      record.assign(mix(record, vec3(0.962, 0.856, 0.497), outline(b, 0.126, 0.005).add(disc(b, 0.023))));
      const line = abs(p.x.add(p.y.mul(0.37)).sub(0.382));
      record.assign(mix(record, vec3(0.99, 0.935, 0.82), step(-0.138, p.y).mul(step(line, 0.014))));
      // Sunset skyline, CN Tower pod, reflections in the lake.
      const dusk = mix(vec3(1, 0.322, 0.068), vec3(0.162, 0.047, 0.373), smoothstep(-0.21, 0.46, p.y)).toVar();
      dusk.assign(mix(dusk, vec3(1, 0.84, 0.334), disc(p.sub(vec2(-0.16, sin(angle.mul(0.31)).mul(0.11))), 0.258)));
      const water = step(p.y, -0.192);
      const dx = p.x.add(
        sin(p.y.mul(173).add(angle.mul(2)))
          .mul(0.008)
          .mul(water),
      );
      const z = abs(p.y.add(0.192));
      const size = fract(sin(floor(dx.mul(27))).mul(374.34))
        .mul(0.194)
        .add(0.048);
      const tower = abs(dx.sub(0.071));
      const city = step(z, size)
        .max(step(tower, float(0.021).sub(z.mul(0.032))).mul(step(z, 0.611)))
        .max(step(tower, 0.049).mul(step(abs(z.sub(0.403)), 0.018)));
      dusk.assign(mix(dusk, vec3(0.029, 0.021, 0.106), city));
      dusk.assign(mix(dusk, dusk.mul(0.57).add(vec3(0.045, 0.12, 0.31)), water));
      // A brass chronometer. Hour indices, rotating second hand and strap.
      const gold = vec3(0.913, 0.562, 0.281),
        navy = vec3(0.011, 0.024, 0.043);
      const dial = p.add(vec2(0.033, sin(angle).mul(0.031)));
      const watch = mix(vec3(0.072, 0.132, 0.123), navy, step(abs(dial.x), 0.153)).toVar();
      watch.assign(mix(watch, gold, disc(dial, 0.363)));
      watch.assign(mix(watch, navy, disc(dial, 0.337)));
      const marks = float(0).toVar();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 6;
        marks.add(step(abs(dot(dial, vec2(Math.cos(a), Math.sin(a)))), 0.006));
      }
      watch.assign(mix(watch, gold, marks.mul(outline(dial, 0.292, 0.019))));
      const hand = (a, l, w) =>
        step(abs(dot(dial, vec2(cos(a), sin(a)))), w)
          .mul(step(-0.041, dot(dial, vec2(sin(a).negate(), cos(a)))))
          .mul(disc(dial, l));
      watch.assign(
        mix(watch, vec3(0.985, 0.907, 0.777), hand(float(1.154), 0.162, 0.015).max(hand(float(-0.95), 0.262, 0.009))),
      );
      watch.assign(mix(watch, gold, hand(angle, 0.287, 0.004).max(disc(dial, 0.024))));
      // Travel poster with three layers of mountain silhouettes.
      const peaks = mix(
        vec3(0.026, 0.182, 0.214),
        vec3(0.61, 0.791, 0.68),
        smoothstep(-0.3, 0.68, p.y).oneMinus(),
      ).toVar();
      peaks.assign(mix(peaks, vec3(1, 0.539, 0.16), disc(p.sub(vec2(0.18, 0.212)), 0.142)));
      for (let j = 0; j < 3; j++) {
        const u = p.x.add(t.mul(0.046 * (j + 1))).add(j * 11);
        const peak = abs(fract(u.mul(1.43)).sub(0.5))
          .mul(0.544)
          .add(abs(fract(u.mul(5.51)).sub(0.5)).mul(0.11));
        const height = sin(u.mul(9))
          .mul(0.12)
          .sub(peak)
          .add(0.267 - j * 0.184);
        peaks.assign(
          mix(
            peaks,
            [vec3(0.242, 0.462, 0.44), vec3(0.067, 0.233, 0.227), vec3(0.011, 0.084, 0.064)][j],
            step(p.y, height),
          ),
        );
        if (j === 0) peaks.assign(mix(peaks, pith, step(0.183, height).mul(step(p.y, height)).mul(step(0.155, p.y))));
      }
      // Open petals in a cream and coral paper cut-out.
      const bloom = vec3(0.392, 0.047, 0.096).add(p.y.mul(0.036)).toVar();
      for (let k = 0; k < 8; k++) {
        const a = t.add(k * 0.785398),
          v = vec2(cos(a), sin(a));
        const uv = vec2(dot(p, v).sub(0.23), dot(p, vec2(v.y.negate(), v.x)).mul(2.15));
        bloom.assign(mix(bloom, k % 2 ? pith : vec3(0.967, 0.29, 0.226), disc(uv, 0.198)));
      }
      bloom.assign(mix(bloom, vec3(0.976, 0.464, 0.061), disc(p, 0.106)));
      // A projected filmstrip, sprocket holes and paired reel hubs.
      const scroll = fract(p.x.mul(0.85).sub(t.mul(0.32)));
      const edge = abs(p.y.add(p.x.mul(0.19)));
      const holes = step(abs(fract(scroll.mul(10)).sub(0.5)), 0.272).mul(step(abs(edge.sub(0.342)), 0.021));
      const cinema = mix(vec3(0.014, 0.018, 0.047), vec3(0.713, 0.039, 0.057), step(0.397, edge)).toVar();
      cinema.assign(mix(cinema, vec3(1, 0.761, 0.35), holes));
      const frame = step(edge, 0.276).mul(step(abs(scroll.sub(0.5)), 0.466));
      cinema.assign(mix(cinema, mix(vec3(0.161, 0.046, 0.216), vec3(0.953, 0.163, 0.191), scroll), frame));
      for (const dir of [-1, 1]) {
        const centre = p.add(vec2(0.156 * dir, 0.071));
        cinema.assign(mix(cinema, pith, disc(centre, 0.14)));
        for (let j = 0; j < 5; j++) {
          const a = angle.add(j * 1.256637);
          cinema.assign(mix(cinema, navy, disc(centre.add(vec2(sin(a), cos(a)).mul(0.083)), 0.032)));
        }
      }
      // Porcelain cup, coffee crema and an offset handle.
      const cup = p.add(vec2(0.039, sin(t.mul(3)).mul(0.033)));
      const cafe = mix(vec3(0.117, 0.027, 0.014), vec3(0.449, 0.179, 0.038), tint.x).toVar();
      cafe.assign(mix(cafe, pith, outline(cup.sub(vec2(0.31, 0.061)), 0.08, 0.03)));
      cafe.assign(mix(cafe, vec3(0.933, 0.804, 0.628), disc(cup, 0.299)));
      cafe.assign(mix(cafe, vec3(0.262, 0.064, 0.019), disc(cup, 0.249)));
      for (let j = 0; j < 6; j++) {
        const leaf = cup.add(vec2(0, 0.101 - j * 0.036));
        cafe.assign(
          mix(
            cafe,
            pith,
            outline(vec2(leaf.x, leaf.y.mul(2.25).add(abs(leaf.x.mul(1.13)))), 0.047 + j * 0.018, 0.012),
          ),
        );
      }
      const art = (k) =>
        mix(
          mix(mix(citrus, record, step(0.5, k)), dusk, step(1.5, k)),
          mix(mix(watch, peaks, step(3.5, k)), bloom, step(4.5, k)),
          step(2.5, k),
        );
      const pageColour = (k) => {
        const artboard = mix(art(k), mix(cinema, cafe, step(6.5, k)), step(5.5, k));
        const wide = step(1.57, ratio);
        const fit = ratio.clamp(0.21, 1.36);
        const textSize = fit.mul(mix(0.831, 0.923, wide));
        const position = vec2(
          tint.x.sub(0.5).mul(ratio).div(textSize),
          tint.y
            .sub(mix(0.174, 0.192, wide))
            .mul(2)
            .div(textSize),
        ).add(0.5);
        const cell = vec2(fract(k.mul(0.5)), floor(k.mul(0.5)).mul(-0.25).add(0.75));
        const xy = position.clamp(0.01, 0.99).mul(vec2(0.5, 0.25)).add(cell);
        const label = texture(typeface, xy).level(0).a;
        const backdrop = smoothstep(0, 0.39, tint.y).oneMinus();
        return mix(artboard.mul(backdrop.mul(-0.49).add(1)), vec3(1, 0.977, 0.892), label);
      };
      const next = fract(page.add(1).div(8)).mul(8);
      const wipe = smoothstep(0.838, 0.896, phase.sub(tint.x.mul(0.103)));
      pixel.assign(mix(pageColour(page), pageColour(next), wipe).mul(mix(0.913, 1.474, night)));
    });
    return pixel;
  })();
  return { screen, rgb };
}
