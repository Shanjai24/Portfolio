import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

function crc32(buf) {
  let table = crc32.table;
  if (!table) {
    table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      table[i] = c;
    }
    crc32.table = table;
  }
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = table[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function createChunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);

  const crcBuf = Buffer.alloc(4);
  const combined = Buffer.concat([typeBuf, data]);
  crcBuf.writeUInt32BE(crc32(combined), 0);

  return Buffer.concat([lenBuf, combined, crcBuf]);
}

const width = 1200;
const height = 630;

// Simple 7x10 bitmap font for crisp legible text on the OG image
const FONT = {
  A: [0x1c, 0x36, 0x63, 0x63, 0x7f, 0x63, 0x63, 0x63],
  B: [0x7e, 0x63, 0x63, 0x7e, 0x63, 0x63, 0x7e, 0x00],
  C: [0x3e, 0x63, 0x60, 0x60, 0x60, 0x63, 0x3e, 0x00],
  D: [0x7c, 0x66, 0x63, 0x63, 0x63, 0x66, 0x7c, 0x00],
  E: [0x7f, 0x60, 0x60, 0x7c, 0x60, 0x60, 0x7f, 0x00],
  F: [0x7f, 0x60, 0x60, 0x7c, 0x60, 0x60, 0x60, 0x00],
  G: [0x3e, 0x63, 0x60, 0x67, 0x63, 0x63, 0x3e, 0x00],
  H: [0x63, 0x63, 0x63, 0x7f, 0x63, 0x63, 0x63, 0x00],
  I: [0x3e, 0x1c, 0x1c, 0x1c, 0x1c, 0x1c, 0x3e, 0x00],
  J: [0x07, 0x03, 0x03, 0x03, 0x63, 0x63, 0x3e, 0x00],
  K: [0x63, 0x66, 0x6c, 0x78, 0x6c, 0x66, 0x63, 0x00],
  L: [0x60, 0x60, 0x60, 0x60, 0x60, 0x60, 0x7f, 0x00],
  M: [0x63, 0x77, 0x7f, 0x6b, 0x63, 0x63, 0x63, 0x00],
  N: [0x63, 0x73, 0x7b, 0x6f, 0x67, 0x63, 0x63, 0x00],
  O: [0x3e, 0x63, 0x63, 0x63, 0x63, 0x63, 0x3e, 0x00],
  P: [0x7e, 0x63, 0x63, 0x7e, 0x60, 0x60, 0x60, 0x00],
  Q: [0x3e, 0x63, 0x63, 0x63, 0x6b, 0x67, 0x3e, 0x03],
  R: [0x7e, 0x63, 0x63, 0x7e, 0x6c, 0x66, 0x63, 0x00],
  S: [0x3e, 0x63, 0x60, 0x3e, 0x03, 0x63, 0x3e, 0x00],
  T: [0x7f, 0x1c, 0x1c, 0x1c, 0x1c, 0x1c, 0x1c, 0x00],
  U: [0x63, 0x63, 0x63, 0x63, 0x63, 0x63, 0x3e, 0x00],
  V: [0x63, 0x63, 0x63, 0x63, 0x36, 0x1c, 0x08, 0x00],
  W: [0x63, 0x63, 0x63, 0x6b, 0x7f, 0x77, 0x63, 0x00],
  X: [0x63, 0x63, 0x36, 0x1c, 0x36, 0x63, 0x63, 0x00],
  Y: [0x63, 0x63, 0x36, 0x1c, 0x1c, 0x1c, 0x1c, 0x00],
  Z: [0x7f, 0x03, 0x06, 0x1c, 0x30, 0x60, 0x7f, 0x00],
  " ": [0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00],
  "-": [0x00, 0x00, 0x00, 0x3e, 0x00, 0x00, 0x00, 0x00],
  "|": [0x1c, 0x1c, 0x1c, 0x1c, 0x1c, 0x1c, 0x1c, 0x1c],
  ".": [0x00, 0x00, 0x00, 0x00, 0x00, 0x18, 0x18, 0x00],
  "/": [0x03, 0x06, 0x0c, 0x18, 0x30, 0x60, 0x40, 0x00],
  0: [0x3e, 0x63, 0x67, 0x6b, 0x73, 0x63, 0x3e, 0x00],
  1: [0x1c, 0x3c, 0x1c, 0x1c, 0x1c, 0x1c, 0x3e, 0x00],
  2: [0x3e, 0x63, 0x03, 0x1e, 0x30, 0x60, 0x7f, 0x00],
  3: [0x3e, 0x63, 0x03, 0x1e, 0x03, 0x63, 0x3e, 0x00],
  4: [0x06, 0x0e, 0x1e, 0x36, 0x7f, 0x06, 0x06, 0x00],
  5: [0x7f, 0x60, 0x7e, 0x03, 0x03, 0x63, 0x3e, 0x00],
  6: [0x3e, 0x63, 0x60, 0x7e, 0x63, 0x63, 0x3e, 0x00],
  7: [0x7f, 0x03, 0x06, 0x0c, 0x18, 0x18, 0x18, 0x00],
  8: [0x3e, 0x63, 0x63, 0x3e, 0x63, 0x63, 0x3e, 0x00],
  9: [0x3e, 0x63, 0x63, 0x3f, 0x03, 0x63, 0x3e, 0x00],
};

