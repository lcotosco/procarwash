// Generador de códigos QR: versión 3, corrección L, modo byte (hasta 53 bytes), máscara 0.
const SIZE = 29;
const DATA = 55;
const ECC = 15;

const mul = (a, b) => {
  let r = 0;
  for (let i = 7; i >= 0; i--) {
    r = (r << 1) ^ ((r >>> 7) * 0x11d);
    r ^= ((b >>> i) & 1) * a;
  }
  return r;
};

function errorCorrection(data) {
  const divisor = new Array(ECC).fill(0);
  divisor[ECC - 1] = 1;
  for (let i = 0, root = 1; i < ECC; i++, root = mul(root, 2)) {
    for (let j = 0; j < ECC; j++) divisor[j] = mul(divisor[j], root) ^ (divisor[j + 1] ?? 0);
  }
  const rest = new Array(ECC).fill(0);
  for (const byte of data) {
    const factor = byte ^ rest.shift();
    rest.push(0);
    divisor.forEach((d, i) => { rest[i] ^= mul(d, factor); });
  }
  return rest;
}

function codewords(text) {
  const bytes = new TextEncoder().encode(text);
  if (bytes.length > 53) throw new Error('Texto demasiado largo para el QR');
  let bits = '';
  const push = (value, length) => { bits += value.toString(2).padStart(length, '0'); };
  push(4, 4);
  push(bytes.length, 8);
  for (const b of bytes) push(b, 8);
  bits += '0'.repeat(Math.min(4, DATA * 8 - bits.length));
  bits += '0'.repeat((8 - (bits.length % 8)) % 8);
  const data = bits.match(/.{8}/g).map((b) => parseInt(b, 2));
  for (let pad = 0xec; data.length < DATA; pad ^= 0xec ^ 0x11) data.push(pad);
  return [...data, ...errorCorrection(data)];
}

export function qrMatrix(text) {
  const grid = Array.from({ length: SIZE }, () => new Array(SIZE).fill(false));
  const fixed = Array.from({ length: SIZE }, () => new Array(SIZE).fill(false));
  const set = (x, y, dark) => {
    if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return;
    grid[y][x] = dark;
    fixed[y][x] = true;
  };
  for (let i = 0; i < SIZE; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [SIZE - 4, 3], [3, SIZE - 4]]) {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const d = Math.max(Math.abs(dx), Math.abs(dy));
        set(cx + dx, cy + dy, d !== 2 && d !== 4);
      }
    }
  }
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) set(22 + dx, 22 + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  }
  // Información de formato (nivel L, máscara 0)
  const format = 0x77c4;
  const bit = (i) => ((format >>> i) & 1) === 1;
  for (let i = 0; i <= 5; i++) set(8, i, bit(i));
  set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
  for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
  for (let i = 0; i < 8; i++) set(SIZE - 1 - i, 8, bit(i));
  for (let i = 8; i < 15; i++) set(8, SIZE - 15 + i, bit(i));
  set(8, SIZE - 8, true);

  const all = codewords(text);
  let i = 0;
  for (let right = SIZE - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < SIZE; vert++) {
      for (let j = 0; j < 2; j++) {
        const x = right - j;
        const y = ((right + 1) & 2) === 0 ? SIZE - 1 - vert : vert;
        if (fixed[y][x]) continue;
        const dark = i < all.length * 8 && ((all[i >>> 3] >>> (7 - (i & 7))) & 1) === 1;
        grid[y][x] = dark !== ((x + y) % 2 === 0);
        i++;
      }
    }
  }
  return grid;
}

export function qrSvg(text, pixels = 174) {
  let path = '';
  qrMatrix(text).forEach((row, y) => row.forEach((dark, x) => {
    if (dark) path += `M${x + 4},${y + 4}h1v1h-1z`;
  }));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${pixels}" height="${pixels}" viewBox="0 0 ${SIZE + 8} ${SIZE + 8}" shape-rendering="crispEdges" role="img" aria-label="Código QR de la reserva"><rect width="100%" height="100%" fill="#fff"/><path d="${path}" fill="#000"/></svg>`;
}
