import { brandPaths } from "./paths";

interface LogoProps {
  /** Con el descriptor «TU NUEVA DIRECCIÓN» (por defecto) o sin él. */
  descriptor?: boolean;
  className?: string;
  title?: string;
  /** Color del descriptor si es distinto del logotipo (aplicaciones de acento). */
  descriptorColor?: string;
  style?: React.CSSProperties;
}

/** Logo oficial, dibujado inline con currentColor. */
export function Logo({ descriptor = true, className, title = "Casa 01", descriptorColor, style }: LogoProps) {
  const src = descriptor ? brandPaths.logo : brandPaths.logoSolo;
  return (
    <svg viewBox={src.viewBox} className={className} style={style} role="img" aria-label={title} fill="currentColor">
      <path d={src.paths[0]} />
      {descriptor && <path d={src.paths[1]} fill={descriptorColor ?? "currentColor"} />}
    </svg>
  );
}
