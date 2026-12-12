# Iklan V5 & V6: Karakter "Mei" (Flow → edit Remotion)

**Status: DRAF, tunggu bos cek dulu sebelum generate di Flow.**

- Produk: Paket Resell 45 Mini Apps UMKM, Rp99rb (normal Rp199rb, naik 1 Jan 2027).
- Link: https://miniapps.myscalev.com/promo
- Halaman: Usaha Digital Id
- Durasi: 45 detik, format 9:16.
- Sumber konteks: RANGKUMAN F36–F50, `ads-pack-usaha-digital.md`, `landing/offer.md`.

---

## 0. Ringkasan cepat

| | V5 "Jangan Checkout Dulu" | V6 "Atas Nama Aku" |
|---|---|---|
| Angle | Pattern interrupt: iklan yang nyuruh *jangan beli*, lalu 3 syarat cek → paket ini lolos semua | Demo + harga jangkar: aplikasi atas nama sendiri, bandingin sama biaya programmer |
| Hook 0–3 dtk | Tangan "STOP" ke kamera + "Jangan checkout dulu…" | Nunjukin HP: "Ini aplikasi kasir atas nama aku sendiri…" |
| Rasa rugi | "Habis 31 Des naik **dua kali lipat**" (Rp99rb → Rp199rb, nyata) | "Programmer bisa jutaan, di sini 45 cuma Rp99rb" + "sampai 31 Des, jangan nyesel" |
| Lokasi | Kamar/studio rumahan terang (gaya UGC) | Meja kerja kafe/ruko + 1 adegan depan warung |
| Beda dari V1–V4 | V1–V4 tanpa wajah (faceless) + suara ElevenLabs. V5–V6 pakai wajah dan suara langsung dari Flow (lip-sync), jadi lebih personal dan lebih susah di-skip. | |

**Kenapa angle ini:** V1–V4 semuanya narasi tanpa wajah. Hari pertama, iklan dengan hook masalah (Gambar 2: "ujungnya nggak kepake?") paling banyak buka landing. Datanya masih tercampur Audience Network, jadi belum bisa dijadikan kesimpulan. V5 bawa pola masalah itu ke video berwajah. V6 menguji pola demo + jangkar harga.

### Aturan yang tetap dipegang
- **Tanpa janji penghasilan**: nggak ada angka profit, testimoni, atau jumlah pembeli.
- **Nggak nyinggung kompetitor, iklan lain, atau komentar.**
- **Tanpa WA admin.**
- Harga dan tanggal sesuai yang beneran berlaku: Rp99rb sampai 31 Des, 1 Jan naik ke Rp199rb.
- **Mei = presenter brand**, bukan pembeli yang ngaku dapat untung. Di V6 dia *mendemokan* Ganti Merek. Layar aplikasi yang tampil adalah hasil asli Ganti Merek dengan nama "Mei Store" yang gua render sendiri, jadi demonya jujur.

### ❓ Yang perlu bos putuskan
1. **Hook V6 pakai "aku"** ("atas nama aku… aku nggak bisa coding"). Ini persona presenter, bukan klaim hasil. Kalau bos mau 100% aman, pakai hook cadangan H6-B / H6-C.
2. **Suara.** Usul gua: suara langsung dari Flow (lip-sync). Kalau suara Mei beda-beda antar klip, bos masukin audio tiap klip ke **ElevenLabs Voice Changer** (speech-to-speech) pakai 1 suara yang sama. Timing dan gerak bibir tetap pas.
3. **Nama karakter "Mei"** dan **nama toko demo "Mei Store"**. Boleh diganti.

---

## 1. Cara kerja di Flow (urutan)

