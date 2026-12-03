import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Providers } from "./providers";

/** Sitio de marca: scroll suave, transiciones de página, encabezado y pie. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <a href="#contenido" className="skip">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">{children}</main>
      <Footer />
    </Providers>
  );
}
