import { icons, type IconName } from "./icons";

interface IconProps {
  name: IconName;
  size?: number;
  /** Por defecto: 2 a ≤ 16 px, 1.5 a ≥ 32 px, 1.75 en medio. */
  stroke?: number;
  className?: string;
  title?: string;
}

export function Icon({ name, size = 24, stroke, className, title }: IconProps) {
  const sw = stroke ?? (size <= 16 ? 2 : size >= 32 ? 1.5 : 1.75);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      dangerouslySetInnerHTML={{ __html: icons[name].svg }}
    />
  );
}
