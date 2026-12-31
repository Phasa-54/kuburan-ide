import Link from "next/link";
import { Aset } from "@/components/Aset";
import { tombolClass } from "@/components/tombolClass";

export default function NotFound() {
  return (
    <main className="relative grid min-h-svh place-items-center overflow-hidden bg-rumput px-6 py-12 text-center">
      <span className="absolute inset-x-0 top-0 h-[45%] border-b-4 border-tinta bg-langit-muda" />
      <div className="relative flex flex-col items-center">
        <span className="relative mb-4 block w-60" aria-hidden="true">
          <Aset name="sekop" loading="lazy" className="mx-auto -mb-12 h-44 w-auto rotate-6" />
          <Aset name="gundukan" loading="lazy" className="relative h-auto w-full" />
        </span>
        <h1 className="text-4xl sm:text-5xl">Makam ini tidak ditemukan.</h1>
        <p className="mt-4 mb-8">Mungkin tautannya salah ketik.</p>
        <Link href="/" className={tombolClass("primary")}>
          Kembali ke kuburan
        </Link>
      </div>
    </main>
  );
}
