"use client";

import { useState } from "react";
import { Icon } from "@/components/brand/Icon";
import type { IconName } from "@/components/brand/icons";
import { ESTACIONES } from "@/components/sections/home/EnRuta";
import { Stepper } from "@/components/ui/Stepper";
import { Toggle } from "@/components/ui/Choice";
import { Badge, Btn, Card, Drawer, Historial, HouseTile, Kpi, KpiRow, Progress, Rows, Shell, TabsLine, Table, mxn, useAviso, useVista } from "./kit";
import s from "./apps.module.css";

const VISTAS = ["inicio", "vivienda", "pagos", "documentos", "configuracion"] as const;
type Vista = (typeof VISTAS)[number];

const V = { clave: "C01-1001", nombre: "Depto 302 · Del Valle", direccion: "Calle Morena 418, int. 302, Del Valle Centro, Benito Juárez", valor: 5600000, renta: 31500, abono: 6200, prima: 1800, abonado: 1030400, mes: 14, meses: 36 };

const OBLIGACIONES: { icon: IconName; t: string; d: string; estado: string; accion?: string }[] = [
  { icon: "tarjeta", t: "Renta de diciembre", d: "Vence el 5 de diciembre", estado: "Por vencer", accion: "Pagar" },
  { icon: "edificio", t: "Cuota de mantenimiento", d: "Recibimos tu comprobante el 1 de diciembre", estado: "En revisión" },
  { icon: "documento", t: "Predial 2026 · 6.º bimestre", d: "Pagado el 28 de noviembre", estado: "Al día" },
  { icon: "vigilancia", t: "Seguro de vivienda", d: "Vigente hasta el 3 de septiembre de 2027", estado: "Al día" },
];

const HISTORIAL = [
  ["Nov 2026", 31500, 6200, 1800, "Pagado"],
  ["Oct 2026", 31500, 6200, 1800, "Pagado"],
  ["Sep 2026", 31500, 6200, 1800, "Pagado"],
  ["Ago 2026", 31500, 6200, 1800, "Pagado"],
  ["Jul 2026", 30900, 6100, 1800, "Pagado"],
] as const;

