function formater(valeur: string | number): string {
  if (typeof valeur === "string") {
    return valeur.toUpperCase();
  }
  return valeur.toFixed(2) + " €";
}
console.log(formater(input()));
console.log(formater(Number(input())));
