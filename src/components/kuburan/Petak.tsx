import Link from "next/link";
import { memo, type MouseEvent } from "react";
import { Aset } from "../Aset";
import { Nisan } from "../Nisan";
import type { GraveSummary } from "@/lib/grave";
import { NISAN_LAYOUT } from "@/lib/nisan";
import { Latar } from "./Latar";
import {
  boxStyle,
  CAT_SEAT,
  LAYER,
  propStyle,
  SLOTS,
  VARIATIONS,
  type Slot,
} from "./scenery";

type SelectHandler = (grave: GraveSummary) => void;

type PetakProps = {
  index: number;
  graves: GraveSummary[];
  /** Petak yang jauh dari layar hanya menyisakan latarnya. */
  active: boolean;
  onSelect: SelectHandler;
};

export const Petak = memo(function Petak({ index, graves, active, onSelect }: PetakProps) {
  const { props, hasCat } = VARIATIONS[index % VARIATIONS.length];

  return (
    <div data-petak={index} className="relative h-full w-(--petak) shrink-0">
      <Latar />
      {active && (
        <>
          {props.map((prop, i) => (
            <Aset
              key={i}
              name={prop.asset}
              className="pointer-events-none absolute max-w-none"
              style={propStyle(prop)}
            />
          ))}
          <ul>
            {graves.map((grave, i) => (
              <Makam key={grave.id} grave={grave} slot={SLOTS[i]} onSelect={onSelect} />
            ))}
          </ul>
          {hasCat && <Kucing graves={graves} />}
        </>
      )}
    </div>
  );
});

function Makam({
  grave,
  slot,
  onSelect,
}: {
  grave: GraveSummary;
  slot: Slot;
  onSelect: SelectHandler;
}) {
  const { art, sceneScale } = NISAN_LAYOUT[grave.model];
  const scale = slot.scale * sceneScale;
  const zIndex = LAYER[slot.row];

  function handleClick(event: MouseEvent) {
    // Buka di tab baru tetap berjalan seperti tautan biasa.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onSelect(grave);
  }

  return (
    <li>
      <Link
        href={`/makam/${grave.id}`}
        prefetch={false}
        data-grave={grave.id}
        onClick={handleClick}
        className="group pointer-events-none absolute outline-none focus-visible:shadow-none"
        style={{
          ...boxStyle(slot.x - 190 * scale, slot.y - 300 * scale, 380 * scale, 320 * scale),
          zIndex,
        }}
      >
        <Nisan
          grave={grave}
          titleOnly={slot.row === "tengah"}
          className="group-hover:-translate-y-[1.5%]"
        />
        {/* Kotak nisan saling menimpa, jadi yang bisa diklik hanya selebar gambarnya. */}
        <span
          className="pointer-events-auto absolute bottom-[6.25%] rounded-lg group-focus-visible:shadow-[0_0_0_3px_var(--color-kertas)] group-focus-visible:outline-3 group-focus-visible:outline-offset-3 group-focus-visible:outline-tinta"
          style={{
            left: `${((190 + art.left) / 380) * 100}%`,
            width: `${((art.right - art.left) / 380) * 100}%`,
            top: `${((300 + art.top) / 320) * 100}%`,
          }}
        />
      </Link>
      <Aset
        name="gundukan"
        className="pointer-events-none absolute max-w-none"
        style={propStyle({
          asset: "gundukan",
          x: slot.x + 6,
          y: slot.y + 14,
          scale: 0.95 * slot.scale,
          layer: zIndex,
        })}
      />
    </li>
  );
}

/** Tidur di makam depan pertama yang bentuknya bisa diduduki. */
function Kucing({ graves }: { graves: GraveSummary[] }) {
  const index = graves.findIndex(
    (grave, i) => SLOTS[i].row === "depan" && CAT_SEAT[grave.model],
  );
  const seat = graves[index] && CAT_SEAT[graves[index].model];
  if (!seat) return null;

  const slot = SLOTS[index];
  const scale = slot.scale * NISAN_LAYOUT[graves[index].model].sceneScale;
  return (
    <Aset
      name="kucing"
      className="pointer-events-none absolute max-w-none"
      style={propStyle({
        asset: "kucing",
        x: slot.x + seat.x * scale,
        y: slot.y + seat.y * scale,
        layer: LAYER.depan,
      })}
    />
  );
}
