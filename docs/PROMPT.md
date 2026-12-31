# Prompt per tahap

Delapan tahap. Setiap tahap menghasilkan sesuatu yang bisa kamu buka dan coba, dan tidak menyentuh tahap berikutnya.

**Putaran untuk setiap tahap**
1. Kerjakan bagian "Kamu dulu" kalau ada.
2. Buka sesi baru, atau ketik `/clear`.
3. Tempel promptnya.
4. Coba sendiri dengan daftar "Kamu cek".
5. Kalau sudah cocok, tempel prompt penutup di bawah. Kalau belum, pakai prompt perbaikan.

**Prompt penutup** (setelah kamu puas)

```text
Tahap ini sudah oke. Perbarui docs/STATUS.md, lalu commit dengan pesan singkat berbahasa Indonesia. Jangan push.
```

**Prompt perbaikan**

```text
Ada yang belum pas di tahap ini:
- Yang kulakukan: [langkah]
- Yang terjadi: [hasil, tempel screenshot kalau soal tampilan]
- Yang kuharapkan: [hasil]

Cari penyebabnya dulu, perbaiki hanya itu, lalu tunjukkan buktinya.
```

Kalau dua kali perbaikan masih meleset, ketik `/clear` lalu tulis ulang promptnya dengan hal yang baru kamu ketahui. Untuk kembali ke keadaan sebelumnya, pakai `/rewind`.

---

## Tahap 0: Persiapan (kamu, tanpa prompt)

Butuh Node.js 20.9 ke atas, Git, serta akun GitHub dan Vercel.

1. Buat proyek kosong:

   ```bash
   npx create-next-app@latest kuburan-ide --ts --tailwind --eslint --app --src-dir --cache-components --empty --use-npm --yes
   ```

2. Salin isi folder `kuburan-ide` dari paket ini ke dalam proyek itu. Proyek harus dibuat lebih dulu, karena perintah di atas menolak folder yang sudah berisi `CLAUDE.md`.
3. Commit pertama:

   ```bash
   cd kuburan-ide
   git add -A && git commit -m "Awal proyek dan dokumen"
   claude
   ```

4. Baca `docs/PRD.md` sekali. Ganti yang bertanda (usulan) kalau tidak cocok.

---

## Tahap 1: Fondasi dan nisan

```text
Kerjakan tahap 1 Kuburan Ide: fondasi proyek dan komponen nisan.

Baca dulu @docs/PRD.md, @docs/DESAIN.md, dan lihat ketiga gambar di docs/desain/acuan/.

Yang dibuat:
1. Token warna, dua font lewat next/font/google, dan gaya dasar dari DESAIN bagian 2 dan 3. Layout berbahasa "id" dengan metadata dasar dan favicon dari nisan klasik.
2. Semua SVG di docs/desain/aset menjadi komponen atau berkas yang bisa dipakai ulang. Tentukan caranya dengan melihat ukuran berkas dan seberapa sering aset itu muncul di satu layar. Jelaskan pilihanmu dalam dua kalimat.
3. Tipe data makam dan daftar sebab meninggal sesuai PRD bagian 5 dan 6, plus fungsi format tanggal untuk tiga tingkat ketelitian.
4. Komponen Nisan untuk enam model, dengan kotak teks, ukuran huruf, dan aturan epitaf persis DESAIN bagian 4.
5. Komponen Tombol utama dan kedua, dengan keadaan hover, fokus, nonaktif, dan sedang mengirim.
6. 14 data contoh di satu berkas: semua model terwakili, 6 di antaranya dari gambar acuan, ada judul 40 karakter, ada kata sangat panjang, ada pemilik "Anonim", ada tanggal yang hanya tahun.
7. Halaman sementara /pratinjau yang menampilkan semua nisan dengan semua data contoh, semua tombol, dan semua warna. Halaman ini tidak boleh terbuka di produksi.
8. Perintah `npm run cek` untuk typecheck, lint, test (Vitest), dan build. Tambahkan test untuk format tanggal dan aturan ukuran teks nisan.
9. vercel.json dengan region function sin1.

Dependensi baru yang boleh: vitest.

Belum dikerjakan: halaman utama, menggali, database, form. Biarkan / berisi judul saja.

Selesai kalau:
- npm run cek lolos.
- Di /pratinjau tidak ada teks yang keluar dari kotaknya pada lebar nisan 160 px sampai 480 px. Buktikan dengan pemeriksaan di browser, bukan perkiraan.
- Nisan terlihat sama dengan docs/desain/acuan/model-nisan.png.

Tutup dengan daftar singkat berkas penting dan hal yang perlu kucek sendiri.
```

