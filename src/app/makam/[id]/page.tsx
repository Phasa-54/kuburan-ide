import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Galian } from "@/components/makam/Galian";
import { getGrave, getGraves } from "@/lib/graves";

type Props = PageProps<"/makam/[id]">;

/**
 * Halaman dirender utuh sebelum dikirim, juga untuk makam yang belum disiapkan saat
 * build. Tanpa ini Next mengirim kerangkanya lebih dulu dengan status 200, sehingga
 * makam yang tidak ada tidak pernah berstatus 404 pada kunjungan pertama.
 */
export const ensureStatic = "navigation";
export const instant = false;

/** Makam terbaru disiapkan saat build, sisanya dirender saat pertama dibuka. */
export async function generateStaticParams() {
  const { graves } = await getGraves();
  return graves.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const grave = await getGrave((await params).id);
  if (!grave) return { title: "Makam ini tidak ditemukan" };
  return {
    title: grave.title,
    description: `${grave.epitaph} Ide milik ${grave.ownerName}.`,
  };
}

export default async function MakamPage({ params }: Props) {
  const grave = await getGrave((await params).id);
  if (!grave) notFound();
  return <Galian key={grave.id} grave={grave} />;
}
