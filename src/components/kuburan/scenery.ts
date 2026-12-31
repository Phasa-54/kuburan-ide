import type { AssetName } from "@/lib/assets";
import type { GraveModel } from "@/lib/grave";

/** Petak digambar dalam koordinat ini (DESAIN bagian 5). */
export const PETAK = { width: 1440, height: 900 };
export const GRAVES_PER_PETAK = 6;

/**
 * Urutan lapisan berlaku untuk seluruh deretan, bukan per petak. Dengan begitu
 * dahan dan awan yang melewati batas petak tidak terpotong latar petak sebelahnya.
 * Karena itu elemen petak tidak boleh membuat stacking context sendiri.
 */
export const LAYER = {
  langit: 0,
  awan: 1,
  bukit: 2,
  rumah: 3,
  rumput: 4,
  jalan: 5,
  nisanKecil: 6,
  tengah: 7,
  pohon: 8,
  depan: 9,
  hiasan: 10,
  papan: 11,
} as const;

export type Slot = { x: number; y: number; scale: number; row: "depan" | "tengah" };

/** Berurutan dari kiri ke kanan supaya urutan waktu dan urutan Tab sama. */
export const SLOTS: Slot[] = [
  { x: 178, y: 836, scale: 1.12, row: "depan" },
  { x: 330, y: 588, scale: 0.54, row: "tengah" },
  { x: 478, y: 842, scale: 1.08, row: "depan" },
  { x: 926, y: 842, scale: 1.1, row: "depan" },
  { x: 1112, y: 566, scale: 0.56, row: "tengah" },
  { x: 1262, y: 838, scale: 1.06, row: "depan" },
];

/**
 * Ukuran aset dan jarak dari titik tumpunya ke pojok kiri atas. Aset yang berdiri di
 * tanah bertumpu di kakinya, sisanya di pojok kiri atas.
 */
const ASSET_BOX = {
  awan: [0, 0, 516, 186],
  ayam: [-58, -82, 154, 88],
  "bunga-kamboja": [-26, -26, 52, 52],
  gundukan: [-150, -50, 300, 80],
  jalan: [0, 0, 1440, 900],
  jemuran: [-8, -112, 216, 118],
  kucing: [-86, -85, 172, 94],
  layangan: [0, 0, 260, 330],
  "nisan-kecil": [-28, -64, 56, 68],
  "pohon-kamboja": [0, 0, 600, 680],
  "pohon-kelapa": [-62, -180, 150, 186],
  rumah: [0, 0, 234, 92],
  rumput: [-24, -40, 54, 46],
  sekop: [0, 0, 126, 244],
} satisfies Partial<Record<AssetName, [number, number, number, number]>>;

export type Prop = {
  asset: keyof typeof ASSET_BOX;
  x: number;
  y: number;
  layer: number;
  scale?: number;
  rotate?: number;
  flip?: boolean;
  /** Potong gambar dari kanan, dalam persen. */
  cropRight?: number;
};

const px = (value: number, total: number) => `${+((value / total) * 100).toFixed(3)}%`;

/** Kotak dalam koordinat petak menjadi gaya CSS dalam persen. */
export function boxStyle(x: number, y: number, width: number, height: number) {
  return {
    left: px(x, PETAK.width),
    top: px(y, PETAK.height),
    width: px(width, PETAK.width),
    height: px(height, PETAK.height),
  };
}

export function propStyle(prop: Prop) {
  const { asset, x, y, layer, scale = 1, rotate, flip, cropRight } = prop;
  const [left, top, width, height] = ASSET_BOX[asset];
  return {
    ...boxStyle(x + left * scale, y + top * scale, width * scale, height * scale),
    zIndex: layer,
    rotate: rotate ? `${rotate}deg` : undefined,
    transform: flip ? "scaleX(-1)" : undefined,
    clipPath: cropRight ? `inset(0 ${cropRight}% 0 0)` : undefined,
  };
}

/** Titik duduk kucing dari dasar nisan, dalam satuan viewBox nisan. */
export const CAT_SEAT: Partial<Record<GraveModel, { x: number; y: number }>> = {
  klasik: { x: -2, y: -246 },
  buku: { x: -8, y: -247 },
  kardus: { x: -10, y: -172 },
};

const many = (
  asset: Prop["asset"],
  layer: number,
  places: [x: number, y: number, scale?: number, rotate?: number][],
): Prop[] => places.map(([x, y, scale, rotate]) => ({ asset, layer, x, y, scale, rotate }));

/** Rumput di kaki makam depan, sama di semua petak. */
const TUFTS = many("rumput", LAYER.hiasan, [
  [58, 872],
  [334, 860],
  [798, 876],
  [1100, 872],
  [1414, 850],
]);

type Variation = { props: Prop[]; hasCat: boolean };