**Kamu cek:** buka `/pratinjau`, bandingkan dengan `model-nisan.png`.

**Lalu deploy pertama:** buat repo GitHub, push, impor di Vercel. Sejak sini, setiap push otomatis naik.

---

## Tahap 2: Kuburan yang bisa dijelajahi

```text
Kerjakan tahap 2: halaman utama yang bisa dijelajahi, masih dengan data contoh.

Baca dulu docs/STATUS.md, PRD bagian 4.1 dan 8, DESAIN bagian 5, 7, dan 8. Lihat docs/desain/acuan/halaman-utama.png.

Yang dibuat:
1. Komponen Petak 1440 x 900 dengan urutan lapisan, enam slot, dan variasi A, B, C sesuai DESAIN bagian 5.
2. Deretan petak yang digeser ke samping: gulir bawaan, tombol kiri dan kanan, seret tetikus, panah keyboard, roda tetikus.
3. Judul, pengantar, dan tombol "Kubur idemu" di petak pertama. Tombol mengarah ke /kubur yang untuk sekarang berisi halaman "segera".
4. Kartu makam yang terbuka saat nisan dipilih, memakai elemen dialog, bisa ditutup dengan Esc, dan fokus kembali ke nisannya. Nisan tetap tautan biasa ke /makam/[id] kalau JavaScript mati.
5. Pemuatan bertahap lewat satu fungsi pengambil data dengan cursor, 12 makam sekali ambil. Sekarang sumbernya data contoh yang diperbanyak menjadi 40, nanti diganti database tanpa mengubah komponen.
6. Keadaan kosong, memuat, gagal memuat, dan ujung kuburan.

Be ambitious soal suasana: petak B dan C harus sama hidupnya dengan petak A di gambar acuan, bukan versi kosongnya.

Batasan:
- Deskripsi ide tidak boleh ada di HTML atau data yang dikirim ke halaman ini.
- Petak yang jauh dari layar jangan ikut dirender penuh.
- Tidak ada dependensi baru.

Belum dikerjakan: menggali, database, form.

Selesai kalau:
- npm run cek lolos.
- Sambungan antar petak tidak terlihat.
- Kamu sudah melihat hasilnya di browser pada 360x740, 768x1024, 1440x900, dan 1920x1080, dan memperbaiki yang tidak pas. Tunjukkan screenshot-nya.
- Semua makam bisa dibuka hanya dengan keyboard, dengan urutan kiri ke kanan.
```

**Kamu cek:** geser di ponsel asli lewat URL preview Vercel. Terasa ringan? Teks nisan terbaca?

---

## Tahap 3: Menggali makam