1. **Bikin karakter dulu** (prompt G1). Generate 4 variasi, pilih 1 wajah favorit. Ini jadi **referensi tetap**.
2. Pakai G1 sebagai *ingredient*/referensi buat bikin **G2 (lembar karakter)**, lalu **frame awal** tiap lokasi (G3–G5).
3. Generate video pakai **Frames to Video** (frame awal = G3/G4/G5) atau **Ingredients to Video** (G1 + G2). Rasio **9:16**, model **Veo terbaru (Quality)** kalau kredit cukup.
4. Tiap iklan = **6 klip × 8 detik** (C1–C6), plus **2 hook cadangan** (H-B, H-C) buat A/B test. Total 8 klip per iklan.
5. Kalau ada klip yang mulutnya aneh, tangannya rusak, atau muncul teks/subtitle, generate ulang klip itu aja (biasanya 2–3x sampai dapat).
6. **Kirim ke gua:** `V5-C1.mp4 … V5-C6.mp4`, `V5-HB.mp4`, `V5-HC.mp4`, dan seterusnya untuk V6. Semua teks, harga, ikon, dan layar aplikasi gua tambah di Remotion. **Jangan minta Flow nulis teks**, hasilnya pasti berantakan.

> Naskah tiap klip sengaja dibuat ±12–16 kata supaya muat 8 detik dengan tempo santai-cepat. Angka ditulis huruf biar dibacanya benar.

---

## 2. Prompt GAMBAR (karakter + frame awal)

### G1 — Karakter utama "Mei" (referensi wajah)
```
Photorealistic portrait photo, 9:16 vertical. A 24-year-old Chinese-Indonesian woman with fair warm-toned skin, soft oval face, natural double eyelids, warm friendly smile showing a little teeth, straight glossy black hair just past the shoulders with soft face-framing layers, natural "no-makeup" makeup with soft rosy lips, small simple silver stud earrings. She has a curvy, full-figured hourglass body, dressed modestly and elegantly: a cream-colored fitted ribbed knit top with long sleeves and a high crew neckline, tucked into high-waisted wide-leg beige trousers, thin brown belt. Medium shot from the waist up, facing the camera, relaxed confident posture. Bright, airy, minimalist room background with a white wall, a green potted plant and soft window daylight from the left, gentle bokeh. Shot on a 50mm lens, f/2.0, natural skin texture, true-to-life colors, social-media creator aesthetic. No text, no logo, no watermark.
```

### G2 — Lembar karakter (konsistensi)
Upload G1 sebagai referensi:
```
Character reference sheet of the exact same woman from the reference image, same face, same hair, same curvy hourglass figure, same modest outfit (cream long-sleeve high-neck ribbed knit top, high-waisted wide-leg beige trousers, thin brown belt, small silver stud earrings). Three views side by side on a plain light-gray studio background: front view full body, three-quarter view from waist up, side profile from waist up. Plus a row of four small head shots with expressions: friendly smile, surprised with raised eyebrows, serious "listen to me" look, playful wink. Even soft studio lighting, photorealistic, consistent identity across all views. No text, no labels.
```

### G3 — Frame awal V5 (studio rumahan)
Upload G1 sebagai referensi:
```
Photorealistic 9:16 vertical frame. The same woman from the reference image (same face, hair, curvy figure and modest cream long-sleeve high-neck knit top with beige wide-leg trousers) stands in a bright cozy home studio: white wall, a tall green monstera plant, a wooden shelf with a few books and a small warm lamp, soft window daylight from the left. Medium shot from the waist up, centered, she looks straight into the camera with a confident, slightly playful expression, holding a smartphone in her right hand with the screen facing her body (screen not visible). Shot like a high-quality creator video on a 35mm lens, shallow depth of field, clean natural colors. No text, no logo.
```

### G4 — Frame awal V6 (meja kerja kafe/ruko)
Upload G1 sebagai referensi. Outfit beda supaya V6 terasa iklan lain, tapi tetap sopan:
```
Photorealistic 9:16 vertical frame. The same woman from the reference image (same face and hair, same curvy hourglass figure), now wearing a modest sage-green button-up shirt with long sleeves rolled to the forearms, buttoned up to the collar, tucked into high-waisted straight dark-blue jeans, small silver stud earrings. She sits at a light wooden table in a small modern Indonesian cafe-shop (ruko) with warm afternoon light, a laptop closed beside her, a glass of iced coffee, blurred shelves in the background. Medium shot from the chest up, she holds a smartphone up near her face with the screen facing away from the camera toward herself, smiling proudly at the camera. 35mm lens, shallow depth of field, warm natural tones. No text, no logo.
```

