# Panduan desain

Gambar acuan ada di `docs/desain/acuan/`. Kalau teks di sini dan gambar berbeda, ikuti teks di sini.

- `halaman-utama.png`: suasana dan susunan `/`
- `menggali.png`: `/makam/[id]` setelah terbuka
- `model-nisan.png`: enam model nisan

## 1. Arah

Kuburan kampung di siang hari: pohon kamboja, jalan tanah, rumah genteng di kejauhan, kucing tidur di atas nisan. Hangat dan sedikit lucu. Tidak ada malam, kabut, tengkorak, hantu, atau simbol agama.

Digambar seperti latar anime datar: garis tinta ungu tua yang goyang dan cel shading dua nada. Tidak ada gradasi, bayangan kabur, efek kaca, atau emoji.

## 2. Warna

| Token | Hex | Dipakai untuk |
|---|---|---|
| tinta | `#33263f` | semua garis dan teks |
| langit | `#a6dcd6` | latar utama |
| langit-muda | `#c9ebdf` | cakrawala |
| bukit | `#6fb5ad` | bukit jauh |
| rumput-muda | `#a8cf62` | rumput belakang |
| rumput | `#8fbf52` | rumput tengah |
| rumput-tua | `#76ab48` | rumput depan |
| tanah | `#a56c4b` | tanah atas |
| tanah-tua | `#6d4139` | tanah bawah |
| batu | `#c3bdd6` | nisan klasik |
| kertas | `#fbfdfb` | kertas, form, kartu |
| kamboja | `#f6c437` | hanya untuk aksi utama |
| genteng | `#d9674f` | aksen kecil dan galat, bukan warna teks |

Pesan galat memakai teks tinta di kertas dengan garis genteng, karena teks berwarna genteng kurang kontras.

## 3. Huruf

- **Grandstander** 500, 700, 800: judul, teks di nisan, tombol.
- **Andika** 400, 700: teks panjang, form, keterangan.
- Muat dengan `next/font/google`. Teks isi minimal 16 px.
- Nama situs ditulis "Kuburan Ide". Selain itu, huruf besar hanya di awal kalimat.

Tombol: garis tinta 4 px, sudut tidak seragam `14px 18px 12px 20px`, tinggi minimal 48 px. Aksi utama berlatar kamboja, aksi kedua berlatar kertas. Satu layar hanya punya satu tombol kuning.

## 4. Nisan

Enam berkas `docs/desain/aset/nisan-*.svg` memakai `viewBox="-190 -300 380 320"`. Dasar nisan ada di y = 0, jadi semua model bisa ditukar tanpa mengubah posisi.

Teks nisan adalah HTML di atas SVG, bukan bagian dari SVG. Pembungkusnya `aspect-ratio: 380 / 320` dengan `container-type: inline-size`, sehingga ukuran huruf bisa memakai `cqw`.

| Model | Kotak teks: kiri, atas, lebar, tinggi (%) | Epitaf tampil kalau panjangnya | dan judulnya | Skala tambahan |
|---|---|---|---|---|
| klasik | 26,8 / 32,5 / 43,2 / 45,0 | maks 28 karakter | maks 20 | 1 |
| buku | 33,2 / 35,6 / 39,5 / 44,4 | maks 22 karakter | maks 20 | 1 |
| monitor | 25,8 / 26,2 / 47,9 / 43,1 | maks 30 karakter | maks 24 | 1 |
| kaset | 20,5 / 38,1 / 58,9 / 27,5 | tidak pernah | | 0,96 |
| bohlam | 28,9 / 16,9 / 37,9 / 39,4 | tidak pernah | | 1 |
| kardus | 24,7 / 51,9 / 51,1 / 37,5 | tidak pernah | | 0,86 |

Epitaf yang punya kata lebih dari 12 karakter juga tidak ditampilkan di nisan.

Ukuran huruf dalam satuan viewBox (dibagi 3,8 menjadi `cqw`):

