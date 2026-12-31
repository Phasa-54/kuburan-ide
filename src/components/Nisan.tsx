import type { CSSProperties } from "react";
import { Aset } from "./Aset";
import { formatYears } from "@/lib/dates";
import type { NisanContent } from "@/lib/grave";
import { NISAN_LAYOUT, showsEpitaph, titleSize, toCqw } from "@/lib/nisan";

type NisanProps = {
  grave: NisanContent;
  className?: string;
  style?: CSSProperties;
};

/**
 * Satu nisan dengan tulisannya. Lebarnya mengikuti induk dan hurufnya ikut membesar.
 * Semua elemennya `span` supaya bisa ditaruh di dalam tautan, tombol, atau label.
 */
export function Nisan({ grave, className = "", style }: NisanProps) {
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
          className="block font-bold text-balance wrap-anywhere"
          style={{ fontSize: toCqw(titleSize(title, model)) }}
        >
          {title}
        </span>{" "}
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
      </span>
    </span>
  );
}
