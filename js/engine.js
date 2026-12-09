// Mesin skor pola. Murni fungsi — bisa diuji di Node (module.exports di bawah).
(function (root) {
  var W = { u: 3, l: 2, n: 2, s: 1 };

  function itemMatch(item, sel) {
    var alts = item.split("|");
    for (var i = 0; i < alts.length; i++) if (sel[alts[i]]) return alts[i];
    return null;
  }

  // sel: objek {featureId: true}
  function scorePattern(p, sel) {
    var got = 0, max = 0, cocok = [], kurang = [], utamaHit = 0;
    ["u", "l", "n", "s"].forEach(function (k) {
      (p[k] || []).forEach(function (item) {
        max += W[k];
        var m = itemMatch(item, sel);
        if (m) { got += W[k]; cocok.push({ id: m, k: k }); if (k === "u") utamaHit++; }
        else kurang.push({ id: item.split("|")[0], alt: item, k: k });
      });
    });
    var pct = max ? Math.round((got / max) * 100) : 0;
    // Penalti ringan bila tidak ada satupun gejala utama yang cocok.
    if (utamaHit === 0 && (p.u || []).length) pct = Math.round(pct * 0.6);
    return { pola: p, skor: got, max: max, persen: pct, cocok: cocok, kurang: kurang, utamaHit: utamaHit };
  }

  function rank(complaint, sel) {
    return complaint.pola.map(function (p) { return scorePattern(p, sel); })
      .sort(function (a, b) { return b.persen - a.persen || b.skor - a.skor; });
  }

  // Profil Delapan Prinsip dari temuan yang dicentang.
  function eightPrinciples(sel, features) {
    var c = { ext: 0, int: 0, panas: 0, dingin: 0, penuh: 0, kosong: 0 };
    Object.keys(sel).forEach(function (id) {
      if (!sel[id] || !features[id]) return;
      (features[id].p || []).forEach(function (t) { if (t in c) c[t]++; });
    });
    return c;
  }

  // Parse "LR3:R GB20:E" -> [{kode, metode}]
  function parsePoints(str) {
    return (str || "").trim().split(/\s+/).filter(Boolean).map(function (tok) {
      var a = tok.split(":");
      return { kode: a[0], metode: a[1] || "E" };
    });
  }

  function safety(points, opts, POINTS) {
    var warn = [];
    points.forEach(function (pt) {
      var info = POINTS[pt.kode] || {};
      var f = info.flag || [];
      if (opts.hamil && f.indexOf("hamil") >= 0) warn.push({ kode: pt.kode, level: "stop", t: "Hindari pada kehamilan" });
      if (f.indexOf("hati2") >= 0) warn.push({ kode: pt.kode, level: "hati2", t: info.ket || "Perhatian kedalaman/arah tusukan" });
    });
    return warn;
  }

  var api = { scorePattern: scorePattern, rank: rank, eightPrinciples: eightPrinciples, parsePoints: parsePoints, safety: safety, W: W };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.ENGINE = api;
})(this);
