"use client";

import Link from "next/link";
import {
  useEffect,
  useLayoutEffect,
  useReducer,
  useRef,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { Aset } from "../Aset";
import { Nisan } from "../Nisan";
import { Tombol } from "../Tombol";
import { tombolClass } from "../tombolClass";
import type { AssetName } from "@/lib/assets";
import { announceDig, digReducer, INITIAL_DIG, SHOVELS_NEEDED } from "@/lib/dig";
import { CAUSE_LABELS, type GraveSummary } from "@/lib/grave";
import { NISAN_LAYOUT } from "@/lib/nisan";
import styles from "./galian.module.css";
import { Kertas } from "./Kertas";

/** Sekop ke-5 (250 ms) lalu kertas naik (500 ms). */
const SETTLE_MS = 750;
/** Kertas turun bersama lapis pertama, lalu empat lapis lagi. Jumlahnya 700 ms. */
const PAPER_DOWN_MS = 240;
const FILL_MS = 115;
const FETCH_TIMEOUT_MS = 10_000;

/** Dasar lubang di tiap tahap, dalam koordinat adegan. */
const FLOOR = [300, 372, 470, 592, 738, 850];
const MOUND_SCALE = [0, 0.42, 0.58, 0.74, 0.88, 1];

const HOLES: AssetName[] = [
  "gali-lubang-1",
  "gali-lubang-2",
  "gali-lubang-3",
  "gali-lubang-4",
  "gali-lubang",
];

type Buried = {
  name: AssetName;
  box: [x: number, y: number, width: number, height: number];
  /** Terlihat mulai sekop ke berapa. */
  from: number;
  rotate?: number;
};

const BURIED: Buried[] = [
  { name: "gali-disket", box: [119, 529, 122, 122], from: 2, rotate: -14 },
  { name: "gali-cacing", box: [1108, 548, 156, 60], from: 3 },
  { name: "gali-kabel", box: [162, 664, 154, 88], from: 4 },
  { name: "gali-cangkir", box: [1252, 726, 116, 100], from: 5, rotate: 16 },
];

/** Koordinat adegan 1440 x 900 menjadi variabel yang dibaca `.benda`. */
const place = (x: number, y: number, width: number, height: number) =>
  ({ "--x": x, "--y": y, "--w": width, "--h": height }) as CSSProperties;

const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Galian({ grave }: { grave: GraveSummary }) {
  const [state, dispatch] = useReducer(digReducer, INITIAL_DIG);
  const { phase, shovels, content } = state;
  const { status, attempt } = content;

  const digButtonRef = useRef<HTMLButtonElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const wasOpen = useRef(false);

  // Next menyembunyikan halaman ini saat pengunjung pergi. Waktu kembali, mulai dari awal.
  useLayoutEffect(() => () => dispatch({ type: "reset" }), []);

  useEffect(() => {
    if (phase === "digging" && shovels === SHOVELS_NEEDED) {
      const timer = setTimeout(() => dispatch({ type: "settled" }), SETTLE_MS);
      return () => clearTimeout(timer);
    }
    if (phase === "closing") {
      const delay = shovels === SHOVELS_NEEDED ? PAPER_DOWN_MS : FILL_MS;
      const timer = setTimeout(() => dispatch({ type: "fill" }), delay);
      return () => clearTimeout(timer);
    }
  }, [phase, shovels]);

  useEffect(() => {
    if (status !== "loading") return;
    const controller = new AbortController();
    const signal = AbortSignal.any([
      controller.signal,
      AbortSignal.timeout(FETCH_TIMEOUT_MS),
    ]);
    fetch(`/api/makam/${grave.id}/isi`, { signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Status ${response.status}`);
        const { description }: { description: string } = await response.json();
        dispatch({ type: "loaded", attempt, description });
      })
      .catch(() => {
        if (!controller.signal.aborted) dispatch({ type: "failed", attempt });
      });
    return () => controller.abort();
  }, [grave.id, status, attempt]);

  // Tombol yang baru ditekan hilang di kedua arah, jadi fokusnya dipindahkan.
  useEffect(() => {
    if (phase === "open") {
      wasOpen.current = true;
      titleRef.current?.focus({ preventScroll: true });
    } else if (wasOpen.current) {
      wasOpen.current = false;
      digButtonRef.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [phase]);

  const dig = () => dispatch({ type: prefersReducedMotion() ? "digAll" : "dig" });
  const isUncovered = shovels === SHOVELS_NEEDED;
  const isClosing = phase === "closing";

  return (
    <main className={styles.galian} data-phase={phase} data-shovels={shovels}>
      <Link href="/" className={`${tombolClass("secondary")} ${styles.kembali}`}>
        Kembali ke kuburan
      </Link>

      {/* Tanahnya juga bisa diklik. Untuk keyboard dan pembaca layar ada tombol "Gali". */}
      <div
        aria-hidden="true"
        className={styles.adegan}
        onClick={(event: MouseEvent) => event.detail > 0 && dig()}
      >
        <Latar />
        <div className={styles.nisan}>
          <Nisan
            grave={grave}
            style={{
              scale: NISAN_LAYOUT[grave.model].sceneScale,
              transformOrigin: "50% 93.75%",
            }}
          />
        </div>
        <div className={styles.panggung}>
          {BURIED.map(({ name, box, from, rotate = 0 }) => (
            <Aset
              key={name}
              name={name}
              className={`${styles.benda} ${styles.terkubur}`}
              data-visible={shovels >= from}
              style={{ ...place(...box), rotate: `${rotate}deg` }}
            />
          ))}
          {HOLES.map((name, i) => (
            <Aset
              key={name}
              name={name}
              className={`${styles.benda} ${styles.lubang}`}
              data-visible={shovels === i + 1}
              style={place(340, 284, 760, 600)}
            />
          ))}
          <Aset
            name="gali-tutup"
            className={`${styles.benda} ${styles.lubang}`}
            data-visible={isUncovered}
            style={place(410, 320, 622, 544)}
          />
          {/* `key` membuat ayunan dan gumpalannya mulai lagi di setiap sekop. */}
          {!isUncovered && (
            <Aset
              key={`sekop-${shovels}`}
              name="sekop"
              className={`${styles.benda} ${shovels > 0 || isClosing ? styles.ayun : ""}`}
              style={place(836, FLOOR[shovels] - 200, 120, 232)}
            />
          )}
          {(shovels > 0 || isClosing) &&
            [0, 1, 2].map((i) => (
              <Aset
                key={`gumpal-${shovels}-${i}`}
                name="gali-gumpal"
                className={`${styles.benda} ${styles.gumpal}`}
                data-reverse={isClosing}
                style={{
                  ...place(690 + i * 34, FLOOR[shovels] - 40, 44 - i * 7, 37 - i * 6),
                  animationDelay: `${isClosing ? 0 : 80 + i * 40}ms`,
                }}
              />
            ))}
        </div>
        <div className={styles.gundukan}>
          <Aset
            name="gali-tanah"
            className={styles.tanah}
            style={{ transform: `scale(${MOUND_SCALE[shovels]})` }}
          />
          {isUncovered && <Aset name="sekop" className={styles.tancap} />}
        </div>
      </div>

      <div className={isUncovered ? "sr-only" : styles.info}>
        <h1 className={styles.judul}>{grave.title}</h1>
        <p className={styles.epitaf}>{grave.epitaph}</p>
        <p>Sebab meninggal: {CAUSE_LABELS[grave.cause]}</p>
      </div>

      {(phase === "closed" || phase === "digging" || isClosing) && (
        <div className={styles.kendali} data-hidden={isUncovered}>
          <Tombol
            ref={digButtonRef}
            onClick={dig}
            // Menahan Enter tidak boleh menggali sendiri.
            onKeyDown={(event) => event.repeat && event.preventDefault()}
            className="min-w-40"
          >
            Gali
          </Tombol>
          <span className={styles.hitungan} aria-hidden="true">
            {Array.from({ length: SHOVELS_NEEDED }, (_, i) => (
              <span key={i} data-done={i < shovels} />
            ))}
          </span>
        </div>
      )}

      {isUncovered && (
        <Kertas
          grave={grave}
          content={content}
          titleRef={titleRef}
          phase={phase}
          onRetry={() => dispatch({ type: "retry" })}
          onBury={() => dispatch({ type: prefersReducedMotion() ? "buryAll" : "bury" })}
        />
      )}

      <p role="status" className="sr-only">
        {announceDig(state)}
      </p>
    </main>
  );
}

/** Latar di tengah, dengan cerminannya di kiri dan kanan untuk layar yang sangat lebar. */
function Latar() {
  return (
    <div className={styles.latar}>
      {(["left", "center", "right"] as const).map((side) => (
        <Aset key={side} name="gali-latar" data-side={side} />
      ))}
    </div>
  );
}
