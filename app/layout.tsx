import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#04050a" },
    { media: "(prefers-color-scheme: light)", color: "#eef1f9" },
  ],
};

/**
 * Applies the stored theme before first paint. Without this the document renders
 * with the server-side `data-theme="dark"` and ThemeToggle's effect repaints it,
 * producing a dark flash for users on the light theme.
 */
const THEME_INIT = `(function(){try{var t=localStorage.getItem("theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
