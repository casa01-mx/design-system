"use client";

import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/brand/Icon";
import { DOCUMENTOS, ETAPAS, INVENTARIO, LEADS, type Lead } from "@/lib/demo";
import { estados, tonos } from "@/lib/tokens";
import { Badge, Bars, Btn, Card, Chips, Drawer, Kpi, KpiRow, Line, Rows, Shell, Table, mxn, useAviso, useVista } from "./kit";
import s from "./apps.module.css";

const VISTAS = ["pipeline", "dashboard", "inventario", "monitor", "configuracion"] as const;
type Vista = (typeof VISTAS)[number];

const TITULOS: Record<Vista, [string, string]> = {
  pipeline: ["Pipeline", "Quien pasó la pre-aprobación, por etapa. Los agentes mueven hasta Estudio de crédito; lo demás lo registra el equipo."],
  dashboard: ["Dashboard", "Solicitudes, conversión y tiempos del proceso en los últimos 30 días."],
  inventario: ["Inventario", "Inmuebles de aliados publicados en el formulario de inmuebles."],
  monitor: ["Entregas y crons", "Salud de las entregas a la plataforma de agentes y de los procesos automáticos."],
  configuracion: ["Configuración", "Quién entra al CRM y con qué rol."],
};

export function CrmApp() {
  const [vista, setVista] = useVista(VISTAS, "pipeline");
  const [lead, setLead] = useState<Lead | null>(null);
  const [aviso, avisar] = useAviso();
  useEffect(() => setLead(null), [vista]);
  const [proyecto, setProyecto] = useState<"todos" | Lead["proyecto"]>("todos");

  const leads = useMemo(() => LEADS.filter((l) => proyecto === "todos" || l.proyecto === proyecto), [proyecto]);
  const atencion = leads.filter((l) => l.etapa === "Error en número");

  return (
    <Shell
      app="CRM"
      nav={[
        {
          section: "Operación",
          items: [
            { id: "pipeline", label: "Pipeline", icon: "tablero", count: LEADS.length },
            { id: "dashboard", label: "Dashboard", icon: "grafica" },
            { id: "inventario", label: "Inventario", icon: "edificio" },
          ],
        },
        {
          section: "Sistema",
          items: [
            { id: "monitor", label: "Entregas y crons", icon: "actividad" },
            { id: "configuracion", label: "Configuración", icon: "engrane" },
          ],
        },
      ]}
      active={vista}
      onNav={(v) => setVista(v as Vista)}
      user={{ name: "Silvia Carrión", role: "Operación" }}
      title={TITULOS[vista][0]}
      subtitle={TITULOS[vista][1]}
      actions={
        vista === "pipeline" ? (
          <>
            <Btn kind="secondary" icon="descarga">Exportar</Btn>
            <Btn icon="actividad" onClick={() => avisar("Datos actualizados")}>Actualizar</Btn>
          </>
        ) : undefined
      }
    >
      {vista === "pipeline" && (
        <>
          <div className={s.toolbar}>
            <Chips
              items={[
                { id: "todos", label: "Todos", count: LEADS.length },
                { id: "SLP100", label: "SLP100", count: LEADS.filter((l) => l.proyecto === "SLP100").length },
                { id: "General", label: "General", count: LEADS.filter((l) => l.proyecto === "General").length },
                { id: "Inmuebles", label: "Inmuebles", count: LEADS.filter((l) => l.proyecto === "Inmuebles").length },
              ]}
              value={proyecto}
              onChange={setProyecto}
            />
          </div>
          {atencion.length > 0 && (
            <div className={s.attention}>
              <span className={s.attentionIcon}>
                <Icon name="alerta" size={16} />
              </span>
              <strong>Requiere al equipo ({atencion.length})</strong>
              {atencion.map((l) => (
                <button key={l.id} className={s.attentionItem} onClick={() => setLead(l)}>
                  {l.nombre} · <Badge grupo="Pipeline (CRM)">{l.etapa}</Badge>
                </button>
              ))}
            </div>
          )}
          <div className={s.board}>
            {ETAPAS.map((e) => {
              const items = leads.filter((l) => l.etapa === e);
              const t = tonos[estados["Pipeline (CRM)"][e]];
              return (
                <section key={e} className={s.column} aria-label={`${e}, ${items.length}`}>
                  <header className={s.columnHead}>
                    <span className={s.columnDot} style={{ background: t.dot }} />
                    <span>{e}</span>
                    <span className={s.columnCount}>{items.length}</span>
                  </header>
                  <div className={s.columnBody}>
                    {items.length === 0 && <p className={s.columnEmpty}>Sin leads</p>}
                    {items.map((l) => (
                      <button key={l.id} className={s.leadCard} onClick={() => setLead(l)}>
                        <span className={s.leadTop}>
                          <strong>{l.nombre}</strong>
                          <Icon name={l.canal === "WhatsApp" ? "whatsapp" : "telefono"} size={14} />
                        </span>
                        <span className={s.leadMeta}>
                          <span className={s.proj}>{l.proyecto}</span>
                          {mxn(l.ingreso)}/mes
                        </span>
                        <span className={s.leadFoot}>
                          {l.docs > 0 && l.docs < 9 && <span className={s.docsPill}>Docs {l.docs}/9</span>}
                          <span>{l.actividad}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </>
      )}

      {vista === "dashboard" && (
        <>
          <KpiRow>
            <Kpi label="Solicitudes (30 días)" value="412" icon="documento" trend={{ v: "18 %", up: true }} note="vs. mes anterior" />
            <Kpi label="Pasaron la pre-aprobación" value="61 %" icon="check" note="251 de 412" />
            <Kpi label="En estudio de crédito" value="23" icon="historial" note="promedio 31 h con expediente" />
            <Kpi label="Clientes activos" value="48" icon="hogar" trend={{ v: "4", up: true }} note="este mes" />
          </KpiRow>
          <div className={s.grid2}>
            <Card title="Leads por etapa">
              <Bars
                data={ETAPAS.map((e, i) => ({
                  label: e.split(" ")[0],
                  value: [96, 71, 38, 29, 23, 14, 9, 6, 48][i],
                  tone: i === 8 ? 0 : i >= 5 ? 1 : 4,
                }))}
              />
            </Card>
            <Card title="Solicitudes por semana">
              <Line
                labels={["S44", "S45", "S46", "S47", "S48", "S49"]}
                series={[
                  { name: "Solicitudes", values: [58, 64, 71, 66, 79, 74] },
                  { name: "Pre-aprobadas", values: [34, 40, 44, 41, 49, 46] },
                ]}
              />
            </Card>
          </div>
        </>
      )}

      {vista === "inventario" && (
        <Card
          title="Inmuebles de aliados"
          actions={<Btn icon="mas" small onClick={() => avisar("Borrador de inmueble creado")}>Publicar inmueble</Btn>}
          pad={false}
        >
          <Table
            cols={[
              { key: "clave", label: "Clave", render: (r) => <span className={s.mono}>{r.clave}</span> },
              { key: "titular", label: "Inmueble", render: (r) => <span className={s.cellMain}><strong>{r.titular}</strong><span>{r.tipo} · {r.alcaldia}</span></span> },
              { key: "aliado", label: "Aliado", render: (r) => r.aliado },
              { key: "precio", label: "Precio", num: true, render: (r) => mxn(r.precio) },
              { key: "estado", label: "Estado", render: (r) => <Badge grupo="Inventario">{r.estado}</Badge> },
              { key: "pub", label: "Publicado", render: (r) => r.publicado },
              {
                key: "acc",
                label: "",
                num: true,
                render: (r) => (
                  <Btn kind="ghost" small icon="copiar" onClick={() => avisar(`Enlace de ${r.clave} copiado`)}>
                    Enlace
                  </Btn>
                ),
              },
            ]}
            rows={INVENTARIO}
          />
        </Card>
      )}

      {vista === "monitor" && (
        <>
          <KpiRow>
            <Kpi label="Entregas a agentes (24 h)" value="318" icon="check" note="0 en reintento" />
            <Kpi label="Correos al aplicante" value="97 %" icon="correo" note="3 en reintento" />
            <Kpi label="Revisión de documentos" value="Hace 6 min" icon="actividad" note="cada 10 min" />
          </KpiRow>
          <Card title="Procesos automáticos" pad={false}>
            <Table
              cols={[
                { key: "n", label: "Proceso", render: (r) => <strong>{r.n}</strong> },
                { key: "f", label: "Frecuencia", render: (r) => r.f },
                { key: "u", label: "Última corrida", render: (r) => r.u },
                { key: "e", label: "Estado", render: (r) => <Badge tono={r.ok ? "exito" : "espera"}>{r.ok ? "Bien" : "Con reintentos"}</Badge> },
              ]}
              rows={[
                { n: "Entregas a la plataforma de agentes", f: "Cada 5 min", u: "hace 2 min", ok: true },
                { n: "Revisión de documentos", f: "Cada 10 min", u: "hace 6 min", ok: true },
                { n: "Extracciones de SAT y Buró", f: "Cada 5 min", u: "hace 4 min", ok: true },
                { n: "Correos de resultado", f: "Al momento", u: "hace 11 min", ok: false },
              ]}
            />
          </Card>
        </>
      )}

      {vista === "configuracion" && (
        <Card title="Equipo" actions={<Btn small icon="mas" onClick={() => avisar("Invitación enviada")}>Dar acceso</Btn>} pad={false}>
          <Table
            cols={[
              { key: "n", label: "Persona", render: (r) => <span className={s.cellMain}><strong>{r.n}</strong><span>{r.e}</span></span> },
              { key: "r", label: "Rol", render: (r) => <Badge tono={r.r === "Admin" ? "fuerte" : r.r === "Operación" ? "info" : "neutro"}>{r.r}</Badge> },
              { key: "u", label: "Último acceso", render: (r) => r.u },
            ]}
            rows={[
              { n: "Equipo de producto", e: "producto@casa01.mx", r: "Admin", u: "hoy" },
              { n: "Silvia Carrión", e: "operacion@casa01.mx", r: "Operación", u: "hoy" },
              { n: "Dirección", e: "direccion@casa01.mx", r: "Lectura", u: "ayer" },
            ]}
          />
        </Card>
      )}

      <Drawer open={!!lead} onClose={() => setLead(null)} title={lead?.nombre ?? ""} badge={lead && <Badge grupo="Pipeline (CRM)">{lead.etapa}</Badge>}>
        {lead && <LeadDetail lead={lead} onAction={avisar} />}
      </Drawer>
      {aviso}
    </Shell>
  );
}

function LeadDetail({ lead, onAction }: { lead: Lead; onAction: (m: string) => void }) {
  const pct = ((lead.capital / lead.valor) * 100).toFixed(1);
  return (
    <div className={s.detail}>
      <div className={s.detailMain}>
        <div className={s.detailActions}>
          <Btn icon="flecha-derecha" onClick={() => onAction("Lead movido a la siguiente etapa")}>Mover de etapa</Btn>
          <Btn kind="secondary" icon="pausa" onClick={() => onAction("Agente pausado para este lead")}>Pausar agente</Btn>
          <Btn kind="ghost" icon="whatsapp">Abrir conversación</Btn>
        </div>
        <Card title="Solicitud">
          <Rows
            items={[
              ["Proyecto", lead.proyecto],
              ["Celular", `+52 ${lead.celular}`],
              ["Personas que aplican", String(lead.personas)],
              ["Ingreso mensual", mxn(lead.ingreso)],
              ["Valor de la vivienda", mxn(lead.valor)],
              ["Capital inicial", `${mxn(lead.capital)} · ${pct} %`],
              ["Alcaldía", lead.alcaldia],
            ]}
          />
        </Card>
        <Card title={`Documentos · ${lead.docs} de 9`}>
          <ul className={s.docList}>
            {DOCUMENTOS.map((d, i) => (
              <li key={d} data-ok={i < lead.docs || undefined}>
                <span>{i < lead.docs ? <Icon name="check" size={12} stroke={3} /> : null}</span>
                {d}
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Card title="Actividad" className={s.timelineCard}>
        <ol className={s.timeline}>
          {[
            ["Agente de WhatsApp", "Mandó el enlace de documentos.", lead.actividad],
            ["Agente de voz", "Llamada de 3:12 min. Contestó y confirmó su ingreso.", "hoy, 10:42"],
            ["Pre-aprobación", "Pasó las pruebas A y B.", "hoy, 09:15"],
            ["Formulario", `Solicitud recibida desde ${lead.proyecto}.`, "hoy, 09:14"],
          ].map(([src, txt, when], i) => (
            <li key={i}>
              <span className={s.tlDot} data-first={i === 0 || undefined} />
              <div>
                <p className={s.tlSrc}>{src}</p>
                <p>{txt}</p>
                <p className={s.tlWhen}>{when}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
