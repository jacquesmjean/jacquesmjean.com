// After `next build` (static export), stamp the right <html lang> on every
// localized page. The shared root layout renders lang="en" for all routes.
import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";
const LOCALES = ["fr", "ht", "es", "pt"];

async function* htmlFiles(dir) {
  for (const name of await readdir(dir)) {
    const p = join(dir, name);
    const s = await stat(p);
    if (s.isDirectory()) yield* htmlFiles(p);
    else if (name.endsWith(".html")) yield p;
  }
}

let changed = 0;
for (const locale of LOCALES) {
  const dir = join(OUT, locale);
  try { await stat(dir); } catch { continue; }
  for await (const file of htmlFiles(dir)) {
    const html = await readFile(file, "utf8");
    const next = html.replace(/<html lang="en"/, `<html lang="${locale}"`);
    if (next !== html) { await writeFile(file, next); changed++; }
  }
}
console.log(`set-html-lang: updated ${changed} pages`);