| Bagian | Ukuran |
|---|---|
| Judul, maks 14 karakter dan kata terpanjang maks 9 | 26, tebal 700 |
| Judul, maks 24 karakter dan kata terpanjang maks 12 | 21 |
| Judul, kata terpanjang maks 15 | 17 |
| Judul lainnya | 14 |
| Nama, lalu tahun di baris sendiri | 15, tebal 500, satu baris dengan elipsis |
| Epitaf | 16, tebal 500 |

Khusus bohlam dan kaset, ukuran judul dikali 0,9. Tinggi baris 1,12, jarak 4 di atas nama dan 7 di atas epitaf. Judul boleh patah di tengah kata kalau terpaksa (`overflow-wrap: anywhere`). Aturan ini sudah diuji dengan 1.500 judul acak di keenam model dan semuanya muat.

## 5. Halaman utama

Satu petak memakai koordinat 1440 × 900. Tingginya `100svh` (minimal 560 px) dan lebarnya 1,6 kali tinggi. Di ponsel terlihat sekitar satu nisan depan sekaligus dan sisanya digeser.

**Urutan lapisan:** langit, awan, bukit, rumah dan kelapa, rumput, jalan, nisan kecil, makam tengah, pohon kamboja, makam depan, hiasan rumput dan bunga.

`latar-langit`, `latar-bukit`, dan `latar-rumput` bisa disambung ke samping tanpa putus. Beri tumpang tindih 1 px supaya tidak ada celah.

**Posisi makam per petak.** x dan y adalah titik tengah dasar nisan:

| Slot | x | y | skala |
|---|---|---|---|
| depan 1 | 178 | 836 | 1,12 |
| depan 2 | 478 | 842 | 1,08 |
| depan 3 | 926 | 842 | 1,10 |
| depan 4 | 1262 | 838 | 1,06 |
| tengah 1 | 330 | 588 | 0,54 |
| tengah 2 | 1112 | 566 | 0,56 |

- Kotak nisan: kiri = x − 190·s, atas = y − 300·s, lebar = 380·s, tinggi = 320·s.
- `gundukan.svg` diletakkan di (x + 6, y + 14) dengan skala 0,95·s. Titik nolnya ada di tengah viewBox.
- Tanaman `tunas-*` tumbuh dari (x + 128·s, y) dengan skala 0,8·s, di samping nisan supaya tidak menutupi teks.
- Nisan tengah hanya memuat judul, maksimal 2 baris dengan elipsis.
- Isi slot berurutan dari kiri ke kanan supaya urutan waktu dan urutan Tab sama: depan 1, tengah 1, depan 2, depan 3, tengah 2, depan 4.

**Hiasan petak A** dalam koordinat petak:

| Aset | x | y | lebar | tinggi |
|---|---|---|---|---|
| `awan` | 488 | 156 | 516 | 186 |
| `rumah` | 574 | 366 | 234 | 92 |
| `pohon-kelapa` | 478 dan 774 | 268 | 150 | 186 |
| `pohon-kamboja` | 950 | 0 | 600 | 680 |
| `sekop` | 668 | 660 | 126 | 244 |
| `kucing` di nisan klasik depan 1 | 90 | 476 | 172 | 94 |

**Variasi petak**, berulang A, B, C:
- A: seperti gambar acuan, dengan jalan, dua rumah, pohon kamboja di kanan, dan kucing di nisan depan 1.
- B: tanpa jalan dan rumah, tiga kelapa, lebih banyak nisan kecil, sekop tertancap.
- C: pohon kamboja di kiri tengah, satu rumah, bunga berguguran.

Kucing dan pohon tidak boleh menutupi teks nisan. Kucing hanya duduk di nisan klasik, buku, atau kardus.

**Judul** ada di langit petak pertama, kiri atas: h1 `clamp(52px, min(14vw, 10.6svh), 96px)`, satu kalimat pengantar, dan tombol "Kubur idemu".

