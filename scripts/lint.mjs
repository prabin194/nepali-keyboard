import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const roots = ["src", "scripts", "test"];
const extensions = new Set([".ts", ".mjs", ".js"]);

const files = [];
async function collect(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await collect(full);
    else if (extensions.has(path.extname(entry.name))) files.push(full);
  }
}

for (const dir of roots) await collect(path.join(root, dir));

const DEBUGGER_PATTERN = new RegExp("\\bdebug" + "ger\\b");
const problems = [];
for (const file of files) {
  const relative = path.relative(root, file);
  const text = await readFile(file, "utf8");
  const lines = text.split(/\r?\n/);
  if (text.includes("\r"))
    problems.push(`${relative}: contains CRLF line endings`);
  if (text.length > 0 && !text.endsWith("\n"))
    problems.push(`${relative}: missing final newline`);
  lines.forEach((line, index) => {
    const lineNumber = index + 1;
    if (/\t/.test(line))
      problems.push(`${relative}:${lineNumber}: tab character`);
    if (/[ \t]+$/.test(line))
      problems.push(`${relative}:${lineNumber}: trailing whitespace`);
    if (DEBUGGER_PATTERN.test(line))
      problems.push(`${relative}:${lineNumber}: debug statement`);
    if (
      relative.startsWith("src/") &&
      /@ts-ignore|@ts-expect-error/.test(line)
    ) {
      problems.push(
        `${relative}:${lineNumber}: TypeScript suppression comment`,
      );
    }
    if (
      relative.startsWith("src/") &&
      !relative.startsWith("src/events/") &&
      /\bconsole\.log\s*\(/.test(line)
    ) {
      problems.push(`${relative}:${lineNumber}: console.log in source`);
    }
  });
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
const checked = files.length;
console.log(`Lint checks passed (${checked} files)`);
