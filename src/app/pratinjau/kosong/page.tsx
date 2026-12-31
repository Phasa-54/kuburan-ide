import { notFound } from "next/navigation";
import { Kuburan } from "@/components/kuburan/Kuburan";

/** Sementara, dihapus di tahap 8. */
export default function PratinjauKosongPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <Kuburan initial={{ graves: [], nextCursor: null }} />;
}
