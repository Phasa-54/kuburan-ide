import type { CSSProperties, ReactNode } from "react";
import { LAYER } from "./scenery";

/** Papan kayu yang ditancapkan di rumput, untuk pesan di dalam kuburan. */
export function Papan({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`absolute flex w-65 flex-col items-center ${className}`}
      style={{ zIndex: LAYER.papan, ...style }}
    >
      <div className="relative z-1 w-full rounded-[14px_18px_12px_20px] border-4 border-tinta bg-kertas px-5 py-4 text-center">
        {children}
      </div>
      <span className="-mt-1 h-16 w-5 border-4 border-tinta bg-tanah" />
    </div>
  );
}
