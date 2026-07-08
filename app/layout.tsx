import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-hectoroc.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Hector Osorio — Full-Stack Developer & AI Engineer",
  description:
    "Portfolio de Hector Osorio. Desarrollo full-stack, integración de IA y arquitectura sobre ecosistemas enterprise (SAP).",
  keywords: [
    "Hector Osorio",
    "Full-Stack Developer",
    "AI Engineer",
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "SAP",
    "Honduras",
  ],
  authors: [{ name: "Hector Osorio" }],
  creator: "Hector Osorio",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: siteUrl,
    siteName: "Hector Osorio",
    title: "Hector Osorio — Full-Stack Developer & AI Engineer",
    description:
      "Desarrollo full-stack, integración de IA y arquitectura sobre ecosistemas enterprise (SAP).",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hector Osorio — Full-Stack Developer & AI Engineer",
    description:
      "Desarrollo full-stack, integración de IA y arquitectura sobre ecosistemas enterprise (SAP).",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" data-theme="dark" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
