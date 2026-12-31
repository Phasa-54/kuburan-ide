import { getDescription } from "@/lib/graves";

/** Satu-satunya jalan deskripsi sampai ke browser, dipanggil saat makamnya digali. */
export async function GET(_request: Request, { params }: RouteContext<"/api/makam/[id]/isi">) {
  const description = await getDescription((await params).id);
  if (description === null) {
    return Response.json({ error: "Makam ini tidak ditemukan." }, { status: 404 });
  }
  return Response.json({ description });
}
