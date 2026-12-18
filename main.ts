// Fastest Bulk IBAN Checksum Validator (Node) — make.fun entry.
// Reads /input/<id>.in, writes /output/<id>.out, one answer per input line.
// Per line: strip spaces, uppercase; valid iff 15..34 chars,
// /^[A-Z]{2}\d{2}[A-Z0-9]+$/ and rearranged value = 1 (mod 97).
// Byte-level single pass, no regex, no string building per line.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const codes = new Uint8Array(64); // cleaned char codes of current line (first 64)

function solve(buf) {
  const out = [];
  const n = buf.length;
  let i = 0;
  while (i < n) {
    // one line: collect non-space bytes, uppercasing a-z
    let len = 0; // total cleaned length
    let bad = false; // any byte outside [A-Za-z0-9 ]
    while (i < n) {
      const b = buf[i++];
      if (b === 10) break; // LF ends line
      if (b === 32) continue; // strip spaces
      let c = b;
      if (c >= 97 && c <= 122) c -= 32;
      else if (!((c >= 65 && c <= 90) || (c >= 48 && c <= 57))) bad = true;
      if (len < 64) codes[len] = c;
      len++;
    }
    const c0 = len > 0 ? codes[0] : 0;
    const c1 = len > 1 ? codes[1] : 0;
    const ccOk = c0 >= 65 && c0 <= 90 && c1 >= 65 && c1 <= 90;
    let valid = false;
    if (ccOk && !bad && len >= 15 && len <= 34) {
      const c2 = codes[2], c3 = codes[3];
      if (c2 >= 48 && c2 <= 57 && c3 >= 48 && c3 <= 57) {
        // mod-97 over chars[4..] then chars[0..4]
        let rem = 0;
        for (let k = 4; k < len; k++) {
          const c = codes[k];
          rem = c <= 57 ? (rem * 10 + c - 48) % 97 : (rem * 100 + c - 55) % 97;
        }
        for (let k = 0; k < 4; k++) {
          const c = codes[k];
          rem = c <= 57 ? (rem * 10 + c - 48) % 97 : (rem * 100 + c - 55) % 97;
        }
        valid = rem === 1;
      }
    }
    out.push(ccOk
      ? String.fromCharCode(c0, c1) + (valid ? ' VALID\n' : ' INVALID\n')
      : 'XX INVALID\n');
  }
  return out.join('');
}

let files = null;
try { files = readdirSync('/input').filter(f => f.endsWith('.in')); } catch { files = null; }
if (files && files.length) {
  mkdirSync('/output', { recursive: true });
  for (const f of files) {
    writeFileSync('/output/' + f.slice(0, -3) + '.out', solve(readFileSync('/input/' + f)));
  }
} else {
  // local sample check: stdin -> stdout
  process.stdout.write(solve(readFileSync(0)));
}
