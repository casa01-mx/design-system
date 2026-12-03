/** Apps de ejemplo (CRM y portales): layout de aplicación, sin scroll suave ni transiciones de página. */
export default function AppsLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="light">{children}</div>;
}
