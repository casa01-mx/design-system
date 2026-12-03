import { Icon } from "@/components/brand/Icon";
import styles from "./Node.module.css";

interface NodeProps {
  /** Número de la estación. Si no hay, se dibuja una flecha (nodo final). */
  n?: string | number;
  size?: "sm" | "md" | "lg";
  filled?: boolean;
  className?: string;
}

/** Nodo de la ruta: redondo, en contorno, con número o flecha. Toma el color de --ruta. */
export function Node({ n, size = "md", filled, className }: NodeProps) {
  return (
    <span
      className={[styles.node, styles[size], filled && styles.filled, className].filter(Boolean).join(" ")}
      aria-hidden
    >
      {n ?? <Icon name="flecha-derecha" size={size === "lg" ? 22 : 16} stroke={2.5} />}
    </span>
  );
}
