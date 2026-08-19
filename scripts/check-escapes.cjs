/* Locates backslash-escaped template syntax left behind by a generator. */
const fs = require("fs");
const lines = fs.readFileSync("src/components/HeroVisuals.tsx", "utf8").split("\n");

const BACKTICK = "\\" + "`";
const DOLLAR = "\\" + "${";

lines.forEach((line, i) => {
  if (line.includes(BACKTICK) || line.includes(DOLLAR)) {
    console.log(`${i + 1}: ${line.trim().slice(0, 120)}`);
  }
});
