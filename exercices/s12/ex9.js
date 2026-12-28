class Animal {
  constructor(nom) { this.nom = nom; }
  cri() { return "..."; }
  parler() { return this.nom + " : " + this.cri(); }
}

class Chat extends Animal {
  // à toi
}

console.log(new Chat("Tigrou").parler());
