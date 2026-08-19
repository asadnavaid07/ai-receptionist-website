/**
 * Moves the accounts panel onto its own 16s looping clock.
 *
 * On the shared 7s one-shot timeline the handover began at 3.8s while the last
 * tile's tick did not land until ~5.1s — screen one was cut off before it
 * finished. It now has its own keyframes with room to complete and hold, and
 * the whole thing repeats instead of settling.
 */
const fs = require("fs");
const path = require("path");

/* ------------------------------------------------------------------ CSS -- */
{
  const file = "src/index.css";
  const raw = fs.readFileSync(file, "utf8");
  const crlf = raw.includes("\r\n");
  let s = raw.split("\r\n").join("\n");

  if (s.includes("@keyframes acct-hub")) {
    console.log("index.css: accounts clock already present");
  } else {
    const block = fs
      .readFileSync(path.join("scripts", "snippets", "acct-scene.css.txt"), "utf8")
      .split("\r\n")
      .join("\n")
      .replace(/\s+$/, "");

    const anchor = ".animate-socialscene-roll {";
    const idx = s.indexOf(anchor);
    if (idx === -1) throw new Error("anchor not found: roll binding");
    s = s.slice(0, idx) + block + "\n\n" + s.slice(idx);

    // Loops and reveals both stop; the panel rests on its finished screen.
    const rm = "  .animate-socialscene-roll { animation: none !important }";
    if (!s.includes(rm)) throw new Error("anchor not found: reduced-motion roll rule");
    s = s.replace(
      rm,
      rm +
        "\n  /* The loop stops on screen two, which is the panel's conclusion. */\n" +
        "  .acct-hub,\n  .acct-draw,\n  .acct-tile,\n  .acct-burst,\n  .acct-screen1 { animation: none !important; opacity: 0 }\n" +
        "  .acct-tick,\n  .acct-screen2,\n  .acct-item { animation: none !important; opacity: 1; transform: none }",
    );

    fs.writeFileSync(file, crlf ? s.split("\n").join("\r\n") : s);
    console.log("index.css: accounts clock added");
  }
}

/* ---------------------------------------------------------------- Scene -- */
{
  const file = "src/components/HeroVisuals.tsx";
  const raw = fs.readFileSync(file, "utf8");
  const crlf = raw.includes("\r\n");
  let s = raw.split("\r\n").join("\n");

  const start = s.indexOf("/* The accounts side of the same job");
  const end = s.indexOf("export function SocialAutopostVisual() {");
  if (start === -1 || end === -1 || end < start) throw new Error("connected scene not found");

  let body = s.slice(start, end);

  if (body.includes("acct-screen1")) {
    console.log("HeroVisuals.tsx: accounts panel already on its own clock");
  } else {
    /* The panel's classes swap one for one; only this scene uses them. */
    const swaps = [
      ["animate-socialscene-unlink", "acct-screen1"],
      ["animate-socialscene-stage2", "acct-screen2"],
      ["animate-socialscene-clip", "acct-hub"],
      ["animate-socialscene-draw", "acct-draw"],
      ["animate-socialscene-tile", "acct-tile"],
      ["animate-socialscene-tick", "acct-tick"],
      ["animate-socialscene-burst", "acct-burst"],
      ["animate-socialscene-auto", "acct-item"],
    ];
    for (const [from, to] of swaps) {
      const n = body.split(from).length - 1;
      body = body.split(from).join(to);
      console.log(`  ${from} -> ${to} (${n})`);
    }

    s = s.slice(0, start) + body + s.slice(end);
    fs.writeFileSync(file, crlf ? s.split("\n").join("\r\n") : s);
    console.log("HeroVisuals.tsx: accounts panel moved to acct-* classes");
  }
}

console.log("done");
