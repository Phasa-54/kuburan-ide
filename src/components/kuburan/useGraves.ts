import { useCallback, useRef, useState } from "react";
import type { GravePage } from "@/lib/grave";

/** Daftar makam yang bertambah 12 setiap kali `loadMore` dipanggil. */
export function useGraves(initial: GravePage) {
  const [page, setPage] = useState(initial);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  // Dibaca dari pendengar gulir, yang bisa berjalan sebelum React merender ulang.
  const latest = useRef({ cursor: initial.nextCursor, status });

  /** Menghasilkan id makam pertama yang baru dimuat, atau `null`. */
  const loadMore = useCallback(async (): Promise<string | null> => {
    const { cursor, status: current } = latest.current;
    if (cursor === null || current === "loading") return null;

    latest.current.status = "loading";
    setStatus("loading");
    try {
      const response = await fetch(`/api/makam?setelah=${encodeURIComponent(cursor)}`);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const next: GravePage = await response.json();

      latest.current = { cursor: next.nextCursor, status: "idle" };
      setPage((previous) => ({
        graves: [...previous.graves, ...next.graves],
        nextCursor: next.nextCursor,
      }));
      setStatus("idle");
      return next.graves[0]?.id ?? null;
    } catch {
      latest.current.status = "error";
      setStatus("error");
      return null;
    }
  }, []);

  /** Dipanggil saat menggeser. Setelah gagal, menunggu pengunjung menekan "Coba lagi". */
  const loadMoreIfReady = useCallback(() => {
    if (latest.current.status === "idle") void loadMore();
  }, [loadMore]);

  return { ...page, status, loadMore, loadMoreIfReady };
}
