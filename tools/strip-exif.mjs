#!/usr/bin/env node
// Take the location out of a photograph before it is published.
//
//   node tools/strip-exif.mjs site/images/hero-kitchen.jpg
//   node tools/strip-exif.mjs site/images/*.jpg
//
// A phone writes the latitude and longitude of the spot it was standing on
// into every picture it takes. For a business run out of a house, that
// coordinate is the home address, which is the one thing `discover` asks
// about under "Never publish" and the one thing nobody can take back once a
// file is on the internet. Nothing on the published page needs any of it.
//
// This does not re-encode anything. It walks the file's own structure and
// copies every part of it out again except the metadata blocks: in a JPEG the
// Exif and Photoshop segments, in a PNG the eXIf and text chunks. The picture
// that comes out is the same pixels, byte for byte, so it can be run twice, or
// on a file that was already clean, and nothing is lost either time. The
// colour profile stays, because dropping it changes how the photo looks.
//
// On Windows `tools/resize.ps1` has already done this, because it draws the
// photo into a new bitmap and a new bitmap has no metadata to carry. On macOS
// `sips` keeps everything it was given, so this is the step that does it.
//
// Prints one line per file saying what came out, and exits 1 only if a file
// could not be read or written.

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

// JPEG application segments. APP1 is Exif and XMP, which is where the GPS
// coordinates live; APP13 is the Photoshop block, which carries IPTC, and
// IPTC has its own location fields. APP0 (JFIF), APP2 (the ICC colour
// profile) and APP14 (Adobe's colour transform) are what the picture needs to
// be drawn correctly, so they stay.
const JPEG_DROP = new Set([0xe1, 0xed]);

/**
 * True when this buffer's Exif or eXIf block carries a GPS IFD.
 * Exported because the checker asks the same question of every photograph in
 * the folder, and the two must agree about what counts.
 */
export const locationIn = (buf) => {
  if (!buf || buf.length < 4) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    for (const seg of jpegSegments(buf)) {
      if (seg.marker !== 0xe1) continue;
      const body = buf.subarray(seg.start, seg.end);
      if (body.subarray(0, 6).toString("latin1") === "Exif\0\0" && gpsInTiff(body.subarray(6))) return "Exif GPS";
      if (body.toString("latin1", 0, 29) === "http://ns.adobe.com/xap/1.0/\0" && /GPS(Latitude|Longitude)/.test(body.toString("latin1"))) return "XMP GPS";
    }
    return null;
  }
  if (buf.subarray(0, 8).toString("latin1") === "\x89PNG\r\n\x1a\n") {
    for (const c of pngChunks(buf)) {
      if (c.type === "eXIf" && gpsInTiff(buf.subarray(c.start, c.end))) return "Exif GPS";
    }
    return null;
  }
  return null;
};

// A TIFF header (the thing inside an Exif block) then IFD0, looking for tag
// 0x8825, which is the pointer to the GPS directory. Its presence is the
// question; the coordinates themselves are nobody's business, here included.
const gpsInTiff = (t) => {
  if (t.length < 8) return false;
  const order = t.toString("latin1", 0, 2);
  if (order !== "II" && order !== "MM") return false;
  const le = order === "II";
  const u16 = (o) => (o + 2 <= t.length ? (le ? t.readUInt16LE(o) : t.readUInt16BE(o)) : 0);
  const u32 = (o) => (o + 4 <= t.length ? (le ? t.readUInt32LE(o) : t.readUInt32BE(o)) : 0);
  if (u16(2) !== 42) return false;
  const ifd = u32(4);
  if (ifd < 8 || ifd + 2 > t.length) return false;
  const count = u16(ifd);
  for (let i = 0; i < count; i++) {
    const entry = ifd + 2 + i * 12;
    if (entry + 12 > t.length) break;
    if (u16(entry) === 0x8825) return true;
  }
  return false;
};

