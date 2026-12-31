import { clamp } from '../engine/geometry/math.js';
import { lowerFlight, treadLimit } from './kensington-well.js';
import { sprint, sprintSpeed } from './sprint.js';

// Both districts use the same controls. Integrate the heading over this
// physics substep, so a long frame follows the same arc as several short
// ones. The rendered orientation still gets the full turn immediately.
function move(player, dt, boxes, blocked, surface) {
  const { p, keys } = player;
  const axis = (a, b) => keys.has(a) - keys.has(b);
  const turn = 95 * dt * axis(123, 124);
  player.turn(turn, 80 * dt * axis(126, 125));
  const forward = axis(13, 1), right = axis(2, 0);
  if (!forward && !right) return;
  const angle = (p.yaw - turn / 2) * Math.PI / 180;
  const half = turn * Math.PI / 360;
  const chord = half ? Math.sin(half) / half : 1;
  const speed = (player.fast ? sprintSpeed : 1.68) * (player.inspecting ? 0.28 : 1);
  const step = dt * speed * chord / Math.hypot(forward, right);
  const dx = (forward * Math.cos(angle) + right * Math.sin(angle)) * step;
  const dy = (forward * Math.sin(angle) - right * Math.cos(angle)) * step;
  if (player.fast) {
    const tread = treadLimit(p.x, p.y, step * Math.hypot(forward, right));
    return sprint(p, dx, dy, boxes, blocked, surface, tread);
  }

  const x = p.x + dx, y = p.y + dy, support = p.floor;
  // On an oblique flight a straight push into a rail has no component
  // along it. Resolving in world axes can turn that push into a slow
  // descent. Keep real tangential motion, including very shallow angles.
  const flight = support < 0 && lowerFlight(p.x, p.y);
  if (flight) {
    const [, , , u, v] = flight;
    const depth = dy * u - dx * v, width = dx * u + dy * v;
    const a = p.x - depth * v, b = p.y + depth * u;
    if (!blocked(a, b, boxes, support) && Math.abs(surface(a, b, support) - support) <= 0.34) {
      p.x = a;
      p.y = b;
    }
    const c = p.x + width * u, d = p.y + width * v;
    if (!blocked(c, d, boxes, support) && Math.abs(surface(c, d, support) - support) <= 0.34) {
      p.x = c;
      p.y = d;
    }
    return;
  }
  if (!blocked(x, p.y, boxes, support) && Math.abs(surface(x, p.y, support) - support) <= 0.34) p.x = x;
  if (!blocked(p.x, y, boxes, support) && Math.abs(surface(p.x, y, support) - support) <= 0.34) p.y = y;
}

const ease = (t) => t * t * (3 - 2 * t);

export function walk(player, dt, before, boxes, blocked, surface) {
  const { p } = player;
  p.floor = surface(p.x, p.y, p.floor);
  move(player, dt, boxes, blocked, surface);
  p.floor = surface(p.x, p.y, p.floor);
  const distance = Math.hypot(p.x - before.x, p.y - before.y);
  const moving = distance > 1e-9;
  // Preserve a standing preset (including the default spawn) on the first
  // step. The two low close-ups start partway through the existing stand-up
  // motion. Invert its smoothstep to enter at the exact current eye height.
  if (moving && !player.inspecting && !player.descent && player.standingEye < 1) {
    player.standingEye = 1.655;
    const bend = clamp((player.standingEye - player.eye) / (player.standingEye - 0.423), 0, 1);
    player.descent = 0.5 - Math.sin(Math.asin(1 - 2 * bend) / 3);
    player.headTilt = 0;
  }
  if (player.descent > 0 || player.inspecting) {
    const from = ease(player.descent);
    player.descent = clamp(player.descent + (player.inspecting ? 1.8 : -1.8) * dt, 0, 1);
    const to = ease(player.descent);
    player.turn(0, player.headTilt * (from - to));
    player.eye = player.standingEye + (0.423 - player.standingEye) * to;
  }

  // Only real changes of support or posture drive the stair response.
  // Match the old 60 Hz response at all step sizes, including split frames.
  const target = player.eye + p.floor;
  const gain = 1 - (1 - 22 / 60) ** (60 * dt);
  player.z = Math.abs(target - player.z) < 0.00004 ? target : player.z + (target - player.z) * gain;

  // A small stride cue is composed once at presentation, never fed back
  // through the stair response. Lengthen the stride at sprint speed rather
  // than shaking the view at 5.7 Hz. No footsteps while pushing a wall.
  if (moving && !player.inspecting && !player.descent) {
    player.phase += 2 * Math.PI * Math.min(distance / 0.84, dt * 2.75);
    player.bob = Math.min(0.00065, player.bob + dt * 0.0065);
  } else {
    player.bob = Math.max(0, player.bob - dt * 0.013);
  }
}
