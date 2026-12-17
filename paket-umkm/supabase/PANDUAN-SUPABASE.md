# Panduan pasang Supabase (sinkron HP + laptop)

Waktu: ±15 menit. Cukup sekali. Semua langkah dilakukan pemilik di browser (laptop lebih nyaman).
Nama menu di Supabase kadang berubah sedikit; cari yang namanya mirip.

## 1. Buat akun & project
1. Buka **supabase.com**, lalu pilih **Start your project**. Daftar pakai GitHub atau email.
2. Pilih **New project**:
   - **Name:** `untung-bersih`
   - **Database password:** buat sendiri, lalu **simpan** (misalnya di catatan HP). Password ini tidak perlu dikirim ke Claude.
   - **Region:** **Southeast Asia (Singapore)**
   - **Plan:** Free
3. Tunggu 1–2 menit sampai project siap.

## 2. Pasang tabel & fungsi
1. Menu kiri: **SQL Editor**, lalu **New query**.
2. Buka file `paket-umkm/supabase/setup.sql` di GitHub, salin **semua** isinya, tempel, lalu klik **Run**. Hasilnya harus "Success".
3. Buat query baru, tempel 2 baris ini, **ganti dengan email Anda**, lalu **Run**:
   ```sql
   insert into public.admin (email) values ('email-anda@gmail.com') on conflict do nothing;
   insert into public.pembeli (email, catatan) values ('email-anda@gmail.com', 'pemilik') on conflict do nothing;
   ```
   Email ini menjadi **admin**: setelah login di aplikasi, muncul menu **Kelola pembeli**.

## 3. Email login berisi kode 6 angka
Aplikasi meminta **kode angka**, bukan link. Jadi template email harus diubah.
1. Menu kiri: **Authentication**, lalu **Emails** (atau **Email Templates**).
2. Ubah **dua** template: **Magic Link** dan **Confirm signup**. Isi keduanya dengan:
   - **Subject:** `Kode masuk Untung Bersih`
   - **Body:**
     ```html
     <h2>Kode masuk Untung Bersih</h2>
     <p>Masukkan kode ini di aplikasi:</p>
     <p style="font-size:28px;font-weight:bold;letter-spacing:4px">{{ .Token }}</p>
     <p>Kode berlaku 1 jam. Abaikan email ini kalau Anda tidak sedang login.</p>
     ```
3. **Authentication**, lalu **Sign In / Providers**, lalu **Email**. Pastikan Email **aktif**. Kalau ada pilihan **Email OTP Length**, isi **6**.
4. **Authentication**, lalu **URL Configuration**. Isi **Site URL** dengan `https://paket-umkm.vercel.app`.

## 4. Kirim 2 hal ini ke Claude
Buka **Project Settings**, lalu **API** (atau **Data API** / **API Keys**). Salin:
- **Project URL**, contoh `https://abcdefgh.supabase.co`
- **anon public key** atau **publishable key** (yang berawalan `eyJ...` atau `sb_publishable_...`)

Dua hal itu memang dipasang di aplikasi, jadi aman dikirim lewat chat.
**Jangan kirim** `service_role` / `secret key` atau password database.

## 5. Sebelum mulai jualan (bisa nanti)
- Email bawaan Supabase hanya bisa mengirim **beberapa email per jam**. Itu cukup untuk tes, tapi tidak cukup untuk jualan.
- Sebelum iklan jalan, sambungkan layanan email (misalnya **Resend**, gratis 3.000 email/bulan, perlu domain sendiri). Caranya lewat **Authentication**, lalu **Emails**, lalu **SMTP Settings**. Claude bisa memandu langkahnya nanti.
- Project gratis bisa **dijeda otomatis** kalau 1 minggu tidak dipakai sama sekali. Selama ada pembeli yang memakai aplikasi, project tidak dijeda. Kalau sempat dijeda, buka dashboard Supabase lalu klik **Restore**.

## Cara pakai sehari-hari
- **Pembeli baru:** buka aplikasi dan login dengan email admin. Masuk ke **Lainnya**, lalu **Akun & sinkron**, lalu **Kelola pembeli**. Tempel email pembeli dari Scalev / OrderHero, lalu tekan **Tambahkan**.
- **Refund / cabut akses:** di daftar yang sama, tekan **Hapus** pada email pembeli.
- **Pembeli ganti HP:** pembeli bisa mengeluarkan perangkat lama sendiri di halaman Akun. Maksimal 2 perangkat per email.
