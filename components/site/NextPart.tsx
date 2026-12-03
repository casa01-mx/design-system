import { Icon } from "@/components/brand/Icon";
import { TLink } from "@/components/motion/TLink";
import { parts } from "@/lib/site";
import styles from "./NextPart.module.css";

/** Cierre de cada parte: siguiente estación de la ruta. */
export function NextPart({ index }: { index: number }) {
  const p = parts[index];
  if (!p) return null;
  return (
    <section data-theme="light" className={styles.wrap}>
      <TLink href={p.href} className={`container ${styles.link}`}>
        <span className="eyebrow">Siguiente estación · Parte {p.n}</span>
        <span className={styles.row}>
          <span className={styles.title}>
            {p.title.split(/(\[.+?\])/).map((t, i) =>
              t.startsWith("[") ? (
                <span key={i} className="g">
                  {t.slice(1, -1)}
                </span>
              ) : (
                t
              ),
            )}
          </span>
          <span className={styles.arrow} aria-hidden>
            <Icon name="flecha-derecha" size={32} stroke={2.25} />
          </span>
        </span>
        <span className={styles.summary}>{p.summary}</span>
      </TLink>
    </section>
  );
}
