"use client";

import type { ComponentProps } from "react";

type TombolProps = ComponentProps<"button"> & {
  /** Satu layar hanya boleh punya satu tombol `primary`. */
  variant?: "primary" | "secondary";
  /** Sedang mengirim: klik diabaikan, tapi fokus tidak hilang. */
  pending?: boolean;
  pendingLabel?: string;
};

const BACKGROUND = {
  primary: "bg-kamboja",
  secondary: "bg-kertas",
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
      className={`inline-flex min-h-12 items-center justify-center rounded-[14px_18px_12px_20px] border-4 border-tinta px-6 py-1.5 font-judul text-lg leading-tight font-bold text-tinta enabled:cursor-pointer enabled:not-aria-disabled:hover:-translate-y-0.5 enabled:not-aria-disabled:hover:shadow-[0_4px_0_var(--color-tinta)] enabled:not-aria-disabled:active:translate-y-0.5 enabled:not-aria-disabled:active:shadow-none disabled:cursor-not-allowed disabled:border-dashed disabled:bg-batu aria-disabled:cursor-progress ${BACKGROUND[variant]} ${className}`}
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