```text
Kerjakan tahap 3: halaman /makam/[id] dan pengalaman menggali, masih dengan data contoh.

Baca dulu docs/STATUS.md, PRD bagian 4.2, 8, dan 9, DESAIN bagian 6, 7, dan 8. Lihat docs/desain/acuan/menggali.png.

Sebelum menulis kode, jelaskan rencanamu untuk urutan keadaan (tertutup, digali 1-5, terbuka, menutup, gagal) dan bagaimana tiap gerak dibuat. Lalu lanjut kerjakan tanpa menunggu.

Yang dibuat:
1. Adegan penampang tanah untuk desktop dan susunan khusus untuk layar di bawah 768 px.
2. Menggali dengan 5 sekop. Tiap sekop mengubah lubang, gundukan, dan posisi sekop. Barang terkubur muncul sedikit demi sedikit.
3. Route handler yang mengirim deskripsi makam. Dipanggil mulai sekop ke-3 dan ditampilkan setelah sekop ke-5.
4. Kertas berisi judul, pemilik, tanggal, sebab meninggal, dan deskripsi. Deskripsi 2.000 karakter harus tetap nyaman dibaca.
5. Tombol "Ambil ide ini" (untuk sekarang membuka pesan "segera") dan "Kubur kembali" yang menutup tanah.
6. Tautan kembali ke kuburan, ke posisi geser sebelumnya kalau datang dari sana.
7. Halaman 404 untuk makam yang tidak ada.

Dependensi baru yang boleh: motion. Pakai hanya kalau CSS tidak cukup.

Batasan:
- Deskripsi tidak boleh ada di HTML awal, props, atau metadata /makam/[id].
- Klik cepat berkali-kali tidak boleh merusak urutan.

Belum dikerjakan: database, menyimpan pengambilan ide, gambar OG.

Selesai kalau:
- npm run cek lolos, dengan test untuk urutan keadaan menggali.
- Berjalan dengan tetikus, sentuhan, dan keyboard saja. Pembaca layar mendapat pengumuman tiap tahap.
- Dengan prefers-reduced-motion, satu klik langsung membuka makam.
- Kegagalan mengambil isi sudah kamu simulasikan dan tombol "Coba lagi" bekerja.
- Kamu sudah melihatnya di browser pada 360x740 dan 1440x900. Tunjukkan screenshot tertutup, setengah tergali, dan terbuka.
```

**Kamu cek:** ini inti situsnya, jadi luangkan waktu. Terasa seperti menggali? Kalau kaku, sebutkan per gerak: jumlah pose, lama, dan jeda.

---

## Tahap 4: Database

**Kamu dulu**
1. Di proyek Vercel, buka Storage, pasang Neon, pilih region Singapura.
2. Di dashboard Neon, buat branch bernama `dev`.
3. Di terminal:

   ```bash
   npx vercel link
   npx vercel env pull .env.local
   ```

4. Di `.env.local`, ganti `DATABASE_URL` dengan alamat branch `dev`. Dengan begitu komputermu tidak pernah menyentuh data produksi.

```text
Kerjakan tahap 4: pindahkan data contoh ke Neon Postgres dengan Drizzle.

Baca dulu docs/STATUS.md, PRD bagian 5 dan 6, dan panduan caching di node_modules/next/dist/docs.

.env.local sudah berisi DATABASE_URL ke branch dev. Jangan tampilkan isinya.

Yang dibuat:
1. Skema ketiga tabel di PRD bagian 6, lengkap dengan enum, indeks, dan batasan unik. Batas panjang isian juga dijaga di database.
2. Skrip npm: db:generate, db:migrate, db:seed. Seed memakai data contoh, aman dijalankan berulang, dan menolak berjalan kalau NODE_ENV adalah production.
3. Lapisan data khusus server: ambil daftar makam dengan cursor, ambil satu makam tanpa deskripsi, ambil deskripsi. Hanya status visible yang keluar. Jumlah dan nama pengambil ide ikut terbawa dalam satu query, bukan satu query per makam.
4. Cache dengan 'use cache' dan cacheTag: satu tag untuk daftar, satu tag per makam. Tag dibuat lewat satu fungsi supaya tidak salah ketik.
5. Ganti sumber data di halaman utama, halaman makam, dan route handler. Komponen tampilan tidak perlu berubah.
6. .env.example dan bagian singkat di README tentang menyiapkan database dari nol.

Dependensi baru yang boleh: drizzle-orm, drizzle-kit, @neondatabase/serverless, server-only, tsx.

Belum dikerjakan: form dan penyimpanan apa pun dari pengunjung.

Selesai kalau:
- npm run cek lolos.
- Migrasi dan seed berjalan di branch dev dari keadaan kosong.
- Paginasi dengan 40 makam tidak melewatkan dan tidak menggandakan satu pun, termasuk saat beberapa makam punya created_at yang sama. Buat test-nya.
- Makam berstatus pending dan hidden menghasilkan 404, baik halamannya maupun route handler-nya.
```

