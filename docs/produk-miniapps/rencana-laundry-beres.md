# Rencana Kerja: Laundry Beres

> **Untuk agen pelaksana:** WAJIB pakai superpowers:subagent-driven-development atau superpowers:executing-plans, tugas demi tugas. Langkah memakai kotak centang (`- [ ]`).
> **Status: MENUNGGU REVIEW PEMILIK. Jangan mulai membangun sebelum pemilik setuju.**

**Tujuan:** PWA "Laundry Beres" (mode 1 HP offline + mode tim 2 HP tersinkron) yang dijual Rp99rb di toko Scalev miniapps, dibuka lewat gerbang aktivasi Worker yang sudah ada.

**Arsitektur:** Aplikasi statis di `paket-umkm/laundry/` (HTML + JS biasa, IndexedDB), disajikan oleh Worker `mini-apps` yang sama di belakang cookie aktivasi. Logika hitung dipisah ke modul murni supaya bisa dites di Node. Sinkron mode tim = satu endpoint Worker `/laundry/sinkron` yang menyimpan catatan ke D1, dengan nomor revisi server sebagai kursor.

**Teknologi:** HTML/CSS/JS tanpa framework (gaya app kuliner), IndexedDB, service worker, Cloudflare Workers + D1 + KV (gerbang lama), `node --test` untuk logika, Playwright (Chromium terpasang) untuk tes layar HP 360×740.

**Spec:** [`design-paket-laundry.md`](design-paket-laundry.md). Basis kode: branch `claude/pensive-clarke-yvhmzh` (`paket-umkm/app/`, `paket-umkm/mini/`).

## Batasan global
- Bahasa antarmuka: Indonesia sehari-hari, pendek. Uang format `Rp12.500`.
- Tanpa library/framework baru di aplikasi. Tanpa domain; tetap `*.workers.dev`. Tanpa biaya bulanan (paket gratis Cloudflare).
- Mode 1 HP: setelah aktivasi, **nol** request ke server selama dipakai.
- Nomor nota: `<huruf perangkat>-<4 digit>` (contoh `A-0001`, `B-0001`).
- Foto: kompres ke ≤ ~100 KB, tidak pernah dikirim ke server.
- Bonus (`alat/*.html`) dimuat hanya saat dibuka; tidak masuk cache awal service worker.
- Materi jualan: tanpa harga coret, tulis "harga perkenalan"; tanpa klaim "satu-satunya" / "pasti tidak bisa curang".
- Sebelum deploy Worker: tarik dulu video dari KV (catatan lama di `RANGKUMAN-PAKET-UMKM.md`), karena `[site]` deploy menimpa isi bucket.
- Rahasia (RAHASIA, ADMIN_KUNCI, SCALEV_KEY) tidak boleh masuk repo. Jangan commit `.wrangler/state`.

