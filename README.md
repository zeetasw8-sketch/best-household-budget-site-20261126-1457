# Rumah Tangga — Anggaran Keluarga Indonesia

Situs anggaran rumah tangga statis untuk keluarga Indonesia: dasbor, perencana
anggaran, pelacak pengeluaran, tagihan rutin, target tabungan, laporan, dan
panduan 50/30/20. Semua halaman bekerja — slider anggaran, form tambah
pengeluaran, filter dan urutan, tombol lunas tagihan, dan setoran tabungan —
dengan data tersimpan di localStorage, sepenuhnya luring.

## Keluarga contoh

Keluarga Santoso (2 dewasa + 2 anak, Jakarta), penghasilan Rp 8.500.000/bulan
(gaji Rp 7.500.000 + usaha sampingan Rp 1.000.000). Semua angka saling cocok:
anggaran berjumlah tepat Rp 8.500.000; daftar 26 pengeluaran November 2026
berjumlah Rp 6.960.000 dan sama dengan total tiap kategori; tagihan
Rp 3.185.000 (lunas Rp 2.535.000, belum Rp 650.000); setoran tabungan
Rp 1.500.000/bulan dibagi ke 4 target. Data ini fiktif, untuk demonstrasi.

## Menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

## Menyerahkan (harness make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke `/output` dan menulis
`/output/dossier.json` dengan `buildDossier` dari `vendor/makefun-frontend.ts`.

## Struktur

- `app/index.html` — kerangka + navigasi
- `app/style.css` — seluruh gaya (font sistem, tanpa jaringan)
- `app/data.js` — data contoh, state + localStorage, semua hitungan
- `app/views.js` — tujuh halaman
- `app/charts.js` — grafik SVG (donat, batang perbandingan, tren)
- `app/main.js` — router hash + pengawatan kontrol
- `screenshots/` — 4 tangkapan layar situs yang sedang berjalan

## Lisensi

MIT — lihat `LICENSE`.
