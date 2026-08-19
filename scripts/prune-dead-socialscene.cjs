/**
 * Removes socialscene rules that lost their last user when the accounts panel
 * moved onto its own acct-* clock: unlink, stage2, auto and feed. Verified to
 * have zero references under src/ before deleting.
 */
const fs = require("fs");

const file = "src/index.css";
const raw = fs.readFileSync(file, "utf8");
const crlf = raw.includes("\r\n");
let s = raw.split("\r\n").join("\n");

const DEAD = ["socialscene-unlink", "socialscene-stage2", "socialscene-auto", "socialscene-feed"];

let removed = 0;

for (const name of DEAD) {
  // The @keyframes block.
  const kfStart = s.indexOf(`@keyframes ${name} {`);
  if (kfStart !== -1) {
    const kfEnd = s.indexOf("\n}", kfStart) + 2;
    s = s.slice(0, kfStart) + s.slice(kfEnd);
    removed++;
  }

  // The binding block.
  const bindStart = s.indexOf(`.animate-${name} {`);
  if (bindStart !== -1) {
    const bindEnd = s.indexOf("\n}", bindStart) + 2;
    s = s.slice(0, bindStart) + s.slice(bindEnd);
    removed++;
  }

  // Any single-line binding.
  s = s.replace(new RegExp(`^\\.animate-${name} \\{[^\\n]*\\}\\n`, "m"), "");

  // Entries in the reduced-motion lists.
  s = s.replace(new RegExp(`^  \\.animate-${name},\\n`, "gm"), "");
}

// Tidy the blank runs the removals leave behind.
s = s.replace(/\n{4,}/g, "\n\n\n");

fs.writeFileSync(file, crlf ? s.split("\n").join("\r\n") : s);
console.log(`index.css: removed ${removed} dead socialscene block(s)`);
