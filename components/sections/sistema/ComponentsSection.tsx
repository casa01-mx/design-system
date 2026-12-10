"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Title } from "@/components/motion/Title";
import { Chapter } from "@/components/site/Chapter";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checkbox, Radio, Toggle } from "@/components/ui/Choice";
import { Field, Select } from "@/components/ui/Field";
import { Modal } from "@/components/ui/Modal";
import { Node } from "@/components/ui/Node";
import { Pill } from "@/components/ui/Pill";
import { Slider } from "@/components/ui/Slider";
import { Stepper } from "@/components/ui/Stepper";
import { Tabs } from "@/components/ui/Tabs";
import { Notice, ToastStack, type ToastItem, type Tone } from "@/components/ui/Toast";
import { DATOS, formatMXN } from "@/lib/simulador";
import { ESTACIONES } from "@/components/sections/home/EnRuta";
import { Origin } from "./TokensSection";
import s from "./sistema.module.css";

function Spec({
  name,
  origin,
  rules,
  children,
  theme = "light",
  wide,
}: {
  name: string;
  origin: "brandbook" | "propuesta";
  rules: string[];
  children: React.ReactNode;
  theme?: "light" | "dark";
  wide?: boolean;
}) {
  return (
    <Reveal className={`${s.spec} ${wide ? s.specWide : ""}`}>
      <div className={s.specInfo}>
        <div className={s.blockHead}>
          <h3 className={s.blockTitle}>{name}</h3>
          <Origin o={origin} />
        </div>
        <ul className={s.specRules}>
          {rules.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>
      <div className={s.specDemo} data-theme={theme}>
        {children}
      </div>
    </Reveal>
  );
}

const FAQ = [
  {
    title: "¿Necesito enganche para entrar?",
    content: "No necesariamente. Con renta con opción a compra entras con un anticipo equivalente a 2 rentas. Si ya tienes el 10 %, puedes ir por financiamiento.",
  },
  {
    title: "¿En qué alcaldías están las viviendas?",
    content: `En cinco alcaldías consolidadas de la CDMX: ${DATOS.alcaldias.slice(0, 4).join(", ")} y ${DATOS.alcaldias[4]}.`,
  },
  {
    title: "¿Qué pasa con lo que pago cada mes?",
    content: "En renta con opción a compra, cada mes pagas renta, prima de opción y un abono que se aplica al precio. Tus pagos se reportan a buró y construyen tu historial.",
  },
];

export function ComponentsSection() {
  const [step, setStep] = useState(1);
  const [tab, setTab] = useState<"renta" | "financiamiento">("renta");
  const [price, setPrice] = useState(5_000_000);
  const [modal, setModal] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [income, setIncome] = useState("42000");

  const pushToast = (tone: Tone) => {
    const msgs: Record<Tone, [string, string]> = {
      success: ["Documentos recibidos", "Evaluamos tu caso y te escribimos en menos de 24 horas hábiles."],
      warning: ["Te falta un comprobante", "Sube tu comprobante de ingresos del último mes."],
      error: ["No pudimos subir el archivo", "Intenta de nuevo con un PDF o JPG de hasta 10 MB."],
      info: ["Te escribimos por WhatsApp", "Ahí resolvemos tus dudas y te avisamos cada paso hasta tu hipoteca."],
    };
    const id = Date.now();
    setToasts((t) => [...t.slice(-2), { id, tone, title: msgs[tone][0], message: msgs[tone][1] }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 5000);
  };

  const incomeN = Number(income.replace(/\D/g, ""));
  const incomeError = income && incomeN < DATOS.ingresoMinimo ? `Desde ${formatMXN(DATOS.ingresoMinimo)} MXN mensuales, de una persona o sumados entre hasta 2 participantes.` : undefined;

  return (
    <Chapter id="componentes" n="S3" label="Componentes">
      <div className={s.intro}>
        <Title as="h2" size="h2" text="Piezas que se [a]rman solas." />
        <Reveal>
          <p className="lead muted">
            Componentes vivos: los mismos que usa este sitio. Prueba sus estados; el código está en{" "}
            <code className={s.var}>components/ui</code>.
          </p>
        </Reveal>
      </div>

      <div className={s.specs}>
        <Spec
          name="Botón"
          origin="brandbook"
          rules={[
            "Píldora, Poppins Bold +200 en mayúsculas (+130 en pantallas de menos de 400 px).",
            "Acción principal en Amarillo Sol con texto Verde Profundo, sobre cualquier fondo (v3.1).",
            "Secundario: Verde Profundo sobre claro; blanco o contorno sobre foto u oscuro; o enlace subrayado.",
            "Verbo claro: «Aplica ahora», «Simula tu cuota». Uno principal por vista.",
          ]}
          wide
        >
          <div className={s.row}>
            <Button variant="amarillo" size="lg" icon="flecha-derecha">Aplica ahora</Button>
            <Button variant="profundo" icon="simulador">Simula tu cuota</Button>
            <Button variant="contorno" icon="flecha-derecha">Ver requisitos</Button>
          </div>
          <div className={s.row}>
            <Button variant="amarillo" size="sm">Pequeño</Button>
            <Button variant="amarillo">Mediano</Button>
            <Button variant="amarillo" size="lg">Grande</Button>
            <Button variant="amarillo" disabled>Deshabilitado</Button>
          </div>
        </Spec>

        <Spec name="Botón sobre oscuro" origin="propuesta" rules={["Sobre Verde Profundo, la acción también va en Amarillo Sol (6.4:1).", "El secundario va en contorno."]} theme="dark">
          <div className={s.row}>
            <Button variant="amarillo" icon="flecha-derecha">Aplica ahora</Button>
            <Button variant="contorno">Escríbenos</Button>
          </div>
        </Spec>

        <Spec
          name="Etiqueta"
          origin="brandbook"
          rules={[
            "Poppins Medium. Marca un camino, un dato o un estado. Máximo dos por bloque.",
            "Chip de valor (v3.1): Naranja Señal de interacción con texto blanco, SemiBold (4.9:1).",
            "Sobre Verde Profundo, lo que se resalta va en Amarillo Sol.",
          ]}
        >
          <div className={s.row}>
            <Pill variant="naranja">Dos caminos,</Pill>
            <Pill variant="brote">Si ya tienes el 10 %</Pill>
            <Pill variant="contorno" icon="ubicacion">Entrega inmediata</Pill>
            <Pill variant="amarillo" size="sm">Nuevo</Pill>
            <Pill variant="suave" size="sm" icon="reloj">24 h hábiles</Pill>
          </div>
        </Spec>

        <Spec name="Tarjeta y nodo" origin="brandbook" rules={["Fondo plano, radio 24 px, sin sombras.", "El nodo va en contorno, con número o flecha."]}>
          <div className={s.cardDemo}>
            <Card n={1} title="Te mudas">
              <p>Eliges tu vivienda y entras a vivir desde el día uno.</p>
            </Card>
            <div className={s.nodes}>
              <Node n={1} size="sm" />
              <Node n={2} />
              <Node n={3} size="lg" />
              <Node size="lg" />
              <Node n={5} size="lg" filled />
            </div>
          </div>
        </Spec>

        <Spec
          name="Ruta por estaciones"
          origin="propuesta"
          rules={["Máximo cinco estaciones.", "Lo cumplido va con check y tramo de color; la estación actual, rellena.", "Siempre con texto: «estás aquí»."]}
          wide
        >
          <Stepper steps={ESTACIONES.map((e) => e.title)} current={step} label="Tu ruta Casa 01" />
          <div className={s.row}>
            <Button variant="contorno" size="sm" onClick={() => setStep((v) => Math.max(0, v - 1))} disabled={step === 0}>
              Anterior
            </Button>
            <Button variant="profundo" size="sm" onClick={() => setStep((v) => Math.min(4, v + 1))} disabled={step === 4}>
              Siguiente estación
            </Button>
          </div>
        </Spec>

        <Spec
          name="Campos"
          origin="propuesta"
          rules={["Etiqueta siempre visible, nunca solo placeholder.", "Radio 16 px; foco con anillo Naranja Señal.", "El error explica cómo resolverlo."]}
        >
          <div className={s.form}>
            <Field label="Nombre completo" placeholder="Como aparece en tu INE" autoComplete="name" />
            <Field
              label="Ingreso mensual comprobable"
              prefix="$"
              suffix="MXN"
              inputMode="numeric"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              error={incomeError}
              hint="Puedes sumar el ingreso de un segundo participante."
            />
            <Select label="Alcaldía donde quieres vivir" options={DATOS.alcaldias} defaultValue="" placeholder="Elige una alcaldía" />
          </div>
        </Spec>

        <Spec name="Selección" origin="propuesta" rules={["Casilla para varias opciones; opción única para una.", "El interruptor aplica al instante, sin botón de guardar."]}>
          <div className={s.form}>
            <Radio name="camino" label="Renta con opción a compra" description="Si todavía no tienes enganche." defaultChecked />
            <Radio name="camino" label="Financiamiento" description="Si ya tienes el 10 %." />
            <Checkbox label="Sumar un segundo participante" description="Pareja o familiar con ingresos comprobables." />
            <Toggle label="Avisos por WhatsApp" defaultChecked />
          </div>
        </Spec>

        <Spec name="Tabs y slider" origin="propuesta" rules={["Tabs para alternar vistas del mismo contenido.", "El slider es la ruta: riel de 4 px y nodo como control."]}>
          <div className={s.form}>
            <Tabs
              label="Camino"
              items={[
                { id: "renta", label: "Renta con opción" },
                { id: "financiamiento", label: "Financiamiento" },
              ]}
              value={tab}
              onChange={setTab}
            />
            <Slider
              label="Precio de la vivienda"
              value={price}
              min={DATOS.precio.min}
              max={DATOS.precio.max}
              step={50_000}
              onChange={setPrice}
              format={(v) => `$${(v / 1_000_000).toFixed(2)}M`}
            />
          </div>
        </Spec>

        <Spec name="Acordeón" origin="propuesta" rules={["Uno abierto a la vez.", "Preguntas en la voz de la persona; respuestas claras y cortas."]}>
          <Accordion items={FAQ} defaultOpen={0} />
        </Spec>

        <Spec name="Avisos y modal" origin="propuesta" rules={["Color + ícono + texto, siempre.", "El aviso flotante se va solo en 5 s; el error se queda.", "El modal cierra con Esc y devuelve el foco."]}>
          <div className={s.form}>
            <Notice tone="success" title="Pago registrado" message="Tu abono de este mes ya se aplicó al precio." />
            <div className={s.row}>
              {(["success", "warning", "error", "info"] as Tone[]).map((t) => (
                <Button key={t} variant="contorno" size="sm" onClick={() => pushToast(t)}>
                  {t === "success" ? "Éxito" : t === "warning" ? "Aviso" : t === "error" ? "Error" : "Info"}
                </Button>
              ))}
              <Button variant="profundo" size="sm" onClick={() => setModal(true)}>
                Abrir modal
              </Button>
            </div>
          </div>
        </Spec>
      </div>

      <ToastStack items={toasts} onDismiss={(id) => setToasts((t) => t.filter((x) => x.id !== id))} />
      <Modal
        open={modal}
        onClose={() => setModal(false)}
        title="Recibe tu resultado por WhatsApp"
        footer={
          <>
            <Button variant="profundo" onClick={() => setModal(false)}>
              Confirmar
            </Button>
            <Button variant="contorno" onClick={() => setModal(false)}>
              Ahora no
            </Button>
          </>
        }
      >
        <p>Te escribimos al celular que registraste con el resultado de tu evaluación y el camino que te conviene. Puedes responder ahí mismo.</p>
      </Modal>
    </Chapter>
  );
}
