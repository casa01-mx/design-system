"use client";

import { useEffect, useState } from "react";

export type Theme = "light" | "dark" | "white";

/**
 * Tema de la sección que está bajo una línea horizontal de la ventana.
 * `at`: píxeles desde arriba, o "center".
 */
export function useThemeAt(at: number | "center"): Theme {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const y = at === "center" ? window.innerHeight / 2 : at;
      const els = document.querySelectorAll<HTMLElement>("main [data-theme], footer[data-theme]");
      let found: Theme | null = null;
      // El último que coincide es el más interno (orden del documento).
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) found = el.dataset.theme as Theme;
      });
      if (found) setTheme(found);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const t = setInterval(check, 600); // por si cambia el DOM sin scroll (navegación)
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clearInterval(t);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [at]);
  return theme;
}
