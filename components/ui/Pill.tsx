import { Icon } from "@/components/brand/Icon";
import type { IconName } from "@/components/brand/icons";
import styles from "./Pill.module.css";

export type PillVariant = "brote" | "naranja" | "amarillo" | "profundo" | "contorno" | "suave";

interface PillProps {
  variant?: PillVariant;
  size?: "sm" | "md";
  icon?: IconName;
  children: React.ReactNode;
  className?: string;
}

/** Etiqueta / píldora: Poppins Medium (brandbook pág. 28). Marca un camino, un dato o un estado. */
export function Pill({ variant = "contorno", size = "md", icon, children, className }: PillProps) {
  return (
    <span className={[styles.pill, styles[variant], styles[size], className].filter(Boolean).join(" ")}>
      {icon && <Icon name={icon} size={size === "sm" ? 14 : 16} />}
      {children}
    </span>
  );
}
