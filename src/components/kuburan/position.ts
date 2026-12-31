const KEY = "kuburan:posisi";

/** Hanya selama tab ini terbuka. Penyimpanan bisa ditolak browser, dan itu tidak apa-apa. */
export function savePosition(petaks: number): void {
  try {
    sessionStorage.setItem(KEY, petaks.toFixed(3));
  } catch {}
}

export function readPosition(): number | null {
  try {
    const value = Number.parseFloat(sessionStorage.getItem(KEY) ?? "");
    return value > 0 ? value : null;
  } catch {
    return null;
  }
}
