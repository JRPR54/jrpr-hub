import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSession } from "@/lib/data";
import { isDemoMode } from "@/lib/mode";
import "./globals.css";
import "./game.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "JRPR Hub — Comunidad educativa de trading",
    template: "%s — JRPR Hub",
  },
  description:
    "JRPR Hub, la casa de JRPR creada por Javibi (@jrpr_54). Educación de mercados, journal privado, comunidad y práctica con rachas. Contenido educativo, no asesoría financiera.",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getSession();
  const demo = isDemoMode();
  return (
    <html lang="es">
      <body className={sans.variable}>
        <div className="disclaimer-strip" role="note">
          <strong>Aviso:</strong> Contenido educativo, no asesoría financiera. Sin señales de compra o venta ni promesas de ganancia.
        </div>
        {demo ? (
          <div className="demo-banner" role="status">
            Modo demostración: los perfiles con etiqueta Ejemplo son ficticios y sus números salen de la fórmula, no de una cuenta real. Para cuentas de verdad, conecta Supabase.
          </div>
        ) : null}
        <SiteHeader user={user} />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
