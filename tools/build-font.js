// Builds src/Fonts/SidraPro/SidraPro.ttc from the Sidra Pro TTF files:
//   node tools/build-font.js <folder with SidraPro-*.ttf>
// 1. WinUI loads one file per family, so separate files would give fake bold. A collection keeps the real weights.
// 2. The original line height is 2.9 em, which spreads text far apart in an app. This sets it to 1.5 em.
const fs = require('fs'), path = require('path');
const source = process.argv[2], ASCENT = 1080, DESCENT = 420;
const pad = n => (n + 3) & ~3;
const checksum = b => { let s = 0; for (let i = 0; i < b.length; i += 4) s = (s + b.readUInt32BE(i)) >>> 0; return s; };

const fonts = ['Regular', 'Medium', 'SemiBold', 'Bold'].map(weight => {
  const file = fs.readFileSync(path.join(source, `SidraPro-${weight}.ttf`));
  const tables = [];
  for (let i = 0; i < file.readUInt16BE(4); i++) {
    const at = 12 + 16 * i, tag = file.toString('latin1', at, at + 4), length = file.readUInt32BE(at + 12);
    const data = Buffer.alloc(pad(length));
    file.copy(data, 0, file.readUInt32BE(at + 8), file.readUInt32BE(at + 8) + length);
    if (tag === 'hhea') { data.writeInt16BE(ASCENT, 4); data.writeInt16BE(-DESCENT, 6); data.writeInt16BE(0, 8); }
    if (tag === 'OS/2') {
      data.writeInt16BE(ASCENT, 68); data.writeInt16BE(-DESCENT, 70); data.writeInt16BE(0, 72);
      data.writeUInt16BE(ASCENT, 74); data.writeUInt16BE(DESCENT, 76);
    }
    if (tag === 'head') data.writeUInt32BE(0, 8); // checkSumAdjustment is not used in collections
    if (tag !== 'DSIG') tables.push({ tag, length, data });
  }
  return { header: file.subarray(0, 12), tables };
});

let offset = 12 + 4 * fonts.length;
for (const f of fonts) { f.offset = offset; offset += 12 + 16 * f.tables.length; }
const bodies = [], shared = new Map();
for (const f of fonts) for (const t of f.tables) {
  const key = t.data.toString('latin1');
  if (!shared.has(key)) { shared.set(key, offset); bodies.push(t.data); offset += t.data.length; }
  t.offset = shared.get(key);
}
const head = Buffer.alloc(12 + 4 * fonts.length);
head.write('ttcf'); head.writeUInt32BE(0x00010000, 4); head.writeUInt32BE(fonts.length, 8);
fonts.forEach((f, i) => head.writeUInt32BE(f.offset, 12 + 4 * i));
const directories = fonts.map(f => {
  const d = Buffer.alloc(12 + 16 * f.tables.length);
  f.header.copy(d); d.writeUInt16BE(f.tables.length, 4);
  const p = Math.floor(Math.log2(f.tables.length));
  d.writeUInt16BE(16 << p, 6); d.writeUInt16BE(p, 8); d.writeUInt16BE(16 * f.tables.length - (16 << p), 10);
  f.tables.forEach((t, i) => {
    const at = 12 + 16 * i;
    d.write(t.tag, at, 'latin1'); d.writeUInt32BE(checksum(t.data), at + 4); d.writeUInt32BE(t.offset, at + 8); d.writeUInt32BE(t.length, at + 12);
  });
  return d;
});
const target = path.join(__dirname, '..', 'src', 'Fonts', 'SidraPro', 'SidraPro.ttc');
fs.writeFileSync(target, Buffer.concat([head, ...directories, ...bodies]));
console.log(target, fs.statSync(target).size);
