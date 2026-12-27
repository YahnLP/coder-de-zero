// Vérification des types puis traduction en JavaScript (même code dans la page et sur l'ordinateur).
export const LIBS = ["lib.es5.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts", "lib.decorators.d.ts", "lib.decorators.legacy.d.ts"];
export const TYPES = ["@types/react/index.d.ts", "@types/react/global.d.ts", "@types/react/jsx-runtime.d.ts",
  "@types/react/package.json", "csstype/index.d.ts", "csstype/package.json"];
const AMBIANT = "/** Lit la ligne suivante de la saisie. */\ndeclare function input(): string;\n";

// lire(chemin) : contenu d'un fichier de « typescript/lib » (lib.*) ou de node_modules, sinon undefined
export function compiler(ts, lire, source, nom) {
  const tsx = nom.endsWith(".tsx"), principal = "/exo/" + (tsx ? "exercice.tsx" : "exercice.ts");
  const propres = {[principal]: source, "/exo/ambiant.d.ts": AMBIANT};
  const contenu = f => f in propres ? propres[f]
    : f.startsWith("/lib/") ? lire(f.slice(5)) : f.startsWith("/node_modules/") ? lire(f.slice(14)) : undefined;
  const options = {strict: true, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS,
    moduleResolution: ts.ModuleResolutionKind.Node10, moduleDetection: ts.ModuleDetectionKind.Force,
    jsx: ts.JsxEmit.ReactJSX, types: [], lib: ["lib.es2022.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"], noEmitOnError: false, esModuleInterop: true};
  let js = "";
  const hote = {
    getSourceFile: (f, v) => { const t = contenu(f); return t === undefined ? undefined : ts.createSourceFile(f, t, v); },
    fileExists: f => contenu(f) !== undefined, readFile: contenu,
    writeFile: (f, t) => { if (f.endsWith(".js")) js = t; },
    getDefaultLibFileName: () => "/lib/lib.es2022.d.ts", getDefaultLibLocation: () => "/lib",
    getCurrentDirectory: () => "/", getCanonicalFileName: f => f, useCaseSensitiveFileNames: () => true,
    getNewLine: () => "\n", directoryExists: () => true, getDirectories: () => []
  };
  const prog = ts.createProgram([principal, "/exo/ambiant.d.ts"], options, hote);
  const fichier = prog.getSourceFile(principal);
  const erreurs = [...prog.getSyntacticDiagnostics(fichier), ...prog.getSemanticDiagnostics(fichier), ...prog.getGlobalDiagnostics()]
    .map(d => ({ligne: d.file ? d.file.getLineAndCharacterOfPosition(d.start).line + 1 : null,
      message: "TS" + d.code + " : " + ts.flattenDiagnosticMessageText(d.messageText, "\n")}));
  (function voir(n) {
    if (n.kind === ts.SyntaxKind.AnyKeyword) erreurs.push({ligne: fichier.getLineAndCharacterOfPosition(n.getStart(fichier)).line + 1,
      message: "« any » désactive la vérification : écris le vrai type."});
    ts.forEachChild(n, voir);
  })(fichier);
  if (/@ts-(ignore|nocheck|expect-error)/.test(source)) erreurs.push({ligne: null, message: "Retire « @ts-… » : il cache les erreurs au lieu de les corriger."});
  if (!erreurs.length) prog.emit(fichier);
  return {js, erreurs};
}

// Transforme le résultat en script autonome pour l'exécuteur JavaScript.
export const script = js => 'const exports = {}; const __l = require("fs").readFileSync(0, "utf8").split(/\\r?\\n/); let __i = 0; const input = () => __l[__i++] ?? "";\n' + js;
