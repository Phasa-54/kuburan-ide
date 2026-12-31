# PRD Kuburan Ide

Versi 1. Yang bertanda (usulan) belum pernah dibahas dan boleh diganti sebelum tahapnya dikerjakan.

## 1. Ringkasan

Kuburan Ide adalah kuburan kampung di siang hari yang berisi ide orang-orang. Siapa pun bisa mengubur ide yang gagal atau tidak sempat terwujud, tanpa akun. Pengunjung lain membaca sekilas dari nisannya. Untuk tahu lengkapnya, mereka harus menggali. Setelah digali, ide itu bisa diambil atau dikubur kembali.

Nadanya hangat, sedikit sedih, sedikit lucu. Bukan seram.

**Tujuan versi 1**
- Mengubur ide selesai dalam sekali duduk, tanpa daftar.
- Menggali terasa seperti menggali, bukan menekan "lihat detail".
- Ide yang diambil orang lain terlihat hidup lagi.

**Tidak dikerjakan di versi 1**
- Akun, profil, komentar, suka, dan pesan antarpengguna
- Mengubah ide setelah dikubur
- Unggah gambar dan kustomisasi nisan di luar enam model
- Pencarian, kategori, dan hitungan berapa kali digali
- Bahasa selain Indonesia

## 2. Istilah

| Istilah | Arti |
|---|---|
| Makam | Satu ide yang dikubur |
| Nisan | Bentuk batu di atas makam, ada enam model |
| Epitaf | Satu kalimat pendek tentang idenya |
| Mengubur | Menambahkan ide baru |
| Menggali | Membuka makam untuk membaca isinya |
| Mengambil | Menyatakan diri mau melanjutkan ide itu |
| Mengubur kembali | Menutup makam tanpa mengambil |
| Dibangkitkan | Status makam yang idenya sudah diambil minimal satu orang |
| Penjaga | Pemilik situs yang memeriksa laporan |

## 3. Halaman

| URL | Isi |
|---|---|
| `/` | Kuburan yang bisa digeser ke samping |
| `/makam/[id]` | Satu makam, tempat menggali |
| `/kubur` | Form mengubur ide |
| `/aturan` | Aturan, hak pakai ide, dan privasi |
| `/penjaga` | Moderasi, hanya untuk penjaga |

## 4. Alur

### 4.1 Menjelajah
- Makam terbaru ada paling kiri. Pengunjung menggeser ke kanan untuk melihat yang lebih lama.
- Kuburan disusun dari petak. Satu petak berisi 6 makam: 4 di depan, 2 di tengah.
- Dimuat 2 petak dulu (12 makam). Petak berikutnya dimuat saat pengunjung mendekati ujung kanan.
- Di nisan terlihat judul, nama, dan tahun. Epitaf ikut tampil di nisan kalau muat, dengan aturan di DESAIN bagian 4.
- Memilih nisan membuka **kartu makam**: judul lengkap, pemilik, tanggal, sebab meninggal, epitaf, jumlah orang yang mengambil, dan tombol "Gali makam ini".
- Tanpa JavaScript, nisan tetap berupa tautan ke `/makam/[id]`.

### 4.2 Menggali
- Keadaan awal: nisan, epitaf, sebab meninggal, tanah tertutup, tombol "Gali".
- Butuh 5 sekop. Setiap klik, ketuk, atau tekan Spasi/Enter di tombol sama dengan satu sekop, dan tanahnya berkurang.
- Isi makam mulai diambil dari server pada sekop ke-3 supaya siap di sekop ke-5.
- Setelah terbuka, kertas naik dari peti dan menampilkan judul, pemilik, tanggal, sebab meninggal, dan deskripsi lengkap.
- Pilihannya "Ambil ide ini" dan "Kubur kembali".
- Kubur kembali menutup tanah dengan animasi, lalu halaman kembali ke keadaan awal. Tidak ada yang disimpan.
- Kalau isi gagal diambil, kertas menampilkan pesan dan tombol "Coba lagi". Pengunjung tidak perlu menggali ulang.

