import { useEffect, useRef, useState, type RefObject } from "react";
import { Aset } from "../Aset";
import { Tombol } from "../Tombol";
import { formatDate } from "@/lib/dates";
import type { DigPhase, DigState } from "@/lib/dig";
import { causeClause, type GraveSummary } from "@/lib/grave";
import styles from "./galian.module.css";

type KertasProps = {
  grave: GraveSummary;
  content: DigState["content"];
  phase: DigPhase;
  titleRef: RefObject<HTMLHeadingElement | null>;
  onRetry: () => void;
  onBury: () => void;
};

/** Peti yang terbuka dan kertas berisi ide lengkapnya. */
export function Kertas({ grave, content, phase, titleRef, onRetry, onBury }: KertasProps) {
  const [showSoon, setShowSoon] = useState(false);
  const retried = useRef(false);

  // "Coba lagi" hilang setelah berhasil, jadi fokusnya kembali ke judul.
  useEffect(() => {
    if (content.status !== "ready" || !retried.current) return;
    retried.current = false;
    titleRef.current?.focus({ preventScroll: true });
  }, [content.status, titleRef]);

  const isRetrying = content.status === "loading" && content.attempt > 1;

  return (
    <>
      {/* Selama kertas masih bergerak, klik yang kebablasan tidak mengenai tombolnya. */}
      <article
        className={styles.peti}
        data-closing={phase === "closing"}
        inert={phase !== "open"}
        aria-labelledby="judul-kertas"
      >
        <Aset name="gali-peti-kosong" className={styles.papanPeti} />
        <div className={styles.celah}>
          <div className={styles.kertas}>
            <Aset name="gali-kertas" className={styles.lembar} />
            <div className={styles.teks}>
              {/* Bisa difokus supaya deskripsi panjang bisa digulir dengan panah. */}
              <div className={styles.gulir} tabIndex={0} role="group" aria-label="Isi makam">
                <h2 id="judul-kertas" ref={titleRef} tabIndex={-1} className={styles.judulKertas}>
                  {grave.title}
                </h2>
                <p className={styles.keterangan}>
                  Ide milik {grave.ownerName}. Dicetuskan {formatDate(grave.bornOn)}, meninggal{" "}
                  {formatDate(grave.diedOn)} {causeClause(grave.cause)}.
                </p>
                {content.status === "ready" && (
                  <p className={styles.deskripsi}>{content.description}</p>
                )}
                {content.status === "loading" && !isRetrying && <p>Mengambil isi makam…</p>}
                {(content.status === "error" || isRetrying) && (
                  <div className={styles.galat}>
                    <p>Isi makam gagal diambil.</p>
                    <Tombol
                      variant="secondary"
                      pending={isRetrying}
                      pendingLabel="Mencoba"
                      onClick={() => {
                        retried.current = true;
                        onRetry();
                      }}
                    >
                      Coba lagi
                    </Tombol>
                  </div>
                )}
              </div>
              <div className={styles.aksi}>
                <p role="status" className={showSoon ? "w-full" : "sr-only"}>
                  {showSoon && "Segera. Ide ini belum bisa diambil."}
                </p>
                <Tombol onClick={() => setShowSoon(true)}>Ambil ide ini</Tombol>
                <Tombol variant="secondary" onClick={onBury}>
                  Kubur kembali
                </Tombol>
              </div>
            </div>
          </div>
        </div>
      </article>
      <div className={styles.barangBawah} aria-hidden="true">
        <Aset name="gali-disket" className="h-24 w-auto -rotate-14" />
        <Aset name="gali-cacing" className="h-12 w-auto" />
      </div>
    </>
  );
}
