import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, Inter, IBM_Plex_Mono } from "next/font/google";
import { MotionLenisProvider } from "@/components/providers/MotionLenisProvider";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const FAVICON_SVG_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23f2f0e9' stroke='%230a0a0a' stroke-width='3'/%3E%3Ctext x='32' y='43' font-size='28' font-family='Georgia,serif' font-weight='700' fill='%230a0a0a' text-anchor='middle'%3EAS%3C/text%3E%3C/svg%3E";

export const viewport: Viewport = {
  themeColor: "#f2f0e9",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://andikasaid.github.io"),
  title: "Andika Said — Full Stack Developer",
  description:
    "Portofolio Andika Said — Full Stack Developer, lulusan D3 Manajemen Informatika Politeknik Astra (ASTRAtech). Membangun sistem web full-stack, backend, Decision Support System, dan infrastruktur jaringan.",
  authors: [{ name: "Andika Said", url: "https://andikasaid.github.io/" }],
  alternates: {
    canonical: "https://andikasaid.github.io/",
  },
  icons: {
    icon: [
      {
        url: FAVICON_SVG_DATA_URI,
        type: "image/svg+xml",
      },
    ],
  },
  openGraph: {
    type: "website",
    siteName: "Andika Said",
    locale: "id_ID",
    url: "https://andikasaid.github.io/",
    title: "Andika Said — Full Stack Developer",
    description:
      "Lulusan D3 Manajemen Informatika Politeknik Astra. Fokus di pengembangan web full-stack, backend, DSS, dan networking MikroTik.",
    images: [
      {
        url: "https://andikasaid.github.io/assets/og-preview.png",
        width: 1200,
        height: 630,
        alt: "Andika Said — Full Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Andika Said — Full Stack Developer",
    description:
      "Full Stack Developer · D3 Manajemen Informatika Politeknik Astra · Web, Backend, DSS & Networking.",
    images: ["https://andikasaid.github.io/assets/og-preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f2f0e9] text-[#0a0a0a]">
        <MotionLenisProvider>{children}</MotionLenisProvider>
      </body>
    </html>
  );
}