/** Jalan kampung, dua rumah, pohon kamboja di kanan, dan kucing. */
const A: Variation = {
  hasCat: true,
  props: [
    { asset: "awan", x: 488, y: 156, layer: LAYER.awan },
    { asset: "awan", x: -78, y: 322, scale: 0.46, layer: LAYER.awan },
    { asset: "rumah", x: 574, y: 366, layer: LAYER.rumah },
    ...many("pohon-kelapa", LAYER.rumah, [
      [540, 448],
      [836, 448],
    ]),
    { asset: "jalan", x: 0, y: 0, layer: LAYER.jalan },
    ...many("nisan-kecil", LAYER.nisanKecil, [
      [151, 497],
      [238, 488],
      [441, 494],
      [541, 508],
      [830, 504],
      [930, 494],
    ]),
    { asset: "pohon-kamboja", x: 950, y: 0, layer: LAYER.pohon },
    // Terlihat di petak terakhir yang tidak penuh, supaya batangnya tidak menggantung.
    { asset: "gundukan", x: 1236, y: 664, scale: 0.5, layer: LAYER.pohon },
    { asset: "sekop", x: 668, y: 660, layer: LAYER.hiasan },
    ...many("bunga-kamboja", LAYER.hiasan, [
      [717, 640, 0.75],
      [700, 716, 0.8, 20],
      [1408, 644, 0.75, 12],
      [520, 838, 0.95],
      [1010, 840, 0.95, 30],
      [1330, 852, 1, 10],
    ]),
    ...many("rumput", LAYER.nisanKecil, [
      [1392, 592, 0.9],
      [610, 590, 0.6],
      [90, 560, 0.6],
      [812, 600, 0.6],
    ]),
    ...TUFTS,
  ],
};

/** Lapangan terbuka: layangan, ayam, tiga kelapa, dan lubang yang sedang digali. */
const B: Variation = {
  hasCat: false,
  props: [
    { asset: "awan", x: 806, y: 122, scale: 0.94, layer: LAYER.awan },
    { asset: "awan", x: 150, y: 232, scale: 0.62, flip: true, layer: LAYER.awan },
    ...many("pohon-kelapa", LAYER.rumah, [
      [196, 452, 1.1],
      [262, 450, 0.82],
    ]),
    { asset: "pohon-kelapa", x: 1216, y: 456, scale: 1.24, flip: true, layer: LAYER.rumah },
    { asset: "layangan", x: 500, y: 108, scale: 1.06, layer: LAYER.rumah },
    ...many("nisan-kecil", LAYER.nisanKecil, [
      [96, 506, 0.95],
      [190, 494, 0.85],
      [452, 488, 0.85],
      [520, 516, 1],
      [606, 492, 0.85],
      [692, 508, 0.95],
      [780, 490, 0.85],
      [862, 514, 1],
      [952, 494, 0.85],
      [1262, 500, 0.9],
      [1346, 516, 1],
      [716, 580, 1.3],
      [836, 568, 1.2],
    ]),
    { asset: "sekop", x: 676, y: 566, scale: 0.86, rotate: 6, layer: LAYER.tengah },
    { asset: "gundukan", x: 700, y: 776, scale: 0.62, layer: LAYER.tengah },
    { asset: "ayam", x: 684, y: 872, scale: 0.92, layer: LAYER.hiasan },
    ...many("bunga-kamboja", LAYER.hiasan, [
      [446, 846, 0.9, 15],
      [968, 850, 0.9],
      [1216, 846, 0.8, 40],
    ]),
    ...many("rumput", LAYER.nisanKecil, [
      [70, 596, 0.7],
      [520, 588, 0.7],
      [620, 656, 0.9],
      [786, 684, 0.9],
      [940, 566, 0.6],
      [1300, 588, 0.7],
      [1386, 566, 0.6],
    ]),
    ...TUFTS,
  ],
};

/** Di bawah pohon kamboja: bunga berguguran, satu rumah, dan jemurannya. */
const C: Variation = {
  hasCat: false,
  props: [
    { asset: "awan", x: 948, y: 118, scale: 0.8, flip: true, layer: LAYER.awan },
    { asset: "awan", x: 40, y: 214, scale: 0.56, layer: LAYER.awan },
    ...many("pohon-kelapa", LAYER.rumah, [
      [1296, 452, 1.12],
      [96, 456, 0.9],
    ]),
    { asset: "rumah", x: 1140, y: 334, scale: 1.32, cropRight: 45, layer: LAYER.rumah },
    { asset: "jemuran", x: 862, y: 512, scale: 0.8, layer: LAYER.nisanKecil },
    ...many("nisan-kecil", LAYER.nisanKecil, [
      [120, 502, 0.95],
      [206, 490, 0.85],
      [452, 500, 0.9],
      [540, 490, 0.85],
      [782, 498, 0.9],
      [1290, 506, 0.9],
      [1372, 516, 1],
    ]),
    { asset: "pohon-kamboja", x: 330, y: 20, flip: true, layer: LAYER.pohon },
    { asset: "gundukan", x: 646, y: 686, scale: 0.56, layer: LAYER.pohon },
    // Bunga yang sedang jatuh.
    ...many("bunga-kamboja", LAYER.hiasan, [
      [430, 366, 0.55, 25],
      [520, 446, 0.5, 60],
      [596, 398, 0.45, 10],
      [742, 420, 0.55, 45],
      [842, 366, 0.5, 70],
      [764, 530, 0.5, 15],
      [566, 556, 0.55, 35],
    ]),
    // Bunga yang sudah di tanah.
    ...many("bunga-kamboja", LAYER.hiasan, [
      [668, 676, 0.7],
      [650, 726, 0.8, 30],
      [738, 664, 0.7, 50],
      [772, 726, 0.85, 12],
      [640, 768, 0.85, 64],
      [712, 792, 0.95, 22],
      [676, 856, 1, 8],
      [762, 846, 0.9, 40],
      [500, 846, 0.9, 18],
      [900, 850, 0.9, 55],
    ]),
    ...many("rumput", LAYER.pohon, [
      [588, 700, 0.8],
      [716, 702, 0.9],
    ]),
    ...many("rumput", LAYER.nisanKecil, [
      [70, 590, 0.7],
      [880, 596, 0.7],
      [1250, 582, 0.7],
      [1390, 592, 0.7],
    ]),
    ...TUFTS,
  ],
};

export const VARIATIONS = [A, B, C];
