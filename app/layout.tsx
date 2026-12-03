import type { Metadata, Viewport } from "next";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SITE } from "@/lib/site";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: SITE.title, template: "%s · Casa 01" },
  description:
    "Manual de marca y sistema de diseño de Casa 01: estrategia, identidad visual, componentes, tokens y recursos.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#0E4C4B",
  width: "device-width",
  initialScale: 1,
};

const PRELOAD = ["George-SemiboldItalic", "Gatyhare-Bold", "Poppins-400", "Poppins-600"];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX">
      <head>
        {PRELOAD.map((f) => (
          <link key={f} rel="preload" href={`/fonts/${f}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
        <noscript>
          <style>{`[data-transition-panel]{display:none!important}[data-anim]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a href="#contenido" className="skip">
          Saltar al contenido
        </a>
        <Providers>
          <Header />
          <main id="contenido">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