**Kamu cek:** jalankan `npm run dev`, semuanya harus terlihat sama seperti tahap 3. Lalu jalankan migrasi ke produksi sekali, dengan alamat database produksi hanya untuk satu perintah itu. Minta Claude Code menuliskan perintahnya, kamu yang menjalankan.

---

## Tahap 5: Mengubur ide

```text
Kerjakan tahap 5: form mengubur ide di /kubur.

Baca dulu docs/STATUS.md, PRD bagian 4.4, 5, 7, dan 8, DESAIN bagian 3, 4, 7, dan 8.

Yang dibuat:
1. Satu skema Zod untuk PRD bagian 5, dipakai di browser dan server, dengan pesan galat berbahasa Indonesia yang memberi tahu cara memperbaikinya.
2. Form tiga bagian dengan pratinjau nisan yang berubah selama mengetik. Di desktop pratinjau selalu terlihat di samping. Di ponsel pratinjau ada di atas dan tidak menutupi isian.
3. Pemilih nisan berupa radio yang bisa dipakai dengan keyboard, menampilkan gambar dan namanya.
4. Isian tanggal: tahun wajib, bulan opsional, tanggal muncul setelah bulan dipilih. Jangan memakai kalender bawaan browser.
5. Penghitung karakter untuk judul, epitaf, dan deskripsi. Deskripsi baru menampilkan hitungan saat mendekati batas.
6. Server Action untuk menyimpan, memakai kunci unik per kiriman supaya klik ganda tidak menghasilkan dua makam. Setelah tersimpan, daftar makam diperbarui dengan updateTag.
7. Layar berhasil: animasi mengubur, tautan ke makam, tombol salin tautan.
8. Isian tersimpan di browser selama belum terkirim, lalu dihapus setelah berhasil.
9. Variabel KUBUR_DIBUKA. Kalau bukan "true" di produksi, /kubur menampilkan teks "Form ditutup" dan server menolak kiriman.

Dependensi baru yang boleh: zod.

Belum dikerjakan: BotID, rate limit, filter kata, laporan. Itu tahap 7, dan karena itu form harus tertutup di produksi.

Selesai kalau:
- npm run cek lolos, dengan test untuk skema: batas panjang, tiga ketelitian tanggal, urutan tanggal, dan penolakan tautan.
- Kiriman langsung ke Server Action dengan data salah tetap ditolak server.
- HTML dan skrip di semua isian tampil sebagai teks biasa.
- Kiriman gagal tidak menghilangkan isian.
- Kamu sudah mengubur satu ide lewat browser pada 360x740 dan 1440x900, lalu menemukannya di petak pertama. Tunjukkan screenshot-nya.
```

**Kamu cek:** kubur ide aslimu sendiri dari ponsel. Bagian mana yang membuatmu berhenti berpikir terlalu lama? Itu yang perlu disederhanakan.

---

## Tahap 6: Mengambil ide dan berbagi

