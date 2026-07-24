import type { Metadata } from "next";
import "@fontsource/fredoka/400.css";
import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/fredoka/700.css";
import "@fontsource/nunito/400.css";
import "@fontsource/nunito/600.css";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "WorkDNA — Apa Work DNA Kamu?",
  description:
    "Temukan gaya kerja alami kamu hanya dalam 3 menit. Bukan tes psikologi — cuma refleksi yang seru.",
  openGraph: {
    title: "WorkDNA — Apa Work DNA Kamu?",
    description:
      "Temukan gaya kerja alami kamu hanya dalam 3 menit. Bukan tes psikologi — cuma refleksi yang seru.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
