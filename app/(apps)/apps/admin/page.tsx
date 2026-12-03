import type { Metadata } from "next";
import { AdminApp } from "@/components/apps/AdminApp";

export const metadata: Metadata = { title: "Portal administrativo · ejemplo" };

export default function Page() {
  return <AdminApp />;
}
