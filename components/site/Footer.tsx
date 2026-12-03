"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { TLink } from "@/components/motion/TLink";
import { Title } from "@/components/motion/Title";
import { parts, SITE } from "@/lib/site";
import styles from "./Footer.module.css";

export function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const clip = useTransform(scrollYProgress, [0.15, 0.95], ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"]);

  return (
    <footer className={styles.footer} data-theme="dark">
      <div className="container">
        <div className={styles.top}>
          <Title as="p" size="h2" text={"Casa 01,\ntu nueva [d]irección."} className={styles.claim} />
          <nav className={styles.cols} aria-label="Pie de página">
            <div>
              <p className="eyebrow">Manual</p>
              <ul>
                {parts.map((p) => (
                  <li key={p.href}>
                    <TLink href={p.href}>
                      <span className={styles.n}>{p.n}</span> {p.label}
                    </TLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Descargas</p>
              <ul>
                <li><a href="/kit/casa01-brandbook.pdf" download>Brandbook PDF</a></li>
                <li><a href="/kit/casa01-brandbook-kit-completo.zip" download>Kit completo · ZIP</a></li>
                <li><a href="/tokens/casa01.css" download>Tokens CSS</a></li>
              </ul>
            </div>
          </nav>
        </div>
      </div>
      <div ref={ref} className={styles.mark}>
        <motion.div style={{ clipPath: clip }} className={styles.markInner}>
          <Logo descriptor={false} className={styles.markLogo} />
        </motion.div>
      </div>
      <div className="container">
        <div className={styles.legal}>
          <span>Uso interno y proveedores</span>
          <span>Brandbook v{SITE.brandbookVersion} · Sistema de diseño v{SITE.systemVersion}</span>
          <span>{SITE.updated}</span>
        </div>
      </div>
    </footer>
  );
}
