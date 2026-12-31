// Inspect the independent preview with normal orbit and zoom events.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import assert from 'node:assert/strict';

export async function orbit({ send, evaluate, query }) {
  const mouse = (type, x, y, props = {}) => send('Input.dispatchMouseEvent', { type, x, y, ...props });
  let previous;
  for (const [label, dx, dy, zoom] of [
    ['side', 234, 31, -480],
    ['rear', 468, -21, -300],
    ['near', 291, 28, -1250],
  ]) {
    await evaluate("document.getElementById('reset').click(); document.querySelector('[data-light=\"0\"]').click()");
    await mouse('mouseMoved', 622, 422);
    await mouse('mousePressed', 622, 422, { button: 'left', buttons: 1, clickCount: 1 });
    for (let i = 1; i <= 5; i++)
      await mouse('mouseMoved', 622 + (dx * i) / 5, 422 + (dy * i) / 5, { button: 'left', buttons: 1 });
    await mouse('mouseReleased', 622 + dx, 422 + dy, { button: 'left', buttons: 0, clickCount: 1 });
    await mouse('mouseWheel', 877, 524, { deltaX: 0, deltaY: zoom });
    await delay(230);
    const snap = await send('Page.captureScreenshot', { format: 'jpeg', quality: 90 });
    assert(snap.data !== previous && snap.data.length > 18000, query + '/' + label);
    previous = snap.data;
    writeFileSync(join(process.env.EVIDENCE, query + '-' + label + '.jpg'), Buffer.from(snap.data, 'base64'));
  }
}
