import type { PartialDate } from "./dates";

export const GRAVE_MODELS = [
  "klasik",
  "buku",
  "monitor",
  "kaset",
  "bohlam",
  "kardus",
] as const;
export type GraveModel = (typeof GRAVE_MODELS)[number];

export const GRAVE_STATUSES = ["visible", "pending", "hidden"] as const;
export type GraveStatus = (typeof GRAVE_STATUSES)[number];

/** Nilai yang disimpan di database, dipetakan ke teks yang dibaca pengunjung. */
export const CAUSE_LABELS = {
  "kehabisan-waktu": "kehabisan waktu",
  "kehabisan-uang": "kehabisan uang",
  "kehabisan-semangat": "kehabisan semangat",
  "keduluan-orang": "keduluan orang",
  "sudah-ada": "ternyata sudah ada",
  "terlalu-ambisius": "terlalu ambisius",
  ditolak: "ditolak",
  lupa: "lupa",
  lainnya: "lainnya",
} as const;
export type Cause = keyof typeof CAUSE_LABELS;
/** Sambungan untuk "meninggal ... karena". */
export function causeClause(cause: Cause): string {
  return `karena ${cause === "lainnya" ? "sebab lain" : CAUSE_LABELS[cause]}`;
}
export const CAUSES = Object.keys(CAUSE_LABELS) as Cause[];

export const DEFAULT_OWNER_NAME = "Anonim";

/** Satu baris tabel `graves` (PRD bagian 6). */
export type Grave = {
  id: string;
  title: string;
  ownerName: string;
  epitaph: string;
  description: string;
  bornOn: PartialDate;
  diedOn: PartialDate;
  cause: Cause;
  model: GraveModel;
  status: GraveStatus;
  submitterHash: string;
  consentedAt: Date;
  createdAt: Date;
};

/** Yang boleh sampai ke browser sebelum makam digali. Tidak pernah berisi deskripsi. */
export type GraveSummary = Pick<
  Grave,
  | "id"
  | "title"
  | "ownerName"
  | "epitaph"
  | "bornOn"
  | "diedOn"
  | "cause"
  | "model"
> & { revivalCount: number };

/** Satu kali ambil. `nextCursor` bernilai null kalau sudah habis. */
export type GravePage = { graves: GraveSummary[]; nextCursor: string | null };

/** Yang dibutuhkan untuk menggambar nisan, termasuk pratinjau di form. */
export type NisanContent = Pick<
  Grave,
  "title" | "ownerName" | "epitaph" | "bornOn" | "diedOn" | "model"
>;
