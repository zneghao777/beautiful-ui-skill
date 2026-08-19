#!/usr/bin/env node

import { access, copyFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const skillRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(
  await readFile(path.join(skillRoot, "assets/component-manifest.json"), "utf8"),
);
const bySlug = new Map(manifest.components.map((component) => [component.slug, component]));

const args = process.argv.slice(2);
const selected = [];
let target = process.cwd();
let force = false;
let all = false;
let list = false;

for (let index = 0; index < args.length; index += 1) {
  const arg = args[index];
  if (arg === "--component" || arg === "-c") selected.push(args[++index]);
  else if (arg === "--target" || arg === "-t") target = path.resolve(args[++index]);
  else if (arg === "--all") all = true;
  else if (arg === "--force") force = true;
  else if (arg === "--list") list = true;
  else if (arg === "--help" || arg === "-h") {
    console.log(`Usage:
  install-component.mjs --list
  install-component.mjs --target <repo> --component <slug> [--component <slug>]
  install-component.mjs --target <repo> --all [--force]

The script copies source, compatibility primitives, exact upstream CSS, and the MIT license.
It reports package dependencies but does not install packages or edit package.json.`);
    process.exit(0);
  } else {
    throw new Error(`Unknown argument: ${arg}`);
  }
}

if (list) {
  for (const component of manifest.components) {
    console.log(`${component.slug.padEnd(22)} ${component.description}`);
  }
  process.exit(0);
}

const requested = all ? manifest.components : selected.map((slug) => {
  const component = bySlug.get(slug);
  if (!component) throw new Error(`Unknown component "${slug}". Run with --list.`);
  return component;
});
if (!requested.length) throw new Error("Choose at least one --component or pass --all");

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

if (!(await exists(target))) throw new Error(`Target does not exist: ${target}`);
const sourceRoot = (await exists(path.join(target, "src"))) ? path.join(target, "src") : target;
const files = [];

for (const component of requested) {
  files.push({
    from: path.join(skillRoot, "assets/components", component.file),
    to: path.join(sourceRoot, "components/beautiful-ui", component.file),
  });
}

for (const file of ["Button.tsx", "Shimmer.tsx", "StreamText.tsx"]) {
  files.push({
    from: path.join(skillRoot, "assets/atoms", file),
    to: path.join(sourceRoot, "components/atoms", file),
  });
}
files.push({
  from: path.join(skillRoot, "assets/primitives/GlideMenu.tsx"),
  to: path.join(sourceRoot, "components/primitives/GlideMenu.tsx"),
});
for (const file of ["upstream-base.css", "upstream-components.css"]) {
  files.push({
    from: path.join(skillRoot, "assets/styles", file),
    to: path.join(sourceRoot, "styles/beautiful-ui", file),
  });
}
files.push({
  from: path.join(skillRoot, "assets/LICENSE"),
  to: path.join(target, "THIRD_PARTY_LICENSES/beautiful-ui-MIT.txt"),
});

const uniqueFiles = [...new Map(files.map((file) => [file.to, file])).values()];
const collisions = [];
const unchanged = new Set();
for (const file of uniqueFiles) {
  if (!(await exists(file.to))) continue;
  const [source, destination] = await Promise.all([readFile(file.from), readFile(file.to)]);
  if (source.equals(destination)) unchanged.add(file.to);
  else collisions.push(file.to);
}
if (collisions.length && !force) {
  throw new Error(`Refusing to overwrite existing files:\n${collisions.join("\n")}\nPass --force only after reviewing them.`);
}

for (const file of uniqueFiles) {
  if (unchanged.has(file.to)) {
    console.log(`${path.relative(target, file.to)} (unchanged)`);
    continue;
  }
  await mkdir(path.dirname(file.to), { recursive: true });
  await copyFile(file.from, file.to);
  console.log(path.relative(target, file.to));
}

const dependencies = [...new Set(requested.flatMap((component) => component.dependencies))].sort();
console.log("\nRequired follow-up:");
console.log(`- Import both CSS files from ${path.relative(target, path.join(sourceRoot, "styles/beautiful-ui"))} in the app global entry.`);
console.log("- Confirm the @ alias resolves to the selected source root, or rewrite the three local import paths.");
console.log(dependencies.length
  ? `- Install package dependencies: ${dependencies.join(" ")}`
  : "- No additional package dependencies beyond React/React DOM.");
