// What a PNG is: its first bytes, its width and height after them, and the colours a browser wrote in it.
import { inflateSync } from 'node:zlib';

const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
/** The most dots a picture may have to be read whole. */
const MOST_DOTS = 40_000_000;

/** The width and height of a PNG; null when it is not one. */
export function pngSize(bytes) {
  if (bytes.length < 24 || !bytes.subarray(0, 8).equals(PNG) || bytes.toString('latin1', 12, 16) !== 'IHDR') return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

/** The packed colours of a PNG, all pieces together; null when it does not run to its end, or goes on behind that. */
function packedOf(file) {
  const pieces = [];
  for (let at = 8; at + 12 <= file.length;) {
    const [length, type] = [file.readUInt32BE(at), file.toString('latin1', at + 4, at + 8)];
    if (at + 12 + length > file.length) return null;
    if (type === 'IEND') return at + 12 + length === file.length ? Buffer.concat(pieces) : null;
    if (type === 'IDAT') pieces.push(file.subarray(at + 8, at + 8 + length));
    at += 12 + length;
  }
  return null;
}

/**
 * Takes a row back from the way it was written: each number is what it differs from the one of the dot before it, of the
 * dot above it, or of what those say together. False for a way that is not there.
 */
function unwrite(way, row, above, step) {
  const { length } = row;
  if (way === 1) for (let at = step; at < length; at += 1) row[at] += row[at - step];
  else if (way === 2) for (let at = 0; at < length; at += 1) row[at] += above[at];
  else if (way === 3) for (let at = 0; at < length; at += 1) row[at] += ((at < step ? 0 : row[at - step]) + above[at]) >> 1;
  else if (way === 4) {
    for (let at = 0; at < length; at += 1) {
      const left = at < step ? 0 : row[at - step];
      const up = above[at];
      const corner = at < step ? 0 : above[at - step];
      const a = Math.abs(up - corner);
      const b = Math.abs(left - corner);
      const c = Math.abs(left + up - 2 * corner);
      row[at] += a <= b && a <= c ? left : b <= c ? up : corner;
    }
  }
  return way <= 4;
}

/**
 * The colours of a PNG as a browser writes one: 8 bits, in colour, with or without transparency. Null for any other, for
 * one that is not whole, and for one with more dots than are ever drawn.
 */
export function readPng(bytes) {
  const file = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const size = file.length < 33 ? null : pngSize(file);
  if (size === null) return null;
  const { width, height } = size;
  const [depth, kind, packing, filtering, laced] = file.subarray(24, 29);
  if (depth !== 8 || (kind !== 2 && kind !== 6) || packing !== 0 || filtering !== 0 || laced !== 0) return null;
  if (width === 0 || height === 0 || width * height > MOST_DOTS) return null;
  const step = kind === 6 ? 4 : 3;
  const line = width * step + 1;
  let rows;
  try {
    // never more than it says it holds
    rows = inflateSync(packedOf(file) ?? Buffer.alloc(0), { maxOutputLength: line * height });
  } catch {
    return null;
  }
  if (rows.length !== line * height) return null;
  const pixels = new Uint8Array(width * height * 4);
  let above = new Uint8Array(line - 1);
  for (let y = 0; y < height; y += 1) {
    const row = new Uint8Array(rows.buffer, rows.byteOffset + y * line + 1, line - 1);
    if (!unwrite(rows[y * line], row, above, step)) return null;
    if (step === 4) pixels.set(row, y * width * 4);
    else {
      for (let from = 0, to = y * width * 4; from < line - 1; from += 3, to += 4) {
        pixels[to] = row[from];
        pixels[to + 1] = row[from + 1];
        pixels[to + 2] = row[from + 2];
        pixels[to + 3] = 255;
      }
    }
    above = row;
  }
  return { width, height, pixels };
}
