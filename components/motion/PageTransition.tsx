"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { Isotipo } from "@/components/brand/Isotipo";
import { Logo } from "@/components/brand/Logo";
import styles from "./PageTransition.module.css";

/**
 * Transición entre páginas: un panel Verde Profundo con el isotipo sube y cubre
 * la pantalla, se navega, y el panel sale por arriba. `ready` avisa al contenido
 * cuándo puede empezar a animarse (al retirarse el panel).
 *
 * Fases: intro (primera carga) → idle → cover → reveal → idle
 */
type Phase = "intro" | "idle" | "cover" | "reveal";

interface TransitionValue {
  ready: boolean;
  navigate: (href: string) => void;
}

const TransitionContext = createContext<TransitionValue | null>(null);

/** Fuera del sitio de marca (apps, 404) no hay proveedor: todo está listo y los enlaces navegan normal. */
export const useTransition = (): TransitionValue & { active: boolean } => {
  const ctx = useContext(TransitionContext);
  return ctx ? { ...ctx, active: true } : { ready: true, navigate: () => {}, active: false };
};

const EASE_RUTA = [0.65, 0, 0.35, 1] as const;
const COVER_MS = 0.75;

function samePath(a: string, b: string) {
  const norm = (s: string) => s.split("#")[0].replace(/\/+$/, "") || "/";
  return norm(a) === norm(b);
}

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("intro");
  const pending = useRef<string | null>(null);

  // Primera carga: intro corta con el logo, una vez por sesión.
  useEffect(() => {
    const seen = sessionStorage.getItem("c01-intro");
    if (reduce || seen) {
      setPhase("idle");
      return;
    }
    sessionStorage.setItem("c01-intro", "1");
    const t = setTimeout(() => setPhase("reveal"), 1700);
    return () => clearTimeout(t);
  }, [reduce]);

  const navigate = useCallback(
    (href: string) => {
      const [path, hash] = href.split("#");
      if (samePath(path || pathname, pathname)) {
        if (hash) lenis?.scrollTo(`#${hash}`, { offset: -96 });
        else lenis?.scrollTo(0);
        return;
      }
      if (reduce || phase !== "idle") {
        router.push(href);
        return;
      }
      pending.current = href;
      setPhase("cover");
    },
    [lenis, pathname, phase, reduce, router],
  );

  // Al cambiar de ruta bajo el panel: volver arriba y revelar.
  const prevPath = useRef(pathname);
  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    if (phase === "cover") {
      const t = setTimeout(() => setPhase("reveal"), 120);
      return () => clearTimeout(t);
    }
  }, [pathname, lenis, phase]);

  // Mientras el panel cubre, Lenis se detiene para que no haya scroll residual.
  useEffect(() => {
    if (!lenis) return;
    if (phase === "cover" || phase === "intro") lenis.stop();
    else lenis.start();
  }, [phase, lenis]);

  const onCovered = () => {
    if (phase === "cover" && pending.current) {
      router.push(pending.current);
      pending.current = null;
    }
  };

  const ready = phase === "idle" || phase === "reveal";
  const showPanel = phase !== "idle";

  return (
    <TransitionContext.Provider value={{ ready, navigate }}>
      {children}
      <AnimatePresence onExitComplete={() => setPhase("idle")}>
        {showPanel && phase !== "reveal" && (
          <motion.div
            key="panel"
            className={styles.panel}
            data-theme="dark"
            data-transition-panel
            initial={phase === "intro" ? { clipPath: "inset(0% 0% 0% 0%)" } : { clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: reduce ? 0 : COVER_MS, ease: EASE_RUTA }}
            onAnimationComplete={onCovered}
            aria-hidden
          >
            {phase === "intro" ? (
              <div className={styles.intro}>
                <motion.div
                  initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  transition={{ duration: 1.1, ease: EASE_RUTA, delay: 0.15 }}
                >
                  <Logo descriptor={false} className={styles.introLogo} />
                </motion.div>
                <motion.p
                  className={styles.introTag}
                  initial={{ opacity: 0, letterSpacing: "0.7em" }}
                  animate={{ opacity: 1, letterSpacing: "0.45em" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.85 }}
                >
                  Tu nueva dirección
                </motion.p>
              </div>
            ) : (
              <motion.div
                initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 1.1, opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1], delay: 0.2 }}
              >
                <Isotipo className={styles.iso} />
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}