### G5 — Frame awal V6 klip 5 (depan warung)
Upload G4 sebagai referensi:
```
Photorealistic 9:16 vertical frame. The same woman (same face, hair, sage-green long-sleeve buttoned shirt and dark-blue jeans) stands in front of a small, tidy Indonesian neighborhood warung (kiosk) in the daytime: shelves of snacks and drinks, hanging coffee sachets, a small glass display counter. She stands at the left of frame holding her smartphone at chest height with the screen facing away from camera, turned toward the camera, friendly smile. Soft daylight, slightly warm, realistic street-level everyday atmosphere, shallow depth of field. No readable text on signs, no logos.
```

### G6 — Cover Reels (opsional, 2 buah)
Upload G1/G4 sebagai referensi, ruang kosong di atas untuk judul dari gua:
```
Photorealistic 9:16 vertical photo of the same woman from the reference image, [V5: cream high-neck long-sleeve knit top, holding her open palm toward the camera in a "stop" gesture with a playful serious face] / [V6: sage-green long-sleeve buttoned shirt, holding a smartphone toward the camera with the screen facing away, excited surprised smile]. Placed in the lower two thirds of the frame, the upper third is clean empty soft-blurred background (space for a headline). Bright, high-contrast, eye-catching creator thumbnail look. No text.
```

---

## 3. Prompt VIDEO — V5 "Jangan Checkout Dulu" (45 dtk)

**Template yang sama untuk semua klip V5.** Tempel blok "Gaya tetap" di akhir tiap prompt:
```
Gaya tetap: Photorealistic 9:16 vertical, the same young Chinese-Indonesian woman from the reference (same face, black shoulder-length hair, curvy hourglass figure, modest cream long-sleeve high-neck knit top, beige wide-leg trousers), bright cozy home studio with white wall and monstera plant, soft window daylight. She speaks Indonesian in a warm, bright, confident young female voice, casual Jakarta accent, natural fast-paced creator delivery, accurate lip-sync. Audio: only her voice and quiet room tone, no music. No subtitles, no captions, no on-screen text, no logos, phone screen never visible to camera.
```

| Klip | Detik | Prompt video (+ Gaya tetap) | Dialog (Indonesia) | Edit Remotion |
|---|---|---|---|---|
| **C1 Hook** | 0–7 | She steps quickly into frame from the right, stops in a medium shot and pushes her open palm toward the lens in a firm "stop" gesture, eyebrows raised, half-serious half-playful. Slight handheld push-in. | "Stop. Jangan checkout paket aplikasi siap jual dulu, sebelum kamu cek tiga hal ini." | Freeze 3 frame + flash putih. Teks besar "✋ JANGAN CHECKOUT DULU" (huruf per huruf, getar). Subtitle karaoke kuning. Bunyi *rem*/stop. |
| **C2** | 7–15 | Medium close-up, she holds up one finger, tilts head, slightly skeptical look, then a small shrug on the second sentence. Static camera, subtle zoom-in. | "Satu. Aplikasinya dipakai tiap hari, nggak? Kalau cuma dicoba sekali, susah dijual lagi." | Kartu checklist muncul di samping: "① Dipakai tiap hari?" Ikon tong sampah buat "dicoba sekali". Bunyi *pop*. |
| **C3** | 15–22 | She holds up two fingers, then mimics writing a name in the air with her finger and points at herself on "merekmu". Camera slowly orbits a few degrees to the left. | "Dua. Bisa ganti nama dan logo sendiri? Biar dijual atas merekmu, bukan merek orang." | "② Ganti merek sendiri?" + mini-animasi logo "Toko Contoh" berubah jadi "MEREKMU". |
| **C4** | 22–30 | She holds up three fingers, then rubs her thumb and fingers together (money gesture) and makes a slightly annoyed face on "nombok". Static medium shot. | "Tiga. Ada biaya bulanan atau API? Kalau ada, ujung-ujungnya kamu yang nombok." | "③ Ada biaya bulanan/API?" Tagihan bulanan berjatuhan lalu dicoret merah. |
| **C5 Reveal** | 30–37 | She smiles broadly, turns the phone in her hand toward herself and taps it, then looks back at the camera nodding confidently. Gentle push-in. | "Paket ini lolos tiga-tiganya. Empat puluh lima aplikasi kasir, stok, utang, buku kas. Atas namamu." | 3 centang hijau *stamp* berurutan ✅✅✅. Layar HP asli (rekaman app) + grid 45 ikon meledak keluar. Bunyi *ding* ×3. |
| **C6 CTA** | 37–45 | She leans slightly closer to the camera, raises her eyebrows with urgency, then points down toward the bottom of the screen on the last words. Static, slight push-in. | "Sembilan puluh sembilan ribu, cuma sampai akhir Desember. Habis itu naik dua kali lipat. Cek sekarang." | Label harga: ~~Rp199rb~~ → **Rp99rb** (coret beranimasi). Chip "s.d. 31 Des · 1 Jan naik". Panah besar ke bawah + tombol "Pesan Sekarang" berdenyut. Bunyi *ka-ching*. |

