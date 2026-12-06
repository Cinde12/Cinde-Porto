# Cinde Personal Portfolio

Starter website portofolio responsif dengan tema merah, hitam, dan putih. Dibangun menggunakan Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, dan Supabase.

## Fitur
- Landing page responsif: Home, About, Education, Projects, Certificates, Contact.
- Animasi reveal dan transisi halus.
- Filter kategori projek dan preview sertifikat.
- Admin login berbasis Supabase Auth.
- Tambah dan hapus projek / sertifikat dari dashboard.
- Upload gambar ke Supabase Storage.

## 1. Persiapan
Install Node.js LTS, lalu dari folder project jalankan:

```bash
npm install
```

Salin `.env.example` menjadi `.env.local`, kemudian isi URL dan anon key dari project Supabase.

```bash
npm run dev
```

Buka http://localhost:3000. Tanpa konfigurasi Supabase, halaman utama tetap tampil menggunakan data contoh. Login admin dan penyimpanan konten membutuhkan Supabase.

## 2. Konfigurasi Supabase
1. Buat project di https://supabase.com.
2. Buka Project Settings > API, salin Project URL dan anon/public key ke `.env.local`.
3. Buka SQL Editor dan jalankan isi `supabase/schema.sql`.
4. Buka Authentication > Users, buat akun admin menggunakan email dan password.
5. Login melalui `http://localhost:3000/admin/login`.

## 3. Variabel lingkungan
```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

## 4. Catatan penting
- Jangan pernah memasukkan `service_role` key ke variabel `NEXT_PUBLIC_*` atau ke kode frontend.
- Kebijakan RLS pada SQL mengizinkan publik membaca konten, sedangkan hanya user yang login dapat menulis/menghapus.
- Bucket `portfolio-assets` dibuat public agar gambar dapat ditampilkan di halaman publik.
- Data pendidikan, email, tautan sosial, dan contoh konten masih perlu diganti dengan data asli.
- Untuk produksi, tambahkan fitur edit konten, validasi ukuran/tipe file, dan kebijakan admin yang lebih ketat (misalnya allowlist email admin).

## Struktur
```text
src/
  app/
    admin/login/
    admin/
    globals.css
    layout.tsx
    page.tsx
  components/
    portfolio.tsx
    admin-dashboard.tsx
  lib/
    data.ts
    supabase/
supabase/schema.sql
```


## Visual customization
The hero currently uses an abstract monogram artwork as a portrait placeholder. To personalize it with a real portrait, replace the profile-art block in `src/components/portfolio.tsx` with an image placed in `public/profile.jpg`. Update the education, contact, and social details before publishing.


## Foto profil
Foto profil hero tersimpan di `public/profile-hero.webp`. Ganti file tersebut dengan foto baru (nama file tetap sama) jika ingin memperbarui foto pada halaman utama.
