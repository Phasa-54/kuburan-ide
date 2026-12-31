import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Aset } from "@/components/Aset";
import { Nisan } from "@/components/Nisan";
import { Tombol } from "@/components/Tombol";
import { SAMPLE_GRAVES } from "@/data/sample-graves";
import { ASSETS, type AssetName } from "@/lib/assets";
import { formatDate } from "@/lib/dates";
import { CAUSE_LABELS, GRAVE_MODELS } from "@/lib/grave";
import { WidthControl } from "./WidthControl";

export const metadata: Metadata = {
  title: "Pratinjau",
  robots: { index: false },
};

const COLORS = [
  ["tinta", "#33263f"],
  ["langit", "#a6dcd6"],
  ["langit-muda", "#c9ebdf"],
  ["bukit", "#6fb5ad"],
  ["rumput-muda", "#a8cf62"],
  ["rumput", "#8fbf52"],
  ["rumput-tua", "#76ab48"],
  ["tanah", "#a56c4b"],
  ["tanah-tua", "#6d4139"],
  ["batu", "#c3bdd6"],
  ["kertas", "#fbfdfb"],
  ["kamboja", "#f6c437"],
  ["genteng", "#d9674f"],
];

const NOTES = {
  klasik: "ide apa saja",
  buku: "cerita dan tulisan",
  monitor: "aplikasi dan gim",
  kaset: "musik dan band",
  bohlam: "penemuan",
  kardus: "barang buatan tangan",
};

/** Sementara, dihapus di tahap 8. */
export default function PratinjauPage() {
  // Deployment preview Vercel juga bernilai "production" (PRD bagian 7).
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main>
      <h1 className="px-6 py-10 text-6xl">Pratinjau</h1>

      <section className="border-t-4 border-tinta bg-rumput-muda px-6 py-10">
        <h2 className="mb-6 text-3xl">Enam model</h2>
        <ul className="grid grid-cols-2 gap-y-8 md:grid-cols-3 xl:grid-cols-6">
          {GRAVE_MODELS.map((model) => (
            <li key={model} className="text-center">
              <span className="relative block aspect-[380/350]">
                <Aset
                  name={`nisan-${model}`}
                  className="absolute top-0 left-0 h-auto w-full"
                />
                {/* DESAIN bagian 5: gundukan di (x + 6, y + 14), skala 0,95. */}
                <Aset
                  name="gundukan"
                  className="absolute h-auto max-w-none"
                  style={{
                    width: `${((300 * 0.95) / 380) * 100}%`,
                    left: `${((190 + 6 - 150 * 0.95) / 380) * 100}%`,
                    top: `${((300 + 14 - 50 * 0.95) / 350) * 100}%`,
                  }}
                />
              </span>
              <h3 className="text-2xl font-bold capitalize">{model}</h3>
              {NOTES[model]}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t-4 border-tinta bg-kertas px-6 py-10">
        <h2 className="mb-6 text-3xl">Tombol</h2>
        {(["primary", "secondary"] as const).map((variant) => (
          <div key={variant} className="mb-6 flex flex-wrap gap-4">
            <Tombol variant={variant}>
              {variant === "primary" ? "Ambil ide ini" : "Kubur kembali"}
            </Tombol>
            <Tombol variant={variant} disabled>
              Nonaktif
            </Tombol>
            <Tombol variant={variant} pending pendingLabel="Mengubur">
              Kubur ide ini
            </Tombol>
          </div>
        ))}
        <p>Arahkan tetikus untuk hover, tekan Tab untuk fokus.</p>
      </section>

      <section className="border-t-4 border-tinta bg-kertas px-6 py-10">
        <h2 className="mb-6 text-3xl">Warna</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {COLORS.map(([name, hex]) => (
            <li key={name}>
              <span
                data-color={hex}
                className="block h-20 border-4 border-tinta"
                style={{ background: `var(--color-${name})` }}
              />
              <strong>{name}</strong>
              <br />
              {hex}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t-4 border-tinta bg-rumput-muda">
        <WidthControl>
          <h2 className="px-6 pt-10 text-3xl">
            Semua data contoh di semua model
          </h2>
          {SAMPLE_GRAVES.map((grave) => (
            <article key={grave.id} className="px-6 py-8">
              <h3 className="text-xl font-bold wrap-anywhere">{grave.title}</h3>
              <p className="max-w-prose">
                {grave.ownerName}. Dicetuskan {formatDate(grave.bornOn)},
                meninggal {formatDate(grave.diedOn)}. Sebab:{" "}
                {CAUSE_LABELS[grave.cause]}. Epitaf: {grave.epitaph} Model asli:{" "}
                {grave.model}.
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                {[
                  grave.model,
                  ...GRAVE_MODELS.filter((model) => model !== grave.model),
                ].map((model) => (
                  <div key={model} className="w-(--nisan) shrink-0">
                    <Nisan grave={{ ...grave, model }} />
                  </div>
                ))}
              </div>
            </article>
          ))}
        </WidthControl>
      </section>

      <section className="border-t-4 border-tinta bg-langit-muda px-6 py-10">
        <h2 className="mb-6 text-3xl">Semua aset</h2>
        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-6">
          {(Object.keys(ASSETS) as AssetName[]).map((name) => (
            <li key={name}>
              <Aset
                name={name}
                loading="lazy"
                className="h-32 w-full object-contain"
              />
              {name}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
