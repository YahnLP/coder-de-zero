// dernier doit fonctionner avec une liste de textes comme de nombres
function dernier(liste: number[]): number {
  return liste[liste.length - 1];
}
const mots = input().split(" ");
console.log(dernier(mots).toUpperCase());
console.log(dernier([1, 2, 3]) + 1);
