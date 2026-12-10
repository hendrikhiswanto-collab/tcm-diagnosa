# TCM Vertigo — alat bantu diagnosis & terapi akupunktur

Web app statis (HTML + JavaScript, tanpa server, tanpa login) untuk membantu terapis menangani pasien **pusing/vertigo** dengan metode Traditional Chinese Medicine (TCM): **8 pertanyaan pemeriksaan → 1 pola teratas → prinsip terapi → resep titik akupunktur**, lengkap dengan rujukan bab.

**Coba langsung:** https://hendrikhiswanto-collab.github.io/tcm-diagnosa/

> **Alat bantu, bukan pengganti penilaian klinis.** Hasil adalah usulan berbasis aturan dari literatur. Terapis tetap yang memutuskan. Tidak ada data pasien yang dikirim ke mana pun — semua diproses di browser.

## Fokus: pusing / vertigo

Tampilan utama (`index.html`) hanya untuk pusing/vertigo: satu layar, 8 pertanyaan (jenis pusing, waktu & pemicu, kepala-telinga-mata, emosi & tanda panas, pencernaan, kondisi umum, lidah, nadi). Hasilnya 1 pola teratas dari 7 pola Maciocia bab 18, beserta pola pembanding bila skornya berdekatan.

Modul 5 keluhan lain tetap tersimpan di `lengkap.html` (tidak ditautkan dari tampilan utama).

## Basis aturan

| Keluhan | Jumlah pola | Rujukan (Maciocia, *The Practice of Chinese Medicine*, ed. 3) |
|---|---|---|
| Sakit kepala | 14 | Bab 25 Headaches |
| Insomnia | 12 | Bab 28 Insomnia |
| Kecemasan | 9 | Bab 5 Anxiety |
| Nyeri ulu hati | 12 | Bab 21 Epigastric Pain |
| Nyeri punggung bawah | 5 + pemilihan titik per lokasi | Bab 30 Lower Backache |
| Pusing / vertigo | 7 | Bab 18 Dizziness |

Total 59 pola, ±100 titik dengan lokasi ringkas dan peringatan keamanan.

## Diagram alur

```mermaid
flowchart TD
    A[Pasien pusing / vertigo] --> B{Tanda bahaya?}
    B -- Ya --> R[Rujuk ke dokter / layanan medis]
    B -- Tidak --> C[8 pertanyaan pemeriksaan:<br/>jenis pusing, pemicu, gejala penyerta,<br/>lidah, nadi]
    C --> D[Mesin aturan menghitung skor tiap pola<br/>gejala utama ×3, lidah ×2, nadi ×2, penyerta ×1]
    D --> F[1 pola teratas dari 7 pola bab 18 + %<br/>+ alasan, temuan yang perlu dikonfirmasi,<br/>peringatan bila pola kedua berdekatan]
    F --> G{Terapis menilai:<br/>setuju dengan pola?}
    G -- Tidak --> C
    G -- Ya --> H[Rencana terapi + rujukan bab:<br/>prinsip terapi, resep titik + teknik<br/>tonifikasi / reduksi / netral, moksa]
    H --> S[Cek keamanan otomatis:<br/>kehamilan, titik berisiko]
    S --> P[Cetak / simpan PDF untuk rekam medis]
```

## Cara pakai

1. Buka link app di HP/tablet/laptop. Isi kode pasien. **Centang "hamil" bila relevan** — titik terlarang ditandai merah.
2. Baca kotak **tanda bahaya** (merah). Bila ada, rujuk dulu.
3. Baca kotak biru: "Hati" dalam TCM bukan organ hati/hepatitis.
4. Ketuk jawaban yang sesuai di 8 pertanyaan (boleh lebih dari satu per pertanyaan). Tombol *Isi contoh* untuk mencoba.
5. Ketuk **Lihat hasil**: pola teratas + %, prinsip terapi, resep titik (teknik, lokasi, peringatan), moksa, alasan pemilihan, temuan yang perlu dikonfirmasi, dan rujukan bab.
6. **Cetak / simpan PDF** untuk catatan.

## Cara kerja skor

Setiap pola punya daftar temuan berbobot: gejala utama (3), lidah (2), nadi (2), gejala penyerta (1). Skor = poin yang cocok ÷ poin maksimum pola. Bila tidak ada satu pun gejala utama yang cocok, skor dikali 0,6 supaya pola tidak naik hanya karena lidah/nadi. Bila skor tertinggi < 40%, app memberi peringatan bahwa data kurang atau kasus di luar basis aturan.

## Struktur kode

```
index.html        tampilan utama: vertigo, 1 layar
js/vertigo-app.js logika tampilan vertigo (8 pertanyaan → pemetaan temuan)
lengkap.html      versi 6 keluhan (disembunyikan)
css/style.css     gaya + tata letak cetak
js/features.js    kosakata temuan (gejala, lidah, nadi) + tag Delapan Prinsip
js/rules.js       basis aturan: keluhan → pola → bobot temuan → prinsip → titik
js/rules-vertigo.js  keluhan ke-6 (pusing/vertigo), contoh modul tambahan
js/points.js      kamus titik: nama pinyin, lokasi, flag kehamilan/kehati-hatian
js/engine.js      fungsi skor (bisa diuji di Node)
js/app.js         alur antarmuka versi lengkap
```

Menambah keluhan baru = menambah satu objek di `js/rules.js` (dan temuan baru di `js/features.js`).

## Batasan yang perlu diketahui

- **"Hati" (Liver) dalam TCM ≠ organ hati secara medis.** Pola "Yang Hati naik" tidak berarti hepatitis, dan hepatitis tidak otomatis berarti pola Hati. Penyakit medis (mis. hepatitis) tetap ditangani dokter.
- Basis aturan hanya mencakup 6 keluhan; pola campuran dinilai terpisah, bukan digabung.
- Untuk nyeri punggung bawah, buku tidak memberi resep titik per pola; resep di app disusun dari bagian umum akupunktur bab 30 dan ditandai "turunan".
- Lokasi titik ditulis ringkas; verifikasi dengan atlas dan palpasi.
- Aturan ditulis ulang dengan kata sendiri dari sumber berhak cipta, bukan kutipan.

## Sumber

- Maciocia, G. *The Practice of Chinese Medicine*, 3rd ed. Elsevier.
- Ching, N. & Halpin, J. *The Art and Practice of Diagnosis in Chinese Medicine* (kerangka 4 pilar pemeriksaan).
