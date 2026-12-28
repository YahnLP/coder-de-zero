const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
let niveau = [JSON.parse(input())];
while (niveau.length) {
  console.log(niveau.map((n) => n.nom).join(" "));
  niveau = niveau.flatMap((n) => n.enfants);
}
