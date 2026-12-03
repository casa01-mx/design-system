"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue, type UseScrollOptions } from "motion/react";

export interface RutaNode {
  /** Posición a lo largo del trazo, de 0 a 1. */
  at: number;
  label?: string;
  arrow?: boolean;
  /** Texto bajo el nodo (en mayúsculas, como los nombres de estación). */
  caption?: string;
}

interface RutaProps {
  d: string;
  viewBox: string;
  nodes?: RutaNode[];
  /** Grosor del trazo en unidades del viewBox. El nodo mide 6 veces el grosor. */
  stroke?: number;
  className?: string;
  /** Progreso externo (0–1). Si no se pasa, se liga al scroll del propio SVG. */
  progress?: MotionValue<number>;
  offset?: UseScrollOptions["offset"];
  style?: React.CSSProperties;
}

/**
 * La ruta: línea continua de grosor constante que se dibuja con el scroll y
 * enciende sus nodos (máximo cinco) al pasar por ellos.
 */
export function Ruta({ d, viewBox, nodes = [], stroke = 4, className, progress, offset, style }: RutaProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const { scrollYProgress } = useScroll({ target: svgRef as unknown as React.RefObject<HTMLElement>, offset: offset ?? ["start 85%", "end 50%"] });
  const reduce = useReducedMotion() ?? false;
  const full = useMotionValue(1);
  const raw = progress ?? scrollYProgress;
  const smooth = useSpring(raw, { stiffness: 140, damping: 32, restDelta: 0.0005 });
  const p = reduce && !progress ? full : smooth;
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    setPoints(nodes.map((n) => {
      const pt = path.getPointAtLength(len * n.at);
      return { x: pt.x, y: pt.y };
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [d, nodes.length]);

  return (
    <svg ref={svgRef} viewBox={viewBox} className={className} style={style} fill="none" aria-hidden overflow="visible">
      <motion.path
        ref={pathRef}
        d={d}
        stroke="currentColor"
        strokeWidth={stroke}
        strokeLinecap="round"
        style={{ pathLength: p }}
      />
      {points.map((pt, i) => (
        <Node key={i} {...nodes[i]} x={pt.x} y={pt.y} r={stroke * 3} stroke={stroke} progress={p} />
      ))}
    </svg>
  );
}

function Node({
  x, y, r, stroke, at, label, arrow, caption, progress,
}: RutaNode & { x: number; y: number; r: number; stroke: number; progress: MotionValue<number> }) {
  const s = useTransform(progress, [Math.max(0, at - 0.05), Math.max(at, 0.02)], [0, 1], { clamp: true });
  const scale = useTransform(s, [0, 1], [0.2, 1]);
  return (
    <motion.g style={{ opacity: s, scale, transformBox: "fill-box", transformOrigin: "center" }}>
      <circle cx={x} cy={y} r={r} fill="var(--bg)" stroke="currentColor" strokeWidth={stroke} />
      {label && (
        <text
          x={x}
          y={y}
          dy="0.36em"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="Poppins, sans-serif"
          fontWeight={700}
          fontSize={r * 0.82}
          letterSpacing="0"
        >
          {label}
        </text>
      )}
      {caption && (
        <text
          x={x}
          y={y + r * 2.5}
          textAnchor="middle"
          fill="currentColor"
          fontFamily="Poppins, sans-serif"
          fontWeight={600}
          fontSize={r * 0.62}
          letterSpacing="0.25em"
          data-caption
        >
          {caption.toUpperCase()}
        </text>
      )}
      {arrow && (
        <path
          d={`M${x - r * 0.38} ${y}h${r * 0.76}m${-r * 0.32} ${-r * 0.32}l${r * 0.32} ${r * 0.32}l${-r * 0.32} ${r * 0.32}`}
          stroke="currentColor"
          strokeWidth={stroke * 0.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </motion.g>
  );
}
