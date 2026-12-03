import { Reveal } from "@/components/motion/Reveal";
import type { Theme } from "@/components/motion/useThemeAt";
import styles from "./Chapter.module.css";

interface ChapterProps {
  id?: string;
  /** Número y nombre del antetítulo: «01 · Por qué existe Casa 01». */
  n?: string;
  label?: string;
  theme?: Theme;
  children: React.ReactNode;
  className?: string;
  /** Sin padding vertical propio (para secciones encadenadas). */
  flush?: boolean;
}

export function Chapter({ id, n, label, theme = "light", children, className, flush }: ChapterProps) {
  return (
    <section
      id={id}
      data-theme={theme}
      className={[styles.chapter, flush && styles.flush, className].filter(Boolean).join(" ")}
    >
      <div className="container">
        {label && (
          <Reveal y={12}>
            <p className={`eyebrow ${styles.eyebrow}`}>
              {n && <span>{n}</span>}
              {n && <span aria-hidden className={styles.dot} />}
              {label}
            </p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
