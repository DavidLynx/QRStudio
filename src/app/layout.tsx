import type { Metadata } from "next";
import "./globals.css";

// Replace this URL when QR Studio has its final production domain.
const siteUrl = "https://qrstudio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "QR Studio — Generador QR estático gratis",
  description:
    "Cree códigos QR estáticos reales, personalizados y descargables. Sin tracking, sin redirecciones ocultas y sin enlaces intermedios.",
  keywords: [
    "generador QR gratis",
    "código QR estático",
    "crear QR gratis",
    "QR sin tracking",
    "QR sin redirecciones",
    "QR personalizado",
    "static QR generator",
    "free QR code generator",
    "custom QR code",
    "QR Studio",
    "DavidLynx",
  ],
  authors: [{ name: "DavidLynx" }],
  creator: "DavidLynx",
  publisher: "DavidLynx",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icons/favicon.ico",
    shortcut: "/icons/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
  },
  openGraph: {
    title: "QR Studio — Generador QR estático gratis",
    description:
      "Cree códigos QR estáticos reales, personalizados y descargables. Sin redirecciones ocultas, sin tracking y sin enlaces intermedios.",
    url: siteUrl,
    siteName: "QR Studio",
    locale: "es_CO",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "QR Studio — Generador QR estático gratis",
    description:
      "Cree códigos QR estáticos reales, personalizados y descargables. 100% gratis, sin redirecciones ocultas ni tracking.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