const rawBuffer = Buffer.alloc(height * (1 + width * 4));

function setPixel(x, y, r, g, b, a = 255) {
  if (x < 0 || x >= width || y < 0 || y >= height) return;
  const rowOffset = y * (1 + width * 4);
  const pxOffset = rowOffset + 1 + x * 4;
  rawBuffer[pxOffset] = r;
  rawBuffer[pxOffset + 1] = g;
  rawBuffer[pxOffset + 2] = b;
  rawBuffer[pxOffset + 3] = a;
}

function drawRect(x, y, w, h, r, g, b, a = 255) {
  for (let j = y; j < y + h; j++) {
    for (let i = x; i < x + w; i++) {
      setPixel(i, j, r, g, b, a);
    }
  }
}

function drawText(text, startX, startY, scale, r, g, b) {
  let currX = startX;
  const upper = text.toUpperCase();
  for (let i = 0; i < upper.length; i++) {
    const char = upper[i];
    const bitmap = FONT[char] || FONT[" "];
    for (let row = 0; row < 8; row++) {
      const rowBits = bitmap[row] || 0;
      for (let col = 0; col < 7; col++) {
        if ((rowBits & (1 << (6 - col))) !== 0) {
          drawRect(
            currX + col * scale,
            startY + row * scale,
            scale,
            scale,
            r,
            g,
            b,
          );
        }
      }
    }
    currX += 8 * scale;
  }
}

// 1. Fill sleek background (#0A0908)
for (let y = 0; y < height; y++) {
  rawBuffer[y * (1 + width * 4)] = 0; // Filter byte: 0 (None)
  for (let x = 0; x < width; x++) {
    // Subtle radial glow near top right
    const dx = x - 950;
    const dy = y - 180;
    const dist = Math.sqrt(dx * dx + dy * dy);
    let r = 11,
      g = 10,
      b = 9;
    if (dist < 450) {
      const glow = Math.floor((1 - dist / 450) * 25);
      r += glow;
      g += Math.floor(glow * 0.4);
    }
    setPixel(x, y, r, g, b, 255);
  }
}

// 2. Draw stylish framing card border
drawRect(60, 60, width - 120, height - 120, 28, 26, 24); // card outer
drawRect(62, 62, width - 124, height - 124, 16, 15, 14); // card inner

// Top accent bar: Terracotta red (#E05A47)
drawRect(60, 60, width - 120, 8, 224, 90, 71);

// Badge: "OPEN TO SDE & INTERN ROLES"
drawRect(120, 115, 340, 38, 30, 28, 26);
drawRect(122, 117, 336, 34, 20, 19, 18);
drawRect(138, 131, 8, 8, 224, 90, 71); // red dot
drawText("AVAILABLE FOR WORK", 160, 128, 2, 224, 90, 71);

// Main Heading: "SHANJAI M R"
drawText("SHANJAI M R", 120, 195, 10, 245, 242, 235);

// Red dot after name
drawRect(120 + 11 * 8 * 10 - 20, 250, 16, 16, 224, 90, 71);

// Subheading: "FULL-STACK & AI ENGINEER"
drawText("FULL-STACK & AI ENGINEER", 120, 310, 4, 224, 90, 71);

// Description line
drawText(
  "REACT - NODE - PYTHON - RAG - AGENTIC AI",
  120,
  375,
  3,
  175,
  168,
  158,
);
drawText(
  "7-MONTH INTERNSHIP AT CRAYON'D - 4 SHIPPED PROJECTS",
  120,
  420,
  2.5,
  150,
  142,
  132,
);

// Bottom bar with stats & link
drawRect(120, 485, width - 240, 2, 45, 42, 38);
drawText("410+ DSA PROBLEMS", 120, 515, 2.5, 245, 242, 235);
drawText("30% FEWER PROD BUGS", 420, 515, 2.5, 245, 242, 235);
drawText("SHANJAI24.VERCEL.APP", 840, 515, 2.5, 224, 90, 71);

// Encode PNG
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(width, 0);
ihdr.writeUInt32BE(height, 4);
ihdr[8] = 8; // 8 bits
ihdr[9] = 6; // RGBA
ihdr[10] = 0; // deflate
ihdr[11] = 0; // filter
ihdr[12] = 0; // interlace

const compressed = zlib.deflateSync(rawBuffer, { level: 9 });
const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const ihdrChunk = createChunk("IHDR", ihdr);
const idatChunk = createChunk("IDAT", compressed);
const iendChunk = createChunk("IEND", Buffer.alloc(0));

const png = Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);

const publicDir = path.resolve(process.cwd(), "public");
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

fs.writeFileSync(path.join(publicDir, "og.png"), png);
console.log("Successfully generated 1200x630 og.png:", png.length, "bytes");
