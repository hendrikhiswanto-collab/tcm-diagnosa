// Keluhan ke-6: Pusing / vertigo (Maciocia, The Practice of Chinese Medicine, ed. 3, bab 18 Dizziness).
// Ditulis ulang dengan kata sendiri. Notasi sama dengan rules.js.
(function () {
  function P(o) { return o; }

  Object.assign(window.FEATURES, {
    tremor: { t: "Tremor / gemetar anggota gerak", p: ["penuh"] },
    pusing_posisi: { t: "Pusing ringan, terutama saat berubah posisi", p: ["kosong"] },
    otak_kosong: { t: "Pusing menetap dengan rasa kepala/otak kosong", p: ["kosong"] }
  });

  Object.assign(window.POINTS, {
    ST41: { py: "Jiexi", lok: "Tengah lipatan depan pergelangan kaki, di antara dua tendon ekstensor (hallucis & digitorum longus)." },
    GB39: { py: "Xuanzhong", lok: "3 cun di atas puncak maleolus lateral, tepi depan fibula." },
    GV17: { py: "Naohu", lok: "1,5 cun di atas GV16, tepat di atas protuberansia oksipitalis eksterna." }
  });

  window.COMPLAINTS.push(
    {
      id: "pusing_vertigo", nama: "Pusing / vertigo", en: "Dizziness", bab: 18,
      catatan: "Penting: \"Hati\" (Liver, Gan) dalam TCM adalah sistem fungsi (melancarkan Qi, menyimpan Darah, emosi), BUKAN organ hati secara anatomi. Pola \"Yang Hati naik\" tidak berarti hepatitis, dan pasien hepatitis tidak otomatis berpola Hati — diagnosis pola tetap dari gejala, lidah, dan nadi. Hepatitis tetap ditangani dokter; akupunktur sebagai pendamping. Pada pasien hepatitis B/C: wajib jarum sekali pakai, sarung tangan, dan pembuangan jarum di wadah tajam (penularan lewat darah).",
      redflags: [
        "Vertigo mendadak disertai bicara pelo, penglihatan ganda, wajah/anggota gerak lemah, atau sulit berjalan (curiga stroke)",
        "Disertai sakit kepala hebat mendadak, atau setelah trauma kepala",
        "Penurunan pendengaran mendadak satu sisi",
        "Pingsan, nyeri dada, atau berdebar tidak teratur",
        "Pada pasien hepatitis: kulit/mata kuning bertambah, urin seperti teh pekat, perut membesar, bingung/mengantuk berlebihan — rujuk segera"
      ],
      pola: [
        P({ id: "yang_hati_vt", nama: "Yang Hati naik", en: "Liver-Yang rising", ep: ["Interior", "Panas", "Penuh"],
          u: ["pusing", "irritabel", "kronis"], s: ["tinitus", "wajah_merah", "marah", "sk_samping", "in_bangun_malam", "mulut_kering"],
          l: ["l_sisimerah"], n: ["n_senar"],
          pr: "Menenangkan Hati, menurunkan Yang Hati; menutrisi Yin Hati dan Ginjal bila menjadi akar.",
          t: "LR3:R GB20:R TE5:R GV16:R SI3:R PC6:R LR8:T KI3:T SP6:R", m: "tidak",
          cat: "Menurut Maciocia, ini penyebab pusing yang paling sering." }),
        P({ id: "api_hati_vt", nama: "Api Hati", en: "Liver-Fire", ep: ["Interior", "Panas", "Penuh"],
          u: ["pusing", "mulut_pahit", "wajah_merah"], s: ["haus", "feses_keras", "urin_gelap", "marah", "tinitus", "mata_merah", "irritabel"],
          l: ["l_merah", "l_kuningkering"], n: ["n_senar", "n_cepat", "n_penuh"],
          pr: "Menenangkan Hati, menyingkirkan Api Hati.",
          t: "LR2:R LR3:R GB20:R TE5:R GV16:R PC6:R SP6:R", m: "tidak" }),
        P({ id: "angin_hati_vt", nama: "Angin Hati", en: "Liver-Wind", ep: ["Interior", "Netral", "Penuh"],
          u: ["vertigo", "tremor"], s: ["pusing", "irritabel", "tinitus", "sk_samping"],
          l: [], n: ["n_senar"],
          pr: "Menenangkan Hati, memadamkan Angin; menutrisi Yin/Darah bila menjadi akar.",
          t: "LR3:R GB20:R GV16:R SI3:R TE5:R LR8:T KI3:T", m: "tidak",
          cat: "Vertigo + tremor/hilang keseimbangan: singkirkan dulu penyebab neurologis (lihat tanda bahaya)." }),
        P({ id: "dahak_keruh_vt", nama: "Dahak keruh di kepala", en: "Turbid Phlegm in the head", ep: ["Interior", "Netral", "Penuh"],
          u: ["pusing", "sk_berat", "sk_muzzy"], s: ["pandangan_kabur", "dada_tertekan", "mual", "napsu_kurang", "mulut_lengket", "sk_pagi"],
          l: ["l_bengkak", "l_lengket"], n: ["n_licin"],
          pr: "Mengeringkan Lembap, mengeringkan Dahak, menguatkan Limpa, menyelaraskan Lambung.",
          t: "CV12:T ST36:T SP3:T BL20:T BL21:T CV9:R SP9:R ST40:R ST41:R LI4:R ST8:E GV20:E", m: "boleh" }),
        P({ id: "yang_hati_dahak_vt", nama: "Yang Hati naik dengan Dahak di kepala", en: "Liver-Yang rising with Phlegm in the head", ep: ["Interior", "Panas", "Penuh"],
          u: ["vertigo", "sk_berat", "irritabel"], s: ["tinitus", "marah", "sk_muzzy", "pandangan_kabur", "dada_tertekan", "mual", "mulut_lengket", "tremor"],
          l: ["l_bengkak", "l_lengket"], n: ["n_senar", "n_licin"],
          pr: "Menurunkan Yang Hati, menutrisi Ginjal, mengeringkan Dahak, menguatkan Limpa; padamkan Angin bila perlu.",
          t: "LR3:E GB20:E GV16:E LR8:T KI3:T LI4:E ST40:E CV9:E SP9:E ST8:E CV12:T BL20:T", m: "tidak" }),
        P({ id: "qi_darah_def_vt", nama: "Defisiensi Qi & Darah", en: "Qi and Blood deficiency", ep: ["Interior", "Netral", "Kosong"],
          u: ["pusing_posisi", "lelah", "wajah_pucat"], s: ["daya_ingat", "in_sulit_mulai", "palpitasi", "depresi", "napsu_kurang"],
          l: ["l_pucat", "l_kurus"], n: ["n_seret|n_halus"],
          pr: "Menguatkan Qi, menutrisi Darah, menguatkan Lambung dan Limpa.",
          t: "ST36:T SP6:T CV12:T BL20:T BL21:T GV20:T CV6:T BL15:T", m: "ya" }),
        P({ id: "esens_ginjal_vt", nama: "Defisiensi Esens Ginjal", en: "Kidney-Essence deficiency", ep: ["Interior", "Netral", "Kosong"],
          u: ["otak_kosong", "tinitus", "pinggang_lemah"], s: ["depresi", "lelah", "in_bangun_malam", "daya_ingat", "dingin_badan", "keringat_malam"],
          l: ["l_pucat|l_tanpaselaput"], n: ["n_dalam|n_mengambangkosong", "n_lemah|n_halus"],
          pr: "Menguatkan Yang Ginjal atau menutrisi Yin Ginjal, memperkuat Esens, menutrisi Lautan Sumsum.",
          t: "CV4:T KI3:T BL23:T BL52:T SI3:T BL62:T GV16:T GV20:T GV17:T GB39:T", x: "Moksa bila defisiensi Yang Ginjal (pucat, dingin, nadi dalam-lemah).", m: "boleh" })
      ]
    }
  );
})();
