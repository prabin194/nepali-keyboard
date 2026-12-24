import { rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { build } from "tsup";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(root);

await rm("dist", { recursive: true, force: true });

const common = {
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

await import("./sync-docs.mjs");
