import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
// Match lens/speed and dwell of independent review light1.
export async function exercise({ evaluate, send, root }) {
  const q = await evaluate('field.goto("Chinatown",25)');
  await evaluate("field.tap('KeyP')");
  await evaluate('field.turn(' + [30 - q.pose[3], 1 - q.pose[4], 2, 20] + ')');
  for (let i = 0; i < 62; i++) {
    await evaluate('field.turn(' + [i ? 2 : 0, 0, 2, 7] + ')');
    const name = 'f' + String(i).padStart(3, '0');
    const p = await evaluate('field.inspect()');
    const frame = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(root, name + '.png'), Buffer.from(frame.data, 'base64'));
    console.log(JSON.stringify({ name, ...p }));
  }
}