**Hook cadangan V5 (ganti C1, 0–7 dtk):**
- **H5-B**: She looks up from her phone as if just noticing the viewer, raises one finger "wait". → "Mau jualan aplikasi? Tahan dulu jempolmu. Tonton ini sampai habis, biar nggak salah beli."
- **H5-C**: She sits on the edge of the table, arms crossed, serious face, then a small smile. → "Jangan beli aplikasi buat dijual lagi, kalau kamu belum tahu tiga hal ini."

---

## 4. Prompt VIDEO — V6 "Atas Nama Aku" (45 dtk)

**Gaya tetap V6** (tempel di akhir prompt C1–C4 dan C6):
```
Gaya tetap: Photorealistic 9:16 vertical, the same young Chinese-Indonesian woman from the reference (same face, black shoulder-length hair, curvy hourglass figure, modest sage-green long-sleeve shirt buttoned to the collar, dark-blue high-waisted jeans), small modern Indonesian cafe-shop with warm afternoon light, wooden table, iced coffee. She speaks Indonesian in a warm, bright, confident young female voice, casual Jakarta accent, natural fast-paced creator delivery, accurate lip-sync. Audio: only her voice and soft cafe ambience, no music. No subtitles, no captions, no on-screen text, no logos, phone screen never visible to camera.
```
C5 pakai lokasi warung (frame G5). Ganti kalimat lokasi di "Gaya tetap" jadi: *in front of a small tidy Indonesian neighborhood warung in daylight, soft street ambience*.

