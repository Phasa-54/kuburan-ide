import { MANY_SAMPLE_GRAVES } from "@/data/sample-graves";
import type { Grave, GravePage, GraveSummary } from "./grave";

export const PAGE_SIZE = 12;

type Cursor = { createdAt: number; id: string };

function encodeCursor({ createdAt, id }: Grave): string {
  return `${createdAt.getTime()}_${id}`;
}

/** Menghasilkan `null` kalau teksnya bukan cursor yang sah. */
export function parseCursor(value: string): Cursor | null {
  const match = /^(\d{1,15})_([\w-]{10})$/.exec(value);
  return match && { createdAt: Number(match[1]), id: match[2] };
}

/** Disebut satu per satu supaya deskripsi tidak pernah ikut terkirim. */
function toSummary(grave: Grave): GraveSummary {
  return {
    id: grave.id,
    title: grave.title,
    ownerName: grave.ownerName,
    epitaph: grave.epitaph,
    bornOn: grave.bornOn,
    diedOn: grave.diedOn,
    cause: grave.cause,
    model: grave.model,
    // Jumlah pengambil contoh, sampai tabel `revivals` ada.
    revivalCount: [0, 1, 0, 3, 0, 0, 6][grave.title.length % 7],
  };
}

const byNewest = (a: Cursor, b: Cursor) =>
  b.createdAt - a.createdAt || (a.id < b.id ? 1 : a.id > b.id ? -1 : 0);

const toKey = (grave: Grave): Cursor => ({
  createdAt: grave.createdAt.getTime(),
  id: grave.id,
});

/**
 * Satu-satunya pintu untuk mengambil daftar makam, terbaru lebih dulu.
 * Tahap 4 mengganti isinya dengan query database tanpa mengubah bentuk hasilnya.
 */
export async function getGraves(cursor: Cursor | null = null): Promise<GravePage> {
  const older = MANY_SAMPLE_GRAVES.filter((grave) => grave.status === "visible")
    .sort((a, b) => byNewest(toKey(a), toKey(b)))
    .filter((grave) => !cursor || byNewest(cursor, toKey(grave)) < 0);

  const page = older.slice(0, PAGE_SIZE);
  return {
    graves: page.map(toSummary),
    nextCursor: older.length > PAGE_SIZE ? encodeCursor(page[page.length - 1]) : null,
  };
}

const findVisible = (id: string) =>
  MANY_SAMPLE_GRAVES.find((grave) => grave.id === id && grave.status === "visible");

/** Satu makam tanpa deskripsinya. `null` kalau tidak ada, ditahan, atau disembunyikan. */
export async function getGrave(id: string): Promise<GraveSummary | null> {
  const grave = findVisible(id);
  return grave ? toSummary(grave) : null;
}

/** Hanya untuk route handler yang dipanggil saat makamnya digali. */
export async function getDescription(id: string): Promise<string | null> {
  return findVisible(id)?.description ?? null;
}
