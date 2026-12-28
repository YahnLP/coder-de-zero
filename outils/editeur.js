// Éditeur de code de la page (CodeMirror), assemblé par esbuild.
import {EditorView, basicSetup} from "codemirror";
import {keymap, Decoration} from "@codemirror/view";
import {StateEffect, StateField} from "@codemirror/state";
import {indentWithTab} from "@codemirror/commands";
import {indentUnit} from "@codemirror/language";
import {python} from "@codemirror/lang-python";
import {javascript} from "@codemirror/lang-javascript";
import {sql} from "@codemirror/lang-sql";
import {html} from "@codemirror/lang-html";
import {java} from "@codemirror/lang-java";
import {cpp} from "@codemirror/lang-cpp";

const marquer = StateEffect.define();
const marque = StateField.define({
  create: () => Decoration.none,
  update(d, tr) {
    for (const e of tr.effects) if (e.is(marquer)) {
      d = e.value && e.value <= tr.state.doc.lines
        ? Decoration.set([Decoration.line({class: "atelier-ligne"}).range(tr.state.doc.line(e.value).from)]) : Decoration.none;
    }
    return tr.docChanged ? Decoration.none : d;
  },
  provide: f => EditorView.decorations.from(f)
});

window.Editeur = {
  creer(parent, code, langage, modifie) {
    const vue = new EditorView({
      doc: code, parent,
      extensions: [basicSetup, keymap.of([indentWithTab]), indentUnit.of("    "),
        ({java, c: cpp, html, py: python, js: javascript, sql, ts: () => javascript({typescript: true}), tsx: () => javascript({typescript: true, jsx: true})})[langage](), marque,
        EditorView.contentAttributes.of({autocapitalize: "off", autocorrect: "off", spellcheck: "false", "aria-label": "Ton programme"}),
        EditorView.updateListener.of(u => { if (u.docChanged) modifie(u.state.doc.toString()); })]
    });
    return {
      lire: () => vue.state.doc.toString(),
      ecrire: t => vue.dispatch({changes: {from: 0, to: vue.state.doc.length, insert: t}}),
      surligner: n => vue.dispatch({effects: marquer.of(n)})
    };
  }
};
