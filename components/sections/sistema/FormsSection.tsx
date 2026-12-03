"use client";

import { useState } from "react";
import { Icon } from "@/components/brand/Icon";
import { Wizard } from "@/components/forms/Wizard";
import { Reveal } from "@/components/motion/Reveal";
import { Title } from "@/components/motion/Title";
import { Chapter } from "@/components/site/Chapter";
import { FileUpload, type UploadedFile } from "@/components/ui/FileUpload";
import { Notice } from "@/components/ui/Toast";
import { GENERAL_PASOS, resumen } from "@/lib/forms/general";
import { Origin } from "./TokensSection";
import s from "./sistema.module.css";
import f from "./forms.module.css";

const REGLAS = [
  ["Una pregunta por pantalla", "Solo nombre y apellidos comparten paso. Menos carga, más avance visible."],
  ["La pregunta es el título", "En George, sin letra intervenida: el gesto de marca se reserva para la bienvenida y la pantalla final."],
  ["La etiqueta nunca se va", "El placeholder es un ejemplo («55 1234 5678»), no la instrucción."],
  ["Validar al avanzar", "El primer error aparece al pulsar Siguiente; desde ahí se corrige en vivo. El foco va al primer campo con error."],
  ["Opciones con letra", "Tarjetas A, B, C que se eligen con clic, flechas o la tecla de su letra. Elegir no avanza solo."],
  ["Progreso con nombre", "«Ingresos · 42 %». No «paso 6 de 14»: los pasos cambian según las respuestas."],
  ["Montos y celular de México", "$ y MXN a los lados, miles con coma. Celular con +52 y 10 dígitos."],
  ["Nunca perder el avance", "Se guarda en el dispositivo al escribir y se retoma donde se quedó."],
  ["Sin veredicto en pantalla", "El formulario acusa recibo; el CRM evalúa y escribe por WhatsApp. Nadie lee «rechazado» en una pantalla."],
];

const COPY = [
  ["Campo vacío", "Completa este campo.", "Campo requerido*"],
  ["Mínimo no alcanzado", "El ingreso mínimo para aplicar es de $50,000 al mes.", "Ingreso insuficiente."],
  ["Formato", "Tu celular debe tener 10 dígitos, sin el +52.", "Teléfono inválido."],
  ["Autorización", "Necesitamos tu autorización para evaluar tu solicitud.", "Debe aceptar los términos."],
  ["Envío falló", "No pudimos enviar tu aplicación. Revisa tu conexión e inténtalo de nuevo.", "Error 500."],
  ["Final", "Vamos a revisar tu información y te escribiremos muy pronto.", "¡Felicidades, estás pre-aprobado!"],
];

const A11Y = [
  "Cada control tiene <label for> o, en las opciones, role=\"radiogroup\" con su pregunta como nombre.",
  "Errores con aria-invalid, aria-describedby y role=\"alert\"; el mensaje dice cómo resolverlo.",
  "Todo se completa con teclado: Tab, flechas, letras y Enter.",
  "autocomplete en nombre, apellidos, correo y celular; inputmode numérico en montos.",
  "El progreso es un progressbar con valor; las transiciones se apagan con movimiento reducido.",
];

function DocumentosDemo() {
  const [ine, setIne] = useState<UploadedFile[]>([]);
  const [curp, setCurp] = useState<UploadedFile[]>([]);
  const [csf, setCsf] = useState<UploadedFile[]>([{ name: "constancia-situacion-fiscal.pdf", size: 184_000 }]);
  return (
    <div className={f.docs} data-theme="light">
      <div className={f.docsHead}>
        <p className="eyebrow">Documentos · Identidad</p>
        <p className={f.docsTitle}>Tu identificación y datos fiscales</p>
        <p className={f.docsHelp}>Sube fotos claras o PDF. Revisamos cada documento mientras lo subes.</p>
      </div>
      <FileUpload
        label="INE (ambos lados) o pasaporte"
        hint="Las dos caras en uno o dos archivos."
        multiple
        value={ine}
        onChange={setIne}
      />
      <FileUpload label="CURP" hint="Descárgala en gob.mx/curp." value={curp} onChange={setCurp} accept={[".pdf"]} />
      <FileUpload label="Constancia de Situación Fiscal" hint="Con fecha de este mes." value={csf} onChange={setCsf} accept={[".pdf"]} />
      <FileUpload
        label="Ejemplo de error"
        value={[]}
        onChange={() => {}}
        error="Este archivo no parece una INE. Sube una foto donde se vean tu nombre y tu fotografía."
        optional
      />
    </div>
  );
}

