# Status

| Tahap | Isi | Status |
|---|---|---|
| 1 | Fondasi dan nisan | selesai, menunggu dicek |
| 2 | Kuburan yang bisa dijelajahi | belum |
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
- Skala tambahan kaset dan kardus ada di `NISAN_LAYOUT.sceneScale`, belum dipakai `Nisan`. Di gambar acuan skala ini tidak terlihat, jadi putuskan di tahap 2 saat menaruh nisan di petak.
- Tahun yang sama di nisan ditulis sekali ("2016"). Sebab "kehabisan pengguna" di `menggali.png` tidak ada di PRD, jadi data contohnya memakai "lainnya".
- Tahap 2: tombol "Kubur idemu" adalah tautan, sedangkan `Tombol` baru berupa `<button>`. Nisan tengah yang hanya berjudul belum ada.
- Tahap 6: `metadataBase` belum diisi karena domainnya belum ada. Vitest ditahan di versi 4 karena versi 5 butuh `@types/node` 22 ke atas.
