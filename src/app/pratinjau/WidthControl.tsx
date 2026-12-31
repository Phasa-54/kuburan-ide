"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

/** Mengatur lebar semua nisan di dalamnya lewat variabel CSS `--nisan`. */
export function WidthControl({ children }: { children: ReactNode }) {
  const [width, setWidth] = useState(240);
  return (
    <div style={{ "--nisan": `${width}px` } as CSSProperties}>
      <label className="sticky top-0 z-10 flex flex-wrap items-center gap-4 border-b-4 border-tinta bg-kertas px-6 py-3">
        Lebar nisan
        <input
          type="range"
          min={160}
          max={480}
          value={width}
          onChange={(event) => setWidth(Number(event.target.value))}
          className="w-60 accent-tinta"
        />
        <output>{width} px</output>
      </label>
      {children}
    </div>
  );
}
