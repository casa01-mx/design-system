"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { Ruta } from "@/components/motion/Ruta";
import { Title } from "@/components/motion/Title";
import { Chapter } from "@/components/site/Chapter";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import s from "./identidad.module.css";

const D = "M60 560 C40 400 300 470 430 330 S 640 110 840 130";

export function RutaSection() {
  const [bg, setBg] = useState<"dark" | "light">("dark");
  const full = useMotionValue(1);
  return (
    <Chapter id="la-ruta" n="12" label="La ruta" theme="dark">
      <div className={s.ruta}>
        <div>
          <Title as="h2" size="h2" text="Una línea que conecta cada pa[s]o." />
          <Reveal>
            <p className={`muted ${s.rutaText}`}>
              Línea continua de grosor constante. Sobre Verde Profundo va en Verde Brote; sobre fondo claro o foto, en
              Naranja Señal. En carruseles puede salir del formato y seguir en la siguiente diapositiva.
            </p>
          </Reveal>
          <ul className={s.rutaRules}>
            {[
              "Grosor: 1 % del lado corto (≈ 11 px en 1080; 4 px en web).",
              "Nodo: 6 veces el grosor, en contorno, con número o flecha.",
              "Trazo orgánico: curvas suaves y continuas, nunca ángulos rectos.",
              "Máximo cinco nodos, uno por estación.",
            ].map((r, i) => (
              <Reveal as="li" key={r} delay={i * 0.08}>
                {r}
              </Reveal>
            ))}
          </ul>
        </div>
        <div className={s.rutaStage}>
          <Ruta
            d={D}
            viewBox="0 0 900 640"
            stroke={11}
            offset={["start 80%", "end 55%"]}
            className={s.rutaSvg}
            nodes={[{ at: 0, label: "1" }, { at: 0.5, label: "2" }, { at: 1, arrow: true }]}
          />
          <span className={s.note} style={{ left: "13%", top: "84%" }}>
            nace en el botón o en un borde
          </span>
          <span className={s.note} style={{ left: "54%", top: "50%" }}>
            pasa por nodos junto a cada mensaje
          </span>
          <span className={s.note} style={{ left: "62%", top: "8%" }}>
            nodo final, también redondo
          </span>
        </div>
      </div>

      <Reveal className={s.rutaDemoWrap}>
        <div className={s.rutaDemoHead}>
          <p className={s.labTitle}>El color de la ruta depende del fondo</p>
          <Tabs
            label="Fondo de la pieza"
            items={[
              { id: "dark", label: "Sobre Verde Profundo" },
              { id: "light", label: "Sobre Crema" },
            ]}
            value={bg}
            onChange={setBg}
          />
        </div>
        <motion.div className={s.rutaDemo} data-theme={bg} layout>
          <div className={s.rutaDemoText}>
            <p className="eyebrow">La ruta a tu propia</p>
            <p className={s.rutaDemoTitle}>
              vi<span className="g">v</span>ienda
            </p>
            <p className="small">Entrega inmediata · CDMX</p>
            <Button variant={bg === "dark" ? "brote" : "naranja"} size="sm">
              Conoce más
            </Button>
          </div>
          <Ruta
            d="M20 300 C 140 300, 160 140, 320 150 S 520 280, 640 90"
            viewBox="0 0 680 340"
            stroke={8}
            progress={full}
            className={s.rutaDemoSvg}
            nodes={[{ at: 0, label: "1" }, { at: 0.5, label: "2" }, { at: 1, arrow: true }]}
            style={{ color: "var(--ruta)" }}
          />
        </motion.div>
      </Reveal>
    </Chapter>
  );
}

const FOTOS = [
  { src: "/img/fotografia/casa01-foto-completa.jpg", n: "1", title: "Foto completa", text: "El texto va en una zona limpia de la imagen." },
  { src: "/img/fotografia/casa01-contenedor.jpg", n: "2", title: "Contenedor", text: "Radio ≈ 12 % del lado en social; 40 px en web." },
  { src: "/img/fotografia/casa01-silueta-isotipo.jpg", n: "3", title: "Silueta del isotipo", text: "La foto vive dentro de la casa." },
];

function Parallax({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  return (
    <div ref={ref} className={s.photoFrame}>
      <motion.img src={src} alt={alt} loading="lazy" style={{ y, scale: 1.14 }} />
    </div>
  );
}

export function PhotoSection() {
  return (
    <Chapter id="fotografia" n="13" label="Fotografía">
      <div className={s.photoHead}>
        <Title as="h2" size="h1" text={"Vida real, luz\nde mañan[a]."} />
        <Reveal>
          <p className="lead">
            Parejas y familias reales, cálidas, con luz natural, en interiores de la CDMX: desayunar, mudarse, abrir la
            puerta, descansar. Personas en acción, no posando.
          </p>
          <ul className={s.photoDo}>
            <li data-ok>Madera, plantas y textiles</li>
            <li data-ok>Luz natural de mañana</li>
            <li>Fotos de banco con traje</li>
            <li>Llaves en primer plano</li>
          </ul>
        </Reveal>
      </div>
      <div className={s.photos}>
        {FOTOS.map((f, i) => (
          <Reveal as="figure" key={f.n} delay={i * 0.12} className={s.photo}>
            <Parallax src={f.src} alt={`Ejemplo de tratamiento: ${f.title}`} />
            <figcaption>
              <span className={s.photoN}>{f.n}</span>
              <span>
                <strong>{f.title}</strong>
                <span className="small">{f.text}</span>
              </span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </Chapter>
  );
}
