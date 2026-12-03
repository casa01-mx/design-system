import { brandPaths } from "./paths";

/** Arco: recurso base de la marca (fondo de portadas y aperturas). */
export function Arc({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox={brandPaths.arco.viewBox} className={className} style={style} fill="currentColor" aria-hidden>
      <path d={brandPaths.arco.paths[0]} />
    </svg>
  );
}
