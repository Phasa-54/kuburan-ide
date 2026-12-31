# Status

| Tahap | Isi | Status |
|---|---|---|
| 1 | Fondasi dan nisan | selesai |
| 2 | Kuburan yang bisa dijelajahi | selesai, menunggu dicek |
| 3 | Menggali makam | belum |
| 4 | Database | belum |
| 5 | Mengubur ide | belum |
| 6 | Mengambil ide dan berbagi | belum |
| 7 | Keamanan dan moderasi | belum |
| 8 | Poles dan rilis | belum |

## Catatan per tahap

Untuk tiap tahap, tulis paling banyak 5 baris: keputusan yang diambil, hal yang menyimpang dari PRD, dan yang perlu diperhatikan tahap berikutnya.

### Tahap 1

- Aset dibaca langsung dari `docs/desain/aset` lewat `src/lib/assets.ts`, jadi folder itu ikut dibutuhkan saat build. Pakai `<Aset name="..." />`.
- Skala tambahan kaset dan kardus (`NISAN_LAYOUT.sceneScale`) dipakai saat nisan ditaruh di petak, bukan di dalam `Nisan`.
- Tahun yang sama di nisan ditulis sekali ("2016"). Sebab "kehabisan pengguna" di `menggali.png` tidak ada di PRD, jadi data contohnya memakai "lainnya".
- Tahap 6: `metadataBase` belum diisi karena domainnya belum ada. Vitest ditahan di versi 4 karena versi 5 butuh `@types/node` 22 ke atas.

### Tahap 2

- `z-index` di `scenery.ts` berlaku untuk seluruh deretan. Jangan beri petak `transform`, `isolation`, atau `z-index`, karena dahan dan awan akan terpotong di batas petak.
- Empat gambar baru untuk petak B, C, dan ujung kuburan: `ayam`, `layangan`, `jemuran`, `pagar`. Garis di `latar-rumput.svg` diberi `stroke-linecap="square"` supaya sambungannya rapat.
- Tahap 3: tautan nisan dan "Gali makam ini" masih menuju 404 karena `/makam/[id]` belum ada. Posisi geser belum disimpan.
- Tahap 4: ganti isi `getGraves` di `src/lib/graves.ts`. `revivalCount` masih angka contoh. Cursor memakai milidetik, sedangkan `created_at` Postgres mikrodetik.
- Tahap 6 menambah tanaman tunas, tahap 7 menambah tombol "Laporkan" di kartu. `/pratinjau/kosong` menampilkan kuburan kosong dan ikut dihapus di tahap 8.
