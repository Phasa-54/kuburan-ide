# Status

| Tahap | Isi | Status |
|---|---|---|
| 1 | Fondasi dan nisan | selesai |
| 2 | Kuburan yang bisa dijelajahi | selesai |
| 3 | Menggali makam | selesai, menunggu dicek |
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
- Tahap 4: ganti isi `getGraves` di `src/lib/graves.ts`. `revivalCount` masih angka contoh. Cursor memakai milidetik, sedangkan `created_at` Postgres mikrodetik.
- Tahap 6 menambah tanaman tunas, tahap 7 menambah tombol "Laporkan" di kartu. `/pratinjau/kosong` menampilkan kuburan kosong dan ikut dihapus di tahap 8.

### Tahap 3

- Urutan menggali ada di reducer murni `src/lib/dig.ts`. Geraknya CSS, `motion` tidak dipasang. Susunan mengalir dipakai di bawah 768 px dan juga di layar setegak 4:3 atau lebih, karena adegan desktop akan memotong nisannya.
- Aset baru: `gali-lubang-1` sampai `-4`, `gali-tutup`, `gali-gumpal`. `gali-peti-kosong` dan `gali-kertas` adalah pecahan `gali-peti`, jadi kalau `gali-peti` digambar ulang keduanya ikut dipecah lagi.
- Tahap 4: `/makam/[id]` memakai `ensureStatic = "navigation"` supaya makam yang tidak ada berstatus 404 sejak permintaan pertama. `getGrave` wajib memakai `'use cache'`, `generateStaticParams` harus menghasilkan minimal satu id, dan hasil 404 ikut tersimpan, jadi tag makam perlu diperbarui saat makamnya lolos.
- Tahap 5: posisi geser disimpan di `sessionStorage` (`position.ts`). Hapus setelah mengubur supaya pengunjung mendarat di makam barunya.
- Tahap 6 mengganti pesan "Segera" di `Kertas.tsx`, tahap 7 menambah "Laporkan" di kertas.
