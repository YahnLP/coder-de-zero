// Compilation et exécution du C, à l'écart de la page pour pouvoir arrêter une boucle infinie.
import {compiler, juger} from "./c-executer.mjs";

onmessage = async function (e) {
  const d = e.data;
  try {
    const {runClang} = await import("../vendor/clang/bundle.js");
    let annonce = -1;
    const compilation = await compiler(runClang, d.source, ({doneLength, totalLength}) => {
      const part = totalLength ? Math.floor(100 * doneLength / totalLength) : 0;
      if (part !== annonce) postMessage({etape: "charge", part: annonce = part});
    });
    postMessage({etape: "pret"});
    postMessage({etape: "fin", resultat: juger(compilation, d.cas)});
  } catch (x) {
    postMessage({etape: "panne", message: x.message});
  }
};
