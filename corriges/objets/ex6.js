class Animal {
  constructor(nom) { this.nom = nom; }
  cri() { return "..."; }
  parler() { return this.nom + " : " + this.cri(); }
}

class Chat extends Animal {
  cri() { return "Miaou"; }
}

console.log(new Chat("Tigrou").parler());
