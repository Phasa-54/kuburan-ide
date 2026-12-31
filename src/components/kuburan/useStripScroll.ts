import { useCallback, useEffect, useRef, useState, type MouseEvent, type DragEvent, type PointerEvent, type RefObject } from "react";

const DRAG_THRESHOLD = 5;
/** Tetikus biasa bergerak per takik, trackpad mengirim angka kecil yang sudah halus. */
const WHEEL_NOTCH = 50;

/** Cara menggeser selain gulir bawaan: tombol, panah keyboard, roda, dan seret tetikus. */
export function useStripScroll(stripRef: RefObject<HTMLDivElement | null>) {
  // Tujuan gerak halus yang belum sampai, supaya beberapa takik roda dijumlahkan.
  const target = useRef<{ left: number; until: number } | null>(null);

  const scrollToLeft = useCallback(
    (left: number) => {
      const strip = stripRef.current;
      if (!strip) return;
      const max = strip.scrollWidth - strip.clientWidth;
      const clamped = Math.max(0, Math.min(max, left));
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.current = reduced ? null : { left: clamped, until: performance.now() + 500 };
      strip.scrollTo({ left: clamped, behavior: reduced ? "instant" : "smooth" });
    },
    [stripRef],
  );

  const scrollBy = useCallback(
    (delta: number) => {
      const pending = target.current;
      const from =
        pending && performance.now() < pending.until
          ? pending.left
          : (stripRef.current?.scrollLeft ?? 0);
      scrollToLeft(from + delta);
    },
    [scrollToLeft, stripRef],
  );

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    function handleWheel(event: WheelEvent) {
      if (!strip || event.ctrlKey || event.shiftKey) return;
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;

      const max = strip.scrollWidth - strip.clientWidth;
      const atEdge = event.deltaY < 0 ? strip.scrollLeft <= 0 : strip.scrollLeft >= max - 1;
      if (atEdge) return;

      event.preventDefault();
      const unit = [1, 40, strip.clientWidth][event.deltaMode];
      const delta = event.deltaY * unit;
      if (Math.abs(delta) >= WHEEL_NOTCH) {
        scrollBy(delta);
      } else {
        target.current = null;
        strip.scrollLeft += delta;
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (!strip || event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      if (document.querySelector("dialog[open]")) return;

      const step = strip.clientHeight * 0.4;
      if (event.key === "ArrowRight") scrollBy(step);
      else if (event.key === "ArrowLeft") scrollBy(-step);
      else if (event.key === "Home") scrollToLeft(0);
      else if (event.key === "End") scrollToLeft(strip.scrollWidth);
      else return;
      event.preventDefault();
    }

    // React memasang wheel sebagai passive, jadi preventDefault hanya bisa dari sini.
    strip.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      strip.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [scrollBy, scrollToLeft, stripRef]);

  const drag = useRef<{ startX: number; startLeft: number; moved: boolean } | null>(null);
  const justDragged = useRef(false);
  const [dragging, setDragging] = useState(false);

  function endDrag() {
    if (drag.current?.moved) {
      // Klik yang menyusul lepasnya tombol bukan niat membuka makam.
      justDragged.current = true;
      setTimeout(() => (justDragged.current = false));
      setDragging(false);
    }
    drag.current = null;
  }

  const dragHandlers = {
    onPointerDown(event: PointerEvent<HTMLDivElement>) {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag.current = {
        startX: event.clientX,
        startLeft: event.currentTarget.scrollLeft,
        moved: false,
      };
    },
    onPointerMove(event: PointerEvent<HTMLDivElement>) {
      const current = drag.current;
      if (!current) return;
      // Tombol sudah dilepas di luar deretan.
      if (event.buttons === 0) return endDrag();

      const distance = event.clientX - current.startX;
      if (!current.moved) {
        if (Math.abs(distance) < DRAG_THRESHOLD) return;
        current.moved = true;
        target.current = null;
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragging(true);
      }
      event.currentTarget.scrollLeft = current.startLeft - distance;
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onDragStart(event: DragEvent) {
      event.preventDefault();
    },
    onClickCapture(event: MouseEvent) {
      if (!justDragged.current) return;
      event.preventDefault();
      event.stopPropagation();
    },
  };

  return { scrollBy, scrollToLeft, dragging, dragHandlers };
}
