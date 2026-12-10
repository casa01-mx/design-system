import { Title } from "@/components/motion/Title";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section data-theme="dark" style={{ minHeight: "100svh", display: "grid", alignContent: "center", padding: "160px 0 96px" }}>
      <div className="container" style={{ display: "grid", gap: 32, justifyItems: "start" }}>
        <p className="eyebrow">Error 404</p>
        <Title as="h1" size="display" text="Fuera de la r[u]ta." />
        <p className="lead muted" style={{ maxWidth: "40ch" }}>
          Esta página no existe o cambió de dirección. Vuelve al inicio y retoma el camino.
        </p>
        <Button href="/" variant="amarillo" icon="flecha-derecha">
          Volver al inicio
        </Button>
      </div>
    </section>
  );
}
