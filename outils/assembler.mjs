// Assemble les scripts de la page (éditeur, TypeScript, React) dans docs/vendor.
import fs from "fs";
import * as esbuild from "esbuild";
import {LIBS, TYPES} from "./ts-noyau.mjs";
const fichiers = {};
for (const f of fs.readdirSync("node_modules/typescript/lib")) if (/^lib\.(es5|es20(1\d|2[012])|dom|dom\.iterable|decorators).*\.d\.ts$/.test(f) && !/full/.test(f))
  fichiers[f] = fs.readFileSync("node_modules/typescript/lib/" + f, "utf8");
for (const f of [...LIBS, ...TYPES]) {
  const c = f.startsWith("lib.") ? "node_modules/typescript/lib/" + f : "node_modules/" + f;
  if (fs.existsSync(c)) fichiers[f] = fs.readFileSync(c, "utf8");
}
const libs = {name: "libs", setup(b) {
  b.onResolve({filter: /^libs$/}, () => ({path: "libs", namespace: "libs"}));
  b.onLoad({filter: /.*/, namespace: "libs"}, () => ({contents: JSON.stringify(fichiers), loader: "json"}));
}};
const commun = {bundle: true, minify: true, format: "iife", logLevel: "warning"};
await esbuild.build({...commun, entryPoints: ["outils/editeur.js"], outfile: "docs/vendor/editeur.js"});
await esbuild.build({...commun, entryPoints: ["outils/ts-worker.js"], outfile: "docs/vendor/ts.worker.js", plugins: [libs], platform: "browser",
  external: ["fs", "path", "os", "inspector", "perf_hooks", "source-map-support"]});
await esbuild.build({...commun, entryPoints: ["outils/react-page.js"], outfile: "docs/vendor/react.js",
  define: {"process.env.NODE_ENV": '"production"'}});
