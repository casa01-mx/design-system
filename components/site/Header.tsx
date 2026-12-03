"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/brand/Icon";
import { TLink } from "@/components/motion/TLink";
import { useThemeAt } from "@/components/motion/useThemeAt";
import { EASE_OUT, EASE_RUTA } from "@/lib/ease";
import { parts } from "@/lib/site";
import styles from "./Header.module.css";

export function Header() {
  const pathname = usePathname();
  const theme = useThemeAt(38);
  const lenis = useLenis();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > 240 && y > prev + 2);
    if (y < prev - 2) setHidden(false);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  const isActive = (href: string) => pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <>
      <motion.header
        className={styles.header}
        data-header-theme={open ? "dark" : theme}
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
      >
        <div className={styles.inner}>
          <TLink href="/" className={styles.brand} aria-label="Casa 01 · Inicio">
            <Logo descriptor={false} className={styles.logo} />
          </TLink>

          <nav className={styles.nav} aria-label="Partes del manual">
            {parts.map((p) => (
              <TLink
                key={p.href}
                href={p.href}
                className={styles.link}
                data-active={isActive(p.href) || undefined}
                aria-current={isActive(p.href) ? "page" : undefined}
              >
                <span className={styles.num}>{p.n}</span>
                {p.label}
              </TLink>
            ))}
          </nav>

          <div className={styles.end}>
            <a className={styles.cta} href="/kit/casa01-brandbook-kit-completo.zip" download>
              <Icon name="descarga" size={16} />
              Kit completo
            </a>
            <button
              className={styles.menuBtn}
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-movil"
            >
              <span>{open ? "Cerrar" : "Menú"}</span>
              <Icon name={open ? "cerrar" : "menu"} size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            className={styles.sheet}
            data-theme="dark"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: EASE_RUTA }}
          >
            <nav aria-label="Menú">
              <ol className={styles.sheetList}>
                <li>
                  <TLink href="/" className={styles.sheetLink}>
                    <span className={styles.sheetNum}>0</span>
                    Inicio
                  </TLink>
                </li>
                {parts.map((p, i) => (
                  <motion.li
                    key={p.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.25 + i * 0.07 }}
                  >
                    <TLink href={p.href} className={styles.sheetLink} data-active={isActive(p.href) || undefined}>
                      <span className={styles.sheetNum}>{p.n}</span>
                      {p.label}
                    </TLink>
                  </motion.li>
                ))}
              </ol>
            </nav>
            <a className={styles.sheetCta} href="/kit/casa01-brandbook-kit-completo.zip" download>
              <Icon name="descarga" size={18} /> Descargar kit completo
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
