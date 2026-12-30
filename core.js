// Registre du contenu : chaque fichier data/*.js appelle REV.add
window.REV = {
  packs: [],
  add(pack) { this.packs.push(pack); }
};
