function position(noms: string[], cherche: string): number | null {
  const i = noms.indexOf(cherche);
  return i === -1 ? null : i;
}

const noms: string[] = input().split(" ");
const resultat = position(noms, input());
console.log(resultat === null ? "absent" : resultat);
