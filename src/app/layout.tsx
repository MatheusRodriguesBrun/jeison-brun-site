import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jeison Brun — Voz & Violão",
  description:
    "O melhor do Pop Rock Acústico ao vivo em Porto Alegre e região.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-[#0B0F1A] text-white antialiased">
  {children}
</body>

    </html>
  );
}
