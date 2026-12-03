"use client";

import { useEffect, useMemo, useState } from "react";
import { ACTA, CONTRATOS, PAGOS, VIVIENDAS } from "@/lib/demo";
import { Badge, Btn, Card, Chips, Drawer, Kpi, KpiRow, Progress, Rows, Shell, TabsLine, Table, mxn, useAviso, useVista } from "./kit";
import s from "./apps.module.css";

const VISTAS = ["viviendas", "seguimiento", "pagos", "contratos", "notificaciones"] as const;
type Vista = (typeof VISTAS)[number];
type Vivienda = (typeof VIVIENDAS)[number];

const TITLES: Record<Vista, [string, string]> = {
  viviendas: ["Viviendas", "Todas las viviendas del programa, su cliente y el avance del acta de cierre."],
  seguimiento: ["Seguimiento", "Pólizas, cartera, predial, mantenimiento y escritura de cada vivienda."],
  pagos: ["Pagos", "Pagos por SPEI y comprobantes de los clientes."],
  contratos: ["Contratos", "Contratos generados y su estado de firma electrónica."],
  notificaciones: ["Notificaciones", "Bitácora de correos y WhatsApp enviados a clientes."],
};

export function AdminApp() {
  const [vista, setVista] = useVista(VISTAS, "viviendas");
  const [sel, setSel] = useState<Vivienda | null>(null);
  const [aviso, avisar] = useAviso();
  useEffect(() => setSel(null), [vista]);
  const [alc, setAlc] = useState("todas");
  const [estadoPago, setEstadoPago] = useState<"todos" | "Pagado" | "Pendiente" | "Fallido" | "Expirado">("todos");

  const viviendas = useMemo(() => VIVIENDAS.filter((v) => alc === "todas" || v.alcaldia === alc), [alc]);
  const pagos = PAGOS.filter((p) => estadoPago === "todos" || p.estado === estadoPago);

  return (
    <Shell
      app="Administración"
      nav={[
        { section: "General", items: [{ id: "viviendas", label: "Viviendas", icon: "hogar", count: VIVIENDAS.length }, { id: "seguimiento", label: "Seguimiento", icon: "documento" }] },
        {
          section: "Clientes",
          items: [
            { id: "pagos", label: "Pagos", icon: "tarjeta" },
            { id: "contratos", label: "Contratos", icon: "escritura" },
            { id: "notificaciones", label: "Notificaciones", icon: "campana" },
          ],
        },
      ]}
      active={vista}
      onNav={(v) => setVista(v as Vista)}
      user={{ name: "Equipo de operación", role: "Administrador" }}
      title={TITLES[vista][0]}
      subtitle={TITLES[vista][1]}
      actions={vista === "viviendas" ? <Btn icon="mas" onClick={() => avisar("Nueva vivienda en borrador")}>Registrar vivienda</Btn> : undefined}
    >
      {vista === "viviendas" && (
        <>
          <KpiRow>
            <Kpi label="Viviendas" value={String(VIVIENDAS.length)} icon="hogar" note="4 con cliente activo" />
            <Kpi label="Cartera al día" value="67 %" icon="check" trend={{ v: "5 pts", up: false }} note="vs. noviembre" />
            <Kpi label="Cobrado en diciembre" value={mxn(60600)} icon="tarjeta" note="de $147,000 esperados" />
            <Kpi label="Actas completas" value="3 de 6" icon="escritura" />
          </KpiRow>
          <Card pad={false}>
            <div className={s.filters}>
              <select className={s.select} value={alc} onChange={(e) => setAlc(e.target.value)} aria-label="Alcaldía">
                <option value="todas">Todas las alcaldías</option>
                {["Benito Juárez", "Coyoacán", "Cuauhtémoc", "Miguel Hidalgo", "Álvaro Obregón"].map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
              <select className={s.select} aria-label="Programa" defaultValue="todos">
                <option value="todos">Todos los programas</option>
                <option>Renta con opción a compra</option>
                <option>Financiamiento</option>
              </select>
              <span className={s.count}>
                Mostrando {viviendas.length} de {VIVIENDAS.length}
              </span>
            </div>
            <Table
              cols={[
                { key: "v", label: "Vivienda", render: (r) => <span className={s.cellMain}><strong>{r.nombre}</strong><span>{r.clave} · {r.alcaldia}</span></span> },
                { key: "c", label: "Cliente", render: (r) => r.cliente },
                { key: "p", label: "Programa", render: (r) => r.programa },
                { key: "valor", label: "Valor", num: true, render: (r) => mxn(r.valor) },
                { key: "a", label: "Acta", render: (r) => <span style={{ display: "block", minWidth: 110 }}><Progress value={r.acta} tone={r.acta === 100 ? "brote" : "ruta"} /></span> },
                { key: "k", label: "Cartera", render: (r) => <Badge grupo="Obligaciones">{r.cartera}</Badge> },
              ]}
              rows={viviendas}
              onRow={setSel}
            />
          </Card>
        </>
      )}

      {vista === "seguimiento" && (
        <Card pad={false}>
          <Table
            cols={[
              { key: "v", label: "Vivienda", render: (r) => <span className={s.cellMain}><strong>{r.clave}</strong><span>{r.nombre}</span></span> },
              { key: "pol", label: "Seguro", render: (r) => <Badge grupo="Seguimiento">{r.acta === 100 ? "Hecho" : "Falta"}</Badge> },
              { key: "car", label: "Cartera", render: (r) => <Badge grupo="Obligaciones">{r.cartera}</Badge> },
              { key: "pre", label: "Predial", render: (r) => <Badge grupo="Seguimiento">{r.clave.endsWith("5") ? "Pago a plazos" : "Hecho"}</Badge> },
              { key: "man", label: "Mantenimiento", render: (r) => <Badge grupo="Seguimiento">{r.clave.endsWith("2") ? "Falta" : "Hecho"}</Badge> },
              { key: "esc", label: "Escritura", render: (r) => <Badge grupo="Seguimiento">{r.programa === "Financiamiento" ? "Hecho" : "No aplica"}</Badge> },
              { key: "acc", label: "", num: true, render: () => <Btn kind="ghost" small onClick={() => avisar("Recordatorio enviado por WhatsApp")}>Recordar</Btn> },
            ]}
            rows={VIVIENDAS}
          />
        </Card>
      )}

      {vista === "pagos" && (
        <>
          <KpiRow>
            <Kpi label="Pagos del mes" value="6" icon="tarjeta" />
            <Kpi label="Monto cobrado" value={mxn(PAGOS.filter((p) => p.estado === "Pagado").reduce((a, p) => a + p.monto, 0))} icon="check" />
            <Kpi label="Pendientes" value="1" icon="reloj" />
            <Kpi label="Fallidos" value="1" icon="alerta" />
          </KpiRow>
          <Card pad={false}>
            <div className={s.filters}>
              <Chips
                items={[
                  { id: "todos", label: "Todos", count: PAGOS.length },
                  { id: "Pagado", label: "Pagados" },
                  { id: "Pendiente", label: "Pendientes" },
                  { id: "Fallido", label: "Fallidos" },
                  { id: "Expirado", label: "Expirados" },
                ]}
                value={estadoPago}
                onChange={setEstadoPago}
              />
            </div>
            <Table
              cols={[
                { key: "m", label: "Mes", render: (r) => r.mes },
                { key: "c", label: "Cliente", render: (r) => <span className={s.cellMain}><strong>{r.cliente}</strong><span>{r.vivienda}</span></span> },
                { key: "t", label: "Tipo", render: (r) => r.tipo },
                { key: "mo", label: "Monto", num: true, render: (r) => <strong>{mxn(r.monto)}</strong> },
                { key: "e", label: "Estado", render: (r) => <Badge grupo="Pagos">{r.estado}</Badge> },
                { key: "f", label: "Fecha", render: (r) => r.fecha },
              ]}
              rows={pagos}
              empty="No hay pagos con ese estado."
            />
          </Card>
        </>
      )}

      {vista === "contratos" && (
        <Card pad={false}>
          <Table
            cols={[
              { key: "v", label: "Vivienda", render: (r) => <span className={s.mono}>{r.vivienda}</span> },
              { key: "n", label: "Contrato", render: (r) => <span className={s.cellMain}><strong>{r.nombre}</strong><span>{r.titular}</span></span> },
              { key: "e", label: "Firma", render: (r) => <Badge grupo="Firma">{r.estado}</Badge> },
              { key: "f", label: "Fecha", render: (r) => r.fecha },
              { key: "a", label: "", num: true, render: () => <Btn kind="ghost" small icon="descarga">PDF</Btn> },
            ]}
            rows={CONTRATOS}
          />
        </Card>
      )}

      {vista === "notificaciones" && (
        <Card pad={false}>
          <Table
            cols={[
              { key: "t", label: "Tipo", render: (r) => <strong>{r.t}</strong> },
              { key: "c", label: "Canal", render: (r) => r.c },
              { key: "d", label: "Para", render: (r) => r.d },
              { key: "e", label: "Estado", render: (r) => <Badge tono={r.e === "Enviada" ? "exito" : r.e === "Fallida" ? "error" : "espera"}>{r.e}</Badge> },
              { key: "w", label: "Cuándo", render: (r) => r.w },
              { key: "a", label: "", num: true, render: (r) => (r.e === "Fallida" ? <Btn kind="secondary" small onClick={() => avisar("Reintento en cola")}>Reintentar</Btn> : null) },
            ]}
            rows={[
              { t: "Recordatorio de pago", c: "WhatsApp", d: "Luis Ángel Torres", e: "Enviada", w: "hoy, 9:00" },
              { t: "Pago recibido", c: "Correo", d: "Paulina Vega Ríos", e: "Enviada", w: "1 dic, 11:24" },
              { t: "Aviso de atraso", c: "WhatsApp", d: "Julia Paredes Rangel", e: "Fallida", w: "30 nov, 9:00" },
              { t: "Bienvenida", c: "Correo", d: "Fernanda Cruz Ibarra", e: "Pendiente", w: "en cola" },
            ]}
          />
        </Card>
      )}

      <Drawer open={!!sel} onClose={() => setSel(null)} title={sel?.nombre ?? ""} badge={sel && <Badge grupo="Obligaciones">{sel.cartera}</Badge>}>
        {sel && <ViviendaDetalle v={sel} onAction={avisar} />}
      </Drawer>
      {aviso}
    </Shell>
  );
}

function ViviendaDetalle({ v, onAction }: { v: Vivienda; onAction: (m: string) => void }) {
  const [tab, setTab] = useState<"acta" | "resumen">("acta");
  const total = ACTA.reduce((a, e) => a + e.items.length, 0);
  const hechos = Math.round((v.acta / 100) * total);
  let n = 0;
  return (
    <div className={s.stack}>
      <div className={s.detailActions}>
        <Btn icon="escritura" onClick={() => onAction("Contratos generados: 2 de 2")}>Generar contratos</Btn>
        <Btn kind="secondary" icon="whatsapp" onClick={() => onAction("Bienvenida enviada al cliente")}>Enviar bienvenida</Btn>
      </div>
      <TabsLine items={[{ id: "acta", label: "Acta de cierre" }, { id: "resumen", label: "Resumen" }]} value={tab} onChange={setTab} />
      {tab === "acta" ? (
        <>
          <Progress value={v.acta} label={`${hechos} de ${total} verificados`} tone={v.acta === 100 ? "brote" : "ruta"} />
          <div className={s.acta}>
            {ACTA.map((e, i) => {
              const done = e.items.map(() => n++ < hechos);
              const all = done.every(Boolean);
              return (
                <details key={e.etapa} className={s.actaStage} open={!all && done.some((d) => !d) && i <= 3}>
                  <summary>
                    <span className={s.actaN} data-done={all || undefined}>{i + 1}</span>
                    {e.etapa}
                    <span className={s.actaCount}>
                      {done.filter(Boolean).length}/{e.items.length}
                    </span>
                  </summary>
                  <ul className={s.actaItems}>
                    {e.items.map((it, k) => (
                      <li key={it}>
                        <label>
                          <input type="checkbox" defaultChecked={done[k]} onChange={() => onAction(`«${it}» actualizado`)} />
                          <span>{it}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </details>
              );
            })}
          </div>
        </>
      ) : (
        <Card>
          <Rows items={[["Clave", v.clave], ["Cliente", v.cliente], ["Programa", v.programa], ["Valor", mxn(v.valor)], ["Renta mensual", v.renta ? mxn(v.renta) : "—"], ["Abonado al precio", `${v.avance} %`]]} />
        </Card>
      )}
    </div>
  );
}
