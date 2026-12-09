(function () {
  var F = window.FEATURES, C = window.COMPLAINTS, PT = window.POINTS, E = window.ENGINE;
  var state = { complaint: null, sel: {}, lokasi: {}, chosen: null, ranked: [] };
  var $ = function (id) { return document.getElementById(id); };
  var METODE = { R: "Reduksi (sedasi)", T: "Tonifikasi", E: "Netral (even)" };
  var KAT = { u: "utama", l: "lidah", n: "nadi", s: "penyerta" };

  // Kasus contoh untuk demo/uji (ditulis sendiri).
  var CONTOH = {
    sakit_kepala: ["sk_samping", "sk_berdenyut", "kronis", "pusing", "irritabel", "sk_akhir_pekan", "n_senar", "l_sisimerah"],
    insomnia: ["in_bangun_malam", "in_sulit_mulai", "lima_telapak", "keringat_malam", "tinitus", "pinggang_lemah", "l_merah", "l_tanpaselaput", "n_mengambangkosong", "n_cepat"],
    kecemasan: ["palpitasi", "penakut", "in_bangun_pagi", "lelah", "l_pucat", "n_lemah"],
    ulu_hati: ["ep_menjalar_rusuk", "emosi_terkait", "ep_penuh_kembung", "sendawa", "menghela", "n_senar", "l_normal"],
    pusing_vertigo: ["pusing", "irritabel", "kronis", "tinitus", "wajah_merah", "sk_samping", "l_sisimerah", "n_senar"],
    punggung_bawah: ["kronis", "pb_istirahat_baik", "pinggang_lemah", "pb_dingin_pinggang", "pb_urin_banyak", "dingin_badan", "l_pucat", "l_basah", "n_dalam", "n_lemah"]
  };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function label(id) { return F[id] ? F[id].t : id; }

  function go(n) {
    [1, 2, 3, 4].forEach(function (i) { $("s" + i).classList.toggle("hidden", i !== n); });
    document.querySelectorAll("#steps span").forEach(function (s) { s.classList.toggle("on", +s.dataset.step === n); });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  document.querySelectorAll("[data-go]").forEach(function (b) { b.onclick = function () { go(+b.dataset.go); }; });

  // ---------- STEP 1 ----------
  $("complaintList").innerHTML = C.map(function (c) {
    return '<button class="complaint" data-id="' + c.id + '"><b>' + esc(c.nama) + '</b><span>' + esc(c.en) + ' · ' + c.pola.length + ' pola · bab ' + c.bab + '</span></button>';
  }).join("");
  document.querySelectorAll(".complaint").forEach(function (b) {
    b.onclick = function () { pickComplaint(b.dataset.id); };
  });

  function featuresOf(c) {
    var g = [], l = [], n = [], seen = {};
    c.pola.forEach(function (p) {
      ["u", "s", "l", "n"].forEach(function (k) {
        (p[k] || []).forEach(function (item) {
          item.split("|").forEach(function (id) {
            if (seen[id]) return; seen[id] = 1;
            if (!F[id]) console.warn("Fitur tidak dikenal:", id);
            (id.indexOf("l_") === 0 ? l : id.indexOf("n_") === 0 ? n : g).push(id);
          });
        });
      });
    });
    return { g: g, l: l, n: n };
  }

  function checks(ids) {
    return ids.map(function (id) {
      return '<label class="ck"><input type="checkbox" data-f="' + id + '"' + (state.sel[id] ? " checked" : "") + '> ' + esc(label(id)) + '</label>';
    }).join("");
  }

  function pickComplaint(id) {
    state.complaint = C.filter(function (c) { return c.id === id; })[0];
    state.sel = {}; state.lokasi = {};
    renderExam();
    go(2);
  }

  function renderExam() {
    var c = state.complaint, fs = featuresOf(c);
    $("s2title").textContent = "— " + c.nama;
    $("redflagBox").innerHTML = '<b>⚠ Tanda bahaya — rujuk medis dulu bila ada:</b><ul>' + c.redflags.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>";
    $("catatanBox").innerHTML = c.catatan ? '<div class="info">' + esc(c.catatan) + '</div>' : "";
    var lp = window.LOCATION_POINTS[c.id];
    $("lokasiBox").innerHTML = lp ? '<h3>Lokasi nyeri</h3>' + (c.catatanBab ? '<p class="note">' + esc(c.catatanBab) + '</p>' : "") +
      '<div class="checks cols">' + lp.map(function (x) {
        return '<label class="ck"><input type="checkbox" data-lok="' + x.id + '"' + (state.lokasi[x.id] ? " checked" : "") + '> ' + esc(x.t) + '</label>';
      }).join("") + "</div>" : "";
    $("gejalaList").innerHTML = checks(fs.g);
    $("lidahList").innerHTML = checks(fs.l);
    $("nadiList").innerHTML = checks(fs.n);
    document.querySelectorAll("#s2 input[data-f]").forEach(function (i) { i.onchange = function () { state.sel[i.dataset.f] = i.checked; }; });
    document.querySelectorAll("#s2 input[data-lok]").forEach(function (i) { i.onchange = function () { state.lokasi[i.dataset.lok] = i.checked; }; });
    $("filterGejala").value = "";
  }

  $("filterGejala").oninput = function () {
    var q = this.value.toLowerCase();
    document.querySelectorAll("#gejalaList .ck").forEach(function (l) { l.style.display = l.textContent.toLowerCase().indexOf(q) >= 0 ? "" : "none"; });
  };

  $("btnContoh").onclick = function () {
    state.sel = {};
    (CONTOH[state.complaint.id] || []).forEach(function (id) { state.sel[id] = true; });
    renderExam();
  };

  // ---------- STEP 3 ----------
  $("btnDiagnosa").onclick = function () {
    var n = Object.keys(state.sel).filter(function (k) { return state.sel[k]; }).length;
    if (n < 3) { alertBox("Centang minimal 3 temuan (gejala, lidah, atau nadi) agar analisis bermakna."); return; }
    state.ranked = E.rank(state.complaint, state.sel);
    renderHasil();
    go(3);
  };

  function alertBox(msg) {
    var d = document.createElement("div"); d.className = "toast"; d.textContent = msg;
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 3500);
  }

  function epBar(a, b, la, lb) {
    var t = a + b, pa = t ? Math.round(a / t * 100) : 50;
    return '<div class="ep"><span>' + la + ' (' + a + ')</span><div class="bar"><i style="width:' + pa + '%"></i></div><span>' + lb + ' (' + b + ')</span></div>';
  }

  function renderHasil() {
    var ep = E.eightPrinciples(state.sel, F);
    $("epBox").innerHTML = '<h3>Profil Delapan Prinsip (dari temuan)</h3>' +
      epBar(ep.ext, ep.int, "Eksterior", "Interior") + epBar(ep.panas, ep.dingin, "Panas", "Dingin") + epBar(ep.penuh, ep.kosong, "Penuh (Shi)", "Kosong (Xu)") +
      '<p class="note">Yin–Yang disimpulkan dari tiga pasang di atas. Angka = jumlah temuan yang mengarah ke sisi tersebut.</p>';

    var top = state.ranked.slice(0, 3), rest = state.ranked.slice(3);
    var lemah = top[0] && top[0].persen < 40;
    var html = (lemah ? '<div class="warn">Kecocokan tertinggi di bawah 40%. Data mungkin belum cukup, ada pola campuran, atau keluhan di luar basis aturan. Lengkapi pemeriksaan atau pertimbangkan rujukan.</div>' : "") +
      '<h3>3 pola teratas</h3>' + top.map(card).join("") +
      '<details><summary>Lihat pola lain (' + rest.length + ')</summary>' + rest.map(function (r) {
        return '<div class="mini"><span>' + esc(r.pola.nama) + '</span><b>' + r.persen + '%</b><button class="link" data-pick="' + r.pola.id + '">pilih</button></div>';
      }).join("") + "</details>";
    $("hasilList").innerHTML = html;
    document.querySelectorAll("[data-pick]").forEach(function (b) { b.onclick = function () { choose(b.dataset.pick); }; });
  }

  function card(r, i) {
    var p = r.pola;
    var cocok = r.cocok.map(function (x) { return '<li class="ok">' + esc(label(x.id)) + ' <em>' + KAT[x.k] + '</em></li>'; }).join("");
    var kurang = r.kurang.filter(function (x) { return x.k !== "s"; }).map(function (x) {
      return '<li class="no">' + esc(x.alt.split("|").map(label).join(" / ")) + ' <em>' + KAT[x.k] + '</em></li>';
    }).join("");
    return '<div class="hasil' + (i === 0 ? " best" : "") + '">' +
      '<div class="hhead"><div><b>' + esc(p.nama) + '</b><span class="en">' + esc(p.en) + '</span>' +
      '<div class="chips"><span>' + p.ep.join("</span><span>") + '</span></div></div>' +
      '<div class="pct">' + r.persen + '%<small>' + r.skor + '/' + r.max + ' poin</small></div></div>' +
      '<div class="meter"><i style="width:' + r.persen + '%"></i></div>' +
      '<div class="why"><div><h4>Temuan yang cocok</h4><ul>' + (cocok || '<li>—</li>') + '</ul></div>' +
      '<div><h4>Belum ditemukan (konfirmasi)</h4><ul>' + (kurang || '<li>—</li>') + '</ul></div></div>' +
      (p.cat ? '<p class="note">' + esc(p.cat) + '</p>' : "") +
      '<button class="primary" data-pick="' + p.id + '">Pilih pola ini → rencana terapi</button></div>';
  }

  // ---------- STEP 4 ----------
  function choose(id) {
    state.chosen = state.ranked.filter(function (r) { return r.pola.id === id; })[0];
    renderRencana();
    go(4);
  }

  function renderRencana() {
    var r = state.chosen, p = r.pola, c = state.complaint;
    var hamil = $("pHamil").checked;
    var pts = E.parsePoints(p.t);
    var warn = E.safety(pts, { hamil: hamil }, PT);
    var wmap = {}; warn.forEach(function (w) { (wmap[w.kode] = wmap[w.kode] || []).push(w); });
    var moksa = { ya: "Dianjurkan", boleh: "Boleh digunakan", tidak: "Tidak dianjurkan (ada Panas / tidak perlu)" }[p.m] || "—";
    if (hamil && p.m !== "tidak") moksa += " — hindari perut & pinggang pada kehamilan";

    var lok = (window.LOCATION_POINTS[c.id] || []).filter(function (x) { return state.lokasi[x.id]; });
    var nama = $("pNama").value, usia = $("pUsia").value, jk = $("pJK").value;
    var tgl = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

    var rows = pts.map(function (pt) {
      var info = PT[pt.kode] || { py: "?", lok: "Lokasi belum ada di kamus" };
      var w = wmap[pt.kode] || [];
      var stop = w.some(function (x) { return x.level === "stop"; });
      return '<tr class="' + (stop ? "stop" : "") + '"><td><b>' + esc(pt.kode) + '</b><br><small>' + esc(info.py) + '</small></td>' +
        '<td class="m-' + pt.metode + '">' + METODE[pt.metode] + '</td><td>' + esc(info.lok) +
        w.map(function (x) { return '<div class="' + (x.level === "stop" ? "wstop" : "wcare") + '">' + (x.level === "stop" ? "⛔ " : "⚠ ") + esc(x.t) + '</div>'; }).join("") + '</td></tr>';
    }).join("");

    $("rencana").innerHTML =
      '<div class="print-head"><b>Rencana Terapi Akupunktur</b> · ' + esc(tgl) + '</div>' +
      '<div class="pinfo">Pasien: <b>' + esc(nama || "—") + '</b> · ' + esc(usia ? usia + " th" : "—") + ' · ' + esc(jk || "—") + (hamil ? ' · <b class="red">HAMIL</b>' : "") + '</div>' +
      '<div class="plan"><div><h4>Keluhan</h4>' + esc(c.nama) + '</div><div><h4>Pola (diagnosis TCM)</h4>' + esc(p.nama) + ' <small>(' + esc(p.en) + ')</small><br><small>Kecocokan ' + r.persen + '% · ' + p.ep.join(" · ") + '</small></div>' +
      '<div class="span"><h4>Prinsip terapi</h4>' + esc(p.pr) + '</div></div>' +
      (hamil ? '<div class="warn">' + esc(window.PREGNANCY_NOTE) + '</div>' : "") +
      '<h3>Resep titik</h3><table class="pts"><thead><tr><th>Titik</th><th>Teknik</th><th>Lokasi & peringatan</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      (p.x ? '<p><b>Titik tambahan / modifikasi:</b> ' + esc(p.x) + '</p>' : "") +
      (lok.length ? '<h3>Titik menurut lokasi nyeri</h3><ul>' + lok.map(function (x) { return '<li><b>' + esc(x.t) + ':</b> distal ' + esc(x.distal) + '; lokal ' + esc(x.lokal) + '</li>'; }).join("") + '</ul>' : "") +
      '<p><b>Moksa:</b> ' + esc(moksa) + '</p>' +
      '<p class="note">Saran umum: retensi jarum ±20–30 menit; pilih 6–10 titik per sesi; evaluasi ulang pola tiap 3–5 sesi. ' +
      (p.src === "turunan" ? 'Resep pola ini disusun dari bagian umum akupunktur bab ' + c.bab + ' (buku tidak memberi resep titik per pola untuk keluhan ini).' : 'Sumber: Maciocia, bab ' + c.bab + '.') + '</p>' +
      '<div class="temuan"><h4>Temuan yang mendasari</h4>' + Object.keys(state.sel).filter(function (k) { return state.sel[k]; }).map(label).map(esc).join(" · ") + '</div>';
  }

  $("btnCetak").onclick = function () {
    var t = $("catatan").value;
    var el = document.querySelector(".print-note");
    if (!el) { el = document.createElement("div"); el.className = "print-note"; $("rencana").appendChild(el); }
    el.innerHTML = t ? "<h4>Catatan terapis</h4>" + esc(t) : "";
    try { window.print(); } catch (e) { alertBox("Cetak tidak tersedia di tampilan ini. Buka app di tab browser sendiri lalu tekan Ctrl+P."); }
  };
  $("btnBaru").onclick = function () {
    ["pNama", "pUsia", "catatan"].forEach(function (i) { $(i).value = ""; });
    $("pJK").value = ""; $("pHamil").checked = false;
    state = { complaint: null, sel: {}, lokasi: {}, chosen: null, ranked: [] };
    go(1);
  };
  $("pHamil").onchange = function () { if (state.chosen) renderRencana(); };
})();
