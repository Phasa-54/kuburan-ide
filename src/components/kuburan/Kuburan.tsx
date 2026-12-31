"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
} from "react";
import { tombolClass } from "../tombolClass";
import type { GravePage, GraveSummary } from "@/lib/grave";
import { KartuMakam } from "./KartuMakam";
import { Papan } from "./Papan";
import { Petak } from "./Petak";
import { GRAVES_PER_PETAK, LAYER } from "./scenery";
import { Ujung, type UjungState } from "./Ujung";
import { readPosition, savePosition } from "./position";
import { useGraves } from "./useGraves";
import { useStripScroll } from "./useStripScroll";

const findLink = (id: string) =>
  document.querySelector<HTMLElement>(`[data-grave="${CSS.escape(id)}"]`);

export function Kuburan({ initial }: { initial: GravePage }) {
  const { graves, nextCursor, status, loadMore, loadMoreIfReady } = useGraves(initial);
  const stripRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  // Posisi dalam satuan petak, supaya tetap benar walau ukuran layar berubah.
  const position = useRef(0);
  const restoreTo = useRef<number | null>(null);
  const { scrollBy, scrollToLeft, dragging, dragHandlers } = useStripScroll(stripRef);

  const [view, setView] = useState({ first: 0, last: 1, atStart: true, atEnd: false });
  const [focusedPetak, setFocusedPetak] = useState<number | null>(null);
  const [selected, setSelected] = useState<GraveSummary | null>(null);
  const [focusAfterLoad, setFocusAfterLoad] = useState<string | null>(null);

  const petaks = useMemo(() => {
    const count = Math.max(1, Math.ceil(graves.length / GRAVES_PER_PETAK));
    return Array.from({ length: count }, (_, i) =>
      graves.slice(i * GRAVES_PER_PETAK, (i + 1) * GRAVES_PER_PETAK),
    );
  }, [graves]);

  /** Petak mana yang dekat layar, dan apakah sudah waktunya memuat lagi. */
  const measure = useCallback(() => {
    const strip = stripRef.current;
    const petak = strip?.querySelector("[data-petak]");
    if (!strip || !petak) return;

    const { clientWidth, scrollWidth } = strip;
    const width = petak.getBoundingClientRect().width;
    // Sedang disembunyikan karena pengunjung ada di halaman lain.
    if (width === 0) return;

    if (restoreTo.current !== null) {
      // Belum cukup panjang: pergi ke ujung dulu, yang memicu pemuatan berikutnya.
      const goal = restoreTo.current * width;
      const max = scrollWidth - clientWidth;
      if (goal <= max) restoreTo.current = null;
      strip.scrollLeft = Math.min(goal, max);
    } else {
      position.current = strip.scrollLeft / width;
    }

    const { scrollLeft } = strip;
    const remaining = scrollWidth - clientWidth - scrollLeft;
    const next = {
      first: Math.floor(scrollLeft / width) - 1,
      last: Math.floor((scrollLeft + clientWidth) / width) + 1,
      atStart: scrollLeft <= 1,
      atEnd: remaining <= 1,
    };
    setView((previous) =>
      Object.entries(next).every(([key, value]) => previous[key as keyof typeof next] === value)
        ? previous
        : next,
    );
    if (remaining < width * 1.5) loadMoreIfReady();
  }, [loadMoreIfReady]);

  // Deretan yang memanjang setelah memuat juga diukur ulang lewat sini.
  useEffect(() => {
    const observer = new ResizeObserver(measure);
    if (stripRef.current) observer.observe(stripRef.current);
    if (rowRef.current) observer.observe(rowRef.current);
    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    restoreTo.current = readPosition();
    const save = () => savePosition(restoreTo.current ?? position.current);
    const cancel = () => (restoreTo.current = null);

    window.addEventListener("pagehide", save);
    const inputs = ["pointerdown", "wheel", "keydown"] as const;
    for (const type of inputs) window.addEventListener(type, cancel, { passive: true });
    return () => {
      save();
      window.removeEventListener("pagehide", save);
      for (const type of inputs) window.removeEventListener(type, cancel);
    };
  }, []);

  // "Coba lagi" hilang setelah berhasil, jadi fokusnya diteruskan ke makam yang baru.
  useEffect(() => {
    if (focusAfterLoad) findLink(focusAfterLoad)?.focus();
  }, [focusAfterLoad]);

  function handleFocus(event: FocusEvent<HTMLElement>) {
    const petak = event.target.closest<HTMLElement>("[data-petak]");
    setFocusedPetak(petak ? Number(petak.dataset.petak) : null);

    const strip = stripRef.current;
    if (!strip || !petak || !event.target.dataset.grave) return;
    if (!event.target.matches(":focus-visible")) return;
    const link = event.target.getBoundingClientRect();
    scrollToLeft(strip.scrollLeft + link.left + link.width / 2 - strip.clientWidth / 2);
  }

  // Salinan baru setiap kali, supaya makam yang sama bisa dibuka lagi seketika.
  const openCard = useCallback((grave: GraveSummary) => setSelected({ ...grave }), []);

  function handleCardClose() {
    // Browser sudah mengembalikan fokus, kecuali Safari yang tidak memfokus tautan saat
    // diklik. Jangan merebutnya kalau pengunjung sudah berpindah.
    if (selected && document.activeElement === document.body) {
      findLink(selected.id)?.focus({ preventScroll: true });
    }
    setSelected(null);
  }

  const isEmpty = graves.length === 0;
  let ujung: UjungState = "more";
  if (isEmpty) ujung = "empty";
  else if (nextCursor === null) ujung = "end";
  else if (status !== "idle") ujung = status;

  const step = () => (stripRef.current?.clientWidth ?? 0) * 0.8;

  return (
    <main className="kuburan relative overflow-hidden" onFocus={handleFocus}>
      <div
        ref={stripRef}
        onScroll={measure}
        {...dragHandlers}
        className={`isolate h-full overflow-x-auto overflow-y-hidden overscroll-x-contain select-none [scrollbar-width:none] ${dragging ? "cursor-grabbing **:cursor-grabbing" : "cursor-grab"}`}
      >
        <div ref={rowRef} className="relative flex h-full w-max min-w-full">
          <header
            className="absolute top-[5.5%] left-[max(20px,min(var(--petak)*0.05,5.5vw))] w-[min(430px,calc(100vw-40px))]"
            style={{ zIndex: LAYER.papan }}
          >
            <h1 className="text-[clamp(52px,min(14vw,10.6svh),96px)] leading-none whitespace-nowrap">
              Kuburan Ide
            </h1>
            <p className="my-4 text-lg leading-snug sm:text-xl sm:leading-normal">
              Tempat istirahat ide yang gagal atau tidak sempat jadi. Gali satu, siapa tahu
              masih bernapas.
            </p>
            <Link href="/kubur" className={tombolClass()}>
              Kubur idemu
            </Link>
          </header>

          {petaks.map((petakGraves, index) => (
            <Petak
              key={index}
              index={index}
              graves={petakGraves}
              active={(index >= view.first && index <= view.last) || index === focusedPetak}
              onSelect={openCard}
            />
          ))}
          {isEmpty && (
            <Papan className="top-[58%] left-[max(20px,min(var(--petak)*0.08,5.5vw))]">
              Belum ada yang dikubur. Jadi yang pertama.
            </Papan>
          )}
          <Ujung
            state={ujung}
            onRetry={async () => setFocusAfterLoad(await loadMore())}
          />
        </div>
      </div>

      <Geser direction="left" disabled={view.atStart} onClick={() => scrollBy(-step())} />
      <Geser direction="right" disabled={view.atEnd} onClick={() => scrollBy(step())} />
      <KartuMakam grave={selected} onClose={handleCardClose} />
    </main>
  );
}

function Geser({
  direction,
  disabled,
  onClick,
}: {
  direction: "left" | "right";
  disabled: boolean;
  onClick: () => void;
}) {
  const isLeft = direction === "left";
  return (
    <button
      type="button"
      aria-label={isLeft ? "Geser ke kiri" : "Geser ke kanan"}
      // Bukan `disabled`, supaya fokus tidak hilang saat sampai di ujung.
      aria-disabled={disabled}
      onClick={onClick}
      className={`absolute bottom-3 z-1 grid size-12 cursor-pointer place-items-center rounded-[14px_18px_12px_20px] border-4 border-tinta bg-kertas hover:bg-langit-muda aria-disabled:pointer-events-none aria-disabled:opacity-0 aria-disabled:focus-visible:opacity-100 ${isLeft ? "left-3" : "right-3"}`}
    >
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <path
          d={isLeft ? "M15 4.5C12.4 7 9.6 9.6 7.4 12.1C9.8 14.4 12.6 17 15.2 19.6" : "M9 4.5C11.6 7 14.4 9.6 16.6 12.1C14.2 14.4 11.4 17 8.8 19.6"}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