### 4.3 Mengambil ide
- Pengunjung mengisi nama, maksimal 40 karakter. Boleh dikosongkan dan menjadi "Anonim".
- Makam tetap ada. Statusnya menjadi "Dibangkitkan oleh Tia", atau "Dibangkitkan oleh Tia dan 2 lainnya".
- Satu makam bisa diambil banyak orang. Satu browser hanya bisa mengambil satu makam satu kali, dicatat dengan cookie acak `httpOnly`.
- Di makam tumbuh tanaman: `tunas-1` untuk 1 orang, `tunas-2` untuk 2–4 orang, `tunas-3` untuk 5 orang ke atas. (usulan)
- Setelah mengambil, muncul tombol "Salin ide" yang menyalin judul, deskripsi, nama pemilik awal, dan tautan makam.

### 4.4 Mengubur ide
Satu halaman, tiga bagian, dengan pratinjau nisan yang berubah selama mengetik.

1. **Pilih nisan:** enam model.
2. **Tulisan di nisan:** judul, nama, kapan dicetuskan, kapan meninggal, sebab meninggal, epitaf.
3. **Isi makam:** deskripsi lengkap.

Lalu satu kotak persetujuan wajib: "Aku setuju ide ini boleh dibaca, dipakai, dan dikembangkan siapa saja tanpa minta izin lagi."

- Tombol kirim: "Kubur ide ini".
- Setelah berhasil: animasi mengubur, tautan ke makamnya, dan tombol salin tautan.
- Kalau ide perlu diperiksa (bagian 7), pengunjung diberi tahu bahwa makamnya akan muncul setelah diperiksa penjaga.
- Isian yang belum terkirim disimpan di browser itu supaya tidak hilang saat halaman tertutup. Persetujuan tidak ikut disimpan.

### 4.5 Melapor
- Tombol "Laporkan" ada di kartu makam dan di kertas.
- Alasan: spam, kasar atau menyerang, data pribadi, "ini ideku, tolong hapus", lainnya. Catatan opsional maksimal 300 karakter.

## 5. Aturan isian

| Isian | Wajib | Batas |
|---|---|---|
| Judul | ya | 2–40 karakter |
| Nama pemilik | tidak | maks 40, kosong menjadi "Anonim" |
| Dicetuskan | ya | tahun wajib, bulan dan tanggal opsional |
| Meninggal | ya | sama, tidak boleh sebelum dicetuskan atau setelah hari ini |
| Sebab meninggal | ya | pilih satu |
| Epitaf | ya | 3–100 karakter |
| Deskripsi | ya | 20–2.000 karakter, baris baru dipertahankan |
| Model nisan | ya | salah satu dari enam |
| Persetujuan | ya | harus dicentang |

- Tanggal disimpan sebagai teks `2019`, `2019-03`, atau `2019-03-12`. Kalau ketelitiannya berbeda, bandingkan hanya bagian yang dimiliki keduanya. Batas "hari ini" memakai zona Asia/Jakarta.
- Sebab meninggal: kehabisan waktu, kehabisan uang, kehabisan semangat, keduluan orang, ternyata sudah ada, terlalu ambisius, ditolak, lupa, lainnya.
- Semua isian ditampilkan sebagai teks biasa, tidak pernah sebagai HTML.
- Tautan dan alamat situs ditolak di semua isian.
- Aturan yang sama dipakai di browser dan server dari satu skema Zod. Server yang menentukan.

## 6. Data

**graves**

| Kolom | Catatan |
|---|---|
| id | teks acak 10 karakter, aman untuk URL, kunci utama |
| title, owner_name, epitaph, description | teks |
| born_on, died_on | teks, format bagian 5 |
| cause | enum |
| model | enum: klasik, buku, monitor, kaset, bohlam, kardus |
| status | enum: visible, pending, hidden |
| submitter_hash | HMAC dari IP, tidak pernah IP asli |
| consented_at, created_at | waktu |

