import { Node } from "./Node";
import styles from "./Card.module.css";

interface CardProps {
  n?: string | number;
  title?: string;
  children?: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}

/** Tarjeta: fondo plano, radio 24 px, sin sombras (brandbook pág. 28). */
export function Card({ n, title, children, className, as: Tag = "div" }: CardProps) {
  return (
    <Tag className={[styles.card, className].filter(Boolean).join(" ")}>
      {n !== undefined && <Node n={n} size="sm" className={styles.node} />}
      {title && <h3 className={styles.title}>{title}</h3>}
      {children && <div className={styles.body}>{children}</div>}
    </Tag>
  );
}
