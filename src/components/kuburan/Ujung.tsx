import { Aset } from "../Aset";
import { Tombol } from "../Tombol";
import { Latar } from "./Latar";
import { Papan } from "./Papan";
import { LAYER } from "./scenery";

export type UjungState = "more" | "loading" | "error" | "end" | "empty";

/** Bagian paling kanan: tempat menunggu, pesan gagal, atau pagar kuburan. */
export function Ujung({ state, onRetry }: { state: UjungState; onRetry: () => void }) {
  const isFence = state === "end" || state === "empty";
  return (
    <div className="relative h-full w-[max(360px,calc(var(--petak)*0.36))] flex-[1_0_auto] overflow-x-clip">
      <Latar />
      {isFence && (
        <div
          className="absolute top-[52%] right-0 left-[12%] flex h-[21%] overflow-hidden"
          style={{ zIndex: LAYER.tengah }}
        >
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Aset key={i} name="pagar" className="-mr-px h-full w-auto max-w-none shrink-0" />
          ))}
        </div>
      )}
      <div role="status">
        {state === "loading" && (
          <Papan className="top-[56%] left-1/2 -translate-x-1/2">
            Memuat makam berikutnya…
          </Papan>
        )}
        {state === "error" && (
          <Papan className="top-[50%] left-1/2 -translate-x-1/2">
            <p className="mb-3">Makam berikutnya gagal dimuat.</p>
            <Tombol variant="secondary" onClick={onRetry}>
              Coba lagi
            </Tombol>
          </Papan>
        )}
        {state === "end" && (
          <Papan className="top-[66%] left-1/2 -translate-x-1/2">
            Sampai di pagar. Tidak ada makam yang lebih lama.
          </Papan>
        )}
      </div>
    </div>
  );
}