/** Every marker segment in a JPEG, from SOI to the start of the scan. */
function* jpegSegments(buf) {
  let i = 2;
  while (i + 4 <= buf.length) {
    if (buf[i] !== 0xff) break;
    const marker = buf[i + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2;
      continue;
    }
    if (marker === 0xda || marker === 0xd9) break;
    const len = buf.readUInt16BE(i + 2);
    if (len < 2 || i + 2 + len > buf.length) break;
    yield { marker, at: i, start: i + 4, end: i + 2 + len, next: i + 2 + len };
    i += 2 + len;
  }
}

/** Every chunk in a PNG, after the signature. */
function* pngChunks(buf) {
  let i = 8;
  while (i + 8 <= buf.length) {
    const len = buf.readUInt32BE(i);
    const type = buf.toString("latin1", i + 4, i + 8);
    const next = i + 12 + len;
    if (len > buf.length || next > buf.length) break;
    yield { type, at: i, start: i + 8, end: i + 8 + len, next };
    if (type === "IEND") break;
    i = next;
  }
}

/**
 * The file with its metadata blocks left out. Returns the new buffer and the
 * names of what went, or null when there was nothing to take out.
 */
export const stripped = (buf) => {
  const gone = [];
  if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8) {
    const keep = [buf.subarray(0, 2)];
    let tail = 2;
    for (const seg of jpegSegments(buf)) {
      if (!JPEG_DROP.has(seg.marker)) continue;
      keep.push(buf.subarray(tail, seg.at));
      tail = seg.next;
      const body = buf.subarray(seg.start, seg.end);
      if (seg.marker === 0xed) gone.push("Photoshop/IPTC");
      else if (body.subarray(0, 6).toString("latin1") === "Exif\0\0") gone.push(gpsInTiff(body.subarray(6)) ? "Exif, GPS included" : "Exif");
      else gone.push("XMP");
    }
    if (!gone.length) return null;
    keep.push(buf.subarray(tail));
    return { buf: Buffer.concat(keep), gone, kind: "JPEG" };
  }
  if (buf.subarray(0, 8).toString("latin1") === "\x89PNG\r\n\x1a\n") {
    const drop = new Set(["eXIf", "tEXt", "zTXt", "iTXt"]);
    const keep = [buf.subarray(0, 8)];
    let tail = 8;
    for (const c of pngChunks(buf)) {
      if (!drop.has(c.type)) continue;
      keep.push(buf.subarray(tail, c.at));
      tail = c.next;
      gone.push(c.type === "eXIf" ? (gpsInTiff(buf.subarray(c.start, c.end)) ? "eXIf, GPS included" : "eXIf") : c.type);
    }
    if (!gone.length) return null;
    keep.push(buf.subarray(tail));
    return { buf: Buffer.concat(keep), gone, kind: "PNG" };
  }
  return null;
};

const main = (argv) => {
  const files = argv.slice(2).filter((a) => !a.startsWith("-"));
  if (!files.length) {
    console.log("Take the location out of a photograph:\n\n  node tools/strip-exif.mjs site/images/hero-kitchen.jpg\n  node tools/strip-exif.mjs site/images/*.jpg\n\nJPEG and PNG. The pixels are untouched; only the camera's own notes come out.");
    return 0;
  }
  let bad = 0;
  for (const f of files) {
    let buf;
    try {
      buf = fs.readFileSync(f);
    } catch (e) {
      console.log(`${f}: cannot read it (${e.code || e.message})`);
      bad = 1;
      continue;
    }
    const ext = path.extname(f).toLowerCase();
    if (![".jpg", ".jpeg", ".png"].includes(ext)) {
      console.log(`${f}: not a JPEG or a PNG, left alone`);
      continue;
    }
    const out = stripped(buf);
    if (!out) {
      console.log(`${f}: nothing to take out`);
      continue;
    }
    try {
      fs.writeFileSync(f, out.buf);
    } catch (e) {
      console.log(`${f}: cannot write it (${e.code || e.message})`);
      bad = 1;
      continue;
    }
    console.log(`${f}: removed ${out.gone.join(", ")} (${buf.length - out.buf.length} bytes), pixels unchanged`);
  }
  return bad;
};

if (process.argv[1]?.endsWith("strip-exif.mjs")) process.exit(main(process.argv));
