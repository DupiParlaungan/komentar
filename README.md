# Komentar PDF Studio

Aplikasi web sederhana berbasis [PDF.js](https://mozilla.github.io/pdf.js/) untuk membuka, menavigasi, dan menata tampilan PDF langsung di browser. Dibuat sebagai inspirasi ringan dari PDF.js Express: tanpa backend, cukup buka di browser dan mulai membaca atau mempresentasikan PDF Anda.

## Fitur
- Buka PDF dari berkas lokal atau dari URL
- Navigasi halaman (sebelumnya/berikutnya) dengan counter halaman
- Zoom 50–200% dengan slider dan indikator persentase
- Rotasi kiri/kanan 90° per klik
- Drag & drop PDF ke area kanvas
- Pratinjau metadata dasar (judul, pembuat, tanggal)
- Tombol unduh (menggunakan berkas asli atau membuka URL di tab baru)
- Sampel PDF otomatis dimuat saat aplikasi dibuka untuk mencoba dengan cepat

## Struktur berkas
- `index.html` – kerangka UI dan pemuatan library PDF.js via CDN
- `styles.css` – styling responsif untuk header, sidebar kontrol, dan kanvas
- `main.js` – logika pemuatan dokumen, rendering halaman, kontrol zoom/rotasi, dan metadata

## Prasyarat
- Browser modern (Chrome, Firefox, Edge, Safari) dengan koneksi internet untuk memuat PDF.js dari CDN.
- Tidak diperlukan Node.js atau backend. Untuk akses file lokal tanpa pembatasan CORS, jalankan melalui server statis kecil.

## Cara menjalankan secara lokal
1. Clone atau unduh repositori ini.
2. Buka terminal di folder proyek.
3. Jalankan server statis, misalnya dengan Python 3:
   ```bash
   python -m http.server 8000
   ```
4. Buka http://localhost:8000 di browser.

> Tanpa server statis, membuka `index.html` langsung dari filesystem dapat gagal saat memuat berkas lokal karena pembatasan keamanan browser.

## Cara menggunakan
1. **Buka berkas lokal**: klik tombol "Buka PDF lokal" dan pilih berkas, atau seret & lepas ke area bertanda garis-garis.
2. **Buka dari URL**: tempel URL PDF lalu klik "Buka URL". Dokumen akan dimuat dan bisa dinavigasi.
3. **Navigasi halaman**: gunakan tombol "Sebelumnya" / "Berikutnya". Indikator halaman menunjukkan posisi aktif.
4. **Zoom & rotasi**: geser slider untuk memperbesar/mengecilkan, dan gunakan tombol rotasi kiri/kanan.
5. **Unduh**: klik "Unduh salinan" untuk mengunduh berkas asli (dari lokal) atau membuka URL di tab baru (dari sumber jarak jauh).

### Tips pemecahan masalah
- Jalankan melalui server lokal (mis. `python -m http.server`); membuka langsung `index.html` via `file://` kadang memblokir PDF.js worker di beberapa browser.
- Input berkas otomatis direset setelah file berhasil dimuat, sehingga Anda bisa memilih ulang file yang sama.
- Beberapa PDF dari email/unduhan mungkin tidak diberi MIME `application/pdf`. Fitur seret-lepas tetap menerima berkas dengan ekstensi `.pdf` agar tidak ditolak.

## Deployment
Karena seluruh aplikasi bersifat statis, Anda dapat men-deploy dengan menyalin tiga berkas (`index.html`, `styles.css`, `main.js`) ke layanan hosting statis apa pun (GitHub Pages, Netlify, Vercel, Cloudflare Pages, dsb). Pastikan akses internet tersedia agar CDN PDF.js dapat diambil saat runtime.

## Lisensi
Kode dirilis di bawah lisensi MIT.
