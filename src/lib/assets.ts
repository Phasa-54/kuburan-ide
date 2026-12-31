import type { StaticImageData } from "next/image";
import awan from "../../docs/desain/aset/awan.svg";
import ayam from "../../docs/desain/aset/ayam.svg";
import bungaKamboja from "../../docs/desain/aset/bunga-kamboja.svg";
import daunKamboja from "../../docs/desain/aset/daun-kamboja.svg";
import galiCacing from "../../docs/desain/aset/gali-cacing.svg";
import galiCangkir from "../../docs/desain/aset/gali-cangkir.svg";
import galiDisket from "../../docs/desain/aset/gali-disket.svg";
import galiGumpal from "../../docs/desain/aset/gali-gumpal.svg";
import galiKabel from "../../docs/desain/aset/gali-kabel.svg";
import galiKertas from "../../docs/desain/aset/gali-kertas.svg";
import galiLatar from "../../docs/desain/aset/gali-latar.svg";
import galiLubang from "../../docs/desain/aset/gali-lubang.svg";
import galiLubang1 from "../../docs/desain/aset/gali-lubang-1.svg";
import galiLubang2 from "../../docs/desain/aset/gali-lubang-2.svg";
import galiLubang3 from "../../docs/desain/aset/gali-lubang-3.svg";
import galiLubang4 from "../../docs/desain/aset/gali-lubang-4.svg";
import galiPeti from "../../docs/desain/aset/gali-peti.svg";
import galiPetiKosong from "../../docs/desain/aset/gali-peti-kosong.svg";
import galiTanah from "../../docs/desain/aset/gali-tanah.svg";
import galiTutup from "../../docs/desain/aset/gali-tutup.svg";
import gundukan from "../../docs/desain/aset/gundukan.svg";
import jalan from "../../docs/desain/aset/jalan.svg";
import jemuran from "../../docs/desain/aset/jemuran.svg";
import kucing from "../../docs/desain/aset/kucing.svg";
import latarBukit from "../../docs/desain/aset/latar-bukit.svg";
import latarLangit from "../../docs/desain/aset/latar-langit.svg";
import latarRumput from "../../docs/desain/aset/latar-rumput.svg";
import layangan from "../../docs/desain/aset/layangan.svg";
import nisanBohlam from "../../docs/desain/aset/nisan-bohlam.svg";
import nisanBuku from "../../docs/desain/aset/nisan-buku.svg";
import nisanKardus from "../../docs/desain/aset/nisan-kardus.svg";
import nisanKaset from "../../docs/desain/aset/nisan-kaset.svg";
import nisanKecil from "../../docs/desain/aset/nisan-kecil.svg";
import nisanKlasik from "../../docs/desain/aset/nisan-klasik.svg";
import nisanMonitor from "../../docs/desain/aset/nisan-monitor.svg";
import pagar from "../../docs/desain/aset/pagar.svg";
import pohonKamboja from "../../docs/desain/aset/pohon-kamboja.svg";
import pohonKelapa from "../../docs/desain/aset/pohon-kelapa.svg";
import rumah from "../../docs/desain/aset/rumah.svg";
import rumput from "../../docs/desain/aset/rumput.svg";
import sekop from "../../docs/desain/aset/sekop.svg";
import tunas1 from "../../docs/desain/aset/tunas-1.svg";
import tunas2 from "../../docs/desain/aset/tunas-2.svg";
import tunas3 from "../../docs/desain/aset/tunas-3.svg";

/**
 * Semua gambar, dengan nama yang sama seperti berkasnya di docs/desain/aset.
 * Berkas itu satu-satunya sumber: menggantinya langsung mengubah situs.
 */
export const ASSETS = {
  awan,
  ayam,
  "bunga-kamboja": bungaKamboja,
  "daun-kamboja": daunKamboja,
  "gali-cacing": galiCacing,
  "gali-cangkir": galiCangkir,
  "gali-disket": galiDisket,
  "gali-gumpal": galiGumpal,
  "gali-kabel": galiKabel,
  "gali-kertas": galiKertas,
  "gali-latar": galiLatar,
  "gali-lubang": galiLubang,
  "gali-lubang-1": galiLubang1,
  "gali-lubang-2": galiLubang2,
  "gali-lubang-3": galiLubang3,
  "gali-lubang-4": galiLubang4,
  "gali-peti": galiPeti,
  "gali-peti-kosong": galiPetiKosong,
  "gali-tanah": galiTanah,
  "gali-tutup": galiTutup,
  gundukan,
  jalan,
  jemuran,
  kucing,
  "latar-bukit": latarBukit,
  "latar-langit": latarLangit,
  "latar-rumput": latarRumput,
  layangan,
  "nisan-bohlam": nisanBohlam,
  "nisan-buku": nisanBuku,
  "nisan-kardus": nisanKardus,
  "nisan-kaset": nisanKaset,
  "nisan-kecil": nisanKecil,
  "nisan-klasik": nisanKlasik,
  "nisan-monitor": nisanMonitor,
  pagar,
  "pohon-kamboja": pohonKamboja,
  "pohon-kelapa": pohonKelapa,
  rumah,
  rumput,
  sekop,
  "tunas-1": tunas1,
  "tunas-2": tunas2,
  "tunas-3": tunas3,
} satisfies Record<string, StaticImageData>;

export type AssetName = keyof typeof ASSETS;
