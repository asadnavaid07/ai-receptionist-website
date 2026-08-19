/**
 * Repairs the SocialConnectedVisual block, where the generator emitted
 * backslash-escaped template syntax (\` and \${) into real code. Scoped to that
 * one function so no legitimate escape elsewhere in the file is touched.
 */
const fs = require("fs");

const file = "src/components/HeroVisuals.tsx";
const raw = fs.readFileSync(file, "utf8");
const crlf = raw.includes("\r\n");
let s = raw.split("\r\n").join("\n");

const start = s.indexOf("/* The accounts side of the same job");
const end = s.indexOf("export function SocialAutopostVisual() {");
if (start === -1 || end === -1 || end < start) throw new Error("connected scene not found");

const head = s.slice(0, start);
let body = s.slice(start, end);
const tail = s.slice(end);

const BACKTICK = "\\" + "`";
const DOLLAR = "\\" + "${";
const before = (body.split(BACKTICK).length - 1) + (body.split(DOLLAR).length - 1);

body = body.split(BACKTICK).join("`").split(DOLLAR).join("${");

const after = (body.split(BACKTICK).length - 1) + (body.split(DOLLAR).length - 1);

s = head + body + tail;
fs.writeFileSync(file, crlf ? s.split("\n").join("\r\n") : s);
console.log(`repaired ${before - after} escaped sequences in SocialConnectedVisual`);
