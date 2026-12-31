import type { Grave } from "@/lib/grave";

type Sample = Omit<Grave, "status" | "submitterHash" | "consentedAt" | "createdAt">;

/** Terbaru lebih dulu. Enam yang pertama berasal dari gambar acuan. */
const samples: Sample[] = [
  {
    id: "wk24jamBgs",
    title: "Warung kopi 24 jam",
    ownerName: "Bagas",
    epitaph: "Pemiliknya juga butuh tidur.",
    description:
      "Warung kopi yang tidak pernah tutup, khusus untuk orang yang kerja malam. Sempat jalan sebulan dengan dua termos dan satu meja. Ternyata yang jaga cuma aku, dan aku ketiduran di kasir.",
    bornOn: "2020-06",
    diedOn: "2022-02-14",
    cause: "kehabisan-semangat",
    model: "klasik",
  },
  {
    id: "pAyungMlg1",
    title: "Payung anti maling",
    ownerName: "Dewi",
    epitaph: "Hilang waktu diuji coba.",
    description:
      "Payung yang berteriak kalau dibawa pergi orang lain. Alarmnya jadi, sensornya jadi. Purwarupanya diambil orang di depan minimarket pada hari pertama, dan tidak berteriak karena baterainya habis.",
    bornOn: "2018",
    diedOn: "2018-11-20",
    cause: "lainnya",
    model: "bohlam",
  },
  {
    id: "nvl40babSr",
    title: "Novel 40 bab",
    ownerName: "Sari",
    epitaph: "Berhenti di bab dua.",
    description:
      "Cerita tiga generasi penjual jamu di Semarang.\n\nKerangka 40 bab sudah lengkap, silsilah keluarganya sudah digambar, bahkan sampulnya sudah ada. Yang belum ada cuma bab tiga sampai empat puluh.",
    bornOn: "2014",
    diedOn: "2023",
    cause: "kehabisan-waktu",
    model: "buku",
  },
  {
    id: "mandiRk_19",
    title: "Aplikasi pengingat mandi",
    ownerName: "Raka",
    epitaph: "Penggunanya cuma aku.",
    description:
      "Alarm mandi yang makin lama makin memaksa. Kalau tiga kali diabaikan, ia mengirim pesan ke ibumu. Prototipe dan logo bebeknya sudah jadi. Berhenti karena satu-satunya pengguna adalah aku, dan aku mematikan notifikasinya.",
    bornOn: "2019-03-12",
    diedOn: "2021-01-04",
    cause: "lainnya",
    model: "monitor",
  },
  {
    id: "rbtKardus7",
    title: "Robot kardus",
    ownerName: "Gilang",
    epitaph: "Tidak tahan hujan pertama.",
    description:
      "Robot setinggi badan dari kardus bekas kulkas, digerakkan motor wiper. Bisa melambai dan berjalan tiga langkah. Dijemur di halaman, lalu hujan.",
    bornOn: "2016-08",
    diedOn: "2016-12",
    cause: "lainnya",
    model: "kardus",
  },
  {
    id: "bandTnpVkl",
    title: "Band tanpa vokalis",
    ownerName: "Yoga",
    epitaph: "Semua mau jadi gitaris.",
    description:
      "Lima orang, lima gitar, nol vokalis. Kami punya nama band, kaus band, dan tiga lagu yang semuanya intro. Bubar baik-baik di parkiran studio.",
    bornOn: "2011",
    diedOn: "2013-05",
    cause: "terlalu-ambisius",
    model: "kaset",
  },
  {
    id: "suaraTkg40",
    title: "Katalog suara tukang jualan se-Indonesia",
    ownerName: "Nadia Rahmawati Kusumaningrum Prawirodjo",
    epitaph: "Baru merekam tukang roti, tukang rotinya pindah rute.",
    description:
      "Arsip rekaman semua suara pedagang keliling, dari roti sampai sol sepatu, lengkap dengan peta rutenya. Terkumpul empat rekaman, dua di antaranya suara knalpot.",
    bornOn: "2017-02-08",
    diedOn: "2019-10",
    cause: "terlalu-ambisius",
    model: "kaset",
  },
  {
    id: "ensiklo_26",
    title: "Ensiklopedia ketidaksempurnaanmanusiawi",
    ownerName: "Anonim",
    epitaph: "Tidak sempurna.",
    description:
      "Buku tebal berisi kesalahan kecil yang dilakukan semua orang, disusun menurut abjad. Berhenti di huruf A karena entri pertamanya, \"Aku\", sudah 90 halaman.",
    bornOn: "2009",
    diedOn: "2012",
    cause: "terlalu-ambisius",
    model: "buku",
  },
  {
    id: "ojekPayung",
    title: "Ojek payung online",
    ownerName: "Anonim",
    epitaph: "Kemarau panjang.",
    description:
      "Pesan ojek payung lewat ponsel, dijemput di halte, diantar sampai lobi. Diluncurkan bulan Mei. Hujan berikutnya turun bulan November.",
    bornOn: "2015",
    diedOn: "2015",
    cause: "kehabisan-uang",
    model: "monitor",
  },
  {
    id: "lampuNguap",
    title: "Lampu tidur yang ikut menguap",
    ownerName: "Tia",
    epitaph: "Penemunya tertidur duluan.",
    description:
      "Lampu yang meredup pelan sambil mengeluarkan suara menguap supaya kamu ikut mengantuk. Berhasil sekali, dan sejak itu tidak pernah ada yang bangun untuk menyelesaikannya.",
    bornOn: "2021-07-01",
    diedOn: "2022",
    cause: "lupa",
    model: "bohlam",
  },
  {
    id: "rumahKcg_3",
    title: "Rumah kucing tiga lantai",
    ownerName: "Pak Hendra",
    epitaph: "Kucingnya memilih kardusnya.",
    description:
      "Rumah kucing dengan tangga, balkon, dan ayunan. Dua minggu dirakit dari kayu palet. Kucingnya masuk ke kardus bekas pakunya dan tidak pernah keluar lagi.",
    bornOn: "2022-04",
    diedOn: "2022-05-02",
    cause: "ditolak",
    model: "kardus",
  },
  {
    id: "kateringKs",
    title: "Katering anak kos",
    ownerName: "Mbak Wulan",
    epitaph: "Semua bayar akhir bulan.",
    description:
      "Makan tiga kali sehari dengan harga anak kos. Pelanggannya 40 orang dan semuanya cocok dengan masakannya. Tidak ada satu pun yang cocok dengan tanggal pembayarannya.",
    bornOn: "2013-09",
    diedOn: "2014-01",
    cause: "kehabisan-uang",
    model: "klasik",
  },
  {
    id: "petaWifi_0",
    title: "Peta wifi gratis",
    ownerName: "Fajar",
    epitaph: "Butuh wifi untuk membukanya.",
    description:
      "Peta semua wifi gratis di kota beserta kata sandinya. Sudah terkumpul 200 titik sebelum aku sadar petanya cuma bisa dibuka kalau sudah punya internet.",
    bornOn: "2012-10-10",
    diedOn: "2014-06",
    cause: "sudah-ada",
    model: "monitor",
  },
  {
    id: "museumMntn",
    title: "Museumkenanganmantanyangtakdikembalikan",
    ownerName: "R",
    epitaph: "Pengunjungnya menangis semua.",
    description:
      "Pameran barang mantan yang tidak pernah dikembalikan, dari jaket sampai charger. Keduluan museum serupa di Kroasia yang ternyata sudah buka sejak lama.",
    bornOn: "2008",
    diedOn: "2010-02-14",
    cause: "keduluan-orang",
    model: "klasik",
  },
];

const NEWEST = Date.UTC(2026, 5, 1, 5);
const DAY = 24 * 60 * 60 * 1000;

export const SAMPLE_GRAVES: Grave[] = samples.map((sample, index) => {
  const createdAt = new Date(NEWEST - index * DAY);
  return {
    ...sample,
    status: "visible",
    submitterHash: "contoh",
    consentedAt: createdAt,
    createdAt,
  };
});

/** Data yang sama diulang sampai 40 makam, supaya pemuatan bertahap bisa dicoba. */
export const MANY_SAMPLE_GRAVES: Grave[] = Array.from({ length: 40 }, (_, index) => {
  const source = SAMPLE_GRAVES[index % SAMPLE_GRAVES.length];
  const round = Math.floor(index / SAMPLE_GRAVES.length);
  const createdAt = new Date(NEWEST - index * DAY);
  return {
    ...source,
    id: round === 0 ? source.id : `${source.id.slice(0, 8)}-${round}`,
    consentedAt: createdAt,
    createdAt,
  };
});