```text
Kerjakan tahap 6: mengambil ide dan membagikan makam.

Baca dulu docs/STATUS.md, PRD bagian 4.3, 6, dan 9.

Yang dibuat:
1. Alur "Ambil ide ini" di atas kertas: isi nama, kirim, lalu tunas tumbuh di makam dan muncul tombol "Salin ide".
2. Server Action pengambilan dengan cookie pengunjung acak: httpOnly, secure di produksi, SameSite=Lax, berlaku satu tahun. Mengambil dua kali dari browser yang sama tidak menambah hitungan dan menampilkan bahwa ide ini sudah pernah diambil.
3. Tulisan "Dibangkitkan oleh ..." di kartu makam dan halaman makam, dengan tata kalimat yang benar untuk 1, 2, dan lebih banyak orang.
4. Tanaman tunas-1, tunas-2, tunas-3 di kuburan dan di halaman makam sesuai jumlah pengambil.
5. Metadata dan gambar OG per makam: nisan aslinya di atas rumput, judul, pemilik, tahun, dan epitaf. Gambar OG juga untuk halaman utama.
6. Tombol bagikan: menu bagikan bawaan ponsel kalau tersedia, selain itu salin tautan.
7. Pengambilan ide ikut tertutup di produksi oleh KUBUR_DIBUKA.

Tidak ada dependensi baru.

Belum dikerjakan: BotID, rate limit, filter kata, laporan.

Selesai kalau:
- npm run cek lolos, dengan test untuk kalimat "Dibangkitkan oleh" dan batas satu pengambilan per browser.
- Deskripsi ide tidak muncul di metadata maupun gambar OG.
- Gambar OG untuk judul 40 karakter dan untuk keenam model sudah kamu lihat sendiri. Tunjukkan dua contohnya.
- Kegagalan menyalin ke clipboard ditangani.
```

**Kamu cek:** kirim tautan satu makam ke WhatsApp dan lihat pratinjaunya.

---

## Tahap 7: Keamanan dan moderasi

**Kamu dulu**
1. Di Vercel, buka Firewall, Configure, New Rule. Kondisi: `@vercel/firewall`, Rate limit ID: `tulis`. Aksi: Rate Limit, jendela 600 detik, 5 permintaan, balasan 429. Simpan, lalu Publish. Paket gratis hanya memberi satu aturan rate limit, jadi satu aturan ini dipakai untuk semua kiriman.
2. Tambahkan variabel di Vercel dan `.env.local`: `PENJAGA_KATA_SANDI`, `SESI_RAHASIA`, dan `HASH_RAHASIA`. Buat dua yang terakhir dengan `openssl rand -base64 32`. Pakai kata sandi yang panjang dan tidak dipakai di tempat lain.

```text
Kerjakan tahap 7: perlindungan dari spam, laporan, dan halaman penjaga.

Baca dulu docs/STATUS.md dan PRD bagian 4.5, 6, 7, dan 8. Untuk BotID dan rate limit, baca dokumentasi terbarunya, jangan mengandalkan ingatan:
- https://vercel.com/docs/botid/get-started
- https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting-sdk

Yang dibuat:
1. Satu fungsi penjaga pintu yang dipakai semua Server Action pengunjung (mengubur, mengambil, melapor). Urutannya: KUBUR_DIBUKA, BotID, rate limit Vercel dengan ID "tulis", batas di database, lalu validasi.
2. Rate limit Vercel dihitung per aksi dan per IP lewat rateLimitKey. Aku memakai paket Hobby. Kalau paket ini tidak menerima kunci buatan, pakai kunci IP bawaan dan catat di STATUS.md. Kalau pemeriksaannya gagal atau lambat, lanjutkan, karena batas di database tetap berlaku.
3. Hash IP dengan HMAC dan HASH_RAHASIA. IP asli tidak pernah disimpan atau masuk log.
4. Filter kata kasar Indonesia dan Inggris yang menahan kiriman, bukan menolak. Kenali variasi sederhana seperti angka pengganti huruf, tapi jangan menangkap kata wajar yang kebetulan memuatnya, misalnya "analisis". Daftarnya di satu berkas yang mudah kuubah.
5. Laporan dari kartu makam dan kertas, termasuk penahanan otomatis setelah 3 pelapor berbeda.
6. /penjaga: masuk dengan kata sandi, cookie sesi bertanda tangan yang berlaku 7 hari, dan pembatasan percobaan masuk. Tab "Ditahan", "Laporan", dan "Semua". Deskripsi lengkap terlihat, aksi sesuai PRD, dan menghapus butuh konfirmasi. Tidak diindeks mesin pencari.
7. Setiap Server Action penjaga memeriksa sesi sendiri, bukan mengandalkan halamannya.
8. Halaman /aturan: apa yang boleh dikubur, arti persetujuan hak pakai, data apa yang disimpan dan alasannya, dan cara meminta penghapusan. Ditautkan dari form.

Dependensi baru yang boleh: botid, @vercel/firewall.

Selesai kalau:
- npm run cek lolos, dengan test untuk filter kata (termasuk kata wajar yang mirip), penahanan otomatis, dan sesi yang dipalsukan atau kedaluwarsa.
- Bot sudah disimulasikan secara lokal dan kirimannya ditolak.
- Setiap aksi penjaga yang dipanggil tanpa sesi ditolak. Tunjukkan buktinya.
- Makam yang disembunyikan langsung hilang dari kuburan, halaman makam, route handler, dan gambar OG.

Setelah selesai, jalankan /code-review khusus untuk celah keamanan, lalu laporkan temuannya sebelum memperbaiki.
```

