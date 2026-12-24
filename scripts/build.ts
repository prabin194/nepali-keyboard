import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { transform } from "esbuild";
import { build, type Options } from "tsup";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(root);

await rm("dist", { recursive: true, force: true });

const common: Options = {
  format: ["cjs", "esm", "iife"],
  dts: true,
  splitting: false,
  clean: false,
  target: "es2022",
  globalName: "NepaliKeyboard",
};

await build({
  ...common,
  entry: ["src/index.ts"],
  outDir: "dist",
});

await build({
  ...common,
  entry: ["src/react/index.ts"],
  outDir: "dist/react",
});

const docsScripts = [
  ["docs/site.ts", "docs/site.js"],
  ["docs/docs.ts", "docs/docs.js"],
];
for (const [sourcePath, targetPath] of docsScripts) {
  const source = await readFile(sourcePath, "utf8");
  const result = await transform(source, {
    loader: "ts",
    format: "iife",
    target: "es2020",
    legalComments: "none",
  });
  await writeFile(targetPath, result.code);
}

await import("./sync-docs.ts");
