"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/brand/Icon";
import type { IconName } from "@/components/brand/icons";
import { Isotipo } from "@/components/brand/Isotipo";
import { Logo } from "@/components/brand/Logo";
import { EASE_OUT } from "@/lib/ease";
import { estados, producto, tonos, type Tono } from "@/lib/tokens";
import s from "./kit.module.css";

/* ── Navegación por hash: cada vista tiene URL y el «atrás» funciona ───── */
export function useVista<T extends string>(vistas: readonly T[], inicial: T): [T, (v: T) => void] {
  const [vista, setVista] = useState<T>(inicial);
  useEffect(() => {
    const leer = () => {
      const h = window.location.hash.slice(1) as T;
      setVista(vistas.includes(h) ? h : inicial);
    };
    leer();
    window.addEventListener("hashchange", leer);
    return () => window.removeEventListener("hashchange", leer);
  }, [vistas, inicial]);
  return [vista, (v: T) => (window.location.hash = v)];
}

/* ── Marco de la app ──────────────────────────────────────────────────── */
export interface NavItem {
  id: string;
  label: string;
  icon: IconName;
  count?: number;
}

export function Shell({
  app,
  nav,
  active,
  onNav,
  user,
  title,
  subtitle,
  actions,
  children,
}: {
  app: string;
  nav: { section: string; items: NavItem[] }[];
  active: string;
  onNav: (id: string) => void;
  user: { name: string; role: string };
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={s.shell}>
      <aside className={s.sidebar} data-open={open || undefined}>
        <div className={s.brand}>
          <Logo descriptor={false} className={s.logo} />
          <span className={s.appName}>{app}</span>
        </div>
        <nav aria-label={`Navegación de ${app}`}>
          {nav.map((g) => (
            <div key={g.section} className={s.navGroup}>
              <p className={s.navTitle}>{g.section}</p>
              {g.items.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  className={s.navItem}
                  aria-current={active === it.id ? "page" : undefined}
                  onClick={() => {
                    onNav(it.id);
                    setOpen(false);
                  }}
                >
                  <Icon name={it.icon} size={18} />
                  <span>{it.label}</span>
                  {it.count !== undefined && <span className={s.navCount}>{it.count}</span>}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <a className={s.back} href="/producto/">
          <Icon name="flecha-derecha" size={16} className={s.flip} /> Volver a la guía
        </a>
      </aside>
      {open && <button className={s.scrim} aria-label="Cerrar menú" onClick={() => setOpen(false)} />}

      <div className={s.main}>
        <header className={s.topbar}>
          <button className={s.burger} onClick={() => setOpen(true)} aria-label="Abrir menú">
            <Icon name="menu" size={20} />
          </button>
          <label className={s.search}>
            <Icon name="buscar" size={16} />
            <input placeholder="Buscar" aria-label="Buscar" />
            <kbd>/</kbd>
          </label>
          <div className={s.topRight}>
            <button className={s.bell} aria-label="Notificaciones, 3 sin leer">
              <Icon name="campana" size={18} />
              <span>3</span>
            </button>
            <div className={s.user}>
              <span className={s.avatar}>{user.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
              <span className={s.userText}>
                <strong>{user.name}</strong>
                <span>{user.role}</span>
              </span>
            </div>
          </div>
        </header>
        <main className={s.content}>
          <div className={s.pageHead}>
            <div>
              <h1 className={s.pageTitle}>{title}</h1>
              {subtitle && <p className={s.pageSub}>{subtitle}</p>}
            </div>
            {actions && <div className={s.pageActions}>{actions}</div>}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease: EASE_OUT }}>
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

/* ── Piezas ───────────────────────────────────────────────────────────── */
export function Badge({ children, tono, grupo }: { children: string; tono?: Tono; grupo?: keyof typeof estados }) {
  const t = tono ?? (grupo ? estados[grupo]?.[children] : undefined) ?? "neutro";
  const c = tonos[t];
  return (
    <span className={s.badge} style={{ background: c.bg, color: c.fg }}>
      <span className={s.dot} style={{ background: c.dot }} />
      {children}
    </span>
  );
}

export function Btn({
  children,
  kind = "primary",
  icon,
  onClick,
  small,
}: {
  children: React.ReactNode;
  kind?: "primary" | "secondary" | "ghost" | "accent" | "danger";
  icon?: IconName;
  onClick?: () => void;
  small?: boolean;
}) {
  return (
    <button type="button" className={s.btn} data-kind={kind} data-small={small || undefined} onClick={onClick}>
      {icon && <Icon name={icon} size={16} />}
      {children}
    </button>
  );
}

export function Card({ title, actions, children, pad = true, className }: { title?: string; actions?: React.ReactNode; children: React.ReactNode; pad?: boolean; className?: string }) {
  return (
    <section className={`${s.card} ${className ?? ""}`}>
      {(title || actions) && (
        <header className={s.cardHead}>
          {title && <h2 className={s.cardTitle}>{title}</h2>}
          {actions && <div className={s.cardActions}>{actions}</div>}
        </header>
      )}
      <div className={pad ? s.cardBody : undefined}>{children}</div>
    </section>
  );
}

export function Kpi({ label, value, note, icon, trend }: { label: string; value: string; note?: string; icon?: IconName; trend?: { v: string; up: boolean } }) {
  return (
    <div className={s.kpi}>
      <div className={s.kpiTop}>
        <span className={s.kpiLabel}>{label}</span>
        {icon && (
          <span className={s.kpiIcon}>
            <Icon name={icon} size={18} />
          </span>
        )}
      </div>
      <span className={s.kpiValue}>{value}</span>
      <span className={s.kpiNote}>
        {trend && (
          <span className={s.trend} data-up={trend.up || undefined}>
            {trend.up ? "▲" : "▼"} {trend.v}
          </span>
        )}
        {note}
      </span>
    </div>
  );
}

export function KpiRow({ children }: { children: React.ReactNode }) {
  return <div className={s.kpis}>{children}</div>;
}

export function TabsLine<T extends string>({ items, value, onChange }: { items: { id: T; label: string; icon?: IconName }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className={s.tabs} role="tablist">
      {items.map((t) => (
        <button key={t.id} role="tab" aria-selected={t.id === value} className={s.tab} onClick={() => onChange(t.id)} type="button">
          {t.icon && <Icon name={t.icon} size={16} />}
          {t.label}
          {t.id === value && <motion.span layoutId="tabline" className={s.tabLine} />}
        </button>
      ))}
    </div>
  );
}

export interface Col<R> {
  key: string;
  label: string;
  num?: boolean;
  render: (r: R) => React.ReactNode;
}

/** Tabla: encabezado fijo, números a la derecha, fila clicable; en móvil cada fila es una tarjeta. */
export function Table<R>({ cols, rows, onRow, empty = "Sin resultados." }: { cols: Col<R>[]; rows: R[]; onRow?: (r: R) => void; empty?: string }) {
  return (
    <div className={s.tableWrap}>
      <table className={s.table}>
        <thead>
          <tr>
            {cols.map((c) => (
              <th key={c.key} data-num={c.num || undefined} scope="col">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={cols.length} className={s.emptyRow}>
                {empty}
              </td>
            </tr>
          )}
          {rows.map((r, i) => (
            <tr key={i} onClick={onRow ? () => onRow(r) : undefined} data-click={onRow ? true : undefined} tabIndex={onRow ? 0 : undefined} onKeyDown={onRow ? (e) => e.key === "Enter" && onRow(r) : undefined}>
              {cols.map((c) => (
                <td key={c.key} data-num={c.num || undefined} data-label={c.label}>
                  {c.render(r)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Chips<T extends string>({ items, value, onChange }: { items: { id: T; label: string; count?: number }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className={s.chips}>
      {items.map((c) => (
        <button key={c.id} type="button" className={s.chip} aria-pressed={c.id === value} onClick={() => onChange(c.id)}>
          {c.label}
          {c.count !== undefined && <span>{c.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function Progress({ value, label, tone = "ruta" }: { value: number; label?: string; tone?: "ruta" | "brote" }) {
  return (
    <div className={s.progress}>
      {label && (
        <div className={s.progressMeta}>
          <span>{label}</span>
          <strong>{value.toFixed(0)} %</strong>
        </div>
      )}
      <div className={s.progressTrack} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <motion.span className={s.progressFill} data-tone={tone} initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.9, ease: EASE_OUT }} />
      </div>
    </div>
  );
}

export function Drawer({ open, onClose, title, children, badge }: { open: boolean; onClose: () => void; title: string; badge?: React.ReactNode; children: React.ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className={s.drawerScrim} onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside
            className={s.drawer}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
          >
            <header className={s.drawerHead}>
              <div>
                <h2 className={s.drawerTitle}>{title}</h2>
                {badge}
              </div>
              <button className={s.iconBtn} onClick={onClose} aria-label="Cerrar">
                <Icon name="cerrar" size={18} />
              </button>
            </header>
            <div className={s.drawerBody}>{children}</div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/** Aviso flotante único de las apps: pastilla abajo al centro, se va sola. */
export function useAviso() {
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 3500);
    return () => clearTimeout(t);
  }, [msg]);
  const node = (
    <AnimatePresence>
      {msg && (
        <motion.div className={s.aviso} role="status" initial={{ opacity: 0, y: 20, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={{ opacity: 0, y: 12, x: "-50%" }}>
          <span className={s.avisoIcon}>
            <Icon name="check" size={14} stroke={2.75} />
          </span>
          {msg}
        </motion.div>
      )}
    </AnimatePresence>
  );
  return [node, setMsg] as const;
}

export function Rows({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <dl className={s.rows}>
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Empty({ icon, title, text }: { icon: IconName; title: string; text: string }) {
  return (
    <div className={s.empty}>
      <span>
        <Icon name={icon} size={22} />
      </span>
      <strong>{title}</strong>
      <p>{text}</p>
    </div>
  );
}

export function HouseTile({ label }: { label: string }) {
  return (
    <div className={s.house}>
      <Isotipo className={s.houseIso} />
      <span>{label}</span>
    </div>
  );
}

/* ── Gráficas en SVG (series de producto.chart) ───────────────────────── */
export function Bars({ data, height = 220 }: { data: { label: string; value: number; tone?: number }[]; height?: number }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className={s.bars} style={{ height }} role="img" aria-label={data.map((d) => `${d.label}: ${d.value}`).join(", ")}>
      {data.map((d, i) => (
        <div key={d.label} className={s.bar}>
          <span className={s.barValue}>{d.value}</span>
          <motion.span
            className={s.barFill}
            style={{ background: producto.chart[d.tone ?? 0] }}
            initial={{ height: 0 }}
            animate={{ height: `${(d.value / max) * 100}%` }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: i * 0.04 }}
          />
          <span className={s.barLabel}>{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Line({ series, labels, height = 220 }: { series: { name: string; values: number[] }[]; labels: string[]; height?: number }) {
  const W = 600, H = height, P = 28;
  const all = series.flatMap((x) => x.values);
  const max = Math.max(...all, 1) * 1.15;
  const x = (i: number) => P + (i * (W - P * 2)) / (labels.length - 1);
  const y = (v: number) => H - P - (v / max) * (H - P * 2);
  return (
    <figure className={s.line}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={series.map((sr) => `${sr.name}: ${sr.values.join(", ")}`).join("; ")}>
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <line key={f} x1={P} x2={W - P} y1={y(max * f / 1.15)} y2={y(max * f / 1.15)} stroke="#E4E8E8" strokeDasharray="3 4" />
        ))}
        {series.map((sr, k) => (
          <g key={sr.name}>
            <motion.path
              d={sr.values.map((v, i) => `${i ? "L" : "M"}${x(i)} ${y(v)}`).join(" ")}
              fill="none"
              stroke={producto.chart[k]}
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: EASE_OUT }}
            />
            {sr.values.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r={4} fill="#fff" stroke={producto.chart[k]} strokeWidth={2.5} />
            ))}
          </g>
        ))}
        {labels.map((l, i) => (
          <text key={l} x={x(i)} y={H - 6} textAnchor="middle" fontSize="11" fill="#457474" fontFamily="Poppins">
            {l}
          </text>
        ))}
      </svg>
      <figcaption className={s.legend}>
        {series.map((sr, k) => (
          <span key={sr.name}>
            <i style={{ background: producto.chart[k] }} />
            {sr.name}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

/** Historial de 12 meses: nodos llenos = pago puntual, amarillo = tarde, vacío = por venir. */
export function Historial({ meses }: { meses: ("ok" | "tarde" | "futuro")[] }) {
  const nombres = ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  return (
    <div className={s.hist} role="img" aria-label={`${meses.filter((m) => m === "ok").length} pagos puntuales, ${meses.filter((m) => m === "tarde").length} tarde`}>
      {meses.map((m, i) => (
        <span key={i} className={s.histItem}>
          <span className={s.histNode} data-s={m} />
          <span>{nombres[i]}</span>
        </span>
      ))}
    </div>
  );
}

export const mxn = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
