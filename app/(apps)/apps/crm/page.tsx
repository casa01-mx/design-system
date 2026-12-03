import type { Metadata } from "next";
import { CrmApp } from "@/components/apps/CrmApp";

export const metadata: Metadata = { title: "CRM · ejemplo" };

export default function Page() {
  return <CrmApp />;
}