Indeks: `(status, created_at desc, id desc)`. Paginasi memakai cursor `created_at` dan `id`, bukan offset.

**revivals**: id, grave_id, taker_name, visitor_id (cookie acak), status, created_at. Unik pada `(grave_id, visitor_id)`.

**reports**: id, grave_id, revival_id (opsional), reason, note, reporter_hash, resolved_at, created_at. Untuk laporan yang belum selesai, unik pada `(grave_id, reporter_hash)`.

## 7. Keamanan dan moderasi

- **Langsung tayang** kalau lolos semua pemeriksaan.
- **Ditahan (`pending`)** kalau mengandung kata di daftar kata kasar. Bukan ditolak, karena kata seperti "anjing" bisa wajar, misalnya di ide aplikasi penitipan anjing.
- **Ditolak** kalau tidak sesuai bagian 5, terdeteksi bot, atau melewati batas kirim.
- Nama pengambil ide juga diperiksa. Kalau mengandung kata kasar, pengambilannya ditahan.
- Batas kirim (usulan): maksimal 10 makam per hash IP dalam 24 jam, dihitung di database. Vercel WAF membatasi lonjakan 5 kiriman per 10 menit.
- Makam otomatis menjadi `pending` setelah 3 laporan belum selesai dari `reporter_hash` berbeda. (usulan)
- `/penjaga` dilindungi satu kata sandi dari variabel lingkungan. Penjaga bisa meloloskan, menyembunyikan, dan menghapus makam, menyembunyikan nama pengambil, serta menandai laporan selesai. Meloloskan makam menyelesaikan semua laporannya.
- Form mengubur, mengambil, dan melapor tertutup di produksi selama `KUBUR_DIBUKA` bukan `true`. Produksi berarti `NODE_ENV` bernilai `production`, termasuk deployment preview. Ini dibuka setelah tahap 7.

## 8. Keadaan yang harus ditangani

- Kuburan masih kosong: ajakan menjadi yang pertama mengubur.
- Petak berikutnya sedang dimuat, gagal dimuat, dan sudah habis.
- Makam tidak ada, disembunyikan, atau ditahan: halaman 404 yang sama, tanpa membocorkan alasannya.
- Kiriman gagal karena koneksi: isian tetap ada dan bisa dikirim ulang.
- Tombol kirim ditekan dua kali: hanya satu makam yang tersimpan.

## 9. Mutu

- **Aksesibilitas:** semua bisa dipakai dengan keyboard, fokus terlihat, kontras teks minimal 4,5:1, dan perubahan saat menggali diumumkan ke pembaca layar.
- **Gerak:** kalau pengunjung memilih gerak dikurangi, satu klik langsung membuka makam tanpa animasi.
- **Layar:** nyaman dari lebar 360 px sampai desktop lebar.
- **Kecepatan (usulan):** di Lighthouse mobile, skor Performance minimal 90, LCP di bawah 2,5 detik, CLS di bawah 0,1.
- **Berbagi:** setiap makam punya judul, deskripsi, dan gambar OG berisi nisannya. Isinya hanya informasi yang terlihat sebelum digali.

## 10. Teknologi

Next.js App Router, TypeScript, Tailwind CSS, Neon Postgres, Drizzle, Zod, Motion, Vercel BotID, dan Vercel WAF. Hosting di Vercel dengan function dan database di Singapura.

## 11. Yang dilihat setelah rilis

- Jumlah makam dari orang selain teman-teman sendiri
- Persentase makam yang sudah dibangkitkan
- Jumlah kiriman yang ditahan dan yang ternyata wajar

## 12. Kandidat versi 2

Pencarian, urutan acak, "ide ini jadi kenyataan" dengan tautan hasilnya, model nisan baru, dan suasana malam.
