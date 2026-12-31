import type { CSSProperties } from "react";
import { Aset } from "./Aset";
import { formatYears } from "@/lib/dates";
import type { NisanContent } from "@/lib/grave";
import {
  NISAN_LAYOUT,
  showsEpitaph,
  TITLE_ONLY_FACTOR,
  titleSize,
  toCqw,
} from "@/lib/nisan";

type NisanProps = {
  grave: NisanContent;
  /** Hanya judul, maksimal 2 baris. */
  titleOnly?: boolean;
  className?: string;
  style?: CSSProperties;
};

/**
 * Satu nisan dengan tulisannya. Lebarnya mengikuti induk dan hurufnya ikut membesar.
 * Semua elemennya `span` supaya bisa ditaruh di dalam tautan, tombol, atau label.
 */
export function Nisan({ grave, titleOnly = false, className = "", style }: NisanProps) {
  const { title, ownerName, epitaph, bornOn, diedOn, model } = grave;
  const { box } = NISAN_LAYOUT[model];

  return (
    <span
      className={`@container relative block aspect-[380/320] w-full ${className}`}
      style={style}
    >
      <Aset name={`nisan-${model}`} className="absolute inset-0 size-full" />
      <span
        data-nisan-box={model}
        className="absolute flex flex-col justify-center text-center font-judul leading-[1.12] font-medium text-tinta"
        style={{
          left: `${box.left}%`,
          top: `${box.top}%`,
          width: `${box.width}%`,
          height: `${box.height}%`,
        }}
      >
        <span
          className={`font-bold text-balance wrap-anywhere ${titleOnly ? "line-clamp-2" : "block"}`}
          style={{
            fontSize: toCqw(
              titleSize(title, model) * (titleOnly ? TITLE_ONLY_FACTOR : 1),
            ),
          }}
        >
          {title}
        </span>
        {!titleOnly && (
          <>
            {" "}
            <span
              className="block truncate"
              style={{ fontSize: toCqw(15), marginTop: toCqw(4) }}
            >
              {ownerName}
            </span>{" "}
            <span className="block truncate" style={{ fontSize: toCqw(15) }}>
              {formatYears(bornOn, diedOn)}
            </span>
            {showsEpitaph(title, epitaph, model) && (
              <>
                {" "}
                <span
                  className="block text-balance"
                  style={{ fontSize: toCqw(16), marginTop: toCqw(7) }}
                >
                  {epitaph}
                </span>
              </>
            )}
          </>
        )}
      </span>
    </span>
  );
}
