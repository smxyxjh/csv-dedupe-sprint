// Fastest CSV dedupe: keep the header once, drop exact duplicate rows,
// preserve first-occurrence order, compare whole lines verbatim.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/input")) {
  if (!name.endsWith(".in")) continue;
  const raw = readFileSync(`/input/${name}`, "utf8");
  const lines = raw.split("\n");
  if (lines.length && lines[lines.length - 1] === "") lines.pop();
  const target = `/output/${name.slice(0, -3)}.out`;
  if (!lines.length) {
    writeFileSync(target, "");
    continue;
  }
  const seen = new Set();
  // Header is emitted once and never treated as a data row.
  const keptRows = [lines[0]];
  for (let i = 1; i < lines.length; i++) {
    const row = lines[i];
    if (seen.has(row)) continue;
    seen.add(row);
    keptRows.push(row);
  }
  writeFileSync(target, keptRows.join("\n") + "\n");
}
