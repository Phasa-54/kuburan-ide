import type { Metadata, Viewport } from "next";
import { Andika, Grandstander } from "next/font/google";
import "./globals.css";

const grandstander = Grandstander({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-grandstander",
});

const andika = Andika({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-andika",
});

export const metadata: Metadata = {
  title: { default: "Kuburan Ide", template: "%s | Kuburan Ide" },
  description:
    "Tempat istirahat ide yang gagal atau tidak sempat jadi. Gali satu, siapa tahu masih bernapas.",
};

export const viewport: Viewport = { themeColor: "#a6dcd6" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${grandstander.variable} ${andika.variable}`}>
      <body>{children}</body>
    </html>
  );
}
