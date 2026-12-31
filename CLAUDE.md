# Kuburan Ide

@AGENTS.md

Situs berbahasa Indonesia tempat orang mengubur ide yang gagal atau tak sempat jadi. Pengunjung lain melihat nisannya, menggali untuk membaca isinya, lalu mengambil idenya atau menguburnya kembali.

- Produk dan aturan: `docs/PRD.md`
- Visual, aset, ukuran, gerak: `docs/DESAIN.md`
- Sudah sampai mana: `docs/STATUS.md`

## Perintah

- `npm run dev`
- `npm run cek` menjalankan typecheck, lint, test, dan build. Harus lolos sebelum pekerjaan disebut selesai.

## Cara kerja

- Proyek ini dibangun bertahap. Kerjakan hanya tahap yang diminta. Kalau ada yang perlu dari tahap lain, tulis di `docs/STATUS.md`, jangan dikerjakan.
- Kalau PRD dan permintaanku bertentangan, tanya dulu.
- Jangan menambah dependensi di luar yang disebut di prompt tanpa bertanya.
- Jangan commit, push, deploy, atau mengubah database produksi kecuali kuminta.
- Jangan menampilkan isi `.env*`. Variabel baru dicatat di `.env.example` tanpa nilainya.

## Keputusan yang tidak terlihat dari kode

- Teks antarmuka, URL, dan pesan galat berbahasa Indonesia. Nama variabel, tabel, dan fungsi berbahasa Inggris.
- `cacheComponents` aktif. Pembacaan data memakai `'use cache'` dengan `cacheTag`, dan `updateTag` hanya bisa dipanggil dari Server Action.
- Deskripsi ide tidak boleh ikut terkirim ke browser sebelum makamnya digali. Ini berlaku untuk HTML, props, metadata, dan gambar OG.
- Database memakai driver `neon-http`, yang tidak mendukung `db.transaction()`. Pakai satu pernyataan SQL atau `db.batch()`.
- Paket gratis Vercel hanya memberi satu aturan rate limit. Batas utama ada di database, aturan Vercel hanya lapis kedua.
- Banyak pengunjung seluler berbagi satu IP. Jangan pakai IP sebagai identitas orang.
- Garis goyang sudah jadi bagian dari path SVG. Jangan menambah filter `feTurbulence` atau `feDisplacementMap`.
