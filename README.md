# TCM Diagnosa — alat bantu diagnosis & terapi akupunktur

Web app statis (HTML + JavaScript, tanpa server, tanpa login) untuk membantu terapis bergerak cepat dari **pemeriksaan → pola Zang-Fu → prinsip terapi → resep titik akupunktur**, dengan metode Traditional Chinese Medicine (TCM).

**Coba langsung:** https://hendrikhiswanto-collab.github.io/tcm-diagnosa/

> **Alat bantu, bukan pengganti penilaian klinis.** Hasil adalah usulan berbasis aturan dari literatur. Terapis tetap yang memutuskan. Tidak ada data pasien yang dikirim ke mana pun — semua diproses di browser.

## Cakupan versi 1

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
    A[1. Data pasien + keluhan utama] --> B{Tanda bahaya?}
    B -- Ya --> R[Rujuk ke dokter / layanan medis]
    B -- Tidak --> C[2. Pemeriksaan 4 pilar:<br/>tanya gejala, lihat lidah, raba nadi<br/>+ lokasi nyeri bila relevan]
    C --> D[Mesin aturan menghitung skor tiap pola<br/>gejala utama ×3, lidah ×2, nadi ×2, penyerta ×1]
    C --> E[Profil Delapan Prinsip<br/>Eksterior/Interior, Panas/Dingin, Penuh/Kosong]
    D --> F[3. Tiga pola teratas + % kecocokan<br/>+ temuan cocok / yang perlu dikonfirmasi]
    E --> F
    F --> G{Terapis memilih pola}
    G --> H[4. Rencana terapi:<br/>prinsip terapi, resep titik + teknik<br/>tonifikasi / reduksi / netral, moksa]
    H --> S[Cek keamanan otomatis:<br/>kehamilan, titik berisiko]
    S --> P[Cetak / simpan PDF untuk rekam medis]
```

## Cara pakai

1. Buka link app. Isi nama/kode pasien, usia, jenis kelamin. **Centang "hamil" bila relevan** — titik terlarang akan ditandai merah.
2. Pilih keluhan utama.
3. Baca kotak **tanda bahaya**. Bila ada, rujuk dulu.
4. Centang gejala yang ditemukan, lalu kondisi lidah dan nadi. Untuk sakit kepala dan nyeri punggung, centang juga lokasi nyeri. (Tombol *Isi kasus contoh* untuk mencoba.)
5. Klik **Analisis pola**. Lihat 3 pola teratas, persentase, dan temuan yang *belum ditemukan* — tanyakan/periksa ulang itu untuk memastikan.
6. Pilih pola → muncul **rencana terapi**: prinsip, titik, teknik, lokasi titik, moksa, titik tambahan.
7. Tulis catatan, lalu **Cetak / simpan PDF**.

## Cara kerja skor

Setiap pola punya daftar temuan berbobot: gejala utama (3), lidah (2), nadi (2), gejala penyerta (1). Skor = poin yang cocok ÷ poin maksimum pola. Bila tidak ada satu pun gejala utama yang cocok, skor dikali 0,6 supaya pola tidak naik hanya karena lidah/nadi. Bila skor tertinggi < 40%, app memberi peringatan bahwa data kurang atau kasus di luar basis aturan.

## Struktur kode

```
index.html        tampilan 4 langkah
css/style.css     gaya + tata letak cetak
js/features.js    kosakata temuan (gejala, lidah, nadi) + tag Delapan Prinsip
js/rules.js       basis aturan: keluhan → pola → bobot temuan → prinsip → titik
js/rules-vertigo.js  keluhan ke-6 (pusing/vertigo), contoh modul tambahan
js/points.js      kamus titik: nama pinyin, lokasi, flag kehamilan/kehati-hatian
js/engine.js      fungsi skor (bisa diuji di Node)
js/app.js         alur antarmuka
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
