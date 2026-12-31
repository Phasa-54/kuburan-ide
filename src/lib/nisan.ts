import type { GraveModel } from "./grave";

/** Lebar viewBox nisan. Ukuran huruf di DESAIN memakai satuan ini. */
export const NISAN_WIDTH = 380;

type NisanLayout = {
  /** Kotak teks dalam persen dari kotak nisan. */
  box: { left: number; top: number; width: number; height: number };
  /** Batas supaya epitaf tampil. `null` berarti tidak pernah. */
  epitaph: { maxLength: number; maxTitleLength: number } | null;
  titleFactor: number;
  /** Dikalikan ke skala slot saat nisan ditaruh di adegan. */
  sceneScale: number;
  /** Batas gambar dalam satuan viewBox, dipakai sebagai area klik. */
  art: { left: number; right: number; top: number };
};

/** Tabel di DESAIN bagian 4. */
export const NISAN_LAYOUT: Record<GraveModel, NisanLayout> = {
  klasik: {
    box: { left: 26.8, top: 32.5, width: 43.2, height: 45.0 },
    epitaph: { maxLength: 28, maxTitleLength: 20 },
    titleFactor: 1,
    sceneScale: 1,
    art: { left: -106, right: 126, top: -264 },
  },
  buku: {
    box: { left: 33.2, top: 35.6, width: 39.5, height: 44.4 },
    epitaph: { maxLength: 22, maxTitleLength: 20 },
    titleFactor: 1,
    sceneScale: 1,
    art: { left: -106, right: 115, top: -258 },
  },
  monitor: {
    box: { left: 25.8, top: 26.2, width: 47.9, height: 43.1 },
    epitaph: { maxLength: 30, maxTitleLength: 24 },
    titleFactor: 1,
    sceneScale: 1,
    art: { left: -124, right: 142, top: -253 },
  },
  kaset: {
    box: { left: 20.5, top: 38.1, width: 58.9, height: 27.5 },
    epitaph: null,
    titleFactor: 0.9,
    sceneScale: 0.96,
    art: { left: -140, right: 154, top: -208 },
  },
  bohlam: {
    box: { left: 28.9, top: 16.9, width: 37.9, height: 39.4 },
    epitaph: null,
    titleFactor: 0.9,
    sceneScale: 1,
    art: { left: -108, right: 107, top: -286 },
  },
  kardus: {
    box: { left: 24.7, top: 51.9, width: 51.1, height: 37.5 },
    epitaph: null,
    titleFactor: 1,
    sceneScale: 0.86,
    art: { left: -146, right: 182, top: -220 },
  },
};

const MAX_EPITAPH_WORD = 12;

const length = (text: string) => [...text].length;

function longestWord(text: string): number {
  return Math.max(0, ...text.trim().split(/\s+/).map(length));
}

/** Ukuran judul dalam satuan viewBox. */
export function titleSize(title: string, model: GraveModel): number {
  const total = length(title);
  const word = longestWord(title);

  let size = 14;
  if (total <= 14 && word <= 9) size = 26;
  else if (total <= 24 && word <= 12) size = 21;
  else if (word <= 15) size = 17;

  return size * NISAN_LAYOUT[model].titleFactor;
}

export function showsEpitaph(
  title: string,
  epitaph: string,
  model: GraveModel,
): boolean {
  const limit = NISAN_LAYOUT[model].epitaph;
  return (
    limit !== null &&
    length(epitaph) <= limit.maxLength &&
    length(title) <= limit.maxTitleLength &&
    longestWord(epitaph) <= MAX_EPITAPH_WORD
  );
}

/** Mengubah satuan viewBox menjadi `cqw`, relatif ke lebar nisan. */
export function toCqw(units: number): string {
  return `${+((units / NISAN_WIDTH) * 100).toFixed(3)}cqw`;
}

/** Nisan kecil di tengah hanya memuat judul, jadi hurufnya bisa lebih besar. */
export const TITLE_ONLY_FACTOR = 1.3;
