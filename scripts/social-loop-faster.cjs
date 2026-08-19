/**
 * Both social panels now loop, and both run quicker.
 *
 *   - publisher: was a 7s one-shot that settled; now a 9s loop. Its elements
 *     all hold to 100%, so the loop boundary would be a hard cut — a wrapper
 *     fade on the same clock covers the seam.
 *   - accounts: 16s -> 12s, same story, just tighter.
 *
 * The other tabs keep their one-shot behaviour; only the social scenes change.
 */
const fs = require("fs");

const file = "src/index.css";
const raw = fs.readFileSync(file, "utf8");
const crlf = raw.includes("\r\n");
let s = raw.split("\r\n").join("\n");

/* 1. Publisher: loop it, and speed it up. */
const BLOCK_OLD = `.animate-socialscene-clip,
.animate-socialscene-caption,
.animate-socialscene-row,
.animate-socialscene-bar,
.animate-socialscene-tick,
.animate-socialscene-done,
.animate-socialscene-badge {
  opacity: 0;
  animation-duration: 7s;
  animation-timing-function: ease-in-out;
  animation-iteration-count: 1;
  animation-fill-mode: both;
}`;

const BLOCK_NEW = `.animate-socialscene-clip,
.animate-socialscene-caption,
.animate-socialscene-row,
.animate-socialscene-bar,
.animate-socialscene-tick,
.animate-socialscene-done,
.animate-socialscene-badge {
  opacity: 0;
  animation-duration: 9s;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  animation-fill-mode: both;
}`;

if (s.includes(BLOCK_NEW)) {
  console.log("publisher already looping");
} else {
  if (!s.includes(BLOCK_OLD)) throw new Error("anchor not found: publisher timing block");
  s = s.replace(BLOCK_OLD, BLOCK_NEW);
  console.log("publisher: 7s one-shot -> 9s loop");
}

/* The rest of the publisher's animations share that clock. */
for (const name of ["progress", "fly", "burst", "pending"]) {
  s = s.replace(
    new RegExp(`(@keyframes socialscene-${name}[\\s\\S]*?)animation: socialscene-${name} 7s`, "m"),
    `$1animation: socialscene-${name} 9s`,
  );
}
s = s.replace(
  /\.animate-socialscene-(progress|fly|burst|pending)([^\n]*?)7s([^\n]*)/g,
  ".animate-socialscene-$1$29s$3",
);
// The grouped one-shot block for progress/fly/burst.
s = s.replace(
  `  opacity: 0;
  animation-duration: 7s;
  animation-timing-function: ease-in-out;
  animation-iteration-count: 1;
  animation-fill-mode: both;
}
.animate-socialscene-progress`,
  `  opacity: 0;
  animation-duration: 9s;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  animation-fill-mode: both;
}
.animate-socialscene-progress`,
);
s = s.replace(
  /animation: socialscene-pending 7s ease-in-out 1 both;/,
  "animation: socialscene-pending 9s ease-in-out infinite both;",
);

/* 2. A wrapper fade so the loop boundary is not a hard cut. */
if (!s.includes(".socialscene-cycle")) {
  const CYCLE = `
/* The publisher's elements all hold their finished state to 100%, so at the
   loop boundary they would jump back to hidden together. This fades the card
   out just before the restart and back in after it, on the same clock, so the
   seam reads as the scene starting over rather than a glitch. */
@keyframes socialscene-cycle {
  0% { opacity: 0 }
  4%, 92% { opacity: 1 }
  99%, 100% { opacity: 0 }
}
.socialscene-cycle {
  animation: socialscene-cycle 9s ease-in-out infinite both;
}
`;
  const anchor = ".animate-socialscene-clip { animation-name: socialscene-clip;";
  const idx = s.indexOf(anchor);
  if (idx === -1) throw new Error("anchor not found: clip binding");
  const lineEnd = s.indexOf("\n", idx) + 1;
  s = s.slice(0, lineEnd) + CYCLE + s.slice(lineEnd);
  console.log("publisher: added the cycle fade");
}

/* 3. Accounts panel: same story, quicker. */
const before = (s.match(/16s/g) || []).length;
s = s.replace(/(@keyframes acct-[\s\S]*?)$/, (tail) => tail);
s = s.replace(/animation-duration: 16s;/g, "animation-duration: 12s;");
s = s.replace(/animation: acct-draw 16s/g, "animation: acct-draw 12s");
const after = (s.match(/16s/g) || []).length;
console.log(`accounts: 16s -> 12s (${before - after} declaration(s))`);

fs.writeFileSync(file, crlf ? s.split("\n").join("\r\n") : s);
console.log("done");
