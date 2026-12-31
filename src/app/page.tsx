import { Kuburan } from "@/components/kuburan/Kuburan";
import { getGraves } from "@/lib/graves";

export default async function Home() {
  return <Kuburan initial={await getGraves()} />;
}
