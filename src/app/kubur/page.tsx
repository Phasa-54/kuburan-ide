import type { Metadata } from "next";
import Link from "next/link";
import { tombolClass } from "@/components/tombolClass";

export const metadata: Metadata = { title: "Kubur idemu" };

/** Sementara, diganti form di tahap 5. */
export default function KuburPage() {
  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <h1 className="text-5xl">Segera</h1>
      <p className="mt-4 mb-8">Kuburan belum menerima ide baru.</p>
      <Link href="/" className={tombolClass("secondary")}>
        Kembali ke kuburan
      </Link>
    </main>
  );
}
