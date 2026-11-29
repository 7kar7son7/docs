import fs from "node:fs";
import path from "node:path";

const root = path.resolve("src");
const bad = /[—–]/g;
const hits = [];

function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p);
    else if (/\.(tsx?|jsx?|css|md|mjs)$/.test(name)) {
      const text = fs.readFileSync(p, "utf8");
      for (const [i, line] of text.split(/\r?\n/).entries()) {
        if (bad.test(line)) hits.push(`${path.relative(process.cwd(), p)}:${i + 1}: ${line.trim()}`);
      }
    }
  }
}

walk(root);
if (hits.length) {
  console.error("Long dashes found (use commas, colons or periods instead):");
  for (const h of hits) console.error(h);
  process.exit(1);
}
console.log("No long dashes found.");
