/**
 * The conversations no longer stop at one answer.
 *
 * Each inbox's thread is rendered twice and travels exactly half its height on
 * a loop, so it reads as an ongoing conversation rather than a single exchange
 * frozen mid-frame. Every box rolls at its own speed so the four do not move
 * in lockstep.
 */
const fs = require("fs");
const path = require("path");

/* ------------------------------------------------------------------ CSS -- */

{
  const file = "src/index.css";
  const raw = fs.readFileSync(file, "utf8");
  const crlf = raw.includes("\r\n");
  let s = raw.split("\r\n").join("\n");

  if (s.includes("animate-socialscene-roll")) {
    console.log("index.css: rolling thread styles already present");
  } else {
    const CSS = `
/* Ambient. The thread inside an inbox, travelling forever. The column is
   rendered twice and moves exactly half its height, so the loop has no seam.
   Reuses viz-thread-scroll; only the duration differs, per box. */
.animate-socialscene-roll {
  animation: viz-thread-scroll var(--roll, 16s) linear infinite;
}

/* Softens both ends of the travel so messages fade rather than clip. */
.socialscene-thread {
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 18%, #000 82%, transparent);
  mask-image: linear-gradient(to bottom, transparent, #000 18%, #000 82%, transparent);
}
`;
    const anchor = ".animate-socialscene-stage2 {";
    const idx = s.indexOf(anchor);
    if (idx === -1) throw new Error("anchor not found: stage2 binding");
    const end = s.indexOf("}", idx) + 1;
    s = s.slice(0, end) + "\n" + CSS.trim() + "\n" + s.slice(end);

    // Ambient travel means nothing frozen, so it stops under reduced motion.
    const hiddenAnchor = "  .animate-socialscene-unlink,\n";
    if (!s.includes(hiddenAnchor)) throw new Error("anchor not found: reduced-motion hidden list");
    s = s.replace(
      hiddenAnchor,
      hiddenAnchor.replace("\n", "\n") /* keep */,
    );
    // The roll should simply stop, not hide the messages it carries.
    s = s.replace(
      "@media (prefers-reduced-motion: reduce) {\n  /* Drawn strokes settle complete rather than unstroked. */",
      "@media (prefers-reduced-motion: reduce) {\n  /* The thread stops where it is rather than vanishing with its messages. */\n  .animate-socialscene-roll { animation: none !important }\n\n  /* Drawn strokes settle complete rather than unstroked. */",
    );

    fs.writeFileSync(file, crlf ? s.split("\n").join("\r\n") : s);
    console.log("index.css: rolling thread styles added");
  }
}

/* ---------------------------------------------------------------- Scene -- */

{
  const file = "src/components/HeroVisuals.tsx";
  const raw = fs.readFileSync(file, "utf8");
  const crlf = raw.includes("\r\n");
  let s = raw.split("\r\n").join("\n");

  const readSnippet = (name) =>
    fs.readFileSync(path.join("scripts", "snippets", name), "utf8").split("\r\n").join("\n").replace(/\s+$/, "");

  if (s.includes("socialscene-thread")) {
    console.log("HeroVisuals.tsx: rolling threads already in place");
  } else {
    const dataStart = s.indexOf("  /* Screen two:");
    const dataEnd = s.indexOf("  return (", dataStart);
    if (dataStart === -1 || dataEnd === -1) throw new Error("anchor not found: inbox data");
    s = s.slice(0, dataStart) + readSnippet("social-inboxes-data.ts.txt") + "\n\n" + s.slice(dataEnd);

    const paneStart = s.indexOf("          {/* ── Screen two: all four inboxes");
    const paneEnd = s.indexOf('        </div>\n      </div>\n\n      <div className="animate-socialscene-badge');
    if (paneStart === -1 || paneEnd === -1) throw new Error("anchor not found: screen-two panel");
    s = s.slice(0, paneStart) + readSnippet("social-inboxes.jsx.txt") + "\n" + s.slice(paneEnd);

    fs.writeFileSync(file, crlf ? s.split("\n").join("\r\n") : s);
    console.log("HeroVisuals.tsx: threads now roll continuously");
  }
}

console.log("done");
