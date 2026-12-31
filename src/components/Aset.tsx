import type { ComponentProps } from "react";
import { ASSETS, type AssetName } from "@/lib/assets";

type AsetProps = Omit<ComponentProps<"img">, "src" | "width" | "height"> & {
  name: AssetName;
};

/** Gambar hiasan dari docs/desain/aset. Isi `alt` kalau gambarnya punya arti. */
export function Aset({ name, alt = "", ...props }: AsetProps) {
  const { src, width, height } = ASSETS[name];
  return (
    // next/image tidak mengolah SVG dan hanya akan menambah JavaScript.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      decoding="async"
      draggable={false}
      {...props}
      src={src}
      width={width}
      height={height}
      alt={alt}
    />
  );
}