export function PortalApp() {
  const [vista, setVista] = useVista(VISTAS, "inicio");
  const [tab, setTab] = useState<"resumen" | "plan" | "datos">("resumen");
  const [pagar, setPagar] = useState(false);
  const [aviso, avisar] = useAviso();
  const pct = (V.abonado / V.valor) * 100;

  const titles: Record<Vista, [string, string]> = {
    inicio: ["Hola, Paulina", "Vas en la estación 3 de tu ruta: construyes patrimonio mes a mes."],
    vivienda: [V.nombre, `${V.clave} · Benito Juárez · Renta con opción a compra`],
    pagos: ["Pagos y pendientes", "Lo que te toca pagar: renta, mantenimiento, predial y seguro."],
    documentos: ["Documentos", "Tus contratos y estados de cuenta, siempre a la mano."],
    configuracion: ["Configuración", "Tus datos de contacto y cómo quieres que te avisemos."],
  };

  return (
    <Shell
      app="Mi portal"
      nav={[
        {
          section: "Mi hogar",
          items: [
            { id: "inicio", label: "Inicio", icon: "hogar" },
            { id: "vivienda", label: "Mi vivienda", icon: "ruta" },
            { id: "pagos", label: "Pagos", icon: "tarjeta", count: 1 },
            { id: "documentos", label: "Documentos", icon: "carpeta" },
          ],
        },
        { section: "Cuenta", items: [{ id: "configuracion", label: "Configuración", icon: "engrane" }] },
      ]}
      active={vista}
      onNav={(v) => setVista(v as Vista)}
      user={{ name: "Paulina Vega", role: "Cliente" }}
      title={titles[vista][0]}
      subtitle={titles[vista][1]}
      actions={vista === "inicio" || vista === "vivienda" ? <Btn kind="accent" icon="tarjeta" onClick={() => setPagar(true)}>Pagar renta</Btn> : undefined}
    >
      {vista === "inicio" && (
        <div className={s.stack}>
          <div className={s.hello}>
            <section className={s.routeCard}>
              <h2>Tu ruta Casa 01 · mes {V.mes} de {V.meses}</h2>
              <Stepper steps={ESTACIONES.map((e) => e.title)} current={2} label="Tu ruta" />
              <p>Llevas {mxn(V.abonado)} abonados al precio de tu vivienda. Cada pago puntual se reporta a buró y construye tu historial.</p>
            </section>
            <section className={s.payCard}>
              <span className={s.kpiLabelSm}>Próximo pago</span>
              <span className={s.payAmount}>{mxn(V.renta)}</span>
              <span className={s.payMeta}>Renta de diciembre · vence el 5 de diciembre</span>
              <Btn icon="tarjeta" onClick={() => setPagar(true)}>Pagar con SPEI</Btn>
            </section>
          </div>
          <div className={s.grid3}>
            <Card title="Pendientes" actions={<Btn kind="ghost" small onClick={() => setVista("pagos")}>Ver todos</Btn>}>
              <Obligaciones onPay={() => setPagar(true)} limit={3} />
            </Card>
            <div className={s.stack}>
              <Card title="Tu puntualidad · 2026">
                <Historial meses={["ok", "ok", "ok", "ok", "ok", "ok", "tarde", "ok", "ok", "ok", "ok", "futuro"]} />
                <p className={s.note}>10 de 11 pagos a tiempo. Tu historial cuenta para tu hipoteca.</p>
              </Card>
              <Card title="Mi vivienda" actions={<Btn kind="ghost" small onClick={() => setVista("vivienda")}>Ver detalle</Btn>}>
                <HouseTile label={V.nombre} />
                <div style={{ marginTop: 16 }}>
                  <Progress value={pct} label="Abonado al precio" />
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}

      {vista === "vivienda" && (
        <>
          <TabsLine
            items={[
              { id: "resumen", label: "Resumen", icon: "hogar" },
              { id: "plan", label: "Plan de pagos", icon: "patrimonio" },
              { id: "datos", label: "Mis datos", icon: "usuario" },
            ]}
            value={tab}
            onChange={setTab}
          />
          {tab === "resumen" && (
            <div className={s.stack}>
              <KpiRow>
                <Kpi label="Valor de la vivienda" value={mxn(V.valor)} icon="hogar" />
                <Kpi label="Renta mensual" value={mxn(V.renta)} icon="tarjeta" note="incluye abono al precio" />
                <Kpi label="Abonado al precio" value={`${pct.toFixed(1)} %`} icon="patrimonio" note={mxn(V.abonado)} />
              </KpiRow>
              <Card title="Información de la vivienda">
                <Rows items={[["Clave", V.clave], ["Dirección", V.direccion], ["Tipo", "Departamento · 78 m² · 2 recámaras"], ["Programa", "Renta con opción a compra"], ["Entrega", "3 de septiembre de 2026"]]} />
              </Card>
            </div>
          )}
          {tab === "plan" && (
            <div className={s.stack}>
              <Card title="Progreso de compra">
                <Progress value={pct} label={`${pct.toFixed(1)} % de 100 %`} />
                <div className={s.miniKpis}>
                  <div className={s.miniKpi}>Anticipo<strong>{mxn(63000)}</strong></div>
                  <div className={s.miniKpi}>Abonos acumulados<strong>{mxn(V.abonado)}</strong></div>
                  <div className={s.miniKpi}>Saldo por adquirir<strong>{mxn(V.valor - V.abonado)}</strong></div>
                </div>
              </Card>
              <Card title="Historial de pagos" actions={<Btn kind="secondary" small icon="descarga" onClick={() => avisar("Estado de cuenta descargado")}>Estado de cuenta</Btn>} pad={false}>
                <Table
                  cols={[
                    { key: "m", label: "Mes", render: (r) => <strong>{r[0]}</strong> },
                    { key: "r", label: "Renta", num: true, render: (r) => mxn(r[1] - r[2] - r[3]) },
                    { key: "a", label: "(+) Abono al precio", num: true, render: (r) => mxn(r[2]) },
                    { key: "p", label: "(+) Prima de opción", num: true, render: (r) => mxn(r[3]) },
                    { key: "t", label: "(=) Total", num: true, render: (r) => <strong>{mxn(r[1])}</strong> },
                    { key: "e", label: "Estado", render: (r) => <Badge grupo="Pagos">{r[4]}</Badge> },
                  ]}
                  rows={[...HISTORIAL]}
                />
              </Card>
              <p className={s.note}>Tu renta se actualiza cada año con el INPC del INEGI. Información ilustrativa.</p>
            </div>
          )}
          {tab === "datos" && (
            <Card title="Personas en el contrato">
              <Rows items={[["Titular", "Paulina Vega Ríos"], ["Co-aplicante", "Marco Ruiz Vega"], ["Celular", "+52 55 4410 2290"], ["Correo", "paulina@correo.com"], ["RFC", "VERP900514AB3"]]} />
              <p className={s.note}>Para cambiar estos datos, escríbenos por WhatsApp.</p>
            </Card>
          )}
        </>
      )}

      {vista === "pagos" && (
        <Card title={V.nombre}>
          <Obligaciones onPay={() => setPagar(true)} onUpload={() => avisar("Comprobante recibido: lo revisamos en 24 h")} />
        </Card>
      )}

      {vista === "documentos" && (
        <div className={s.docsGrid}>
          {[
            ["Contrato de arrendamiento con opción a compra", "Firmado el 3 de septiembre de 2026"],
            ["Promesa de compraventa", "Firmada el 3 de septiembre de 2026"],
            ["Estado de cuenta · noviembre", "Generado el 1 de diciembre"],
            ["Póliza de seguro de vivienda", "Vigente hasta septiembre de 2027"],
            ["Reglamento del condominio", "PDF · 2.4 MB"],
          ].map(([t, d]) => (
            <div key={t} className={s.docCard}>
              <span>
                <Icon name="documento" size={18} />
              </span>
              <div>
                <strong>{t}</strong>
                <span>{d}</span>
              </div>
              <Btn kind="ghost" small icon="descarga" onClick={() => avisar("Descarga iniciada")}>PDF</Btn>
            </div>
          ))}
        </div>
      )}

      {vista === "configuracion" && (
        <div className={s.grid2}>
          <Card title="Contacto">
            <Rows items={[["Correo", "paulina@correo.com"], ["WhatsApp", "+52 55 4410 2290 · verificado"]]} />
          </Card>
          <Card title="Avisos">
            <div className={s.stack}>
              <Toggle label="Recordatorios de pago por WhatsApp" defaultChecked />
              <Toggle label="Estado de cuenta por correo" defaultChecked />
              <Toggle label="Novedades de mi condominio" />
            </div>
          </Card>
        </div>
      )}

      <Drawer open={pagar} onClose={() => setPagar(false)} title="Pagar renta de diciembre" badge={<Badge grupo="Obligaciones">Por vencer</Badge>}>
        <div className={s.stack} style={{ maxWidth: 520 }}>
          <KpiRow>
            <Kpi label="Monto" value={mxn(V.renta)} note="Renta + abono + prima" />
          </KpiRow>
          <div className={s.clabe}>
            <span>Transfiere por SPEI a esta CLABE</span>
            <strong>0721 8001 2345 6789 01</strong>
            <span>Referencia: {V.clave}-DIC</span>
          </div>
          <Btn icon="copiar" onClick={() => avisar("CLABE copiada")}>Copiar CLABE</Btn>
          <p className={s.note}>Tu pago se refleja en minutos. Si pagas en ventanilla, sube tu comprobante en Pagos.</p>
        </div>
      </Drawer>
      {aviso}
    </Shell>
  );
}

function Obligaciones({ onPay, onUpload, limit }: { onPay: () => void; onUpload?: () => void; limit?: number }) {
  return (
    <ul className={s.obligations}>
      {OBLIGACIONES.slice(0, limit).map((o) => (
        <li key={o.t} className={s.obligation}>
          <span className={s.obIcon}>
            <Icon name={o.icon} size={18} />
          </span>
          <span className={s.obText}>
            <strong>{o.t}</strong>
            <span>{o.d}</span>
          </span>
          <Badge grupo="Obligaciones">{o.estado}</Badge>
          {o.accion ? (
            <Btn small onClick={onPay}>{o.accion}</Btn>
          ) : onUpload && o.estado !== "Al día" ? (
            <Btn kind="secondary" small icon="descarga" onClick={onUpload}>Subir de nuevo</Btn>
          ) : (
            <span />
          )}
        </li>
      ))}
    </ul>
  );
}
