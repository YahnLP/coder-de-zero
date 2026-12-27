// Affiche le composant App, joue les actions du test et relit le texte de l'écran.
import * as React from "react";
import * as jsx from "react/jsx-runtime";
import {createRoot} from "react-dom/client";
import {flushSync} from "react-dom";

const attendre = () => new Promise(r => setTimeout(r, 15));

export async function monter(js, conteneur) {
  const module = {exports: {}};
  const require = m => {
    if (m === "react") return React;
    if (m === "react/jsx-runtime") return jsx;
    throw new Error("Module indisponible dans la page : " + m);
  };
  new Function("require", "exports", "module", js)(require, module.exports, module);
  const App = module.exports.default;
  if (typeof App !== "function") throw new Error("Écris « export default function App() ».");
  let panne = null;
  const racine = createRoot(conteneur, {onUncaughtError: e => { panne = e; }, onCaughtError: e => { panne = e; }});
  const verifier = () => { if (panne) throw panne; };
  flushSync(() => racine.render(React.createElement(App)));
  await attendre(); verifier();
  return {
    async agir(actions) {
      for (const ligne of actions.split("\n").filter(Boolean)) {
        const [, verbe, reste] = ligne.match(/^(\S+) (.*)$/) || [];
        if (verbe === "cliquer") {
          const b = [...conteneur.querySelectorAll("button")].find(x => x.textContent.trim() === reste);
          if (!b) throw new Error("Aucun bouton « " + reste + " » à l'écran.");
          b.click();
        } else if (verbe === "saisir") {
          const c = conteneur.querySelector("input");
          if (!c) throw new Error("Aucun champ de saisie à l'écran.");
          const poser = Object.getOwnPropertyDescriptor(c.ownerDocument.defaultView.HTMLInputElement.prototype, "value").set;
          poser.call(c, reste);
          c.dispatchEvent(new c.ownerDocument.defaultView.Event("input", {bubbles: true}));
        }
        await attendre(); verifier();
      }
    },
    lire: () => [...conteneur.querySelectorAll("h1,h2,h3,p,li,button")].map(e => e.textContent).join("\n"),
    fermer: () => racine.unmount()
  };
}
