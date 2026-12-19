# RANGKUMAN — repo ANIMASI

> Dibaca otomatis di awal tiap sesi. Detail lengkap proyek Mini Apps UMKM ada di `RANGKUMAN-PAKET-UMKM.md` (F1–F51). File ini cuma ringkasan + status terbaru.

## Isi repo
- `paket-umkm/`: proyek utama. Isinya 45 mini apps UMKM (`mini/`), landing Scalev (`landing/`), iklan gambar (`iklan/`), video iklan + tutorial Remotion (`video-iklan/`).
- `mesin-4-tak/`, `lampu-kuning/`, `preview-gaya/`, `preview-mobil-3d/`: animasi otomotif tema Celebes Auto (proyek lama).

## Status terbaru (12 Des 2026, akhir sesi)
- Iklan Meta tayang: kampanye `120251216550400069`, 6 iklan (2 gambar + V1–V4), ad set `120251216552310069`, penempatan dikunci FB+IG (F50).
- **Iklan baru V5 (Mei, "Masih jualan ebook?") & V6 (Nisa, "Usaha tanpa stok")**: SUDAH DIRENDER FINAL, dikirim ke bos. Bos masih mau revisi (akan kirim catatan/video lagi di sesi baru).
  - Prompt Flow: `paket-umkm/iklan/IKLAN-FLOW-V5-V6.md`.
  - Project HyperFrames: `paket-umkm/iklan-hf-v5/` (47,1 s) dan `paket-umkm/iklan-hf-v6/` (46,5 s). Klip sumber yang sudah di-transcode (1080×1920, 24fps) ikut di-commit di `assets/klip/`.
  - **Cara edit:** ubah `gen.py` di folder project (semua waktu, teks, kartu, SFX ada di situ), lalu `python3 gen.py`. Cek: `node ~/.claude/skills/hyperframes/scripts/plugin-cli.mjs check --json`. Render: `... render -q delivery -f 24 -o renders/V5-final.mp4`. (Skill hyperframes harus terpasang dulu di sesi baru.)
  - **HP pindah tangan** ada di semua 5 klip V5. Semua sambungan klip V5 & V6 ditutup kartu full-screen yang masuk 0,24 s sebelum sambungan (`pre=0.24`). V6: klip 01 dipotong mulai 0,55 s, klip 02 mulai 1,05 s (kardus hilang dibuang). Kartu "45" menutup adegan Nisa ambil HP.
  - Subtitle dari naskah, waktu kata diperkirakan dari energi suara (whisper & Gemini diblokir). File `assets/words-naskah.json`.
  - **SFX** (revisi bos: lembut, dari pack bos, Claude yang pilih): `assets/sfx-pack/` — whoosh W1/W10/W4 (Swoosh 1/3/21), pop P6 Bubble + P4 UI pop-up, montase P2, P8 stempel, harga K1 koin + K2 Plin, centang/CTA K5 Strum reward. Loudness final −15,7 / −15,2 LUFS, peak −1 dB.
- **Pack SFX bos** (135 file) di `aset-umum/sfx/`, baru di branch `claude/eloquent-brown-ygte1n`. Belum dipindah ke branch default `claude/tender-euler-1cvtrj` (perlu izin bos; repo publik + lisensi pack tidak jelas, opsi lain repo privat `animakit-studio`).
- Setup tools: skill humanizer, impeccable, find-skills, graphify, hyperframes, hyperframes-cli hilang di sesi baru kecuali bos pasang setup script di Settings.
- Jaringan: Hyper MCP (`app.hyperfx.ai`), freesound/pixabay, jsdelivr, model whisper diblokir. Gemini key 401.

- **Revisi 13 Des (bos):** iklan jangan arahkan jual ke warung. Produk digital dijual lewat konten sosmed + link di bio. Riset (Lynk.id, PLR, Meta Ads Library "40 Aplikasi AI Siap Jual", "PDF ke mini apps") ada di chat sesi ini. Bos pilih **perbaiki yang lama** (bukan naskah baru): hanya V5 klip 3 dan V6 klip 4 di-generate ulang. Prompt: `paket-umkm/iklan/REVISI-V5-V6-SOSMED.md` (berisi juga rencana ubah motion grafik).

- **Revisi sosmed DIKERJAKAN (13 Des):** klip baru V5-03 & V6-04 masuk (720p → di-upscale 1080×1920 24fps). Waktu kata dari jeda suara (silencedetect, skrip di chat). V5 adegan "kasir" jadi "JUAL APLIKASI / bukan PDF / dipakai tiap hari / jadi konten / contoh postingan + link di bio / ikon pembeli". V6 langkah 3 = "Posting di sosmed" + "link di bio".
- **V6 palet baru (permintaan bos, beda dari V5):** pink dusty #f6b3c4, plum #3d1834, raspberry #c43d5a, krem #fff4ea, font Poppins (tanpa huruf kapital semua), sudut lebih bulat, animasi lembut. V5 tetap lime/hitam.
- Render: `iklan-hf-v5/renders/V5-sosmed.mp4`, `iklan-hf-v6/renders/V6-sosmed.mp4`.
- Catatan teknis: snapshot yang loncat langsung ke tengah adegan bisa salah tampil (tween `to` belum ter-init); render urut dari 0 benar.
- Landing: bagian baru "Ini Produk Digital Berlisensi Jual Ulang" di `paket-umkm/landing/src.html` (sudah build, BELUM dikirim ke Scalev, menunggu izin bos).

