/**
 * Fixes the loop looking like it rewinds.
 *
 * Nothing was actually reversing — screen two was still fading out at 99–100%
 * while screen one was already fading back in from 0%, so the two crossed and
 * read as the scene running backwards into the connect screen. They no longer
 * overlap: screen two is fully gone before screen one starts to return.
 *
 * The two panels also ran on different clocks (9s and 12s), so they drifted
 * apart and restarted at unrelated moments. Both are 12s now, so they stay in
 * step the way they were designed to.
 */
const fs = require("fs");

const file = "src/index.css";
const raw = fs.readFileSync(file, "utf8");
const crlf = raw.includes("\r\n");
let s = raw.split("\r\n").join("\n");

/* 1. Clean handover at the loop boundary. */
const S1_OLD = `@keyframes acct-screen1 {
  0% { opacity: 0 }
  3%, 50% { opacity: 1 }
  57%, 100% { opacity: 0 }
}`;
const S1_NEW = `@keyframes acct-screen1 {
  /* Holds off until screen two has fully cleared, so the restart never
     cross-dissolves back into the connect screen. */
  0%, 2% { opacity: 0 }
  7%, 50% { opacity: 1 }
  57%, 100% { opacity: 0 }
}`;
if (!s.includes(S1_OLD)) throw new Error("anchor not found: acct-screen1");
s = s.replace(S1_OLD, S1_NEW);

const S2_OLD = `@keyframes acct-screen2 {
  0%, 53% { opacity: 0; transform: translateY(14px) scale(0.97) }
  61%, 94% { opacity: 1; transform: translateY(0) scale(1) }
  99%, 100% { opacity: 0; transform: translateY(-8px) scale(0.98) }
}`;
const S2_NEW = `@keyframes acct-screen2 {
  0%, 53% { opacity: 0; transform: translateY(14px) scale(0.97) }
  61%, 90% { opacity: 1; transform: translateY(0) scale(1) }
  /* Gone by 96%, leaving a beat of empty card before the cycle restarts. */
  96%, 100% { opacity: 0; transform: translateY(-8px) scale(0.98) }
}`;
if (!s.includes(S2_OLD)) throw new Error("anchor not found: acct-screen2");
s = s.replace(S2_OLD, S2_NEW);

/* 2. Same clock for both panels, so they stay in step. */
const CYCLE_OLD = `@keyframes socialscene-cycle {
  0% { opacity: 0 }
  4%, 92% { opacity: 1 }
  99%, 100% { opacity: 0 }
}`;
const CYCLE_NEW = `@keyframes socialscene-cycle {
  0%, 2% { opacity: 0 }
  7%, 90% { opacity: 1 }
  96%, 100% { opacity: 0 }
}`;
if (!s.includes(CYCLE_OLD)) throw new Error("anchor not found: socialscene-cycle");
s = s.replace(CYCLE_OLD, CYCLE_NEW);

const before = (s.match(/9s/g) || []).length;
s = s.replace(/animation-duration: 9s;/g, "animation-duration: 12s;");
s = s.replace(/animation: socialscene-(cycle|pending|progress|fly|burst|shimmer) 9s/g, "animation: socialscene-$1 12s");
s = s.replace(/\.animate-socialscene-(progress|fly|burst|pending)([^\n]*?)9s([^\n]*)/g, ".animate-socialscene-$1$212s$3");
const after = (s.match(/9s/g) || []).length;

fs.writeFileSync(file, crlf ? s.split("\n").join("\r\n") : s);
console.log(`index.css: clean loop seam; publisher 9s -> 12s (${before - after} declaration(s))`);