**Kamu cek:** di URL produksi, isi `KUBUR_DIBUKA` dengan `true`, deploy ulang, lalu kirim beberapa ide berturut-turut sampai kena batas. Laporkan satu makam dan loloskan dari `/penjaga`. Setelah itu tutup lagi sampai tahap 8 selesai.

---

## Tahap 8: Poles dan rilis

**Kamu dulu:** kumpulkan 20–30 ide asli dari kamu dan teman-teman, dengan izin mereka. Simpan di `data/ide-awal.json`. Untuk contoh bentuknya, minta Claude Code membuat satu contoh isian dari skema.

```text
Kerjakan tahap 8: poles dan siapkan rilis.

Baca dulu docs/STATUS.md dan seluruh docs/PRD.md.

1. Gunakan subagent untuk memeriksa seluruh kode terhadap docs/PRD.md: semua syarat terpenuhi atau tidak, dan keadaan di bagian 8 ditangani atau tidak. Laporkan hanya celah yang memengaruhi pengunjung, lewati soal gaya kode. Perbaiki celahnya.
2. Tulis test Playwright untuk tiga alur: jelajah lalu gali lalu kubur kembali, mengubur ide, dan mengambil ide. Jalankan di ukuran ponsel dan desktop.
3. Ukur Lighthouse mobile pada build produksi untuk /, satu /makam/[id], dan /kubur. Bandingkan dengan target di PRD bagian 9, perbaiki penyebab terbesar dulu, dan tunjukkan angka sebelum dan sesudah.
4. Periksa aksesibilitas: urutan fokus, label, kontras, pembesaran teks 200%, dan prefers-reduced-motion.
5. Halaman galat dan 404 yang senada dengan kuburan, sitemap, robots, dan URL kanonis.
6. Skrip untuk memasukkan data/ide-awal.json: divalidasi dengan skema yang sama, menampilkan ringkasan sebelum menyimpan, meminta konfirmasi, dan aman dijalankan ulang.
7. Hapus /pratinjau, data contoh yang tidak dipakai, dan kode mati.
8. docs/RILIS.md: urutan langkah rilis yang harus kulakukan sendiri, termasuk migrasi, variabel lingkungan, aturan firewall, memasukkan ide awal, membuka form, dan cara menutupnya lagi dengan cepat.

Dependensi baru yang boleh: @playwright/test.

Jangan deploy dan jangan menyentuh database produksi. Tutup dengan daftar hal yang masih berisiko.
```

**Kamu cek:** ikuti `docs/RILIS.md`, lalu minta dua orang yang belum pernah melihatnya mengubur satu ide tanpa kamu bantu.
