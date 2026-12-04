import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Planificador EF · Planificá, evaluá y tomá asistencia en un solo lugar",
  description:
    "La app para docentes y estudiantes de Educación Física: planificación anual, unidades, clases con banco de juegos, asistencia, evaluación con rúbricas y PDFs. Empezá gratis.",
  openGraph: {
    title: "Planificador EF",
    description: "Planificá tus clases de Educación Física en minutos. Empezá gratis, sin tarjeta.",
    locale: "es_AR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050913",
};

/*
  Oculta el hero hasta que GSAP lo anima (ver `.anim-ready` en globals.css).
  Sólo si la persona no pidió menos movimiento, y con un límite de 2,5 s por
  si el JS no llega a cargar.
*/
const scriptAnimaciones = `(function(){try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.classList.add('anim-ready');setTimeout(function(){d.classList.remove('anim-ready')},2500)}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${plex.variable} ${bricolage.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptAnimaciones }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