export function FormsSection() {
  return (
    <Chapter id="formularios" n="S4" label="Formularios" theme="white">
      <div className={s.intro}>
        <Title as="h2" size="h2" text="Una pre[g]unta a la vez." />
        <Reveal>
          <p className="lead muted">
            El patrón de los formularios de Casa 01 (<code className={s.var}>application-form-casa01</code>), llevado a la
            marca v3. Abajo, el formulario General completo: textos, ramas y mínimos son los del formulario en producción.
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
          <p>aplica.casa01.mx</p>
        </div>
        <Wizard
          steps={GENERAL_PASOS}
          storageKey="casa01-ds-demo-general"
          outcomeTitle={(a) => `¡Aplicación enviada${a.nombres ? `, ${a.nombres.trim().split(/\s+/)[0]}` : ""}!`}
          outcomeText="Vamos a revisar tu información y te escribiremos muy pronto con el resultado de tu aplicación."
          summary={resumen}
        />
      </Reveal>
      <p className="small">
        Demo: no envía nada. Prueba la bifurcación («¿Ya tienes vista la vivienda?»), los mínimos de ingreso y valor, y
        recarga la página a mitad del camino.
      </p>

      <div className={f.rules}>
        {REGLAS.map(([t, d], i) => (
          <Reveal key={t} delay={(i % 3) * 0.06} className={f.rule}>
            <span className={f.ruleN}>{String(i + 1).padStart(2, "0")}</span>
            <strong>{t}</strong>
            <p className="small">{d}</p>
          </Reveal>
        ))}
      </div>

      <div className={f.copyBlock}>
        <div className={s.blockHead}>
          <h3 className={s.blockTitle}>Cómo se escriben los mensajes</h3>
          <p className="small">Qué pasó y cómo resolverlo. En tú, sin culpa y sin promesas.</p>
        </div>
        <div className={f.copyTable} role="table" aria-label="Guía de mensajes">
          <div className={f.copyRow} role="row" data-head>
            <span role="columnheader">Situación</span>
            <span role="columnheader">Así sí</span>
            <span role="columnheader">Así no</span>
          </div>
          {COPY.map(([sit, yes, no]) => (
            <div key={sit} className={f.copyRow} role="row">
              <span role="cell">{sit}</span>
              <span role="cell" className={f.yes}>
                <Icon name="check" size={14} stroke={2.5} /> {yes}
              </span>
              <span role="cell" className={f.no}>
                <Icon name="cerrar" size={14} stroke={2.5} /> {no}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className={f.docsWrap}>
        <div>
          <div className={s.blockHead}>
            <h3 className={s.blockTitle}>Carga de documentos</h3>
            <Origin o="propuesta" />
          </div>
          <ul className={f.list}>
            <li>Decir antes de subir qué formatos y peso se aceptan.</li>
            <li>Revisar en línea y decir el resultado en el mismo campo: revisando, válido o qué falta.</li>
            <li>Un documento que no corresponde bloquea el avance y explica qué subir.</li>
            <li>Cada persona que aplica llena su propio expediente desde su celular.</li>
          </ul>
          <Notice
            tone="info"
            title="Datos sensibles"
            message="Los archivos van directo al almacenamiento privado del CRM. El formulario nunca los guarda ni los muestra después."
          />
        </div>
        <Reveal>
          <DocumentosDemo />
        </Reveal>
      </div>

      <div className={f.a11y}>
        <div className={s.blockHead}>
          <h3 className={s.blockTitle}>Accesibilidad</h3>
        </div>
        <ul className={f.list}>
          {A11Y.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>
    </Chapter>
  );
}
