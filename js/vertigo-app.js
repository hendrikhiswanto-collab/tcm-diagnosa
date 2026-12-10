// Tampilan utama: satu layar khusus pusing/vertigo (Maciocia bab 18).
// Modul keluhan lain tetap ada di lengkap.html (disembunyikan dari tampilan utama).
(function () {
  var F = window.FEATURES, PT = window.POINTS, E = window.ENGINE;
  var C = window.COMPLAINTS.filter(function (c) { return c.id === "pusing_vertigo"; })[0];
  var $ = function (id) { return document.getElementById(id); };
  var METODE = { R: "Reduksi (sedasi)", T: "Tonifikasi", E: "Netral (even)" };
  var KAT = { u: "utama", l: "lidah", n: "nadi", s: "penyerta" };
  var REF = "Maciocia, The Practice of Chinese Medicine ed. 3, bab 18 Dizziness";

  // 8 pertanyaan. Tiap pilihan memetakan ke satu/lebih temuan (FEATURES).
  var Q = [
    { h: "1. Seperti apa pusingnya?", hint: "Boleh lebih dari satu.", o: [
      ["Pusing cukup berat, kepala terasa tegang", ["pusing"]],
      ["Vertigo berputar / hilang keseimbangan", ["vertigo"]],
      ["Kepala berat, seperti dibungkus", ["sk_berat"]],
      ["Kepala 'berkabut', sulit berpikir jernih", ["sk_muzzy"]],
      ["Pusing ringan, terutama saat berdiri / ganti posisi", ["pusing_posisi"]],
      ["Pusing menetap, kepala terasa kosong", ["otak_kosong"]]
    ]},
    { h: "2. Sejak kapan & kapan memburuk?", hint: "Pola waktu dan pemicu.", o: [
      ["Sudah lama / sering kambuh (bulan–tahun)", ["kronis"]],
      ["Memburuk saat emosi / tegang", ["irritabel"]],
      ["Memburuk saat lelah", ["lelah"]],
      ["Paling berat pagi hari", ["sk_pagi"]]
    ]},
    { h: "3. Kepala, telinga, mata", o: [
      ["Telinga berdenging", ["tinitus"]],
      ["Sakit kepala di pelipis / sisi kepala", ["sk_samping"]],
      ["Pandangan kabur", ["pandangan_kabur"]],
      ["Mata merah", ["mata_merah"]],
      ["Tremor / gemetar", ["tremor"]]
    ]},
    { h: "4. Emosi & tanda panas", o: [
      ["Mudah tersinggung", ["irritabel"]],
      ["Mudah meledak marah", ["marah"]],
      ["Wajah merah", ["wajah_merah"]],
      ["Mulut pahit", ["mulut_pahit"]],
      ["Haus", ["haus"]],
      ["Mulut/tenggorokan kering", ["mulut_kering"]],
      ["BAB keras", ["feses_keras"]],
      ["Urin sedikit & gelap", ["urin_gelap"]]
    ]},
    { h: "5. Pencernaan & dada", o: [
      ["Mual", ["mual"]],
      ["Nafsu makan kurang", ["napsu_kurang"]],
      ["Rasa lengket di mulut", ["mulut_lengket"]],
      ["Dada terasa sesak / tertekan", ["dada_tertekan"]]
    ]},
    { h: "6. Kondisi umum", o: [
      ["Mudah lelah", ["lelah"]],
      ["Wajah pucat", ["wajah_pucat"]],
      ["Daya ingat menurun", ["daya_ingat"]],
      ["Berdebar", ["palpitasi"]],
      ["Sulit memulai tidur", ["in_sulit_mulai"]],
      ["Sering terbangun malam", ["in_bangun_malam"]],
      ["Murung / depresi", ["depresi"]],
      ["Pinggang & lutut lemah", ["pinggang_lemah"]],
      ["Badan / tangan-kaki dingin", ["dingin_badan"]],
      ["Keringat malam", ["keringat_malam"]]
    ]},
    { h: "7. Lidah", hint: "Lihat warna badan, bentuk, dan selaput.", o: [
      ["Normal / sisi lebih merah", ["l_sisimerah"]],
      ["Merah", ["l_merah"]],
      ["Pucat", ["l_pucat"]],
      ["Kurus / tipis", ["l_kurus"]],
      ["Bengkak (gemuk)", ["l_bengkak"]],
      ["Selaput lengket", ["l_lengket"]],
      ["Selaput kuning kering", ["l_kuningkering"]],
      ["Tanpa selaput", ["l_tanpaselaput"]]
    ]},
    { h: "8. Nadi", o: [
      ["Senar / tegang (Wiry)", ["n_senar"]],
      ["Licin (Slippery)", ["n_licin"]],
      ["Cepat (Rapid)", ["n_cepat"]],
      ["Penuh (Full)", ["n_penuh"]],
      ["Halus (Fine)", ["n_halus"]],
      ["Seret (Choppy)", ["n_seret"]],
      ["Dalam (Deep)", ["n_dalam"]],
      ["Lemah (Weak)", ["n_lemah"]],
      ["Mengambang-kosong (Floating-Empty)", ["n_mengambangkosong"]]
    ]}
  ];

  window.__Q = Q;
  var CONTOH = ["0:0", "1:0", "1:1", "3:0", "3:1", "4:0", "4:2", "6:0", "7:0"];

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function label(id) { return F[id] ? F[id].t : id; }

  $("redflag").innerHTML = "<b>⚠ Rujuk medis dulu bila ada:</b><ul>" + C.redflags.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>";
  $("hepatitis").textContent = C.catatan;

  $("questions").innerHTML = Q.map(function (q, i) {
    return '<div class="q"><h3>' + esc(q.h) + '</h3>' + (q.hint ? '<p class="hint">' + esc(q.hint) + '</p>' : "") +
      '<div class="opts">' + q.o.map(function (o, j) {
        return '<label class="opt"><input type="checkbox" data-k="' + i + ':' + j + '">' + esc(o[0]) + '</label>';
      }).join("") + "</div></div>";
  }).join("");

  function selected() {
    var sel = {};
    document.querySelectorAll("#questions input:checked").forEach(function (inp) {
      var k = inp.dataset.k.split(":");
      Q[+k[0]].o[+k[1]][1].forEach(function (f) { sel[f] = true; });
    });
    return sel;
  }

  function toast(msg) {
    var d = document.createElement("div"); d.className = "toast"; d.textContent = msg;
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 3500);
  }

  $("btnReset").onclick = function () {
    document.querySelectorAll("#questions input").forEach(function (i) { i.checked = false; });
    $("hasil").classList.add("hidden"); $("hasil").innerHTML = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  $("btnContoh").onclick = function () {
    $("btnReset").onclick();
    CONTOH.forEach(function (k) { var i = document.querySelector('[data-k="' + k + '"]'); if (i) i.checked = true; });
  };
  $("pHamil").onchange = function () { if (!$("hasil").classList.contains("hidden")) $("btnHasil").onclick(); };

  $("btnHasil").onclick = function () {
    var sel = selected();
    if (Object.keys(sel).length < 3) { toast("Pilih minimal 3 temuan (termasuk lidah atau nadi bila bisa)."); return; }
    var ranked = E.rank(C, sel), top = ranked[0], p = top.pola;
    var hamil = $("pHamil").checked;
    var pts = E.parsePoints(p.t);
    var warn = E.safety(pts, { hamil: hamil }, PT), wmap = {};
    warn.forEach(function (w) { (wmap[w.kode] = wmap[w.kode] || []).push(w); });

    var rows = pts.map(function (pt) {
      var info = PT[pt.kode] || { py: "?", lok: "—" }, w = wmap[pt.kode] || [];
      var stop = w.some(function (x) { return x.level === "stop"; });
      return '<tr class="' + (stop ? "stop" : "") + '"><td><b>' + esc(pt.kode) + '</b><br><small>' + esc(info.py) + '</small></td>' +
        '<td class="m-' + pt.metode + '">' + METODE[pt.metode] + '</td><td>' + esc(info.lok) +
        w.map(function (x) { return '<div class="' + (x.level === "stop" ? "wstop" : "wcare") + '">' + (x.level === "stop" ? "⛔ " : "⚠ ") + esc(x.t) + "</div>"; }).join("") + "</td></tr>";
    }).join("");

    var cocok = top.cocok.map(function (x) { return '<li class="ok">' + esc(label(x.id)) + " <em>" + KAT[x.k] + "</em></li>"; }).join("");
    var kurang = top.kurang.filter(function (x) { return x.k !== "s"; }).map(function (x) {
      return '<li class="no">' + esc(x.alt.split("|").map(label).join(" / ")) + " <em>" + KAT[x.k] + "</em></li>";
    }).join("");
    var second = ranked[1];
    var dekat = second && top.persen - second.persen < 10;
    var moksa = { ya: "Dianjurkan", boleh: "Boleh", tidak: "Tidak dianjurkan" }[p.m];
    var nama = $("pNama").value;
    var tgl = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

    $("hasil").innerHTML =
      '<div class="print-head"><b>Rencana Terapi Akupunktur — Pusing/Vertigo</b> · ' + esc(tgl) + (nama ? " · Pasien: " + esc(nama) : "") + (hamil ? ' · <b class="red">HAMIL</b>' : "") + "</div>" +
      (top.persen < 40 ? '<div class="warn">Kecocokan di bawah 40%: data kurang, pola campuran, atau penyebab di luar bab ini. Lengkapi pemeriksaan atau pertimbangkan rujukan.</div>' : "") +
      '<div class="big"><div class="hhead"><div><div class="nm">' + esc(p.nama) + '</div><span class="en">' + esc(p.en) + '</span><div class="chips"><span>' + p.ep.join("</span><span>") + '</span></div></div>' +
      '<div class="pct">' + top.persen + "%<small>" + top.skor + "/" + top.max + " poin</small></div></div>" +
      '<div class="meter"><i style="width:' + top.persen + '%"></i></div>' +
      (dekat ? '<div class="warn">Pola kedua (<b>' + esc(second.pola.nama) + "</b>, " + second.persen + "%) hampir sama kuat: kemungkinan pola campuran. Periksa temuan yang belum dikonfirmasi.</div>" : "") +
      '<h4>Prinsip terapi</h4><p>' + esc(p.pr) + "</p>" +
      (p.cat ? '<p class="note">' + esc(p.cat) + "</p>" : "") +
      '<h3>Resep titik</h3><table class="pts"><thead><tr><th>Titik</th><th>Teknik</th><th>Lokasi &amp; peringatan</th></tr></thead><tbody>' + rows + "</tbody></table>" +
      (p.x ? "<p><b>Tambahan:</b> " + esc(p.x) + "</p>" : "") +
      "<p><b>Moksa:</b> " + esc(moksa) + (hamil ? " — hindari perut &amp; pinggang" : "") + "</p>" +
      (hamil ? '<div class="warn">' + esc(window.PREGNANCY_NOTE) + "</div>" : "") +
      '<div class="why"><div><h4>Mengapa pola ini</h4><ul>' + (cocok || "<li>—</li>") + '</ul></div><div><h4>Belum ditemukan (konfirmasi)</h4><ul>' + (kurang || "<li>—</li>") + "</ul></div></div>" +
      '<div class="ref"><b>Rujukan:</b> ' + esc(REF) + ' — pola "' + esc(p.en) + '" (gejala, lidah, nadi, prinsip terapi, dan titik). Verifikasi lokasi titik dengan atlas.</div></div>' +
      '<h3 class="noprint">Pola pembanding</h3><div class="cmp noprint">' + ranked.slice(1, 4).map(function (r) {
        return "<div><span>" + esc(r.pola.nama) + "</span><b>" + r.persen + "%</b></div>";
      }).join("") + "</div>" +
      '<div class="actions noprint"><button class="ghost" id="btnUbah">← Ubah jawaban</button><button class="primary" id="btnCetak">Cetak / simpan PDF</button></div>';

    $("hasil").classList.remove("hidden");
    $("hasil").scrollIntoView({ behavior: "smooth" });
    $("btnUbah").onclick = function () { $("form").scrollIntoView({ behavior: "smooth" }); };
    $("btnCetak").onclick = function () { try { window.print(); } catch (e) { toast("Buka di browser lalu tekan Ctrl+P."); } };
  };
})();
