const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const texte = input();
const paires = { ")": "(", "]": "[", "}": "{" };
const pile = [];
let correct = true;
for (const c of texte) {
  if ("([{".includes(c)) {
    pile.push(c);
  } else if (c in paires && pile.pop() !== paires[c]) {
    correct = false;
    break;
  }
}
console.log(correct && pile.length === 0 ? "correct" : "incorrect");
