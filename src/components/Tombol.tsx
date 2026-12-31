"use client";

import type { ComponentProps } from "react";
import { tombolClass, type TombolVariant } from "./tombolClass";

type TombolProps = ComponentProps<"button"> & {
  /** Satu layar hanya boleh punya satu tombol `primary`. */
  variant?: TombolVariant;
  /** Sedang mengirim: klik diabaikan, tapi fokus tidak hilang. */
  pending?: boolean;
  pendingLabel?: string;
};

export function Tombol({
  variant = "primary",
  pending = false,
  pendingLabel = "Mengirim",
  type = "button",
  className = "",
  onClick,
  children,
  ...props
}: TombolProps) {
  return (
    <button
      {...props}
      type={type}
      aria-disabled={pending || undefined}
      aria-busy={pending || undefined}
      onClick={(event) => {
        // Bukan `disabled`, karena itu melempar fokus keyboard ke awal halaman.
        if (pending) event.preventDefault();
        else onClick?.(event);
      }}
      className={`${tombolClass(variant)} ${className}`}
    >
      {pending ? (
        <span>
          {pendingLabel}
          <span aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="motion-safe:animate-titik"
                style={{ animationDelay: `${(i - 3) / 3}s` }}
              >
                .
              </span>
            ))}
          </span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}
