// Compile un programme C avec Clang (en WebAssembly) puis l'exécute, sans rien envoyer à un serveur.
// Utilisé par la page (c.worker.js) et par outils/essai.mjs.
const OPTIONS = ["clang", "-std=c11", "-Wall", "-O0", "-fno-color-diagnostics",
  // Arrêter net sur les erreurs de mémoire que WebAssembly laisserait passer
  "-fsanitize=null,bounds,integer-divide-by-zero", "-fsanitize-trap=all"];
const LIMITE_SORTIE = 100000;

const TRADUCTIONS = [
  [/expected ';'.*/, "il manque un point-virgule « ; »"],
  [/use of undeclared identifier '(.+?)'.*/, "« $1 » n'est pas déclaré : vérifie l'orthographe et le type"],
  [/call to undeclared (?:library )?function '(.+?)'.*/, "la fonction « $1 » est inconnue : manque-t-il un #include ?"],
  [/expected '\}'/, "il manque une accolade fermante « } »"],
  [/expected '\)'/, "il manque une parenthèse fermante « ) »"],
  [/expected expression/, "il manque une valeur ou un calcul à cet endroit"],
  [/format specifies type .*/, "le format (%d, %s…) ne correspond pas à la variable : as-tu oublié « & » dans scanf ?"],
  [/unused variable '(.+?)'/, "la variable « $1 » n'est jamais utilisée"],
  [/variable '(.+?)' is uninitialized.*/, "la variable « $1 » est lue avant d'avoir reçu une valeur"],
  [/non-void function does not return a value.*/, "cette fonction doit renvoyer une valeur avec return"],
  [/array index .* is (?:past the end|before the beginning).*/, "indice en dehors du tableau"]
];

function traduire(message) {
  message = message.replace(/ \[-W[^\]]*\]$/, "");
  for (const [motif, texte] of TRADUCTIONS) if (motif.test(message)) return message.match(motif)[0].replace(motif, texte);
  return message;
}

// Les messages de Clang qui concernent le fichier de l'apprenant
function diagnostics(journal) {
  return [...journal.matchAll(/^main\.c:(\d+):\d+: (fatal error|error|warning): (.*)$/gm)]
    .map(m => ({ligne: Number(m[1]), grave: m[2] !== "warning", texte: traduire(m[3])}));
}

export async function compiler(runClang, source, suivi) {
  let journal = "";
  const lire = new TextDecoder();
  const stderr = octets => { if (octets) journal += lire.decode(octets, {stream: true}); };
  try {
    const fichiers = await runClang([...OPTIONS, "main.c", "-o", "a.wasm"], {"main.c": source},
      {stderr, stdout: stderr, fetchProgress: suivi});
    return {module: await WebAssembly.compile(fichiers["a.wasm"]), diagnostics: diagnostics(journal), journal};
  } catch (e) {
    // Exit : Clang a refusé le programme ; autre chose : le compilateur n'a pas pu fonctionner
    if (e.code === undefined) throw e;
    const liste = diagnostics(journal);
    if (!liste.some(d => d.grave)) {
      const lien = journal.match(/undefined symbol: (\w+)/);
      liste.unshift({grave: true, texte: lien ? "la fonction « " + lien[1] + " » est utilisée mais n'est écrite nulle part"
        : "le programme ne compile pas"});
    }
    return {diagnostics: liste, journal};
  }
}

// Le strict minimum de WASI : lire la saisie, afficher, s'arrêter
export function executer(module, entree) {
  const saisie = new TextEncoder().encode(entree.endsWith("\n") ? entree : entree + "\n");
  const morceaux = [];
  let lus = 0, ecrits = 0, memoire;
  const vue = () => new DataView(memoire.buffer);
  const parcourir = (iovs, nombre, action) => {
    for (let i = 0; i < nombre; i++) action(vue().getUint32(iovs + 8 * i, true), vue().getUint32(iovs + 8 * i + 4, true));
  };
  class Fin { constructor(code) { this.code = code; } }
  const wasi = {
    fd_write(fd, iovs, nombre, total) {
      let n = 0;
      parcourir(iovs, nombre, (debut, taille) => {
        morceaux.push(new Uint8Array(memoire.buffer, debut, taille).slice());
        n += taille;
      });
      if ((ecrits += n) > LIMITE_SORTIE) throw new Error("trop d'affichage : boucle infinie ?");
      vue().setUint32(total, n, true);
      return 0;
    },
    fd_read(fd, iovs, nombre, total) {
      let n = 0;
      parcourir(iovs, nombre, (debut, taille) => {
        const part = saisie.subarray(lus, lus + taille);
        new Uint8Array(memoire.buffer, debut, part.length).set(part);
        lus += part.length;
        n += part.length;
      });
      vue().setUint32(total, n, true);
      return 0;
    },
    fd_fdstat_get(fd, p) {
      if (fd > 2) return 8;
      new Uint8Array(memoire.buffer, p, 24).fill(0);
      vue().setUint8(p, 2);
      return 0;
    },
    proc_exit(code) { throw new Fin(code); },
    environ_sizes_get(a, b) { vue().setUint32(a, 0, true); vue().setUint32(b, 0, true); return 0; },
    environ_get() { return 0; }
  };
  const imports = {};
  for (const i of WebAssembly.Module.imports(module)) imports[i.name] = wasi[i.name] || (() => 52);
  let erreur = null;
  try {
    const instance = new WebAssembly.Instance(module, {wasi_snapshot_preview1: imports});
    memoire = instance.exports.memory;
    instance.exports._start();
  } catch (e) {
    if (e instanceof Fin) { if (e.code) erreur = "le programme s'est arrêté avec le code " + e.code; }
    else if (e instanceof RangeError) erreur = "trop d'appels empilés : la récursion ne s'arrête pas ?";
    else if (e instanceof WebAssembly.RuntimeError) erreur = "erreur de mémoire ou opération interdite (indice hors du tableau, pointeur nul, division par zéro)";
    else erreur = e.message;
  }
  const octets = new Uint8Array(morceaux.reduce((n, m) => n + m.length, 0));
  morceaux.reduce((n, m) => { octets.set(m, n); return n + m.length; }, 0);
  return {sortie: new TextDecoder().decode(octets), erreur};
}

// Même forme de résultat que les autres langages de l'atelier
export function juger(compilation, cas) {
  const avertissements = compilation.diagnostics.filter(d => !d.grave);
  if (!compilation.module) {
    const d = compilation.diagnostics.find(x => x.grave);
    return {ok: false, ligne: d.ligne, court: (d.ligne ? "ligne " + d.ligne + " : " : "") + d.texte, long: compilation.journal};
  }
  for (const c of cas) {
    const r = executer(compilation.module, c.entree);
    if (r.erreur) return {ok: false, court: r.erreur, long: "", saisie: c.entree, avertissements};
    if (r.sortie.trimEnd() !== c.sortie) return {ok: false, court: "résultat différent", saisie: c.entree, attendu: c.sortie, obtenu: r.sortie.trimEnd(), avertissements};
  }
  return {ok: true, avertissements};
}
