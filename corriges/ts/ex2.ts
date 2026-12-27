interface Livre {
  titre: string;
  pages: number;
}
const livre: Livre = { titre: input(), pages: Number(input()) };
console.log(livre.titre + " : " + (livre.pages + 1) + " pages avec la couverture");
