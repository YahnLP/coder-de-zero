// Le code du cours doit respecter la charte qu'il enseigne : node outils/relecture.mjs
import {createRequire} from "node:module";
import {readFileSync, readdirSync, statSync} from "node:fs";
import {join, extname} from "node:path";

const relecture = createRequire(import.meta.url)("../docs/xtra/relecture.js");
const fichiers = (d) => readdirSync(d).flatMap((n) => {
  const f = join(d, n);
  return statSync(f).isDirectory() ? fichiers(f) : [f];
});
let total = 0, ecarts = 0;
function juger(nom, code, langage) {
  total++;
  for (const c of relecture(code, langage)) {
    ecarts++;
    console.log(`${nom}:${c.ligne}: ${c.texte}`);
  }
}
for (const f of [...fichiers("corriges"), ...fichiers("exercices")]) {
  const l = extname(f).slice(1);
  if (["py", "js", "ts"].includes(l)) juger(f, readFileSync(f, "utf8"), l);
}
const LANGAGES = {python: "py", javascript: "js", js: "js", typescript: "ts", ts: "ts"};
for (const f of fichiers("docs").filter((f) => f.endsWith(".md"))) {
  const blocs = readFileSync(f, "utf8").matchAll(/^( *)```(\w+)\n([\s\S]*?)^\1```/gm);
  let i = 0;
  for (const [, marge, nom, code] of blocs) {
    i++;
    if (LANGAGES[nom]) juger(`${f} (bloc ${i})`, code.replace(new RegExp("^" + marge, "gm"), ""), LANGAGES[nom]);
  }
}
console.log(`${total} programmes relus, ${ecarts} écarts à la charte`);
process.exit(ecarts ? 1 : 0);
