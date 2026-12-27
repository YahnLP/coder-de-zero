// Chaîne de réussites scellée. Elle détecte les retouches ; ce n'est pas un titre officiel.
(function () {
  "use strict";
  var _a = [174, 12, 173, 185, 105, 82, 152, 186, 190, 86, 245, 158, 182, 130, 38, 227, 47, 136, 89, 61, 250, 87, 48, 217], _b = [109, 144, 199, 191, 229, 149, 193, 209, 9, 112, 41, 6, 98, 169, 234, 123, 186, 147, 120, 26, 180, 41, 43, 36];
  function cle() { return _a.map(function (x, i) { return x ^ _b[_b.length - 1 - i]; }); }
  var K = [], H = [];
  (function () {
    for (var n = 2; K.length < 64; n++) {
      for (var d = 2; d * d <= n; d++) if (n % d === 0) break;
      if (d * d <= n) continue;
      if (H.length < 8) H.push((Math.pow(n, 1 / 2) * 4294967296) | 0);
      K.push((Math.pow(n, 1 / 3) * 4294967296) | 0);
    }
  })();
  function sha(octets) {
    var m = octets.slice(), bits = m.length * 8, h = H.slice(), i;
    m.push(128); while (m.length % 64 !== 56) m.push(0);
    for (i = 7; i >= 0; i--) m.push(Math.floor(bits / Math.pow(2, 8 * i)) & 255);
    var r = function (x, n) { return (x >>> n) | (x << (32 - n)); };
    for (var p = 0; p < m.length; p += 64) {
      var w = [];
      for (i = 0; i < 16; i++) w[i] = (m[p + 4 * i] << 24) | (m[p + 4 * i + 1] << 16) | (m[p + 4 * i + 2] << 8) | m[p + 4 * i + 3];
      for (i = 16; i < 64; i++) w[i] = (w[i - 16] + (r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3)) + w[i - 7] + (r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10))) | 0;
      var v = h.slice();
      for (i = 0; i < 64; i++) {
        var t1 = (v[7] + (r(v[4], 6) ^ r(v[4], 11) ^ r(v[4], 25)) + ((v[4] & v[5]) ^ (~v[4] & v[6])) + K[i] + w[i]) | 0;
        var t2 = ((r(v[0], 2) ^ r(v[0], 13) ^ r(v[0], 22)) + ((v[0] & v[1]) ^ (v[0] & v[2]) ^ (v[1] & v[2]))) | 0;
        v = [(t1 + t2) | 0, v[0], v[1], v[2], (v[3] + t1) | 0, v[4], v[5], v[6]];
      }
      h = h.map(function (x, j) { return (x + v[j]) | 0; });
    }
    var s = [];
    h.forEach(function (x) { s.push((x >>> 24) & 255, (x >>> 16) & 255, (x >>> 8) & 255, x & 255); });
    return s;
  }
  var octets = function (t) { return Array.from(new TextEncoder().encode(t)); };
  function hmac(texte) {
    var k = cle(); while (k.length < 64) k.push(0);
    var dedans = sha(k.map(function (x) { return x ^ 54; }).concat(octets(texte)));
    return sha(k.map(function (x) { return x ^ 92; }).concat(dedans));
  }
  var hex = function (o) { return o.map(function (x) { return (256 + x).toString(16).slice(1); }).join(""); };
  // Décode un code donné par verifier.py ; null s'il est faux ou retouché.
  function lireCode(code) {
    var A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567", t = String(code).replace(/\s+/g, "").toUpperCase();
    if (t.slice(0, 4) !== "CDZ-") return null;
    var acc = 0, n = 0, o = [];
    for (var i = 4; i < t.length; i++) {
      var v = A.indexOf(t[i]); if (v < 0) return null;
      acc = ((acc << 5) | v) & 0xffff; n += 5;
      if (n >= 8) { n -= 8; o.push((acc >> n) & 255); }
    }
    var mac = o.slice(0, 10), corps = o.slice(10), flux = [];
    for (var j = 0; flux.length < corps.length; j++) flux = flux.concat(sha(cle().concat(mac, [j])));
    var clair = new TextDecoder().decode(new Uint8Array(corps.map(function (x, k) { return x ^ flux[k]; })));
    if (hex(hmac(clair).slice(0, 10)) !== hex(mac)) return null;
    var p = clair.split("|");
    return {dossier: p[0], masque: Number(p[1]), total: Number(p[2]), date: new Date(Number(p[3]) * 1000).toISOString()};
  }
  // Même scellement que verifier.py, pour les exercices vérifiés dans la page.
  function creerCode(dossier, masque, total) {
    var corps = octets([dossier, masque, total, Math.floor(Date.now() / 1000)].join("|"));
    var mac = hmac(new TextDecoder().decode(new Uint8Array(corps))).slice(0, 10), flux = [];
    for (var j = 0; flux.length < corps.length; j++) flux = flux.concat(sha(cle().concat(mac, [j])));
    var o = mac.concat(corps.map(function (x, k) { return x ^ flux[k]; }));
    var A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567", acc = 0, n = 0, t = "";
    o.forEach(function (x) { acc = ((acc << 8) | x) & 0xffff; n += 8; while (n >= 5) { n -= 5; t += A[(acc >> n) & 31]; } });
    if (n) t += A[(acc << (5 - n)) & 31];
    return "CDZ-" + t;
  }
  var lien = function (avant, m) { return hex(hmac(JSON.stringify([avant, m.t, m.id, m.v, m.d])).slice(0, 8)); };
  function ajouter(chaine, t, id, v) {
    var m = {t: t, id: id, v: v, d: new Date().toISOString()};
    m.h = lien(chaine.length ? chaine[chaine.length - 1].h : "", m);
    chaine.push(m);
  }
  // Renvoie le rang du premier maillon invalide, ou -1.
  function controler(chaine) {
    var avant = "";
    for (var i = 0; i < chaine.length; i++) {
      if (!chaine[i] || lien(avant, chaine[i]) !== chaine[i].h) return i;
      if (chaine[i].t === "code" && !lireCode(chaine[i].v)) return i;
      avant = chaine[i].h;
    }
    return -1;
  }
  // Réunit deux carnets (téléphone et ordinateur) puis recalcule la chaîne.
  function fusionner(a, b) {
    var vus = {}, tous = [];
    a.concat(b).forEach(function (m) {
      var k = m.t === "mission" ? "mission " + m.id : JSON.stringify([m.t, m.id, m.v, m.d]);
      if (!vus[k]) { vus[k] = 1; tous.push({t: m.t, id: m.id, v: m.v, d: m.d}); }
    });
    tous.sort(function (x, y) { return x.d < y.d ? -1 : x.d > y.d ? 1 : 0; });
    tous.forEach(function (m, i) { m.h = lien(i ? tous[i - 1].h : "", m); });
    return tous;
  }
  var sceau = function (nom, chaine) { return hex(hmac(nom + "|" + (chaine.length ? chaine[chaine.length - 1].h : "")).slice(0, 10)).toUpperCase().replace(/(.{4})(?=.)/g, "$1-"); };
  // Ce que la chaîne atteste
  function bilan(chaine) {
    var r = {missions: {}, ex: {}, total: {}, notes: {}, debut: null, fin: null};
    chaine.forEach(function (m) {
      r.debut = r.debut || m.d; r.fin = m.d;
      if (m.t === "mission") r.missions[m.id] = m.v;
      else if (m.t === "note") r.notes[m.id] = m.v;
      else if (m.t === "code") {
        var c = lireCode(m.v); if (!c) return;
        if (c.dossier.indexOf("final_") === 0) c.dossier = "s38";
        r.total[c.dossier] = c.total;
        for (var i = 0; i < c.total; i++) if (c.masque >> i & 1) r.ex[c.dossier + "/ex" + (i + 1)] = 1;
      }
    });
    return r;
  }
  window.Sceau = {creerCode: creerCode, lireCode: lireCode, ajouter: ajouter, controler: controler, fusionner: fusionner, sceau: sceau, bilan: bilan, sha: function (t) { return hex(sha(octets(t))); }};
})();
