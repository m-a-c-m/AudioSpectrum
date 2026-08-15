import AudioSpectrum from "@/components/AudioSpectrum";
import { MdGraphicEq } from "react-icons/md";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/audio-spectrum";
const EMBED_URL = process.env.NEXT_PUBLIC_EMBED_URL || "https://miguelacm.es/embed/audio-spectrum";

export const metadata = {
  title: "Visualizador de Espectro de Audio Online Gratis — Barras y Onda",
  description:
    "Visualiza el espectro de frecuencias de un audio o del micrófono en tiempo real, en modo barras o forma de onda, directamente en tu navegador con la Web Audio API.",
  alternates: { canonical: SITE_URL },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Visualizador de Espectro de Audio Online Gratis — Barras y Onda",
  url: SITE_URL,
  description:
    "Visualiza el espectro de frecuencias de un audio o del micrófono en tiempo real, en modo barras o forma de onda, directamente en tu navegador con la Web Audio API.",
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Web",
  inLanguage: "es-ES",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  author: {
    "@type": "Person",
    name: "Miguel Ángel Colorado Marin",
    url: "https://miguelacm.es",
  },
  featureList: [
    "Modo de visualización en barras",
    "Modo de visualización en onda",
    "Análisis de archivo de audio subido",
    "Análisis de micrófono en tiempo real",
    "Renderizado con Web Audio API (AnalyserNode)",
    "Sin registro",
    "Código abierto",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              <MdGraphicEq className="text-base" />
              Herramienta gratuita · Código abierto
            </div>
            <h1 className="mb-3 text-4xl font-bold text-white md:text-5xl">
              Visualizador de Espectro de Audio
            </h1>
            <p className="mb-2 text-lg text-text-muted">
              Visualiza en tiempo real el espectro de frecuencias de un audio o de tu micrófono.
            </p>
            <p className="text-sm text-text-muted/60">
              Hecho por{" "}
              <a
                href="https://miguelacm.es"
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-text font-medium hover:opacity-80 transition-opacity"
              >
                MACM
              </a>{" "}
              · Sin registro · Sin anuncios · 100% en el navegador
            </p>
          </div>

          <div className="glass rounded-2xl border border-border/20 p-6 md:p-8">
            <AudioSpectrum />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                icon: "📊",
                title: "2 modos de visualización",
                desc: "Barras de frecuencia al estilo ecualizador clásico, o forma de onda en tiempo real.",
              },
              {
                icon: "🎤",
                title: "Archivo o micrófono en vivo",
                desc: "Sube un archivo de audio para analizarlo, o activa el micrófono para ver tu voz o instrumento en directo.",
              },
              {
                icon: "⚡",
                title: "Renderizado en tiempo real",
                desc: "Usa AnalyserNode de la Web Audio API nativa, sin librerías externas de visualización.",
              },
            ].map((item) => (
              <div
                key={item.icon}
                className="glass rounded-xl border border-border/15 p-5"
              >
                <span className="mb-3 block text-2xl">{item.icon}</span>
                <h3 className="mb-1 font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-border/20 bg-white/3 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">
              Cómo visualizar el espectro de un audio
            </h2>
            <ol className="space-y-3">
              {[
                { n: 1, text: "Sube un archivo de audio o activa el micrófono." },
                { n: 2, text: "Elige el modo de visualización: barras o forma de onda." },
                { n: 3, text: "Reproduce el audio o habla al micrófono." },
                { n: 4, text: "Observa la visualización actualizándose en tiempo real." },
              ].map((step) => (
                <li key={step.n} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                    {step.n}
                  </span>
                  <p className="text-sm text-text-muted leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 space-y-4">
            <h2 className="text-lg font-semibold text-white">Preguntas frecuentes</h2>
            {[
              {
                q: "¿Funciona con el micrófono en directo?",
                a: "Sí, puedes activar el micrófono y ver la visualización de tu voz, un instrumento o cualquier sonido ambiente en tiempo real, además de poder analizar archivos de audio subidos.",
              },
              {
                q: "¿Qué diferencia hay entre el modo barras y el modo onda?",
                a: "El modo barras muestra la energía en distintas bandas de frecuencia, como un ecualizador clásico. El modo onda muestra la forma de la señal de audio a lo largo del tiempo, como un osciloscopio.",
              },
              {
                q: "¿Es obligatorio subir un archivo?",
                a: "No, puedes usar únicamente el micrófono si lo prefieres, sin necesidad de subir ningún archivo.",
              },
              {
                q: "¿Se graba o se sube a algún sitio el audio del micrófono?",
                a: "No, el análisis ocurre en tiempo real directamente en tu navegador; nada se graba ni se envía a ningún servidor.",
              },
              {
                q: "¿Qué tecnología usa para el análisis?",
                a: "La Web Audio API nativa del navegador, concretamente su nodo AnalyserNode, sin depender de ninguna librería externa de visualización.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="rounded-xl border border-border/20 bg-white/3 p-5"
              >
                <h3 className="mb-2 font-medium text-white">{item.q}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-border/20 bg-white/3 p-6">
            <h2 className="mb-2 font-semibold text-white">
              Integra el visualizador de espectro en tu web
            </h2>
            <p className="mb-4 text-sm text-text-muted">
              Puedes embeber este visualizador en cualquier web con un simple iframe.
            </p>
            <div className="mb-3 rounded-lg bg-black/40 p-3">
              <p className="mb-1 text-xs text-text-muted/60">Iframe (integración directa):</p>
              <code className="text-xs text-green-400 break-all">
                {`<iframe src="${EMBED_URL}" width="100%" height="700" style="border:none;border-radius:12px;" title="Visualizador de Espectro de Audio Online Gratis — Barras y Onda — miguelacm.es" loading="lazy"></iframe>`}
              </code>
            </div>
            <div className="rounded-lg bg-black/40 p-3">
              <p className="mb-1 text-xs text-text-muted/60">
                Enlace con atribución (recomendado para backlink):
              </p>
              <code className="text-xs text-green-400 break-all">
                {`<a href="${SITE_URL}" target="_blank" rel="noopener">Visualizador de espectro de audio gratis por MACM</a>`}
              </code>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
