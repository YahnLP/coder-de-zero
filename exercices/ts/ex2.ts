interface Livre {
  titre: string;
  pages: number;
}
const livre: Livre = { titre: input(), pages: input() };
console.log(livre.titre + " : " + (livre.page + 1) + " pages avec la couverture");