| Klip | Detik | Prompt video (+ Gaya tetap) | Dialog (Indonesia) | Edit Remotion |
|---|---|---|---|---|
| **C1 Hook** | 0–7 | Close-up, she quickly brings the phone toward the lens as if showing it off (screen facing away), excited proud grin, then pulls it back and laughs softly, shaking her head in disbelief. Handheld feel. | "Ini aplikasi kasir atas nama aku sendiri. Padahal aku nggak bisa coding sama sekali." | Potong ke **layar asli** app Kasir bertuliskan "Mei Store" (hasil Ganti Merek), zoom cepat. Teks "Atas nama AKU SENDIRI 😳". Subtitle karaoke. |
| **C2** | 7–15 | Medium shot, she counts on her fingers with a skeptical "can you believe it" face, then holds up both hands with spread fingers on "empat puluh lima". Static camera. | "Minta programmer bikin satu aplikasi kasir aja, biayanya bisa jutaan. Di sini ada empat puluh lima." | Kiri: "1 aplikasi = Rp jutaan" (kartu abu-abu). Kanan: "45 aplikasi = Rp99rb" (kartu hijau menyala). Penghitung 1 → 45 berputar cepat. |
| **C3** | 15–22 | She ticks items off on her fingers one by one while listing, energetic nods, slight camera drift right. | "Kasir, stok, nota, catatan utang, buku kas, laundry, kos. Semua yang dibuka UMKM tiap hari." | Ikon app asli (ikon.json) muncul satu per satu ikut tiap kata. Teks "dibuka TIAP HARI". |
| **C4 Demo** | 22–30 | She looks down at the phone, types quickly with her thumb, then turns her face to the camera with a wide-eyed "wow" expression on "langsung jadi merekmu". Over-the-shoulder-ish medium close-up, screen not visible. | "Caranya, isi nama, logo, sama nomor WhatsApp sekali. Empat puluh lima aplikasi langsung jadi merekmu." | Rekaman **asli** alat Ganti Merek: isi "Mei Store" + logo → 45 ikon berganti merek berurutan (efek *domino flip*). Bunyi *swoosh*. |
| **C5** | 30–37 | (frame G5, depan warung) She walks two steps toward the camera in front of the warung, gestures back at the shop with an open hand, then smiles at the camera. Smooth handheld tracking. | "Online-kan gratis, jalan tanpa internet, nggak ada biaya bulanan. Tinggal tawarin ke UMKM sekitarmu." | 3 chip centang: "Hosting gratis" · "Jalan offline" · "Tanpa bulanan". Ikon wifi dicoret. |
| **C6 CTA** | 37–45 | Back at the cafe table, close-up, she taps the table lightly for emphasis, serious-but-friendly face, then points down toward the bottom of the screen. Slight push-in. | "Sembilan puluh sembilan ribu, sekali bayar, cuma sampai tiga puluh satu Desember. Jangan sampai nyesel." | ~~Rp199rb~~ → **Rp99rb**. "Hemat Rp100rb" + "Naik lagi 1 Januari". Tombol "Pesan Sekarang" + panah. Bunyi *ka-ching*. |

**Hook cadangan V6 (ganti C1):**
- **H6-B** (tanpa "aku"): She holds up the phone with the screen facing away, raises an eyebrow, slight smirk. → "Empat puluh lima aplikasi atas nama kamu, harganya kurang dari sekali nongkrong berdua."
- **H6-C**: She leans in close to the lens, whispering tone, conspiratorial smile. → "Kamu bisa punya toko aplikasi sendiri malam ini. Tanpa coding, tanpa server."

---

## 5. Rencana edit Remotion (dua-duanya)

Dibuat di `paket-umkm/video-iklan/` (komposisi baru `V5-JanganCheckout`, `V6-AtasNamaAku`).

- **Potong cepat:** buang jeda di awal/akhir tiap klip, target total ≤45 dtk. Setiap ±2 dtk ada gerakan (zoom-in 105–110%, *punch-in* di kata penting) supaya mata nggak bosan.
- **Subtitle karaoke**: kata aktif kuning/lime, 2–4 kata per baris, posisi tengah-bawah. Waktu kata diambil dari Whisper (sama seperti V1–V4).
- **Bar progres tipis di atas** layar. Bikin orang mau nunggu sampai habis.
- **Motion graphic** pakai tema gelap-lime landing (#090a08 / #c9ed3a), font tebal kondensed.
- **Layar aplikasi selalu ASLI**: diambil dari rekaman tutorial dan hasil Ganti Merek "Mei Store", ditampilkan di bingkai HP melayang (komponen HP dari `Tutorial.tsx`).
- **Harga**: coret Rp199rb → Rp99rb + "s.d. 31 Des". Teks statis, bukan hitung mundur (video tayang berhari-hari, angka harinya bakal salah).
- **Audio**: suara Flow (atau hasil ElevenLabs Voice Changer) + musik latar bebas lisensi `latar.mp3` di volume ±0,12. SFX (stop, pop, ding, swoosh, ka-ching) dibuat sendiri dari sintesis Python supaya bebas lisensi.
- **Ekspor:** 1080×1920, ±45 dtk. Tiap iklan ada 3 versi hook (C1 / H-B / H-C). Totalnya 6 video untuk A/B test di ad set.

## 6. Setelah jadi
1. Gua kirim pratinjau (link artifact) → bos cek → revisi.
2. Upload ke Meta sebagai iklan baru di ad set yang sama (penempatan FB+IG saja, F50), status **PAUSED** sampai bos bilang terbit.
