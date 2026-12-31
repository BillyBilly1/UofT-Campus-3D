import { drawQueen } from './spadina-map.js';
// Trace publicly reachable space from the very grid used for walking.
// A shop with a sealed perimeter must not be painted as an open courtyard.
// Membership is independent of current traffic or the player's last stop.
export function outdoorMask({ cells, width, height, left, bottom, scale }) {
  const mask = new Uint8Array(cells.length);
  const todo = new Int32Array(cells.length);
  let count = 0;
  const visit = (k) => {
    if (mask[k] || cells[k] === 255) return;
    mask[k] = 1;
    todo[count++] = k;
  };
  visit(Math.round((70 - left) * scale) + Math.round((-5 - bottom) * scale) * width);
  for (let n = 0; n < count; n++) {
    const k = todo[n];
    if (k % width) visit(k - 1);
    if ((k + 1) % width) visit(k + 1);
    if (k >= width) visit(k - width);
    if (k + width < cells.length) visit(k + width);
  }
  return mask;
}

export function dundasMap(map) {
  const { left, bottom, width, height, scale, cells } = map;
  const sheet = document.createElement('canvas');
  sheet.width = width;
  sheet.height = height;
  const ctx = sheet.getContext('2d');
  const surface = ctx.createImageData(width, height);
  const mask = outdoorMask(map);
  for (let k = 0; k < mask.length; k++) {
    const i = k % width,
      j = (k - i) / width;
    const x = left + i / scale,
      y = bottom + j / scale;
    const south = y >= -12 && y <= 1.02;
    const road = south || (x >= -21 && x <= 11.8) || (x >= 148.3 && x <= 157.93 && (y < 0 || y > 27.5));
    let fill;
    if ((x< -155 || x>218) && y>-75) fill=0xede9df;
    else if (!mask[k]) fill = cells[k] === 255 ? 0xbdaea0 : 0xdbcebc;
    else if (road && y>=-75) fill = 0xd9d7d0;
    else if (x > 145 && x < 161 && y > 0 && y < 27.5) fill = 0xefdfc6;
    else if ((y > 47 && y < 55) || (y < -37 && y > -57)) fill = 0xf2ede3;
    else fill = 0xfbf8f0;
    const offset = 4 * (i + width * (height - 1 - j));
    surface.data[offset] = fill >> 16;
    surface.data[offset + 1] = (fill >> 8) & 255;
    surface.data[offset + 2] = fill & 255;
    surface.data[offset + 3] = 255;
  }
  ctx.putImageData(surface, 0, 0);
  ctx.setTransform(scale,0,0,-scale,-left*scale+.5,height-.5+bottom*scale);
  drawQueen(ctx);
  return { sheet, left, bottom, width, height, scale };
}

export function drawDundas(ctx, sheet, zoom) {
  const { left, bottom, width, height, scale } = sheet;
  ctx.save();
  ctx.translate(left - 0.5 / scale, bottom + (height - 0.5) / scale);
  ctx.scale(1 / scale, -1 / scale);
  ctx.drawImage(sheet.sheet, 0, 0);
  ctx.restore();
  ctx.strokeStyle = '#b7aaa0';
  ctx.lineWidth = Math.max(0.08, 0.76 / zoom);
  for (const y of [-7.04, -3.815]) {
    for (const delta of [-0.74, 0.74]) {
      ctx.beginPath();
      ctx.moveTo(-36, y + delta);
      ctx.lineTo(209, y + delta);
      ctx.stroke();
    }
  }
  ctx.lineWidth = 0.92;
  ctx.strokeStyle = '#fffef9';
  ctx.setLineDash([0.415, 0.488]);
  for (const x of [-23, 14.5, 142.9, 163.6]) {
    ctx.beginPath();
    ctx.moveTo(x, -11.4);
    ctx.lineTo(x, 0.54);
    ctx.stroke();
  }
  ctx.setLineDash([]);
}
