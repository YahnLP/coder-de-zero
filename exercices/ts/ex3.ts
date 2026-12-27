function formater(valeur: string | number): string {
  return valeur.toUpperCase();
}
console.log(formater(input()));
console.log(formater(Number(input())));
