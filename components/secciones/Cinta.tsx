import { Volleyball } from "lucide-react";

const PALABRAS = [
  "Planificación anual",
  "Unidades didácticas",
  "Clases con secuencia",
  "Banco de juegos",
  "Ejes NAP",
  "Asistencia",
  "Rúbricas",
  "Informe general",
  "Nota sugerida",
  "PDF listos para imprimir",
];

/** Franja inclinada con todo lo que hace la app, en movimiento continuo. */
export default function Cinta() {
  const fila = (oculta: boolean) => (
    <ul aria-hidden={oculta || undefined} className="flex shrink-0 items-center">
      {PALABRAS.map((p) => (
        <li key={p} className="flex items-center gap-6 px-6 font-display text-xl font-bold text-ink-950 sm:text-2xl">
          {p}
          <Volleyball className="h-5 w-5 shrink-0 opacity-70" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative z-10 -my-2 overflow-hidden py-6">
      <div className="-rotate-2 scale-105 bg-lima py-4 shadow-[0_20px_60px_-20px_rgba(198,241,53,0.5)]">
        <div className="flex w-max animate-marquee">
          {fila(false)}
          {fila(true)}
        </div>
      </div>
    </div>
  );
}
