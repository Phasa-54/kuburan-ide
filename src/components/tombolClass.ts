export type TombolVariant = "primary" | "secondary";

const BACKGROUND: Record<TombolVariant, string> = {
  primary: "bg-kamboja",
  secondary: "bg-kertas",
};

/** Dipakai bersama oleh `Tombol` dan tautan yang terlihat seperti tombol. */
export function tombolClass(variant: TombolVariant = "primary"): string {
  return `inline-flex min-h-12 cursor-pointer items-center justify-center rounded-[14px_18px_12px_20px] border-4 border-tinta px-6 py-1.5 font-judul text-lg leading-tight font-bold text-tinta not-disabled:not-aria-disabled:hover:-translate-y-0.5 not-disabled:not-aria-disabled:hover:shadow-[0_4px_0_var(--color-tinta)] not-disabled:not-aria-disabled:active:translate-y-0.5 not-disabled:not-aria-disabled:active:shadow-none disabled:cursor-not-allowed disabled:border-dashed disabled:bg-batu aria-disabled:cursor-progress ${BACKGROUND[variant]}`;
}
