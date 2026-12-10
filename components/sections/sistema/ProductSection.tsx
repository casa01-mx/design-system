"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Arc } from "@/components/brand/Arc";
import { Icon } from "@/components/brand/Icon";
import { Logo } from "@/components/brand/Logo";
import { Reveal } from "@/components/motion/Reveal";
import { Title } from "@/components/motion/Title";
import { ESTACIONES } from "@/components/sections/home/EnRuta";
import { Chapter } from "@/components/site/Chapter";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Choice";
import { Field, Select } from "@/components/ui/Field";
import { Pill } from "@/components/ui/Pill";
import { Slider } from "@/components/ui/Slider";
import { Stepper } from "@/components/ui/Stepper";
import { Tabs } from "@/components/ui/Tabs";
import { Notice } from "@/components/ui/Toast";
import { EASE_OUT } from "@/lib/ease";
import { DATOS, evaluar, formatMXN, type Camino } from "@/lib/simulador";
import { Origin } from "./TokensSection";
import s from "./sistema.module.css";

const num = (v: string) => Number(v.replace(/\D/g, "")) || 0;

function Simulador() {
  const [camino, setCamino] = useState<Camino>("renta");
  const [precio, setPrecio] = useState(4_800_000);
  const [ing1, setIng1] = useState("38,000");
  const [dos, setDos] = useState(true);
  const [ing2, setIng2] = useState("22,000");
  const [alcaldia, setAlcaldia] = useState("Coyoacán");

  const r = useMemo(
    () => evaluar({ camino, precio, ingresos: dos ? [num(ing1), num(ing2)] : [num(ing1)] }),
    [camino, precio, ing1, ing2, dos],
  );
  const fmt = (setter: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const n = num(e.target.value);
    setter(n ? n.toLocaleString("en-US") : "");
  };

  return (
    <div className={s.sim} data-theme="light">
      <div className={s.simHead}>
        <p className={s.simTitle}>Simula tu caso</p>
        <Pill variant="suave" size="sm" icon="reloj">
          2 minutos
        </Pill>
      </div>
      <Tabs
        label="¿Ya tienes enganche?"
        items={[
          { id: "renta", label: "Aún no tengo enganche" },
          { id: "financiamiento", label: "Ya tengo el 10 %" },
        ]}
        value={camino}
        onChange={setCamino}
        className={s.simTabs}
      />
      <Slider
        label="Precio de la vivienda"
        value={precio}
        min={DATOS.precio.min}
        max={DATOS.precio.max}
        step={50_000}
        onChange={setPrecio}
        format={(v) => `$${(v / 1_000_000).toFixed(2)}M`}
      />
      <div className={s.simRow}>
        <Field label="Tu ingreso mensual" prefix="$" inputMode="numeric" value={ing1} onChange={fmt(setIng1)} />
        {dos && <Field label="Segundo participante" prefix="$" inputMode="numeric" value={ing2} onChange={fmt(setIng2)} />}
      </div>
      <Checkbox label="Sumar un segundo participante" checked={dos} onChange={(e) => setDos(e.target.checked)} />
      <Select label="Alcaldía" options={DATOS.alcaldias} value={alcaldia} onChange={(e) => setAlcaldia(e.target.value)} />

      <div className={s.simResult}>
        <div>
          <p className="eyebrow">Para entrar</p>
          <AnimatePresence mode="wait">
            <motion.p
              key={r.paraEntrar}
              className={s.simFigure}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
            >
              {r.paraEntrar}
            </motion.p>
          </AnimatePresence>
          <p className="small">{r.detalle}</p>
        </div>
        {r.cumple ? (
          <Notice
            tone="success"
            title="Tu ingreso está dentro del rango"
            message={`Suman ${formatMXN(r.total)} al mes. Evaluamos tu caso y te decimos qué camino te conviene en ${alcaldia}.`}
          />
        ) : (
          <Notice
            tone="warning"
            title="Todavía no llegas al ingreso mínimo"
            message={`Pedimos desde ${formatMXN(DATOS.ingresoMinimo)} MXN mensuales; hoy suman ${formatMXN(r.total)}. Puedes sumar a un segundo participante.`}
          />
        )}
        <Button variant="amarillo" icon="flecha-derecha" disabled={!r.cumple}>
          Quiero que evalúen mi caso
        </Button>
      </div>
      <p className={s.simLegal}>{DATOS.notaLegal}</p>
    </div>
  );
}

