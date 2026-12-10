import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { Icon } from "@/components/brand/Icon";
import { TLink } from "@/components/motion/TLink";
import type { IconName } from "@/components/brand/icons";
import styles from "./Button.module.css";

export type ButtonVariant = "brote" | "profundo" | "naranja" | "amarillo" | "contorno";
export type ButtonSize = "sm" | "md" | "lg";

interface Common {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  /** Texto del botón: verbo claro, en mayúsculas por estilo (no se escribe en mayúsculas). */
  children: string;
  className?: string;
}

type AsButton = Common & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & { href?: undefined };
type AsLink = Common & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & { href: string };

/**
 * Botón píldora, Poppins Bold +200 en mayúsculas (brandbook pág. 28).
 * v3.1: la acción principal va en Amarillo Sol con texto Verde Profundo, sobre cualquier fondo.
 * Secundario: Verde Profundo sobre claro; contorno sobre oscuro o foto.
 * «brote» y «naranja» se conservan por compatibilidad, pero ya no se usan como fondo de botón.
 */
export function Button(props: AsButton | AsLink) {
  const { variant = "amarillo", size = "md", icon, children, className, ...rest } = props;
  const cls = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ");
  const inner = (
    <>
      <span className={styles.label} data-text={children}>
        <span>{children}</span>
      </span>
      {icon && (
        <span className={styles.icon} aria-hidden>
          <Icon name={icon} size={size === "sm" ? 16 : 18} />
        </span>
      )}
    </>
  );
  if ("href" in rest && rest.href) {
    const { href, download, target, ...a } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
    if (href.startsWith("/") && !download && !target) {
      return (
        <TLink href={href} className={cls} {...a}>
          {inner}
        </TLink>
      );
    }
    return (
      <a className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {inner}
      </a>
    );
  }
  return (
    <button className={cls} type="button" {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {inner}
    </button>
  );
}
