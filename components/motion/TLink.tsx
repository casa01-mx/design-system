"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useTransition } from "./PageTransition";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** Link interno que dispara la transición de página. Respeta cmd/ctrl-clic. */
export function TLink({ href, onClick, target, ...rest }: Props) {
  const { navigate, active } = useTransition();
  return (
    <Link
      href={href}
      target={target}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || !active) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || target === "_blank") return;
        e.preventDefault();
        navigate(href);
      }}
    />
  );
}
