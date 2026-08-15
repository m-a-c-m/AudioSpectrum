import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/audio-spectrum";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Visualizador de Espectro de Audio Online Gratis — Barras y Onda",
    template: "%s | Audio Spectrum",
  },
  description:
    "Visualiza el espectro de frecuencias de un audio o del micrófono en tiempo real, en modo barras o forma de onda, directamente en tu navegador con la Web Audio API.",
  keywords: [
    "visualizador de espectro audio online",
    "audio spectrum visualizer online",
    "analizador de frecuencias audio",
    "visualizador de audio microfono",
    "ecualizador visual online gratis",
  ],
  authors: [{ name: "Miguel Ángel Colorado Marin", url: "https://miguelacm.es" }],
  creator: "Miguel Ángel Colorado Marin",
  openGraph: {
    title: "Visualizador de Espectro de Audio Online Gratis — Barras y Onda",
    description:
      "Visualizador de espectro de audio en tiempo real, con archivo o micrófono. Por MACM.",
    url: SITE_URL,
    siteName: "Audio Spectrum — MACM",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Visualizador de Espectro de Audio Online Gratis — Barras y Onda",
    description: "Visualizador de espectro de audio en tiempo real: barras y onda. Por MACM · miguelacm.es",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="author" href="https://miguelacm.es" />
        <meta name="author" content="Miguel Ángel Colorado Marin" />
        <meta name="copyright" content="Miguel Ángel Colorado Marin — miguelacm.es" />
      </head>
      <body className="antialiased">
        {children}
        <footer className="pb-8 text-center text-xs text-text-muted/40">
          ⚡ por{" "}
          <a
            href="https://miguelacm.es"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            MACM · miguelacm.es
          </a>
          {" · "}
          <a
            href="https://github.com/m-a-c-m/AudioSpectrum"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            Código abierto
          </a>
        </footer>
      </body>
    </html>
  );
}
