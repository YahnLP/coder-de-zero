/* Relecture de la charte du développeur : des conseils, jamais un blocage. Utilisé dans la page et par outils/relecture.mjs */
(function (racine) {
  // Remplace textes et commentaires par du vide, pour ne juger que le code
  function epurer(code, py) {
    var motif = py ? /("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|#[^\n]*)/g
      : /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)/g;
    return code.replace(motif, function (t) {
      var vide = t.replace(/[^\n]/g, "");
      return t[0] === "#" || t[0] === "/" ? vide : '""' + vide;
    });
  }

  function relecture(code, langage) {
    var py = langage === "py";
    if (!py && langage !== "js" && langage !== "ts") return [];
    var conseils = [], vus = {};
    function dire(ligne, cle, texte) {
      if (vus[cle]) return;
      vus[cle] = true;
      conseils.push({ligne: ligne, texte: texte});
    }
    var brutes = code.split("\n"), nettes = epurer(code, py).split("\n"), ouvertes = 0, utiles = 0;
    brutes.forEach(function (l, i) {
      var n = i + 1, net = nettes[i] || "", m;
      if (net.trim()) utiles++;
      if (/^\s*\t/.test(l)) dire(n, "tab", "Indente avec des espaces, pas avec des tabulations.");
      if (l.length > (py ? 79 : 100)) dire(n, "long", "Ligne trop longue (" + l.length + " caractères) : coupe-la.");
      if (py) {
        if (ouvertes === 0 && net.trim() && l.match(/^ */)[0].length % 4) dire(n, "indent", "Indente par blocs de 4 espaces.");
        if ((m = net.match(/^\s*def\s+(\w+)/)) && /[a-z0-9][A-Z]|^[A-Z]/.test(m[1]) && !/^(do|visit)_|^(setUp|tearDown|assert)/.test(m[1]))
          dire(n, "def", "« " + m[1] + " » : en Python, un sous-programme s'écrit en minuscules_avec_tirets_bas.");
        if ((m = net.match(/^\s*class\s+(\w+)/)) && !/^[A-Z][A-Za-z0-9]*$/.test(m[1]))
          dire(n, "classe", "« " + m[1] + " » : une classe s'écrit AvecDesMajuscules.");
        if (ouvertes === 0 && (m = net.match(/^\s*([a-z]+[A-Z]\w*)\s*=[^=]/)))
          dire(n, "var", "« " + m[1] + " » : en Python, une variable s'écrit en minuscules_avec_tirets_bas.");
        if (/[!=]=\s*None\b/.test(net)) dire(n, "none", "Compare à None avec « is » ou « is not ».");
      } else {
        if (/(^|[;{(]\s*)var\s/.test(net)) dire(n, "vvar", "Utilise « const », ou « let » si la valeur change, plutôt que « var ».");
        if (/(^|[^=!<>])(==|!=)([^=]|$)/.test(net)) dire(n, "egal", "Préfère « === » et « !== », qui ne convertissent pas les types.");
        if ((m = net.match(/\b(?:const|let|function)\s+([a-z0-9]+_[a-z0-9_]+)\b/)))
          dire(n, "nom", "« " + m[1] + " » : en JavaScript, on écrit plutôt enCasseChameau.");
        if ((m = net.match(/\bclass\s+([a-z]\w*)/))) dire(n, "classe", "« " + m[1] + " » : une classe commence par une majuscule.");
      }
      ouvertes += (net.match(/[([{]/g) || []).length - (net.match(/[)\]}]/g) || []).length;
      if (ouvertes < 0) ouvertes = 0;
    });
    var commente = py ? /(^|\s)#|"""/.test(code) : /\/\/|\/\*/.test(code);
    if (utiles > 30 && !commente) dire(1, "note", "Plus de 30 lignes sans commentaire : explique les choix qui ne se devinent pas.");
    return conseils;
  }

  if (typeof module !== "undefined" && module.exports) module.exports = relecture;
  else racine.Relecture = relecture;
})(this);
