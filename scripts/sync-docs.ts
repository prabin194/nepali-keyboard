import { readFile, writeFile } from "node:fs/promises";
import { transform } from "esbuild";

const sourceUrl = new URL("../dist/index.global.js", import.meta.url);
const targetUrl = new URL("../docs/nepali-keyboard.min.js", import.meta.url);
const docsUrls = [
  "../docs/index.html",
  "../docs/docs.html",
  "../docs/changelog.html",
].map((file) => new URL(file, import.meta.url));
const packageUrl = new URL("../package.json", import.meta.url);

const source = await readFile(sourceUrl, "utf8");
const result = await transform(source, {
  minify: true,
  legalComments: "none",
  target: "es2020",
});

await writeFile(targetUrl, `${result.code}\n`);

const { version } = JSON.parse(await readFile(packageUrl, "utf8"));
const versionPatterns = [
  /(<span class="version-tag">)v[^<]*(<\/span>)/,
  /(<p class="docs-crumb"><span>Docs<\/span> \/ )v[^<]*(<\/p>)/,
  /(<span>nepali-keyboard )v[^<]*(<\/span>)/,
];
for (const docsUrl of docsUrls) {
  const docs = await readFile(docsUrl, "utf8");
  let nextDocs = docs;
  for (const pattern of versionPatterns) {
    nextDocs = nextDocs.replace(pattern, `$1v${version}$2`);
  }
  if (nextDocs !== docs) await writeFile(docsUrl, nextDocs);
}

console.log(`Synced docs/nepali-keyboard.min.js and docs version v${version}`);
