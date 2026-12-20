<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/logo-dark.svg">
    <img src="public/logo-light.svg" alt="TokGrab" height="64">
  </picture>
</p>

<p align="center">Unduh video, foto, dan audio TikTok tanpa watermark.</p>

<p align="center">
  <img src="app/icon.svg" alt="Ikon TokGrab" width="96" height="96">
</p>

## Tentang

TokGrab adalah aplikasi Next.js (App Router) dan TypeScript. Pengguna menempel link TikTok, memilih kualitas, lalu mengunduh file lewat proxy server. Tampilan mengikuti gaya iOS: daftar bergrup, bilah navigasi tembus pandang, dan mode terang atau gelap otomatis mengikuti sistem.

## Logo

Tanda logo adalah segitiga putar yang dibalik ke bawah dan menempel di bawah sebuah balok. Bentuknya membentuk huruf T dari TokGrab sekaligus tombol putar video yang sedang ditarik turun. Versi lengkap ada di `public/logo-light.svg` dan `public/logo-dark.svg`, tanda saja di `public/logo-mark.svg`, dan ikon aplikasi di `app/icon.svg`.

| Berkas | Fungsi |
| --- | --- |
| `public/logo-light.svg` | Logo untuk latar terang |
| `public/logo-dark.svg` | Logo untuk latar gelap |
| `public/logo-mark.svg` | Tanda tanpa tulisan |
| `app/icon.svg` | Favicon dan ikon aplikasi |
| `app/apple-icon.png` | Ikon layar utama iOS |
| `public/icon-192.png`, `public/icon-512.png` | Ikon manifest |

## Halaman

| Rute | Isi |
| --- | --- |
| `/` | Form link TikTok, fitur, dan cara pakai |
| `/result?url=...` | Info konten dan pilihan unduhan |
| `/developer` | Profil developer, Telegram, dan dukungan lewat Saweria |
| halaman 404 | `app/not-found.tsx` |
| halaman error | `app/error.tsx` |

## Struktur

```
app/
  layout.tsx              Layout, font lokal, metadata
  globals.css             Seluruh styling
  page.tsx                Beranda
  not-found.tsx           Halaman 404
  error.tsx               Halaman error
  manifest.ts             Web app manifest
  icon.svg                Favicon
  apple-icon.png          Ikon iOS
  fonts/ios-semibold.woff Font tampilan
  developer/page.tsx      Halaman developer
  result/page.tsx         Halaman hasil
  api/download/tiktok/    GET /api/download/tiktok?url=...
  api/proxy/              GET /api/proxy?url=...&filename=...

components/               Komponen UI
hooks/useNotification.ts  Notifikasi
lib/                      Tipe, format, validasi, cache, unduhan
public/                   Logo, ikon, foto developer
```

## Cara kerja

1. Link dari kolom input dibersihkan. Teks hasil bagikan TikTok yang berisi link juga diterima.
2. Frontend memanggil `/api/download/tiktok`, yang meneruskan permintaan ke API pihak ketiga dan mengembalikan `{ success, data }`.
3. Hasil disimpan di `sessionStorage` bersama link asalnya, lalu pengguna diarahkan ke `/result`.
4. Tombol unduh memanggil `/api/proxy`, yang men-stream file dan mengirimnya sebagai lampiran.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Deploy ke Vercel

1. Push project ke repository Git.
2. Import repository di [vercel.com](https://vercel.com) sebagai New Project.
3. Klik Deploy. Tidak perlu konfigurasi tambahan.

## Catatan

- Sumber data memakai `https://zelora-api.vercel.app/download/tiktok`. Ganti `UPSTREAM_API` di `app/api/download/tiktok/route.ts` untuk memakai penyedia lain.
- Proxy hanya menerima link http atau https ke host publik, mengikuti redirect dengan pemeriksaan ulang, dan menolak tipe file selain video, audio, dan gambar.
- Font `ios-semibold.woff` adalah subset Latin dari file font yang diberikan. File aslinya bernama SF Pro Text Semibold milik Apple, jadi periksa lisensinya sebelum dipakai di situs publik.
- Hanya memakai `next`, `react`, dan `react-dom`.

## Developer

Hanz Dev Official

- Telegram: https://t.me/hanzdevoffc
- Dukung: https://saweria.co/hanzreally