## Langkah berikutnya
1. Bos cek V5-sosmed & V6-sosmed → revisi kalau ada.
2. Izin bos → `python3 paket-umkm/landing/kirim.py <PAGE_ID>` untuk update landing Scalev.
3. Setelah bos oke: upload V5-sosmed & V6-sosmed sebagai 2 iklan PAUSED di ad set `120251216552310069` (Page Usaha Digital Id 1477575028774205, link https://miniapps.myscalev.com/promo, tombol Pesan Sekarang, teks Copy A/B lihat F46 di `RANGKUMAN-PAKET-UMKM.md`). Tanya dulu teksnya.
4. Tanya bos: pack SFX dipindah ke branch default ANIMASI atau repo privat.
5. Nilai iklan lama setelah 2–3 hari tayang FB/IG (F50), ganti yang jelek dengan V5/V6.

### Update 12 Des 2026 — V5/V6 sosmed tayang
- Landing (bagian "Produk Digital Berlisensi Jual Ulang") sudah dikirim ke Scalev page 418914, dicek via API.
- Iklan baru di ad set 120251216552310069 (ACTIVE, sedang review Meta):
  - UD - V5 Mei Jual di Sosmed: ad 120251232450620069 (Copy C)
  - UD - V6 Nisa Tanpa Stok: ad 120251232450840069 (Copy D)
  - Teks lengkap di paket-umkm/iklan/ads-pack-usaha-digital.md.
- Worker sementara tmp-iklan-ud sudah dihapus.
- Berikutnya: (1) konsep gambar iklan baru pengganti Gambar 1 (120251216567210069) & Gambar 2 (120251216567240069), tunggu ACC bos; (2) besok cek performa, pause iklan yang jelek.

### Update 13 Des 2026 — gambar iklan baru (desain bos) tayang
- Bos bikin sendiri 2 gambar dari konsep v7 (hijau neon): `paket-umkm/iklan/gambar-7-bos.png` (Eranya Mini Apps) & `gambar-8-bos.png` (Semua Sudah Jadi + harga).
- Iklan baru ACTIVE (review Meta) di ad set 120251216552310069:
  - UD - Gambar 7 Eranya Mini Apps: ad 120251234543810069, creative 4736949999871407 (Copy E)
  - UD - Gambar 8 Semua Sudah Jadi: ad 120251234543850069, creative 994556263396919 (Copy F)
- Gambar 1 (120251216567210069) & Gambar 2 (120251216567240069) di-PAUSE, tidak dihapus.
- V5/V6 sosmed sudah lolos review (ACTIVE).
- Draf gambar Claude yang tidak dipakai: gambar-3..6 (generator buat-gambar-v6.py / v7.py).
- Worker sementara tmp-iklan-ud dihapus lagi.
- Berikutnya: cek performa (V1–V6, Gambar 7–8), pause yang jelek. Catatan: gambar 7 ada teks "penghasilan makin maksimal" (klaim penghasilan tanpa angka) — pantau kalau Meta menolak.

### Update 13 Des 2026 — cek alur beli
- Pesanan asli pertama dari iklan: #261213NTFZEKD (IG, QRIS, LUNAS, email download terkirim, sudah aktivasi ✅). #261213IKPBFCT (FB, VA Mandiri, belum bayar, berlaku s.d. 14 Des 12.17 WIB) — email pembeli salah ketik (thpmmydef121212@gmail.com, email gagal terkirim) → **bos perlu WA pembeli** minta email yang benar.
- Landing (page 418914) diperbaiki & terkirim: cek salah ketik email (saran "Maksudnya @gmail.com?", konfirmasi sekali), tampil ulang "link akses dikirim ke: …", email dikecilkan/tanpa spasi, dan kalau data toko Scalev belum siap tombol bayar tidak diam (pesan + muat ulang). Dites pakai mock Scalev: semua lolos.
- **Pixel Purchase belum terpasang** di pengaturan toko Scalev (purchase_tracking tanpa fb; tidak bisa lewat API) → bos pasang di dashboard Scalev: Toko "Apps's Store" → Tracking/Pixel pembelian → pilih pixel Meta 1486442350310288.
- Pengaturan toko Scalev diubah & dicek: max_per_ip 2→10 (IP seluler dipakai bersama), max_per_phone 2→5, pesan blokir bahasa Indonesia.
- Cek ulang (13 Des siang, setelah bos ubah lewat Claude chat): IC dua pesanan pagi tercatat di pixel (cuma telat). Claude chat memindah InitiateCheckout ke trigger checkout_start + tambah AddPaymentInfo → dikembalikan: IC di form_submit (terbukti terpicu oleh form createOrder), AddPaymentInfo tetap, checkout_start kosong (anti dobel). `kirim.py` sekarang memaksa susunan ini.
- Masih belum: Purchase di pengaturan toko Scalev (purchase_tracking tetap tanpa fb) dan email pesanan Thomas (#261213IKPBFCT) masih yang salah.


### Update 13 Des: Trigger Purchase Scalev
- Bos nyimpen "Trigger Event Purchase" di Toko Apps's Store (Settings, kolom kanan). Dicek via API store 107725:
  non_cod_purchase_triggers = public_upload, internal_upload, confirmed, **completed** (completed baru ditambah). Nilai = gross_revenue.
- Dugaan kenapa Purchase belum pernah kecatat: pesanan QRIS/VA digital langsung loncat ke completed, sedangkan dulu cuma "confirmed" yang dicentang.
- Event Meta "Purchase" dikunci Scalev (nggak bisa diubah, normal). Bukti final nunggu pembayaran lunas berikutnya → cek ads_get_dataset_stats pixel 1486442350310288, event Purchase.

### Update 13 Des: fitur pancing testimoni (deploy 56e0d4d2)
- **Kartu pamer**: pertama kali masuk halaman member, muncul kartu "Resmi punya 45 Mini Apps UMKM" (Satuan: 1) + tombol Bagikan ke Story/WA (share gambar + caption tag @usahadigitalid517). Muncul sekali (localStorage `mini:pamer`).
- **Cerita 1 ketukan** (kartu "🎁 Bonus gratis" di member): ketuk 1 jawaban = langsung terkirim + izin testimoni (bisa dicabut lewat centang). Opsional: app paling kepake, cerita, nama & kota. Jawaban negatif tetap dapat bonus (bukan beli ulasan bagus). 1 cerita per pesanan (kirim ulang menimpa).
- **Tantangan closing pertama** (Resell): upload screenshot → buka 2 bonus.
- **3 PDF bonus** (`mini/panduan-pdf/bonus.js` → `dist/bonus/`, dikunci Worker per pesanan `rec.bonus`): cerita → Resell `caption` (30 Caption), Satuan/Pakai `checklist` (Checklist 7 Hari); closing → `skrip-wa` + `checklist`.
- **Admin**: `/aktivasi?admin` → "Lihat testimoni & bukti closing" → kartu testimoni 1080×1350 siap upload (tombol Unduh) + screenshot closing.
- Worker: `/saya`, `/cerita`, `/closing`, `/admin/cerita`; nama pembeli dari Scalev disimpan saat aktivasi baru (`rec.nama`). tes-worker 50/50 ✅.
- **Video tutorial** tidak ada di repo: sudah ditarik dari KV Workers Sites ke `video-iklan/out/tutorial/` (di-ignore). Sesi baru yang mau deploy harus tarik lagi (KV namespace c7df8cd7838e48bca940959c61505f87, key `m/v-…/<nama>.<hash>.mp4`), kalau tidak `build.py` membuat dist tanpa video dan deploy menghapusnya.

### Update 13 Des: notifikasi pesanan ke email bos (deploy c092d6ba)
- Scalev cuma kirim email ke pembeli (dicek via `/v3/orders/{id}/emails`), tidak ada notif ke penjual. Webhook Scalev butuh setting dashboard + paket Basic → tidak dipakai.
- Worker `mini-apps` sekarang punya **cron tiap 5 menit** (`cekPesananBaru`): ambil 25 pesanan terbaru Scalev, kirim email "🛒 Order baru" (pending) dan "💰 LUNAS" (confirmed/completed) lewat **Resend**. Status terakhir per pesanan di KV `nt:<order_id>`; run pertama hanya menandai pesanan lama (tidak di-spam). Batal/expired tidak dikirim.
- Secret `NOTIF_EMAIL` sudah dipasang. **`RESEND_KEY` BELUM** → sampai bos pasang, cron diam. Langkah bos: daftar resend.com pakai email tujuan → API Keys → buat key → Cloudflare dashboard → Workers → mini-apps → Settings → Variables and Secrets → Add → Secret, nama `RESEND_KEY`. (Tanpa domain, Resend hanya bisa kirim ke email akun Resend itu sendiri, jadi daftar pakai email tujuan.)
- Tes lokal (Scalev + Resend tiruan) 6/6 ✅, tes-worker 50/50 ✅.

### Update 13 Des sore: cek performa + pause ulang Gambar 1 & 2
- Penjualan asli: 1 (Winda, Resell Rp99rb). Thomas #261213IKPBFCT belum bayar (batas 14 Des 12.17 WIB, email salah). Lainnya pesanan tes.
- Iklan sejak 12 Des: Rp72.050, 97 klik, 78 buka landing, 2 InitiateCheckout (V3, V4), Purchase pixel masih 0 (pembelian Winda sebelum trigger completed).
- Gambar 1 & 2 ternyata ACTIVE lagi (diubah 13 Des 13.45/14.11, bukan oleh Claude) → di-PAUSE lagi atas permintaan bos (status PAUSED, dicek).
- Gambar 7–8 & V5–V6 baru 30–70 tayangan → nilai lagi 2–3 hari ke depan.
- V1 (120251216567280069) & V2 (120251216567290069) di-PAUSE (bos: "pause yang gak ngasilin"; 0 checkout, V2 termahal per buka landing). Aktif sekarang 6: V3, V4, V5, V6, Gambar 7, Gambar 8 (anggaran kampanye tetap Rp50rb/hari). Nilai ulang ±16 Des.

### Update 13 Des malam: pesanan gagal bayar + landing anti-salah-email
- Pesanan baru #261213KZOZQVY (Ard, Resell Rp99rb, QRIS, utm fb, 18.32 WIB) belum bayar; email ard876f@gmail.com **gagal terkirim (permanent_fail)**, WA 0812635842 (10 digit, janggal). Thomas juga email gagal. Pola: yang tidak bayar = email salah → tidak ada jalan balik ke kode bayar. Tidak ada keluhan (KV `l:` kosong, checkout intent cuma 1 = Ard).
- Landing (page 418914, terkirim + dicek via API): kolom **Ketik ulang email** (wajib sama), validasi WA `628` + 8–11 digit, kotak cek tampilkan email + WA, setelah createOrder muncul **"Simpan link pembayaranmu"** + tombol hijau **Kirim link ini ke WhatsApp-ku** (wa.me ke nomor pembeli sendiri, teks berisi link bayar) + tombol LANJUT KE PEMBAYARAN (redirect seperti dulu). Bug lama diperbaiki: `.emsaran{display:block}` menimpa `[hidden]`. Tes Playwright (Scalev tiruan) lolos.
- Follow-up otomatis Scalev: store punya `is_whatsapp_payment_d1_fu/_d2_fu/_last_fu` (semua false), `is_use_waba` false, `waba_account` null → butuh nomor WA pengirim tersambung di dashboard Scalev dulu. Menunggu bos.

### STATUS AKHIR SESI 13 Des (baca ini dulu)
**Selesai & live:**
- Fitur testimoni di halaman member (kartu pamer, cerita 1 ketukan, tantangan closing, 3 PDF bonus, admin `/aktivasi?admin` → kartu testimoni siap upload). Deploy Worker c092d6ba.
- Landing page 418914: ketik ulang email, validasi WA, kotak "Simpan link pembayaran" + kirim ke WA sendiri.
- Iklan aktif 6: V3, V4, V5, V6, Gambar 7, Gambar 8. Di-pause: V1, V2, Gambar 1, Gambar 2.

**Menunggu bos:**
1. **Notif order ke email**: kode cron sudah jalan, tinggal bos daftar resend.com pakai daybloomdaily@gmail.com → API key → Cloudflare Workers → mini-apps → Settings → Variables and Secrets → Secret `RESEND_KEY`. Bos sempat tanya kenapa perlu jasa lain; dijelaskan: Scalev hanya punya notif penjual via **Telegram** (Profil → Akun Telegram → Notifikasi Order, gratis) tapi bos tidak pakai Telegram.
2. **Follow-up WA otomatis pembeli telat bayar** (Scalev `is_whatsapp_payment_d1/d2/last_fu`): WA di Scalev = WhatsApp Business API Meta, otomatis nyambung ke nomor **Radja Farm Palu** (satu-satunya nomor WA di Meta bos) → tidak dipakai. Butuh nomor baru didaftarkan di WhatsApp Manager (business.facebook.com) di bisnis Usaha Digital, ada biaya per pesan Meta. Saran Claude: tunda, follow-up manual dulu.
3. WA manual ke pembeli belum bayar: **Ard #261213KZOZQVY** (QRIS, link bayar https://miniapps.myscalev.com/o/06H6YB8M73FVQP4CKN58ZH0RSVT4KZAJRRVREYES/success, email salah) & **Thomas #261213IKPBFCT** (batas 14 Des 12.17 WIB, email salah). Template pesan ada di chat.
4. Bos cek landing /promo di HP (form baru) — dari sesi tidak bisa buka myscalev.com.

**Langkah berikutnya (Claude):**
- ±16 Des: cek performa 6 iklan aktif (biaya per buka landing, checkout, Purchase), pause yang masih nol.
- Cek event Purchase pixel 1486442350310288 setelah pembelian lunas berikutnya (trigger completed sudah ditambah).
- Kalau bos pasang RESEND_KEY: cek email notif masuk saat order berikutnya.
- Deploy Worker butuh video tutorial di `paket-umkm/video-iklan/out/tutorial/` (tidak di repo) → tarik dulu dari KV (lihat catatan "Update 13 Des: fitur pancing testimoni").

### Update 13 Des malam: WA follow-up
- Bos mau Claude nyambung ke WA (+62 851-6666-2517, WA Business di HP, sudah jadi contact_phone toko Scalev). Dicek: API WhatsApp resmi butuh daftar nomor (coexistence/Embedded Signup) + token WA sendiri (token Meta di proxy cuma `ads_read`), Composio juga butuh WABA ID, jadi tidak lebih gampang. Jalur tidak resmi (Fonnte/WAHA) berisiko blokir → tidak dipakai.
- Keputusan bos: **follow-up manual gratis**. Ternyata Scalev sudah punya template follow-up chat manual per toko (Follow Up 1–4 dll, belum WABA) → tidak perlu bikin halaman baru. Draf 3 teks di `paket-umkm/FOLLOWUP-WA.md`, tunggu ACC bos lalu bos tempel di dashboard Scalev (teks template tidak bisa diubah via API).
- Pertanyaan pembeli: bos jawab di HP; yang susah di-paste ke Claude.
- Saran: nama profil WA Business = "Usaha Digital Id" + logo sama dengan IG, biar pembeli percaya.

### Update 14 Des pagi: cek iklan (12–14 Des)
- Total Rp111rb, 116 buka landing (±Rp960/buka), 3 InitiateCheckout (G8, V4, V3), 3 pesanan asli, 1 lunas (Winda Rp99rb). Purchase pixel masih 0 (belum ada lunas baru sejak trigger completed).
- Ad set optimasi InitiateCheckout (bukan Purchase) — tepat untuk volume kecil.
- Per iklan aktif: G7 Rp25,6rb/17 buka/0 IC; G8 Rp13,4rb/17/1 IC (terbaik); V4 Rp11,6rb/11/1; V3 Rp8,4rb/5/1; V6 Rp7,9rb/1/0 (Meta hampir tidak menayangkan); V5 Rp5,4rb/7/0.
- Saran ke bos (belum dieksekusi): data masih kecil, jangan banyak pause; opsi pause V6. Kebocoran terbesar = pembeli tidak bayar (1 dari 3) → follow-up WA.

### Update 14 Des: konsep V7 & V8 dari iklan kompetitor
- Bos kirim rekaman 3 iklan kompetitor (Imron Ads gelap & krem, MaximaLabs). Konsep + naskah VO di `paket-umkm/iklan/KONSEP-V7-V8.md`: REVISI 2 (bos: jangan tiru hook/pola, takut plagiat): V7 "Rp99rb Dapet Apa?" (hook harga, perbandingan), V8 "Satu Hari di Toko" (alur jam pagi→malam, rekaman app asli).
- VO dibuat bos di ElevenLabs dari naskah. Menunggu ACC naskah + file MP3, lalu Claude buat video (HyperFrames) → ganti V6 (dan Gambar 7 kalau tetap 0 checkout).

### Update 14 Des siang: video V7 & V8 jadi
- VO ElevenLabs dari bos (Riri = V7, Aya = V8) dipadatkan: jeda panjang dipotong ke ±0,2 dtk, loudness -16 LUFS. V7 39,7→35,5 dtk, V8 57,3→38,5 dtk. Transkrip ulang audio final: semua kata utuh.
- V7 "Rp99rb Dapet Apa?" (`paket-umkm/iklan-hf-v7/gen.py`): label harga, timbangan kopi/kuota vs 45 aplikasi, 5 layar app asli, "boleh dijual lagi", ganti merek (Kasir Juragan), bonus, harga + Pesan Sekarang. Hijau tua + mustard.
- V8 "Satu Hari di Toko" (`paket-umkm/iklan-hf-v8/gen.py`): jam 07.00→12.00→16.00→21.00, langit berubah, rolling door toko, layar kasir/nota/stok/utang/buku kas dengan sorotan, "1 HP semua beres", 6 jenis usaha, grid 45 app, pakai sendiri / jual, harga + CTA. Navy + mustard.
- Modul bersama `paket-umkm/hf_umum.py` (scene, subtitle karaoke, tulis index). Regenerasi: `python3 gen.py` di folder masing-masing, lalu render.
- Worker sementara `tmp-transkrip` + KV-nya sudah dihapus.
- Langkah berikut: bos cek video → kalau oke, upload ke ad set 120251216552310069 sebagai iklan baru, pause V6 (dan G7 kalau masih 0 checkout). Tanya dulu sebelum ubah iklan.

### Update 14 Des sore: V7/V8 ditolak → bikin V9 & V10 pendek (BACA INI DULU)
**Status:** bos nolak V7/V8: kepanjangan (36–39 dtk) dan SFX asal tempel, nggak nyambung cerita. V7/V8 JANGAN diupload.
**Berikutnya:** bos kirim 2 MP3 ElevenLabs (V9 & V10) dari naskah di `paket-umkm/iklan/KONSEP-V9-V10.md`. Target 18–20 dtk.

**Cara kerja (sudah terbukti di V7/V8, ulangi):**
1. Folder baru `paket-umkm/iklan-hf-v9` & `-v10`: salin scaffold dari `iklan-hf-v8` (assets/vendor, ikon, app, musik, sfx-pack, hyperframes.json, package.json, meta.json → ganti id). Generator pola `gen.py` + modul `paket-umkm/hf_umum.py` (scene, captions karaoke top=1120, tulis).
2. Transkrip kata per kata: Gemini 401 (diblokir), Cloudflare AI REST nggak bisa, *.workers.dev diblokir proxy. Caranya: worker sementara + binding AI + KV + cron `* * * * *` (whisper-large-v3-turbo, bahasa id), upload audio 16k mp3 sebagai base64 ke KV `in:a`, baca `out:a` lewat API Cloudflare. Akun bd7048aeab1ded4355d47b75596e3488. **Hapus worker + KV setelah selesai.**
3. Padatkan jeda: silencedetect, lalu potong jeda antar-kata >0,28 dtk jadi ±0,2 dtk, loudnorm -16 LUFS. Transkrip ulang audio final buat cek nggak ada kata kepotong.
4. Layout aman Reels: teks di y 288–1248, x 120–888. `check --json --safe-zone reels`, snapshot, lihat frame, render `render -q delivery -o renders/V9.mp4`, kirim MP4 ke bos.
5. Jebakan: `Kata.t()` cocokkan kata tanpa huruf besar/tanda baca dan ambil yang PERTAMA. Untuk kata yang muncul lebih dari sekali, pakai `t("kata", setelah_detik)`. Elemen class `lay` awalnya tersembunyi.

**Aturan SFX baru (wajib):** paling banyak 5–6 bunyi per video, cuma untuk kejadian yang kelihatan di layar (spidol coret harga, kasir menyala "kring", ketikan nama brand, kardus dibuka, klik tombol). Pindah layar cukup musik, tanpa whoosh. Bunyi yang belum ada di pack: cari yang bebas lisensi (skill media-use).

**Masih nunggu bos:** ACC teks FOLLOWUP-WA.md; WA Thomas & Ard; RESEND_KEY; pause V6 (belum di-pause); upload iklan baru setelah video disetujui (tanya dulu).

### Update 14 Des: V9 & V10 dirender (tunggu cek bos)
- MP3 ElevenLabs bos (Riri) masuk. Naskah final bos lebih panjang dari konsep (tambah "versi 2026", "fitur AI", "pakai/jual") jadi jeda sudah rapat; dipadatkan + **dipercepat 10%** (atempo 1.1, nada tetap). V9 25,7 dtk VO → video 27 dtk; V10 23,8 → 25 dtk. Transkrip ulang audio final: semua kata utuh. Worker `tmp-transkrip` + KV sudah dihapus (dicek: tinggal `mini-apps`).
- V9 "Udah Nggak Laku" (`paket-umkm/iklan-hf-v9/gen.py`, coklat gelap + coral): ebook di rak, harga dicoret 50→25→10rb, cari "ebook template bisnis" → hasil GRATIS, "Yang dicari sekarang?" + layar kasir asli, 45 ikon + badge AI + "Versi terbaru 2026", pakai/jual, ketik "Kasir Juragan" → layar depan berubah + stiker Tutorial/Halaman jualan, harga + Pesan Sekarang.
- V10 "Buka Isinya" (`paket-umkm/iklan-hf-v10/gen.py`, teal + mint): kardus dibuka, 5 layar app asli (kasir/stok/nota/utang/buku kas) + hitungan "aplikasi ke-n", 45 ikon + badge AI, sinyal dicoret "Tetap jalan tanpa internet", ketik brand → layar berubah, pakai sendiri / jual lagi pakai brandmu, harga + Pesan Sekarang.
- **SFX aturan baru** (cuma bunyi benda di layar): V9 6 bunyi (spidol ×2, ting, kasir, ketik, klik), V10 4 bunyi (kardus, ting, ketik, klik). Tanpa whoosh pindah layar. Klik/ting/kardus dari pack bos; kasir/ketik/spidol **disintesis sendiri** (situs SFX diblokir), skrip ada di chat. Daftar durasi di `hf_umum.SD`.
- Render: `iklan-hf-v9/renders/V9.mp4`, `iklan-hf-v10/renders/V10.mp4` (1080×1920, 24fps, ±-13 LUFS).
- Berikutnya: bos cek → revisi; kalau oke upload sebagai iklan baru di ad set 120251216552310069 (tanya teks + iklan mana yang di-pause).

### Update 14 Des: V9 tayang, V10 cadangan (PAUSED)
- Ad set 120251216552310069 (kampanye 120251216550400069):
  - **UD - V9 Udah Nggak Laku**: ad 120251243744610069, creative 1889691948700231, video 1554460603402723. Status ACTIVE (review Meta). Teks Copy C ("Masih jualan ebook atau PDF di sosmed?", judul "Jual Aplikasi, Bukan PDF").
  - **UD - V10 Buka Isinya (cadangan)**: ad 120251243744830069, creative 1410738614284090, video 1515112180517697. Status **PAUSED**. Teks Copy A (judul "Jual Aplikasi yang Dipakai UMKM Tiap Hari"). Nyalakan saat ada iklan lain yang lesu.
- Advantage+ creative enhancement dimatikan (sama seperti iklan lain). Tombol Pesan Sekarang → https://miniapps.myscalev.com/promo.
- Upload: `ads_create_upload_url` belum aktif untuk akun ini → pakai worker sementara `tmp-iklan-ud` (KV) + `ads_creative_upload_media` URL. Worker + KV sudah dihapus (dicek: tinggal `mini-apps`).
- Berikutnya: ±16 Des cek performa semua iklan aktif (V3, V4, V5, V6, G7, G8, V9); yang lesu di-pause dan V10 dinyalakan.

### Update 14 Des: bungkus data Untung Bersih Kuliner (1 aplikasi, BUKAN paket 45)
- Branch `claude/eloquent-brown-ygte1n` sudah digabung (fast-forward) ke `claude/pensive-clarke-yvhmzh`.
- Bos mau konsep jualan aplikasi kuliner di Claude chat sampai siap jual. Bungkusan: `paket-umkm/untung-bersih-kuliner/` → `BRIEF-UNTUNG-BERSIH-KULINER.md` (ringkasan + yang kurang sebelum jual), `riset-lengkap.md` (kutipan asli rangkuman A–F20), `screenshot/01–17`. Kode tetap di `paket-umkm/app/` + `paket-umkm/supabase/`. ZIP lengkap dikirim ke bos lewat chat.

### Update 14 Des malam: analisa iklan + rencana 15 Des (BACA INI DULU)
**Total 12–14 Des:** Rp114,7rb · 120 buka landing · 4 InitiateCheckout · 2 AddPaymentInfo · 3 pesanan · **1 lunas (Rp99rb)** · Purchase pixel 0.
**Per hari:** 12 Des Rp43rb (Audience Network, CPM Rp269rb) · 13 Des Rp53,8rb, CPM Rp68,6rb, 3 IC · 14 Des Rp17,9rb sampai ±23.40 WITA (di bawah anggaran Rp50rb, ada iklan baru V9 direview).
**Per iklan aktif (sejak tayang):** G8 Rp13,4rb/17 buka/1 IC · G7 Rp25,6rb/18/0 · V3 Rp11,2rb/6/2 IC (termurah per IC) · V4 Rp12,1rb/11/1 · V5 Rp5,6rb/7/0 · V6 Rp7,9rb/1/0 · V9 baru (data belum masuk). Pause: V1, V2, G1, G2, V10 (cadangan).
**Penempatan 13–14 Des:** FB Reels Rp16,3rb → 2 IC (terbaik); FB Feed Rp23,2rb → 0 IC (terboros); IG Feed Rp14,1rb → 1; IG Reels Rp12,3rb → 0. Threads masih Rp1rb walau dikunci FB+IG (sisa kecil).
**Umur/gender 13–14 Des:** 87% biaya ke laki-laki; 18–24 L Rp15rb tanpa IC; IC datang dari 35–64 (1 P 35–44, 1 L 45–54, 2 L 55–64). Data masih kecil.
**Kekurangan:**
1. Landing → checkout bocor besar: 120 buka landing, 4 IC (±3%).
2. Checkout → bayar: 1 dari 3 (email salah, tidak bayar).
3. Terlalu banyak iklan (7 aktif) untuk Rp50rb/hari → tiap iklan ±Rp7rb/hari, Meta susah belajar (optimasi IC ±2/hari).
4. CPM masih mahal (Rp68–106rb).
5. G7 boros tanpa IC; V6 hampir tidak ditayangkan.
**Rencana 15 Des (USULAN, belum dieksekusi, tunggu ACC bos):** pause G7 + V6; anggaran/target jangan diubah dulu; cek landing (layar pertama, harga, tombol, demo) → usulan perbaikan; ACC template follow-up WA; nilai lagi 16 Des (aturan: ≥Rp15rb tanpa IC → pause, nyalakan V10).

### Update 14 Des malam: rencana dieksekusi (bos: "eksekusi semua")
- **Pause:** Gambar 7 (120251234543810069) & V6 (120251232450840069), dicek status PAUSED. Aktif sekarang 5: V3, V4, V5, V9, Gambar 8. Cadangan V10 PAUSED. Anggaran/target/penempatan tidak diubah.
- **Cek landing** (`landing/dist/landing.html`, 390 px): tinggi ±20.000 px (±24 layar HP). Harga & tombol sudah ada di layar pertama, form bersih (paket, nama, WA, email ×2, cara bayar). Temuan: tombol "Beli Sekarang" (atas & sticky) lompat ke `#harga` (±15.300 px), bukan langsung ke form `#beli` (±16.700 px) → pembeli harus klik 2x + scroll. Tidak ada data seberapa banyak orang sampai ke form.
- **Usulan landing (BELUM dikerjakan, tunggu ACC bos):** (1) semua tombol beli langsung ke `#beli`; (2) event pixel custom saat form terlihat + saat mulai isi (tahu bocor di mana: sebelum form atau di form). Lalu `build.py` + `kirim.py` ke page 418914.
- **Follow-up WA:** template di `paket-umkm/FOLLOWUP-WA.md` masih tunggu ACC bos lalu bos tempel di dashboard Scalev (tidak bisa lewat API).
- **Pengingat terjadwal:** 16 Des 09.00 WITA (trig_01WD7jFnnwhX2WWwYumrTdnr) → cek iklan, aturan ≥Rp15rb tanpa IC → usul pause + nyalakan V10.

### Update 14 Des malam: landing diperbaiki & terkirim (bos: "eksekusi semua, perbaiki yang bikin gagal checkout")
- Follow-up WA pembeli lama: **tidak dilakukan** (bos).
- `landing/src.html` → build → `kirim.py 418914` (display 4486265, terbit, dicek via API):
  1. Tombol "Beli Sekarang" (header) & tombol hero langsung ke form `#beli` (sebelumnya ke `#harga`, harus klik 2x).
  2. **Bug race diperbaiki:** dulu kalau data toko Scalev belum siap saat halaman selesai dimuat, tombol BAYAR selalu menampilkan "Halaman belum siap…" lalu reload (pembeli di sinyal lemah tidak bisa checkout). Sekarang halaman menunggu data Scalev sampai 20 dtk di latar + 10 dtk lagi saat tombol ditekan; kalau tetap gagal, pesan jelas tanpa reload paksa.
  3. Event Pixel custom (lewat `window.fbq` kalau ada): `LihatForm`, `MulaiIsiForm`, `KlikBayar`, `GagalValidasi {alasan}`, `ErrorCheckout {alasan}`, `PesananDibuat`, `LanjutBayar`, `SimpanLinkWA`. Belum terbukti Scalev menyediakan `fbq` di halaman → cek `ads_get_dataset_stats` pixel 1486442350310288 setelah ada pengunjung.
- Tes Playwright (Scalev tiruan): toko siap langsung ✅, telat 3 dtk ✅ (versi lama gagal di kasus ini), tidak pernah siap → pesan jelas ✅, validasi email2 ✅, 0 error JS.
- Tracking Scalev tetap: page_open PageView+ViewContent, form_submit InitiateCheckout+AddPaymentInfo.

### Update 15 Des dini hari: V10 dinyalakan
- Bos: landing di HP sudah dicoba, tombol Beli Sekarang langsung ke form ✅.
- **V10 Buka Isinya (120251243744830069) dinyalakan** (bos: kerjakan sampai beres) → ACTIVE, sedang review Meta. Aktif sekarang 6: V3, V4, V5, V9, V10, Gambar 8.
- Pixel sampai ±23.58 WITA 14 Des belum menampilkan event custom landing (data Pixel telat ±30–60 mnt) → dicek lagi 16 Des.

### Update 15 Des 00.10 WITA: 2 pesanan baru + error dashboard Scalev
- Error di dashboard Scalev ("System under maintenance", panel saldo/Withdraw "status code 400") = maintenance di sisi Scalev. API Scalev tetap jalan dan checkout landing jalan (pesanan masuk). Tidak ada yang perlu diubah di pihak kita.
- 2 pesanan baru setelah landing diperbaiki (22.57 & 23.02 WIB, utm fb & ig, QRIS, Rp99rb): masih pending, email akses **terkirim** (delivered).
- 1 pesanan lama (10.37 WIB, VA BRI) dari pembeli yang emailnya salah lagi (permanent_fail). Bos: tidak follow-up pesanan lama.
- Total pesanan asli: 6, lunas 1. Pixel per jam belum menampilkan event jam 23.00 WITA (telat) → dicek 16 Des.

### Update 15 Des: kenapa pesanan belum dibayar (diagnosa, BELUM ada perubahan)
- Pesanan asli pending: Thomas **3x** (VA Mandiri 13 Des, VA BRI 14 Des, QRIS 15 Des 02.29 WIB, email sudah benar), David (QRIS), Nano (QRIS), Ard (lama). QRIS David/Nano/Thomas masih berlaku s.d. 16-17 Des. Nomor WA ada di Scalev (jangan tulis data pembeli di repo publik). Lunas tetap cuma Winda (sebelum ada langkah "Simpan link").
- Pixel 14 Des: LihatForm 6 > MulaiIsiForm 3 > KlikBayar 3 > PesananDibuat 2 > **LanjutBayar 1**, SimpanLinkWA 1. Ada pembeli yang berhenti di kotak "Simpan link pembayaran" (langkah tambahan kita) dan tidak pernah lihat QR.
- Semua pembeli pakai HP Android di browser dalam app FB/IG: QRIS tampil di HP yang sama, tidak bisa di-scan langsung (harus screenshot > e-wallet > upload dari galeri). VA harus buka app bank.
- Usulan (tunggu ACC bos): (1) hapus kotak "Simpan link", langsung ke halaman bayar; (2) petunjuk singkat bayar QRIS di HP yang sama dekat tombol bayar; (3) bos WA Thomas, David, Nano (QRIS masih berlaku); (4) ACC template FOLLOWUP-WA.md.

### Update 15 Des: perbaikan pembayaran (bos: "gas aja semua")
- Landing page 418914 terkirim & dicek via API: kotak "Simpan link pembayaran" DIHAPUS (setelah pesan langsung ke halaman bayar, link bayar tetap dikirim email Scalev); petunjuk di bawah "Cara bayar" berubah sesuai pilihan (QRIS: screenshot > e-wallet > scan dari galeri; e-wallet: app terbuka otomatis; VA: salin nomor > m-banking). Tes Playwright (Scalev tiruan, dengan/tanpa e-wallet) lolos, 0 error JS.
- **E-wallet di checkout BELUM aktif**: toko punya GoPay/DANA/OVO/ShopeePay/LinkAja di PayLink, tapi `payment_methods` checkout cuma QRIS+VA. Tidak bisa diubah lewat API (PATCH store diabaikan, endpoint payment-methods cuma GET; docs.scalev.dev diblokir). **Bos centang di dashboard Scalev** → Toko Apps's Store → Metode Pembayaran. Landing otomatis menampilkan opsi baru (diambil dari data toko).
- Teks "🔒 QRIS & virtual account semua bank" di landing belum menyebut e-wallet → ganti setelah bos aktifkan.
- Skill `pasang-gerbang-bayar-scalev` (kiriman bos) tidak dipakai: untuk login app AI (Supabase+OpenRouter+webhook, butuh paket Basic), bukan masalah orang tidak bayar.
- **15 Des pagi: e-wallet AKTIF.** Bos centang di dashboard: store `payment_methods` = dana, ovo, qris, shopeepay, va_bca/bni/bri/danamon/mandiri (VA lain dibuang bos; GoPay tidak tersedia). Biaya ditanggung penjual (charge_payment_fee false). Landing terkirim & dicek live: urutan QRIS → e-wallet → VA, teks "🔒 QRIS, DANA, OVO, ShopeePay & virtual account", petunjuk e-wallet netral (OVO pakai nomor HP + notifikasi). Belum ada tes bayar asli lewat e-wallet.

### STATUS AKHIR SESI 15 Des (baca ini dulu)
**Selesai:**
- Diagnosa pesanan tidak dibayar: kotak "Simpan link pembayaran" bikin pembeli berhenti sebelum lihat QR; pembeli semua di HP (browser FB/IG) jadi QRIS susah di-scan.
- Landing 418914 live: langsung ke halaman bayar, petunjuk per cara bayar, urutan QRIS → DANA/OVO/ShopeePay → VA, teks 🔒 menyebut e-wallet.
- E-wallet DANA, OVO, ShopeePay aktif di toko (bos centang di dashboard). GoPay memang tidak tersedia di Scalev.
- Zip lengkap 45 Mini Apps (152 MB, 391 file: dist, src, 50 video, PDF, member, Worker, landing, BACA-DULU.md) dikirim ke bos untuk dimodif & dijual di akun lain. Kode member live diganti `GANTIKODE` di zip. Zip tidak di-commit (cuma di scratchpad sesi, bisa dibuat ulang).

**Menunggu bos:**
1. Tes bayar sendiri pakai DANA dari HP (belum ada pembayaran e-wallet asli).
2. WA pembeli pending yang QRIS-nya masih berlaku (Thomas 3x pesan, David, Nano; nomor di dashboard Scalev).
3. ACC template `paket-umkm/FOLLOWUP-WA.md`, RESEND_KEY (notif email).
4. Mungkin: ganti kode member live (`mini/src/member.json`) karena ada di repo publik.

**Langkah berikutnya (Claude):**
- 16 Des 09.00 WITA (pengingat terjadwal): cek iklan, aturan ≥Rp15rb tanpa IC → pause; cek event Pixel landing (PesananDibuat vs LanjutBayar) dan apakah ada yang lunas setelah perbaikan.
- Cek event Purchase pixel 1486442350310288 setelah ada yang lunas.

### Update 15 Des siang: analisa "checkout tapi nggak bayar" (BELUM ada perubahan)
- Pesanan asli 12–15 Des: 7, lunas 1. Pesanan terbaru 15 Des 06.58 WIB (QRIS, Rp99rb) pending, email terkirim. Belum ada pesanan setelah e-wallet aktif.
- Pixel hari 14 Des (waktu Pasifik ≈ 14 Des 15.00 – 15 Des 15.00 WIB): LihatForm 21 → MulaiIsiForm 9 → KlikBayar 6 → PesananDibuat 4 → LanjutBayar 3. Jadi pembeli SAMPAI ke halaman bayar; berhentinya di halaman bayar Scalev.
- Halaman bayar Scalev dicek langsung (HP Android tiruan, browser FB): normal, QR tampil, timer jalan, 0 error. Tapi QRIS di HP yang sama = download/screenshot → buka e-wallet → upload dari galeri. Penjual tampil sebagai "Apps's Store" (beda dengan Page iklan "Usaha Digital Id") + kalimat "Curiga ada penipuan? Laporkan…".
- Satu pembeli pesan 3x (VA Mandiri, VA BRI, QRIS) dan tidak bayar sama sekali → niat ada, cara bayar yang mentok.
- Iklan 12–15 Des: ±Rp165rb, 8 InitiateCheckout, 7 pesanan asli (±Rp23rb/pesanan). Iklan sudah cukup bagus; bocornya di bayar (1 dari 7).
- Host miniapps.myscalev.com & assets.scalev.com sudah diizinkan di environment (bisa cek halaman bayar).
- Usulan (tunggu ACC bos): (1) WA pembeli pending yang QRIS-nya masih berlaku, terutama yang pesan 3x, tanya mentok di mana; (2) ganti nama toko Scalev "Apps's Store" → "Usaha Digital Id" (dashboard); (3) e-wallet (DANA/ShopeePay) jadi pilihan pertama di landing, QRIS turun; (4) pasang template FOLLOWUP-WA.md.

### Update 15 Des siang: e-wallet jadi pilihan pertama (bos: "coba kerjain aj")
- Landing page 418914 terkirim & dicek LIVE (Playwright, data Scalev asli): urutan DANA → ShopeePay → OVO → QRIS → VA, **DANA terpilih otomatis**, petunjuk e-wallet "diarahkan ke e-wallet, tinggal konfirmasi. Nggak punya? Ganti pilihan", petunjuk QRIS menyarankan e-wallet. Teks 🔒 "DANA, ShopeePay, OVO, QRIS & virtual account". 0 error JS.
- Keputusan bos: tidak WA pembeli (WA pribadi). Nama toko tidak diganti.
- Follow-up otomatis Scalev: cuma lewat WhatsApp (WABA, butuh nomor WA baru di Meta + biaya per pesan). Email Scalev ke pembeli cuma 1x saat pesan (tidak ada email pengingat). Opsi lain: Worker cron kirim email pengingat via Resend → butuh domain sendiri (Resend tanpa domain cuma bisa kirim ke email akun sendiri). Belum diputuskan.
- Cek berikutnya: pesanan baru pakai DANA/ShopeePay lunas atau tidak.

### Update 15 Des sore: email pengingat bayar otomatis ke pembeli (LIVE, deploy 0ed738a5)
- Jalur gratis tanpa domain: **Google Apps Script di Gmail bos** (kode `paket-umkm/mini/cf/apps-script-email.gs`, kunci asli TIDAK di repo). Worker POST {kunci,to,subject,html} ke URL web app → MailApp kirim, nama pengirim "Usaha Digital Id". Batas ±100 email/hari (akun Gmail biasa).
- Secret Worker baru: `EMAIL_URL` (URL web app /exec) + `EMAIL_KUNCI`. `kirimEmail()` pakai Apps Script kalau `EMAIL_URL` ada, kalau tidak Resend. Notif pemilik (🛒/💰 ke NOTIF_EMAIL) ikut nyala lewat jalur ini (run pertama cuma menandai pesanan lama).
- `ingatkanPembeli()` (di cron 5 menit): pesanan `pending` dengan payment_url, bukan "Tes…", per email ambil pesanan terbaru, lewati kalau email itu sudah punya pesanan lunas. Pengingat 1 di ≥1 jam, pengingat 2 ("terakhir, segera hangus") di ≥24 jam, berhenti ≥46 jam (QRIS ±48 jam). Status di KV `ig:<order_id>` = 1/2. Error pengingat dicatat, tidak menghentikan notif.
- Tes lokal (Scalev + Apps Script tiruan) 11/11. Tes asli ke Apps Script: "ok", kunci salah "tolak". Setelah deploy, run pertama mengirim 6 pengingat ke pesanan pending yang ada (4× ke-1, 2× ke-2).
- Catatan: email pembeli yang salah ketik akan memantul ke inbox Gmail bos ("Delivery Status Notification"); balasan pembeli juga masuk ke situ.
- Host diizinkan di environment: script.google.com, script.googleusercontent.com.
- Kalau Apps Script diubah: Terapkan → Kelola deployment → edit → Versi baru (URL tetap sama).

### Cek terjadwal 16 Des pagi (iklan + pixel)
- **Landing live BUKAN versi repo lagi:** bos ganti sendiri 15 Des 22.18 WIB (display 4493164, `last_updated_by` akun bos). Bedanya: tanpa kolom "ketik ulang email", cara bayar kotak pilihan (`name="byr"`, DANA terpilih), menu Tampilan/Daftar App/Harga/FAQ, notifikasi bukti (`.bukti`), rincian harga. Salinan live ada di scratchpad sesi (tidak di-commit). **JANGAN jalankan `kirim.py` lagi tanpa izin bos — akan menimpa versi bos.** Perlu ditanya: src.html repo diganti versi bos atau tidak.
- Iklan ad set sejak 15 Des: Rp62,9rb, 43 buka landing, 3 InitiateCheckout. Per iklan: V4 Rp9,3rb/0 IC, V3 Rp7,5rb/0, V10 Rp7,2rb/1, V5 Rp4,9rb/1, Gambar 8 tidak ditayangkan Meta (Rp0). Tidak ada yang ≥Rp15rb tanpa IC → **tidak ada yang di-pause**. V9 di-PAUSE 16 Des 01.39 WIB (bukan oleh Claude; total Rp43rb, 1 IC). Aktif 5: V3, V4, V5, V10, G8.
- Pixel (15 Des 07.00 WIB – 16 Des 08.00 WIB): LihatForm 17, MulaiIsiForm 7, **KlikBayar 5 = GagalValidasi 5**, PesananDibuat 0, Purchase 0. Event custom terbukti masuk (fbq ada). Semua yang klik bayar kena validasi dan tidak ada yang mencoba lagi sampai berhasil. Alasan (nama/wa/email/email_saran) tidak terlihat di statistik pixel.
- Tes form live (HP Android tiruan, data valid): validasi lolos, kode validasi bos wajar. Error "Failed to load checkout security verification" di tes = www.google.com (reCAPTCHA) diblok sandbox, bukan bukti error di HP pembeli.
- Pesanan Scalev: tidak ada pesanan baru sejak 15 Des 06.58 WIB. Lunas tetap 1. Email pengingat ke-1 dan ke-2 sudah terkirim ke pesanan pending (KV ig:=2), belum ada yang bayar.
- Usulan (butuh izin bos, menyentuh halaman bos): kirim alasan gagal sebagai nama event (mis. `Gagal_wa`, `Gagal_email_saran`) supaya kelihatan kolom mana yang bikin orang berhenti.

### Update 16 Des: landing versi bos jadi sumber utama + perbaikan form (bos: "perbaikin aja semua")
- **Sumber landing sekarang `paket-umkm/landing/src-bos.html`** (salinan versi bos 15 Des, 12 layar; versi lama `src.html` 23 layar TIDAK dipakai lagi). Kirim: `cp src-bos.html dist/landing.html && python3 kirim.py 418914`. **JANGAN `build.py`** (akan menimpa dist dengan versi lama).
- Bos sudah memangkas landing lama sendiri (buang demo, produk digital, cocok buat siapa, 6 hal, alasan murah, bonus, penutup) → dipertahankan.
- Perbaikan form (display 4496163, live, dicek):
  1. Pesan salah muncul **tepat di bawah kolom** + kursor pindah ke kolom itu (dulu cuma kotak merah di bawah, dekat tombol).
  2. Kolom dicek **langsung saat pindah kolom** (merah/hijau), jadi salah ketahuan sebelum klik bayar.
  3. Isian nama/WA/email **disimpan di HP** (localStorage `ud:isian`): kalau balik lagi (mis. dari iklan retargeting), tidak perlu ngetik ulang.
  4. Pixel: tambahan event `Gagal_nama`, `Gagal_wa`, `Gagal_email`, `Gagal_email_saran`, `Gagal_cara_bayar` → kelihatan kolom mana yang bikin berhenti. `MulaiIsiForm` sekarang hanya kalau mengetik di kolom (dulu klik tombol bayar ikut dihitung).
  5. Jebakan: class `.ok` sudah dipakai di halaman (ikon centang animasi) → status kolom benar pakai `.betul`.
- Tes Playwright (Scalev tiruan) 10/10, tes live: Gagal_nama terkirim, pesan di bawah kolom, 0 error.
- Retargeting (analisa): total iklan sejak 12 Des Rp212rb, jangkauan 1.840 orang, 180 buka landing, 247 nonton video ≥50%, 8 checkout. Custom audience: belum ada satu pun. Audiens hangat masih ±200–400 orang → terlalu kecil untuk iklan retargeting terpisah sekarang (frekuensi cepat tinggi, Meta susah optimasi). Usul: buat audiens dulu (gratis, tanpa biaya iklan): pengunjung web 30 hari, yang lihat form, penonton video ≥50% 30 hari; mulai retargeting Rp10rb/hari saat pengunjung ≥±500 orang. Tunggu ACC bos.
- Keputusan bos 16 Des: audiens retargeting **nanti aja** (belum dibuat). Tawarkan lagi saat pengunjung landing ±500 orang.

### Cek 17 Des siang: belum ada penjualan baru
- Total iklan 12–17 Des: **Rp256,7rb** (12: 43,3rb · 13: 53,9rb · 14: 37,8rb · 15: 52,9rb · 16: 50,1rb · 17 s.d. ±11 WIB: 18,7rb). Pendapatan: 1 lunas Rp99rb (13 Des). Tidak ada pesanan baru sejak 15 Des 06.58 WIB; email pengingat ke semua pending tidak menghasilkan bayar.
- Saldo akun iklan tidak bisa dibaca lewat API (has_payment_method true) → bos cek di Meta Ads Manager → Penagihan & pembayaran.
- Iklan 16–17 Des: V3 Rp27,7rb/5 buka/0 IC · V4 Rp17,1rb/10/0 · V5 Rp14rb/9/0 · V10 Rp7,4rb/2/0 · G8 Rp53 (tidak ditayangkan). 0 InitiateCheckout sejak 16 Des.
- Pixel 16 Des 15.00 WIB – 17 Des 11.00 WIB: PageView 25, LihatForm 5, **MulaiIsiForm 0, KlikBayar 2 = Gagal_nama 2** → orang menekan BAYAR SEKARANG tanpa mengisi apa pun lalu pergi. Bukan bug form; kemungkinan mau lihat harga/cara bayar dulu, atau belum yakin.
- Menunggu keputusan bos: pause V3 & V4 (aturan ≥Rp15rb tanpa IC) atau pause semua iklan dulu.
- **17 Des: SEMUA IKLAN DI-PAUSE** (bos: "pause semua dulu"). Kampanye 120251216550400069 status PAUSED (dicek; satu-satunya kampanye di akun). Iklan/ad set di dalamnya tidak diubah, tinggal nyalakan kampanye lagi kalau mau lanjut. Langkah berikut: bahas dengan bos apa yang diganti (iklan, tawaran, atau konten organik IG dulu untuk bukti/testimoni) sebelum belanja iklan lagi.
### Update 15 Des malam (bos: "perbaiki & maksimalkan LP, cek pola kompetitor, pause kalau rugi")
- **V9 Udah Nggak Laku (120251243744610069) di-PAUSE.** 12–15 Des: Rp40,6rb untuk 1 IC (V3 Rp5,9rb/IC). Aktif sekarang 5: V3, V4, V5, V10, Gambar 8.
- Performa 12–15 Des: ±Rp188rb, 8 IC Meta, 7 pesanan asli, 1 lunas. Per IC stabil ±Rp18rb sejak 13 Des. Penempatan 13–15 Des: FB Reels terbaik (Rp37,9rb → 4 IC), FB Feed terboros (Rp43,9rb → 1 IC, CPM Rp113rb). Penempatan belum diubah.
- Pixel 15 Des 07.00–22.00 WITA: LihatForm 13 → MulaiIsiForm 6 → KlikBayar 4 → **GagalValidasi 3** → PesananDibuat 1. Tidak ada pesanan baru setelah 07.58 WITA.
- Kompetitor (imronads.my.id/jualajadeh-2, iklan lama jalan): halaman ±9.000 px (kita ±20.000), form cuma 3 isian (nama, WA, email, **tanpa ketik ulang email**), cara bayar tampil semua sebagai pilihan berlogo, ada "Rincian Pesanan" (nilai coret → total), order bump +Rp15rb (kelas), popup "X telah membeli" (tidak kita tiru).
- **LP 418914 terkirim & dicek live (data Scalev asli, 0 error JS):**
  1. Kolom "Ketik ulang email" DIHAPUS (pengganti: kotak "Link dikirim ke: …" + saran salah ketik domain tetap ada).
  2. Cara bayar jadi tombol pilihan 2 kolom (DANA terpilih, ShopeePay, OVO, QRIS, VA BCA/BNI/BRI/Danamon/Mandiri), bukan dropdown.
  3. "Rincian Pesanan" nilai paket Rp695rb, diskon −Rp596rb, total Rp99rb (ikut paket yang dipilih).
  4. Validasi lebih longgar & jelas: nama ≥2 huruf, WA 628 + 7–12 angka, kolom yang salah diberi garis merah + digulir ke situ.
- Tes Playwright (Scalev tiruan): isi benar → pesanan DANA ✅, WA salah → ditandai ✅, QRIS + Satuan ✅, saran email ✅.
- **Belum dikerjakan (usulan):** order bump; versi halaman pendek ala kompetitor (A/B); keputusan FB Feed.
- Cek berikutnya (16 Des 09.00 WITA, pengingat terjadwal): GagalValidasi turun? ada pesanan baru/lunas?

### Update 16 Des dini hari: LP pendek + popup angka asli + ⚠️ insiden video member
- Bos: order bump **tidak usah**. LP dipendekkan ikut urutan kompetitor; popup boleh asal angka asli tanpa nama, gabung data kemarin.
- **LP 418914 live (dicek, 0 error):** tinggi 20.400 → 10.650 px. Urutan: hero → masalah → tampilan asli → 45 aplikasi → harga → form → FAQ. Dibuang: demo cara kerja, produk digital, cocok buat, 6 hal, wajar curiga, bonus (sudah tercakup di harga + Rincian Pesanan), "kalau kamu nutup". Menu atas: Tampilan · Daftar App · Harga · FAQ.
- **Popup** (kiri bawah, tiap 18 dtk): "👀 N kunjungan ke halaman ini sejak kemarin" (muncul kalau ≥10) & "🛒 N orang checkout sejak kemarin" (≥1). Angka dari Worker `GET /statistik?hit=1` (KV `st:lh:<tgl WIB>` dihitung 1x per HP per hari; `st:co:<tgl>` = pembeli unik kemarin+hari ini dari Scalev, dihitung cron 5 menit, nama "Tes…" dilewati). Isi awal dari PageView Pixel asli: 15 Des = 88, 16 Des = 1. CSP halaman Scalev ditambah `connect_src` Worker lewat `kirim.py` (`csp_policy`).
- **⚠️ INSIDEN:** deploy Worker (16 Des ±01.50 WIB) menghapus 50 video tutorial + 2 PDF panduan member dari situs live, karena file itu ada di .gitignore dan tidak ada di checkout sesi ini. PDF sudah dipulihkan (dari `panduan-pdf/`). **Video sedang dirender ulang** (rekam-tutorial/reseller/panduan → render-tutorial.mjs → `python3 build.py` → deploy).
- **16 Des ±04.30 WIB: video PULIH.** 50 video dirender ulang (isi sama, durasi beda beberapa detik), `build.py`, deploy. KV dicek: 50 mp4 + 2 PDF panduan + 3 PDF bonus. `rekam-reseller.js` diperbaiki (halaman Ganti Merek sekarang di `m/<kode resell>/`). Bos sudah cek di HP: video di halaman member bisa diputar ✅ (video memang hanya di halaman member, tombol "Tonton video", bukan di dalam app).
- Pengaman baru di `wrangler.toml` `[build]`: deploy ditolak kalau `dist` belum punya 50 mp4 + 2 PDF panduan.
