import type { Metadata } from "next";
import { PortalApp } from "@/components/apps/PortalApp";

export const metadata: Metadata = { title: "Portal de clientes · ejemplo" };

export default function Page() {
  return <PortalApp />;
}
