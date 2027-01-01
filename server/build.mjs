// Builds the payment server into server/dist, ready to deploy to Netlify.
// Paid lessons come from a private file: PAID_LESSONS=/path/lessons.json
import { build } from "esbuild";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const dist = new URL("dist/", import.meta.url).pathname;
const lessons = process.env.PAID_LESSONS && resolve(process.env.PAID_LESSONS);

await rm(dist, { recursive: true, force: true });
await mkdir(`${dist}public`, { recursive: true });
await build({
  entryPoints: [new URL("netlify.ts", import.meta.url).pathname],
  outfile: `${dist}netlify/functions/api.mjs`,
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node22",
  banner: { js: 'import { createRequire } from "node:module"; const require = createRequire(import.meta.url);' },
  plugins: [
    {
      name: "paid-lessons",
      setup(build) {
        build.onResolve({ filter: /^paid-lessons$/ }, () =>
          lessons ? { path: lessons } : { path: "none", namespace: "none" },
        );
        build.onLoad({ filter: /.*/, namespace: "none" }, () => ({ contents: "{}", loader: "json" }));
      },
    },
  ],
});
await writeFile(`${dist}public/index.html`, '<!doctype html><meta name="robots" content="noindex"><title>AI хичээл API</title>');
await writeFile(`${dist}netlify.toml`, '[build]\n  publish = "public"\n  command = ""\n\n[functions]\n  directory = "netlify/functions"\n');
console.log(lessons ? `Paid lessons from ${lessons}` : "No paid lessons: nothing is for sale");
