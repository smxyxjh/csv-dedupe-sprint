import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir: string = "/input";
const outputDir: string = "/output";

function dedupe(content: string): string {
  if (content === "") return "";
  const lines: string[] = content.split(/\r?\n/);
  // Drop trailing empty element caused by final newline
  if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
  if (lines.length === 0) return "";
  const header: string = lines[0];
  const seen: Set<string> = new Set<string>([header]);
  const kept: string[] = [header];
  for (const line of lines.slice(1)) {
    if (!seen.has(line)) {
      seen.add(line);
      kept.push(line);
    }
  }
  return kept.join("\n") + "\n";
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  if (!existsSync(inputDir)) return;
  const files: string[] = readdirSync(inputDir).filter((f: string) => f.endsWith(".in")).sort();
  for (const file of files) {
    const name: string = file.slice(0, -3);
    const content: string = readFileSync(join(inputDir, file), "utf-8");
    writeFileSync(join(outputDir, `${name}.out`), dedupe(content), "utf-8");
  }
}

main();
