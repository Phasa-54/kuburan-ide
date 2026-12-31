import { ASSETS } from "@/lib/assets";
import { LAYER } from "./scenery";

const BACKDROPS = [
  ["latar-langit", LAYER.langit],
  ["latar-bukit", LAYER.bukit],
  ["latar-rumput", LAYER.rumput],
] as const;

/**
 * Latar yang bersambung ke samping. Lebihnya 2 px diisi awal gambar berikutnya, jadi
 * tidak ada celah dan gambarnya tidak perlu diperbesar.
 */
export function Latar() {
  return BACKDROPS.map(([name, zIndex]) => (
    <div
      key={name}
      data-latar
      className="pointer-events-none absolute inset-y-0 left-0 w-[calc(var(--petak)+2px)] bg-repeat-x"
      style={{
        zIndex,
        backgroundImage: `url("${ASSETS[name].src}")`,
        backgroundSize: "var(--petak) auto",
      }}
    />
  ));
}
