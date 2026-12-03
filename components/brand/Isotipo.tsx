import { brandPaths } from "./paths";

/** Isotipo: la casa con el «01» calado. */
export function Isotipo({ className, title, style }: { className?: string; title?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox={brandPaths.isotipo.viewBox}
      className={className}
      style={style}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d={brandPaths.isotipo.paths[0]} />
    </svg>
  );
}

/** Silueta del isotipo como clipPath, para la foto que «vive dentro de la casa». */
export function IsotipoClip({ id }: { id: string }) {
  const [x, y, w, h] = brandPaths.silueta.viewBox.split(" ").map(Number);
  return (
    <svg width="0" height="0" aria-hidden style={{ position: "absolute" }}>
      <defs>
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path d={brandPaths.silueta.paths[0]} transform={`scale(${1 / w} ${1 / h}) translate(${-x} ${-y})`} />
        </clipPath>
      </defs>
    </svg>
  );
}
