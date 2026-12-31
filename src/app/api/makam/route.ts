import type { NextRequest } from "next/server";
import { getGraves, parseCursor } from "@/lib/graves";

/** Halaman makam berikutnya untuk kuburan yang digeser. */
export async function GET(request: NextRequest) {
  const cursor = parseCursor(request.nextUrl.searchParams.get("setelah") ?? "");
  if (!cursor) {
    return Response.json({ error: "Cursor tidak dikenal." }, { status: 400 });
  }
  return Response.json(await getGraves(cursor));
}