## Batas gratis Cloudflare & perkiraan pemakaian
| Layanan | Batas gratis | Catatan |
|---|---|---|
| Workers | 100.000 request/hari, 10 ms CPU/request | File statis dari Workers Sites juga dihitung request. |
| D1 | 5 juta baris dibaca/hari, 100.000 baris ditulis/hari, 5 GB total, 500 MB per database, 10 database, 50 query per request | Lewat batas → query gagal sampai reset 00:00 UTC (07.00 WIB). [Sumber](https://developers.cloudflare.com/d1/platform/limits/), [penegakan](https://developers.cloudflare.com/changelog/post/2026-09-01-d1-free-tier-limit-enforcement/) |
| KV (gerbang lama) | 100.000 baca/hari, 1.000 tulis/hari | Endpoint sinkron **tidak** membaca KV per request (cukup cek tanda tangan cookie). |

Angka Workers/KV dari dokumentasi Cloudflare; cek ulang di dashboard sebelum rilis.

**Perkiraan per pembeli/hari:**
- **Mode 1 HP**: ±5–20 request (buka pertama/update file; sisanya dari cache SW). D1: 0.
- **Mode tim (2 HP, buka 12 jam)**: sinkron saat ada perubahan + tiap 2 menit + saat aplikasi dibuka ≈ 2 × 360 = **±750 request**. D1: ±60 nota × ±4 perubahan ≈ **±300 baris ditulis**, baca ±2.000 baris (tarik hanya yang berubah, pakai indeks).
- **Kapasitas gratis kira-kira**: ±120 tim aktif per hari (pembatas: request Workers), atau ratusan ribu pembeli mode 1 HP. D1 bukan pembatas (100.000 tulis ÷ 300 ≈ 330 tim).
- Kalau lewat: jarangkan sinkron (5 menit) atau naik ke Workers Paid (±US$5/bulan). Keputusan pemilik, bukan bagian rencana ini.

## Fokus review (input yang paling mungkin bikin masalah)
1. **Dua HP offline lalu online bersamaan dan mengubah nota yang sama**: catatan terakhir (waktu ubah terbaru) menang, keduanya masuk riwayat; nomor nota tidak bentrok. → tes di Tugas 6.
2. **Kuota D1/Workers habis atau WiFi memblokir workers.dev**: aplikasi tetap jalan offline, tampil "Belum tersinkron, coba data seluler", antrean dikirim ulang nanti. → tes di Tugas 6.
3. **Berat desimal dengan koma** ("4,3") dan nol/negatif: dibaca sebagai 4,3; berat ≤ 0 ditolak. → tes di Tugas 2.
4. **Memori HP penuh karena foto**: foto gagal disimpan tidak menggagalkan nota; ada info ukuran foto + tombol hapus foto lama. → tes di Tugas 3.
5. **HP diganti / reset perangkat**: HP baru dapat huruf baru (C), tarik semua data dari server, nomor lama tetap unik. → tes di Tugas 6.

---

## Peta file
```
paket-umkm/laundry/
  index.html          kerangka + tampilan (diturunkan dari paket-umkm/app/index.html)
  app.js              tampilan & alur (kasir, status, daftar, laporan, pengaturan)
  db.js               IndexedDB: simpan/baca/antrean sinkron/riwayat
  hitung.js           fungsi murni: harga, pembulatan, HPP, laba, titik impas, pengingat
  sinkron.js          klien sinkron mode tim
  foto.js             kompres & hapus otomatis foto
  sw.js, manifest.webmanifest, ikon/
  alat/kalkulator.html, simulasi.html, poster.html, sk.html, stamp.html
  tes/hitung.test.mjs (node --test), tes/hp.spec.mjs (Playwright 360×740)
paket-umkm/mini/cf/
  worker.js           + paket 'laundry', + /laundry/sinkron, + huruf perangkat
  schema-laundry.sql  tabel D1
  wrangler.toml       + binding D1 "LAUNDRY_DB"
paket-umkm/mini/build.py  + salin laundry/ ke dist/laundry/
docs/produk-miniapps/ panduan-laundry-beres-1.md / -2.md → PDF
```

Kriteria "lolos di HP" setiap tugas: Playwright dengan viewport 360×740 (`tes/hp.spec.mjs`), ditambah pemilik membuka link pratinjau di HP sendiri.

---

## TAHAP A — INTI

### Tugas 1: Kerangka PWA + data + mode
**File:** buat `index.html`, `app.js`, `db.js`, `sw.js`, `manifest.webmanifest`, `ikon/`; tes `tes/hp.spec.mjs`.
**Antarmuka (dihasilkan):**
- `db.buka(): Promise<void>`; `db.ambil(jenis, id)`; `db.semua(jenis): Promise<Array>`; `db.simpan(jenis, obj)` (mengisi `obj.ubah = Date.now()`, `obj.olehPerangkat`, menambah ke antrean sinkron kalau mode tim, menulis riwayat).
- Jenis data: `nota`, `pelanggan`, `layanan`, `kas`, `karyawan`, `setoran`, `riwayat`, `atur` (satu catatan id `'atur'`).
- `atur = {mode:'satu'|'tim', huruf:'A', nomorBerikut:1, profil:{…}, pembulatan:0.5, minKg:3, aturanNota:'…', template:{…}}`.
- Ambil kerangka dari `paket-umkm/app/index.html`: `applyPrefs`, `head`/`setTab`, gaya, `strukPNG`/`printStruk`/`shareStruk`, `cadanganBox`. Buang Supabase.
- [ ] Tes: buka di 360×740 → judul "Laundry Beres" tampil, tidak ada scroll horizontal, `navigator.serviceWorker.controller` aktif setelah reload, mode offline (Playwright `setOffline(true)`) → reload tetap tampil.
- [ ] Jalankan tes → GAGAL. Bangun. Jalankan → LULUS. Commit.

### Tugas 2: Kasir
**File:** `hitung.js`, `app.js`; tes `tes/hitung.test.mjs`, `tes/hp.spec.mjs`.
**Antarmuka:**
- `bacaBerat(teks: string): number|null` — "4,3"→4.3, "4.3"→4.3, "0"/"-1"/"abc"→null.
- `bulatkan(kg: number, langkah: number): number` — naik ke kelipatan langkah (`bulatkan(4.3,0.5)=4.5`, `bulatkan(4.5,0.5)=4.5`, langkah 0 = tanpa pembulatan). Hati-hati galat pecahan: bulatkan ke 3 desimal dulu.
- `hargaItem(item, layanan, atur): number` — kiloan: `max(bulatkan(kg), minKg) × harga`; satuan/paket: `q × harga`; express: `+ biaya express`.
- `totalNota(nota, atur): {subtotal, diskon, ongkir, total, dibayar, sisa, statusBayar:'lunas'|'dp'|'belum'}`.
- `nomorNota(atur): string` → `'A-0001'` lalu menaikkan `nomorBerikut`.
- Data nota: `{id, no, pelangganId, nama, wa, tgl, selesai, items[{layananId, nama, satuan, harga, kg?, q?, express}], potong:{kemeja:3,…}, kondisi:[…], fotoTerima:[idFoto], status, bayar:[{tgl, jml, metode, oleh}], diskon, ongkir, ket, oleh}`.
- Nota WA (`notaTeks(nota, atur): string`) dan cetak (`strukPNG` dari kuliner) memuat aturan ganti rugi + aturan 30 hari.
- [ ] Tes unit: `bulatkan(4.3,0.5)===4.5`; `hargaItem` 2 kg dengan minKg 3 @7000 → 21000; express +5000; `totalNota` DP 10000 dari 21000 → `sisa 11000, statusBayar 'dp'`; `bacaBerat('4,3')===4.3`; `bacaBerat('0')===null`; `nomorNota` dua kali → `A-0001`, `A-0002`.
- [ ] Tes HP: isi nota 4,3 kg kiloan → total sesuai `bulatkan`; tombol "Kirim WA" membuka `https://wa.me/62…?text=` yang memuat nomor nota dan aturan 30 hari.
- [ ] GAGAL → bangun → LULUS → commit.

### Tugas 3: Anti tertukar + foto
**File:** `foto.js`, `app.js`, `hitung.js`; tes keduanya.
**Antarmuka:**
- `foto.kompres(file: File): Promise<Blob>` — kanvas, lebar maks 1000 px, JPEG, turunkan kualitas sampai ≤ 100 KB (batas bawah kualitas 0.4).
- `foto.simpan(blob): Promise<id>`, `foto.hapusLama(hari=30)` — hapus foto nota berstatus Diambil > 30 hari kalau opsi aktif. Penyimpanan foto terpisah (`foto` store), tidak masuk antrean sinkron.
- `cocokPotong(terima: object, serah: object): {cocok: boolean, selisih: object}`.
- Label: `labelTeks(nota)` → kode nota + nama + jumlah potong (untuk cetak/tulis).
- [ ] Tes unit: `cocokPotong({kemeja:3},{kemeja:2})` → `cocok:false, selisih:{kemeja:-1}`.
- [ ] Tes HP: unggah gambar 3 MB → tersimpan ≤ 100 KB; status "Diambil" terkunci sampai hitung ulang cocok; penyimpanan penuh (stub `put` gagal) → nota tetap tersimpan + pesan "Foto gagal disimpan".
- [ ] GAGAL → bangun → LULUS → commit.

### Tugas 4: Status, kabar WA, anti kabur
**File:** `app.js`, `hitung.js`.
**Antarmuka:**
- Status: `['Diterima','Dicuci','Disetrika','Siap diambil','Diambil']` (dari `laundry.js` 45 apps, ditambah Disetrika).
- `terlambat(nota, sekarang): boolean` (status < Siap dan `sekarang > selesai`).
- `pengingatJatuh(nota, sekarang): 3|7|30|null` — hari sejak "Siap diambil" (atau sejak nota untuk belum lunas); hanya tingkat yang belum dikirim (`nota.ingat = [3,…]`).
- Template WA tiga tingkat ada di `atur.template` (bisa diedit owner).
- [ ] Tes unit: siap 7 hari lalu, `ingat:[3]` → 7; siap 2 hari lalu → null; nota lewat `selesai` berstatus Dicuci → `terlambat` true.
- [ ] Tes HP: daftar "Belum diambil" terurut terlama; ketuk "Kabari siap" → link WA; nota terlambat bertanda merah.
- [ ] GAGAL → bangun → LULUS → commit.

### Tugas 5: Karyawan, hak akses, riwayat, setoran
**File:** `app.js`, `db.js`, `hitung.js`.
**Antarmuka:**
- `karyawan = {id, nama, peran:'owner'|'admin', pinHash}` (SHA-256 dari PIN + id; PIN 4–6 digit). Layar kunci PIN saat buka aplikasi kalau ada >1 karyawan.
- `boleh(peran, aksi): boolean` — admin ditolak untuk `hapusNota`, `ubahHarga`, `ubahAturan`, `lihatLaba`.
- `db.simpan` menulis `riwayat {id, waktu, oleh, jenis, idData, sebelum, sesudah}`; riwayat tidak bisa diubah/dihapus dari antarmuka.
- `setoranHarian(nota[], kas[], tgl, oleh): {menurutApp, diLaci, selisih}`.
- [ ] Tes unit: `boleh('admin','hapusNota')===false`; `setoranHarian` tunai 50000, laci 45000 → selisih −5000.
- [ ] Tes HP: login admin → tombol hapus nota & menu laba tidak tampil; ubah nota → muncul di Riwayat dengan sebelum–sesudah.
- [ ] GAGAL → bangun → LULUS → commit.

### Tugas 6: Gerbang Worker + sinkron D1 (mode tim)
**File:** `paket-umkm/mini/cf/worker.js`, `schema-laundry.sql`, `wrangler.toml`, `paket-umkm/mini/build.py`, `laundry/sinkron.js`; tes `cf/tes-sinkron.mjs` (wrangler dev lokal, D1 lokal) + `tes/hp.spec.mjs`.
**Antarmuka:**
- `paketDari(od)` mengenali produk Scalev Laundry Beres (ID produk dari env `LAUNDRY_PRODUK`, diisi di Tugas 13) → paket `'laundry'`. `boleh(tok, path)`: paket laundry hanya boleh `laundry/**`. `halamanMember('laundry')` → `/laundry/`.
- Huruf perangkat: `rec.huruf = {[dev]: 'A'}`; perangkat baru dapat huruf berikutnya yang belum pernah dipakai (A, B, C, …), disimpan walau perangkat dilepas. Huruf dikirim ke aplikasi lewat `GET /laundry/saya` → `{huruf, perangkatKe, mode}`.
- Skema D1:
  ```sql
  CREATE TABLE catatan (toko TEXT, jenis TEXT, id TEXT, data TEXT, ubah INTEGER,
    perangkat TEXT, hapus INTEGER DEFAULT 0, rev INTEGER,
    PRIMARY KEY (toko, jenis, id));
  CREATE INDEX catatan_rev ON catatan (toko, rev);
  CREATE TABLE toko_rev (toko TEXT PRIMARY KEY, rev INTEGER);
  ```
- `POST /laundry/sinkron` body `{sejak: number, kirim: [{jenis,id,data,ubah,hapus}]}` → `{rev: number, terima: [...]}`. Identitas: `toko = tok.o` dari cookie (cek HMAC saja, tanpa baca KV). Tulis hanya kalau `ubah` baru > `ubah` lama (yang terakhir diubah menang). Naikkan `toko_rev` sekali per request, beri `rev` itu ke semua baris yang ditulis. Batasi `kirim` ≤ 200 baris dan body ≤ 256 KB; batasi 50 query/request (pakai `db.batch`).
- Klien: `sinkron.jalan()` dipanggil saat buka, saat `visibilitychange` ke terlihat, 5 detik setelah perubahan, dan tiap 2 menit. Hanya di mode tim. Gagal (jaringan/429/5xx) → antrean tetap, status "Belum tersinkron — coba data seluler"; jangan pernah memblokir kasir.
- Mode: aktivasi pertama → `mode:'satu'`. Owner pindah ke mode tim di Pengaturan → unggah semua data; HP kedua aktivasi dengan nomor pesanan yang sama → tarik semua (`sejak:0`).
- [ ] Tes Worker lokal: dua "perangkat" kirim nota `A-0001` dan `B-0001` → keduanya ada; dua kirim id sama dengan `ubah` 100 vs 200 → data `ubah 200` yang tersimpan; tarik `sejak` = rev lama → hanya baris baru; cookie palsu → 401; `kirim` 201 baris → 413.
- [ ] Tes Worker lokal: perangkat ketiga setelah reset → huruf `C`.
- [ ] Tes HP (dua konteks Playwright ke wrangler dev): keduanya offline, masing-masing buat nota → online → dalam ≤ 2 menit keduanya melihat 2 nota (`A-0001`, `B-0001`); endpoint dipaksa 503 → kasir tetap bisa simpan nota dan status "Belum tersinkron" tampil.
- [ ] GAGAL → bangun → LULUS → commit. **Deploy ke workers.dev hanya setelah pemilik setuju** (dan video KV sudah ditarik).

### Tugas 7: Keuangan & laporan
**File:** `hitung.js`, `app.js`.
**Antarmuka:**
- Buku kas dari kuliner (`vKas`, `kasDialog`, `inPeriod`); pemasukan otomatis dari `nota.bayar`.
- `hppPerKg(biayaBulanan: {listrik, air, deterjen, pewangi, plastik, gas}, totalKg): number`.
- `labaBulan({omzet, kg, hppKg, biayaTetap, kerugian}): number` = omzet − kg×hppKg − biayaTetap − kerugian.
- `titikImpas({hargaRataKg, hppKg, biayaTetap, kgSudah}): {kgPerlu, kgSisa}`.
- Laporan harian/bulanan: omzet, kg, layanan terlaris, pelanggan teratas; ekspor Excel (pakai `xlsx` dari kuliner).
- [ ] Tes unit: biaya 1.200.000 / 600 kg → `hppPerKg` 2000; harga rata 7000, hpp 2000, biaya tetap 3.000.000 → `kgPerlu` 600.
- [ ] Tes HP: login admin → menu Laporan laba tidak tampil; owner → angka sesuai data contoh.
- [ ] GAGAL → bangun → LULUS → commit.

### Tugas 8: Pelanggan, deposit, pengaturan, cadangan
**File:** `app.js`, `db.js`.
**Antarmuka:**
- `pelanggan = {id, nama, wa, saldo, catatan}`; `bayarPakaiSaldo(pelanggan, nota, jml)` menolak kalau saldo kurang.
- Pengaturan: profil, daftar layanan (bawaan dari `laundry.js`: kiloan 7000/kg 2 hari, cuci kering lipat 5000/kg, express), pembulatan, min kg, aturan nota, template WA, opsi hapus foto 30 hari, pindah mode.
- Cadangan: ekspor JSON semua store kecuali foto (`laundry-beres-YYYY-MM-DD.json`) dan impor (ganti semua, dengan konfirmasi).
- [ ] Tes HP: isi saldo 50000 → bayar nota 21000 pakai saldo → saldo 29000; ekspor → hapus data → impor → nota kembali sama.
- [ ] GAGAL → bangun → LULUS → commit. **Akhir Tahap A: link pratinjau dikirim ke pemilik untuk dicoba di HP.**

## TAHAP B — BONUS

### Tugas 9: Fitur Pro (langganan, komplain, stok, absensi, daftar hitam, pelanggan tidur)
**File:** `app.js`, `hitung.js`.
**Antarmuka:** `sisaKuota(langganan, nota[]) → {kgSisa, kgLebih, biayaLebih}`; `komplain {notaId, jenis, solusi, biaya}` → masuk `kerugian` di `labaBulan`; `stokTurun(stok, kg, pakaiPerKg)`; `absen {karyawanId, masuk, pulang}`; `daftarHitam` dicek saat isi nama/WA; `pelangganTidur(pelanggan[], nota[], hari=30)`.
- [ ] Tes unit: kuota 30 kg terpakai 33 kg @7000 → `biayaLebih 21000`; komplain 15000 → laba turun 15000.
- [ ] Tes HP: WA yang ada di daftar hitam → peringatan muncul saat nota baru.
- [ ] GAGAL → bangun → LULUS → commit.

### Tugas 10: Alat (halaman terpisah)
**File:** `alat/kalkulator.html`, `simulasi.html`, `poster.html`, `sk.html`, `stamp.html`. Logika kalkulator/tarif dari `tarif-laundry.js`. Poster & S&K membaca daftar harga/profil dari IndexedDB yang sama; hasil gambar via kanvas (pola `strukPNG`).
- [ ] Tes HP: buka aplikasi utama → tidak ada request ke `alat/*` (cek log jaringan); buka menu Alat → Kalkulator → halaman dimuat; poster memuat harga yang diisi di Pengaturan.
- [ ] GAGAL → bangun → LULUS → commit.

## TAHAP C — PDF PANDUAN
### Tugas 11: PDF 2 bagian
**File:** `docs/produk-miniapps/panduan-laundry-beres-1.md`, `-2.md` → PDF (skill pdf). Isi sesuai spec; bab terakhir bagian 2 + lampiran: cara aktivasi, pindah mode tim, "kalau gagal di WiFi pakai data seluler", cadangan data.
- [x] Kriteria: PDF terbaca di HP (A5/potret, huruf ≥ 11 pt), setiap bab menyebut fitur aplikasinya, tidak ada klaim terlarang. Dikirim ke pemilik untuk dicek.

## TAHAP D — HALAMAN JUALAN
### Tugas 12: Halaman jualan
**File:** di bawah halaman "Usaha digital" yang sudah ada (lokasi dipastikan dulu di branch pensive-clarke). Bagian: masalah → fitur inti → dua kolom bonus per tipe pembeli ("Mau buka laundry" / "Sudah jalan") → harga Rp99rb "harga perkenalan" (tanpa coret) → tanya-jawab (offline, 2 HP, data seluler) → tombol beli.
- [x] Tes HP: 360×740 tanpa scroll horizontal; grep halaman tidak memuat `line-through`, "satu-satunya", "pasti tidak bisa curang"; tombol beli menuju checkout Scalev.

## TAHAP E — PRODUK SCALEV
### Tugas 13: Produk & alur setelah bayar
- Buat produk "Laundry Beres" di toko miniapps (Rp99rb); isi ID produk ke env `LAUNDRY_PRODUK` Worker; pesan setelah bayar berisi link `/aktivasi?app=laundry` + link PDF.
- [ ] Kriteria: pesanan uji (dibuat pemilik) → aktivasi di HP 1 berhasil (huruf A) → HP 2 berhasil (huruf B) → HP 3 ditolak/ditawari reset → email/WA bukti berisi link yang benar.
- **Pembuatan produk & pesanan uji dilakukan/dikonfirmasi pemilik** (outward-facing).

## TAHAP F — MATERI IKLAN
Di luar rencana ini; dua hook ("Mau buka laundry?" / "Laundry sudah jalan tapi untung gak kelihatan?") dibuat setelah Tahap E.