export function ProductSection() {
  return (
    <Chapter id="en-producto" n="S7" label="En producto">
      <div className={s.intro}>
        <Title as="h2" size="h2" text="Así se ve cuando lle[g]a a producto." />
        <Reveal>
          <p className="lead muted">
            Una landing de casa01.mx armada solo con tokens y componentes del sistema. El simulador funciona con los datos
            vigentes del brandbook; no calcula rentas ni tasas porque cada caso se evalúa.
          </p>
          <div className={s.iconTools}>
            <Origin o="propuesta" />
          </div>
        </Reveal>
      </div>

      <Reveal className={s.browser}>
        <div className={s.browserBar} aria-hidden>
          <span />
          <span />
          <span />
          <p>casa01.mx</p>
        </div>
        <div className={s.landing} data-theme="dark">
          <Arc className={s.landingArc} />
          <div className={s.landingNav}>
            <Logo descriptor={false} className={s.landingLogo} />
            <div className={s.landingLinks}>
              <span>Cómo funciona</span>
              <span>Viviendas</span>
              <span>Preguntas</span>
            </div>
            <Button variant="amarillo" size="sm">
              Aplica ahora
            </Button>
          </div>
          <div className={s.landingBody}>
            <div className={s.landingCopy}>
              <Pill variant="brote" size="sm">
                Entrega inmediata · CDMX
              </Pill>
              <p className={s.landingTitle}>
                Vive hoy en
                <br />
                tu ho<span className="g">g</span>ar.
              </p>
              <p className={s.landingLead}>
                Te mudas desde el primer día y cada mes construyes patrimonio e historial, hasta tu hipoteca con banco o
                Infonavit.
              </p>
              <ul className={s.landingList}>
                <li>
                  <Icon name="anticipo" size={20} /> Entras con un anticipo de 2 rentas
                </li>
                <li>
                  <Icon name="historial" size={20} /> Tus pagos construyen tu historial
                </li>
                <li>
                  <Icon name="ubicacion" size={20} /> 5 alcaldías consolidadas
                </li>
              </ul>
            </div>
            <Simulador />
          </div>
        </div>

        <div className={s.dash} data-theme="white">
          <div className={s.dashHead}>
            <div>
              <p className="eyebrow">Mi ruta · mes 14 de 36</p>
              <p className={s.dashTitle}>
                Vas en la estación 3: <span className={s.dashAccent}>construyes</span>.
              </p>
            </div>
            <Button variant="contorno" size="sm" icon="whatsapp">
              Escríbenos por WhatsApp
            </Button>
          </div>
          <Stepper steps={ESTACIONES.map((e) => e.title)} current={2} label="Mi ruta Casa 01" />
          <div className={s.dashCards}>
            <div className={s.dashCard}>
              <Icon name="patrimonio" size={24} />
              <p className="small">Abonos aplicados al precio</p>
              <p className={s.dashValue}>14 de 36</p>
            </div>
            <div className={s.dashCard}>
              <Icon name="historial" size={24} />
              <p className="small">Pagos puntuales reportados a buró</p>
              <p className={s.dashValue}>14 / 14</p>
            </div>
            <div className={s.dashCard}>
              <Icon name="calendario" size={24} />
              <p className="small">Próximo pago</p>
              <p className={s.dashValue}>5 de enero</p>
            </div>
          </div>
        </div>
      </Reveal>
      <p className="small">Cifras del tablero ilustrativas para mostrar los componentes.</p>
    </Chapter>
  );
}