**Menggeser:** gulir horizontal bawaan browser, tombol kiri dan kanan 48 px, seret dengan tetikus, dan panah keyboard. Roda tetikus vertikal ikut menggeser ke samping, tapi jangan mengunci halaman saat sudah di ujung.

## 6. Halaman menggali

Desktop memakai adegan 1440 × 900 yang dipotong dari tengah.

| Aset | x | y | lebar | tinggi | Catatan |
|---|---|---|---|---|---|
| `gali-latar` | 0 | 0 | 1440 | 900 | langit, rumput, lapisan tanah |
| nisan | 51 | 18 | 327 | 275 | model sesuai makam |
| `gali-lubang` | 340 | 284 | 760 | 600 | terbuka bertahap |
| `gali-peti` | 410 | 320 | 622 | 544 | peti dan kertas |
| area teks kertas | 500 | 356 | 440 | 434 | HTML, bisa digulir kalau panjang |
| `gali-tanah` | 1050 | 166 | 350 | 160 | membesar tiap sekop |
| `gali-disket` | 119 | 529 | 122 | 122 | putar −14° |
| `gali-kabel` | 162 | 664 | 154 | 88 | |
| `gali-cacing` | 1108 | 548 | 156 | 60 | |
| `gali-cangkir` | 1252 | 726 | 116 | 100 | putar 16° |

Di bawah 768 px jangan mengecilkan seluruh adegan. Bagian atas setinggi sekitar 240 px memuat langit, nisan, dan gundukan. Di bawahnya tanah selebar layar dengan kertas HTML selebar layar dikurangi 32 px. Barang terkubur cukup dua dan ditaruh di bawah kertas.

## 7. Gerak

Terasa seperti animasi gambar tangan "on twos", yaitu 12 gambar per detik. Pakai `steps()` untuk tanah, sekop, dan kertas. Jangan memakai pegas yang memantul.

| Gerak | Lama |
|---|---|
| Satu ayunan sekop | 250 ms, 3 pose |
| Tanah terlempar ke gundukan | 330 ms |
| Kertas naik setelah sekop ke-5 | 500 ms |
| Kubur kembali | 700 ms |
| Tunas tumbuh setelah ide diambil | 660 ms |
| Kartu makam terbuka | 160 ms |

- Gerakkan hanya `transform` dan `opacity`.
- Selain itu halaman diam. Boleh ada satu gerak kecil tanpa dipicu: ekor kucing setiap beberapa detik.
- Dengan `prefers-reduced-motion`, semua langsung ke keadaan akhir.

## 8. Teks

Kalimat pendek, sehari-hari, memakai "kamu". Nama aksi sama dari tombol sampai pesannya: "Kubur ide ini", lalu "Idemu sudah dikubur."

| Tempat | Teks |
|---|---|
| Pengantar | Tempat istirahat ide yang gagal atau tidak sempat jadi. Gali satu, siapa tahu masih bernapas. |
| Kuburan kosong | Belum ada yang dikubur. Jadi yang pertama. |
| Ujung kanan | Sampai di pagar. Tidak ada makam yang lebih lama. |
| Gagal memuat | Makam berikutnya gagal dimuat. Coba lagi. |
| 404 | Makam ini tidak ditemukan. |
| Ditahan | Idemu sudah diterima dan sedang diperiksa penjaga kubur. |
| Kena batas | Kamu sudah mengubur banyak ide. Coba lagi nanti. |
| Form ditutup | Kuburan belum menerima ide baru. |

## 9. Mengganti gambar dengan gambarmu sendiri

Semua aset boleh digambar ulang. Yang perlu tetap sama: nama berkas, `viewBox`, dan untuk nisan, dasar di y = 0 serta kotak teks di bagian 4. Kalau bentuk nisannya berubah, perbarui juga tabelnya.
