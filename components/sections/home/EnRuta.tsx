"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Ruta } from "@/components/motion/Ruta";
import { EASE_OUT } from "@/lib/ease";
import styles from "./EnRuta.module.css";

export const ESTACIONES = [
  { n: "01", title: "Te mudas", text: "Eliges tu vivienda y entras a vivir desde el día uno." },
  { n: "02", title: "Pagas puntual", text: "Cada pago a tiempo se reporta a buró y construye tu historial." },
  { n: "03", title: "Construyes", text: "Tus abonos se aplican al precio: mes a mes, tu patrimonio crece." },
  { n: "04", title: "Llegas al banco", text: "Con historial y patrimonio, vas por tu hipoteca con banco o Infonavit, sujeto a elegibilidad." },
  { n: "05", title: "Es tuya", text: "La vivienda se escritura a tu nombre. Llegaste a tu nueva dirección." },
];

const D = "M80 430 C 220 450, 270 250, 430 250 S 650 420, 800 360 S 990 130, 1160 170 S 1400 320, 1500 160";
const AT = [0, 0.24, 0.5, 0.75, 1];

/** «En ruta»: sección fija donde la ruta recorre las cinco estaciones con el scroll. */
export function EnRuta({ id }: { id?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    let idx = 0;
    AT.forEach((a, i) => {
      if (v >= a - 0.02) idx = i;
    });
    setActive(idx);
  });

  const st = ESTACIONES[active];

  return (
    <section ref={ref} id={id} className={styles.section} data-theme="dark" aria-labelledby="en-ruta-title">
      <div className={styles.sticky}>
        <div className={`container ${styles.head}`}>
          <p className="eyebrow">05 · Concepto creativo</p>
          <h2 id="en-ruta-title" className={styles.title}>
            En <span className="g">r</span>uta
          </h2>
          <p className={styles.lead}>
            Comprar vivienda en México es un trámite sin mapa. Casa 01 convierte el camino a la propiedad en una ruta con
            estaciones claras: siempre sabes en qué punto vas y cuánto te falta.
          </p>
        </div>

        <div className={styles.routeWrap}>
          <Ruta
            d={D}
            viewBox="0 0 1600 560"
            stroke={9}
            progress={scrollYProgress}
            className={styles.route}
            nodes={ESTACIONES.map((e, i) => ({
              at: AT[i],
              label: i === 4 ? undefined : String(i + 1),
              arrow: i === 4,
              caption: e.title,
            }))}
          />
        </div>

        <div className={`container ${styles.station}`} aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={st.n}
              className={styles.stationInner}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
            >
              <span className={styles.stationN}>{st.n}</span>
              <div>
                <p className={styles.stationTitle}>{st.title}</p>
                <p className={styles.stationText}>{st.text}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
